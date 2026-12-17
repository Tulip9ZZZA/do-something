#!/usr/bin/env bash
# do-something safety-guard hook
# Pattern: gstack careful (fail-closed decision, fail-open harness).
# Reads Claude/Codex PreToolUse JSON on stdin, inspects .tool_input.command,
# and emits a JSON permissionDecision on stdout. Always exits 0 so the harness
# does not crash, while returning "deny" or "ask" on risky or unreadable input.

set -u

emit_decision() {
  local decision="$1"
  local reason="$2"
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"%s","permissionDecisionReason":"%s"}}\n' "$decision" "$reason"
}

# Fail-open harness, fail-closed decision: if anything crashes unexpectedly, ask.
trap 'emit_decision "ask" "safety-guard hit an unexpected error and paused for your confirmation."; exit 0' ERR

if [ "${1:-}" = "--self-test" ]; then
  SELF="$(cd "$(dirname "$0")" && pwd)/$(basename "$0")"
  # Verify dangerous command is denied, secret commit is denied, safe command is allowed, bad JSON asks.
  out1=$(printf '{"tool_input":{"command":"rm -rf /"}}' | bash "$SELF")
  echo "$out1" | grep -q '"permissionDecision":"deny"' || { echo "FAIL: rm -rf / not denied"; exit 1; }
  out2=$(printf '{"tool_input":{"command":"git push --force origin main"}}' | bash "$SELF")
  echo "$out2" | grep -q '"permissionDecision":"deny"' || { echo "FAIL: force push main not denied"; exit 1; }
  out3=$(printf '{"tool_input":{"command":"git add .env"}}' | bash "$SELF")
  echo "$out3" | grep -q '"permissionDecision":"deny"' || { echo "FAIL: git add .env not denied"; exit 1; }
  out4=$(printf '{"tool_input":{"command":"git reset --hard HEAD~1"}}' | bash "$SELF")
  echo "$out4" | grep -q '"permissionDecision":"ask"' || { echo "FAIL: git reset --hard not ask"; exit 1; }
  out5=$(printf '{"tool_input":{"command":"npm test"}}' | bash "$SELF")
  [ -z "$out5" ] || { echo "FAIL: safe command was blocked: $out5"; exit 1; }
  out6=$(printf 'not-json-at-all' | bash "$SELF")
  echo "$out6" | grep -q '"permissionDecision":"ask"' || { echo "FAIL: invalid JSON did not fail closed to ask"; exit 1; }
  echo "safety-guard self-test: 6/6 passed"
  exit 0
fi

RAW_INPUT=$(cat || true)

# Parse command safely using node (preferred) or python3; fail closed to "ask" if unparseable.
CMD=""
if command -v node >/dev/null 2>&1; then
  CMD=$(printf '%s' "$RAW_INPUT" | node -e '
    let s="";
    process.stdin.on("data", c => s += c);
    process.stdin.on("end", () => {
      try {
        const d = JSON.parse(s);
        const cmd = d && d.tool_input && typeof d.tool_input.command === "string" ? d.tool_input.command : "";
        if (!cmd) process.exit(2);
        process.stdout.write(cmd);
      } catch {
        process.exit(3);
      }
    });
  ' 2>/dev/null) || {
    rc=$?
    if [ "$rc" -eq 2 ]; then
      exit 0
    fi
    emit_decision "ask" "Could not parse the command payload safely. Please confirm before running."
    exit 0
  }
elif command -v python3 >/dev/null 2>&1; then
  CMD=$(printf '%s' "$RAW_INPUT" | python3 -c '
import json, sys
try:
    d = json.load(sys.stdin)
    cmd = (d.get("tool_input") or {}).get("command", "")
    if not isinstance(cmd, str) or not cmd:
        sys.exit(2)
    sys.stdout.write(cmd)
except Exception:
    sys.exit(3)
' 2>/dev/null) || {
    rc=$?
    if [ "$rc" -eq 2 ]; then
      exit 0
    fi
    emit_decision "ask" "Could not parse the command payload safely. Please confirm before running."
    exit 0
  }
else
  emit_decision "ask" "Neither node nor python3 is available to parse the command safely. Please confirm."
  exit 0
fi

# HIGH TIER: Hard deny for catastrophic deletes, force-push to main/master, disk wipes, or staging secrets.
if printf '%s' "$CMD" | grep -qE '(^|[;&|[:space:]])rm[[:space:]]+-[a-zA-Z]*r[a-zA-Z]*f[a-zA-Z]*[[:space:]]+(/|~|\$HOME|\.\.)([[:space:]]|$|/)'; then
  emit_decision "deny" "Blocked destructive recursive delete targeting root, home, or parent folder."
  exit 0
fi

if printf '%s' "$CMD" | grep -qE 'git[[:space:]]+push[[:space:]]+.*(--force|-f)[[:space:]]+.*(main|master)([[:space:]]|$)'; then
  emit_decision "deny" "Blocked force push to main or master. Push to a feature branch or use --force-with-lease after checking."
  exit 0
fi

if printf '%s' "$CMD" | grep -qE '(^|[;&|[:space:]])(mkfs|wipefs|dd[[:space:]]+.*of=/dev/)'; then
  emit_decision "deny" "Blocked whole-disk write or format command."
  exit 0
fi

if printf '%s' "$CMD" | grep -qE 'git[[:space:]]+add[[:space:]]+.*(\.env([^.]|$)|id_rsa|id_ed25519|\.pem|\.key|credentials\.json|secrets\.json)'; then
  emit_decision "deny" "Blocked staging a likely secret file (.env, private key, or credentials). Add it to .gitignore instead."
  exit 0
fi

# MEDIUM TIER: Pause and ask human confirmation for history/worktree resets or broad deletes.
if printf '%s' "$CMD" | grep -qE 'git[[:space:]]+(reset[[:space:]]+--hard|clean[[:space:]]+-[a-zA-Z]*f|checkout[[:space:]]+\.|restore[[:space:]]+\.|branch[[:space:]]+-D)'; then
  emit_decision "ask" "This git command can discard uncommitted work or delete a branch. Please confirm."
  exit 0
fi

if printf '%s' "$CMD" | grep -qE '(ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})'; then
  emit_decision "ask" "This command appears to contain an API token or secret key. Please confirm before running."
  exit 0
fi

exit 0
