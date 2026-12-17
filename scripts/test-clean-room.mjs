#!/usr/bin/env node
// Clean-room install test (snapcn pattern: test the installed artifact, not just source).
// Creates an empty temp directory, runs `do-something init`, runs `do-something doctor`,
// and verifies all source skills are discoverable across .claude/, .codex/, and .agents/.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CLI = path.join(ROOT, "bin", "do-something.mjs");

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "do-something-clean-room-"));
try {
  execFileSync(process.execPath, [CLI, "init", tmpDir], { stdio: "pipe" });
  execFileSync(process.execPath, [CLI, "doctor", tmpDir], { stdio: "pipe" });

  const expected = fs.readdirSync(path.join(ROOT, "src", "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const adapter of [".claude", ".codex", ".agents"]) {
    for (const skill of expected) {
      const p = path.join(tmpDir, adapter, "skills", skill, "SKILL.md");
      if (!fs.existsSync(p)) {
        throw new Error(`Clean-room missing ${adapter}/skills/${skill}/SKILL.md`);
      }
    }
  }
  console.log(`clean-room-install: PASS (${expected.length} skills installed & verified by doctor in ${tmpDir})`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
