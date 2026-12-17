#!/usr/bin/env node
// Deterministic skill linter:
// 1. Installer-compatible YAML frontmatter parse (name, description, quoting checks)
// 2. Description-as-classifier check (must contain "Use when" and "Do NOT use for")
// 3. Progressive disclosure length cap (SKILL.md <= 180 lines)
// 4. Dead local reference links check
// 5. No banned profanity and no em-dashes / en-dashes

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(ROOT, "src", "skills");
const MAX_LINES = 180;
const BANNED_WORDS = /\b(fuck|shit|damn|crap|bastard|bitch|asshole|hell)\b/i;

function fail(errors) {
  console.error(`skill-linter: FAIL (${errors.length} error(s))`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

const errors = [];
const skillDirs = fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

if (skillDirs.length === 0) errors.push("No skills found in src/skills/");

for (const skill of skillDirs) {
  const dir = path.join(SKILLS_DIR, skill);
  const file = path.join(dir, "SKILL.md");
  if (!fs.existsSync(file)) {
    errors.push(`${skill}: missing SKILL.md`);
    continue;
  }
  const text = fs.readFileSync(file, "utf8");
  const lines = text.split("\n");

  if (lines.length > MAX_LINES) {
    errors.push(`${skill}/SKILL.md: ${lines.length} lines exceeds max ${MAX_LINES} (move details to references/)`);
  }

  const fmMatch = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fmMatch) {
    errors.push(`${skill}/SKILL.md: missing valid YAML frontmatter block`);
    continue;
  }

  const fm = {};
  for (const rawLine of fmMatch[1].split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) {
      errors.push(`${skill}/SKILL.md: invalid frontmatter line "${line}"`);
      continue;
    }
    const key = line.slice(0, idx).trim();
    const rawVal = line.slice(idx + 1).trim();
    // Catch unquoted YAML values with ': ' that break skill installers (mattpocock pattern)
    const isQuoted = (rawVal.startsWith('"') && rawVal.endsWith('"')) || (rawVal.startsWith("'") && rawVal.endsWith("'"));
    if (!isQuoted && rawVal.includes(": ")) {
      errors.push(`${skill}/SKILL.md: frontmatter "${key}" contains ": " and must be quoted`);
    }
    fm[key] = isQuoted ? rawVal.slice(1, -1) : rawVal;
  }

  if (!fm.name || fm.name !== skill) {
    errors.push(`${skill}/SKILL.md: frontmatter name "${fm.name || ""}" must match folder name "${skill}"`);
  }
  if (!fm.description || fm.description.length < 20) {
    errors.push(`${skill}/SKILL.md: frontmatter description is missing or too short`);
  } else {
    if (!/Use when/i.test(fm.description)) {
      errors.push(`${skill}/SKILL.md: description must include a "Use when..." trigger`);
    }
    if (!/Do NOT use/i.test(fm.description)) {
      errors.push(`${skill}/SKILL.md: description must include a "Do NOT use..." exclusion`);
    }
  }

  // Check local markdown links inside SKILL.md (e.g. [text](references/...))
  const linkRe = /\[[^\]]+\]\(([^)]+)\)/g;
  let m;
  while ((m = linkRe.exec(text)) !== null) {
    const href = m[1].split("#")[0].trim();
    if (!href || /^https?:\/\//i.test(href) || href.startsWith("mailto:")) continue;
    const resolved = path.resolve(dir, href);
    if (!fs.existsSync(resolved)) {
      errors.push(`${skill}/SKILL.md: dead local reference "${href}"`);
    }
  }

  // Banned words and em/en-dash check across SKILL.md and references/
  const filesToScan = [file];
  const refDir = path.join(dir, "references");
  if (fs.existsSync(refDir)) {
    for (const rf of fs.readdirSync(refDir)) {
      if (rf.endsWith(".md")) filesToScan.push(path.join(refDir, rf));
    }
  }
  for (const scanFile of filesToScan) {
    const content = fs.readFileSync(scanFile, "utf8");
    const rel = path.relative(ROOT, scanFile);
    if (BANNED_WORDS.test(content)) {
      errors.push(`${rel}: contains banned profanity`);
    }
    if (/[\u2014\u2013]/.test(content)) {
      errors.push(`${rel}: contains em-dash or en-dash (use commas, colons, or regular hyphens)`);
    }
  }
}

if (errors.length > 0) fail(errors);
console.log(`skill-linter: PASS (${skillDirs.length} skills checked, 0 errors)`);
