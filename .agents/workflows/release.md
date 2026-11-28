# Release

Only the owner publishes. Agents prepare and check; they never tag, push or publish.

## Version locations

- `custom_components/vtherm_hysteresis/manifest.json` `version`: a placeholder in the repository. The release workflow overwrites it with the tag inside the CI checkout, so the tag is the shipped version.
- `hacs.json`: minimum Home Assistant version (`homeassistant`), `zip_release` and `filename` (`vtherm_hysteresis.zip`, must match the zip name made by the release workflow).
- `pyproject.toml` `version`: not used for shipping.
- `CHANGELOG.md`: hand-written, one section per release (`## [X.Y.Z]`, newest at the end of the file), written as release notes (this is the one place where changes are listed).
- There is no `vtherm_api` pin to maintain: the manifest has no `requirements` (`context/project.md`). A contract the plugin newly needs requires a VT release whose requirement provides it; state this in the changelog entry.

## Workflows (`.github/workflows/`)

| File | Trigger | Job |
| --- | --- | --- |
| `.github/workflows/pytest.yml` | push to `main` / `master`, pull requests | installs unpinned test packages, checks out the upstream VT repository, runs `pytest tests/` |
| `.github/workflows/hacs.yml` (named Validate) | push, pull request, daily, manual | HACS action (category integration) and hassfest |
| `.github/workflows/release.yml` | tag matching `X.Y.Z` | sets the manifest version with `yq`, zips `custom_components/vtherm_hysteresis`, creates the GitHub release with generated notes and the zip, **as a pre-release** |

hassfest validates the manifest (keys, `dependencies`, `integration_type`), translations and flow strings; HACS validates `hacs.json` and the repository metadata.

## Checklist

1. Tests green locally and on `main` CI; the Validate workflow green.
2. `custom_components/vtherm_hysteresis/translations/en.json` and `fr.json` have the same keys (key-diff in `workflows/docs-i18n.md`); both are valid JSON.
3. Documentation in `en` and `fr` and both READMEs describe the current state.
4. `CHANGELOG.md` entry added; `hacs.json` minimum Home Assistant version correct.
5. `python3 .agents/scripts/check_memory.py` passes; no plan, review or private reference in versioned files.
6. The owner creates the tag `X.Y.Z`; after the workflow, the release exists as a pre-release with the zip attached. Marking it as the latest non-pre-release is a manual step on GitHub (the published version is the latest non-pre-release tag).
