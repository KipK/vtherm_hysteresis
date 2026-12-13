/** The regulation page and its chart. */

import { createFakeHass } from "@vtherm/dashboard-sdk/testing";
import type { FakeHass } from "@vtherm/dashboard-sdk/testing";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { HysteresisRegulationPage } from "../src/regulation-page.js";
import { HISTORY_HOURS, regulationChart } from "../src/regulation.js";
import { translations } from "../src/translations.js";
import { HysteresisWidget } from "../src/widget.js";
import { CLIMATE, THERMOSTAT_ID, climateAttributes, mount, registerThermostat, textOf } from "./helpers.js";

const TAG = "vtherm-hysteresis-regulation";
let hass: FakeHass;

beforeAll(() => {
  if (customElements.get(TAG) === undefined) {
    customElements.define(TAG, HysteresisRegulationPage);
  }
  if (customElements.get("vtherm-hysteresis-widget") === undefined) {
    customElements.define("vtherm-hysteresis-widget", HysteresisWidget);
  }
});

beforeEach(async () => {
  hass = createFakeHass();
  await translations.setLanguage("en");
});

afterEach(() => {
  document.body.replaceChildren();
});

const root = (element: HTMLElement): ShadowRoot => element.shadowRoot as ShadowRoot;

describe("the chart", () => {
  it("reads the recorded attributes of the climate entity over 24 hours, the action beside the room for the heating shade", () => {
    const config = regulationChart(CLIMATE, "°C", { room: "Room", setpoint: "Setpoint", action: "Action" });
    expect(config.hours).toBe(HISTORY_HOURS);
    expect(config.showDatePicker).toBe(false);
    expect(config.series?.map((series) => [series.entity, series.attribute, series.label, series.unit])).toEqual([
      [CLIMATE, "current_temperature", "Room", "°C"],
      [CLIMATE, "temperature", "Setpoint", "°C"],
      [CLIMATE, "hvac_action", "Action", undefined],
    ]);
  });
});

describe("the page", () => {
  it("shows the widget, the thresholds and powers in force, and the chart, each in its own framed card", async () => {
    registerThermostat(hass);
    const element = await mount(TAG, hass);
    const text = textOf(element);
    expect(text).toContain("Hysteresis regulation");
    expect(text).toContain("Start threshold");
    expect(text).toContain("19.7 °C");
    expect(text).toContain("0.30 °C");
    expect(text).toContain("Power when inactive");
    const widget = root(element).querySelector("vtherm-hysteresis-widget") as HysteresisWidget;
    expect(widget.thermostatId).toBe(THERMOSTAT_ID);
    const chart = root(element).querySelector("vtherm-hysteresis-history") as HTMLElement & { config: ReturnType<typeof regulationChart> };
    expect(chart.config.series?.[0]?.entity).toBe(CLIMATE);
    const cards = [...root(element).querySelectorAll("ha-card")];
    expect(cards).toHaveLength(3);
    expect(cards.every((card) => (card.getAttribute("style") ?? "").includes("var(--vtherm-surface, var(--card-background-color))"))).toBe(true);
  });

  it("keeps the same chart configuration across new states, so that the history is not read again", async () => {
    registerThermostat(hass);
    const element = await mount(TAG, hass);
    const first = (root(element).querySelector("vtherm-hysteresis-history") as HTMLElement & { config: unknown }).config;
    hass.setState(CLIMATE, "heat", climateAttributes(undefined, 19.6));
    (element as HysteresisRegulationPage).hass = Object.assign(Object.create(Object.getPrototypeOf(hass)), hass);
    await (element as HysteresisRegulationPage).updateComplete;
    const second = (root(element).querySelector("vtherm-hysteresis-history") as HTMLElement & { config: unknown }).config;
    expect(second).toBe(first);
  });

  it("says that nothing is published yet, in a framed card", async () => {
    registerThermostat(hass, climateAttributes(null));
    const element = await mount(TAG, hass);
    expect(textOf(element)).toContain("Not published yet");
    expect(root(element).querySelectorAll("ha-card")).toHaveLength(1);
  });
});
