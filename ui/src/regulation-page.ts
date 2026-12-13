/**
 * The regulation page of a Hysteresis thermostat, an entry of the menu of the thermostat: the widget of the overview, the
 * thresholds and powers in force, then the chart of the last 24 hours.
 *
 * Read-only. The values come from the last decision published on the climate entity; the chart reads the recorded attributes of
 * the same entity through the history element of `ha-better-history`, defined by the plugin under its own tag.
 */

import type { BetterHistoryConfig } from "@kipk/ha-better-history";
import { css, html } from "lit";
import type { TemplateResult } from "lit";

import { CARD_FRAME, HysteresisElement, sharedStyles } from "./base.js";
import { formatPercent, formatTemperature, temperatureUnit } from "./format.js";
import { regulationChart } from "./regulation.js";
import { readHysteresis } from "./state.js";
import type { HysteresisValues } from "./state.js";
import { t } from "./translations.js";
import type { TranslationKey } from "./translations.js";

/** The tag of the history element, distinct from the ones of other cards, which may load another version in the same page. */
export const HISTORY_TAG = "vtherm-hysteresis-history";

/** The regulation page. */
export class HysteresisRegulationPage extends HysteresisElement {
  static override styles = [
    sharedStyles,
    css`
      :host {
        padding: 16px;
      }
      h1 {
        font-size: 1.5rem;
        font-weight: 400;
        margin: 0 0 16px;
      }
      .cards {
        display: grid;
        gap: 16px;
      }
      .summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 16px;
      }
      .card-content {
        padding: 16px;
      }
      dl {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 12px 16px;
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
        font-size: 0.875rem;
      }
      dd {
        margin: 2px 0 0;
        font-size: 1.125rem;
        font-weight: 500;
      }
      .chart {
        display: flex;
        width: 100%;
        min-width: 0;
        height: min(360px, 46vh);
        min-height: 260px;
        --better-history-min-height: 0px;
      }
      .chart + .note {
        margin-top: 8px;
      }
    `,
  ];

  private _chart: { readonly key: string; readonly config: BetterHistoryConfig } | undefined;

  /** The chart, built again only when the entity, the unit or the language changes, so that the history is not fetched at every draw. */
  private _chartFor(climate: string, unit: string): BetterHistoryConfig {
    const key = `${climate}|${unit}|${this.hass?.language ?? ""}`;
    if (this._chart?.key !== key) {
      const config = regulationChart(climate, unit, { room: t("series.room"), setpoint: t("series.setpoint"), action: t("series.action") });
      this._chart = { key, config };
    }
    return this._chart.config;
  }

  override render(): TemplateResult {
    const hass = this.hass;
    const climate = this.climateId;
    const values = readHysteresis(this.climateState);
    if (hass === undefined || climate === undefined || values === undefined) {
      return html`<h1>${t("page.heading")}</h1>
        <ha-card style=${CARD_FRAME}><div class="card-content"><p class="note" role="status">${t("status.unavailable")}</p></div></ha-card>`;
    }
    return html`<h1>${t("page.heading")}</h1>
      <div class="cards">
        <div class="summary">
          <ha-card style=${CARD_FRAME}>
            <vtherm-hysteresis-widget .hass=${hass} .thermostatId=${this.thermostatId} .narrow=${this.narrow} .language=${this.language}></vtherm-hysteresis-widget>
          </ha-card>
          <ha-card style=${CARD_FRAME}><div class="card-content">${this._renderValues(values)}</div></ha-card>
        </div>
        <ha-card style=${CARD_FRAME}>
          <div class="card-content">
            <h2>${t("page.chart")}</h2>
            <vtherm-hysteresis-history
              class="chart"
              .hass=${hass}
              .config=${this._chartFor(climate, temperatureUnit(hass))}
              .language=${hass.language}
              .showControls=${false}
              .toolsOpen=${false}
              .showExportButton=${false}
              .showImportButton=${false}
              .showLineModeButtons=${false}
              .showTimeRangeSelector=${false}
            ></vtherm-hysteresis-history>
            <p class="note">${t("page.chart_note")}</p>
          </div>
        </ha-card>
      </div>`;
  }

  private _renderValues(values: HysteresisValues): TemplateResult {
    const hass = this.hass;
    if (hass === undefined) {
      return html``;
    }
    const temperature = (value: number | undefined) => this.value(formatTemperature(value, hass, 1));
    const delta = (value: number | undefined) => this.value(formatTemperature(value, hass, 2));
    return html`<h2>${t("page.values")}</h2>
      <dl>
        ${this._item("page.start_threshold", temperature(values.startThreshold))}
        ${this._item("page.stop_threshold", temperature(values.stopThreshold))}
        ${this._item("page.start_delta", delta(values.startDelta))}
        ${this._item("page.stop_delta", delta(values.stopDelta))}
        ${this._item("page.power_active", this.value(formatPercent(values.activePercent, hass)))}
        ${this._item("page.power_inactive", this.value(formatPercent(values.inactivePercent, hass)))}
      </dl>`;
  }

  private _item(label: TranslationKey, value: TemplateResult): TemplateResult {
    return html`<div><dt>${t(label)}</dt><dd>${value}</dd></div>`;
  }
}
