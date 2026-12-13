# Project

## What it is

`custom_components/vtherm_hysteresis/` is a Home Assistant custom integration (domain `vtherm_hysteresis`, service type, no entities, no platforms) that registers one proportional-algorithm plugin, `hysteresis`, in the Versatile Thermostat (VT) plugin registry. A VT thermostat whose proportional function is `hysteresis` gets a relay controller instead of TPI: two thresholds around the setpoint, an active duty (`max_on_percent`) and an inactive duty (`min_on_percent`) sent to VT's cycle scheduler.

It is also the **reference skeleton** of a VT algorithm plugin. Other plugins copy its structure (see `context/architecture.md`, section "Copying this plugin"), so the code stays small and every contract hook is present and commented.

Scope of plugin algorithms in VT (README): they replace the built-in TPI, so they only apply to over_switch, over_valve and over_climate-with-valve-control thermostats.

## Related repositories

| Repository | Role for this project |
| --- | --- |
| `versatile_thermostat` (VT) | Host integration: owns the thermostat entities, the `proportional_function` option, the cycle scheduler; calls the handler. Declared as a manifest dependency. |
| `vtherm_api` | Published package with the contracts used here (`InterfacePropAlgorithmFactory`, `InterfacePropAlgorithmHandler`, `InterfaceThermostatRuntime`, `InterfaceCycleScheduler`, `VThermAPI`, `get_vtherm_logger`). A contract change happens there first. |
| `vtherm_smartpi`, `vtherm_adaptive_tpi` | Other algorithm plugins; SmartPI uses the same hooks with real logic (learning, cycle feedback). |

## Dependencies and versions

- `manifest.json`: `dependencies` = `versatile_thermostat`; `after_dependencies` = `http`, `vtherm_dashboard` (optional dashboard); `requirements` = `vtherm_api>=0.14.1` (first release with the UI plugin registry used by `dashboard.py`).
- `manifest.json` `version` is a placeholder in the repository; the release workflow writes the tag into it (`workflows/release.md`). `pyproject.toml` has its own version and is not used for shipping.
- `hacs.json`: minimum Home Assistant version, `zip_release` with the file name `vtherm_hysteresis.zip`.
- Test environment: `requirements_test.txt` (test plugins, includes `pytest-homeassistant`) -> `requirements_dev.txt` (`homeassistant` pinned, `vtherm-api` unpinned, frontend and media helpers). `pyproject.toml` sets `requires-python`, `asyncio_mode = "auto"` and `-p no:respx` (respx imports httpx before Home Assistant aliases it).
- Dashboard module: `ui/` (Node 22.12+, Vite, Vitest, TypeScript, Lit, `@vtherm/dashboard-sdk`, `@kipk/ha-better-history`); the built `custom_components/vtherm_hysteresis/www/vtherm-hysteresis.js` is committed, and the `.github/workflows/ui.yml` workflow fails when it differs from a fresh build.
- Public contracts only: imports from VT internals are forbidden; the only VT identifiers hard-coded are the VT domain string (`custom_components/vtherm_hysteresis/__init__.py::VT_DOMAIN`) and the `proportional_function` config key (`custom_components/vtherm_hysteresis/const.py`).

## Conventions

- Config entry identity: the defaults entry has unique id equal to the domain; a per-thermostat entry has unique id `<domain>-<VT unique id>` and stores the target VT **unique id** (resolved from the entity registry), not the entity id.
- Persisted state: one HA `Store` per thermostat, key built from the slugified thermostat name (`custom_components/vtherm_hysteresis/const.py::STORAGE_KEY`).
- Diagnostics: published under the thermostat attribute `specific_states.hysteresis`.
- Translations: `en` and `fr` only; docs in `documentation/en`, `documentation/fr`, plus `README.md` and `README.fr.md` (`workflows/docs-i18n.md`).
- Releases are tags `X.Y.Z` on `main`; the changelog is a hand-written `CHANGELOG.md`.
