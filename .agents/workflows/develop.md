# Develop

Rules for Python code in this repository. Binding rules: `AGENTS.md` and `context/principles.md`. Code map: `context/architecture.md`.

## Where code goes

- Control law and its state: `custom_components/vtherm_hysteresis/hysteresis/controller.py`, no Home Assistant import, no I/O.
- VT lifecycle, configuration merge, persistence, scheduler calls: `custom_components/vtherm_hysteresis/handler.py`.
- Registration, reload rules: `custom_components/vtherm_hysteresis/__init__.py`. Identifier and keys: `custom_components/vtherm_hysteresis/const.py` (no string literal for a config key elsewhere).
- Flow schemas and steps: `custom_components/vtherm_hysteresis/config_flow.py`, labels in both translation files.
- Only `vtherm_api` contracts and Home Assistant APIs are imported; never a VT module.

## How code is written

- Python with `from __future__ import annotations`, type hints on new code, docstrings in English that say why (they are read by people copying this plugin).
- `vtherm_api` types used only for annotations go under `TYPE_CHECKING` in `handler.py` and `controller.py`, so unit tests do not need the package.
- Logging: `__init__.py` uses the VT logger helper (`get_vtherm_logger`), `handler.py` the standard `logging`; messages about a thermostat are prefixed with it (`%s - ...`).
- Early returns, small functions, named constants (`const.py`), no magic numbers. Diagnostics values are plain (strings and numbers), the reasons are short snake_case identifiers.
- No swallowed errors: a broad `except` needs a logged error and a comment saying why (see `async_added_to_hass`).

## Performance and event loop

- Everything in the handler runs in the event loop: no blocking I/O, no sleeps, no heavy computation per call.
- `control_heating` runs on every cycle tick and, through `on_state_changed`, after every VT `update_states` (twice when the state changed, see `context/pitfalls.md`); avoid adding work or additional state writes there (it already saves the `Store` and writes the HA state once).
- Release anything registered: update listeners through `entry.async_on_unload`, scheduler callbacks stay bound to a handler that VT recreates on reload.

## Adding an option

Follow "Where do I change X" in `context/architecture.md`: constant and default, flow schema, handler read, controller, diagnostics, both translation files, both documentation languages, a test.

## Before handing over

1. Targeted tests (`workflows/testing.md`), then the full suite once.
2. `git --no-pager diff`: re-read every line; no leftover debug, no unrelated change.
3. Docs and translations updated in every language (`workflows/docs-i18n.md`).
4. `python3 .agents/scripts/check_memory.py`; memory line per `workflows/memory-maintenance.md`.
5. Give a brief English commit message; do not commit.
