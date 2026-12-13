/** Shared helpers of the tests: a Hysteresis thermostat in the fake registries, and a way to draw an element. */

import type { FakeHass } from "@vtherm/dashboard-sdk/testing";

/** The configuration entry of the thermostat used in every test. */
export const THERMOSTAT_ID = "entry-1";
export const CLIMATE = "climate.living_room";

/** The block that the plugin publishes in `specific_states.hysteresis`, for a room that heats below the band. */
export function hysteresisBlock(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    is_active: true,
    hvac_mode: "heat",
    on_percent: 1.0,
    last_reason: "below_activation_threshold",
    activation_threshold: 19.7,
    deactivation_threshold: 20.3,
    hysteresis_on: 0.3,
    hysteresis_off: 0.3,
    max_on_percent: 1.0,
    min_on_percent: 0.0,
    ...overrides,
  };
}

/** The attributes of the climate entity, with the block (none when `block` is null). */
export function climateAttributes(block: Record<string, unknown> | null = hysteresisBlock(), room = 19.5, setpoint = 20): Record<string, unknown> {
  return {
    current_temperature: room,
    temperature: setpoint,
    specific_states: block === null ? {} : { hysteresis: block },
  };
}

/** Register a thermostat (device and climate entity) and set the state of its climate entity. */
export function registerThermostat(hass: FakeHass, attributes: Record<string, unknown> = climateAttributes(), state = "heat"): void {
  hass.setDevice({ id: "device-1", identifiers: [["versatile_thermostat", THERMOSTAT_ID]], name: "Living room" });
  hass.setEntity({ entity_id: CLIMATE, platform: "versatile_thermostat", device_id: "device-1", translation_key: "thermostat" });
  hass.setState(CLIMATE, state, attributes);
}

/** Draw an element of the plugin in the page and wait for its first render. */
export async function mount<T extends HTMLElement>(tag: string, hass: FakeHass, props: Record<string, unknown> = {}): Promise<T> {
  const element = document.createElement(tag) as T & { updateComplete: Promise<unknown> };
  Object.assign(element, { hass, thermostatId: THERMOSTAT_ID, ...props });
  document.body.append(element);
  await element.updateComplete;
  return element;
}

/** Let the pending promises run, then wait for the element to draw again. */
export async function settle(element: HTMLElement): Promise<void> {
  const target = element as HTMLElement & { updateComplete: Promise<unknown> };
  for (let i = 0; i < 3; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    await target.updateComplete;
  }
}

/** The text of an element, whitespace collapsed. */
export function textOf(element: HTMLElement): string {
  return (element.shadowRoot?.textContent ?? "").replace(/\s+/g, " ").trim();
}
