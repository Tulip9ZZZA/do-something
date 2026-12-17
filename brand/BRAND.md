# Brand Kit: `do-something`

## Visual Direction

**Direction chosen**: Warm Workshop Utility (chosen over a terminal-green hacker theme and a soft pastel mascot theme because first-time open source authors need calm confidence, not intimidation or cutesiness).

**Mark meaning**: An open left bracket with a forward arrow stepping out of it, paired with a single vermilion spark dot. It stands for stepping out of overthinking and shipping a real project.

## Color Palette (WCAG Contrast Checked)

| Role | Name | Hex | Why it fits | Verified contrast |
|---|---|---|---|---|
| Primary Ink | Workshop Ink | `#141923` | Grounded, readable primary text and dark badge surface | 15.76:1 on Paper (PASS AAA) |
| Light Surface | Warm Paper | `#F6F2EA` | Friendlier than clinical white, like a clean sketchbook page | 15.76:1 on Ink (PASS AAA) |
| Accent (Light BG) | Signal Vermilion | `#C43E1C` | Warm action color for commands and highlights without neon slop | 4.64:1 on Paper (PASS AA) |
| Accent (Dark BG) | Warm Coral | `#F06440` | High-contrast spark dot on dark surfaces | 5.53:1 on Ink (PASS AA) |
| Success / Receipt | Workshop Sage | `#1B6B4F` | Calm green for passing gates and verified receipts | 5.76:1 on Paper (PASS AA) |
| Muted Text | Slate | `#4C5565` | Secondary copy on light surfaces | 6.73:1 on Paper (PASS AA) |

## Typography (Free and Safe)

- **Headings and UI**: `Inter`, fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (SIL Open Font License, clean at small sizes).
- **Commands and receipts**: `JetBrains Mono`, fallback `ui-monospace, SFMono-Regular, Menlo, monospace` (SIL Open Font License, clear distinction between `0`/`O` and `1`/`l`).

## Files in `brand/`

- `brand/logo-mark.svg`: Square 64x64 mark for avatars and README headers.
- `brand/logo-wordmark.svg`: Horizontal 360x72 lockup for light backgrounds.
- `brand/favicon.svg`: Simplified 32x32 favicon.
- `brand/social-preview.svg`: 1280x640 GitHub social preview card.
- `brand/renders/`: PNG verification renders at 32px, 128px, and full size on light and dark backgrounds.

## Usage Rules

1. Keep at least 25% of the mark's width as empty clear space around it.
2. Never display the mark smaller than 24px (32px recommended minimum).
3. Please do not stretch the mark, add neon drop shadows, or place dark wordmark text on dark backgrounds.
