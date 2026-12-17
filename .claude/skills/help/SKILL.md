---
name: help
description: "Give a nervous or stuck beginner one clear next step in a single sentence. Use when the user asks what to do next, feels overwhelmed, or asks which do-something skill fits their situation. Do NOT use for starting a full build session (use start) or modifying repository files."
disable-model-invocation: true
---

# Help

Your job is to calm a nervous beginner and tell them their exact next move in **one plain sentence**.

## Rules

1. Do not run builds, edit files, or start heavy work during `/help`.
2. Check `.do-something/plan.md` (if present) and the top-level files quietly so your answer matches reality.
3. Reply with:
   - **One encouraging sentence** naming the exact skill to run next (for example: "Run `/sharpen-idea` and tell me your rough idea in one sentence, and I will ask one easy question at a time.").
   - Only if the user asked for the full map, add a short 5-line list of stages: Idea (`/sharpen-idea`) -> Plan (`/scope`, `/plan`) -> Build (`/build-tdd`, `/verify`) -> Polish (`/polish-repo`, `/make-logo`, `/write-readme`) -> Ship (`/launch-check`).
4. Zero jargon without a plain explanation.
