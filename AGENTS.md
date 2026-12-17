# Agent Guide for `do-something`

This file tells coding agents how to work safely inside this repository.

## Single Source of Truth

- Edit agents only in `src/agents/`.
- Edit skills and references only in `src/skills/`.
- Edit the safety hook only in `src/hooks/safety-guard.sh`.
- Never hand-edit `.claude/`, `.codex/`, or `.agents/`. Run `npm run build:adapters` after any edit in `src/`.

## Rules

1. Keep tone warm, plain, encouraging, and jargon-free. Short sentences. Zero swearing.
2. Never use em-dashes or en-dashes in prose. Use commas, periods, colons, or regular hyphens.
3. Every `SKILL.md` must have valid YAML frontmatter with `name`, `description` (containing both `Use when` and `Do NOT use for`), and `disable-model-invocation: true` for user-invoked skills.
4. Keep `SKILL.md` concise (under 180 lines). Move templates and checklists into `references/`.
5. Before declaring any change done, run `npm run verify` and confirm every gate exits 0.

## Key Pointers

- Architecture and stack overlap decisions: `docs/DESIGN.md`
- Vault evidence citations: `docs/EVIDENCE.md`
- Verification receipts: `docs/VERIFICATION.md`
