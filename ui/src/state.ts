/**
 * Pure reading of what a Hysteresis thermostat publishes, and the scale of the band gauge.
 *
 * The plugin has no sensor of its own: its last decision is in `specific_states.hysteresis` of the `climate` entity of the
 * thermostat, and the room temperature and the setpoint are attributes of the same entity. Nothing here calls the server or touches
 * the DOM, so a visibility condition can use it. A missing registry, entity or value gives undefined, never an exception or a zero.
 */

import { getEntryEntities } from "@vtherm/dashboard-sdk";
import type { ConfigValues, Hass, HassState } from "@vtherm/dashboard-sdk";

/** The value of `proportional_function` of a thermostat that regulates with Hysteresis. */
export const HYSTERESIS_FUNCTION = "hysteresis";

/** The HVAC modes that the controller regulates. */
export type HysteresisMode = "heat" | "cool" | "off";

/** What the widget and the page read. A value is undefined when it is not published. */
export interface HysteresisValues {
  /** Whether the relay asks for heat (or cold). */
  readonly isActive: boolean | undefined;
  /** The mode of the last decision; undefined for a mode the controller does not regulate. */
  readonly mode: HysteresisMode | undefined;
  /** The power asked of the cycle, in percent. */
  readonly powerPercent: number | undefined;
  /** The code of the last decision (`hold_in_band`, `below_activation_threshold`…). */
  readonly reason: string | undefined;
  /** The temperature that starts the regulation. */
  readonly startThreshold: number | undefined;
  /** The temperature that stops the regulation. */
  readonly stopThreshold: number | undefined;
  readonly startDelta: number | undefined;
  readonly stopDelta: number | undefined;
  /** The powers of the active and the inactive relay, in percent. */
  readonly activePercent: number | undefined;
  readonly inactivePercent: number | undefined;
  /** The room temperature and the setpoint, from the attributes of the climate entity. */
  readonly room: number | undefined;
  readonly setpoint: number | undefined;
}

/** A value that is a plain object, as the attributes of Home Assistant give them. */
export function recordOf(value: unknown): Readonly<Record<string, unknown>> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Readonly<Record<string, unknown>>) : undefined;
}

/** A finite number, or undefined: a text, a null or a NaN is a missing value, never zero. */
export function numberOf(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

/** A non-empty text, or undefined. */
function textOf(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

/** A fraction of the cycle (0 to 1) as a percentage. */
function percentOf(value: unknown): number | undefined {
  const fraction = numberOf(value);
  return fraction === undefined ? undefined : fraction * 100;
}

/** Whether the values of a thermostat say that it regulates with Hysteresis. */
export function isHysteresisThermostat(values: ConfigValues | undefined): boolean {
  return values?.["proportional_function"] === HYSTERESIS_FUNCTION;
}

/**
 * The `climate` entity of a thermostat, found through the registries of the dashboard (never by name).
 *
 * @param thermostatId - The configuration entry of the thermostat, not its `climate` entity.
 */
export function findClimate(hass: Hass, thermostatId: string): string | undefined {
  return getEntryEntities(hass, thermostatId).climate;
}

/**
 * Read the published decision from the state of the climate entity.
 *
 * @returns Undefined when the entity is absent or unavailable, or when it has no `specific_states.hysteresis` block yet.
 */
export function readHysteresis(state: HassState | undefined): HysteresisValues | undefined {
  if (state === undefined || state.state === "unavailable" || state.state === "unknown") {
    return undefined;
  }
  const block = recordOf(recordOf(state.attributes["specific_states"])?.["hysteresis"]);
  if (block === undefined) {
    return undefined;
  }
  const mode = block["hvac_mode"];
  return {
    isActive: typeof block["is_active"] === "boolean" ? block["is_active"] : undefined,
    mode: mode === "heat" || mode === "cool" || mode === "off" ? mode : undefined,
    powerPercent: percentOf(block["on_percent"]),
    reason: textOf(block["last_reason"]),
    startThreshold: numberOf(block["activation_threshold"]),
    stopThreshold: numberOf(block["deactivation_threshold"]),
    startDelta: numberOf(block["hysteresis_on"]),
    stopDelta: numberOf(block["hysteresis_off"]),
    activePercent: percentOf(block["max_on_percent"]),
    inactivePercent: percentOf(block["min_on_percent"]),
    room: numberOf(state.attributes["current_temperature"]),
    setpoint: numberOf(state.attributes["temperature"]),
  };
}

/** Where the marks of the band gauge stand, in percent of its width. */
export interface BandScale {
  /** The edges of the gauge, in the unit of the temperatures. */
  readonly min: number;
  readonly max: number;
  /** The band between the two thresholds. */
  readonly bandFrom: number;
  readonly bandTo: number;
  readonly setpoint: number | undefined;
  readonly room: number | undefined;
}

/** The smallest margin around the band, in degrees: a narrow band stays readable. */
const MIN_MARGIN = 0.2;

/**
 * The scale of the gauge: the two thresholds, the setpoint and the room on one line, with a margin on each side so that a room far
 * from the band is still shown. Undefined when a threshold is missing (thermostat off, missing temperature).
 */
export function bandScale(values: HysteresisValues): BandScale | undefined {
  const { startThreshold, stopThreshold, setpoint, room } = values;
  if (startThreshold === undefined || stopThreshold === undefined) {
    return undefined;
  }
  const marks = [startThreshold, stopThreshold, ...(setpoint === undefined ? [] : [setpoint]), ...(room === undefined ? [] : [room])];
  const low = Math.min(...marks);
  const high = Math.max(...marks);
  const margin = Math.max(MIN_MARGIN, (high - low) * 0.25);
  const min = low - margin;
  const max = high + margin;
  const at = (value: number): number => ((value - min) / (max - min)) * 100;
  return {
    min,
    max,
    bandFrom: at(Math.min(startThreshold, stopThreshold)),
    bandTo: at(Math.max(startThreshold, stopThreshold)),
    setpoint: setpoint === undefined ? undefined : at(setpoint),
    room: room === undefined ? undefined : at(room),
  };
}
