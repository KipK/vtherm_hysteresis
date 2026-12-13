"""Declaration of the Hysteresis module in the UI plugin registry of the VTherm dashboard."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock

import pytest
from vtherm_api.vtherm_api import VThermAPI

from custom_components.vtherm_hysteresis import dashboard
from custom_components.vtherm_hysteresis.const import DOMAIN

URL = "/vtherm_hysteresis_static/vtherm-hysteresis.js?v=abc"


@pytest.fixture
def served(hass, monkeypatch):
    """A bundle on disk and an HTTP component that records the static paths."""
    monkeypatch.setattr(dashboard, "_bundle_url", lambda: URL)
    http = SimpleNamespace(async_register_static_paths=AsyncMock())
    hass.http = http
    return http


def _plugins(hass):
    return VThermAPI.get_vtherm_api(hass).get_ui_plugins()


async def test_without_dashboard_nothing_is_served_or_declared(hass, served) -> None:
    await dashboard.async_setup_dashboard(hass)
    served.async_register_static_paths.assert_not_awaited()
    assert _plugins(hass) == []


async def test_with_dashboard_the_module_is_served_and_declared(hass, served) -> None:
    hass.config.components.add(dashboard.DASHBOARD_DOMAIN)
    await dashboard.async_setup_dashboard(hass)

    served.async_register_static_paths.assert_awaited_once()
    (config,) = served.async_register_static_paths.await_args.args[0]
    assert config.url_path == dashboard.STATIC_URL
    assert config.path == str(dashboard.WWW_DIR)
    (plugin,) = _plugins(hass)
    assert plugin.id == "vtherm_hysteresis"
    assert plugin.js_url == URL
    assert plugin.dashboard_version == dashboard.DASHBOARD_VERSION
    assert plugin.load_after == ("core",)


async def test_dashboard_data_stays_out_of_the_entry_keys(hass, served) -> None:
    """The unload of the last entry counts the keys of hass.data[DOMAIN]: the dashboard must not add any."""
    hass.config.components.add(dashboard.DASHBOARD_DOMAIN)
    await dashboard.async_setup_dashboard(hass)
    assert hass.data.get(DOMAIN, {}) == {}


async def test_declaration_is_idempotent(hass, served) -> None:
    hass.config.components.add(dashboard.DASHBOARD_DOMAIN)
    await dashboard.async_setup_dashboard(hass)
    dashboard.declare_ui_plugin(hass)
    await dashboard.async_setup_dashboard(hass)
    assert len(_plugins(hass)) == 1
    served.async_register_static_paths.assert_awaited_once()


async def test_missing_bundle_declares_nothing(hass, served, monkeypatch) -> None:
    monkeypatch.setattr(dashboard, "_bundle_url", lambda: None)
    hass.config.components.add(dashboard.DASHBOARD_DOMAIN)
    await dashboard.async_setup_dashboard(hass)
    served.async_register_static_paths.assert_not_awaited()
    assert _plugins(hass) == []


def test_bundle_url_is_versioned_by_content(tmp_path, monkeypatch) -> None:
    monkeypatch.setattr(dashboard, "WWW_DIR", tmp_path)
    assert dashboard._bundle_url() is None
    (tmp_path / dashboard.UI_BUNDLE_NAME).write_text("one")
    first = dashboard._bundle_url()
    (tmp_path / dashboard.UI_BUNDLE_NAME).write_text("two")
    second = dashboard._bundle_url()
    assert first.startswith(f"{dashboard.STATIC_URL}/{dashboard.UI_BUNDLE_NAME}?v=")
    assert first != second
