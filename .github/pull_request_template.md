## Behavior changed
(1-3 plain sentences explaining what changed for users or maintainers and why.)

## Tests and verification receipts
Paste the output of `npm run verify`:

```text
# paste output here
```

## Risk and rollback
- **Risk**: (What could break, or "Low: docs-only / additive change".)
- **Rollback**: (How to undo safely, e.g., `git revert <sha>` or restoring `.do-something-backup-*`.)

## Checklist
- [ ] Edited source files only (no manual edits to `.claude/`, `.codex/`, `.agents/`)
- [ ] Ran `npm run build:adapters` (if `src/` changed)
- [ ] Ran `npm run verify` and all 9 gates passed
- [ ] Updated `docs/DESIGN.md` or `docs/COMPATIBILITY.md` if architecture, hooks, or adapter layout changed
