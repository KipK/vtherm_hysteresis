"""Config flow for vtherm_hysteresis."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components.climate import DOMAIN as CLIMATE_DOMAIN
from homeassistant.config_entries import ConfigFlow, OptionsFlow
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import selector

from .config_fields import FIELDS, number_selector
from .const import CONF_TARGET_VTHERM, DEFAULT_OPTIONS, DEFAULTS_TITLE, DOMAIN


def build_options_schema(defaults: dict[str, Any]) -> vol.Schema:
    """Build the Hysteresis settings schema from the shared field table."""
    return vol.Schema(
        {
            vol.Optional(field.key, default=defaults[field.key]): number_selector(field.key)
            for field in FIELDS
        }
    )


def build_user_schema(defaults: dict[str, Any]) -> vol.Schema:
    """Build the Hysteresis per-thermostat schema."""
    schema = {
        vol.Required(CONF_TARGET_VTHERM): selector.EntitySelector(
            selector.EntitySelectorConfig(domain=CLIMATE_DOMAIN)
        )
    }
    schema.update(build_options_schema(defaults).schema)
    return vol.Schema(schema)


class HysteresisConfigFlow(ConfigFlow, domain=DOMAIN):
    """Manage Hysteresis plugin config entries."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None):
        """Create default plugin settings on first install."""
        del user_input
        if not self._async_current_entries():
            await self.async_set_unique_id(DOMAIN)
            self._abort_if_unique_id_configured()
            return self.async_create_entry(
                title=DEFAULTS_TITLE,
                data=dict(DEFAULT_OPTIONS),
            )

        return await self.async_step_thermostat()

    async def async_step_dashboard(self, data: dict[str, Any]):
        """Create an entry from the VTherm dashboard, with the values it validated.

        ``data`` holds the entry title and its values; the values carry the target unique id for a
        per-thermostat entry and none for the defaults entry.
        """
        target_unique_id = data["values"].get(CONF_TARGET_VTHERM)
        await self.async_set_unique_id(
            DOMAIN if target_unique_id is None else f"{DOMAIN}-{target_unique_id}"
        )
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title=data["title"], data=dict(data["values"]))

    async def async_step_global(self, user_input: dict[str, Any] | None = None):
        """Handle the global defaults entry."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        if user_input is not None:
            return self.async_create_entry(title=DEFAULTS_TITLE, data=user_input)

        return self.async_show_form(
            step_id="global",
            data_schema=build_options_schema(DEFAULT_OPTIONS),
        )

    async def async_step_thermostat(self, user_input: dict[str, Any] | None = None):
        """Handle the per-thermostat entry."""
        if user_input is not None:
            entity_id = user_input.get(CONF_TARGET_VTHERM)
            registry = er.async_get(self.hass)
            reg_entry = registry.async_get(entity_id)
            if reg_entry is None or reg_entry.unique_id is None:
                return self.async_show_form(
                    step_id="thermostat",
                    data_schema=build_user_schema(DEFAULT_OPTIONS),
                    errors={CONF_TARGET_VTHERM: "invalid_entity"},
                )

            target_unique_id = reg_entry.unique_id
            await self.async_set_unique_id(f"{DOMAIN}-{target_unique_id}")
            self._abort_if_unique_id_configured()

            data = dict(user_input)
            data[CONF_TARGET_VTHERM] = target_unique_id
            state = self.hass.states.get(entity_id)
            title = state.name if state is not None else entity_id
            return self.async_create_entry(title=title, data=data)

        return self.async_show_form(
            step_id="thermostat",
            data_schema=build_user_schema(DEFAULT_OPTIONS),
        )

    @staticmethod
    def async_get_options_flow(config_entry):
        """Return the options flow handler."""
        return HysteresisOptionsFlow(config_entry)


class HysteresisOptionsFlow(OptionsFlow):
    """Edit Hysteresis plugin defaults."""

    def __init__(self, config_entry) -> None:
        """Store the config entry being edited."""
        self._config_entry = config_entry

    async def async_step_init(self, user_input: dict[str, Any] | None = None):
        """Handle the options flow."""
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        defaults = dict(DEFAULT_OPTIONS)
        defaults.update(self._config_entry.options or self._config_entry.data)
        return self.async_show_form(
            step_id="init",
            data_schema=build_options_schema(defaults),
        )
