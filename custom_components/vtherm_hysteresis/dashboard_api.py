"""WebSocket commands of the Hysteresis settings in the VTherm dashboard.

The settings live in the plugin config entries: one entry of defaults and, for a thermostat that has its own
settings, a dedicated entry that replaces the defaults whole. Three admin commands read them, save a patch, and switch
a thermostat between the defaults and its own settings:

- ``vtherm_hysteresis/config/get``   ``{thermostat?}``             -> state
- ``vtherm_hysteresis/config/save``  ``{thermostat?, values}``     -> state + ``saved``, ``errors``
- ``vtherm_hysteresis/config/scope`` ``{thermostat, scope}``       -> state

``thermostat`` is the config entry id of the Versatile Thermostat (absent or null: the defaults). A save is validated
whole before anything is written (``config_fields.validate_patch``) and writes the entry options, which reloads the
thermostats that use the entry, as the options flow does. The values returned are the effective ones.
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.components.climate import DOMAIN as CLIMATE_DOMAIN
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er

from .config_fields import FIELDS, SCOPE_DEDICATED, SCOPE_GLOBAL, validate_patch
from .const import (
    CONF_PROP_FUNCTION,
    CONF_TARGET_VTHERM,
    DEFAULT_OPTIONS,
    DEFAULTS_TITLE,
    DOMAIN,
    PROP_FUNCTION_HYSTERESIS,
)

VT_DOMAIN = "versatile_thermostat"
SOURCE_DASHBOARD = "dashboard"

ERROR_NOT_FOUND = "not_found"
ERROR_NOT_HYSTERESIS = "not_hysteresis"
ERROR_CREATE_FAILED = "create_failed"


class _Refused(Exception):
    """A request the command refuses with a code."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


def _plugin_entries(hass: HomeAssistant) -> list[ConfigEntry]:
    return hass.config_entries.async_entries(DOMAIN, include_disabled=False)


def _global_entry(hass: HomeAssistant) -> ConfigEntry | None:
    return next((entry for entry in _plugin_entries(hass) if entry.unique_id == DOMAIN), None)


def _dedicated_entry(hass: HomeAssistant, target_unique_id: str) -> ConfigEntry | None:
    return next(
        (entry for entry in _plugin_entries(hass) if entry.data.get(CONF_TARGET_VTHERM) == target_unique_id),
        None,
    )


def _entry_values(entry: ConfigEntry | None) -> dict[str, Any]:
    """Return the settings an entry applies, over the defaults (the merge of ``handler._get_effective_config``)."""
    values = dict(DEFAULT_OPTIONS)
    if entry is not None:
        values.update(entry.data)
        values.update(entry.options)
    return {field.key: values.get(field.key) for field in FIELDS}


def _climate_entities(hass: HomeAssistant, vt_entry_id: str) -> list[er.RegistryEntry]:
    """Return the climate entities of a Versatile Thermostat entry."""
    return [
        reg
        for reg in er.async_entries_for_config_entry(er.async_get(hass), vt_entry_id)
        if reg.domain == CLIMATE_DOMAIN and reg.platform == VT_DOMAIN and reg.unique_id
    ]


def _target(hass: HomeAssistant, vt_entry_id: str) -> tuple[str, str, str]:
    """Return the unique id, climate entity id and name of a Versatile Thermostat entry that runs Hysteresis."""
    vt_entry = hass.config_entries.async_get_entry(vt_entry_id)
    if vt_entry is None or vt_entry.domain != VT_DOMAIN:
        raise _Refused(ERROR_NOT_FOUND, "Unknown thermostat")
    if vt_entry.data.get(CONF_PROP_FUNCTION) != PROP_FUNCTION_HYSTERESIS:
        raise _Refused(ERROR_NOT_HYSTERESIS, "The thermostat does not use Hysteresis")
    climate = next(iter(_climate_entities(hass, vt_entry_id)), None)
    if climate is None:
        raise _Refused(ERROR_NOT_FOUND, "The thermostat has no climate entity")
    state = hass.states.get(climate.entity_id)
    return climate.unique_id, climate.entity_id, state.name if state is not None else vt_entry.title


def _defaults_users(hass: HomeAssistant) -> int:
    """Return how many Hysteresis thermostats use the defaults."""
    dedicated = {entry.data.get(CONF_TARGET_VTHERM) for entry in _plugin_entries(hass)}
    count = 0
    for vt_entry in hass.config_entries.async_entries(VT_DOMAIN):
        if vt_entry.data.get(CONF_PROP_FUNCTION) != PROP_FUNCTION_HYSTERESIS:
            continue
        unique_ids = {reg.unique_id for reg in _climate_entities(hass, vt_entry.entry_id)}
        if not unique_ids & dedicated:
            count += 1
    return count


def _state(hass: HomeAssistant, thermostat: str | None) -> dict[str, Any]:
    """Return the settings that apply to the thermostat (or the defaults) and where they come from."""
    if thermostat is None:
        entry = _global_entry(hass)
        scope = SCOPE_GLOBAL
        extra: dict[str, Any] = {"thermostats_using_defaults": _defaults_users(hass)}
    else:
        unique_id, entity_id, name = _target(hass, thermostat)
        dedicated = _dedicated_entry(hass, unique_id)
        entry = dedicated or _global_entry(hass)
        scope = SCOPE_DEDICATED if dedicated is not None else SCOPE_GLOBAL
        extra = {"climate_entity_id": entity_id, "name": name}
    return {
        "thermostat": thermostat,
        "scope": scope,
        "entry_id": None if entry is None else entry.entry_id,
        "values": _entry_values(entry),
        "fields": [field.public() for field in FIELDS],
        **extra,
    }


async def _create_entry(hass: HomeAssistant, title: str, values: dict[str, Any]) -> None:
    """Create a plugin entry through the config flow, as the user would."""
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_DASHBOARD}, data={"title": title, "values": values}
    )
    if result.get("type") != "create_entry":
        raise _Refused(ERROR_CREATE_FAILED, "The Hysteresis settings could not be created")


async def _save(hass: HomeAssistant, thermostat: str | None, patch: dict[str, Any]) -> dict[str, Any]:
    state = _state(hass, thermostat)
    merged, errors = validate_patch(patch, state["values"])
    if errors:
        return {**state, "saved": False, "errors": errors}
    entry = hass.config_entries.async_get_entry(state["entry_id"]) if state["entry_id"] else None
    if entry is None:
        # The defaults entry was removed: saving the defaults creates it again with the merged values.
        await _create_entry(hass, DEFAULTS_TITLE, merged)
    else:
        # Writing the options calls the update listener, which reloads the thermostats that use the entry.
        hass.config_entries.async_update_entry(entry, options=merged)
    return {**_state(hass, thermostat), "saved": True, "errors": {}}


async def _switch_scope(hass: HomeAssistant, thermostat: str, scope: str) -> dict[str, Any]:
    unique_id, _, name = _target(hass, thermostat)
    dedicated = _dedicated_entry(hass, unique_id)
    if scope == SCOPE_DEDICATED and dedicated is None:
        # The dedicated entry starts from the values in force, so the regulation does not change.
        values = _entry_values(_global_entry(hass))
        await _create_entry(hass, name, {**values, CONF_TARGET_VTHERM: unique_id})
    elif scope == SCOPE_GLOBAL and dedicated is not None:
        await hass.config_entries.async_remove(dedicated.entry_id)
    return _state(hass, thermostat)


def _run(handler):
    """Answer a command, turning a refusal into an error of the command."""

    async def _wrapped(
        hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
    ) -> None:
        try:
            result = await handler(hass, msg)
        except _Refused as err:
            connection.send_error(msg["id"], err.code, str(err))
            return
        connection.send_result(msg["id"], result)

    return _wrapped


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/config/get", vol.Optional("thermostat"): vol.Any(None, str)}
)
@websocket_api.require_admin
@websocket_api.async_response
@_run
async def ws_get(hass: HomeAssistant, msg: dict[str, Any]) -> dict[str, Any]:
    """Return the Hysteresis settings of a thermostat or the defaults."""
    return _state(hass, msg.get("thermostat"))


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/config/save",
        vol.Optional("thermostat"): vol.Any(None, str),
        vol.Required("values"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@_run
async def ws_save(hass: HomeAssistant, msg: dict[str, Any]) -> dict[str, Any]:
    """Validate and save a patch of the Hysteresis settings."""
    return await _save(hass, msg.get("thermostat"), msg["values"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/config/scope",
        vol.Required("thermostat"): str,
        vol.Required("scope"): vol.In([SCOPE_GLOBAL, SCOPE_DEDICATED]),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@_run
async def ws_scope(hass: HomeAssistant, msg: dict[str, Any]) -> dict[str, Any]:
    """Give a thermostat its own settings (a copy of the values in force) or return it to the defaults."""
    return await _switch_scope(hass, msg["thermostat"], msg["scope"])


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register the WebSocket commands of the settings."""
    for command in (ws_get, ws_save, ws_scope):
        websocket_api.async_register_command(hass, command)
