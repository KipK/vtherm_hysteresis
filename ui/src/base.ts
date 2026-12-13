/**
 * The base element of the plugin: the properties the dashboard sets, the language, the climate entity of the thermostat and the
 * decision to draw again.
 *
 * Home Assistant gives a new `hass` at every state change of the instance. An element is drawn again only when something it shows
 * changes: its own properties, the state object of the climate entity, the unit or the language.
 */

import type { Hass, HassState } from "@vtherm/dashboard-sdk";
import { LitElement, css, html } from "lit";
import type { TemplateResult } from "lit";

import { MISSING, temperatureUnit } from "./format.js";
import { findClimate } from "./state.js";
import { t, translations } from "./translations.js";

/** What a draw depends on in `hass`. */
interface Snapshot {
  readonly climate: HassState | undefined;
  readonly unit: string;
  readonly language: string;
  readonly locale: string | undefined;
}

/**
 * The frame of a card of a menu page (settings, regulation): drawn by the plugin, because the dashboard adds no card around the
 * entries of the menu. No maximum width: the card fills the page, as the native pages do.
 */
export const CARD_FRAME =
  "background-color: var(--vtherm-surface, var(--card-background-color)); border: 1px solid var(--vtherm-border, var(--divider-color)); border-radius: var(--ha-card-border-radius, 12px); display: block";

/** The styles every element shares. Only the variables of the theme: no color of its own. */
export const sharedStyles = css`
  :host {
    display: block;
    box-sizing: border-box;
    color: var(--primary-text-color);
    min-width: 0;
  }
  h2 {
    font-size: 1rem;
    font-weight: 500;
    margin: 0 0 12px;
  }
  h3 {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--secondary-text-color);
    margin: 12px 0 4px;
  }
  p {
    margin: 0;
  }
  .note,
  .missing {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`;

/** The base class of the elements of the plugin. */
export abstract class HysteresisElement extends LitElement {
  static override properties = {
    hass: { attribute: false },
    narrow: { attribute: false, type: Boolean },
    thermostatId: { type: String },
    // Changes with the language of the user, so that the texts are drawn again.
    language: { type: String },
  };

  /** The state of Home Assistant, given by the dashboard. */
  declare hass: Hass | undefined;
  /** Whether the dashboard is shown on a narrow screen. */
  declare narrow: boolean;
  /** The configuration entry of the thermostat, not its `climate` entity; empty for the defaults. */
  declare thermostatId: string;
  /** The language of the user, set by the dashboard. */
  declare language: string;

  private _snapshot: Snapshot | undefined;
  private _discovered: { readonly entities: unknown; readonly devices: unknown; readonly id: string; readonly climate: string | undefined } | undefined;

  constructor() {
    super();
    this.narrow = false;
    this.thermostatId = "";
    this.language = "";
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._syncLanguage();
  }

  /** The climate entity of the thermostat, found again only when the registries or the thermostat change. */
  protected get climateId(): string | undefined {
    const hass = this.hass;
    if (hass === undefined || this.thermostatId === "") {
      return undefined;
    }
    const known = this._discovered;
    if (known !== undefined && known.entities === hass.entities && known.devices === hass.devices && known.id === this.thermostatId) {
      return known.climate;
    }
    const climate = findClimate(hass, this.thermostatId);
    this._discovered = { entities: hass.entities, devices: hass.devices, id: this.thermostatId, climate };
    return climate;
  }

  /** The state of the climate entity, undefined when it is not found. */
  protected get climateState(): HassState | undefined {
    const climate = this.climateId;
    return climate === undefined ? undefined : this.hass?.states[climate];
  }

  protected override shouldUpdate(changed: Map<PropertyKey, unknown>): boolean {
    const hass = this.hass;
    if (hass === undefined) {
      return true;
    }
    const next: Snapshot = { climate: this.climateState, unit: temperatureUnit(hass), language: hass.language, locale: hass.locale?.language };
    const previous = this._snapshot;
    this._snapshot = next;
    const onlyHass = changed.size === 1 && changed.has("hass");
    if (!onlyHass || previous === undefined) {
      return true;
    }
    return previous.climate !== next.climate || previous.unit !== next.unit || previous.language !== next.language || previous.locale !== next.locale;
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    super.updated(changed);
    if (changed.has("hass")) {
      this._syncLanguage();
    }
  }

  /** Adopt the language of the dashboard, and draw again once its catalog is loaded. */
  private _syncLanguage(): void {
    const language = this.hass?.language;
    if (language === undefined || language === translations.language) {
      return;
    }
    void translations.setLanguage(language).then(() => this.requestUpdate());
  }

  /** A value that may be missing: the dash is hidden from a screen reader, which hears "unavailable" instead. */
  protected value(text: string): TemplateResult {
    return text === MISSING
      ? html`<span class="missing"><span aria-hidden="true">${MISSING}</span><span class="sr-only">${t("common.unavailable")}</span></span>`
      : html`${text}`;
  }
}
