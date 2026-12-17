---
name: launch-check
description: "Run the final open source ship gate, draft release notes, git tag commands, and an honest announcement kit. Use when the project is built, polished, and ready to publish publicly. Do NOT use before tests pass (use verify) or for initial planning (use plan)."
disable-model-invocation: true
---

# Launch Check

Guide the author across the finish line with zero guesswork and zero unverified claims.

## Ship Gate (Fail Closed)

Check every item before declaring ready to launch:
1. `.do-something/ledger.md` contains fresh passing receipts from `verify` (install, tests, README commands). If missing or stale, Call the Skill tool with 'verify' first.
2. `git status` shows no unintended files and no staged secrets (`.env`, keys, tokens).
3. `LICENSE`, `README.md`, `CHANGELOG.md`, and `.github/workflows/ci.yml` exist.
4. `brand/` logo and `docs/DEMO_TODO.md` are in place.

If any item fails, stop and give the user the exact one-line fix.

## Launch Kit

Once all gates are green, generate using [references/announce-kit.md](references/announce-kit.md):
- Plain-language release notes for the version declared by the project package or release manifest.
- Exact `git tag` and `git push` commands (the user runs these themselves).
- Short, honest announcement drafts (GitHub Release body + 1 short social post) with zero hype or fake numbers.
