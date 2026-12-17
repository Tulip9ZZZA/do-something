# Decisions: snapdate

1. **Dry-run by default**: Prevents nervous beginners from accidentally renaming the wrong folder on their first try.
2. **MIT License**: Simple, widely trusted default for small open source CLIs.
3. **Zero dependencies**: Uses built-in Node.js `fs` and `node:test` so anyone can run it without `npm install`.
