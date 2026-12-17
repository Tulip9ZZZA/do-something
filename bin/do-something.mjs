#!/usr/bin/env node
// Zero-dependency CLI for do-something: init, doctor, build.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, "..");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function listSkills(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, "SKILL.md")))
    .map((d) => d.name)
    .sort();
}

function cmdInit(targetArg) {
  const target = path.resolve(targetArg || process.cwd());
  fs.mkdirSync(target, { recursive: true });

  for (const adapter of [".claude", ".codex", ".agents"]) {
    const src = path.join(PKG_ROOT, adapter);
    if (!fs.existsSync(src)) {
      console.error(`Error: compiled adapter ${adapter}/ is missing in package. Run npm run build:adapters first.`);
      process.exit(1);
    }
    copyDir(src, path.join(target, adapter));
  }

  const hook = path.join(target, ".claude", "hooks", "safety-guard.sh");
  if (fs.existsSync(hook)) fs.chmodSync(hook, 0o755);

  const count = listSkills(path.join(target, ".agents", "skills")).length;
  console.log(`Installed do-something (${count} skills, 12 agents, safety-guard hook) into ${target}`);
  console.log("Installed adapters: .claude/ (Claude Code), .codex/ (Codex), .agents/ (universal).");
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

function cmdHelp() {
  console.log(`do-something v0.1.0
Stop spiraling. Ship your open source idea.

Usage:
  do-something init [dir]     Install .claude/, .codex/, and .agents/ adapters into dir (default: current folder)
  do-something doctor [dir]   Check whether do-something is installed and ready in dir
  do-something build          Rebuild adapters from src/ (for repo contributors)
  do-something --help         Show this help message
`);
}

const [, , cmd, arg] = process.argv;
if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
  cmdHelp();
} else if (cmd === "--version" || cmd === "-v") {
  console.log("0.1.0");
} else if (cmd === "init") {
  cmdInit(arg);
} else if (cmd === "doctor") {
  cmdDoctor(arg);
} else if (cmd === "build") {
  execFileSync(process.execPath, [path.join(PKG_ROOT, "scripts", "compile-adapters.mjs")], { stdio: "inherit" });
} else {
  console.error(`Unknown command: ${cmd}. Run \`do-something --help\` to see available commands.`);
  process.exit(1);
}
