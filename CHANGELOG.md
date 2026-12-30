# Changelog

## 0.1.0

- Initial scaffold of the Versatile Thermostat Hysteresis integration

## [0.1.1]

- replace vtherm api to main repo



## [0.1.4]

switch to official vtherm_api package

## [0.1.5]

Align prop handler state change hook with changed flag API

## [0.1.6]

remove vtherm_api dependency ( use VT installed one )

## [0.2.0]

feat: bind hysteresis plugin config entry to VTherm device

Add device registry binding so VTherm thermostats using the hysteresis
algorithm appear under the integration panel, grouped by their applied
config entry (global defaults or dedicated).

## [0.3.0]

feat: Add symmetric heat/cool control
- Use a neutral active relay state
- Support cool-mode activation/deactivation thresholds
- Expose hysteresis diagnostics attributes
- Update tests, translations, and documentation

## [0.3.1]

- Fix Hysteresis config entry device ownership cleanup for HA >= 2026.8.0

## [0.4.0]

- VTherm dashboard (optional, version 0.4 or later): a Hysteresis widget on the overview of a thermostat (relay state, reason, room within the band, power), a Regulation page (thresholds, powers, 24 hour chart) and the Hysteresis settings in the menu of a thermostat and in the general configuration, saved through admin WebSocket commands that share the validation of the options flow
- The options flow shows a description of each setting
- Requires `vtherm_api` 0.14.1 or later

## [0.4.1]

- Fix a threshold crossing that could wait for the end of the running cycle: the heater (or cooler) switches as soon as the requested power changes, instead of staying on at 0% demand
- Turning the thermostat off cancels the running cycle even when the device is in its off phase
- Fix repeated start attempts when power shedding refuses a start and the room is colder than the shedding temperature
