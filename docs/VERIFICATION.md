# Verification Receipts

All 9 deterministic quality gates and literal README quickstart commands were executed live against `do-something` v0.2.0 on 2026-12-18.

## 1. Full Quality Gate Suite (`npm run verify`)

```text
> do-something@0.2.0 verify
> env -u BASH_ENV bash scripts/run-all-gates.sh

=== 1. Safety Guard Self-Test ===
safety-guard self-test: 6/6 passed
=== 2. Skill Linter (Frontmatter + Classifier + Length + Banned Words) ===
skill-linter: PASS (19 skills checked, 0 errors)
=== 3. Markdown Link Checker ===
link-checker: PASS (66 markdown files checked, 0 broken local links)
=== 4. Adapter Drift Check (.claude / .codex / .agents vs src/) ===
adapter-drift check: PASS (.claude, .codex, .agents match src/)
=== 5. Pinned-Prompt Regression Tests ===
pinned-prompts: PASS (18/18 critical prompt clauses verified)
=== 6. Clean-Room Install + CLI Failure-Path Tests ===
clean-room-install: PASS (19 skills, 8 happy + failure path checks verified)
=== 7. Dogfood Sample-Run Verification ===
TAP version 13
# Subtest: dry-run previews renames without modifying files
ok 1 - dry-run previews renames without modifying files
# Subtest: --apply renames photos and skips non-photos and already-dated files
ok 2 - --apply renames photos and skips non-photos and already-dated files
1..2
# tests 2
# pass 2
# fail 0
=== 8. Repo Doctor Check ===
Checking your do-something setup in: /tmp/work/do-something-main
OK    node         v18.20.4
OK    git          git version 2.39.5
OK    Node.js >= 18 (found v18.20.4)
OK    .claude/skills discoverable (19 skills found)
OK    .codex/skills discoverable (19 skills found)
OK    .agents/skills discoverable (19 skills found)
OK    safety-guard hook self-test (6/6 checks)

doctor: Everything looks great! Type /start in your coding agent to begin.
=== 9. Security & Secret Scan ===
secret-scanner self-test: 5/5 passed
secret-scanner: PASS (215 files scanned, 0 secrets or personal paths found)

ALL 9 QUALITY GATES PASSED.
```

## 2. Literal README Quickstart Test

Executed literally from `README.md` into a fresh temporary directory:

```text
Installed do-something v0.2.0 (19 skills, 12 agents) into /tmp/do-something-readme-test-EKdDxR
Adapters: .claude/ (automatic Claude hook), .codex/ (instruction policy), .agents/ (universal).
Next step: open your coding agent in this folder and type /start (or /help if you are unsure).
OK    Node.js >= 18 (found v18.20.4)
OK    .claude/skills discoverable (19 skills found)
OK    .codex/skills discoverable (19 skills found)
OK    .agents/skills discoverable (19 skills found)
OK    safety-guard hook self-test (6/6 checks)

doctor: Everything looks great! Type /start in your coding agent to begin.
do-something status for /tmp/do-something-readme-test-EKdDxR
  Installed: v0.2.0 (2026-12-17T22:13:21.673Z)
  Skills: 19
  Project state: not initialized
  Git repository: not detected
```

## 3. Issues Found and Fixed During v0.1.0 -> v0.2.0 Self-Review

1. **`--dry-run` directory side effect**: `bin/do-something.mjs` previously called `fs.mkdirSync(target, { recursive: true })` before checking `options.dryRun`. Moved directory creation after the dry-run return and added a clean-room assertion that `--dry-run` creates zero files or folders.
2. **Silent unknown CLI flags & raw manifest stack traces**: Added strict flag validation (`parseFlags`), folder-vs-file checks, a 10-second timeout on `doctor` hook checks, and standardized `Error (<action>): <cause>` / `Next step: ...` messages across `bin/do-something.mjs`.
3. **Missing secret scan gate & stale receipts**: Added `scripts/scan-secrets.mjs` (Gate 9 with 5/5 self-test + full repo scan), expanded `scripts/test-clean-room.mjs` to cover 8 happy and failure paths, updated `CHANGELOG.md` to v0.2.0, and refreshed this verification log.
4. **Earlier v0.1.0 fixes**: Resolved `BASH_ENV` cwd trap in shell scripts, fixed missing `Use when` classifier phrasing in `brand-kit` and `verify`, and widened pill 2 in `brand/social-preview.svg` after visual PNG inspection.

## 4. Explicitly Unverified Items

- `npx do-something init` / `npx do-something doctor` (`UNVERIFIED`: package is not yet published to the public npm registry).
- Live GitHub Actions run on remote `ubuntu-latest` runner (`UNVERIFIED` offline; local runner executes the exact same `npm run verify` command).
- Windows without Bash fallback path (`UNVERIFIED` on a live Windows host; documented as manual fallback in `docs/COMPATIBILITY.md`).
- Terminal demo GIF (`UNVERIFIED`: not yet recorded; spec in `docs/DEMO_TODO.md`).
