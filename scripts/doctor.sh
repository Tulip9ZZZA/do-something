#!/usr/bin/env bash
# Plain-language environment and install check for do-something.
set -u

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="${1:-$REPO_ROOT}"

fail=0
check_cmd() {
  if command -v "$1" >/dev/null 2>&1; then
    v=$("$1" --version 2>/dev/null | head -n 1 || echo "installed")
    printf 'OK    %-12s %s\n' "$1" "$v"
  else
    printf 'FAIL  %-12s missing (install %s and re-run)\n' "$1" "$1"
    [ "${2:-optional}" = "required" ] && fail=1
  fi
}

echo "Checking your do-something setup in: $TARGET_DIR"
check_cmd node required
check_cmd git required

if [ "$fail" -eq 0 ]; then
  node "$REPO_ROOT/bin/do-something.mjs" doctor "$TARGET_DIR" || fail=1
fi

exit $fail
