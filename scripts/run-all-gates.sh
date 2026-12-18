#!/usr/bin/env bash
# Runs every deterministic quality gate fail-closed.
set -euo pipefail
unset BASH_ENV

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "=== 1. Safety Guard Self-Test ==="
bash --norc --noprofile "$REPO_ROOT/src/hooks/safety-guard.sh" --self-test

echo "=== 2. Skill Linter (Frontmatter + Classifier + Length + Banned Words) ==="
node "$REPO_ROOT/scripts/lint-skills.mjs"

echo "=== 3. Markdown Link Checker ==="
node "$REPO_ROOT/scripts/check-links.mjs"

echo "=== 4. Adapter Drift Check (.claude / .codex / .agents vs src/) ==="
node "$REPO_ROOT/scripts/compile-adapters.mjs" --check

echo "=== 5. Pinned-Prompt Regression Tests ==="
node "$REPO_ROOT/scripts/test-pinned-prompts.mjs"

echo "=== 6. Clean-Room Install + CLI Failure-Path Tests ==="
node "$REPO_ROOT/scripts/test-clean-room.mjs"

echo "=== 7. Dogfood Sample-Run Verification ==="
if [ -f "$REPO_ROOT/examples/sample-run/test/snapdate.test.mjs" ]; then
  node --test "$REPO_ROOT/examples/sample-run/test/snapdate.test.mjs"
else
  echo "FAIL: examples/sample-run/test/snapdate.test.mjs missing"
  exit 1
fi

echo "=== 8. Repo Doctor Check ==="
bash --norc --noprofile "$REPO_ROOT/scripts/doctor.sh" "$REPO_ROOT"

echo "=== 9. Security & Secret Scan ==="
node "$REPO_ROOT/scripts/scan-secrets.mjs" --self-test
node "$REPO_ROOT/scripts/scan-secrets.mjs"

echo ""
echo "ALL 9 QUALITY GATES PASSED."
