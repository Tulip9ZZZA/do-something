# Changelog

All notable changes to `do-something` are documented here.

## Unreleased

### Added
- Professional Engineering Track for architecture, dependency-aware delivery, production readiness, and maintainership.
- `docs/MAXIMUM-POTENTIAL-CHECKLIST.md`, an evidence-based quality checklist for professional open-source projects.
- Front-door routing for growing or high-risk projects.

## [0.1.0] - 2026-12-17

### Added
- 12 focused agent roles in `src/agents/` covering idea sharpening through launch.
- 15 skills in `src/skills/` with progressive disclosure (`references/`) and explicit invocation policies.
- File-backed project state protocol in `.do-something/` (`brief.md`, `plan.md`, `decisions.md`, `ledger.md`).
- Fail-closed decision, fail-open harness `safety-guard.sh` hook blocking destructive commands and secret commits.
- Compile-once adapter generator (`scripts/compile-adapters.mjs`) for `.claude/`, `.codex/`, and `.agents/`.
- Zero-dependency installer CLI (`bin/do-something.mjs`) with `init`, `doctor`, and `build` commands.
- Deterministic quality gate suite (`lint-skills`, `check-links`, `check:drift`, `test-pinned-prompts`, `test-clean-room`, `doctor`).
- Hand-crafted SVG brand kit and logo verification renders in `brand/`.
- End-to-end dogfood example (`snapdate` photo renamer CLI) in `examples/sample-run/`.
