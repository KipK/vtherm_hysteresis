# Testing

## Setup

- Virtualenv on a local (non-network) filesystem, Python 3.13 or newer (CI uses 3.14), then `pip install -r requirements_test.txt` (test plugins `pytest`, `pytest-asyncio`, `pytest-homeassistant`, `coverage`; it pulls `requirements_dev.txt`: `homeassistant` pinned, `vtherm-api` unpinned).
- Configuration: `pyproject.toml` `[tool.pytest.ini_options]` (`testpaths = ["tests"]`, `asyncio_mode = "auto"`).
- Run from the repository root: tests import `custom_components.vtherm_hysteresis...` and `tests/conftest.py` puts the root on `sys.path`.
- Never pass `-p no:logging`.

## Commands

| Goal | Command |
| --- | --- |
| Whole suite (quick) | `python -m pytest tests -q` |
| One file | `python -m pytest tests/test_controller.py -q` |
| One test | `python -m pytest tests/test_handler.py::test_update_attributes_exposes_hysteresis_diagnostics -q` |
| By keyword | `python -m pytest tests -q -k cool` |

Use the venv's interpreter. CI runs `pytest tests/` (`.github/workflows/pytest.yml`) with a checkout of the upstream VT repository and the repository root on `PYTHONPATH`. If a run lasts more than a couple of minutes, start it as a background job and wait for the completion notification; never poll.

## Layout and helpers

| File | Covers |
| --- | --- |
| `tests/conftest.py` | `sys.path`, package stubs (the integration `__init__.py` is never executed), minimal `Store` and `slugify` stubs when Home Assistant is not imported yet |
| `tests/test_controller.py` | Law: heat and cool activation / deactivation, hold in band, VT positional `calculate`, diagnostics |
| `tests/test_handler.py` | `control_heating` against a `MagicMock` thermostat runtime (`_make_thermostat`), scheduler `start_cycle` with `force`, `update_attributes` |
| `tests/test_device_link.py` | Both cleanup paths of `device_link.py` through `monkeypatch` |
| `tests/test_dashboard.py` | Serving and declaring the dashboard module (`hass` fixture, real `VThermAPI` registry) |
| `tests/test_dashboard_api.py` | Field table and validation, the three WebSocket commands (`hass_ws_client`); the config flow runs with `async_process_deps_reqs` and entry setup patched |
| `ui/test/*.test.ts` | Dashboard module: registration on the SDK fake host, pure readers, widget, page, settings card (`cd ui && npm test`, `npm run typecheck`) |

Async tests use `@pytest.mark.asyncio`; `asyncio_mode = "auto"` also accepts them undecorated.

## What to test

- Any change to the law: one test per threshold and per mode, plus the in-band hold and the edge equality (`<=` / `>=`).
- A change in `control_heating`: assert the `start_cycle` arguments (`on_percent`, `force`) and the off-mode branch.
- A new option: default value through the controller, diagnostics key, handler reading it.
- Not covered by tests: `custom_components/vtherm_hysteresis/__init__.py` (registration, reload filtering) and `custom_components/vtherm_hysteresis/config_flow.py`. A change there needs new tests with the Home Assistant test fixtures (real HA is available through the plugin).
- Tests must not depend on order or wall-clock time.

## Not done here

No coverage threshold, lint or type-check configuration exists in the repository.
