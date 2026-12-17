#!/usr/bin/env node
// Checks all local relative links in every markdown file across the repo.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKIP_DIRS = new Set([".git", "node_modules", ".claude", ".codex", ".agents"]);

function walkMd(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walkMd(path.join(dir, entry.name), out);
    } else if (entry.name.endsWith(".md")) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

const files = walkMd(ROOT).sort();
const broken = [];
const linkRe = /!?\[[^\]]*\]\(([^)]+)\)/g;

for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  // Strip fenced code blocks so example markdown snippets do not false-positive
  const cleaned = raw.replace(/```[\s\S]*?```/g, "");
  let m;
  while ((m = linkRe.exec(cleaned)) !== null) {
    const target = m[1].trim().split(/\s+/)[0].split("#")[0];
    if (!target || /^https?:\/\//i.test(target) || target.startsWith("mailto:")) continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (!fs.existsSync(resolved)) {
      broken.push(`${path.relative(ROOT, file)} -> ${target}`);
    }
  }
}

if (broken.length > 0) {
  console.error(`link-checker: FAIL (${broken.length} broken local link(s))`);
  for (const b of broken) console.error("  - " + b);
  process.exit(1);
}
console.log(`link-checker: PASS (${files.length} markdown files checked, 0 broken local links)`);
