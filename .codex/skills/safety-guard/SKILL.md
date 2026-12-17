---
name: safety-guard
description: "Protect the repository against destructive shell commands and accidental secret commits. Use when setting up safety hooks, before running risky git or file-deletion commands, or when checking if a command could leak secrets. Do NOT use for general code review (use review) or running tests (use verify)."
---

# Safety Guard

Protect beginners from accidental data loss and secret leaks using the fail-closed decision, fail-open harness pattern.

## Where Hooks Are Supported (Claude Code, Codex)

1. Confirm `.claude/hooks/safety-guard.sh` (or `src/hooks/safety-guard.sh`) is executable and wired into `.claude/settings.json` under `PreToolUse` for `Bash`.
2. Verify it works by running:
   ```bash
   bash src/hooks/safety-guard.sh --self-test
   ```
3. Confirm it prints `safety-guard self-test: 6/6 passed`.

## Where Hooks Are Not Supported (Plain-Instruction Fallback)

Before executing any shell command or `git add`, check these rules manually:
- **Never run without explicit user approval**: recursive deletes (`rm -rf`) outside a temporary scratch folder, `git push --force` to `main`/`master`, `git reset --hard`, `git clean -f`, `git checkout .`, `git branch -D`, or disk-writing commands (`dd`, `mkfs`).
- **Never stage or commit secrets**: `.env`, `*.pem`, `*.key`, `id_rsa`, `credentials.json`, or raw API tokens (`ghp_`, `sk-`, `AKIA`). Add them to `.gitignore` instead.
- If a command looks risky or unclear, pause and ask the user in one plain sentence before running it.
