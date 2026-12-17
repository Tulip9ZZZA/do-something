# Security Policy

## Scope

`do-something` ships markdown skills, a zero-dependency Node.js installer (`bin/do-something.mjs`), and a shell safety guard (`src/hooks/safety-guard.sh`).

Note: `safety-guard.sh` is a helpful guardrail against accidental destructive commands and secret leaks. It is best-effort string matching, not a full OS security sandbox.

## Reporting a Vulnerability

If you find a bug that could cause data loss, command injection, or secret exposure:

1. Do **not** open a public issue with exploit steps.
2. Use GitHub's private Security Advisory ("Report a vulnerability") on this repository.
3. Include the exact command or file that reproduces the issue.

We will acknowledge reports within 72 hours and publish a fix with credit once verified.
