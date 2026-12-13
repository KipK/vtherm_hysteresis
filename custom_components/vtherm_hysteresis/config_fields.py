"""Settings of a Hysteresis entry: one table of fields and one validation, shared by the config flow and the dashboard.

Every setting is a number with inclusive bounds. The config flow builds its selectors from this table, and the
dashboard commands validate a patch with it, so the two paths accept the same values.
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from typing import Any, Mapping

from homeassistant.helpers import selector

from .const import (
    CONF_HYSTERESIS_OFF,
    CONF_HYSTERESIS_ON,
    CONF_MAX_ON_PERCENT,
    CONF_MIN_ON_PERCENT,
)

KIND_NUMBER = "number"

SCOPE_GLOBAL = "global"
SCOPE_DEDICATED = "dedicated"

ERROR_INVALID_TYPE = "invalid_type"
ERROR_OUT_OF_RANGE = "out_of_range"
ERROR_UNKNOWN_FIELD = "unknown_field"

# "temperature" stands for the temperature unit of Home Assistant.
UNIT_TEMPERATURE = "temperature"


@dataclass(frozen=True)
class SettingField:
    """One setting of a Hysteresis entry."""

    key: str
    min: float
    max: float
    step: float
    unit: str | None = None

    def public(self) -> dict[str, Any]:
        """Return the description of the field for the dashboard."""
        described = {
            "key": self.key,
            "kind": KIND_NUMBER,
            "min": self.min,
            "max": self.max,
            "step": self.step,
            "unit": self.unit,
        }
        return {key: value for key, value in described.items() if value is not None}


FIELDS: tuple[SettingField, ...] = (
    SettingField(CONF_HYSTERESIS_ON, min=0.0, max=5.0, step=0.01, unit=UNIT_TEMPERATURE),
    SettingField(CONF_HYSTERESIS_OFF, min=0.0, max=5.0, step=0.01, unit=UNIT_TEMPERATURE),
    SettingField(CONF_MAX_ON_PERCENT, min=0.0, max=1.0, step=0.01),
    SettingField(CONF_MIN_ON_PERCENT, min=0.0, max=1.0, step=0.01),
)

FIELDS_BY_KEY: dict[str, SettingField] = {field.key: field for field in FIELDS}


def number_selector(key: str) -> selector.NumberSelector:
    """Return the config flow selector of a setting, with the bounds of the table."""
    spec = FIELDS_BY_KEY[key]
    return selector.NumberSelector(
        selector.NumberSelectorConfig(
            min=spec.min,
            max=spec.max,
            step=spec.step,
            mode=selector.NumberSelectorMode.BOX,
        )
    )


def _field_error(spec: SettingField, value: Any) -> str | None:
    """Return the error code of one value, or None."""
    # bool is an int in Python: refuse it explicitly.
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        return ERROR_INVALID_TYPE
    if value < spec.min or value > spec.max:
        return ERROR_OUT_OF_RANGE
    return None


def validate_patch(
    patch: Mapping[str, Any], current: Mapping[str, Any]
) -> tuple[dict[str, Any], dict[str, str]]:
    """Validate a patch; return the merged values and the error codes by field.

    The whole patch is checked before anything is written: one error refuses it all.
    """
    errors: dict[str, str] = {}
    for key, value in patch.items():
        spec = FIELDS_BY_KEY.get(key)
        if spec is None:
            errors[key] = ERROR_UNKNOWN_FIELD
            continue
        error = _field_error(spec, value)
        if error is not None:
            errors[key] = error
    merged = dict(current)
    merged.update(patch)
    return merged, errors
