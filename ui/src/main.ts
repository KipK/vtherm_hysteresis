/**
 * The entry point of the Hysteresis UI plugin of the Versatile Thermostat dashboard.
 *
 * For a thermostat that regulates with Hysteresis: a read-only widget on its overview (the relay, its reason, the room within the
 * band, the power), and a regulation page right under the overview in its menu (the widget, the thresholds and powers, the chart of
 * the last 24 hours). Two settings sections at the end of their menu, under a Hysteresis heading: one in the menu of such a
 * thermostat and one in the general configuration for the defaults, drawn by the same element. The elements are defined before the
 * plugin registers: the dashboard creates them when it shows a contribution.
 */

import { defineHaBetterHistory } from "@kipk/ha-better-history";
import { registerUiPlugin } from "@vtherm/dashboard-sdk";

import { HISTORY_TAG, HysteresisRegulationPage } from "./regulation-page.js";
import { HysteresisSettingsCard } from "./settings-card.js";
import { isHysteresisThermostat } from "./state.js";
import { translations } from "./translations.js";
import { HysteresisWidget } from "./widget.js";

/** The identifier of the plugin, the one that Python declares. */
export const PLUGIN_ID = "vtherm_hysteresis";

/** Define an element once: a module can be imported again, in a test or after a hot update. */
function define(tag: string, element: CustomElementConstructor): void {
  if (customElements.get(tag) === undefined) {
    customElements.define(tag, element);
  }
}

define("vtherm-hysteresis-widget", HysteresisWidget);
define("vtherm-hysteresis-settings", HysteresisSettingsCard);
define("vtherm-hysteresis-regulation", HysteresisRegulationPage);
// Its own tag: other cards define the same element under another tag, possibly from another version of the library.
defineHaBetterHistory(HISTORY_TAG);

registerUiPlugin({
  id: PLUGIN_ID,
  translations,
  contributions: {
    thermostat_config: [
      {
        id: `${PLUGIN_ID}.tab.main`,
        title: "section.title",
        icon: "mdi:arrow-expand-vertical",
        // Its own heading at the end of the menu: these settings belong to the Hysteresis integration, saved and applied by it, not
        // to the configuration of Versatile Thermostat.
        group: "menu.group",
        component: "vtherm-hysteresis-settings",
        placement: { last: true },
        // The section writes by itself, through the commands of the integration: it draws its own Discard and Save.
        save_actions: "component",
        visible: ({ values }) => isHysteresisThermostat(values),
      },
      {
        id: `${PLUGIN_ID}.tab.regulation`,
        title: "page.title",
        icon: "mdi:chart-line",
        // Right under the overview of the thermostat, without a heading, as a second view of it.
        placement: { after: "core.page.thermostat_overview" },
        component: "vtherm-hysteresis-regulation",
        // A read-only page: it has nothing to save, so the dashboard must not draw its save actions.
        save_actions: "component",
        visible: ({ values }) => isHysteresisThermostat(values),
      },
    ],
    general_config: [
      {
        id: `${PLUGIN_ID}.general.main`,
        title: "section.defaults_title",
        icon: "mdi:arrow-expand-vertical",
        group: "menu.group",
        component: "vtherm-hysteresis-settings",
        placement: { last: true },
        save_actions: "component",
      },
    ],
    thermostat_widget: [
      {
        id: `${PLUGIN_ID}.widget.main`,
        component: "vtherm-hysteresis-widget",
        size: { columns: 1, rows: 2 },
        placement: { after: "core.widget.alerts" },
        visible: ({ values }) => isHysteresisThermostat(values),
      },
    ],
  },
});
