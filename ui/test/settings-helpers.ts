/** Shared helpers of the tests of the settings sections: the answers of the server, and a fake server that records the commands. */

import type { FakeHass } from "@vtherm/dashboard-sdk/testing";

import type { SettingsField, SettingsState } from "../src/settings-api.js";
import { CLIMATE, THERMOSTAT_ID } from "./helpers.js";

export const TAG = "vtherm-hysteresis-settings";

/** The fields, as `SettingField.public()` describes them. */
export const FIELDS: readonly SettingsField[] = [
  { key: "hysteresis_on", kind: "number", min: 0, max: 5, step: 0.01, unit: "temperature" },
  { key: "hysteresis_off", kind: "number", min: 0, max: 5, step: 0.01, unit: "temperature" },
  { key: "max_on_percent", kind: "number", min: 0, max: 1, step: 0.01 },
  { key: "min_on_percent", kind: "number", min: 0, max: 1, step: 0.01 },
];

/** The values that go with the fields. */
export const VALUES: Readonly<Record<string, unknown>> = { hysteresis_on: 0.3, hysteresis_off: 0.3, max_on_percent: 1, min_on_percent: 0 };

/** The answer for a thermostat, with its own settings by default. */
export function thermostatState(overrides: Partial<SettingsState> & { values?: Record<string, unknown> } = {}): SettingsState {
  const { values, ...rest } = overrides;
  return {
    thermostat: THERMOSTAT_ID,
    scope: "dedicated",
    entry_id: "entry-own",
    values: { ...VALUES, ...values },
    fields: FIELDS,
    climate_entity_id: CLIMATE,
    name: "Living room",
    ...rest,
  };
}

/** The answer for a thermostat that uses the defaults. */
export function globalThermostatState(values: Record<string, unknown> = {}): SettingsState {
  return thermostatState({ scope: "global", entry_id: "entry-defaults", values });
}

/** The answer for the defaults. */
export function defaultsState(users = 3): SettingsState {
  return { thermostat: null, scope: "global", entry_id: "entry-defaults", values: { ...VALUES }, fields: FIELDS, thermostats_using_defaults: users };
}

/** The translations of the integration, as `frontend/get_translations` answers them. */
export const OPTIONS_RESOURCES: Readonly<Record<string, string>> = {
  "component.vtherm_hysteresis.options.step.init.data.hysteresis_on": "Activation delta",
  "component.vtherm_hysteresis.options.step.init.data_description.hysteresis_on": "Distance from the setpoint that starts the regulation.",
  "component.vtherm_hysteresis.options.step.init.data.hysteresis_off": "Deactivation delta",
  "component.vtherm_hysteresis.options.step.init.data.max_on_percent": "Active power (0.0–1.0)",
};

/** A command that the fake server received. */
export type Command = Record<string, unknown>;

/** What a test can change in the fake server. */
export interface FakeServer {
  /** The commands received, in order, `frontend/get_translations` included. */
  readonly commands: Command[];
  get: (message: Command) => unknown;
  save: (message: Command) => unknown;
  scope: (message: Command) => unknown;
  translations: (message: Command) => unknown;
  /** The commands of one type. */
  of(type: string): Command[];
}

/** Install a fake server on the fake `hass`: each command is answered by a function the test can replace. */
export function installServer(hass: FakeHass, state: SettingsState = thermostatState()): FakeServer {
  const server: FakeServer = {
    commands: [],
    get: () => state,
    save: () => ({ ...state, saved: true, errors: {} }),
    scope: () => state,
    translations: () => ({ resources: OPTIONS_RESOURCES }),
    of: (type) => server.commands.filter((command) => command["type"] === type),
  };
  hass.setWebSocketHandler((message) => {
    const command = { ...message };
    server.commands.push(command);
    switch (command["type"]) {
      case "vtherm_hysteresis/config/get":
        return server.get(command);
      case "vtherm_hysteresis/config/save":
        return server.save(command);
      case "vtherm_hysteresis/config/scope":
        return server.scope(command);
      case "frontend/get_translations":
        return server.translations(command);
      default:
        throw new Error(`unexpected command ${String(command["type"])}`);
    }
  });
  return server;
}

/** A rejection as Home Assistant gives it: an object with a code and a message, not an Error. */
export function rejection(code: string, message: string): { code: string; message: string } {
  return { code, message };
}

/** A promise settled by the test: the answer of a command that comes when the test says so. */
export function deferred<T>(): { promise: Promise<T>; resolve: (value: T) => void; reject: (reason: unknown) => void } {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((onResolve, onReject) => {
    resolve = onResolve;
    reject = onReject;
  });
  return { promise, resolve, reject };
}
