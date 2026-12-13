# AGENTS.md - Versatile Thermostat Hysteresis

Instructions for any AI coding agent (Claude Code, Codex, Copilot, others) working in this repository. They are meant to be sufficient on their own. Deeper knowledge lives in `.agents/` (versioned, shared memory). Answer in the language the user writes in; code, comments, commit messages and `.agents/` are in English.

## What this is

vtherm_hysteresis is a Home Assistant custom integration that provides a hysteresis (on/off) algorithm plugin to Versatile Thermostat (VT). It is also the reference skeleton of a VT algorithm plugin. It depends on VT and on the `vtherm_api` package (separate repositories); it uses only the public `vtherm_api` contracts, never private VT modules.

## Start of a session: what to read

Always read `.agents/README.md` (index) and `.agents/context/principles.md` (binding rules). Then, by task:

| Task | Read |
| --- | --- |
| Any code change | `workflows/task-lifecycle.md`, `workflows/develop.md`, `context/architecture.md`, `context/pitfalls.md` |
| Bug analysis | `context/pitfalls.md`, then the `hysteresis-debugger` profile |
| Tests | `workflows/testing.md` |
| Release | `workflows/release.md` |
| Docs and translations | `workflows/docs-i18n.md` |
| Past choices (do not re-propose rejected ideas) | `context/decisions.md` |
| Which sub-agent to use | `workflows/delegation.md` (`hysteresis-*` profiles) |
| Finishing any task | `workflows/memory-maintenance.md` |

Load only what the task needs: grep and partial reads.

## Hard rules

1. **No hallucination.** Every claim rests on code, docs, observed data or a demonstrable argument; mark the rest "unverified". When a decision is not certain, stop and ask.
2. **Plan first.** A non-trivial task starts with a written plan (`.agents/templates/plan.md`) in the local task folder, validated by the user before any code. Trivial tasks get a three-line plan in the conversation. See `workflows/task-lifecycle.md`.
3. **Public contracts only, reference skeleton.** The plugin uses only `vtherm_api` contracts. Its structure is copied by other plugins: keep it minimal, idiomatic and documented.
4. **Quality, no shortcuts.** Simple, readable code; English comments and docstrings that explain why. Fix root causes: no swallowed errors, special-case flags, test-only branches, duplicated logic. Think about performance in the Home Assistant event loop: no blocking I/O in async code, no heavy work per tick, no state-write storms, listeners released on unload. Details: `workflows/develop.md`.
5. **Stay in scope.** Change only what the task needs; do not fix other things unasked. Re-read every diff you produced. Always `git --no-pager`.
6. **No commits.** Never commit, push, tag or publish unless the user expressly asks. After a change, give a brief English commit message (no links, no file paths).
7. **Tests.** pytest, targeted files first (`workflows/testing.md`). Long runs go in the background: wait for the completion notification, never poll a running job.
8. **Docs.** Documentation describes the current state only, as if never published (no "new/now/fixed/changed" wording). After a user-visible change update the docs in every language and the translation files.
9. **No private context in the repository.** Code, comments, docs, tests and `.agents/` never mention plans, phases, review identifiers, personal names, credentials, URLs of private systems, real entity ids or machine-specific paths.
10. **Cost discipline.** Cheapest adequate model per sub-task, tight briefs, short reports, a fresh sub-agent per task (`workflows/delegation.md`).

## Commands

```bash
python -m pytest tests -q                       # whole suite (quick, from the repo root, venv from requirements_test.txt)
python -m pytest tests/test_handler.py -q       # one file; add ::test_name for one test
cd ui && npm test && npm run typecheck && npm run build   # dashboard module (Node 22.12+); commit the rebuilt www/ bundle
# CI: pytest, dashboard UI (typecheck, tests, build matches the committed bundle), HACS validation, hassfest
python3 .agents/scripts/check_memory.py   # memory consistency check
git --no-pager status --short ; git --no-pager diff --stat
```

## Repository map (short)

- `custom_components/vtherm_hysteresis/`: the integration. `__init__.py` (factory registration, reload of VT entries), `factory.py`, `handler.py` (lifecycle driven by VT), `hysteresis/` (`controller.py`: control law, no Home Assistant import), `config_flow.py`, `config_fields.py` (settings table shared with the dashboard), `dashboard.py` and `dashboard_api.py` (optional VTherm dashboard), `device_link.py`, `const.py`, `translations/` (en, fr), `www/` (built dashboard module), `manifest.json`
- `ui/`: TypeScript sources of the dashboard module (`npm test`, `npm run typecheck`, `npm run build`; see `ui/README.md`)
- `tests/`: pytest, `conftest.py` stubs Home Assistant pieces; controller, handler and device-link tests
- `documentation/{en,fr}/`: user and technical docs; `README.md` and `README.fr.md`
- `.github/workflows/`: pytest, HACS + hassfest validation, release (tag -> zip, pre-release); also `hacs.json`, `CHANGELOG.md`
- Reference skeleton for other VT algorithm plugins: what a new plugin copies is in `.agents/context/architecture.md`
- Full map and "where do I change X": `.agents/context/architecture.md`

## Two memory tiers

- **Long-term, versioned**: `.agents/context/` - the current truth about the project, shared with every developer. A fact enters it only if it passes the admission test of `workflows/memory-maintenance.md`.
- **Short-term, local, never versioned**: `.agents/local/tasks/<task-slug>/` with `plan.md`, `notes.md`, `handoff.md`. Work in progress, findings, dead ends, resumption state. Deleted when the task closes, after promoting the few durable facts.

Every task ends with the checklist of `workflows/memory-maintenance.md` and a line "memory: updated X" or "memory: nothing to update because ...".
