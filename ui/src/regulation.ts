/**
 * The chart of the regulation page: the room temperature, the setpoint and the action of the thermostat over the last 24 hours.
 *
 * The decision of Hysteresis (`specific_states`) is not recorded by Home Assistant, so the chart reads the recorded attributes of the
 * climate entity. With the action next to the room temperature, the history element shades the periods when the thermostat heats.
 * Nothing here calls the server or touches the DOM.
 */

import type { BetterHistoryConfig } from "@kipk/ha-better-history";

/** The chart covers the last 24 hours: no date picker is shown. */
export const HISTORY_HOURS = 24;

/** The labels of the series, translated by the caller. */
export interface SeriesLabels {
  readonly room: string;
  readonly setpoint: string;
  readonly action: string;
}

/** The chart of one climate entity, without date picker or tools; `unit` is the temperature unit of Home Assistant. */
export function regulationChart(climate: string, unit: string, labels: SeriesLabels): BetterHistoryConfig {
  return {
    hours: HISTORY_HOURS,
    showDatePicker: false,
    showEntityPicker: false,
    showImportButton: false,
    showExportButton: false,
    showTimeRangeSelector: false,
    showLineModeButtons: false,
    showLegend: true,
    showTooltip: true,
    showScale: true,
    showGrid: true,
    series: [
      { entity: climate, attribute: "current_temperature", label: labels.room, unit, group: "temperature", forced: true },
      { entity: climate, attribute: "temperature", label: labels.setpoint, unit, group: "temperature", forced: true, lineMode: "stair" },
      { entity: climate, attribute: "hvac_action", label: labels.action, forced: true },
    ],
  };
}
