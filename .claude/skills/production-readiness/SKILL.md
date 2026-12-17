---
name: production-readiness
description: "Evaluate whether a project is safe and supportable for real users, not merely functional on a happy path. Use when preparing a project for public users, deployment, or a first stable release. Do NOT use for early ideation, cosmetic README edits, or replacing a focused bug diagnosis."
disable-model-invocation: true
---

# Production Readiness

A project is ready when its important failure modes are understood, tested, documented, and recoverable. Passing tests alone is not a production claim.

## Review lanes

1. **Correctness:** happy path, invalid input, duplicate work, retries, partial failure, and restart behavior.
2. **Security:** trust boundaries, input handling, least privilege, secret handling, dependency exposure, and abuse limits.
3. **Reliability:** timeouts, cancellation, idempotency, backpressure, resource limits, and safe degradation.
4. **Operability:** structured logs, actionable errors, health signals, configuration validation, and a troubleshooting path.
5. **Data:** ownership, validation, migration, backup or export, privacy, retention, and destructive-operation recovery.
6. **Compatibility:** supported runtimes, platform differences, upgrade path, deprecation behavior, and rollback.
7. **User trust:** honest README claims, known limitations, support channel, security reporting path, and reproducible examples.

## Workflow

1. Read the architecture, threat assumptions, README, CI, configuration, tests, and release history.
2. Build a risk table with severity, likelihood, evidence, mitigation, and residual risk.
3. Test the three highest-risk failure modes. If a check cannot run, mark it `UNVERIFIED` and explain why.
4. Add missing safeguards at the narrowest boundary. Prefer validation and explicit failure over magic recovery.
5. Update `SECURITY.md`, operational docs, README limitations, or tests when the evidence changes.
6. Run the full verification suite from a clean environment and record receipts.

## Decision rule

Return `READY`, `READY WITH EXPLICIT RISKS`, or `BLOCKED`. Never use “production-ready” as a synonym for “the tests passed.”

## Output

Include:

- decision and scope of the review
- blocking findings
- explicit accepted risks
- evidence for each passing lane
- exact follow-up work and owner
- rollback or recovery action for every destructive or irreversible operation
