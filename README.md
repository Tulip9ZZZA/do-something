<p align="center">
  <img src="brand/logo-wordmark.svg" alt="do-something logo" width="320" />
</p>

# do-something: Ship your rough idea as a polished open source repo

<!-- HERO-DEMO-SLOT: Replace or pair with a 20-30s demo GIF once recorded (see docs/DEMO_TODO.md) -->
<p align="center">
  <img src="brand/social-preview.svg" alt="do-something overview card" width="760" />
</p>

## Quickstart (30 seconds)

Install the pack into your project folder (works with Claude Code, Codex, and `.agents/`):

```bash
npx do-something init
npx do-something doctor
```

Manual fallback (if you cloned this repo directly):

```bash
node bin/do-something.mjs init /path/to/your-project
node bin/do-something.mjs doctor /path/to/your-project
```

Then open your coding agent in your project folder and type `/start` (or `/help` if you are not sure where to begin).

![License: MIT](https://img.shields.io/badge/license-MIT-1B6B4F)
![Node: 18+](https://img.shields.io/badge/node-18%2B-141923)
![Dependencies: Zero](https://img.shields.io/badge/runtime_deps-0-C43E1C)

## Why `do-something` exists

- **Kills the blank-repo fear**: Most good ideas never get shared because people worry their folder layout, license, or README is not good enough. This pack carries those conventions for you.
- **One small step at a time**: State lives in `.do-something/` (`brief.md`, `plan.md`, `decisions.md`, `ledger.md`) with a single `## Next Step` cursor, so you never lose your place.
- **Proof before "done"**: Every build, review, logo, and README step runs real checks and writes receipts. No "it should work" claims.

## Professional engineering track

`do-something` is beginner-friendly without being beginner-only. When a project grows beyond a small prototype, the professional track adds four deeper disciplines:

- `/architecture` makes boundaries, invariants, failure behavior, and tradeoffs explicit.
- `/delivery` turns accepted work into dependency-aware vertical slices with Definitions of Ready and Done.
- `/production-readiness` checks security, reliability, data, compatibility, operations, and user trust.
- `/maintainership` prepares the contributor, issue, support, release, and long-term maintenance surface.

The full quality bar is documented in [`docs/MAXIMUM-POTENTIAL-CHECKLIST.md`](docs/MAXIMUM-POTENTIAL-CHECKLIST.md). It is an evidence checklist, not a claim that every project needs every item.

See the [`compatibility matrix`](docs/COMPATIBILITY.md) for the exact difference between automatic Claude hook enforcement and instruction-only Codex or universal-harness support.

## Copy-paste examples

Start from a rough idea:

```text
/start I want to build a small CLI that renames photos by date, but I have never open sourced anything.
```

Ask for one calm next step when you feel stuck:

```text
/help
```

Polish an already-working project folder before publishing:

```text
/polish-repo
/make-logo
/write-readme
/launch-check
```

Run the full quality gate suite on this repository:

```bash
npm run verify
```

See a complete end-to-end dogfood run (a working photo-renamer CLI called `snapdate` with receipts, tests, logo, and README) in [`examples/sample-run/`](examples/sample-run/README.md).

## What is inside

- **12 focused agent roles** in `src/agents/`: `do-something`, `idea-sharpener`, `planner`, `builder`, `debugger`, `reviewer`, `qa-verifier`, `repo-polisher`, `brand-designer`, `readme-writer`, `launcher`, and `safety-guard`.
- **19 skills** in `src/skills/` compiled once into `.claude/`, `.codex/`, and `.agents/`:
  - **User-invoked**: `/start`, `/help`, `/sharpen-idea`, `/scope`, `/plan`, `/architecture`, `/delivery`, `/production-readiness`, `/maintainership`, `/polish-repo`, `/make-logo`, `/brand-kit`, `/write-readme`, `/launch-check`.
  - **Model-invoked**: `build-tdd`, `debug`, `review`, `verify`, `safety-guard`.
- **Safety guard hook** (`src/hooks/safety-guard.sh`): blocks accidental destructive deletes, force pushes to `main`, and staging `.env` or key files.

## Limits and known gaps

- **Not a code host or auto-publisher**: `do-something` prepares your repo, release notes, and git tag commands, but you still run `git push` and publish on GitHub yourself.
- **Hook support varies by agent**: Claude Code runs `.claude/hooks/safety-guard.sh` automatically on shell commands. Harnesses without shell hooks rely on the plain-language instructions in `safety-guard/SKILL.md`.
- **Safety guard is a seatbelt, not a sandbox**: `safety-guard.sh` uses best-effort pattern matching to stop common accidents. It is not a security boundary against malicious commands.
- **Demo video pending**: The hero slot currently uses the static social preview SVG until the short screen recording in [`docs/DEMO_TODO.md`](docs/DEMO_TODO.md) is added.

## How to contribute

First-time open source contributors are welcome here. Good first ways to help:

1. **Flag confusing wording**: Open an issue if any skill prompt or doc line felt unclear or used unexplained jargon.
2. **Add a safety or prompt test**: Add a new edge case to `scripts/test-pinned-prompts.mjs` or `src/hooks/safety-guard.sh`.
3. **Improve a beginner template**: Make `LICENSE`, `CONTRIBUTING.md`, or `polish-repo` clearer for newcomers.

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for the 4-step PR guide, and [`CREDITS.md`](CREDITS.md) for the open source projects this pack learned from.
