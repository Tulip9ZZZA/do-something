# do-something Maximum-Potential Checklist

This is the quality bar for a project that real engineers can trust and beginners can successfully adopt. It is a living checklist, not a claim that every project needs every item.

## 1. Product truth

- [ ] The user problem is stated in one sentence.
- [ ] The target user and non-user are explicit.
- [ ] The smallest useful outcome is defined.
- [ ] Non-goals and known limitations are written down.
- [ ] Success is observable through behavior, not enthusiasm.
- [ ] The README makes no claim that evidence cannot support.

## 2. Repository foundation

- [ ] The repository has a clear name and one-line description.
- [ ] The license matches the intended reuse model.
- [ ] The default branch and contribution flow are clear.
- [ ] `.gitignore` excludes local secrets, generated output, and machine noise.
- [ ] No credentials, private URLs, or personal configuration are tracked.
- [ ] The first screen explains what to do in under one minute.

## 3. Architecture

- [ ] System boundary and external dependencies are documented.
- [ ] Modules have clear responsibilities and public seams.
- [ ] Important state has one owner.
- [ ] Critical flows have invariants.
- [ ] Failure, timeout, retry, and cancellation behavior is defined.
- [ ] Major decisions include alternatives, tradeoffs, and revisit signals.
- [ ] Architecture docs are updated with meaningful structural changes.

## 4. Delivery discipline

- [ ] Work is split into vertical slices.
- [ ] Blocking dependencies are visible.
- [ ] Every slice has a Definition of Ready.
- [ ] Every slice has a Definition of Done.
- [ ] Tests are written at the highest useful public seam.
- [ ] Each completed slice leaves a receipt.
- [ ] Scope changes are recorded instead of silently absorbed.

## 5. Implementation quality

- [ ] The main path is simple to read.
- [ ] Error messages explain action, cause, and safe next step.
- [ ] Input is validated at trust boundaries.
- [ ] Side effects are isolated and testable.
- [ ] Repeated logic has a named reason before abstraction.
- [ ] Dead code, speculative options, and accidental complexity are removed.
- [ ] Formatting, linting, type checks, and tests run consistently.

## 6. Verification

- [ ] A clean-room user can install the project.
- [ ] README commands have been run literally.
- [ ] Happy paths and important failure paths are tested.
- [ ] CI runs the same meaningful gates as local verification.
- [ ] Generated adapters or artifacts have drift checks.
- [ ] Security and secret scans are part of the release path.
- [ ] Unverified claims are labeled `UNVERIFIED`.

## 7. Production behavior

- [ ] Configuration fails early with useful messages.
- [ ] Logs and diagnostics are actionable without leaking secrets.
- [ ] Resource limits and abuse boundaries are known.
- [ ] Data ownership, privacy, retention, and deletion are documented.
- [ ] Migrations, backups, export, or recovery are addressed where relevant.
- [ ] Compatibility and upgrade behavior are documented.
- [ ] Destructive actions have confirmation, rollback, or recovery guidance.

## 8. Open-source experience

- [ ] A contributor can set up from a fresh clone.
- [ ] CONTRIBUTING explains the real checks and review flow.
- [ ] Issue templates collect reproducible evidence.
- [ ] Pull requests show behavior, tests, and risk.
- [ ] CODE_OF_CONDUCT and SECURITY files contain real, usable guidance.
- [ ] Changelog entries explain user impact.
- [ ] A maintainer can triage, review, release, and support without tribal knowledge.

## 9. Release quality

- [ ] Versioning follows a documented rule.
- [ ] Release notes distinguish shipped behavior from future ideas.
- [ ] The final diff is reviewed for scope, secrets, and generated files.
- [ ] The release is reproducible from a clean checkout.
- [ ] A rollback or hotfix path exists.
- [ ] Known risks are published honestly.
- [ ] Post-release feedback has a place to go.

## 10. Evidence standard

For every checked item, prefer one of:

- a passing command receipt
- a test result
- a linked source file
- a reviewed decision record
- a reproducible manual check

If none exists, mark the item `UNVERIFIED`. The goal is not a green-looking checklist. The goal is a project whose quality can be inspected by someone who did not build it.

## Recommended order

Do not attempt everything at once:

1. Product truth and repository foundation.
2. Architecture and delivery slices.
3. Implementation and verification.
4. Production behavior.
5. Open-source and release operations.
6. Revisit the checklist after real users expose new risks.
