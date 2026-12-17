---
name: polish-repo
description: "Turn a working project folder into a clean, professional open source repository with standard files, CI, and a health score. Use when the user worries their folder structure looks messy or wants LICENSE, CONTRIBUTING, CI, and GitHub templates. Do NOT use for writing the project logo (use make-logo) or drafting the main README narrative (use write-readme)."
disable-model-invocation: true
---

# Polish Repo

Remove the fear of "does my repo look professional enough?". Inspect first, explain every folder in plain English, and ask approval before moving or overwriting any existing file.

## Steps

1. **Detect project type**: Identify whether this is a skill pack, CLI tool, library, web app, or other project. Show the current folder tree and explain in one short sentence why each folder exists (or suggest a cleaner layout without moving files until approved).
2. **Choose a license**: If `LICENSE` is missing, recommend **MIT** and explain it in two plain sentences: "MIT lets anyone use, copy, and share your project for free as long as they keep your credit notice. It also protects you by stating the software is provided as-is with no warranty." Ask if they want MIT or another license.
3. **Add missing standard files** (using [references/repo-templates.md](references/repo-templates.md)):
   - `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`
   - `.gitignore` tailored to the detected stack
   - `.github/ISSUE_TEMPLATE/` (bug + idea), `.github/pull_request_template.md`, and a working `.github/workflows/ci.yml`
   - `AGENTS.md` so other coding agents know how to work safely in the repo
4. **Suggest GitHub metadata**: Propose a 1-line repo description (under 100 chars), 5 to 8 lowercase GitHub topics, and note where the social preview image (`brand/social-preview.svg`) goes.
5. **Print Repo Health Score**: Score each item PASS or FAIL (`X/10`) with a one-line fix for every FAIL. Append the score receipt to `.do-something/ledger.md`.
