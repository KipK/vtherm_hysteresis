# Architecture

## Code map

| File | Role |
| --- | --- |
| `custom_components/vtherm_hysteresis/__init__.py` | Integration setup. Registers the factory in the shared VT API (`_register_factory`), unregisters it when the last entry unloads, reloads the VT entries that use the plugin (`_reload_hysteresis_vtherms`). |
| `custom_components/vtherm_hysteresis/factory.py::HysteresisHandlerFactory` | `name` = algorithm identifier shown in VT's proportional-function choice; `create(thermostat)` returns a handler. |
| `custom_components/vtherm_hysteresis/handler.py::HysteresisHandler` | Lifecycle object VT drives (contract hooks). Reads the effective configuration, owns the controller and the `Store`, talks to the cycle scheduler, publishes diagnostics. |
| `custom_components/vtherm_hysteresis/hysteresis/controller.py::HysteresisController` | The control law. Pure Python, no Home Assistant import. Exposes the TPI-like surface VT reads from `prop_algorithm`. |
| `custom_components/vtherm_hysteresis/hysteresis/controller.py::HysteresisState` | Persisted relay state (dataclass). |
| `custom_components/vtherm_hysteresis/config_flow.py` | Config flow (defaults entry, per-thermostat entry) and options flow; schemas built from `custom_components/vtherm_hysteresis/const.py::DEFAULT_OPTIONS`. |
| `custom_components/vtherm_hysteresis/device_link.py::cleanup_config_entry_devices` | Detaches the plugin entry from devices of VT thermostats (device registry). |
| `custom_components/vtherm_hysteresis/const.py` | Domain, config keys, defaults, storage key. |
| `custom_components/vtherm_hysteresis/translations/{en,fr}.json` | Flow labels and errors; `en.json` is the reference. |

Size: every Python file is under 220 lines.

## Runtime flow

1. HA loads the integration: `async_setup` and `async_setup_entry` both call `_register_factory` (idempotent through the `factory_registered` flag in `hass.data`). `async_setup_entry` also runs the device cleanup, hooks the options update listener and, when HA is already running, reloads the VT entries that use `hysteresis`. During HA startup VT restores its entities itself, so no reload is done.
2. VT creates a thermostat whose proportional function is `hysteresis`: it calls `factory.create(thermostat)` then `handler.init_algorithm()`. If the plugin was not registered yet, VT creates the handler in its own `async_startup` (after HA started) and calls `on_scheduler_ready` and `async_added_to_hass` there.
3. `HysteresisHandler.init_algorithm` merges the configuration (below), builds the `Store` and the `HysteresisController`, and assigns the controller to `thermostat.prop_algorithm`.
4. `async_added_to_hass` restores the relay state; `async_startup` requests one forced control iteration through `on_state_changed`.
5. `control_heating`: runs `controller.calculate(...)`, then either turns the device off (HVAC off) or calls `scheduler.start_cycle(hvac_mode, on_percent, force=...)`; then refreshes attributes, writes the state and saves the `Store`.
6. VT's own `recalculate` also calls `controller.calculate(target, current, ext, slope, hvac_mode, ...)` positionally and reads `on_percent` and `calculated_on_percent` from `prop_algorithm`.
7. `update_attributes` (optional hook, VT calls it only when present) writes `controller.get_diagnostics()` into `specific_states["hysteresis"]`.
8. `remove` saves the state; unloading the last entry unregisters the factory and reloads VT entries.

## Configuration resolution

`HysteresisHandler._get_effective_config` starts from `DEFAULT_OPTIONS`, then applies one entry: the per-thermostat entry whose `target_vtherm_unique_id` equals the thermostat unique id, else the defaults entry (unique id = domain). On that entry `data` is applied, then `options` on top. Configuration is read once, in `init_algorithm`: a change takes effect only after the VT thermostat reloads, which `_async_update_options` triggers (targeted reload for a per-thermostat entry, all VT entries without their own entry for the defaults entry).

## Control law (`HysteresisController.calculate`)

- `hvac_mode` is normalized by `normalize_hvac_mode` (suffix match: heat, cool, off; anything else is unsupported).
- Heat: activate when `current <= target - hysteresis_on`, deactivate when `current >= target + hysteresis_off`. Cool mirrors it. Between the thresholds the previous state holds (`hold_in_band`).
- Off, unsupported mode or missing temperature force the relay inactive and set `last_reason`.
- `on_percent` = `max_on_percent` when active else `min_on_percent`.
- State persisted: `is_active`, `hvac_mode`, `last_reason` (`save_state` / `restore_state`).

## Copying this plugin (new algorithm plugin)

| Copy and rename | What to change |
| --- | --- |
| Folder `custom_components/<domain>/` and `manifest.json` | Domain, name, codeowners, URLs; keep `dependencies: versatile_thermostat`, `config_flow: true`. |
| `const.py` | Domain, algorithm identifier (the string users pick and VT stores in `proportional_function`), config keys, defaults, storage key. |
| `factory.py` | Return the new identifier from `name`; build the new handler in `create`. Nothing else. |
| `__init__.py` | Keep registration, unregistration and reload logic as is; rename the symbols. |
| `handler.py` | Keep the hook set; replace controller construction and the `control_heating` body. Keep optional hooks only if used. |
| `<algo>/controller.py` | Replace the law; keep it free of Home Assistant imports and keep `on_percent`, `calculated_on_percent` and a `calculate` accepting VT's positional call. |
| `config_flow.py`, `translations/` | Replace the schema fields and labels; keep the defaults entry plus per-thermostat entry model. |
| `device_link.py` | Copy unchanged. |
| `tests/` | `tests/conftest.py` (rename the integration package and path), handler / controller test patterns. |
| `brand/` | Replace the icon and logo images. |
| `.github/workflows/`, `hacs.json`, `.gitignore` | Rename the zip, the paths and the `hacs.json` name; also `pyproject.toml`, README and docs. |

Required of the handler (hooks of the `vtherm_api` handler contract): `init_algorithm`, `async_added_to_hass`, `async_startup`, `remove`, `control_heating`, `on_state_changed`, `on_scheduler_ready`, `should_publish_intermediate`. Optional and discovered by VT with `hasattr`: `update_attributes`.

## Where do I change X

| Change | Where |
| --- | --- |
| Control law, thresholds, reasons | `custom_components/vtherm_hysteresis/hysteresis/controller.py::HysteresisController.calculate`, then `tests/test_controller.py`, docs |
| New option | `const.py` (key, default, `DEFAULT_OPTIONS`), `config_flow.py::build_options_schema`, `handler.py::init_algorithm`, controller, both translation files, both docs languages, `get_diagnostics` |
| When the cycle restarts / what is published | `handler.py::HysteresisHandler.control_heating` (`_should_publish_intermediate`, `force`) |
| Persisted state fields | `HysteresisState`, `save_state`, `restore_state` |
| Diagnostics attribute | `HysteresisController.get_diagnostics`, `handler.py::update_attributes`, user doc "Tracking attributes" |
| Factory registration / reload rules | `__init__.py` |
| Flow steps and errors | `config_flow.py` and `translations/*.json` |

## Tests

`tests/test_controller.py` (law), `tests/test_handler.py` (handler against a mocked thermostat runtime), `tests/test_device_link.py` (both cleanup paths). No test covers `__init__.py` registration/reload or `config_flow.py`.
