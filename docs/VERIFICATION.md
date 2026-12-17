# Verification Receipts

All quality gates were executed live against `do-something` on 2026-12-17.

## 1. Full Quality Gate Suite (`npm run verify`)

```text

> do-something@0.1.0 verify
> env -u BASH_ENV bash scripts/run-all-gates.sh

=== 1. Safety Guard Self-Test ===
safety-guard self-test: 6/6 passed
=== 2. Skill Linter (Frontmatter + Classifier + Length + Banned Words) ===
skill-linter: PASS (15 skills checked, 0 errors)
=== 3. Markdown Link Checker ===
link-checker: PASS (58 markdown files checked, 0 broken local links)
=== 4. Adapter Drift Check (.claude / .codex / .agents vs src/) ===
adapter-drift check: PASS (.claude, .codex, .agents match src/)
=== 5. Pinned-Prompt Regression Tests ===
pinned-prompts: PASS (14/14 critical prompt clauses verified)
=== 6. Clean-Room Install + Doctor Test ===
clean-room-install: PASS (15 skills installed & verified by doctor in /tmp/do-something-clean-room-I5L71U)
=== 7. Dogfood Sample-Run Verification ===
TAP version 13
# Subtest: dry-run previews renames without modifying files
ok 1 - dry-run previews renames without modifying files
  ---
  duration_ms: 3.521035
  ...
# Subtest: --apply renames photos and skips non-photos and already-dated files
ok 2 - --apply renames photos and skips non-photos and already-dated files
  ---
  duration_ms: 1.297776
  ...
1..2
# tests 2
# suites 0
# pass 2
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 170.718906
=== 8. Repo Doctor Check ===
Checking your do-something setup in: /tmp/do-something
OK    node         v18.20.4
OK    git          git version 2.39.5
OK    Node.js >= 18 (found v18.20.4)
OK    .claude/skills discoverable (15 skills found)
OK    .codex/skills discoverable (15 skills found)
OK    .agents/skills discoverable (15 skills found)
OK    safety-guard hook self-test (6/6 checks)

doctor: Everything looks great! Type /start in your coding agent to begin.

ALL 8 QUALITY GATES PASSED.
```

## 2. Phase 5: Skeptical First-Time User Quickstart Test

Executed literally from `README.md` into a fresh temporary directory:

```text
Installed do-something (15 skills, 12 agents, safety-guard hook) into /tmp/do-something-user-test-CCRthn
Installed adapters: .claude/ (Claude Code), .codex/ (Codex), .agents/ (universal).
Next step: open your coding agent in this folder and type /start (or /help if you are unsure).
OK    Node.js >= 18 (found v18.20.4)
OK    .claude/skills discoverable (15 skills found)
OK    .codex/skills discoverable (15 skills found)
OK    .agents/skills discoverable (15 skills found)
OK    safety-guard hook self-test (6/6 checks)

doctor: Everything looks great! Type /start in your coding agent to begin.
```

## 3. Issues Found and Fixed During Build and Self-Review

1. **`BASH_ENV` shell startup cwd trap**: Non-interactive `bash` invocations in environments with `BASH_ENV` set changed working directory before running relative script paths. Fixed by unsetting `BASH_ENV` in `package.json`, `bin/do-something.mjs`, and `scripts/run-all-gates.sh`, and resolving absolute paths inside `safety-guard.sh` and `doctor.sh`.
2. **Skill classifier trigger check**: `scripts/lint-skills.mjs` caught two skills (`brand-kit` and `verify`) missing the exact `Use when` trigger phrasing. Fixed both in `src/skills/` and rebuilt adapters.
3. **Social preview pill padding**: Visual inspection of `brand/renders/social-preview-1280x640.png` showed tight right padding on pill 2 (`2. Build + Verify`). Widened pill 2 from 240px to 260px and re-rendered the PNG.
