/**
 * The catalogs of the plugin: English (the keys) and French, both complete.
 *
 * Every visible text of the plugin comes from here, except the labels of the settings, which come from the translations of the
 * integration in Home Assistant (the same as its options flow).
 */

import { defineTranslations } from "@vtherm/dashboard-sdk";
import type { CompleteCatalog } from "@vtherm/dashboard-sdk";

export const en = {
  // The widget
  "widget.title": "Hysteresis",
  "state.heating": "Heating",
  "state.cooling": "Cooling",
  "state.waiting": "Waiting",
  "state.off": "Off",
  "label.power": "Power asked",
  "gauge.label": "Room temperature within the hysteresis band",
  "gauge.start": "Start",
  "gauge.stop": "Stop",
  "gauge.room": "Room",
  "status.unavailable": "Not published yet",
  "common.unavailable": "unavailable",

  // Why the relay is in its state (`last_reason`)
  "reason.idle": "No decision yet",
  "reason.hvac_off": "The thermostat is off",
  "reason.unsupported_hvac_mode": "This mode is not regulated by Hysteresis",
  "reason.missing_temperature": "Waiting for the room temperature or the setpoint",
  "reason.below_activation_threshold": "The room is at or below the start threshold",
  "reason.above_activation_threshold": "The room is at or above the start threshold",
  "reason.above_deactivation_threshold": "The room is at or above the stop threshold",
  "reason.below_deactivation_threshold": "The room is at or below the stop threshold",
  "reason.hold_in_band": "Inside the band: the previous state holds",

  // The regulation page
  "page.title": "Regulation",
  "page.heading": "Hysteresis regulation",
  "page.values": "Thresholds and power",
  "page.start_threshold": "Start threshold",
  "page.stop_threshold": "Stop threshold",
  "page.start_delta": "Start delta",
  "page.stop_delta": "Stop delta",
  "page.power_active": "Power when active",
  "page.power_inactive": "Power when inactive",
  "page.chart": "Last 24 hours",
  "page.chart_note": "Shaded areas: the thermostat heats.",
  "series.room": "Room temperature",
  "series.setpoint": "Setpoint",
  "series.action": "Action",

  // The settings sections
  "menu.group": "Hysteresis",
  "section.title": "Hysteresis settings",
  "section.defaults_title": "Hysteresis defaults",
  "settings.scope.global": "This thermostat uses the Hysteresis defaults.",
  "settings.scope.customize": "Customize this thermostat",
  "settings.scope.dedicated": "This thermostat has its own Hysteresis settings.",
  "settings.scope.use_defaults": "Use the defaults",
  "settings.scope.confirm": "Its own settings are deleted and the defaults apply; they may differ.",
  "settings.used_by": "Used by {n} thermostat(s)",
  "settings.saving_note": "Saving reloads the thermostat(s) concerned (a few seconds).",
  "settings.unauthorized": "Only an administrator can change these settings.",
  "settings.unavailable": "Settings unavailable",
  "settings.loading": "Loading the settings…",
  "settings.operation_failed": "The operation failed.",
  "settings.retry": "Retry",
  "settings.discard": "Discard",
  "settings.save": "Save",
  "settings.cancel": "Cancel",
  "settings.confirm": "Confirm",
  "settings.error.invalid_type": "Invalid value",
  "settings.error.out_of_range": "Out of the allowed range",
  "settings.error.unknown_field": "Unknown setting",
} as const;

/** A key of the catalogs. */
export type TranslationKey = keyof typeof en;

const fr = {
  "widget.title": "Hysteresis",
  "state.heating": "Chauffe",
  "state.cooling": "Refroidit",
  "state.waiting": "En attente",
  "state.off": "Arrêt",
  "label.power": "Puissance demandée",
  "gauge.label": "Température de la pièce dans la bande d'hystérésis",
  "gauge.start": "Démarrage",
  "gauge.stop": "Arrêt",
  "gauge.room": "Pièce",
  "status.unavailable": "Pas encore publié",
  "common.unavailable": "indisponible",

  "reason.idle": "Pas encore de décision",
  "reason.hvac_off": "Le thermostat est éteint",
  "reason.unsupported_hvac_mode": "Ce mode n'est pas régulé par Hysteresis",
  "reason.missing_temperature": "En attente de la température de la pièce ou de la consigne",
  "reason.below_activation_threshold": "La pièce est au seuil de démarrage ou en dessous",
  "reason.above_activation_threshold": "La pièce est au seuil de démarrage ou au-dessus",
  "reason.above_deactivation_threshold": "La pièce est au seuil d'arrêt ou au-dessus",
  "reason.below_deactivation_threshold": "La pièce est au seuil d'arrêt ou en dessous",
  "reason.hold_in_band": "Dans la bande : l'état précédent est maintenu",

  "page.title": "Régulation",
  "page.heading": "Régulation Hysteresis",
  "page.values": "Seuils et puissance",
  "page.start_threshold": "Seuil de démarrage",
  "page.stop_threshold": "Seuil d'arrêt",
  "page.start_delta": "Écart de démarrage",
  "page.stop_delta": "Écart d'arrêt",
  "page.power_active": "Puissance quand active",
  "page.power_inactive": "Puissance quand inactive",
  "page.chart": "Dernières 24 heures",
  "page.chart_note": "Zones ombrées : le thermostat chauffe.",
  "series.room": "Température de la pièce",
  "series.setpoint": "Consigne",
  "series.action": "Action",

  "menu.group": "Hysteresis",
  "section.title": "Paramètres Hysteresis",
  "section.defaults_title": "Hysteresis : réglages par défaut",
  "settings.scope.global": "Ce thermostat utilise les réglages Hysteresis par défaut.",
  "settings.scope.customize": "Personnaliser ce thermostat",
  "settings.scope.dedicated": "Ce thermostat a ses propres réglages Hysteresis.",
  "settings.scope.use_defaults": "Revenir aux réglages par défaut",
  "settings.scope.confirm": "Ses propres réglages sont supprimés et les réglages par défaut s'appliquent ; ils peuvent être différents.",
  "settings.used_by": "Utilisés par {n} thermostat(s)",
  "settings.saving_note": "Enregistrer recharge le ou les thermostats concernés (quelques secondes).",
  "settings.unauthorized": "Seul un administrateur peut modifier ces réglages.",
  "settings.unavailable": "Réglages indisponibles",
  "settings.loading": "Chargement des réglages…",
  "settings.operation_failed": "L'opération a échoué.",
  "settings.retry": "Réessayer",
  "settings.discard": "Annuler",
  "settings.save": "Enregistrer",
  "settings.cancel": "Annuler",
  "settings.confirm": "Confirmer",
  "settings.error.invalid_type": "Valeur invalide",
  "settings.error.out_of_range": "Hors de la plage autorisée",
  "settings.error.unknown_field": "Réglage inconnu",
} satisfies CompleteCatalog<typeof en>;

export const translations = defineTranslations(en, { fr });
export const { t } = translations;
