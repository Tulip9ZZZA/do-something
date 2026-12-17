# Design Document: `do-something`

## 1. Architecture Overview

`do-something` is a single-source, evidence-carrying open-source launch system. It has 12 focused agent roles and 19 installable skills. The guided path helps a hesitant first-time author, while the Professional Engineering Track adds architecture, dependency-aware delivery, production readiness, and maintainership.

```
src/
  agents/     (12 agent role specs, single source of truth)
  skills/     (19 SKILL.md specs + references/, single source of truth)
  hooks/      (safety-guard.sh destructive command & secret guard)
      |
      v  scripts/compile-adapters.mjs (compile once, serve everywhere)
.claude/      (Claude Code skills, agents, hook settings)
.codex/       (Codex skills with openai.yaml invocation policy)
.agents/      (Universal .agents/ skill layout + invocation rules)
```

Project state lives on disk in `.do-something/` inside the user's repo:
- `brief.md`: One-page Idea Brief (problem, audience, definition of done, out of scope).
- `plan.md`: Minimal viable scope, ordered build steps, and a single `## Next Step` cursor.
- `decisions.md`: Plain-language record of key choices (license, stack, brand direction).
- `ledger.md`: Append-only receipts (exact command run, observed output, timestamp).

No external memory server, no analytics, no telemetry, and no research wiki layer exist in this pack.

## 2. Stack Attribution and Overlap Resolution

G stack (`garrytan/gstack`, MIT), P stack (`cursor/plugins/pstack`, MIT), and M stack (`mattpocock/skills`, MIT) overlap in orchestration, review, and verification. `do-something` ships **one** orchestrator (`do-something` / `start`) and resolves each overlap explicitly:

| Responsibility | Winning Stack | Why it won over the overlapping alternative |
|---|---|---|
| Single front-door orchestrator (`start`) | **G stack** router + **planning-with-files** cursor | G's single router with available-skills guardrails is simpler for beginners than P's 22-playbook `/poteto-mode` selector, which assumes senior engineers picking playbooks. |
| Idea sharpening (`sharpen-idea`) | **M stack** `grilling` + **G stack** `office-hours` challenge | M's frontier-round format (one question + recommended answer) is kinder and clearer for beginners than open-ended interrogation; G's office-hours framing keeps the idea grounded in a real user problem. |
| Planning & scoping (`scope`, `plan`) | **M stack** `domain-modeling`/`codebase-design` + **G stack** `autoplan` | Enforces "smallest thing that is genuinely useful" with plain domain terms instead of multi-phase enterprise specs. |
| Building (`build-tdd`) | **M stack** `tdd` + **P stack** investigate-first | M's vertical-slice red-green loop at public seams pairs naturally with P's rule to read existing code before changing it. |
| Debugging (`debug`) | **M stack** `diagnosing-bugs` | M's 6-phase loop (tight red repro -> minimize -> 3-5 falsifiable hypotheses -> fix + regression test) is concrete and beginner-safe. |
| Code review & anti-slop (`review`) | **P stack** `unslop` + `interrogate` + **G stack** blocking-only bar | P's concrete anti-slop rule list and "prove every finding or mark it unverified" rule beat G's 13-specialist panel, which is too heavy for small first-time repos. |
| Verification (`verify`) | **P stack** `principle-prove-it-works` + **G stack** receipts | P's rule ("run the real artifact, never proxies") plus G's receipt log ("no receipt, no done") gives airtight proof without needing G's 234 helper CLIs. |
| Beginner help (`help`) | **P stack** `poteto-help` | Answers in one clear sentence without spending tokens on unrequested work. |
| Destructive command guard (`safety-guard`) | **G stack** `careful` | G's fail-closed decision + fail-open harness pattern beats M's simpler `block-dangerous-git.sh` substring grep, which blocks safe pushes and lacks secret checks. |
| Packaging & skill metadata | **M stack** invocation model + `anthropics/skills` classifier + `wshobson/agents` compiler | Combines M's user-vs-model invocation discipline, Anthropic's trigger/exclusion descriptions, and Wshobson's compile-once adapter generation. |

## 3. Agent Roster (12 Roles, Kept Distinct)

All 12 roles from the specification are kept as focused markdown specs in `src/agents/` so each hand-off has one clear job and short context load:

1. `do-something`: Front-door orchestrator. Detects project stage (idea / half-built / built-unshipped), routes to one next step, maintains `.do-something/`.
2. `idea-sharpener`: Interviews kindly one question at a time with a recommended answer; produces `.do-something/brief.md`.
3. `planner`: Turns the Idea Brief into minimal viable scope and ordered steps in `.do-something/plan.md`.
4. `builder`: Investigates first, then builds in small TDD vertical slices.
5. `debugger`: Reproduces, isolates, hypothesizes, fixes, and adds a regression test.
6. `reviewer`: Independent code review + anti-slop pass; marks unverified claims as unverified.
7. `qa-verifier`: Runs install, tests, and README quickstart from a clean directory; writes receipts to `.do-something/ledger.md`.
8. `repo-polisher`: Scaffolds or repairs folder layout, LICENSE, community docs, `.github/` CI/templates, `AGENTS.md`, and health score.
9. `brand-designer`: Guides 3 visual directions, writes hand-crafted SVGs, renders PNGs for visual checks, and writes `brand/BRAND.md`.
10. `readme-writer`: Writes a factual 7-part README grounded in the actual repo plus `docs/DEMO_TODO.md`.
11. `launcher`: Runs final launch checklist, release notes, git tag guidance, and plain-language announcement kit.
12. `safety-guard`: Blocks destructive commands and secret commits via hook (where supported) or plain instructions.

## 4. Skill Roster (19 Skills)

### User-invoked skills (`disable-model-invocation: true` in Claude, `allow_implicit_invocation: false` in Codex)
Orchestration and milestone skills are human-triggered so the agent never hijacks a session:
- `start`: Front-door router and state tracker.
- `help`: Tells a nervous beginner their exact next step in one sentence.
- `sharpen-idea`: Turns a rough idea into `.do-something/brief.md`.
- `scope`: Trims the Idea Brief to the smallest useful v1.
- `plan`: Produces an ordered build plan in `.do-something/plan.md`.
- `architecture`: Makes boundaries, invariants, failure behavior, and tradeoffs explicit.
- `delivery`: Converts accepted work into dependency-aware vertical slices with readiness and completion criteria.
- `production-readiness`: Reviews security, reliability, data, compatibility, operations, and user trust.
- `maintainership`: Prepares the contributor, support, issue, release, and maintenance surface.
- `polish-repo`: Sets up professional repo files, CI, and health score.
- `make-logo`: Creates 3 SVG logo directions, social preview, and PNG legibility checks.
- `brand-kit`: Creates color palette (with WCAG contrast), safe fonts, and `brand/BRAND.md`.
- `write-readme`: Drafts the 7-part README from real repo facts + `docs/DEMO_TODO.md`.
- `launch-check`: Final ship gate, release notes, tagging, and announcement kit.

### Model-invoked skills (agent can invoke automatically when triggers match)
Engineering habits and guards stay model-reachable:
- `build-tdd`: Investigate-first, red-green vertical-slice implementation.
- `debug`: 6-phase systematic bug diagnosis.
- `review`: Independent code review and anti-slop pass.
- `verify`: Clean-directory execution and receipt recording.
- `safety-guard`: Destructive command and secret-commit guard.

## 5. Rejected Ideas and Non-Goals

- **No Karpathy LLM Wiki / memory layer / telemetry / benchmarks**: Excluded per scope. Disk state in `.do-something/` is sufficient and transparent.
- **No REELFORGE or video-specific logic**: Only the gate pattern and CI structure from `05_LAUNCH_READY_STARTER_REPO/` were reused.
- **No runtime npm dependencies**: Zero-dependency Node.js (`>=18`) + POSIX bash scripts avoid install breakage and keep clean-room tests under 2 seconds.
