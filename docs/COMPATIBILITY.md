# Compatibility, Operations & Privacy

`do-something` is a portable agent pack with different levels of integration depending on the harness and operating system. This document separates what is automatically enforced from what is instruction-only, and documents data ownership, upgrades, and recovery.

## 1. Harness & OS Support Matrix

| Environment | Skills and agents | Safety hook | Verification baseline | Status |
|---|---|---|---|---|
| Claude Code on POSIX shell (Linux / macOS) | Supported via `.claude/` | Automatic Claude `Bash` pre-tool hook | Node.js 18+, Git, Bash | Verified in CI & local gates |
| Codex | Supported via `.codex/` and `openai.yaml` invocation policy | Instruction-only, no automatic shell hook | Node.js 18+, Git | Adapters verified; runtime harness `UNVERIFIED` locally |
| Universal `.agents/` harness | Supported via `.agents/` | Instruction-only unless host enforces hooks | Node.js 18+, Git | Adapters verified; host runtime varies |
| WSL or Git Bash | Supported when Node.js and Git are available | Claude hook can run through Bash | Node.js 18+, Git, Bash | Documented POSIX path (`UNVERIFIED` on live Windows host) |
| Windows without Bash | Skills and agents installed via Node CLI | No automatic hook | Node.js 18+, Git | Documented fallback (`UNVERIFIED` on live Windows host) |

## 2. Security, Resource & Abuse Boundaries

- **Seatbelt, not a sandbox**: `safety-guard.sh` uses best-effort pattern matching to stop common accidents (`rm -rf /`, force push to `main`, staging `.env` or key files). It is not an OS sandbox or defense against malicious repositories. Always review commands before approving them.
- **Resource limits**: The CLI and gate scripts perform local filesystem reads/writes only (under 500 KB of adapter files), make zero network calls, and enforce a 10-second timeout on the `doctor` hook self-test.
- **Diagnostics without leaks**: `status`, `doctor`, and `scan-secrets.mjs` print only local file paths, counts, and pass/fail checks. They never print environment variables, tokens, or file contents of secret files.

## 3. Data Ownership, Privacy, Retention & Deletion

- **Data ownership**: You own 100% of your repository, `.do-something/` state files, and generated brand/code artifacts.
- **Privacy & telemetry**: `do-something` collects zero telemetry, analytics, or crash reports and makes zero external network requests.
- **Retention & deletion**: State stays only in local files inside your project folder:
  - Installed pack files: `.claude/`, `.codex/`, `.agents/`, and `.do-something-install.json`.
  - Project workflow state: `.do-something/`.
  - Optional conflict backups: `.do-something-backup-*`.
  - To completely uninstall `do-something` from a project, delete those directories and `.do-something-install.json`.

## 4. Compatibility, Upgrades & Destructive-Action Recovery

- **Safe installs & upgrades**: `bin/do-something.mjs init` tracks every file it installs in `.do-something-install.json`. Re-running `init` on a newer version cleanly updates owned files without overwriting your custom files.
- **Preview before writing**: Run `node bin/do-something.mjs init <dir> --dry-run` to inspect planned files and conflicts with zero filesystem writes.
- **Conflict protection & rollback**: If unowned files exist at target paths, `init` stops without changing anything. Passing `--force` copies every conflicting file into `.do-something-backup-<timestamp>/` before replacing it and records the backup path in `.do-something-install.json`. To roll back, copy the files back from `.do-something-backup-<timestamp>/`.
- **Support policy**: Any change that affects adapter layout, invocation metadata, shell hooks, state files, or receipt semantics must update this document and add or update a deterministic gate in `scripts/`.
