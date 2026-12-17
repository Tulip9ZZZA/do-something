# Compatibility and Support Matrix

`do-something` is a portable agent pack with different levels of integration depending on the harness and operating system. This document separates what is generated, what is automatically enforced, and what remains instruction-only.

| Environment | Skills and agents | Safety hook | Verification baseline |
| --- | --- | --- | --- |
| Claude Code on POSIX shell | Supported through `.claude/` | Automatic Claude `Bash` pre-tool hook | Node.js 18+, Git, Bash |
| Codex | Supported through `.codex/` and `openai.yaml` invocation policy | Instruction-only, no automatic shell hook | Node.js 18+, Git |
| Universal `.agents/` harness | Supported through `.agents/` | Instruction-only unless the host provides enforcement | Node.js 18+, Git |
| Windows without Bash | Skills and agents may be copied manually | No automatic hook | Use Node CLI; run project-specific checks through the host |
| WSL or Git Bash | Supported when Node.js and Git are available | Claude hook can run through Bash | Node.js 18+, Git, Bash |

## What the matrix means

The pack does not provide a sandbox, permission boundary, or malware defense. The safety guard is a best-effort accident guard. It catches common destructive command shapes in the Claude Code hook, while other harnesses receive the same safety policy as instructions. Review commands before approving them, especially in untrusted repositories.

The generated adapter directories are compiled from `src/`. Contributors should edit source files, run `npm run build:adapters`, and run `npm run verify`. The repository currently tests the POSIX path in CI. Windows support is a documented fallback, not a claim of identical hook behavior.

## Support policy

A change that affects adapter layout, invocation metadata, shell behavior, state files, or receipt semantics must update this matrix and add or update a deterministic gate. If a capability cannot be tested, document it as instruction-only or manual rather than implying automatic support.
