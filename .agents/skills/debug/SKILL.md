---
name: debug
description: "Diagnose and fix a bug systematically with a repeatable reproduction and regression test. Use when something is broken, failing, throwing errors, or behaving unexpectedly. Do NOT use for building new planned features (use build-tdd) or general code review (use review)."
---

# Debug

Never guess at a fix before reproducing the bug. Follow these 6 steps in order:

1. **Tight red loop**: Build one fast, repeatable command that reproduces the exact symptom and fails (goes red). Run it and record the output. Redact any secrets first.
2. **Minimize**: Shrink the failing input or steps until every remaining piece is required to trigger the failure.
3. **Hypothesize**: Write 3 to 5 ranked, falsifiable hypotheses ("If X is the cause, changing Y will change the output to Z").
4. **Probe**: Test one hypothesis at a time with targeted inspection or tagged temporary logs (`[DEBUG-id]`).
5. **Fix and lock down**: Turn the minimal repro into a failing regression test at the public seam, apply the root-cause fix, and watch both the regression test and the original full repro go green.
6. **Clean up**: Remove all `[DEBUG-...]` logs and temporary files. Append the passing command receipt to `.do-something/ledger.md`.
