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
const HOOK_TIMEOUT_MS = 10_000;

function failUser(action, cause, nextStep) {
  console.error(`Error (${action}): ${cause}`);
  console.error(`Next step: ${nextStep}`);
  process.exit(1);
}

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

function assertDirOrMissing(target, action) {
  if (fs.existsSync(target) && !fs.statSync(target).isDirectory()) {
    failUser(action, `${target} is a file, not a folder.`, "Pass a folder path instead of a file path.");
  }
}

function readManifest(target, action) {
  const file = path.join(target, MANIFEST_NAME);
  if (!fs.existsSync(file)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.files)) {
      throw new Error("missing files array");
    }
    return parsed;
  } catch {
    failUser(
      action,
      `${MANIFEST_NAME} in ${target} is malformed or unreadable.`,
      `Move or delete ${file} and re-run \`do-something init --dry-run\`.`
    );
  }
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
  assertDirOrMissing(target, "init");
  const existingManifest = readManifest(target, "init");
  const plan = [];

  for (const adapter of ADAPTERS) {
    const src = path.join(PKG_ROOT, adapter);
    if (!fs.existsSync(src)) {
      failUser("init", `Compiled adapter ${adapter}/ is missing in package.`, "Run `npm run build:adapters` and retry.");
    }
    for (const rel of listFiles(src)) {
      plan.push({ rel: path.join(adapter, rel), src: path.join(src, rel), dest: path.join(target, adapter, rel) });
    }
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
    console.error(`Error (init): ${conflicts.length} existing file(s) are not owned by do-something.`);
    console.error("Next step: Re-run with `--dry-run` to inspect, or `--force` to back up and replace them.");
    for (const { rel } of conflicts.slice(0, 20)) console.error(`  CONFLICT ${rel}`);
    process.exit(1);
  }

  fs.mkdirSync(target, { recursive: true });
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

  fs.writeFileSync(
    path.join(target, MANIFEST_NAME),
    JSON.stringify(
      {
        schemaVersion: 1,
        package: "do-something",
        version: VERSION,
        installedAt: new Date().toISOString(),
        files: plan.map(({ rel }) => rel),
        backup: backupDir ? path.relative(target, backupDir) : null
      },
      null,
      2
    ) + "\n"
  );

  const count = listSkills(path.join(target, ".agents", "skills")).length;
  console.log(`Installed do-something v${VERSION} (${count} skills, 12 agents) into ${target}`);
  console.log("Adapters: .claude/ (automatic Claude hook), .codex/ (instruction policy), .agents/ (universal).");
  if (backupDir) console.log(`Backup created at ${path.relative(target, backupDir)}`);
  console.log("Next step: open your coding agent in this folder and type /start (or /help if you are unsure).");
}

function cmdDoctor(targetArg) {
  const target = path.resolve(targetArg || process.cwd());
  assertDirOrMissing(target, "doctor");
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
  for (const adapter of ADAPTERS) {
    const found = listSkills(path.join(target, adapter, "skills"));
    const ok = found.length > 0 && (expected.length === 0 || found.length === expected.length);
    check(
      `${adapter}/skills discoverable (${found.length} skills found)`,
      ok,
      "Run `node bin/do-something.mjs init` (or `npx do-something init` once published) in this folder."
    );
  }

  const hook = path.join(target, ".claude", "hooks", "safety-guard.sh");
  let hookOk = false;
  let hookFix = "Re-run `init` to restore .claude/hooks/safety-guard.sh.";
  if (fs.existsSync(hook)) {
    try {
      const out = execFileSync("bash", [hook, "--self-test"], {
        encoding: "utf8",
        timeout: HOOK_TIMEOUT_MS,
        env: { ...process.env, BASH_ENV: "" }
      });
      hookOk = out.includes("6/6 passed");
    } catch (err) {
      hookOk = false;
      if (err && err.code === "ENOENT") {
        hookFix = "Install Bash (or use WSL/Git Bash on Windows) to run the automatic Claude hook; see docs/COMPATIBILITY.md.";
      }
    }
  }
  check("safety-guard hook self-test (6/6 checks)", hookOk, hookFix);

  if (failures > 0) {
    console.error(`\ndoctor: ${failures} check(s) failed. Follow the Fix lines above and re-run.`);
    process.exit(1);
  }
  console.log("\ndoctor: Everything looks great! Type /start in your coding agent to begin.");
}

function cmdStatus(targetArg) {
  const target = path.resolve(targetArg || process.cwd());
  assertDirOrMissing(target, "status");
  const manifest = readManifest(target, "status");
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
  do-something doctor [dir]                      Check whether do-something is installed and ready
  do-something build                             Rebuild adapters from src/ (for repo contributors)
  do-something --version                         Show the installed version
  do-something --help                            Show this help message
`);
}

function parseFlags(cmd, rawArgs) {
  const allowedByCmd = {
    init: new Set(["--dry-run", "--force"]),
    status: new Set(),
    doctor: new Set(),
    build: new Set()
  };
  const allowed = allowedByCmd[cmd] || new Set();
  const positional = [];
  for (const arg of rawArgs) {
    if (arg.startsWith("-")) {
      if (!allowed.has(arg)) {
        failUser(cmd, `Unknown option "${arg}".`, "Run `do-something --help` to see valid options.");
      }
    } else {
      positional.push(arg);
    }
  }
  if (positional.length > 1) {
    failUser(cmd, `Too many positional arguments (${positional.length}).`, "Pass at most one target folder path.");
  }
  return {
    target: positional[0],
    options: { dryRun: rawArgs.includes("--dry-run"), force: rawArgs.includes("--force") }
  };
}

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
  cmdHelp();
} else if (cmd === "--version" || cmd === "-v") {
  console.log(VERSION);
} else if (cmd === "init") {
  const { target, options } = parseFlags("init", args.slice(1));
  cmdInit(target, options);
} else if (cmd === "status") {
  const { target } = parseFlags("status", args.slice(1));
  cmdStatus(target);
} else if (cmd === "doctor") {
  const { target } = parseFlags("doctor", args.slice(1));
  cmdDoctor(target);
} else if (cmd === "build") {
  parseFlags("build", args.slice(1));
  execFileSync(process.execPath, [path.join(PKG_ROOT, "scripts", "compile-adapters.mjs")], { stdio: "inherit" });
} else {
  failUser("cli", `Unknown command "${cmd}".`, "Run `do-something --help` to see available commands.");
}
