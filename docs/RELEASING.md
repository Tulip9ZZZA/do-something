# Maintainer & Release Runbook

This guide lets any maintainer triage issues, review PRs, ship a reproducible release, and roll back safely without tribal knowledge.

## 1. Versioning Rule (Semantic Versioning)

`do-something` follows `MAJOR.MINOR.PATCH`:
- **MAJOR (`X.0.0`)**: Breaking changes to `.do-something/` state file schemas, CLI flags, or adapter folder layouts that break existing user setups.
- **MINOR (`0.X.0`)**: New skills, new optional CLI commands/flags, or new quality gates that remain backward-compatible.
- **PATCH (`0.0.X`)**: Bug fixes, wording improvements, test additions, or security/safety-guard pattern fixes.

## 2. Issue Triage & PR Review

- **Triage**: Label new issues (`bug`, `enhancement`, `docs`, `good first issue`). Ask for reproduction steps and `node bin/do-something.mjs status` if missing. Treat security reports privately per `SECURITY.md`.
- **PR Review Checklist**:
  1. Edits are in `src/`, `bin/`, `scripts/`, or `docs/` (never hand-edited in `.claude/`, `.codex/`, `.agents/`).
  2. PR includes real `npm run verify` output (all 9 gates passing) and a risk/rollback note.
  3. Language is warm, plain, beginner-friendly, with zero swearing and zero em-dashes or en-dashes.
  4. Any architectural, hook, or compatibility change updates `docs/DESIGN.md` and `docs/COMPATIBILITY.md`.

## 3. Clean-Checkout Release Steps

Run every release from a clean checkout of `main`:

1. Ensure working tree is clean (`git status`) and up to date with `main`.
2. Bump `"version"` in `package.json` and move shipped items into a dated `## [X.Y.Z] - YYYY-MM-DD` section in `CHANGELOG.md` (keeping planned ideas clearly separated from shipped behavior).
3. Rebuild adapters and run all 9 quality gates:
   ```bash
   npm run build:adapters
   npm run verify
   ```
4. Review the full diff (`git diff`) for scope creep, accidental secrets, or unexpected generated files.
5. Update `docs/VERIFICATION.md` with the fresh gate output if behavior changed, commit, and tag:
   ```bash
   git tag -a vX.Y.Z -m "Release vX.Y.Z"
   git push origin main --tags
   ```
6. Publish GitHub Release notes directly from the `CHANGELOG.md` entry, including known risks and unverified items honestly.
7. *(Optional, once npm publishing is enabled)* Run `npm pack --dry-run` to inspect included files, then `npm publish`.

## 4. Rollback & Hotfix Path

- **Bad commit on `main`**: Revert cleanly with `git revert <commit-sha>`, re-run `npm run verify`, and push. Never force-push `main`.
- **Bad release (`vX.Y.Z`)**: Cut a patch release (`vX.Y.(Z+1)`) from a revert or targeted fix commit, update `CHANGELOG.md`, run `npm run verify`, and tag the hotfix. If published to npm, mark the broken version with `npm deprecate do-something@X.Y.Z "Use X.Y.(Z+1) instead"`.
- **User-side install rollback**: Users who ran `init --force` can restore their original files from `.do-something-backup-<timestamp>/`.

## 5. Post-Release Feedback

Direct users to open GitHub Issues using the templates in `.github/ISSUE_TEMPLATE/` (`bug_report.md` for defects, `idea_or_feature.md` for suggestions) and GitHub Security Advisories for private vulnerability reports (`SECURITY.md`).
