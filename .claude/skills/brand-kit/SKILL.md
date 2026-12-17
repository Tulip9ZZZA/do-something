---
name: brand-kit
description: "Create a small, practical brand kit in brand/BRAND.md with contrast-checked colors, free fonts, and usage rules. Use when a project needs consistent colors, contrast checks, and typography after make-logo. Do NOT use for drawing SVG logos (use make-logo) or repo CI setup (use polish-repo)."
disable-model-invocation: true
---

# Brand Kit

Write a short, practical `brand/BRAND.md` that any beginner can follow without a design degree.

## Steps

1. Read `brand/logo-mark.svg` (if present) and `.do-something/brief.md` so the kit matches the logo.
2. Define a focused palette of 4 to 5 colors (Primary, Accent, Light surface, Dark surface, Muted border/text):
   - Compute and print real **WCAG contrast ratios** (text on light >= 4.5:1, text on dark >= 4.5:1, accent >= 3:1). Fix any color that fails.
   - Justify why each color fits the project vibe in one plain sentence.
3. Pick **1 or 2 free, safe fonts** (with system fallback stacks) and state where each is used (headings, body, code).
4. Document clear logo usage rules: minimum size (32px), clear space, light vs dark background pairing, and 3 "please do not" rules (no stretching, no neon drop shadows, no low-contrast backgrounds).
5. Save `brand/BRAND.md` and record the contrast check receipt in `.do-something/ledger.md`.
