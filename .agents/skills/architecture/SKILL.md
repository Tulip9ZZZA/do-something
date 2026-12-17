---
name: architecture
description: "Design or review the system architecture of a project before significant implementation. Use when a project has multiple boundaries, integrations, persistent data, or long-term maintenance risk. Do NOT use for tiny changes, visual polish, or a one-file prototype."
disable-model-invocation: true
---

# Architecture

Make the important structure explicit before the codebase makes the decision by accident. This is not a diagram exercise. It is a decision and risk exercise.

## Operating rule

Prefer the smallest architecture that protects the important invariants. Do not add services, abstractions, queues, databases, or frameworks without a named problem they solve.

## Workflow

1. Read the Idea Brief, plan, existing code, tests, configuration, and recent receipts.
2. Write the system boundary in plain language: users, inputs, outputs, external systems, data owned by this project, and data it must never own.
3. Identify the highest-risk flows and write one invariant for each. An invariant is a statement that must remain true even when requests fail, data is duplicated, or a dependency is unavailable.
4. Map the code into a small set of responsibilities. For each responsibility, name its public interface, owner of state, failure behavior, and test seam.
5. Record alternatives considered and rejected in `.do-something/decisions.md`. Include the trigger that would justify revisiting the decision.
6. Create or update `docs/ARCHITECTURE.md` with a short context view, container or module map, critical flows, invariants, and known tradeoffs.
7. Convert unresolved risks into plan steps or tickets. Do not hide uncertainty inside vague implementation tasks.
8. Ask for review of the architecture before starting a large implementation slice.

## Required quality bar

- Every boundary has a reason.
- Every important state transition has an owner.
- Every external dependency has a failure and timeout story.
- Every critical flow has a test seam.
- Every major decision has a reversal signal.
- The document explains tradeoffs, not just boxes and arrows.

## Output

End with:

- `Architecture status: PROPOSED`, `ACCEPTED`, or `NEEDS REVISION`.
- Three biggest risks, ranked.
- The next smallest implementation slice.
- Any claim marked `UNVERIFIED` when it was not checked against code or a command.
