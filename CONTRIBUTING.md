# Contributing to `do-something`

Welcome! First-time contributors are very welcome here. You do not need to be an open source expert to help.

## Good First Ways to Help

1. **Report a confusing step**: Open an issue if any skill prompt, error message, or doc line felt unclear or intimidating.
2. **Improve a template**: Suggest a clearer license explanation, repo checklist item, or README example.
3. **Add a test case**: Add a pinned-prompt check or a safety-guard test command in `scripts/`.

## How to Submit a Change

1. Fork this repository and clone your fork.
2. Make your edits in `src/` (never edit `.claude/`, `.codex/`, or `.agents/` directly).
3. Regenerate adapters:
   ```bash
   npm run build:adapters
   ```
4. Run all quality gates:
   ```bash
   npm run verify
   ```
5. Open a Pull Request describing what changed and pasting the `npm run verify` output.

## Style Rules

- Write short, warm, plain-language sentences.
- Explain any technical term the first time you use it.
- No swearing, no em-dashes, and no unverified claims.
