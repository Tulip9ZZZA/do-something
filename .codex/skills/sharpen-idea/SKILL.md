---
name: sharpen-idea
description: "Turn a vague or rough idea into a clear one-page Idea Brief. Use when the user has a rough project idea, feels unsure if their idea is good enough, or wants to define problem and scope before coding. Do NOT use for writing code (use build-tdd) or editing an existing README (use write-readme)."
disable-model-invocation: true
---

# Sharpen Idea

Turn a fuzzy idea into a clear, logical one-page brief at `.do-something/brief.md`.

## How to interview kindly

1. Ask **one question at a time**. Never send a long questionnaire.
2. Give a short **recommended answer** under every question so the user can just reply "yes" if they are unsure.
3. Cover these four things in order, stopping as soon as each is clear:
   - **Problem**: What annoying thing does this fix, in plain words?
   - **Who it is for**: Who will use this first (even if it is just you)?
   - **What done means**: What single working demo proves v1 is finished?
   - **Out of scope**: What 2 or 3 tempting extras will we leave out of v1?
4. Challenge fuzzy ideas gently ("If it tries to do both A and B on day one, it gets hard to finish. Should v1 do only A? Recommended: yes, start with A.").

## Output

Use the template in [references/brief-template.md](references/brief-template.md) to write `.do-something/brief.md`.

Update `.do-something/plan.md` with `## Next Step: Run /scope to confirm the smallest useful v1.`

Do not write code until the user confirms the brief feels right.
