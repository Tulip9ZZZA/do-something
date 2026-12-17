# Verification Ledger: snapdate

## Receipt 1: Automated Tests
- Timestamp: 2026-12-17
- Command: `node --test examples/sample-run/test/snapdate.test.mjs`
- Exit code: 0
- Observed output:
```text
TAP version 13
# Subtest: dry-run previews renames without modifying files
ok 1 - dry-run previews renames without modifying files
  ---
  duration_ms: 3.740998
  ...
# Subtest: --apply renames photos and skips non-photos and already-dated files
ok 2 - --apply renames photos and skips non-photos and already-dated files
  ---
  duration_ms: 1.450997
  ...
1..2
# tests 2
# suites 0
# pass 2
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 157.801292
```

## Receipt 2: CLI Help Smoke Check
- Timestamp: 2026-12-17
- Command: `node examples/sample-run/bin/snapdate.mjs --help`
- Exit code: 0
- Observed output:
```text
Usage: snapdate <folder> [--apply]
  Preview photo renames (dry-run by default). Add --apply to rename files.
```
