# Documentation and translations

## Files

| Content | English | French |
| --- | --- | --- |
| Repository README | `README.md` | `README.fr.md` |
| User documentation (parameters, tracking attributes, configuration modes, persistence) | `documentation/en/vtherm_hysteresis.md` | `documentation/fr/vtherm_hysteresis.md` |
| Technical documentation (architecture, interface contract, scheduler interaction, diagnostics) | `documentation/en/technical_doc.md` | `documentation/fr/technical_doc.md` |
| Flow labels and errors | `custom_components/vtherm_hysteresis/translations/en.json` (reference) | `custom_components/vtherm_hysteresis/translations/fr.json` |
| Release notes | `CHANGELOG.md` (English only) | |

Each README links to the other language on its first lines.

## Rules

- Docs describe the current state only, as if never published: no "new", "now", "fixed" wording. Release notes alone list changes.
- A user-visible change (option, threshold rule, diagnostics key, flow field) updates both documentation languages, both READMEs when they mention it, and both translation files, in the same change.
- Never translate code, YAML keys, config keys, file names, identifiers and `specific_states.hysteresis` attribute names.
- English is written first; French follows (a translator profile can do it).
- Conventions to keep: `fr.json` is ASCII without accents; README.fr and `documentation/fr` use normal French accents.
- The README keeps the `ha-marketplace:exclude` comment markers around the Marketplace badge and the HACS link.
- Documentation gives parameters with their key names (`hysteresis_on`, `hysteresis_off`, `max_on_percent`, `min_on_percent`), range and default; defaults come from `custom_components/vtherm_hysteresis/const.py`.

## Translation key parity check

```bash
python3 - <<'PY'
import json
def keys(d, p=""):
    for k, v in d.items():
        yield from keys(v, p + k + ".") if isinstance(v, dict) else [p + k]
base = "custom_components/vtherm_hysteresis/translations/"
en = set(keys(json.load(open(base + "en.json"))))
fr = set(keys(json.load(open(base + "fr.json"))))
print("only en:", sorted(en - fr), "only fr:", sorted(fr - en))
PY
```

A new flow step needs entries under `config.step` (and `options.step` for the options flow), a field label per schema key, and an error or abort string for every reason the code can raise (`already_configured` has none, see `context/pitfalls.md`).

## Checklist

1. Same sections and same facts in `en` and `fr` (compare headings and parameter lists).
2. Parameter names, ranges and defaults match `const.py` and `config_flow.py`.
3. Parity script prints empty lists.
4. No private content (URLs of private systems, real entity ids, plans).
