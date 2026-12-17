#!/usr/bin/env node
// snapdate: zero-dependency CLI that renames photos by YYYY-MM-DD date.
// Default mode is dry-run (safe preview). Pass --apply to rename files.

import fs from "node:fs";
import path from "node:path";

const PHOTO_EXTS = new Set([".jpg", ".jpeg", ".png", ".heic", ".webp"]);

export function formatDate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function planRenames(dir) {
  if (!fs.existsSync(dir)) {
    throw new Error(`Folder not found: ${dir}`);
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort();

  const used = new Set(entries);
  const plan = [];

  for (const name of entries) {
    const ext = path.extname(name).toLowerCase();
    if (!PHOTO_EXTS.has(ext)) continue;
    // Skip files that already start with YYYY-MM-DD_
    if (/^\d{4}-\d{2}-\d{2}_/.test(name)) continue;

    const fullPath = path.join(dir, name);
    const stat = fs.statSync(fullPath);
    const prefix = formatDate(stat.mtime);
    const base = path.basename(name, path.extname(name));
    let candidate = `${prefix}_${base}${ext}`;
    let counter = 1;
    while (used.has(candidate)) {
      candidate = `${prefix}_${base}_${counter}${ext}`;
      counter++;
    }
    used.add(candidate);
    plan.push({ from: name, to: candidate });
  }
  return plan;
}

export function runCli(argv) {
  const args = argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    return "Usage: snapdate <folder> [--apply]\n  Preview photo renames (dry-run by default). Add --apply to rename files.";
  }
  const apply = args.includes("--apply");
  const dir = args.find((a) => !a.startsWith("-")) || ".";
  const plan = planRenames(dir);

  if (plan.length === 0) {
    return "No photos need renaming.";
  }

  const lines = [];
  for (const item of plan) {
    if (apply) {
      fs.renameSync(path.join(dir, item.from), path.join(dir, item.to));
      lines.push(`RENAMED  ${item.from} -> ${item.to}`);
    } else {
      lines.push(`PREVIEW  ${item.from} -> ${item.to}`);
    }
  }
  if (!apply) {
    lines.push("Dry run only. Add --apply to rename these files.");
  }
  return lines.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    console.log(runCli(process.argv));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
