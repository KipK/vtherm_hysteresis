"""Tests for the hysteresis handler cycle forcing behavior."""

import asyncio
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.vtherm_hysteresis.handler import HysteresisHandler
from custom_components.vtherm_hysteresis.hysteresis.controller import HysteresisController


def _make_thermostat() -> MagicMock:
    """Create a minimal thermostat runtime mock for handler tests."""
    thermostat = MagicMock()
    thermostat.vtherm_hvac_mode = "heat"
    thermostat.target_temperature = 20.0
    thermostat.current_temperature = 20.0
    thermostat.cycle_scheduler = None
    thermostat.update_custom_attributes = MagicMock()
    thermostat.async_write_ha_state = MagicMock()
    thermostat.hass = MagicMock()
    thermostat.hass.async_create_task = MagicMock()
    thermostat._attr_extra_state_attributes = {"specific_states": {}}
    return thermostat


@pytest.mark.asyncio
async def test_control_heating_forces_cycle_restart_below_lower_threshold() -> None:
    """A lower-threshold crossing must force an immediate new cycle."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.6
    scheduler = AsyncMock()

    controller = HysteresisController(hysteresis_on=0.3, hysteresis_off=0.5)
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    await handler.control_heating(force=False)

    scheduler.start_cycle.assert_awaited_once_with("heat", 1.0, force=True)
    assert handler.should_publish_intermediate() is True
    assert controller.is_active is True
    assert controller.last_reason == "below_activation_threshold"


@pytest.mark.asyncio
async def test_control_heating_forces_cycle_restart_above_upper_threshold() -> None:
    """An upper-threshold crossing must force an immediate new cycle."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 20.6
    scheduler = AsyncMock()

    controller = HysteresisController(hysteresis_on=0.3, hysteresis_off=0.5)
    controller.restore_state({"is_active": True, "hvac_mode": "heat", "last_reason": "manual"})

    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    await handler.control_heating(force=False)

    scheduler.start_cycle.assert_awaited_once_with("heat", 0.0, force=True)
    assert handler.should_publish_intermediate() is True
    assert controller.is_active is False
    assert controller.last_reason == "above_deactivation_threshold"


@pytest.mark.asyncio
async def test_control_heating_forces_cool_cycle_restart_above_activation_threshold() -> None:
    """A cooling activation crossing must force an immediate new cycle."""
    thermostat = _make_thermostat()
    thermostat.vtherm_hvac_mode = "cool"
    thermostat.current_temperature = 20.4
    scheduler = AsyncMock()

    controller = HysteresisController(hysteresis_on=0.3, hysteresis_off=0.5)
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    await handler.control_heating(force=False)

    scheduler.start_cycle.assert_awaited_once_with("cool", 1.0, force=True)
    assert handler.should_publish_intermediate() is True
    assert controller.is_active is True
    assert controller.last_reason == "above_activation_threshold"


@pytest.mark.asyncio
async def test_control_heating_forces_cool_cycle_restart_below_deactivation_threshold() -> None:
    """A cooling deactivation crossing must force an immediate new cycle."""
    thermostat = _make_thermostat()
    thermostat.vtherm_hvac_mode = "cool"
    thermostat.current_temperature = 19.4
    scheduler = AsyncMock()

    controller = HysteresisController(hysteresis_on=0.3, hysteresis_off=0.5)
    controller.restore_state({"is_active": True, "hvac_mode": "cool", "last_reason": "manual"})

    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    await handler.control_heating(force=False)

    scheduler.start_cycle.assert_awaited_once_with("cool", 0.0, force=True)
    assert handler.should_publish_intermediate() is True
    assert controller.is_active is False
    assert controller.last_reason == "below_deactivation_threshold"


@pytest.mark.parametrize(
    ("mode", "first_temperature", "second_temperature", "first_duty", "second_duty"),
    [
        ("heat", 19.8, 20.0, 0.66, 0.0),
        ("heat", 20.0, 19.8, 0.0, 0.66),
        ("cool", 20.2, 20.0, 0.66, 0.0),
        ("cool", 20.0, 20.2, 0.0, 0.66),
    ],
)
async def test_precalculated_threshold_crossing_forces_cycle(
    mode, first_temperature, second_temperature, first_duty, second_duty
) -> None:
    """A VT precalculation must not hide a duty transition from the handler."""
    thermostat = _make_thermostat()
    thermostat.vtherm_hvac_mode = mode
    thermostat.current_temperature = first_temperature
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    await handler.control_heating()
    assert scheduler.start_cycle.await_args.args[1] == first_duty

    thermostat.current_temperature = second_temperature
    controller.calculate(20.0, second_temperature, None, None, mode)
    await handler.control_heating()

    scheduler.start_cycle.assert_awaited_with(mode, second_duty, force=True)
    await handler.control_heating()
    scheduler.start_cycle.assert_awaited_with(mode, second_duty, force=False)


@pytest.mark.parametrize("failure", ["missing_scheduler", "failed_handoff"])
async def test_unsent_transition_is_retried_with_force(failure) -> None:
    """A request that was not handed to the scheduler must remain pending."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler
    await handler.control_heating()

    thermostat.current_temperature = 20.0
    controller.calculate(20.0, 20.0, None, None, "heat")
    if failure == "missing_scheduler":
        handler._scheduler = None
        await handler.control_heating()
        handler._scheduler = scheduler
    else:
        scheduler.start_cycle.side_effect = RuntimeError("scheduler failed")
        with pytest.raises(RuntimeError, match="scheduler failed"):
            await handler.control_heating()
        scheduler.start_cycle.side_effect = None

    await handler.control_heating()
    scheduler.start_cycle.assert_awaited_with("heat", 0.0, force=True)


async def test_failed_handoff_invalidates_the_previous_scheduler_baseline() -> None:
    """A failed request may have interrupted the previously running cycle."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler
    await handler.control_heating()

    thermostat.current_temperature = 20.0
    scheduler.start_cycle.side_effect = RuntimeError("scheduler failed")
    with pytest.raises(RuntimeError, match="scheduler failed"):
        await handler.control_heating()

    scheduler.start_cycle.side_effect = None
    thermostat.current_temperature = 19.8
    await handler.control_heating()
    scheduler.start_cycle.assert_awaited_with("heat", 0.66, force=True)


async def test_off_resets_scheduler_baseline_with_nonzero_inactive_power() -> None:
    """Returning from HVAC off must submit a fresh cycle even with a nonzero minimum."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    thermostat.is_device_active = True
    thermostat.async_underlying_entity_turn_off = AsyncMock()
    controller = HysteresisController(0.1, 0.0, 0.66, 0.2)
    scheduler = AsyncMock()
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler
    await handler.control_heating()

    thermostat.vtherm_hvac_mode = "off"
    await handler.control_heating()
    thermostat.async_underlying_entity_turn_off.assert_awaited_once()

    thermostat.vtherm_hvac_mode = "heat"
    thermostat.current_temperature = 20.0
    await handler.control_heating()
    scheduler.start_cycle.assert_awaited_with("heat", 0.2, force=True)


async def test_hvac_off_is_published_once() -> None:
    """Only the iteration that withdraws the request asks VT to publish."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    thermostat.is_device_active = False
    scheduler = AsyncMock()
    scheduler.is_cycle_running = False
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler
    await handler.control_heating()

    thermostat.vtherm_hvac_mode = "off"
    await handler.control_heating()
    assert handler.should_publish_intermediate() is True

    await handler.control_heating()
    assert handler.should_publish_intermediate() is False


async def test_off_stops_running_cycle_even_when_device_is_not_observed_active() -> None:
    """A running cycle may turn on a device whose observed state is still off."""
    thermostat = _make_thermostat()
    thermostat.vtherm_hvac_mode = "off"
    thermostat.is_device_active = False
    thermostat.async_underlying_entity_turn_off = AsyncMock()
    scheduler = AsyncMock()
    scheduler.is_cycle_running = True
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler

    await handler.control_heating()

    thermostat.async_underlying_entity_turn_off.assert_awaited_once()


async def test_overlapping_scheduler_requests_apply_latest_duty_last() -> None:
    """A later threshold crossing must not be overwritten by an older request."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    started = asyncio.Event()
    release = asyncio.Event()
    applied = []

    async def start_cycle(mode, on_percent, force):
        if on_percent == 0.66:
            started.set()
            await release.wait()
        applied.append(on_percent)

    scheduler.start_cycle.side_effect = start_cycle
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler
    first = asyncio.create_task(handler.control_heating())
    await started.wait()

    thermostat.current_temperature = 20.0
    await handler.control_heating()
    release.set()
    await first

    assert applied == [0.66, 0.0]
    scheduler.start_cycle.assert_awaited_with("heat", 0.0, force=True)


async def test_reentrant_scheduler_request_is_coalesced() -> None:
    """A scheduler callback can request a new duty without blocking itself."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    applied = []
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler

    async def start_cycle(mode, on_percent, force):
        if on_percent == 0.66:
            thermostat.current_temperature = 20.0
            controller.calculate(20.0, 20.0, None, None, mode)
            await handler.control_heating()
        applied.append(on_percent)

    scheduler.start_cycle.side_effect = start_cycle
    await asyncio.wait_for(handler.control_heating(), timeout=1)

    assert applied == [0.66, 0.0]
    scheduler.start_cycle.assert_awaited_with("heat", 0.0, force=True)


@pytest.mark.parametrize(
    ("first_force", "handoffs"),
    [(True, [True]), (False, [False, True])],
)
async def test_refused_start_is_not_replayed_endlessly(first_force, handoffs) -> None:
    """A refused turn-on requests a control iteration: it must not loop.

    VT refuses the start during power shedding and calls the handler back with
    force. The duty stays positive when the room is colder than the shedding
    temperature, so only the comparison with the handed over request ends the loop.
    """
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    scheduler = AsyncMock()
    forces = []
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler
    # The scheduler already holds this duty, so only `force` restarts the cycle.
    await handler.control_heating()

    async def refused_start(mode, on_percent, force):
        assert len(forces) < 5, "the refused request is replayed endlessly"
        forces.append(force)
        await handler.control_heating(force=True)

    scheduler.start_cycle.side_effect = refused_start
    await handler.control_heating(force=first_force)
    assert forces == handoffs

    # The request is retried by the next control iteration.
    scheduler.start_cycle.side_effect = None
    scheduler.start_cycle.reset_mock()
    await handler.control_heating()
    scheduler.start_cycle.assert_awaited_once_with("heat", 0.66, force=False)


async def test_mode_change_during_handoff_is_applied_with_the_same_duty() -> None:
    """Heat and cool requests with the same duty are different requests."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    scheduler = AsyncMock()
    applied = []
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler

    async def start_cycle(mode, on_percent, force):
        applied.append((mode, on_percent, force))
        if mode == "heat":
            thermostat.vtherm_hvac_mode = "cool"
            thermostat.current_temperature = 20.2
            await handler.control_heating(force=True)

    scheduler.start_cycle.side_effect = start_cycle
    await handler.control_heating()

    assert applied == [("heat", 0.66, True), ("cool", 0.66, True)]


async def test_hvac_off_during_handoff_applies_after_the_old_cycle() -> None:
    """An in-flight cycle must not turn the device on again after HVAC off."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    thermostat.is_device_active = True
    controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    scheduler = AsyncMock()
    started = asyncio.Event()
    release = asyncio.Event()
    applied = []

    async def start_cycle(mode, on_percent, force):
        started.set()
        await release.wait()
        applied.append(on_percent)

    async def turn_off():
        applied.append("off")

    scheduler.start_cycle.side_effect = start_cycle
    thermostat.async_underlying_entity_turn_off = AsyncMock(side_effect=turn_off)
    handler = HysteresisHandler(thermostat)
    handler._controller = controller
    handler._scheduler = scheduler
    first = asyncio.create_task(handler.control_heating())
    await started.wait()

    thermostat.vtherm_hvac_mode = "off"
    await handler.control_heating()
    release.set()
    await first

    assert applied == [0.66, "off"]


@pytest.mark.parametrize("failure", ["error", "cancelled"])
async def test_pending_hvac_off_survives_failed_handoff(failure) -> None:
    """A failed or cancelled cycle start must not lose a queued shutdown."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    thermostat.is_device_active = True
    thermostat.async_underlying_entity_turn_off = AsyncMock()
    scheduler = AsyncMock()
    started = asyncio.Event()
    release = asyncio.Event()

    async def start_cycle(mode, on_percent, force):
        started.set()
        await release.wait()
        raise RuntimeError("scheduler failed")

    scheduler.start_cycle.side_effect = start_cycle
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler
    first = asyncio.create_task(handler.control_heating())
    await started.wait()

    thermostat.vtherm_hvac_mode = "off"
    await handler.control_heating()
    if failure == "cancelled":
        first.cancel()
        with pytest.raises(asyncio.CancelledError):
            await first
    else:
        release.set()
        with pytest.raises(RuntimeError, match="scheduler failed"):
            await first

    thermostat.async_underlying_entity_turn_off.assert_awaited_once()


@pytest.mark.parametrize("failure", ["error", "cancelled"])
async def test_failed_pending_control_preserves_original_failure(failure, caplog) -> None:
    """Log a second failure without replacing the original error or cancellation."""
    thermostat = _make_thermostat()
    thermostat.current_temperature = 19.8
    thermostat.is_device_active = True
    thermostat.async_underlying_entity_turn_off = AsyncMock(
        side_effect=ValueError("shutdown failed")
    )
    scheduler = AsyncMock()
    started = asyncio.Event()
    release = asyncio.Event()

    async def start_cycle(mode, on_percent, force):
        started.set()
        await release.wait()
        raise RuntimeError("scheduler failed")

    scheduler.start_cycle.side_effect = start_cycle
    handler = HysteresisHandler(thermostat)
    handler._controller = HysteresisController(0.1, 0.0, 0.66, 0.0)
    handler._scheduler = scheduler
    first = asyncio.create_task(handler.control_heating())
    await started.wait()
    thermostat.vtherm_hvac_mode = "off"
    await handler.control_heating()

    if failure == "cancelled":
        first.cancel()
        with pytest.raises(asyncio.CancelledError):
            await first
    else:
        release.set()
        with pytest.raises(RuntimeError, match="scheduler failed"):
            await first

    assert "Failed to apply pending control request" in caplog.text
    assert "shutdown failed" in caplog.text


def test_update_attributes_exposes_hysteresis_diagnostics() -> None:
    """The handler must publish Hysteresis tracking attributes."""
    thermostat = _make_thermostat()
    controller = HysteresisController(hysteresis_on=0.3, hysteresis_off=0.5)
    controller.calculate(target_temp=20.0, current_temp=20.4, hvac_mode="cool")

    handler = HysteresisHandler(thermostat)
    handler._controller = controller

    handler.update_attributes()

    assert thermostat._attr_extra_state_attributes["specific_states"]["hysteresis"][
        "last_reason"
    ] == "above_activation_threshold"
    assert thermostat._attr_extra_state_attributes["specific_states"]["hysteresis"][
        "is_active"
    ] is True
