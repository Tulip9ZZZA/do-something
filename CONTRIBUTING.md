# Contributing to `do-something`

Welcome! First-time contributors are very welcome here. You do not need to be an open source expert to help.

## Fresh-Clone Setup

- **Default branch**: `main`
- **Requirements**: Node.js 18+ (`node -v`), Git (`git --version`), and Bash (for the automatic Claude hook check). Zero `npm install` step is needed because runtime dependencies are zero.

Verify your clone right away:

```bash
npm run verify
```

All 9 local gates should pass before you make any edits.

## Good First Ways to Help

1. **Report a confusing step**: Open an issue if any skill prompt, error message, or doc line felt unclear or intimidating.
2. **Improve a template**: Suggest a clearer license explanation, repo checklist item, or README example.
3. **Add a test case**: Add a pinned-prompt check (`scripts/test-pinned-prompts.mjs`), CLI edge case (`scripts/test-clean-room.mjs`), or safety-guard test (`src/hooks/safety-guard.sh`).

## How to Submit a Change

1. Fork this repository and create a short-lived branch off `main`.
2. Make your edits in `src/`, `bin/`, `scripts/`, or `docs/` (never edit `.claude/`, `.codex/`, or `.agents/` directly).
3. Regenerate compiled adapters if you changed anything in `src/`:
   ```bash
   npm run build:adapters
   ```
4. Run all 9 quality gates (CI runs the exact same command):
   ```bash
   npm run verify
   ```
5. Open a Pull Request against `main` using the PR template: state what changed, paste your `npm run verify` output, and note any risk or rollback steps.

## Review Expectations

- Maintainers review PRs for scope clarity, plain beginner-friendly language, zero adapter drift, and real verification receipts.
- Changes that alter adapter layout, invocation rules, shell hooks, or state files must also update `docs/COMPATIBILITY.md` and `docs/DESIGN.md`.

## Style Rules

- Write short, warm, plain-language sentences.
- Explain any technical term the first time you use it.
- No swearing, no em-dashes or en-dashes, and no unverified claims.
