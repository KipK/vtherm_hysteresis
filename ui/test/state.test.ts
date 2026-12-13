/** The pure reading of the published decision and the scale of the band gauge. */

import type { HassState } from "@vtherm/dashboard-sdk";
import { describe, expect, it } from "vitest";

import { bandScale, isHysteresisThermostat, readHysteresis } from "../src/state.js";
import { CLIMATE, climateAttributes, hysteresisBlock } from "./helpers.js";

function climate(attributes: Record<string, unknown>, state = "heat"): HassState {
  return { entity_id: CLIMATE, state, attributes } as unknown as HassState;
}

describe("readHysteresis", () => {
  it("reads the decision, the powers in percent and the temperatures of the climate entity", () => {
    expect(readHysteresis(climate(climateAttributes()))).toEqual({
      isActive: true,
      mode: "heat",
      powerPercent: 100,
      reason: "below_activation_threshold",
      startThreshold: 19.7,
      stopThreshold: 20.3,
      startDelta: 0.3,
      stopDelta: 0.3,
      activePercent: 100,
      inactivePercent: 0,
      room: 19.5,
      setpoint: 20,
    });
  });

  it("gives nothing for a missing, unavailable or unpublished entity", () => {
    expect(readHysteresis(undefined)).toBeUndefined();
    expect(readHysteresis(climate(climateAttributes(), "unavailable"))).toBeUndefined();
    expect(readHysteresis(climate(climateAttributes(null)))).toBeUndefined();
    expect(readHysteresis(climate({}))).toBeUndefined();
  });

  it("keeps a missing or invalid value missing, never zero", () => {
    const values = readHysteresis(
      climate(climateAttributes(hysteresisBlock({ on_percent: null, activation_threshold: "19", is_active: "yes", hvac_mode: "fan_only", last_reason: "" }), Number.NaN)),
    );
    expect(values?.powerPercent).toBeUndefined();
    expect(values?.startThreshold).toBeUndefined();
    expect(values?.isActive).toBeUndefined();
    expect(values?.mode).toBeUndefined();
    expect(values?.reason).toBeUndefined();
    expect(values?.room).toBeUndefined();
  });
});

describe("isHysteresisThermostat", () => {
  it("reads the algorithm of the thermostat", () => {
    expect(isHysteresisThermostat({ proportional_function: "hysteresis" })).toBe(true);
    expect(isHysteresisThermostat({ proportional_function: "tpi" })).toBe(false);
    expect(isHysteresisThermostat(undefined)).toBe(false);
  });
});

describe("bandScale", () => {
  const values = (overrides: Record<string, unknown> = {}, room = 19.5) => readHysteresis(climate(climateAttributes(hysteresisBlock(overrides), room)))!;

  it("places the band, the setpoint and the room on one line with a margin", () => {
    const scale = bandScale(values())!;
    expect(scale.min).toBeLessThan(19.5);
    expect(scale.max).toBeGreaterThan(20.3);
    expect(scale.bandFrom).toBeLessThan(scale.setpoint!);
    expect(scale.setpoint!).toBeLessThan(scale.bandTo);
    expect(scale.room!).toBeLessThan(scale.bandFrom);
    expect(scale.room!).toBeGreaterThan(0);
    expect(scale.bandTo).toBeLessThan(100);
  });

  it("orders the band in cool mode, where the start threshold is the upper one", () => {
    const scale = bandScale(values({ hvac_mode: "cool", activation_threshold: 20.3, deactivation_threshold: 19.7 }, 20.5))!;
    expect(scale.bandFrom).toBeLessThan(scale.bandTo);
    expect(scale.room!).toBeGreaterThan(scale.bandTo);
  });

  it("gives no scale while a threshold is not published", () => {
    expect(bandScale(values({ activation_threshold: null, deactivation_threshold: null }))).toBeUndefined();
  });
});
