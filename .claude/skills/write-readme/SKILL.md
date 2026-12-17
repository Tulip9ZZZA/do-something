---
name: write-readme
description: "Write a clear, trustworthy 7-part README grounded in real repository facts plus docs/DEMO_TODO.md. Use when creating or rewriting a project's README.md so strangers understand and trust it quickly. Do NOT use for writing code (use build-tdd) or repo license/CI setup (use polish-repo)."
disable-model-invocation: true
---

# Write README

Kill the fear of "will my README look good?". Write from verified facts in the repository, never invented features or fake numbers.

## Steps

1. **Read the real repo**: Inspect `package.json` (or equivalent), entrypoints, tests, `.do-something/brief.md`, and `brand/`.
2. **Interview briefly** (at most 2 questions if anything is unclear): What is the one-line outcome a user gets, and what honest limit should we mention?
3. **Draft the 7-part README** using [references/readme-anatomy.md](references/readme-anatomy.md):
   1. H1 promise stated as the user's outcome, not internal architecture.
   2. Hero visual slot (clearly marked placeholder + link to `brand/social-preview.svg`) and create `docs/DEMO_TODO.md` describing the exact short demo video to record later.
   3. One-command quickstart visible in the first screen.
   4. Badge row (license, CI, version) followed by a 3-bullet "why".
   5. Copy-paste examples in fenced code blocks.
   6. Honest "Limits and known gaps" section.
   7. Contribution ladder (good first ways to help, link to `CONTRIBUTING.md`).
4. **Verify every command**: Call the Skill tool with 'verify' to run every command in `README.md`. If a command fails, fix the README or code before finishing.
