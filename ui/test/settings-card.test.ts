/**
 * The settings section, drawn from a fake server and the simulated components of Home Assistant.
 *
 * What matters to a user: every state stays inside one card, the fields are the ones the server describes, a save sends only what
 * changed and a refusal keeps the draft, the return to the defaults asks first, and the dashboard's own draft is never touched.
 */

import { createFakeHass, defineHaControlMocks } from "@vtherm/dashboard-sdk/testing";
import type { FakeHass, MockHaElement } from "@vtherm/dashboard-sdk/testing";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { clearLabelCache } from "../src/settings-api.js";
import { HysteresisSettingsCard } from "../src/settings-card.js";
import { translations } from "../src/translations.js";
import { CLIMATE, THERMOSTAT_ID, mount, settle, textOf } from "./helpers.js";
import { TAG, defaultsState, deferred, globalThermostatState, installServer, rejection, thermostatState } from "./settings-helpers.js";
import type { FakeServer } from "./settings-helpers.js";

let hass: FakeHass;
let server: FakeServer;

beforeAll(() => {
  defineHaControlMocks();
  if (customElements.get(TAG) === undefined) {
    customElements.define(TAG, HysteresisSettingsCard);
  }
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
});

/** Draw the section of a thermostat, or of the defaults with an empty identifier, once its answer is in. */
async function open(props: Record<string, unknown> = {}): Promise<HysteresisSettingsCard> {
  const element = await mount<HysteresisSettingsCard>(TAG, hass, props);
  await settle(element);
  return element;
}

const root = (element: HTMLElement): ShadowRoot => element.shadowRoot as ShadowRoot;
const selector = (element: HTMLElement, key: string): MockHaElement => root(element).querySelector(`[data-key="${key}"] ha-selector`) as MockHaElement;
const button = (element: HTMLElement, name: string): MockHaElement => root(element).querySelector(`.${name}`) as MockHaElement;
const keysShown = (element: HTMLElement): string[] => [...root(element).querySelectorAll("[data-key]")].map((node) => node.getAttribute("data-key") as string);
const fieldError = (element: HTMLElement, key: string) => root(element).querySelector(`[data-key="${key}"] .field-error`)?.textContent?.trim();

describe("the frame and the states", () => {
  it("draws every state inside the same single card, with its actions beside the content", async () => {
    const answer = deferred<unknown>();
    server.get = () => answer.promise;
    const element = await open();
    const card = root(element).querySelector("ha-card") as HTMLElement;
    expect(textOf(element)).toContain("Loading the settings…");
    answer.resolve(thermostatState());
    await settle(element);
    expect(root(element).querySelectorAll("ha-card")).toHaveLength(1);
    expect(root(element).querySelector("ha-card")).toBe(card);
    const content = card.querySelector(":scope > .card-content");
    const actions = card.querySelector(":scope > .card-actions");
    expect(content).not.toBeNull();
    expect(actions).not.toBeNull();
    expect(content?.contains(actions as Node)).toBe(false);
  });

  it("draws the frame of the dashboard on the card, with the variables of the theme", async () => {
    const element = await open();
    const style = (root(element).querySelector("ha-card") as HTMLElement).getAttribute("style") ?? "";
    expect(style).toContain("var(--vtherm-surface, var(--card-background-color))");
    expect(style).toContain("1px solid var(--vtherm-border, var(--divider-color))");
    expect(style).toContain("var(--ha-card-border-radius, 12px)");
  });

  it("shows the error inside the card with a Retry that reads again", async () => {
    server.get = () => {
      throw rejection("home_assistant_error", "The server is busy");
    };
    const element = await open();
    expect(root(element).querySelectorAll("ha-card")).toHaveLength(1);
    expect(textOf(element)).toContain("Settings unavailable The server is busy");
    server.get = () => thermostatState();
    button(element, "retry").click();
    await settle(element);
    expect(keysShown(element)).toHaveLength(4);
    expect(server.of("vtherm_hysteresis/config/get")).toHaveLength(2);
  });

  it("says that only an administrator can change the settings, without any action", async () => {
    server.get = () => {
      throw rejection("unauthorized", "Unauthorized");
    };
    const element = await open();
    expect(textOf(element)).toContain("Only an administrator can change these settings.");
    expect(root(element).querySelector("ha-selector")).toBeNull();
    expect(root(element).querySelector(".card-actions")).toBeNull();
  });
});

describe("the fields", () => {
  it("are the ones of the server, with the label and help of the integration, and the key without them", async () => {
    const element = await open();
    expect(keysShown(element)).toEqual(["hysteresis_on", "hysteresis_off", "max_on_percent", "min_on_percent"]);
    expect(selector(element, "hysteresis_on").label).toBe("Activation delta");
    expect(selector(element, "hysteresis_on").helper).toBe("Distance from the setpoint that starts the regulation.");
    expect(selector(element, "hysteresis_off").helper).toBe("");
    expect(selector(element, "min_on_percent").label).toBe("min_on_percent");
    expect(server.of("frontend/get_translations")).toEqual([
      { type: "frontend/get_translations", language: "en", category: "options", integration: ["vtherm_hysteresis"] },
    ]);
  });

  it("describe each control with the bounds of the server and the temperature unit of Home Assistant", async () => {
    hass = Object.assign(createFakeHass(), { config: { unit_system: { temperature: "°F" } } });
    hass.setState(CLIMATE, "heat", {});
    server = installServer(hass);
    const element = await open();
    expect(selector(element, "hysteresis_on").selector).toEqual({ number: { min: 0, max: 5, step: 0.01, mode: "box", unit_of_measurement: "°F" } });
    expect(selector(element, "max_on_percent").selector).toEqual({ number: { min: 0, max: 1, step: 0.01, mode: "box" } });
    expect(selector(element, "hysteresis_on").value).toBe(0.3);
  });

  it("do not let the event of a change reach the dashboard", async () => {
    const element = await open();
    const heard = vi.fn();
    document.body.addEventListener("value-changed", heard);
    selector(element, "hysteresis_on").change(0.2);
    await settle(element);
    document.body.removeEventListener("value-changed", heard);
    expect(heard).not.toHaveBeenCalled();
    expect(selector(element, "hysteresis_on").value).toBe(0.2);
  });
});

describe("the draft and the save", () => {
  it("is clean at first, dirty after a change with a note, and discarded to the snapshot", async () => {
    const element = await open();
    expect(button(element, "save").disabled).toBe(true);
    expect(button(element, "discard").disabled).toBe(true);
    selector(element, "hysteresis_on").change(0.2);
    await settle(element);
    expect(button(element, "save").disabled).toBe(false);
    expect(textOf(element)).toContain("Saving reloads the thermostat(s) concerned (a few seconds).");
    button(element, "discard").click();
    await settle(element);
    expect(selector(element, "hysteresis_on").value).toBe(0.3);
    expect(button(element, "save").disabled).toBe(true);
    expect(server.of("vtherm_hysteresis/config/save")).toHaveLength(0);
  });

  it("draws Discard and Save on the right of the card actions", async () => {
    const element = await open();
    const actions = root(element).querySelector(".card-actions") as HTMLElement;
    const [discard, save] = [...actions.children] as MockHaElement[];
    expect(discard?.localName).toBe("ha-button");
    expect(save?.localName).toBe("ha-progress-button");
    const styles = (HysteresisSettingsCard.styles as { cssText?: string }[]).map((style) => style.cssText ?? "").join("");
    expect(styles).toMatch(/\.card-actions\s*\{[^}]*justify-content:\s*flex-end/);
  });

  it("sends the thermostat and only the keys that changed, then replaces the snapshot with the answer", async () => {
    server.save = () => ({ ...thermostatState({ values: { hysteresis_on: 0.2 } }), saved: true, errors: {} });
    const element = await open();
    selector(element, "hysteresis_on").change(0.2);
    selector(element, "max_on_percent").change(0.5);
    selector(element, "max_on_percent").change(1);
    await settle(element);
    button(element, "save").click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/save")).toEqual([
      { type: "vtherm_hysteresis/config/save", thermostat: THERMOSTAT_ID, values: { hysteresis_on: 0.2 } },
    ]);
    expect(button(element, "save").result).toBe("success");
    expect(button(element, "save").disabled).toBe(true);
  });

  it("keeps the draft and shows the error under each refused field, and sends a cleared field as null", async () => {
    server.save = () => ({ ...thermostatState(), saved: false, errors: { hysteresis_off: "out_of_range", min_on_percent: "invalid_type" } });
    const element = await open();
    selector(element, "hysteresis_off").change(9);
    selector(element, "min_on_percent").change("");
    await settle(element);
    button(element, "save").click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/save")[0]?.["values"]).toEqual({ hysteresis_off: 9, min_on_percent: null });
    expect(button(element, "save").result).toBe("error");
    expect(selector(element, "hysteresis_off").value).toBe(9);
    expect(fieldError(element, "hysteresis_off")).toBe("Out of the allowed range");
    expect(fieldError(element, "min_on_percent")).toBe("Invalid value");
    selector(element, "hysteresis_off").change(0.5);
    await settle(element);
    expect(fieldError(element, "hysteresis_off")).toBeUndefined();
    expect(fieldError(element, "min_on_percent")).toBe("Invalid value");
  });

  it("keeps the draft and says so when the call fails", async () => {
    server.save = () => {
      throw rejection("unknown_error", "Connection lost");
    };
    const element = await open();
    selector(element, "hysteresis_on").change(0.4);
    await settle(element);
    button(element, "save").click();
    await settle(element);
    expect(selector(element, "hysteresis_on").value).toBe(0.4);
    expect(root(element).querySelector(".inline-error")?.textContent).toContain("The operation failed. Connection lost");
  });
});

describe("the scope of a thermostat", () => {
  it("says that a thermostat uses the defaults, shows the fields read-only and customizes at once", async () => {
    server.get = () => globalThermostatState();
    server.scope = () => thermostatState({ values: { hysteresis_on: 0.4 } });
    const element = await open();
    expect(textOf(element)).toContain("This thermostat uses the Hysteresis defaults.");
    expect([...root(element).querySelectorAll("ha-selector")].every((node) => (node as MockHaElement).disabled)).toBe(true);
    button(element, "customize").click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/scope")).toEqual([{ type: "vtherm_hysteresis/config/scope", thermostat: THERMOSTAT_ID, scope: "dedicated" }]);
    expect(textOf(element)).toContain("This thermostat has its own Hysteresis settings.");
    expect(selector(element, "hysteresis_on").value).toBe(0.4);
    expect(selector(element, "hysteresis_on").disabled).toBe(false);
  });

  it("asks before it returns a thermostat to the defaults, and does it once the user confirms", async () => {
    server.scope = () => globalThermostatState();
    const element = await open();
    button(element, "use-defaults").click();
    await settle(element);
    const dialog = root(element).querySelector("ha-dialog") as MockHaElement;
    expect(dialog.textContent).toContain("Its own settings are deleted and the defaults apply; they may differ.");
    expect(server.of("vtherm_hysteresis/config/scope")).toHaveLength(0);
    (dialog.querySelector(".confirm") as HTMLElement).click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/scope")).toEqual([{ type: "vtherm_hysteresis/config/scope", thermostat: THERMOSTAT_ID, scope: "global" }]);
    expect(textOf(element)).toContain("This thermostat uses the Hysteresis defaults.");
  });
});

describe("the defaults", () => {
  it("are read and saved without a thermostat, with the number of thermostats that use them", async () => {
    server.get = () => defaultsState(3);
    server.save = () => ({ ...defaultsState(3), saved: true, errors: {} });
    const element = await open({ thermostatId: "" });
    expect(server.of("vtherm_hysteresis/config/get")).toEqual([{ type: "vtherm_hysteresis/config/get" }]);
    expect(textOf(element)).toContain("Used by 3 thermostat(s)");
    expect(root(element).querySelector(".scope")).toBeNull();
    selector(element, "hysteresis_on").change(0.1);
    await settle(element);
    button(element, "save").click();
    await settle(element);
    expect(server.of("vtherm_hysteresis/config/save")).toEqual([{ type: "vtherm_hysteresis/config/save", values: { hysteresis_on: 0.1 } }]);
  });
});

describe("a change of thermostat", () => {
  it("ignores the answer of the previous thermostat that comes late, and drops its draft", async () => {
    const late = deferred<unknown>();
    server.get = (message) => (message["thermostat"] === "entry-a" ? late.promise : thermostatState({ thermostat: "entry-b", values: { hysteresis_on: 0.11 } }));
    const element = await mount<HysteresisSettingsCard>(TAG, hass, { thermostatId: "entry-a" });
    await settle(element);
    element.thermostatId = "entry-b";
    await settle(element);
    late.resolve(thermostatState({ thermostat: "entry-a", values: { hysteresis_on: 0.99 } }));
    await settle(element);
    expect(selector(element, "hysteresis_on").value).toBe(0.11);
  });
});
