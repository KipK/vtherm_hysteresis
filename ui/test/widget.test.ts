/** The widget of the overview, drawn from the attributes of a fake climate entity. */

import { createFakeHass } from "@vtherm/dashboard-sdk/testing";
import type { FakeHass } from "@vtherm/dashboard-sdk/testing";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { translations } from "../src/translations.js";
import { HysteresisWidget } from "../src/widget.js";
import { climateAttributes, hysteresisBlock, mount, registerThermostat, settle, textOf } from "./helpers.js";

const TAG = "vtherm-hysteresis-widget";
let hass: FakeHass;

beforeAll(() => {
  if (customElements.get(TAG) === undefined) {
    customElements.define(TAG, HysteresisWidget);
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

describe("the widget", () => {
  it("shows the relay, its reason, the band with its thresholds, the room and the power", async () => {
    registerThermostat(hass);
    const element = await mount(TAG, hass);
    const text = textOf(element);
    expect(text).toContain("Hysteresis");
    expect(text).toContain("Heating");
    expect(text).toContain("The room is at or below the start threshold");
    expect(text).toContain("Start 19.7 °C");
    expect(text).toContain("Stop 20.3 °C");
    expect(text).toContain("Room 19.5 °C");
    expect(text).toContain("Power asked 100 %");
    expect(root(element).querySelector(".band")).not.toBeNull();
    expect(root(element).querySelector(".room")).not.toBeNull();
    // The dashboard frames a widget: the widget draws no card of its own.
    expect(root(element).querySelector("ha-card")).toBeNull();
  });

  it("puts the start threshold on the upper side in cool mode", async () => {
    registerThermostat(
      hass,
      climateAttributes(hysteresisBlock({ hvac_mode: "cool", is_active: false, on_percent: 0, last_reason: "hold_in_band", activation_threshold: 20.3, deactivation_threshold: 19.7 }), 20),
      "cool",
    );
    const element = await mount(TAG, hass);
    const labels = [...root(element).querySelectorAll(".thresholds > span")].map((node) => node.textContent?.replace(/\s+/g, " ").trim());
    expect(labels).toEqual(["Stop 19.7 °C", "Start 20.3 °C"]);
    expect(textOf(element)).toContain("Waiting");
    expect(textOf(element)).toContain("Inside the band: the previous state holds");
  });

  it("shows no band when the thermostat is off, and an unknown reason as it is", async () => {
    registerThermostat(hass, climateAttributes(hysteresisBlock({ hvac_mode: "off", is_active: false, last_reason: "something_new", activation_threshold: null, deactivation_threshold: null })), "off");
    const element = await mount(TAG, hass);
    expect(textOf(element)).toContain("Off");
    expect(textOf(element)).toContain("something_new");
    expect(root(element).querySelector(".gauge")).toBeNull();
  });

  it("shows a dash for a missing power, never zero", async () => {
    registerThermostat(hass, climateAttributes(hysteresisBlock({ on_percent: null })));
    const element = await mount(TAG, hass);
    expect(root(element).querySelector(".power .missing")).not.toBeNull();
    expect(textOf(element)).not.toContain("0 %");
  });

  it("says that nothing is published yet, before the first decision", async () => {
    registerThermostat(hass, climateAttributes(null));
    const element = await mount(TAG, hass);
    expect(textOf(element)).toContain("Not published yet");
  });

  it("follows a new decision, and speaks French", async () => {
    registerThermostat(hass);
    const element = await mount(TAG, hass);
    const next = createFakeHass({ language: "fr" });
    registerThermostat(next, climateAttributes(hysteresisBlock({ is_active: false, on_percent: 0, last_reason: "above_deactivation_threshold" }), 20.4));
    (element as HysteresisWidget).hass = next;
    await settle(element);
    expect(textOf(element)).toContain("En attente");
    expect(textOf(element)).toContain("La pièce est au seuil d'arrêt ou au-dessus");
    expect(textOf(element)).toContain("Pièce");
    await translations.setLanguage("en");
  });
});
