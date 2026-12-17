---
name: build-tdd
description: "Implement planned features in small, test-driven vertical slices. Use when building a slice from .do-something/plan.md, adding a feature test-first, or writing code with red-green verification. Do NOT use for diagnosing stubborn bugs (use debug) or editing repo metadata (use polish-repo)."
---

# Build TDD

Build one small verified slice at a time. Investigate before changing code.

## Steps

1. **Investigate first**: Read `.do-something/plan.md` and every file you plan to touch before writing code.
2. **Pick the public seam**: Choose the highest public interface (CLI command, exported function, or HTTP handler) to test. See [references/tdd-seams.md](references/tdd-seams.md) when unsure.
3. **Red**: Write one failing test describing the real behavior users care about. Run it and confirm it fails for the right reason.
4. **Green**: Write the smallest clean code that makes the test pass. Do not add extra options or "for later" abstractions.
5. **Verify and record**: Run the full test suite. Append the exact command and observed pass summary to `.do-something/ledger.md`.
6. **Advance cursor**: Mark the slice done in `.do-something/plan.md` and update `## Next Step`.

If a failure resists a quick fix, Call the Skill tool with 'debug'.
When all build slices pass, Call the Skill tool with 'review'.
