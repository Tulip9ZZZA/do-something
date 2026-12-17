---
name: verify
description: "Verify that the project installs, runs, and passes all tests and README commands from a clean directory. Use when checking a build before polishing, launching, or claiming any feature is done. Do NOT use for diagnosing a known failing bug (use debug) or writing code (use build-tdd)."
---

# Verify

Never say "it should work" or "it compiles". Prove it by running the real project from a clean directory.

## Steps

1. Create a fresh temporary directory outside the repo working tree (or use a clean copy).
2. Run the exact install steps from the project (or `README.md` if it exists).
3. Run the full test suite and record the exit code and summary output.
4. Run every copy-paste command shown in `README.md` literally. If any command fails, the README or code is wrong and verification fails.
5. Append a structured receipt to `.do-something/ledger.md`:
   - Date and time
   - Exact command run
   - Exit code
   - Key observed output lines
6. Update `.do-something/plan.md` with the next uncompleted milestone.

**Hard rule: No receipt in `.do-something/ledger.md`, no "done".**
