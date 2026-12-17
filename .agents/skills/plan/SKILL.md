---
name: plan
description: "Turn a scoped Idea Brief into an ordered, testable build plan in .do-something/plan.md. Use when v1 scope is agreed and the user needs clear vertical build steps and simple tech choices. Do NOT use for brainstorming ideas (use sharpen-idea) or writing production code directly (use build-tdd)."
disable-model-invocation: true
---

# Plan

Turn `.do-something/brief.md` into a short, ordered build plan that works in small verified steps.

## Steps

1. Read `.do-something/brief.md` and inspect any existing files in the repository.
2. Pick boring, proven tools with the fewest moving parts. Explain each tech choice in one plain sentence and record it in `.do-something/decisions.md`.
3. Define 2 to 5 **vertical slices** (each slice is a tiny end-to-end behavior with a clear test at its public seam, not a giant layer rewrite).
4. Name the exact test command that will verify each slice.
5. Write `.do-something/plan.md` using [references/plan-template.md](references/plan-template.md), placing a single `## Next Step` line near the top.
6. Confirm the plan with the user, then tell them you are ready to start Slice 1 by calling `build-tdd`.
