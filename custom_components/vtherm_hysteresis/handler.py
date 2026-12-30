"""Hysteresis algorithm handler for the plugin runtime."""

from __future__ import annotations

import logging
import sys
from typing import TYPE_CHECKING, NamedTuple

from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import (
    CONF_HYSTERESIS_OFF,
    CONF_HYSTERESIS_ON,
    CONF_MAX_ON_PERCENT,
    CONF_MIN_ON_PERCENT,
    CONF_TARGET_VTHERM,
    DEFAULT_OPTIONS,
    DOMAIN,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .hysteresis.controller import HysteresisController, normalize_hvac_mode

if TYPE_CHECKING:
    from vtherm_api.interfaces import InterfaceCycleScheduler, InterfaceThermostatRuntime

_LOGGER = logging.getLogger(__name__)


class _CycleRequest(NamedTuple):
    """Request handed over to the VT cycle scheduler."""

    hvac_mode: str | None
    on_percent: float
    forced: bool


class HysteresisHandler:
    """Handler implementing the VT external proportional algorithm lifecycle."""

    def __init__(self, thermostat: "InterfaceThermostatRuntime") -> None:
        """Bind the handler to a VT thermostat runtime object."""
        self._thermostat = thermostat
        self._store: Store | None = None
        self._controller: HysteresisController | None = None
        self._should_publish_intermediate = True
        self._last_committed_on_percent: float | None = None
        self._control_running = False
        self._control_pending = False
        self._pending_force = False
        self._scheduler: InterfaceCycleScheduler | None = None

    def init_algorithm(self) -> None:
        """Create the algorithm instance and prepare persistence.

        VT calls this method after constructing the handler. The handler can
        read runtime configuration here and instantiate its own controller.
        """
        thermostat = self._thermostat
        config = self._get_effective_config()

        safe_name = slugify(thermostat.name)
        self._store = Store(thermostat.hass, STORAGE_VERSION, STORAGE_KEY.format(safe_name))
        self._controller = HysteresisController(
            hysteresis_on=float(config[CONF_HYSTERESIS_ON]),
            hysteresis_off=float(config[CONF_HYSTERESIS_OFF]),
            max_on_percent=float(config[CONF_MAX_ON_PERCENT]),
            min_on_percent=float(config[CONF_MIN_ON_PERCENT]),
        )
        thermostat.prop_algorithm = self._controller

    def _get_effective_config(self) -> dict[str, float]:
        """Return the merged Hysteresis configuration."""
        thermostat = self._thermostat
        config: dict[str, float] = dict(DEFAULT_OPTIONS)

        plugin_entries = thermostat.hass.config_entries.async_entries(DOMAIN)
        matching_entry = next(
            (
                entry
                for entry in plugin_entries
                if entry.data.get(CONF_TARGET_VTHERM) == thermostat.unique_id
            ),
            None,
        )
        global_entry = next(
            (entry for entry in plugin_entries if entry.unique_id == DOMAIN),
            None,
        )
        entry_to_apply = matching_entry or global_entry
        if entry_to_apply is not None:
            config.update(entry_to_apply.data)
            config.update(entry_to_apply.options)

        return config

    async def async_added_to_hass(self) -> None:
        """Restore persistent algorithm state.

        This hook is optional for a simple relay controller, but it is part of
        the contract and is useful to document how a plugin can keep state
        across Home Assistant restarts.
        """
        if self._store is None or self._controller is None:
            return

        try:
            data = await self._store.async_load()
            self._controller.restore_state(data)
        except Exception as err:  # pragma: no cover - defensive logging path
            _LOGGER.error("%s - Failed to load Hysteresis state: %s", self._thermostat, err)

    async def async_startup(self) -> None:
        """Run startup actions after the thermostat is ready.

        SmartPI uses this hook for more advanced runtime coordination. The
        hysteresis example keeps it lightweight and simply aligns the handler
        with the current HVAC state.
        """
        await self.on_state_changed(True)

    def remove(self) -> None:
        """Release resources and persist the current controller state."""
        thermostat = self._thermostat
        if self._store is not None and self._controller is not None:
            thermostat.hass.async_create_task(self._store.async_save(self._controller.save_state()))

    def on_scheduler_ready(self, scheduler: "InterfaceCycleScheduler") -> None:
        """Receive the VT cycle scheduler once it is available.

        Complex algorithms can register cycle callbacks here. The hysteresis
        example registers documented no-op callbacks so the scaffold shows where
        cycle start, cycle completion and realized power feedback are bridged.
        """
        self._scheduler = scheduler
        if self._controller is not None:
            scheduler.register_cycle_start_callback(self._controller.on_cycle_started)
            scheduler.register_cycle_end_callback(self._controller.on_cycle_completed)

    def should_publish_intermediate(self) -> bool:
        """Return True when VT may publish the current intermediate state."""
        return self._should_publish_intermediate

    def update_attributes(self) -> None:
        """Expose Hysteresis diagnostics on the thermostat."""
        if self._controller is None:
            return

        attributes = getattr(self._thermostat, "_attr_extra_state_attributes", None)
        if not isinstance(attributes, dict):
            return

        specific_states = attributes.get("specific_states")
        if not isinstance(specific_states, dict):
            return

        specific_states["hysteresis"] = self._controller.get_diagnostics()

    async def control_heating(self, timestamp=None, force: bool = False) -> None:
        """Execute one control iteration.

        VT delegates all external proportional calculations to this method. The
        handler computes an `on_percent` and forwards it to the cycle scheduler.
        """
        del timestamp
        if self._control_running:
            self._control_pending = True
            self._pending_force |= force
            return

        self._control_running = True
        try:
            await self._run_control_loop(force)
        finally:
            self._control_running = False

    async def _run_control_loop(self, force: bool) -> None:
        """Apply control requests in order, coalescing any concurrent changes."""
        handed_over: _CycleRequest | None = None
        try:
            while True:
                self._control_pending = False
                self._pending_force = False
                handed_over = await self._control_heating_once(force, handed_over)
                if not self._control_pending:
                    break
                force = self._pending_force
        finally:
            # A queued shutdown must not be lost if the in-flight call fails.
            if self._control_pending:
                original_error = sys.exception()
                pending_force = self._pending_force
                self._control_pending = False
                self._pending_force = False
                try:
                    await self._run_control_loop(pending_force)
                except Exception:
                    if original_error is None:
                        raise
                    _LOGGER.exception("%s - Failed to apply pending control request", self._thermostat)

    async def _control_heating_once(
        self, force: bool, handed_over: _CycleRequest | None
    ) -> _CycleRequest | None:
        """Calculate and hand off the latest request without overlapping a cycle start.

        `handed_over` is the request sent by the previous pass of the control
        loop. It is not sent again when nothing changed: VT calls the handler
        back when it refuses to turn the device on (power shedding), so replaying
        the refused request would loop without ever releasing the event loop.
        Returns the request held by the scheduler, None when there is none.
        """
        thermostat = self._thermostat
        controller = self._controller

        if controller is None:
            return None

        previous_on_percent = self._last_committed_on_percent

        if normalize_hvac_mode(thermostat.vtherm_hvac_mode) == "off":
            controller.calculate(
                target_temp=thermostat.target_temperature,
                current_temp=thermostat.current_temperature,
                hvac_mode=thermostat.vtherm_hvac_mode,
            )
            self._should_publish_intermediate = previous_on_percent is not None

            scheduler = self._scheduler or thermostat.cycle_scheduler
            if thermostat.is_device_active or (
                scheduler is not None and scheduler.is_cycle_running
            ):
                await thermostat.async_underlying_entity_turn_off()
            self._last_committed_on_percent = None
            handed_over = None
        else:
            controller.calculate(
                target_temp=thermostat.target_temperature,
                current_temp=thermostat.current_temperature,
                hvac_mode=thermostat.vtherm_hvac_mode,
            )
            on_percent = controller.on_percent
            self._should_publish_intermediate = (
                force
                or previous_on_percent is None
                or abs(on_percent - previous_on_percent) > 0.001
            )

            request = _CycleRequest(
                normalize_hvac_mode(thermostat.vtherm_hvac_mode),
                on_percent,
                forced=self._should_publish_intermediate,
            )
            # A forced replay of an unforced request still has to restart the cycle.
            already_handed_over = handed_over is not None and (
                request == handed_over or request == handed_over._replace(forced=False)
            )

            scheduler = self._scheduler or thermostat.cycle_scheduler
            if scheduler is None:
                self._last_committed_on_percent = None
                handed_over = None
            elif not already_handed_over:
                completed = False
                try:
                    await scheduler.start_cycle(
                        thermostat.vtherm_hvac_mode,
                        on_percent,
                        force=request.forced,
                    )
                    completed = True
                finally:
                    # A failed request may already have interrupted the previous cycle.
                    self._last_committed_on_percent = on_percent if completed else None
                handed_over = request

        thermostat.update_custom_attributes()
        thermostat.async_write_ha_state()

        if self._store is not None:
            thermostat.hass.async_create_task(self._store.async_save(controller.save_state()))

        return handed_over

    async def on_state_changed(self, changed: bool) -> None:
        """React to thermostat state changes.

        SmartPI uses this for timers and learning state. The hysteresis example
        documents the same hook with a single behavior: request a fresh control
        iteration whenever VT changes a relevant state.
        """
        del changed
        await self._thermostat.async_control_heating(force=True)
