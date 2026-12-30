# Hysteresis

## Purpose

This integration exposes a basic heating and cooling hysteresis controller to Versatile Thermostat through the external algorithm API.

It is intentionally simple and is meant to serve as a reference implementation for developers who want to plug another algorithm into VT.

## Parameters

### Activation delta

In heat mode, the controller requests active regulation when the room temperature drops below `target - hysteresis_on`.

In cool mode, the controller requests active regulation when the room temperature rises above `target + hysteresis_on`.

### Deactivation delta

In heat mode, the controller requests inactive regulation when the room temperature rises above `target + hysteresis_off`.

In cool mode, the controller requests inactive regulation when the room temperature drops below `target - hysteresis_off`.

### Active power (`max_on_percent`)

The duty-cycle fraction sent to the cycle scheduler when regulation is active. A value of `1.0` means 100 % (default). Reduce this to cap the active command sent to the underlying device.

Range: `0.0` – `1.0`. Default: `1.0`.

### Inactive power (`min_on_percent`)

The duty-cycle fraction sent to the cycle scheduler when regulation is inactive. A value of `0.0` means completely off (default). Set a non-zero value to keep a valve partially open while the relay is inactive.

Range: `0.0` – `1.0`. Default: `0.0`.

When the requested duty changes, Hysteresis asks VT to restart the cycle
without waiting for the current cycle to finish. The displayed duty is a
request; the device state and room temperature may respond later.

## Tracking attributes

The controller exposes its latest decision under `specific_states.hysteresis`:

- `is_active`
- `hvac_mode`
- `on_percent`
- `last_reason`
- `activation_threshold`
- `deactivation_threshold`
- `hysteresis_on`
- `hysteresis_off`
- `max_on_percent`
- `min_on_percent`

## Configuration modes

The config flow supports two scopes:

- global defaults applied when no thermostat-specific plugin entry exists
- thermostat-specific settings bound to one VT entity

## VTherm dashboard

The VTherm dashboard (integration `vtherm_dashboard`, version 0.4 or later) is an optional companion. When it is installed, Hysteresis adds its screens to it automatically, with no setting. If the dashboard is installed after Hysteresis, restart Home Assistant. Without it, nothing changes.

For a thermostat that uses the Hysteresis algorithm:

- a **Hysteresis** widget on the overview: whether the relay heats (or cools), waits or is off, the reason of the last decision, the room temperature on a gauge between the start and stop thresholds with the setpoint, and the power asked;
- a **Regulation** page right under the overview in the menu of the thermostat: the widget, the thresholds, deltas and powers in force, and a chart of the last 24 hours (room temperature, setpoint, periods when the thermostat heats);
- a **Hysteresis settings** section at the end of the menu, under a **Hysteresis** heading. It shows whether the thermostat uses the defaults or its own settings. **Customize this thermostat** creates its own settings from the values in force; **Use the defaults** deletes them after a confirmation. The settings of a thermostat that uses the defaults are shown read-only.

The general configuration of the dashboard contains a **Hysteresis defaults** section, under the same heading, with the number of thermostats that use them.

Only an administrator can read or change the settings. A value out of its range is refused on its field and nothing is saved. Saving reloads the thermostats concerned, as the options flow does.

## Persistence

The relay state is stored in Home Assistant storage so the controller can resume with a consistent band state after a restart.
