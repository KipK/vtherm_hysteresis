# Hysteresis module of the VTherm dashboard

Sources of the JavaScript module that the integration declares to the Versatile Thermostat dashboard (plugin `vtherm_hysteresis`, see
`custom_components/vtherm_hysteresis/dashboard.py`). For a thermostat that uses Hysteresis it adds a read-only widget to the overview, a
regulation page under the overview, and the settings section; the general configuration gets the section of the defaults (the same
element draws both sections).

The built module, `custom_components/vtherm_hysteresis/www/vtherm-hysteresis.js`, is **committed**: Home Assistant and HACS install the
component as it is, and nothing builds it at install time. Rebuild it and commit it in the same commit as the sources.

## Build and test

Node 22.12 or later is required.

```bash
cd ui
npm install          # or `npm ci` to follow package-lock.json exactly
npm run typecheck    # tsc --noEmit
npm test             # vitest run (happy-dom, fake dashboard of the SDK)
npm run build        # writes ../custom_components/vtherm_hysteresis/www/vtherm-hysteresis.js
```

The build is deterministic: two builds from the same sources and the same `package-lock.json` give the same bytes. The module is a
single ES module with the SDK bundled, because the dashboard page defines no import map; it has no bare import and no chunk.

## Sources

| File | Role |
| --- | --- |
| `src/main.ts` | Defines the elements (the history element of `ha-better-history` under its own tag), registers the plugin, its contributions and their visibility. |
| `src/state.ts` | Pure reading of `specific_states.hysteresis` and of the temperatures of the climate entity; scale of the band gauge. |
| `src/format.ts` | Number, percent and temperature formats; a missing value is a dash, never zero. |
| `src/base.ts` | Base element: properties of the dashboard, language, climate entity, quiet redraw; frame of the cards of a menu page. |
| `src/widget.ts` | The widget of the overview. |
| `src/regulation.ts`, `src/regulation-page.ts` | The chart configuration, and the regulation page. |
| `src/settings-api.ts` | The three admin commands of the settings, and the read of the labels from the Home Assistant translations of the integration. |
| `src/settings-fields.ts` | Pure rules of the settings: selectors, labels, draft. |
| `src/settings-card.ts` | The settings section: own Discard and Save, scope switch. |
| `src/translations.ts` | English and French catalogs. |
