---
name: scope
description: "Trim an Idea Brief into the smallest genuinely useful v1 scope. Use when an idea feels too big, has too many features, or needs clear v1 boundaries before planning. Do NOT use for initial brainstorming (use sharpen-idea) or writing step-by-step code tasks (use plan)."
disable-model-invocation: true
---

# Scope

Enforce one rule: **build the smallest thing that is genuinely useful.**

## Steps

1. Read `.do-something/brief.md`. If it is missing, tell the user to run `/sharpen-idea` first.
2. List every feature implied by the brief and sort each into:
   - **Must have for v1**: without this, the core promise fails.
   - **Later (v2+)**: nice to have, but safe to cut today.
3. Keep v1 to 1 to 3 core behaviors and 1 simple interface (for example, one CLI command or one skill).
4. Show the user the cut list in plain language and ask for a quick "yes" or tweaks.
5. Save the agreed v1 boundary into `.do-something/brief.md` (updating "What Done Means" and "Out of Scope") and log major cuts in `.do-something/decisions.md`.
6. Update `.do-something/plan.md` with `## Next Step: Run /plan to turn this v1 scope into ordered build steps.`
