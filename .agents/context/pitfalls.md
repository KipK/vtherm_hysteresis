# Pitfalls

Durable traps that cost time and will bite again. One bullet each, by theme. Remove a bullet when the code no longer has the trap.

## Contract with VT

- VT reads `on_percent` and `calculated_on_percent` from `thermostat.prop_algorithm` (the controller), applies its own `max_on_percent` clamp and the safety default on top, and calls `calculate(target, current, ext, slope, hvac_mode, ...)` **positionally**. The controller therefore takes `hvac_mode` from the third extra positional argument when no keyword is given (`HysteresisController.calculate`); changing that signature breaks VT's `recalculate` silently.
- VT can recalculate the controller before `control_heating`, so detect a requested duty transition against the last scheduler handoff, not the current controller state. Coalesce overlapping control requests without waiting on the in-flight call: a scheduler callback can re-enter the handler in the same task. Never replay a request that was just handed over unchanged: a turn-on refused by power shedding calls the handler back each time, and the duty stays positive when the room is colder than the shedding temperature.
- `update_attributes` is not part of the `vtherm_api` handler contract: VT calls it only when `hasattr` finds it, so a misspelled name fails silently. The handler also reaches the private `_attr_extra_state_attributes` of the thermostat and silently returns when `specific_states` is not a dict.
- `HysteresisHandler.on_state_changed` forces a control iteration on every VT `update_states`, including those where VT already ran `control_heating`: a state change gives two iterations, two state writes, two `Store` saves and a forced cycle restart. A copied plugin that restarts cycles or does work per iteration should act on `changed` instead.
- VT may create the handler late: when the plugin is not registered at entity creation, VT builds it in its own startup and replays `on_scheduler_ready` and `async_added_to_hass` there. A handler must not assume the scheduler exists in `init_algorithm`; `control_heating` falls back to `thermostat.cycle_scheduler` when `on_scheduler_ready` was not received.
- In HVAC off the controller still returns `min_on_percent` as `on_percent` (it can be non zero); the handler turns the device off explicitly in that branch, so never rely on `on_percent == 0` to mean off.

## Configuration and lifecycle

- The configuration is read only in `init_algorithm`. Anything that changes it must reload the VT thermostat (`__init__.py::_reload_hysteresis_vtherms`); adding a state-changing option without the reload leaves the old value in use until restart.
- Per-thermostat entries store the VT **unique id**, not the entity id; the config flow resolves it through the entity registry and shows `invalid_entity` when the entity has no registry entry.
- `config_flow.py::async_step_user` creates the defaults entry silently with `DEFAULT_OPTIONS` on first install and goes straight to the per-thermostat step afterwards; `async_step_global` is never reached from the user step. The defaults are edited through the options flow of that entry.
- The abort reasons raised by `_abort_if_unique_id_configured` are HA's `already_configured`; the translation files only define `single_instance_allowed`, which no code raises.
- `async_unload_entry` decides that the last entry unloaded by counting the keys of `hass.data[DOMAIN]`: anything else stored there keeps the factory registered forever. The dashboard keeps its state under `hass.data[dashboard.DATA_DASHBOARD]` for that reason.
- `async_setup_entry` reloads VT entries only when `hass.state` is running; at startup VT restores itself and an extra reload would disturb state restore.
- `device_link.py` uses a helper from Home Assistant core that exists only in recent versions; the fallback branch handles older ones. Both branches are tested: keep both when touching it.
- Never cache the VT climate entity id in the handler: Home Assistant can rename it. Key anything on the VT unique id or read `thermostat.entity_id` when needed. A plugin entity following the climate must track registry entity id changes; plugin entity classes with add/remove hooks define `async_entity_id_changed` (details in `documentation/en/technical_doc.md`).

## Persistence and performance

- `HysteresisHandler.control_heating` saves the `Store` on every iteration (`async_create_task(store.async_save(...))`). This includes the extra forced iteration from `on_state_changed`; a copied plugin that iterates often should use `Store.async_delay_save`.
- `remove` schedules its save with `hass.async_create_task`; it is not awaited, because VT's `remove` hook is synchronous.

## Tests

- `tests/conftest.py` installs lightweight stubs of `homeassistant.helpers.storage` and `homeassistant.util` only when `homeassistant` is not yet imported, and stubs the integration packages so `__init__.py` is never executed. With the `pytest-homeassistant` plugin installed the real Home Assistant is already imported, the stubs are skipped, and `tests/test_device_link.py` needs it (it imports the real registry helpers).
- `handler.py` and `controller.py` must keep their `vtherm_api` imports under `TYPE_CHECKING` (or absent); a runtime import makes the unit tests need the package.
- Never run pytest with `-p no:logging`.

## Docs and translations

- `custom_components/vtherm_hysteresis/translations/fr.json` is written without accents (ASCII); `README.fr.md` and `documentation/fr/*` use accents. Keep each file's convention.
- CI does not compare translation keys or documentation languages: parity is checked by hand (`workflows/docs-i18n.md`).

## Release and CI

- The release workflow marks the GitHub release as a pre-release and writes the tag into `manifest.json` inside the CI checkout only; the committed `version` stays a placeholder.
- `.github/workflows/pytest.yml` runs on Python 3.14 against the upstream VT checkout on `PYTHONPATH` and unpinned packages; local environments from `requirements_test.txt` pin Home Assistant, so a failure that appears only in CI is usually version drift.
- The dashboard module in `custom_components/vtherm_hysteresis/www/` is a build output that is committed: a change under `ui/src` without `npm run build` fails the `.github/workflows/ui.yml` workflow, and the release zip would ship the old module.
