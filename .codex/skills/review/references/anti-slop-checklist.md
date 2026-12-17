# Anti-Slop Checklist

## Code
- Delete dead code, unused variables, and unused parameters.
- Remove speculative wrappers or config flags nobody asked for.
- Check trust boundaries: validate user input and handle missing files gracefully with plain error messages.
- Verify no secrets, API keys, or `.env` files are staged or hardcoded.

## User-Facing Prose
- Short, plain sentences. Active voice.
- No AI filler words: delve, crucial, pivotal, showcase, tapestry, leverage, utilize, seamless, holistic, vibrant.
- No "not just X, but Y" phrasing or forced lists of three.
- No em-dashes or en-dashes. Use periods, commas, colons, or regular hyphens.
- Zero swearing. Explain every technical term the first time it appears.
