#!/usr/bin/env node
// Zero-dependency CLI for do-something: init, status, doctor, build.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");
const PACKAGE = JSON.parse(fs.readFileSync(path.join(PKG_ROOT, "package.json"), "utf8"));
const VERSION = PACKAGE.version;
const MANIFEST_NAME = ".do-something-install.json";
const ADAPTERS = [".claude", ".codex", ".agents"];

function listFiles(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...listFiles(full, base));
    else files.push(path.relative(base, full));
  }
  return files.sort();
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function readManifest(target) {
  const file = path.join(target, MANIFEST_NAME);
  if (!fs.existsSync(file)) return null;
  try { return JSON.parse(fs.readFileSync(file, "utf8")); }
  catch { throw new Error(`${MANIFEST_NAME} is malformed. Move it aside and retry.`); }
}

function listSkills(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "SKILL.md")))
    .map((d) => d.name)
    .sort();
}

function cmdInit(targetArg, options) {
  const target = path.resolve(targetArg || process.cwd());
  fs.mkdirSync(target, { recursive: true });
  const existingManifest = readManifest(target);
  const plan = [];

  for (const adapter of ADAPTERS) {
    const src = path.join(PKG_ROOT, adapter);
    if (!fs.existsSync(src)) {
      console.error(`Error: compiled adapter ${adapter}/ is missing in package. Run npm run build:adapters first.`);
      process.exit(1);
    }
    for (const rel of listFiles(src)) plan.push({ rel: path.join(adapter, rel), src: path.join(src, rel), dest: path.join(target, adapter, rel) });
  }

  const owned = new Set(existingManifest?.files || []);
  const conflicts = plan.filter(({ dest, rel }) => fs.existsSync(dest) && !owned.has(rel));
  if (options.dryRun) {
    console.log(`do-something v${VERSION} install plan for ${target}`);
    console.log(`  Files to install: ${plan.length}`);
    console.log(`  Existing unowned conflicts: ${conflicts.length}`);
    for (const { rel } of conflicts.slice(0, 30)) console.log(`    CONFLICT ${rel}`);
    return;
  }
  if (conflicts.length > 0 && !options.force) {
    console.error(`Install stopped: ${conflicts.length} existing file(s) are not owned by do-something.`);
    console.error("No files were changed. Re-run with --dry-run to inspect, or --force to intentionally replace them.");
    for (const { rel } of conflicts.slice(0, 20)) console.error(`  CONFLICT ${rel}`);
    process.exit(1);
  }
  const backupDir = options.force && conflicts.length > 0 ? path.join(target, `.do-something-backup-${Date.now()}`) : null;
  if (backupDir) fs.mkdirSync(backupDir, { recursive: true });
  for (const item of plan) {
    if (backupDir && fs.existsSync(item.dest) && !owned.has(item.rel)) {
      const backup = path.join(backupDir, item.rel);
      fs.mkdirSync(path.dirname(backup), { recursive: true });
      fs.copyFileSync(item.dest, backup);
    }
    copyFile(item.src, item.dest);
  }

  const hook = path.join(target, ".claude", "hooks", "safety-guard.sh");
  if (fs.existsSync(hook)) fs.chmodSync(hook, 0o755);

  fs.writeFileSync(path.join(target, MANIFEST_NAME), JSON.stringify({ schemaVersion: 1, package: "do-something", version: VERSION, installedAt: new Date().toISOString(), files: plan.map(({ rel }) => rel), backup: backupDir ? path.relative(target, backupDir) : null }, null, 2) + "\n");
  const count = listSkills(path.join(target, ".agents", "skills")).length;
  console.log(`Installed do-something v${VERSION} (${count} skills, 12 agents) into ${target}`);
  console.log("Adapters: .claude/ (automatic Claude hook), .codex/ (instruction policy), .agents/ (universal).");
  if (backupDir) console.log(`Backup created at ${path.relative(target, backupDir)}`);
  console.log("Next step: open your coding agent in this folder and type /start (or /help if you are unsure).");
}

function cmdDoctor(targetArg) {
  const target = path.resolve(targetArg || process.cwd());
  let failures = 0;

  const check = (label, ok, fix) => {
    console.log(`${ok ? "OK  " : "FAIL"}  ${label}`);
    if (!ok) {
      failures++;
      if (fix) console.log(`      Fix: ${fix}`);
    }
  };

  const nodeMajor = parseInt(process.versions.node.split(".")[0], 10);
  check(`Node.js >= 18 (found v${process.versions.node})`, nodeMajor >= 18, "Install Node.js 18 or newer.");

  const expected = listSkills(path.join(PKG_ROOT, "src", "skills"));
  for (const adapter of [".claude", ".codex", ".agents"]) {
    const found = listSkills(path.join(target, adapter, "skills"));
    const ok = found.length > 0 && (expected.length === 0 || found.length === expected.length);
    check(
      `${adapter}/skills discoverable (${found.length} skills found)`,
      ok,
      "Run `npx do-something init` in this directory."
    );
  }

  const hook = path.join(target, ".claude", "hooks", "safety-guard.sh");
  let hookOk = false;
  if (fs.existsSync(hook)) {
    try {
      const out = execFileSync("bash", [hook, "--self-test"], { encoding: "utf8", env: { ...process.env, BASH_ENV: "" } });
      hookOk = out.includes("6/6 passed");
    } catch {
      hookOk = false;
    }
  }
  check("safety-guard hook self-test (6/6 checks)", hookOk, "Re-run `npx do-something init` to restore .claude/hooks/safety-guard.sh.");

  if (failures > 0) {
    console.error(`\ndoctor: ${failures} check(s) failed. Follow the Fix lines above and re-run.`);
    process.exit(1);
  }
  console.log("\ndoctor: Everything looks great! Type /start in your coding agent to begin.");
}

function cmdStatus(targetArg) {
  const target = path.resolve(targetArg || process.cwd());
  const manifest = readManifest(target);
  const state = fs.existsSync(path.join(target, ".do-something"));
  const skills = listSkills(path.join(target, ".agents", "skills"));
  console.log(`do-something status for ${target}`);
  console.log(`  Installed: ${manifest ? `v${manifest.version} (${manifest.installedAt})` : "no manifest found"}`);
  console.log(`  Skills: ${skills.length}`);
  console.log(`  Project state: ${state ? "initialized" : "not initialized"}`);
  console.log(`  Git repository: ${fs.existsSync(path.join(target, ".git")) ? "detected" : "not detected"}`);
  if (manifest?.backup) console.log(`  Backup: ${manifest.backup}`);
}

function cmdHelp() {
  console.log(`do-something v${VERSION}
Stop spiraling. Ship your open source idea with state, proof, safety, and launchability.

Usage:
  do-something init [dir] [--dry-run] [--force]  Install adapters without silent overwrites
  do-something status [dir]                      Show install and project state without writing
  do-something doctor [dir]   Check whether do-something is installed and ready in dir
  do-something build          Rebuild adapters from src/ (for repo contributors)
  do-something --version      Show the installed version
  do-something --help         Show this help message
`);
}

const args = process.argv.slice(2);
const cmd = args[0];
const positional = args.slice(1).filter((arg) => !arg.startsWith("--"))[0];
const options = { dryRun: args.includes("--dry-run"), force: args.includes("--force") };

if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") cmdHelp();
else if (cmd === "--version" || cmd === "-v") console.log(VERSION);
else if (cmd === "init") cmdInit(positional, options);
else if (cmd === "status") cmdStatus(positional);
else if (cmd === "doctor") cmdDoctor(positional);
else if (cmd === "build") execFileSync(process.execPath, [path.join(PKG_ROOT, "scripts", "compile-adapters.mjs")], { stdio: "inherit" });
else { console.error(`Unknown command: ${cmd}. Run \`do-something --help\` to see available commands.`); process.exit(1); }
