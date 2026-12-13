"""Hysteresis settings through the WebSocket commands of the VTherm dashboard, and the shared field table."""

from __future__ import annotations

import math
from unittest.mock import AsyncMock

import pytest
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import MockConfigEntry

from custom_components.vtherm_hysteresis.config_fields import FIELDS, validate_patch
from custom_components.vtherm_hysteresis.config_flow import build_options_schema
from custom_components.vtherm_hysteresis.const import (
    CONF_HYSTERESIS_OFF,
    CONF_HYSTERESIS_ON,
    CONF_MAX_ON_PERCENT,
    CONF_MIN_ON_PERCENT,
    CONF_TARGET_VTHERM,
    DEFAULT_OPTIONS,
    DOMAIN,
)
from custom_components.vtherm_hysteresis.dashboard_api import async_register_commands

VT_DOMAIN = "versatile_thermostat"
TARGET = "vt-living-room"


@pytest.fixture(autouse=True)
def plugin_flow(enable_custom_integrations, monkeypatch):
    """Run the config flow of the plugin without setting up Versatile Thermostat or the created entries."""
    monkeypatch.setattr("homeassistant.config_entries.async_process_deps_reqs", AsyncMock())
    monkeypatch.setattr(
        "homeassistant.config_entries.ConfigEntries.async_setup", AsyncMock(return_value=True)
    )


async def _vt_entry(hass, unique_id: str, function: str = "hysteresis", name: str = "living_room"):
    """A Versatile Thermostat entry with its climate entity in the registry."""
    entry = MockConfigEntry(domain=VT_DOMAIN, title=name, data={"proportional_function": function})
    entry.add_to_hass(hass)
    er.async_get(hass).async_get_or_create(
        "climate", VT_DOMAIN, unique_id, config_entry=entry, suggested_object_id=name
    )
    return entry


@pytest.fixture
async def vt_entry(hass):
    return await _vt_entry(hass, TARGET)


@pytest.fixture
async def ws(hass, hass_ws_client):
    assert await async_setup_component(hass, "websocket_api", {})
    async_register_commands(hass)
    return await hass_ws_client(hass)


def _global_entry(hass, **options) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN, title="Hysteresis defaults", unique_id=DOMAIN, data=dict(DEFAULT_OPTIONS), options=options
    )
    entry.add_to_hass(hass)
    return entry


def _dedicated_entry(hass, target: str = TARGET, **values) -> MockConfigEntry:
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="Living room",
        unique_id=f"{DOMAIN}-{target}",
        data={**DEFAULT_OPTIONS, CONF_TARGET_VTHERM: target, **values},
    )
    entry.add_to_hass(hass)
    return entry


async def _call(ws, **msg):
    await ws.send_json_auto_id(msg)
    return await ws.receive_json()


# ---------------------------------------------------------------------------------------------------------------------
# Field table
# ---------------------------------------------------------------------------------------------------------------------


def test_options_flow_uses_the_bounds_of_the_table() -> None:
    schema = build_options_schema(dict(DEFAULT_OPTIONS))
    selectors = {str(key): value for key, value in schema.schema.items()}
    assert list(selectors) == [field.key for field in FIELDS]
    for field in FIELDS:
        config = selectors[field.key].config
        assert (config["min"], config["max"], config["step"]) == (field.min, field.max, field.step)


@pytest.mark.parametrize(
    ("patch", "errors"),
    [
        ({CONF_HYSTERESIS_ON: 0.5}, {}),
        ({CONF_HYSTERESIS_ON: 0.0, CONF_MAX_ON_PERCENT: 1}, {}),
        ({CONF_HYSTERESIS_OFF: 5.01}, {CONF_HYSTERESIS_OFF: "out_of_range"}),
        ({CONF_MIN_ON_PERCENT: -0.1}, {CONF_MIN_ON_PERCENT: "out_of_range"}),
        ({CONF_MAX_ON_PERCENT: True}, {CONF_MAX_ON_PERCENT: "invalid_type"}),
        ({CONF_HYSTERESIS_ON: "0.3"}, {CONF_HYSTERESIS_ON: "invalid_type"}),
        ({CONF_HYSTERESIS_ON: None}, {CONF_HYSTERESIS_ON: "invalid_type"}),
        ({CONF_HYSTERESIS_ON: math.nan}, {CONF_HYSTERESIS_ON: "invalid_type"}),
        ({CONF_TARGET_VTHERM: "other"}, {CONF_TARGET_VTHERM: "unknown_field"}),
    ],
)
def test_validate_patch(patch, errors) -> None:
    merged, found = validate_patch(patch, dict(DEFAULT_OPTIONS))
    assert found == errors
    assert merged == {**DEFAULT_OPTIONS, **patch}


# ---------------------------------------------------------------------------------------------------------------------
# Commands
# ---------------------------------------------------------------------------------------------------------------------


async def test_get_a_thermostat_on_the_defaults(hass, ws, vt_entry) -> None:
    defaults = _global_entry(hass, **{CONF_HYSTERESIS_ON: 0.4})
    answer = await _call(ws, type=f"{DOMAIN}/config/get", thermostat=vt_entry.entry_id)

    result = answer["result"]
    assert result["scope"] == "global"
    assert result["entry_id"] == defaults.entry_id
    assert result["values"] == {**DEFAULT_OPTIONS, CONF_HYSTERESIS_ON: 0.4}
    assert result["climate_entity_id"] == "climate.living_room"
    assert [field["key"] for field in result["fields"]] == [field.key for field in FIELDS]
    assert result["fields"][0] == {"key": CONF_HYSTERESIS_ON, "kind": "number", "min": 0.0, "max": 5.0, "step": 0.01,
                                   "unit": "temperature"}


async def test_get_the_defaults_counts_their_thermostats(hass, ws, vt_entry) -> None:
    _global_entry(hass)
    await _vt_entry(hass, "vt-office", name="office")
    await _vt_entry(hass, "vt-kitchen", function="tpi", name="kitchen")
    _dedicated_entry(hass, "vt-office")

    answer = await _call(ws, type=f"{DOMAIN}/config/get")

    assert answer["result"]["scope"] == "global"
    assert answer["result"]["thermostats_using_defaults"] == 1


async def test_refuses_an_unknown_thermostat_or_another_algorithm(hass, ws) -> None:
    other = await _vt_entry(hass, "vt-kitchen", function="tpi", name="kitchen")

    unknown = await _call(ws, type=f"{DOMAIN}/config/get", thermostat="missing")
    tpi = await _call(ws, type=f"{DOMAIN}/config/get", thermostat=other.entry_id)

    assert unknown["error"]["code"] == "not_found"
    assert tpi["error"]["code"] == "not_hysteresis"


async def test_save_writes_the_options_of_the_entry(hass, ws) -> None:
    defaults = _global_entry(hass)
    answer = await _call(ws, type=f"{DOMAIN}/config/save", values={CONF_HYSTERESIS_OFF: 0.6})

    assert answer["result"]["saved"] is True
    assert answer["result"]["values"][CONF_HYSTERESIS_OFF] == 0.6
    assert defaults.options == {**DEFAULT_OPTIONS, CONF_HYSTERESIS_OFF: 0.6}


async def test_refused_save_writes_nothing(hass, ws) -> None:
    defaults = _global_entry(hass)
    answer = await _call(
        ws, type=f"{DOMAIN}/config/save", values={CONF_HYSTERESIS_ON: 0.5, CONF_MAX_ON_PERCENT: 2}
    )

    assert answer["result"]["saved"] is False
    assert answer["result"]["errors"] == {CONF_MAX_ON_PERCENT: "out_of_range"}
    assert answer["result"]["values"] == DEFAULT_OPTIONS
    assert defaults.options == {}


async def test_save_of_a_dedicated_thermostat_leaves_the_defaults(hass, ws, vt_entry) -> None:
    defaults = _global_entry(hass)
    dedicated = _dedicated_entry(hass)
    answer = await _call(
        ws, type=f"{DOMAIN}/config/save", thermostat=vt_entry.entry_id, values={CONF_MIN_ON_PERCENT: 0.1}
    )

    assert answer["result"]["scope"] == "dedicated"
    assert dedicated.options[CONF_MIN_ON_PERCENT] == 0.1
    assert defaults.options == {}


async def test_save_of_the_defaults_creates_their_entry_when_missing(hass, ws) -> None:
    answer = await _call(ws, type=f"{DOMAIN}/config/save", values={CONF_HYSTERESIS_ON: 0.2})

    assert answer["result"]["saved"] is True
    (entry,) = hass.config_entries.async_entries(DOMAIN)
    assert entry.unique_id == DOMAIN
    assert entry.data == {**DEFAULT_OPTIONS, CONF_HYSTERESIS_ON: 0.2}


async def test_own_settings_copy_the_values_in_force_then_return_to_the_defaults(hass, ws, vt_entry) -> None:
    _global_entry(hass, **{CONF_HYSTERESIS_ON: 0.4})

    own = await _call(ws, type=f"{DOMAIN}/config/scope", thermostat=vt_entry.entry_id, scope="dedicated")

    assert own["result"]["scope"] == "dedicated"
    assert own["result"]["values"][CONF_HYSTERESIS_ON] == 0.4
    created = next(entry for entry in hass.config_entries.async_entries(DOMAIN) if entry.unique_id != DOMAIN)
    assert created.unique_id == f"{DOMAIN}-{TARGET}"
    assert created.data[CONF_TARGET_VTHERM] == TARGET

    back = await _call(ws, type=f"{DOMAIN}/config/scope", thermostat=vt_entry.entry_id, scope="global")

    assert back["result"]["scope"] == "global"
    assert [entry.unique_id for entry in hass.config_entries.async_entries(DOMAIN)] == [DOMAIN]


async def test_commands_are_for_administrators(hass, hass_ws_client, hass_read_only_access_token) -> None:
    assert await async_setup_component(hass, "websocket_api", {})
    async_register_commands(hass)
    ws = await hass_ws_client(hass, hass_read_only_access_token)

    answer = await _call(ws, type=f"{DOMAIN}/config/get")

    assert answer["error"]["code"] == "unauthorized"
