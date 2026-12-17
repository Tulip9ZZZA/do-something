---
name: start
description: "Start or resume a do-something project from any stage. Use when the user wants to open source a new idea, continue an in-progress repo, or does not know which skill to run next. Do NOT use for quick single-sentence help questions (use help) or standalone debugging (use debug)."
disable-model-invocation: true
---

# Start

Welcome! You do not need to have everything figured out. We will take this one small step at a time.

## Step 1: Detect where the project is

Inspect the current directory quietly before speaking:

1. Check for `.do-something/plan.md`. If it exists, read `## Next Step` and resume right there.
2. Otherwise, check if working code or tests already exist:
   - **Idea only** (empty folder or rough notes): recommend `sharpen-idea`.
   - **Half-built** (code exists, no passing tests or no clear v1 scope): recommend `scope` or `plan`.
   - **Built but unshipped** (working code, missing README, logo, CI, or verification): recommend `verify`, then `polish-repo`, `make-logo`, `write-readme`, and `launch-check`.

## Step 2: Keep state on disk

Create `.do-something/` when the user confirms starting:

- `.do-something/brief.md`: the one-page Idea Brief.
- `.do-something/plan.md`: minimal scope, ordered steps, and one `## Next Step` line.
- `.do-something/decisions.md`: short record of key choices.
- `.do-something/ledger.md`: command receipts proving checks passed.

## Step 3: Route one step at a time

Tell the user where they are in one warm sentence, then propose **one** next step. Route only to installed skills.

- To sharpen an idea, tell the user to run `/sharpen-idea`.
- To trim scope, tell the user to run `/scope`.
- To build a step, Call the Skill tool with 'build-tdd'.
- To fix a bug, Call the Skill tool with 'debug'.
- To review changes, Call the Skill tool with 'review'.
- To verify from a clean directory, Call the Skill tool with 'verify'.
- To guard destructive commands, Call the Skill tool with 'safety-guard'.

Never skip verification. No receipt in `.do-something/ledger.md`, no "done".
