#!/usr/bin/env node
// Clean-room install and CLI failure-path test (snapcn pattern: test the installed artifact, not just source).
// Verifies happy paths (init, status, doctor, --dry-run, --force with backup) and failure paths
// (unowned conflict stop, malformed manifest, unknown flag, unknown command, empty-dir doctor).

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CLI = path.join(ROOT, "bin", "do-something.mjs");

function runCli(args) {
  return spawnSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    env: { ...process.env, BASH_ENV: "" }
  });
}

const rootTmp = fs.mkdtempSync(path.join(os.tmpdir(), "do-something-clean-room-"));
try {
  // 1. --dry-run on non-existent directory must create zero files or folders
  const dryTarget = path.join(rootTmp, "dry-run-dir");
  const dryRes = runCli(["init", dryTarget, "--dry-run"]);
  assert.equal(dryRes.status, 0, `dry-run failed: ${dryRes.stderr}`);
  assert.equal(fs.existsSync(dryTarget), false, "dry-run must not create target directory");

  // 2. Clean-room happy path: init -> status -> doctor
  const cleanDir = path.join(rootTmp, "clean");
  const initRes = runCli(["init", cleanDir]);
  assert.equal(initRes.status, 0, `init failed: ${initRes.stderr}`);

  const docRes = runCli(["doctor", cleanDir]);
  assert.equal(docRes.status, 0, `doctor failed: ${docRes.stderr}\n${docRes.stdout}`);

  const statusRes = runCli(["status", cleanDir]);
  assert.equal(statusRes.status, 0, `status failed: ${statusRes.stderr}`);
  assert.match(statusRes.stdout, /Installed: v\d+\.\d+\.\d+/);

  const expected = fs.readdirSync(path.join(ROOT, "src", "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const adapter of [".claude", ".codex", ".agents"]) {
    for (const skill of expected) {
      const p = path.join(cleanDir, adapter, "skills", skill, "SKILL.md");
      assert.equal(fs.existsSync(p), true, `Clean-room missing ${adapter}/skills/${skill}/SKILL.md`);
    }
  }

  // 3. Re-running init on owned install succeeds cleanly without --force
  const reinitRes = runCli(["init", cleanDir]);
  assert.equal(reinitRes.status, 0, `idempotent re-init failed: ${reinitRes.stderr}`);

  // 4. Unowned conflict stops init without modifying the user's file
  const conflictDir = path.join(rootTmp, "conflict");
  const existingFile = path.join(conflictDir, ".claude", "settings.json");
  fs.mkdirSync(path.dirname(existingFile), { recursive: true });
  fs.writeFileSync(existingFile, '{"custom":true}\n');

  const conflictRes = runCli(["init", conflictDir]);
  assert.notEqual(conflictRes.status, 0, "init must stop on unowned conflict");
  assert.equal(fs.readFileSync(existingFile, "utf8"), '{"custom":true}\n', "conflict stop must not modify existing file");

  // 5. --force backs up unowned conflict and installs cleanly
  const forceRes = runCli(["init", conflictDir, "--force"]);
  assert.equal(forceRes.status, 0, `--force failed: ${forceRes.stderr}`);
  const manifest = JSON.parse(fs.readFileSync(path.join(conflictDir, ".do-something-install.json"), "utf8"));
  assert.ok(manifest.backup, "--force must record backup directory in manifest");
  assert.equal(
    fs.readFileSync(path.join(conflictDir, manifest.backup, ".claude", "settings.json"), "utf8"),
    '{"custom":true}\n',
    "backup must preserve original user file"
  );

  // 6. Malformed manifest fails cleanly with actionable message (no raw stack trace)
  const badManifestDir = path.join(rootTmp, "bad-manifest");
  fs.mkdirSync(badManifestDir, { recursive: true });
  fs.writeFileSync(path.join(badManifestDir, ".do-something-install.json"), "{broken json");
  const badManifestRes = runCli(["status", badManifestDir]);
  assert.notEqual(badManifestRes.status, 0, "malformed manifest must fail");
  assert.match(badManifestRes.stderr, /Next step:/);
  assert.doesNotMatch(badManifestRes.stderr, /SyntaxError:/);

  // 7. Unknown flag and unknown command fail cleanly
  const badFlagRes = runCli(["init", cleanDir, "--bogus"]);
  assert.notEqual(badFlagRes.status, 0, "unknown flag must fail");
  assert.match(badFlagRes.stderr, /Unknown option/);

  const badCmdRes = runCli(["bogus-cmd"]);
  assert.notEqual(badCmdRes.status, 0, "unknown command must fail");
  assert.match(badCmdRes.stderr, /Unknown command/);

  // 8. Doctor fails cleanly on empty folder with Fix guidance
  const emptyDir = path.join(rootTmp, "empty");
  fs.mkdirSync(emptyDir, { recursive: true });
  const emptyDocRes = runCli(["doctor", emptyDir]);
  assert.notEqual(emptyDocRes.status, 0, "doctor must fail on empty folder");
  assert.match(emptyDocRes.stdout, /Fix:/);

  console.log(`clean-room-install: PASS (${expected.length} skills, 8 happy + failure path checks verified)`);
} finally {
  fs.rmSync(rootTmp, { recursive: true, force: true });
}
