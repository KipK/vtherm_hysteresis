"""Declaration of the Hysteresis UI plugin of the Versatile Thermostat dashboard.

The dashboard (integration ``vtherm_dashboard``) is optional. When it is loaded, the plugin serves its JavaScript
module from a static path and declares it in the UI plugin registry of ``vtherm_api``; otherwise nothing is served or
declared and nothing is logged. A dashboard installed later is picked up at the next start of Home Assistant.
"""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from vtherm_api.log_collector import get_vtherm_logger
from vtherm_api.vtherm_api import VThermAPI

from .const import DOMAIN

_LOGGER = get_vtherm_logger(__name__)

DASHBOARD_DOMAIN = "vtherm_dashboard"
UI_PLUGIN_ID = DOMAIN  # the JavaScript module registers the same identifier
DASHBOARD_VERSION = ">=0.4.0,<1.0"  # dashboard versions whose plugin contract and widget grid the module uses
LOAD_AFTER = ["core"]  # the widget and the regulation page are placed relative to the core plugin
STATIC_URL = f"/{DOMAIN}_static"
WWW_DIR = Path(__file__).resolve().parent / "www"
UI_BUNDLE_NAME = "vtherm-hysteresis.js"

# Kept apart from hass.data[DOMAIN], whose keys are the loaded config entries (see async_unload_entry).
DATA_DASHBOARD = f"{DOMAIN}_dashboard"
_DATA_STATIC_SERVED = "static_served"
_DATA_BUNDLE_URL = "bundle_url"


def dashboard_is_loaded(hass: HomeAssistant) -> bool:
    """Return whether the Versatile Thermostat dashboard is loaded."""
    return DASHBOARD_DOMAIN in hass.config.components


def _bundle_url() -> str | None:
    """Return the URL of the module, versioned by its content so a browser never keeps a stale copy."""
    try:
        digest = hashlib.sha256((WWW_DIR / UI_BUNDLE_NAME).read_bytes()).hexdigest()[:12]
    except OSError:
        return None
    return f"{STATIC_URL}/{UI_BUNDLE_NAME}?v={digest}"


def declare_ui_plugin(hass: HomeAssistant) -> None:
    """Declare the module in the registry of the current API object (idempotent)."""
    url = hass.data.get(DATA_DASHBOARD, {}).get(_DATA_BUNDLE_URL)
    if url is None:
        return
    api = VThermAPI.get_vtherm_api(hass)
    if api is None:
        return
    try:
        api.register_ui_plugin(UI_PLUGIN_ID, url, DASHBOARD_VERSION, load_after=LOAD_AFTER)
    except ValueError as err:
        _LOGGER.warning("Hysteresis dashboard module not declared: %s", err)


async def async_setup_dashboard(hass: HomeAssistant) -> None:
    """Serve and declare the module when the dashboard is loaded."""
    if not dashboard_is_loaded(hass):
        return
    data = hass.data.setdefault(DATA_DASHBOARD, {})
    # Reading the bundle is file I/O: keep it off the event loop.
    url = await hass.async_add_executor_job(_bundle_url)
    if url is None:
        _LOGGER.warning("Hysteresis dashboard module missing: %s", WWW_DIR / UI_BUNDLE_NAME)
        return
    if not data.get(_DATA_STATIC_SERVED):
        try:
            await hass.http.async_register_static_paths(
                [StaticPathConfig(STATIC_URL, str(WWW_DIR), cache_headers=False)]
            )
        except RuntimeError:
            # The route survives a reload of the integration within one run of Home Assistant.
            _LOGGER.debug("Hysteresis static path %s already served", STATIC_URL)
        data[_DATA_STATIC_SERVED] = True
    data[_DATA_BUNDLE_URL] = url
    declare_ui_plugin(hass)
