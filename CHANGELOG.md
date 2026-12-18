# Changelog

All notable changes to `do-something` are documented here.

This project follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH` (see `docs/RELEASING.md` for the exact bump rules).

## [0.2.0] - 2026-12-18

### Added (Shipped)
- **Professional Engineering Track**: 4 new skills (`architecture`, `delivery`, `production-readiness`, `maintainership`) bringing the pack to 19 skills, with front-door routing in `/start` for growing or high-risk projects.
- **Safe CLI upgrades & status**: `bin/do-something.mjs` now supports `--dry-run` (zero writes), `status`, conflict detection via `.do-something-install.json`, `--force` with automatic `.do-something-backup-*` rollback folders, strict flag validation, and action/cause/next-step error messages.
- **Security & secret scan gate**: `scripts/scan-secrets.mjs` (Gate 9 in `npm run verify` and CI) scans the repo for private keys, common API tokens, forbidden `.env`/key files, and leaked personal machine paths.
- **CLI failure-path verification**: `scripts/test-clean-room.mjs` now tests 8 happy and failure paths (dry-run no-write guarantee, unowned conflict stop, `--force` backup, idempotent re-init, malformed manifest handling, unknown flags/commands, empty-folder doctor failure).
- **Operational & maintainer docs**: Added `docs/COMPATIBILITY.md` (harness matrix, privacy/data ownership, upgrade & recovery), `docs/RELEASING.md` (triage, review, SemVer, clean-checkout release, rollback/hotfix), and an evidence-backed `docs/MAXIMUM-POTENTIAL-CHECKLIST.md`.

### Planned (Not Yet Shipped)
- Publishing `do-something` to the public npm registry so `npx do-something init` works without cloning first.
- Recording the 20-30 second terminal demo GIF described in `docs/DEMO_TODO.md`.

## [0.1.0] - 2026-12-17

### Added (Shipped)
- 12 focused agent roles in `src/agents/` covering idea sharpening through launch.
- 15 core skills in `src/skills/` with progressive disclosure (`references/`) and explicit invocation policies.
- File-backed project state protocol in `.do-something/` (`brief.md`, `plan.md`, `decisions.md`, `ledger.md`).
- Fail-closed decision, fail-open harness `safety-guard.sh` hook blocking destructive commands and secret commits.
- Compile-once adapter generator (`scripts/compile-adapters.mjs`) for `.claude/`, `.codex/`, and `.agents/`.
- Zero-dependency installer CLI (`bin/do-something.mjs`) with `init`, `doctor`, and `build` commands.
- Deterministic quality gate suite (`lint-skills`, `check-links`, `check:drift`, `test-pinned-prompts`, `test-clean-room`, `doctor`).
- Hand-crafted SVG brand kit and logo verification renders in `brand/`.
- End-to-end dogfood example (`snapdate` photo renamer CLI) in `examples/sample-run/`.
