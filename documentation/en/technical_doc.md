# Technical documentation

## Architecture

The repository mirrors the structure of a complete external algorithm integration:

- `__init__.py` registers the algorithm factory in `VThermAPI`
- `factory.py` exposes the identifier used by VT to instantiate the handler
- `handler.py` implements the runtime lifecycle expected by `InterfacePropAlgorithmHandler`
- `hysteresis/controller.py` contains the isolated control law
- `config_flow.py` provides global and per-thermostat configuration entries; its fields come from `config_fields.py`, shared with the dashboard commands
- `dashboard.py` serves and declares the optional VTherm dashboard module (`www/vtherm-hysteresis.js`, built from `ui/`) through `VThermAPI.register_ui_plugin`, only when `vtherm_dashboard` is loaded
- `dashboard_api.py` provides the admin WebSocket commands `vtherm_hysteresis/config/get`, `config/save` and `config/scope` used by the dashboard settings

## Interface contract

The handler implements the following methods from `vtherm_api.interfaces.InterfacePropAlgorithmHandler`:

- `init_algorithm`
- `async_added_to_hass`
- `async_startup`
- `remove`
- `control_heating`
- `on_state_changed`
- `on_scheduler_ready`
- `should_publish_intermediate`
- `update_attributes`

Each method is kept in the scaffold even when the hysteresis use case does not need complex logic, so plugin developers can see where each extension point belongs.

## Entity id changes

Home Assistant can change the entity id of the VT climate entity (a rename in the entity registry). The handler is not an entity and keeps nothing keyed on that entity id:

- per-thermostat entries store the VT unique id, resolved through the entity registry by the config flow
- the `Store` key comes from the thermostat name
- `thermostat.entity_id` is read when it is needed, never cached

A plugin that adds its own entities following the thermostat (a diagnostics sensor for example) must follow the entity id changes of the climate entity: Home Assistant never re-adds an entity when another integration's entity is renamed. Track `async_track_entity_registry_updated_event` on the climate entity id and move the state listeners to the new entity id. Each entity class of the plugin that defines `async_added_to_hass` or `async_will_remove_from_hass` also defines `async_entity_id_changed`, so Home Assistant changes its own entity id in place.

## Scheduler interaction

The controller does not switch hardware directly. It computes an `on_percent` and forwards that request to the VT cycle scheduler:

- `max_on_percent` is sent when heat or cool regulation is active (default `1.0`)
- `min_on_percent` is sent when heat or cool regulation is inactive (default `0.0`)

Both values are configurable per thermostat so that users can cap active power at 80 % or keep a valve slightly open when regulation is inactive.

The handler forces a cycle restart when the requested duty changes. It compares
the current calculation with the last request forwarded to the scheduler,
because VT can recalculate the controller before calling the handler.

## Published diagnostics

The handler publishes a compact diagnostics payload under `specific_states.hysteresis` with the relay state, normalized HVAC mode, requested `on_percent`, latest decision reason and thresholds used by the latest calculation.
