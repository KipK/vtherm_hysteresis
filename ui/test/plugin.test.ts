/**
 * The registration of the plugin, as the dashboard validates and places it: the widget, the regulation page and the two settings
 * sections, their placement, save actions and visibility.
 *
 * The module is imported for real: its side effect is the registration, which the fake dashboard checks with the rules of the real
 * one. The native plugins around it are stand-ins.
 */

import { defineTranslations } from "@vtherm/dashboard-sdk";
import type { UiPluginDefinition } from "@vtherm/dashboard-sdk";
import { assertCompleteTranslations, createFakeHost, findTranslationProblems } from "@vtherm/dashboard-sdk/testing";
import type { FakeHost } from "@vtherm/dashboard-sdk/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { translations } from "../src/translations.js";
import { THERMOSTAT_ID, registerThermostat } from "./helpers.js";

/** The identifier of the plugin, as Python declares it. */
const PLUGIN_ID = "vtherm_hysteresis";

/** The native plugin: the widgets around the one of the plugin, and the overview and main tab of a thermostat. */
const core: UiPluginDefinition = {
  id: "core",
  translations: defineTranslations({ title: "Title" }),
  contributions: {
    thermostat_widget: [
      { id: "core.widget.cycle", component: "core-cycle" },
      { id: "core.widget.alerts", component: "core-alerts" },
      { id: "core.widget.window", component: "core-window" },
    ],
    thermostat_config: [
      { id: "core.page.thermostat_overview", title: "title", component: "core-overview" },
      { id: "core.tab.main", title: "title", component: "core-main" },
    ],
    general_config: [{ id: "core.general.main", title: "title", component: "core-general" }],
  },
};

let host: FakeHost;

/** The context that a visibility condition receives for the thermostat. */
function context(values: Record<string, unknown>) {
  return { hass: host.hass, thermostatId: THERMOSTAT_ID, thermostatType: "over_switch" as const, values, centralValues: {} };
}

beforeEach(async () => {
  host = createFakeHost({ knownPlugins: ["core", PLUGIN_ID] });
  host.registerPlugin(core);
  host.install();
  // A fresh module registry, so that the entry point registers into this host and not into the one of a previous test.
  vi.resetModules();
  await import("../src/main.js");
});

afterEach(() => {
  host.uninstall();
  document.body.replaceChildren();
});

const mine = (hook: "thermostat_widget" | "thermostat_config" | "general_config") => host.resolved(hook).filter((entry) => entry.pluginId === PLUGIN_ID);

describe("the registration", () => {
  it("registers without any problem, with complete French texts", async () => {
    expect(host.issues()).toEqual([]);
    await assertCompleteTranslations(translations, ["fr"]);
    expect(await findTranslationProblems(translations, ["fr"])).toEqual([]);
  });

  it("contributes one widget, the regulation page and two settings sections, and nothing else", () => {
    expect(mine("thermostat_widget").map((entry) => entry.id)).toEqual([`${PLUGIN_ID}.widget.main`]);
    expect(mine("thermostat_config").map((entry) => entry.id).sort()).toEqual([`${PLUGIN_ID}.tab.main`, `${PLUGIN_ID}.tab.regulation`]);
    expect(mine("general_config").map((entry) => entry.id)).toEqual([`${PLUGIN_ID}.general.main`]);
    for (const hook of ["top_tab", "tab_page", "global_page", "global_widget"] as const) {
      expect(host.resolved(hook).filter((entry) => entry.pluginId === PLUGIN_ID)).toEqual([]);
    }
  });

  it("places the widget after the alerts, on two rows of one column", () => {
    expect(host.resolved("thermostat_widget").map((entry) => entry.id)).toEqual([
      "core.widget.cycle",
      "core.widget.alerts",
      `${PLUGIN_ID}.widget.main`,
      "core.widget.window",
    ]);
    expect(mine("thermostat_widget")[0]?.size).toEqual({ columns: 1, rows: 2 });
  });

  it("places the regulation page under the overview and the settings last, both drawing their own actions", () => {
    expect(host.resolved("thermostat_config").map((entry) => entry.id)).toEqual([
      "core.page.thermostat_overview",
      `${PLUGIN_ID}.tab.regulation`,
      "core.tab.main",
      `${PLUGIN_ID}.tab.main`,
    ]);
    expect(host.resolved("general_config").map((entry) => entry.id)).toEqual(["core.general.main", `${PLUGIN_ID}.general.main`]);
    for (const entry of [...mine("thermostat_config"), ...mine("general_config")]) {
      expect((entry.contribution as unknown as Record<string, unknown>)["save_actions"]).toBe("component");
    }
    expect(mine("thermostat_config").find((entry) => entry.id === `${PLUGIN_ID}.tab.main`)?.contribution).toMatchObject({
      title: "section.title",
      group: "menu.group",
      component: "vtherm-hysteresis-settings",
    });
    expect(mine("general_config")[0]?.contribution).toMatchObject({
      title: "section.defaults_title",
      group: "menu.group",
      component: "vtherm-hysteresis-settings",
    });
  });

  it("defines the elements", () => {
    for (const tag of ["vtherm-hysteresis-widget", "vtherm-hysteresis-regulation", "vtherm-hysteresis-settings", "vtherm-hysteresis-history"]) {
      expect(customElements.get(tag)).toBeDefined();
    }
  });
});

describe("the visibility", () => {
  it("shows the widget, the page and the settings for a Hysteresis thermostat only, before any state is published", () => {
    const entries = [...mine("thermostat_widget"), ...mine("thermostat_config")];
    expect(host.visible(entries, context({ proportional_function: "hysteresis" }))).toHaveLength(3);
    expect(host.visible(entries, context({ proportional_function: "tpi" }))).toHaveLength(0);
    expect(host.visible(entries, context({}))).toHaveLength(0);
    expect(host.issues()).toEqual([]);
  });

  it("always shows the defaults in the general configuration", () => {
    expect(host.visible(mine("general_config"), { hass: host.hass, values: {} })).toHaveLength(1);
  });

  it("draws the widget with the properties of the dashboard", async () => {
    registerThermostat(host.hass);
    const [widget] = mine("thermostat_widget");
    const element = await host.render<"thermostat_widget">(widget as never, { thermostatId: THERMOSTAT_ID });
    expect(element.tagName.toLowerCase()).toBe("vtherm-hysteresis-widget");
    expect(element.shadowRoot?.textContent).toContain("Heating");
  });
});
