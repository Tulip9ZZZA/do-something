# do-something Maximum-Potential Checklist (Self-Audit: v0.2.0)

This is the quality bar for a project that real engineers can trust and beginners can successfully adopt. Every checked item below links to inspectable evidence in this repository. Items that cannot be verified offline are explicitly marked `UNVERIFIED`.

## 1. Product truth

- [x] The user problem is stated in one sentence. (Evidence: [`README.md`](../README.md), "One-sentence problem")
- [x] The target user and non-user are explicit. (Evidence: [`README.md`](../README.md), "Who this is for (and not for)")
- [x] The smallest useful outcome is defined. (Evidence: [`README.md`](../README.md), "How you know it worked" and [`docs/DESIGN.md`](DESIGN.md))
- [x] Non-goals and known limitations are written down. (Evidence: [`README.md`](../README.md), "Limits and known gaps" and [`docs/DESIGN.md`](DESIGN.md) Section 8)
- [x] Success is observable through behavior, not enthusiasm. (Evidence: [`README.md`](../README.md), exit-code and file-artifact criteria)
- [x] The README makes no claim that evidence cannot support. (Evidence: [`README.md`](../README.md) labels `npx`, Windows-without-Bash, and demo GIF as `UNVERIFIED` / pending)

## 2. Repository foundation

- [x] The repository has a clear name and one-line description. (Evidence: [`package.json`](../package.json) and [`README.md`](../README.md))
- [x] The license matches the intended reuse model. (Evidence: [`LICENSE`](../LICENSE), MIT License; matches `package.json` and `CREDITS.md`)
- [x] The default branch and contribution flow are clear. (Evidence: [`CONTRIBUTING.md`](../CONTRIBUTING.md), `main` branch + 5-step PR flow)
- [x] `.gitignore` excludes local secrets, generated output, and machine noise. (Evidence: [`.gitignore`](../.gitignore), covers `.env*`, `*.pem`, `*.key`, `.do-something-backup-*/`, `node_modules/`, `dist/`)
- [x] No credentials, private URLs, or personal configuration are tracked. (Evidence: `scripts/scan-secrets.mjs` PASS: 215 files scanned, 0 findings; receipt in [`docs/VERIFICATION.md`](VERIFICATION.md))
- [x] The first screen explains what to do in under one minute. (Evidence: [`README.md`](../README.md), Quickstart commands in first 30 lines)

## 3. Architecture

- [x] System boundary and external dependencies are documented. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 1)
- [x] Modules have clear responsibilities and public seams. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 2 and Section 6)
- [x] Important state has one owner. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 2 single-owner table)
- [x] Critical flows have invariants. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 3, 5 invariants)
- [x] Failure, timeout, retry, and cancellation behavior is defined. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 4 and [`bin/do-something.mjs`](../bin/do-something.mjs))
- [x] Major decisions include alternatives, tradeoffs, and revisit signals. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 5)
- [x] Architecture docs are updated with meaningful structural changes. (Evidence: [`docs/DESIGN.md`](DESIGN.md) updated for v0.2.0 19-skill track and CLI manifest/backup flow)

## 4. Delivery discipline

- [x] Work is split into vertical slices. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 7 and [`examples/sample-run/.do-something/plan.md`](../examples/sample-run/.do-something/plan.md))
- [x] Blocking dependencies are visible. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 1 & 7; [`src/skills/delivery/SKILL.md`](../src/skills/delivery/SKILL.md))
- [x] Every slice has a Definition of Ready. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 7 and `test-pinned-prompts.mjs` pin on `delivery/SKILL.md`)
- [x] Every slice has a Definition of Done. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 7 and `scripts/run-all-gates.sh`)
- [x] Tests are written at the highest useful public seam. (Evidence: [`scripts/test-clean-room.mjs`](../scripts/test-clean-room.mjs) tests the CLI binary end-to-end; [`examples/sample-run/test/snapdate.test.mjs`](../examples/sample-run/test/snapdate.test.mjs))
- [x] Each completed slice leaves a receipt. (Evidence: [`docs/VERIFICATION.md`](VERIFICATION.md) and [`examples/sample-run/.do-something/ledger.md`](../examples/sample-run/.do-something/ledger.md))
- [x] Scope changes are recorded instead of silently absorbed. (Evidence: [`docs/DESIGN.md`](DESIGN.md) Section 7 Scope Log and [`CHANGELOG.md`](../CHANGELOG.md))

## 5. Implementation quality

- [x] The main path is simple to read. (Evidence: [`bin/do-something.mjs`](../bin/do-something.mjs) and [`scripts/run-all-gates.sh`](../scripts/run-all-gates.sh))
- [x] Error messages explain action, cause, and safe next step. (Evidence: `failUser(action, cause, nextStep)` in [`bin/do-something.mjs`](../bin/do-something.mjs), verified by `scripts/test-clean-room.mjs`)
- [x] Input is validated at trust boundaries. (Evidence: `parseFlags`, `assertDirOrMissing`, `readManifest` in [`bin/do-something.mjs`](../bin/do-something.mjs))
- [x] Side effects are isolated and testable. (Evidence: `--dry-run` no-write guarantee and temp-dir isolation in [`scripts/test-clean-room.mjs`](../scripts/test-clean-room.mjs))
- [x] Repeated logic has a named reason before abstraction. (Evidence: zero-dependency small helper scripts in `scripts/`, no unnecessary framework wrappers)
- [x] Dead code, speculative options, and accidental complexity are removed. (Evidence: reviewed `bin/` and `scripts/`; zero unused CLI flags or dependencies)
- [x] Formatting, linting, type checks, and tests run consistently. (Evidence: `npm run verify` runs all 9 deterministic gates cleanly; no TypeScript build step needed for plain ESM Node.js)

## 6. Verification

- [x] A clean-room user can install the project. (Evidence: Gate 6 `clean-room-install: PASS` in [`docs/VERIFICATION.md`](VERIFICATION.md))
- [x] README commands have been run literally. (Evidence: [`docs/VERIFICATION.md`](VERIFICATION.md) Section 2 literal `init`, `doctor`, `status` receipt; `npx` variant marked `UNVERIFIED` until npm publish)
- [x] Happy paths and important failure paths are tested. (Evidence: [`scripts/test-clean-room.mjs`](../scripts/test-clean-room.mjs) verifies 8 happy + failure paths; `safety-guard.sh --self-test` verifies 6/6; `scan-secrets.mjs --self-test` verifies 5/5)
- [x] CI runs the same meaningful gates as local verification. (Evidence: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs `npm run verify`; live remote GitHub Actions execution is `UNVERIFIED` offline)
- [x] Generated adapters or artifacts have drift checks. (Evidence: Gate 4 `adapter-drift check: PASS` via `scripts/compile-adapters.mjs --check`)
- [x] Security and secret scans are part of the release path. (Evidence: Gate 9 `scripts/scan-secrets.mjs` in `scripts/run-all-gates.sh`, `package.json`, and `ci.yml`)
- [x] Unverified claims are labeled `UNVERIFIED`. (Evidence: [`README.md`](../README.md), [`docs/COMPATIBILITY.md`](COMPATIBILITY.md), [`docs/VERIFICATION.md`](VERIFICATION.md) Section 4)

## 7. Production behavior

- [x] Configuration fails early with useful messages. (Evidence: malformed `.do-something-install.json`, unknown flags, and missing adapter folders exit `1` with `Next step:` in [`bin/do-something.mjs`](../bin/do-something.mjs))
- [x] Logs and diagnostics are actionable without leaking secrets. (Evidence: [`docs/COMPATIBILITY.md`](COMPATIBILITY.md) Section 2 and `status`/`doctor` outputs in [`docs/VERIFICATION.md`](VERIFICATION.md))
- [x] Resource limits and abuse boundaries are known. (Evidence: [`docs/COMPATIBILITY.md`](COMPATIBILITY.md) Section 2, 10s hook timeout, seatbelt-not-sandbox scope)
- [x] Data ownership, privacy, retention, and deletion are documented. (Evidence: [`docs/COMPATIBILITY.md`](COMPATIBILITY.md) Section 3)
- [x] Migrations, backups, export, or recovery are addressed where relevant. (Evidence: `.do-something-install.json` ownership tracking + `.do-something-backup-*` rollback in [`bin/do-something.mjs`](../bin/do-something.mjs) and [`docs/COMPATIBILITY.md`](COMPATIBILITY.md) Section 4)
- [x] Compatibility and upgrade behavior are documented. (Evidence: [`docs/COMPATIBILITY.md`](COMPATIBILITY.md) Sections 1 & 4)
- [x] Destructive actions have confirmation, rollback, or recovery guidance. (Evidence: `init` stops on unowned conflicts; `--force` creates backup; `safety-guard.sh` blocks destructive shell commands)

## 8. Open-source experience

- [x] A contributor can set up from a fresh clone. (Evidence: [`CONTRIBUTING.md`](../CONTRIBUTING.md) zero-dependency fresh-clone instructions + `npm run verify`)
- [x] CONTRIBUTING explains the real checks and review flow. (Evidence: [`CONTRIBUTING.md`](../CONTRIBUTING.md))
- [x] Issue templates collect reproducible evidence. (Evidence: [`.github/ISSUE_TEMPLATE/bug_report.md`](../.github/ISSUE_TEMPLATE/bug_report.md) and [`idea_or_feature.md`](../.github/ISSUE_TEMPLATE/idea_or_feature.md))
- [x] Pull requests show behavior, tests, and risk. (Evidence: [`.github/pull_request_template.md`](../.github/pull_request_template.md))
- [x] CODE_OF_CONDUCT and SECURITY files contain real, usable guidance. (Evidence: [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md) and [`SECURITY.md`](../SECURITY.md))
- [x] Changelog entries explain user impact. (Evidence: [`CHANGELOG.md`](../CHANGELOG.md))
- [x] A maintainer can triage, review, release, and support without tribal knowledge. (Evidence: [`docs/RELEASING.md`](RELEASING.md))

## 9. Release quality

- [x] Versioning follows a documented rule. (Evidence: SemVer rules in [`CHANGELOG.md`](../CHANGELOG.md) and [`docs/RELEASING.md`](RELEASING.md) Section 1)
- [x] Release notes distinguish shipped behavior from future ideas. (Evidence: [`CHANGELOG.md`](../CHANGELOG.md) `Added (Shipped)` vs `Planned (Not Yet Shipped)`)
- [x] The final diff is reviewed for scope, secrets, and generated files. (Evidence: Gate 4 drift check + Gate 9 secret scan + [`docs/VERIFICATION.md`](VERIFICATION.md))
- [x] The release is reproducible from a clean checkout. (Evidence: clean-ZIP extraction + `npm run verify` pass; see [`docs/RELEASING.md`](RELEASING.md) Section 3)
- [x] A rollback or hotfix path exists. (Evidence: [`docs/RELEASING.md`](RELEASING.md) Section 4)
- [x] Known risks are published honestly. (Evidence: [`README.md`](../README.md), [`docs/COMPATIBILITY.md`](COMPATIBILITY.md), [`docs/VERIFICATION.md`](VERIFICATION.md) Section 4)
- [x] Post-release feedback has a place to go. (Evidence: [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/bug_report.md), [`SECURITY.md`](../SECURITY.md), [`docs/RELEASING.md`](RELEASING.md) Section 5)

## 10. Remaining `UNVERIFIED` items (honest gaps)

- [ ] `UNVERIFIED`: `npx do-something init` against the live npm registry (requires running `npm publish` first).
- [ ] `UNVERIFIED`: Live remote GitHub Actions execution on `ubuntu-latest` (verified locally with identical `npm run verify` command).
- [ ] `UNVERIFIED`: Windows-without-Bash fallback on a live Windows machine (documented in [`docs/COMPATIBILITY.md`](COMPATIBILITY.md)).
- [ ] `UNVERIFIED`: 20-30s terminal demo GIF (planned in [`docs/DEMO_TODO.md`](DEMO_TODO.md)).
