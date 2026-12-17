# Repo Health Checklist and Standard Files

## 10-Point Repo Health Score
1. `README.md` exists and has a working quickstart.
2. `LICENSE` exists at repo root.
3. `.gitignore` ignores OS junk, dependencies, and `.env` secrets.
4. `CONTRIBUTING.md` explains how a beginner can help.
5. `CODE_OF_CONDUCT.md` sets welcoming ground rules.
6. `SECURITY.md` explains how to report security issues privately.
7. `CHANGELOG.md` records the current version.
8. `.github/ISSUE_TEMPLATE/` and `pull_request_template.md` exist.
9. `.github/workflows/ci.yml` runs the real test or verify command.
10. `AGENTS.md` documents repo rules and build/test commands.

## Sensible Folder Defaults by Project Type
- **CLI tool**: `bin/` (executable entry), `src/` (core logic), `test/` (automated tests), `docs/` (guides).
- **Skill pack**: `src/skills/` (source skills), `scripts/` (linters and checks), `docs/` (design and evidence), `examples/` (working proof).
- **Library**: `src/` (exported code), `test/` (public API tests), `examples/` (small runnable demos).
- **Web app**: `src/` (app code), `public/` (static assets), `test/` (end-to-end or unit tests).
