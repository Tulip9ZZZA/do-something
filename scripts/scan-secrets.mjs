#!/usr/bin/env node
// Deterministic zero-dependency security and secret scanner for do-something.
// Checks tracked/repo files for private keys, common API tokens, secret filenames,
// and leaked personal machine paths. Supports --self-test.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SKIP_DIRS = new Set([".git", "node_modules", "dist", "coverage"]);
const BINARY_EXTS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".zip", ".pdf", ".woff", ".woff2"]);

const SECRET_PATTERNS = [
  { name: "private key block", re: /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { name: "GitHub classic token", re: /\bghp_[A-Za-z0-9]{36}\b/ },
  { name: "GitHub fine-grained token", re: /\bgithub_pat_[A-Za-z0-9_]{22,}\b/ },
  { name: "AWS access key id", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "OpenAI-style secret key", re: /\bsk-[A-Za-z0-9]{24,}\b/ },
  { name: "Google API key", re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "Slack token", re: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/ },
  { name: "personal macOS/Linux home path", re: /(?:\/Users\/|\/home\/)[A-Za-z0-9._-]+\// },
  { name: "personal Windows user path", re: /[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\/ }
];

const FORBIDDEN_BASENAMES = new Set([".env", ".env.local", ".env.production", "id_rsa", "id_ed25519"]);
const FORBIDDEN_EXTS = new Set([".pem", ".key", ".p12", ".pfx"]);

function scanText(text, label) {
  const findings = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const pat of SECRET_PATTERNS) {
      if (pat.re.test(line)) {
        findings.push(`${label}:${i + 1}: matched ${pat.name}`);
      }
    }
  }
  return findings;
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function runSelfTest() {
  const cases = [
    ["clean text", "MIT License\nnpm run verify\n", 0],
    ["private key", "-----BEGIN " + "PRIVATE KEY-----\nabc", 1],
    ["github token", "token = ghp_" + "A".repeat(36), 1],
    ["aws key", "key = AKIA" + "0123456789ABCDEF", 1],
    ["personal home path", "path = /Users/" + "alice/projects/app", 1]
  ];
  let passed = 0;
  for (const [name, sample, expectedCount] of cases) {
    const hits = scanText(sample, name);
    if (hits.length === expectedCount) {
      passed++;
    } else {
      console.error(`secret-scanner self-test FAIL (${name}): expected ${expectedCount}, got ${hits.length}`);
      process.exit(1);
    }
  }
  console.log(`secret-scanner self-test: ${passed}/${cases.length} passed`);
}

if (process.argv.includes("--self-test")) {
  runSelfTest();
  process.exit(0);
}

const files = walk(ROOT);
const findings = [];
let scanned = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const base = path.basename(file);
  const ext = path.extname(file).toLowerCase();

  if (FORBIDDEN_BASENAMES.has(base) || (base.startsWith(".env.") && base !== ".env.example")) {
    findings.push(`${rel}: forbidden secret filename`);
    continue;
  }
  if (FORBIDDEN_EXTS.has(ext)) {
    findings.push(`${rel}: forbidden key/certificate extension (${ext})`);
    continue;
  }
  if (BINARY_EXTS.has(ext)) continue;
  // Skip this scanner file itself because it contains regexes and self-test strings.
  if (rel === path.join("scripts", "scan-secrets.mjs")) continue;

  const text = fs.readFileSync(file, "utf8");
  scanned++;
  findings.push(...scanText(text, rel));
}

if (findings.length > 0) {
  console.error(`secret-scanner: FAIL (${findings.length} finding(s))`);
  for (const f of findings) console.error("  - " + f);
  process.exit(1);
}

console.log(`secret-scanner: PASS (${scanned} files scanned, 0 secrets or personal paths found)`);
