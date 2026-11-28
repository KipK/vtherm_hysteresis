# Decisions

Adopted mechanisms and rejected approaches, with the reason. One row each; rewrite a row when the decision changes. Do not re-propose a rejected approach without new evidence.

## Adopted

| Decision | Reason |
| --- | --- |
| The plugin is a minimal, complete reference skeleton: every handler hook exists, unused ones are documented no-ops (cycle callbacks, `on_state_changed`) | Plugin authors copy the structure; they must see where each extension point belongs |
| The control law lives in `custom_components/vtherm_hysteresis/hysteresis/controller.py`, free of Home Assistant imports; `handler.py` is the only glue to VT | The law is unit-tested without Home Assistant and replaced without touching the lifecycle |
| The controller exposes the surface VT reads from a proportional algorithm (`on_percent`, `calculated_on_percent`, positional `calculate`) and is assigned to `thermostat.prop_algorithm` | VT reads these for clamping, safety and recalculation |
| Output is a duty request `max_on_percent` / `min_on_percent` sent to the cycle scheduler, not a direct relay command | VT's scheduler owns the underlyings, min on/off delays and cycle timing; the same law works for switches and valves |
| One defaults entry (unique id = domain) created silently at first install, plus optional per-thermostat entries; per-thermostat wins; options override data | Works with zero configuration, overridable per room |
| Per-thermostat entries key on the VT unique id | Survives entity id renames |
| Changing an entry reloads the affected VT thermostats | The handler reads configuration once, in `init_algorithm` |
| No `requirements` in `manifest.json`: the `vtherm_api` installed for VT is used | One copy of the contracts at runtime; no version conflict with VT's pin |
| Plugin config entries are detached from the devices of VT thermostats at each setup (`device_link.py`) | The function removes devices left by config-entry co-ownership; the product reason is not documented in the code (unverified) |
| Single-file-per-role layout, no sub-packages beyond `hysteresis/` | Easy to copy and to read |

## Rejected

| Approach | Why | Instead |
| --- | --- | --- |
| Importing private VT modules | Breaks when VT refactors; plugins must be portable | `vtherm_api` contracts only; a missing capability is added to `vtherm_api` first |
| Letting the handler switch the underlying device itself in the active path | Bypasses VT's cycle scheduler, delays and safety | `scheduler.start_cycle`; the direct turn-off exists only for HVAC off |
| Adding learning, model fitting or feedback logic to this plugin | It is the minimal reference; advanced behaviour belongs in dedicated algorithm plugins | Use a plugin such as SmartPI |
