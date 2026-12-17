---
name: delivery
description: "Turn an accepted design or plan into dependency-aware implementation slices with explicit readiness and completion evidence. Use when work spans multiple files, contributors, or ordered milestones. Do NOT use for a one-line fix, free-form brainstorming, or release publishing."
disable-model-invocation: true
---

# Delivery

Move from intention to finished work without losing the thread. Every slice must be small enough to verify and meaningful enough to reduce project risk.

## Workflow

1. Read the brief, architecture, decisions, existing plan, open issues, and current git state.
2. Define the outcome in user language, then list the smallest observable behaviors that prove it.
3. Split the work into tracer-bullet slices. Each slice must cross the real public seam and leave the project in a usable state.
4. Draw blocking edges between slices. A slice is not ready if its prerequisites are unclear.
5. Give every slice a Definition of Ready: context read, dependency known, public seam named, test approach chosen, and risk identified.
6. Give every slice a Definition of Done: implementation complete, tests pass, docs updated, review complete, receipts recorded, and no unrelated diff.
7. Put the ordered graph in `.do-something/plan.md`. Keep one `## Next Step` cursor, but preserve the full dependency map below it.
8. Work one ready slice at a time unless parallel work is explicitly safe. Re-plan when evidence changes the design.
9. Close each slice with a short receipt containing files changed, command run, result, and remaining risk.

## Anti-patterns to block

- giant tickets that hide several independent outcomes
- parallel edits to the same seam without a merge plan
- implementation before the public behavior is testable
- “done” based on code written rather than behavior observed
- silently changing scope because a dependency was inconvenient

## Output

End with:

- the next ready slice
- its blockers, if any
- its Definition of Ready
- its Definition of Done
- the exact verification command
