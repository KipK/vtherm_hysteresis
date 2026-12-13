/**
 * The pure part of the settings sections: the selector of each field, labels, and the draft.
 *
 * Nothing here touches the DOM, so each rule is tested on its own. The bounds of a field come from the server (`config_fields.py`),
 * never from here.
 */

import { selectorOf } from "@vtherm/dashboard-sdk";
import type { FieldDefinition, HaSelector, Hass } from "@vtherm/dashboard-sdk";

import type { SettingsField, SettingsLabels } from "./settings-api.js";
import { DOMAIN } from "./settings-api.js";
import type { TranslationKey } from "./translations.js";

/** The texts of the codes of a refused save. */
export const ERROR_KEYS: Readonly<Record<string, TranslationKey>> = {
  invalid_type: "settings.error.invalid_type",
  out_of_range: "settings.error.out_of_range",
  unknown_field: "settings.error.unknown_field",
};

/** The values of the draft that differ from the snapshot: what a save sends. */
export function changedValues(snapshot: Readonly<Record<string, unknown>>, draft: Readonly<Record<string, unknown>>): Record<string, unknown> {
  const changes: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(draft)) {
    if (!Object.is(value, snapshot[key])) {
      changes[key] = value;
    }
  }
  return changes;
}

/**
 * Give the value of a control the type that the server validates. A cleared control gives `null`, which the server refuses: the
 * refusal is shown under the field, not hidden by a made-up value.
 */
export function coerceValue(raw: unknown): number | null {
  if (raw === undefined || raw === null || raw === "") {
    return null;
  }
  const number = typeof raw === "string" ? Number(raw.trim()) : raw;
  return typeof number === "number" && Number.isFinite(number) ? number : null;
}

/** The unit shown after a number: the unit of temperature of Home Assistant, or the unit of the field. */
export function unitOf(field: SettingsField, hass: Hass): string | undefined {
  return field.unit === "temperature" ? hass.config?.unit_system?.temperature : field.unit;
}

/** The selector of Home Assistant of a field, from the contract of the SDK, so that a number is described as the dashboard does. */
export function selectorFor(field: SettingsField, hass: Hass): HaSelector {
  const unit = unitOf(field, hass);
  const definition: FieldDefinition = {
    type: "number",
    key: field.key,
    ...(field.min === undefined ? {} : { min: field.min }),
    ...(field.max === undefined ? {} : { max: field.max }),
    ...(field.step === undefined ? {} : { step: field.step }),
    ...(unit === undefined ? {} : { unit }),
  };
  return selectorOf(definition);
}

/** A text of the options flow of the integration. */
function fromOptions(labels: SettingsLabels, field: SettingsField, part: "data" | "data_description"): string | undefined {
  const text = labels.resources[`component.${DOMAIN}.options.step.init.${part}.${field.key}`];
  return text === undefined || text === "" ? undefined : text;
}

/** The label of a setting; its key until the translations are read, or when they do not have it. */
export function labelOf(labels: SettingsLabels, field: SettingsField): string {
  return fromOptions(labels, field, "data") ?? field.key;
}

/** The help of a setting, `undefined` when the integration gives none. */
export function helpOf(labels: SettingsLabels, field: SettingsField): string | undefined {
  return fromOptions(labels, field, "data_description");
}
