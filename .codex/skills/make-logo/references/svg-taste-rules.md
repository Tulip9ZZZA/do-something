# SVG Taste Rules

1. **No generic AI gradient slop**: Do not default to purple-to-cyan neon gradients or glowing orbs. Pick flat, deliberate colors with a clear reason.
2. **Silhouette test**: The mark must read clearly at 32x32 pixels. Avoid hairline strokes under 3px on a 64x64 viewBox.
3. **Deliberate geometry**: Use an explicit integer grid (`viewBox="0 0 64 64"` or `0 0 1280 640`), balanced optical margins, and at most 2 to 3 shapes in the core mark.
4. **Light and dark contrast**: Test the mark on both light (`#F7F5F0` or `#FFFFFF`) and dark (`#111318`) backgrounds. Ensure at least 4.5:1 contrast for text and 3:1 for icons.
5. **Safe typography**: In SVGs, specify clean system/web-safe font stacks (`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` or `JetBrains Mono, ui-monospace, monospace`) so text renders cleanly everywhere.
