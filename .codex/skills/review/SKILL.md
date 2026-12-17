---
name: review
description: "Run an independent code review and anti-slop pass on recent changes. Use when a feature slice is finished, before verification, or when the user asks to check code quality and remove AI slop. Do NOT use for running clean-room install checks (use verify) or rewriting the entire README (use write-readme)."
---

# Review

Review the repository diff with fresh eyes and fail closed.

## Two-Axis Check

1. **Spec check**: Compare the diff against `.do-something/brief.md` and `.do-something/plan.md`. Flag missing requirements or unrequested scope creep.
2. **Code and anti-slop check**: Inspect modified code and user-facing prose using [references/anti-slop-checklist.md](references/anti-slop-checklist.md).

## Fail-Closed Rules

- Only report findings backed by a file line you read or a command you ran.
- If you could not check something, mark it `UNVERIFIED` explicitly. Never mark an unrun check as passed.
- Separate **Blocking** issues (breaks tests, loses data, leaks secrets, violates user promise) from **Optional polish** notes.
- Fix blocking issues before moving on. When clean, Call the Skill tool with 'verify'.
