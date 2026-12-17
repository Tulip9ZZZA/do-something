# Credits and Attribution

`do-something` is written from scratch in original prose and code, standing on patterns learned from three open source agent skill packs and several community repositories. All three core stacks are MIT-licensed.

## Core Stacks

- **gstack** by Garry Tan ([github.com/garrytan/gstack](https://github.com/garrytan/gstack), MIT License)
  - What we learned: single front-door router with available-skills guardrails, evidence-carrying ship receipts ("no receipt, no done"), office-hours idea challenging, and the destructive-command guard pattern (fail-closed decision, fail-open harness).
- **pstack** by Lauren Tan (`@poteto`) ([github.com/cursor/plugins/tree/main/pstack](https://github.com/cursor/plugins/tree/main/pstack), MIT License)
  - What we learned: concrete anti-slop writing rules, verifying against the real artifact instead of proxies ("prove it works"), adversarial review where only verified findings survive, and a gentle help router that answers before spending tokens.
- **mattpocock/skills** by Matt Pocock ([github.com/mattpocock/skills](https://github.com/mattpocock/skills), MIT License)
  - What we learned: two-tier invocation model (user-invoked vs model-invoked), progressive disclosure (`SKILL.md` plus `references/`), explicit `Skill` tool naming for cross-skill calls, frontier-round interviews with recommended answers, vertical-slice TDD at public seams, systematic 6-phase bug diagnosis, and installer-parser frontmatter CI gates.

## Additional Pattern Sources

- **anthropics/skills** ([github.com/anthropics/skills](https://github.com/anthropics/skills)): description-as-classifier triggers and exclusions, plus "render it and look at it" visual checks.
- **wshobson/agents** ([github.com/wshobson/agents](https://github.com/wshobson/agents)): compile-once adapter generation across agent harnesses and drift checking.
- **OthmanAdi/planning-with-files** ([github.com/OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files)): file-backed project state with a single `## Next Step` cursor.
- **Leonxlnx/taste-skill** ([github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)): deliberate visual taste rules, contrast checks, and rejecting generic gradient slop.
- **github/spec-kit** ([github.com/github/spec-kit](https://github.com/github/spec-kit)): pinned-prompt regression tests to ensure critical clauses are never deleted by accident.
- **shadcn-labs/snapcn** ([github.com/shadcn-labs/snapcn](https://github.com/shadcn-labs/snapcn)): clean-room testing of the installed artifact, not just source files.
