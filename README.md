<p align="center">
  <img src="brand/logo-wordmark.svg" alt="do-something logo" width="320" />
</p>

# do-something: Ship your rough idea as a polished open source repo

<!-- HERO-DEMO-SLOT: Replace or pair with a 20-30s demo GIF once recorded (see docs/DEMO_TODO.md) -->
<p align="center">
  <img src="brand/social-preview.svg" alt="do-something overview card" width="760" />
</p>

**One-sentence problem**: First-time and hesitant authors abandon good open source ideas because repo structure, testing, safety, branding, and README conventions feel overwhelming.

## Quickstart (under 1 minute)

Clone this repo and install the pack into any project folder (works with Claude Code, Codex, and `.agents/`):

```bash
node bin/do-something.mjs init /path/to/your-project
node bin/do-something.mjs doctor /path/to/your-project
```

Check install and project state anytime without writing files:

```bash
node bin/do-something.mjs status /path/to/your-project
```

Then open your coding agent in your project folder and type `/start` (or `/help` if you are unsure where to begin).

> **Note on `npx` (UNVERIFIED until npm publish)**: Once `do-something` is published to npm, you will also be able to run `npx do-something init` and `npx do-something doctor`. Until then, use the verified local-clone commands above.

![License: MIT](https://img.shields.io/badge/license-MIT-1B6B4F)
![Node: 18+](https://img.shields.io/badge/node-18%2B-141923)
![Dependencies: Zero](https://img.shields.io/badge/runtime_deps-0-C43E1C)

## Who this is for (and not for)

- **For**: First-time or hesitant open source authors who have a rough idea (a CLI, skill, library, or small app) and want a calm, step-by-step path to a launch-ready repository, plus engineers who want deterministic verification gates.
- **Not for**: Teams looking for a hosted CI platform, an auto-publisher that pushes to GitHub/npm for you, an OS security sandbox, or a long-term AI memory/wiki system.

## How you know it worked (observable outcome)

1. `node bin/do-something.mjs doctor /path/to/your-project` exits `0` with `19` skills discoverable in `.claude/`, `.codex/`, and `.agents/` and `6/6` safety-guard checks passing.
2. Inside your project, `.do-something/` contains `brief.md`, `plan.md` (with a single `## Next Step` cursor), `decisions.md`, and `ledger.md` carrying real command receipts.
3. Your shipped repo passes its own tests from a clean folder and includes a verified README, license, brand assets, and launch checklist.

## Why `do-something` exists

- **Kills blank-repo fear**: Carries folder layout, licensing, CI, branding, and README conventions so you do not have to guess.
- **One small step at a time**: Disk state in `.do-something/` survives context loss and keeps one clear next step.
- **Proof before "done"**: Every build, review, logo, and README step runs real checks and logs receipts. No "it should work" claims.

## Professional engineering track

When a project grows beyond a small prototype, four deeper skills raise the engineering bar:

- `/architecture`: Makes system boundaries, invariants, failure behavior, and tradeoffs explicit.
- `/delivery`: Splits accepted work into dependency-aware vertical slices with Definitions of Ready and Done.
- `/production-readiness`: Reviews security, reliability, data ownership, compatibility, operations, and user trust.
- `/maintainership`: Prepares contributor, issue, support, release, and long-term maintenance operations.

Inspect our own live self-audit in [`docs/MAXIMUM-POTENTIAL-CHECKLIST.md`](docs/MAXIMUM-POTENTIAL-CHECKLIST.md) and exact harness/privacy rules in [`docs/COMPATIBILITY.md`](docs/COMPATIBILITY.md).

## Copy-paste examples

Start from a rough idea:

```text
/start I want to build a small CLI that renames photos by date, but I have never open sourced anything.
```

Get one calm next step when stuck:

```text
/help
```

Polish an already-working folder before publishing:

```text
/polish-repo
/make-logo
/write-readme
/launch-check
```

Run all 9 deterministic quality gates on this repository:

```bash
npm run verify
```

See a complete end-to-end dogfood run (a working photo-renamer CLI called `snapdate` with receipts, tests, logo, and README) in [`examples/sample-run/`](examples/sample-run/README.md).

## What is inside

- **12 focused agent roles** in `src/agents/`: `do-something`, `idea-sharpener`, `planner`, `builder`, `debugger`, `reviewer`, `qa-verifier`, `repo-polisher`, `brand-designer`, `readme-writer`, `launcher`, and `safety-guard`.
- **19 skills** in `src/skills/` compiled once into `.claude/`, `.codex/`, and `.agents/`:
  - **User-invoked (14)**: `/start`, `/help`, `/sharpen-idea`, `/scope`, `/plan`, `/architecture`, `/delivery`, `/production-readiness`, `/maintainership`, `/polish-repo`, `/make-logo`, `/brand-kit`, `/write-readme`, `/launch-check`.
  - **Model-invoked (5)**: `build-tdd`, `debug`, `review`, `verify`, `safety-guard`.
- **Safety guard hook** (`src/hooks/safety-guard.sh`): Blocks accidental destructive deletes, force pushes to `main`, and staging `.env` or key files.

## Limits and known gaps

- **Not an auto-publisher**: `do-something` prepares your repo, release notes, and git tag commands, but you run `git push` and publish on GitHub or npm yourself.
- **Hook support varies by agent**: Claude Code runs `.claude/hooks/safety-guard.sh` automatically on shell commands. Codex and harnesses without shell hooks rely on `safety-guard/SKILL.md` instructions (see [`docs/COMPATIBILITY.md`](docs/COMPATIBILITY.md)).
- **Seatbelt, not a sandbox**: `safety-guard.sh` uses best-effort pattern matching to stop common accidents. It is not a security boundary against malicious commands.
- **Unverified items**: `npx do-something` (not yet published to npm), Windows without Bash (documented fallback only), and the screen-capture demo GIF (`docs/DEMO_TODO.md`) are not yet verified.

## How to contribute

First-time open source contributors are welcome here. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for the fresh-clone setup and PR flow, [`docs/RELEASING.md`](docs/RELEASING.md) for maintainer triage/release rules, and [`CREDITS.md`](CREDITS.md) for the open source projects this pack learned from.
