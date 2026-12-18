# Design Document: `do-something`

## 1. Architecture Overview & System Boundary

`do-something` is a single-source, evidence-carrying open-source launch system with 12 focused agent roles and 19 installable skills. The guided path helps a hesitant first-time author ship a clean v1, while the Professional Engineering Track adds architecture, dependency-aware delivery, production readiness, and maintainership.

```text
src/                          (SINGLE SOURCE OF TRUTH: edit only here)
  agents/                     (12 agent role specs)
  skills/                     (19 SKILL.md specs + references/)
  hooks/                      (safety-guard.sh destructive command & secret guard)
       |
       v  scripts/compile-adapters.mjs (compile once, check drift in CI)
.claude/                      (Claude Code skills, agents, automatic PreToolUse hook)
.codex/                       (Codex skills with openai.yaml invocation policy)
.agents/                      (Universal .agents/ skill layout + invocation rules)
```

### System Boundary & External Dependencies
- **Inside the boundary**: Markdown agent/skill definitions (`src/`), zero-dependency Node.js CLI (`bin/do-something.mjs`), adapter compiler and verification scripts (`scripts/`), and POSIX shell safety hook (`src/hooks/safety-guard.sh`).
- **Outside the boundary (external dependencies)**: Node.js `>=18.0.0`, Git, optional POSIX Bash (for automatic Claude Code hook execution), and the user's chosen coding agent harness.
- **Zero runtime npm dependencies, zero network calls, zero telemetry**: `do-something` never phones home, never stores user data off-machine, and never requires `npm install` to run.

## 2. Single State Owners & Public Seams

Every piece of important state has exactly one owner:

| State / Artifact | Single Owner | Public Seam |
|---|---|---|
| Source skills, agents, hook (`src/`) | Contributors / maintainers | `npm run build:adapters` + `npm run verify` |
| Compiled adapters (`.claude/`, `.codex/`, `.agents/`) | `scripts/compile-adapters.mjs` | Never hand-edited; enforced by `npm run check:drift` |
| Install ownership & backup pointer (`.do-something-install.json`) | `bin/do-something.mjs` | `init [--dry-run] [--force]`, `status`, `doctor` |
| User project workflow state (`.do-something/{brief,plan,decisions,ledger}.md`) | Active skill via `/start` cursor | Single `## Next Step` cursor in `plan.md` + append-only `ledger.md` |

## 3. Core Invariants

1. **Zero adapter drift**: Compiled files in `.claude/`, `.codex/`, and `.agents/` must byte-match `scripts/compile-adapters.mjs` output from `src/`.
2. **No silent overwrites**: `bin/do-something.mjs init` never overwrites an existing file not listed in `.do-something-install.json` unless `--force` is passed (which first writes a timestamped `.do-something-backup-*` copy).
3. **Zero side effects on dry-run / status**: `init --dry-run` and `status` never create directories or modify files.
4. **Fail-closed decision, fail-open harness**: `src/hooks/safety-guard.sh` denies matched destructive or secret-staging commands, but exits allow on unexpected harness JSON errors so it never bricks normal coding sessions.
5. **No receipt, no "done"**: No skill or release step may claim completion without an observed command receipt in `.do-something/ledger.md` or `docs/VERIFICATION.md`; unverified claims are labeled `UNVERIFIED`.

## 4. Failure, Timeout, Retry & Cancellation Behavior

- **CLI (`bin/do-something.mjs`)**: Validates commands, flags, target folder type, and manifest JSON before writing. On failure, prints `Error (<action>): <cause>` and `Next step: <safe action>` and exits `1` without partial writes. `doctor` applies a 10-second timeout to the `bash` hook self-test and reports a clear fix if Bash is unavailable.
- **Safety hook (`src/hooks/safety-guard.sh`)**: Pure local stdin inspection with no network calls or loops. Runs in milliseconds; malformed input fails open with exit `0`.
- **Quality gate runner (`scripts/run-all-gates.sh`)**: Runs with `set -euo pipefail` (fail-closed on first failing gate). Safe to cancel with `Ctrl+C` and re-run idempotently; clean-room tests clean up temporary folders in a `finally` block.
- **Retry policy**: Every CLI command and verification gate is idempotent and safe to re-run directly after fixing the reported cause.

## 5. Stack Attribution, Overlap Resolution & Revisit Signals

G stack (`garrytan/gstack`, MIT), P stack (`cursor/plugins/pstack`, MIT), and M stack (`mattpocock/skills`, MIT) overlap in orchestration, review, and verification. `do-something` ships **one** orchestrator (`do-something` / `start`) and documents every choice with alternatives, tradeoffs, and revisit signals:

| Responsibility | Winning Stack | Alternative Rejected | Tradeoff | Revisit Signal |
|---|---|---|---|---|
| Single front-door orchestrator (`start`) | **G stack** router + **planning-with-files** cursor | P stack 22-playbook `/poteto-mode` selector | Less power-user shorthand for senior engineers, much lower cognitive load for beginners. | Users repeatedly ask for multi-playbook macros inside `/start`. |
| Idea sharpening (`sharpen-idea`) | **M stack** `grilling` + **G stack** `office-hours` | Open-ended interview | Slightly slower than a one-shot prompt, prevents vague scopes. | Users abandon before finishing `brief.md`. |
| Planning & scoping (`scope`, `plan`) | **M stack** `domain-modeling`/`codebase-design` + **G stack** `autoplan` | Multi-phase enterprise PRD | Lighter specs; relies on `/architecture` and `/delivery` when projects grow. | Larger repos need formal RFC templates by default. |
| Building (`build-tdd`) | **M stack** `tdd` + **P stack** investigate-first | Code-first, test-later | Adds upfront test writing, prevents silent regressions. | Users on pure static/doc projects hit friction with TDD wording. |
| Debugging (`debug`) | **M stack** `diagnosing-bugs` | Ad-hoc trial-and-error | Takes an extra step to write a repro, cuts circular fixes. | Repro setup exceeds 5 minutes on GUI-only apps. |
| Code review & anti-slop (`review`) | **P stack** `unslop` + `interrogate` + **G stack** blocking-only bar | G stack 13-specialist panel | Fewer specialist perspectives, far lower token cost and noise. | Security-critical repos need dedicated threat-model review pass. |
| Verification (`verify`) | **P stack** `principle-prove-it-works` + **G stack** receipts | Proxy/mock-only checks | Requires real local execution, catches broken quickstarts. | Projects need containerized or remote integration test runners. |
| Destructive command guard (`safety-guard`) | **G stack** `careful` (fail-closed decision, fail-open harness) | M stack substring grep (`block-dangerous-git.sh`) | Pattern matching is not an OS sandbox, blocks real accidents without false-blocking safe pushes. | Harnesses adopt native permission policies that supersede shell hooks. |
| Adapter packaging | **M stack** invocation + `anthropics/skills` classifier + `wshobson/agents` compiler | Hand-maintaining 3 folders | Requires running `npm run build:adapters` after edits, guarantees zero drift. | A 4th major agent harness requires a new adapter target. |

## 6. Agent Roster (12 Roles) & Skill Roster (19 Skills)

All 12 roles stay distinct in `src/agents/` so each hand-off has one clear job and short context load: `do-something`, `idea-sharpener`, `planner`, `builder`, `debugger`, `reviewer`, `qa-verifier`, `repo-polisher`, `brand-designer`, `readme-writer`, `launcher`, and `safety-guard`.

- **User-invoked skills (14)** (`disable-model-invocation: true` in Claude, `allow_implicit_invocation: false` in Codex): `start`, `help`, `sharpen-idea`, `scope`, `plan`, `architecture`, `delivery`, `production-readiness`, `maintainership`, `polish-repo`, `make-logo`, `brand-kit`, `write-readme`, `launch-check`.
- **Model-invoked skills (5)**: `build-tdd`, `debug`, `review`, `verify`, `safety-guard`.

## 7. Delivery Slices & Scope Log

`do-something` itself follows vertical-slice delivery:

| Slice | Definition of Ready | Definition of Done | Scope Changes Recorded |
|---|---|---|---|
| **v0.1.0 Core Pack** | Vault evidence (`docs/EVIDENCE.md`) and G/P/M overlap rules finalized. | 12 agents, 15 skills, CLI installer, brand kit PNG checks, dogfood `snapdate` run, 8 gates passing. | Excluded Karpathy LLM Wiki/memory/telemetry and REELFORGE video logic explicitly. |
| **v0.2.0 Professional Track & Hardening** | Maximum-Potential Checklist adopted (`docs/MAXIMUM-POTENTIAL-CHECKLIST.md`). | Added 4 pro skills (`architecture`, `delivery`, `production-readiness`, `maintainership`), safe CLI `--dry-run`/`--force`/manifest/flag validation, secret scanner (Gate 9), CLI failure-path tests, compatibility/release runbooks, and evidence-backed checklist. | Expanded skill count from 15 to 19; deferred npm publish and live demo GIF (explicitly marked `UNVERIFIED`). |

## 8. Non-Goals

- **No memory layer, analytics, telemetry, or benchmarks**: Disk state in `.do-something/` is transparent and sufficient.
- **No auto-publishing**: The user always reviews and runs `git push` or `npm publish` themselves.
- **No runtime npm dependencies**: Keeps clean-room installs fast, offline-friendly, and free of supply-chain churn.
