/**
 * The widget of the overview of a Hysteresis thermostat: what the relay does and why, the room within the band of the two
 * thresholds, and the power asked of the cycle.
 *
 * Read-only. The dashboard draws the frame of a widget, so the widget draws none. Every value comes from the last decision that
 * the plugin publishes on the climate entity: nothing is computed again here.
 */

import { css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

import { HysteresisElement, sharedStyles } from "./base.js";
import { formatPercent, formatTemperature } from "./format.js";
import { bandScale, readHysteresis } from "./state.js";
import type { HysteresisValues } from "./state.js";
import { t } from "./translations.js";
import type { TranslationKey } from "./translations.js";

/** The text of each published reason. */
const REASON_KEYS: Readonly<Record<string, TranslationKey>> = {
  idle: "reason.idle",
  hvac_off: "reason.hvac_off",
  unsupported_hvac_mode: "reason.unsupported_hvac_mode",
  missing_temperature: "reason.missing_temperature",
  below_activation_threshold: "reason.below_activation_threshold",
  above_activation_threshold: "reason.above_activation_threshold",
  above_deactivation_threshold: "reason.above_deactivation_threshold",
  below_deactivation_threshold: "reason.below_deactivation_threshold",
  hold_in_band: "reason.hold_in_band",
};

/** The text of a reason; an unknown code is shown as it is. */
export function reasonText(reason: string | undefined): string | undefined {
  if (reason === undefined) {
    return undefined;
  }
  return Object.hasOwn(REASON_KEYS, reason) ? t(REASON_KEYS[reason] as TranslationKey) : reason;
}

/** The state of the relay, with its icon. */
function relayState(values: HysteresisValues): { readonly key: TranslationKey; readonly icon: string; readonly active: boolean } {
  if (values.mode === undefined || values.mode === "off") {
    return { key: "state.off", icon: "mdi:power-off", active: false };
  }
  if (values.isActive !== true) {
    return { key: "state.waiting", icon: "mdi:pause-circle-outline", active: false };
  }
  return values.mode === "cool"
    ? { key: "state.cooling", icon: "mdi:snowflake", active: true }
    : { key: "state.heating", icon: "mdi:fire", active: true };
}

/** The styles of the widget and of its gauge, shared with the regulation page that shows the widget. */
export const widgetStyles = css`
  :host {
    padding: 16px;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 4px;
  }
  .head h2 {
    margin: 0;
  }
  .state {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .state.active {
    color: var(--state-climate-heat-color, var(--vtherm-accent, var(--primary-color)));
  }
  .state.active.cool {
    color: var(--state-climate-cool-color, var(--vtherm-accent, var(--primary-color)));
  }
  ha-icon {
    --mdc-icon-size: 20px;
    flex: none;
  }
  .reason {
    color: var(--secondary-text-color);
    font-size: 0.875rem;
    margin-bottom: 16px;
  }
  .gauge {
    position: relative;
    height: 10px;
    margin: 16px 0 6px;
    border-radius: 5px;
    background: var(--divider-color);
  }
  .band {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 5px;
    background: var(--vtherm-accent, var(--primary-color));
    opacity: 0.35;
  }
  .setpoint {
    position: absolute;
    top: -3px;
    bottom: -3px;
    width: 2px;
    margin-left: -1px;
    background: var(--secondary-text-color);
  }
  .room {
    position: absolute;
    top: 50%;
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
    border-radius: 50%;
    box-sizing: border-box;
    border: 2px solid var(--card-background-color, #fff);
    background: var(--primary-text-color);
  }
  .thresholds {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.8125rem;
    color: var(--secondary-text-color);
  }
  .thresholds strong {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .room-line {
    margin-top: 4px;
    font-size: 0.875rem;
  }
  .power {
    display: flex;
    justify-content: space-between;
    margin-top: 16px;
  }
`;

/** The widget. */
export class HysteresisWidget extends HysteresisElement {
  static override styles = [sharedStyles, widgetStyles];

  protected override render(): TemplateResult {
    const hass = this.hass;
    const values = readHysteresis(this.climateState);
    if (hass === undefined || values === undefined) {
      return html`<h2>${t("widget.title")}</h2>
        <p class="note" role="status">${t("status.unavailable")}</p>`;
    }
    const state = relayState(values);
    const reason = reasonText(values.reason);
    return html`<div class="head">
        <h2>${t("widget.title")}</h2>
        <span class="state ${state.active ? "active" : ""} ${values.mode ?? ""}" role="status"><ha-icon icon=${state.icon}></ha-icon>${t(state.key)}</span>
      </div>
      ${reason === undefined ? nothing : html`<p class="reason">${reason}</p>`} ${this._renderGauge(values)}
      <p class="power"><span>${t("label.power")}</span> <strong>${this.value(formatPercent(values.powerPercent, hass))}</strong></p>`;
  }

  /** The band of the two thresholds, the setpoint and the room; nothing while a threshold is not published. */
  private _renderGauge(values: HysteresisValues): TemplateResult | typeof nothing {
    const hass = this.hass;
    const scale = bandScale(values);
    if (hass === undefined || scale === undefined || values.startThreshold === undefined || values.stopThreshold === undefined) {
      return nothing;
    }
    const temperature = (value: number | undefined) => this.value(formatTemperature(value, hass, 1));
    // The lower threshold starts the heating and stops the cooling; the labels follow the side each threshold is on.
    const startIsLow = values.startThreshold <= values.stopThreshold;
    const low = html`<span>${t(startIsLow ? "gauge.start" : "gauge.stop")} <strong>${temperature(startIsLow ? values.startThreshold : values.stopThreshold)}</strong></span>`;
    const high = html`<span>${t(startIsLow ? "gauge.stop" : "gauge.start")} <strong>${temperature(startIsLow ? values.stopThreshold : values.startThreshold)}</strong></span>`;
    return html`<div class="gauge" role="img" aria-label=${t("gauge.label")}>
        <div class="band" style=${`left: ${scale.bandFrom}%; width: ${scale.bandTo - scale.bandFrom}%`}></div>
        ${scale.setpoint === undefined ? nothing : html`<div class="setpoint" style=${`left: ${scale.setpoint}%`}></div>`}
        ${scale.room === undefined ? nothing : html`<div class="room" style=${`left: ${scale.room}%`}></div>`}
      </div>
      <div class="thresholds">${low}${high}</div>
      <p class="room-line">${t("gauge.room")} <strong>${temperature(values.room)}</strong></p>`;
  }
}
