/**
 * The settings section without the components of Home Assistant: plain number inputs keep the settings editable, and the
 * confirmation falls back to the one of the browser. This file defines none of the simulated components.
 */

import { createFakeHass } from "@vtherm/dashboard-sdk/testing";
import type { FakeHass } from "@vtherm/dashboard-sdk/testing";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { clearLabelCache } from "../src/settings-api.js";
import { HysteresisSettingsCard } from "../src/settings-card.js";
import { translations } from "../src/translations.js";
import { CLIMATE, mount, settle, textOf } from "./helpers.js";
import { TAG, globalThermostatState, installServer } from "./settings-helpers.js";
import type { FakeServer } from "./settings-helpers.js";

let hass: FakeHass;
let server: FakeServer;

beforeAll(() => {
  customElements.define(TAG, HysteresisSettingsCard);
});

beforeEach(async () => {
  hass = createFakeHass();
  hass.setState(CLIMATE, "heat", {});
  server = installServer(hass);
  clearLabelCache();
  await translations.setLanguage("en");
});

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function open(): Promise<HysteresisSettingsCard> {
  const element = await mount<HysteresisSettingsCard>(TAG, hass);
  await settle(element);
  return element;
}

const root = (element: HTMLElement): ShadowRoot => element.shadowRoot as ShadowRoot;

describe("without the components of Home Assistant", () => {
  it("draws a plain number input with the bounds, the unit and the help, and saves what was typed", async () => {
    hass = Object.assign(createFakeHass(), { config: { unit_system: { temperature: "°C" } } });
    server = installServer(hass);
    const element = await open();
    const input = root(element).querySelector('[data-key="hysteresis_on"] input') as HTMLInputElement;
    expect([input.min, input.max, input.step, input.value]).toEqual(["0", "5", "0.01", "0.3"]);
    expect(root(element).querySelector('[data-key="hysteresis_on"] label')?.textContent).toBe("Activation delta (°C)");
    expect(root(element).querySelector('[data-key="hysteresis_on"] .help')?.textContent).toBe("Distance from the setpoint that starts the regulation.");
    input.value = "0.45";
    input.dispatchEvent(new Event("input"));
    await settle(element);
    (root(element).querySelector("button.save") as HTMLButtonElement).click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/save")[0]?.["values"]).toEqual({ hysteresis_on: 0.45 });
    expect(root(element).querySelectorAll("ha-card")).toHaveLength(1);
    expect(textOf(element)).toContain("Discard");
  });

  it("asks with the confirmation of the browser before it returns to the defaults", async () => {
    // happy-dom has no dialogs: the test supplies the confirmation of the browser.
    const confirm = vi.fn((_message?: string) => false);
    vi.stubGlobal("confirm", confirm);
    server.scope = () => globalThermostatState();
    const element = await open();
    (root(element).querySelector("button.use-defaults") as HTMLButtonElement).click();
    await settle(element);
    expect(confirm).toHaveBeenCalledWith("Its own settings are deleted and the defaults apply; they may differ.");
    expect(server.of("vtherm_hysteresis/config/scope")).toHaveLength(0);
    confirm.mockReturnValue(true);
    (root(element).querySelector("button.use-defaults") as HTMLButtonElement).click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/scope")).toHaveLength(1);
  });
});
