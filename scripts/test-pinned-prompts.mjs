#!/usr/bin/env node
// Pinned-prompt regression tests (github/spec-kit pattern).
// Ensures critical behavioral clauses cannot be accidentally deleted from skills.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const PINS = [
  ["src/skills/start/SKILL.md", /disable-model-invocation:\s*true/, "start must be user-invoked only"],
  ["src/skills/start/SKILL.md", /No receipt in `\.do-something\/ledger\.md`, no "done"/, "start must pin receipt gate"],
  ["src/skills/start/SKILL.md", /Call the Skill tool with 'build-tdd'/, "start must name Skill tool explicitly"],
  ["src/skills/help/SKILL.md", /one plain sentence/i, "help must answer in one plain sentence"],
  ["src/skills/sharpen-idea/SKILL.md", /one question at a time/i, "sharpen-idea must ask one question at a time"],
  ["src/skills/sharpen-idea/SKILL.md", /recommended answer/i, "sharpen-idea must offer a recommended answer"],
  ["src/skills/review/SKILL.md", /UNVERIFIED/, "review must fail closed with UNVERIFIED"],
  ["src/skills/verify/SKILL.md", /No receipt in `\.do-something\/ledger\.md`, no "done"/, "verify must pin receipt gate"],
  ["src/skills/polish-repo/SKILL.md", /MIT/, "polish-repo must recommend MIT default"],
  ["src/skills/make-logo/SKILL.md", /1280x640/, "make-logo must include 1280x640 social preview"],
  ["src/skills/make-logo/SKILL.md", /32px, 128px/, "make-logo must verify 32px and 128px renders"],
  ["src/skills/write-readme/SKILL.md", /docs\/DEMO_TODO\.md/, "write-readme must create docs/DEMO_TODO.md"],
  ["src/skills/launch-check/SKILL.md", /\.do-something\/ledger\.md/, "launch-check must check ledger receipts"],
  ["src/skills/safety-guard/SKILL.md", /fail-closed decision, fail-open harness/i, "safety-guard must state fail-closed/fail-open rule"],
  ["src/skills/architecture/SKILL.md", /Every boundary has a reason/i, "architecture must require justified boundaries"],
  ["src/skills/delivery/SKILL.md", /Definition of Ready/i, "delivery must require readiness criteria"],
  ["src/skills/production-readiness/SKILL.md", /READY WITH EXPLICIT RISKS/i, "production-readiness must separate explicit risks from blockers"],
  ["src/skills/maintainership/SKILL.md", /Maintainer readiness/i, "maintainership must produce a readiness decision"],
];

const failures = [];
for (const [rel, regex, reason] of PINS) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    failures.push(`${rel}: file missing (${reason})`);
    continue;
  }
  const text = fs.readFileSync(full, "utf8");
  if (!regex.test(text)) {
    failures.push(`${rel}: missing pinned clause (${reason})`);
  }
}

if (failures.length > 0) {
  console.error(`pinned-prompts: FAIL (${failures.length}/${PINS.length} failed)`);
  for (const f of failures) console.error("  - " + f);
  process.exit(1);
}
console.log(`pinned-prompts: PASS (${PINS.length}/${PINS.length} critical prompt clauses verified)`);
