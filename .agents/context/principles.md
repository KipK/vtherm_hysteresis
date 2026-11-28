# Principles (binding)

Rules stated by the maintainers. An agent that finds a task conflicting with one of them stops and asks. The user may waive a rule for one task; it applies again once that task is done.

## Architecture

- **Public contracts only, reference skeleton.** The plugin uses only `vtherm_api` contracts. Its structure is copied by other plugins: keep it minimal, idiomatic and documented.
- **Control law isolated from the lifecycle.** The law lives in `custom_components/vtherm_hysteresis/hysteresis/controller.py` with no Home Assistant import; `custom_components/vtherm_hysteresis/handler.py` is the only glue to VT.
- **Output through the cycle scheduler.** The plugin computes an `on_percent` and hands it to VT's scheduler; it never drives the underlying device in the active path.
- **Every contract hook stays.** The handler keeps all hooks of the handler contract, documented even when trivial, because other plugins copy this structure.
- **One mechanism per job.** Reuse the existing module or helper instead of a parallel path doing the same thing.

## Code quality

- Simple, readable code that a non-specialist can follow. Clear names, small functions, early returns.
- English comments and docstrings on public functions, classes and components; they explain intent and constraints, not history.
- Elegant solutions only: fix the root cause; no shortcut taken because it is easier (swallowed errors, special-case flags, test-only branches, copy-paste, sleeps to dodge races).
- Think about performance in the Home Assistant event loop: no blocking I/O in async code, no heavy work per tick, no state-write storms, listeners released on unload.
- Types on new code; named constants, no magic numbers.

## Process

- Plan before coding; the user validates the plan of a non-trivial task (`workflows/task-lifecycle.md`).
- Proceed step by step; validate each step before the next.
- Change only what the task requires; re-read the diff after each edit.
- No commit, push, tag or publish without an express request.
- Evidence before claims: say what was verified and how; mark the rest "unverified".
- Token economy: grep and partial reads, the cheapest adequate sub-agent, concise answers.

## Documentation

- Docs describe the current state only, as if never published; only release notes and the changelog list changes.
- A user-visible change updates the docs in every documentation language and every translation file.
- Code, commands, file names, YAML keys and proper names are never translated.

## Repository hygiene

- Nothing private or install-specific in versioned files: no plan or review references, people names, credentials, private URLs, real entity ids, absolute or machine paths.
- Commit messages are brief, informative, in English, without links or file paths.
