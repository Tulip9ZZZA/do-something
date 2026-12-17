---
name: make-logo
description: "Create hand-written SVG logos, favicon, and 1280x640 social preview image with visual PNG legibility checks. Use when a project needs a logo, avatar, or GitHub social preview card. Do NOT use for writing color and font documentation alone (use brand-kit) or writing README prose (use write-readme)."
disable-model-invocation: true
---

# Make Logo

Create a clean, original visual mark with zero generic AI gradient slop. Read [references/svg-taste-rules.md](references/svg-taste-rules.md) before drawing.

## Steps

1. **Ask at most 3 short questions** (skip any already answered by `.do-something/brief.md`):
   - What does the project do in 5 words?
   - What vibe fits best (calm workshop, sharp developer tool, playful utility)?
   - Any favorite or off-limits colors?
2. **Offer 3 distinct directions**: Describe 3 genuinely different geometric concepts (not 3 recolors of the same icon) and let the user pick one.
3. **Author hand-written SVGs** in `brand/`:
   - `brand/logo-mark.svg` (square simple mark, clean bold geometry)
   - `brand/logo-wordmark.svg` (horizontal mark + project name lockup)
   - `brand/favicon.svg` (ultra-simple 32px-safe avatar/favicon)
   - `brand/social-preview.svg` (1280x640 GitHub social preview card)
4. **Render and look at every SVG**: Render PNGs to `brand/renders/` at 32px, 128px, and full size on both light and dark backgrounds. Inspect the rendered PNGs visually. Fix thin strokes, cramped text, or low contrast until every size is crisp.
5. Record the verified render list in `.do-something/ledger.md`, then suggest running `/brand-kit`.
