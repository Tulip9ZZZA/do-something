import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runCli } from "../bin/snapdate.mjs";

test("dry-run previews renames without modifying files", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "snapdate-test-"));
  try {
    const photo = path.join(dir, "IMG_001.JPG");
    fs.writeFileSync(photo, "fake-jpg");
    const fixedDate = new Date("2026-05-14T12:00:00Z");
    fs.utimesSync(photo, fixedDate, fixedDate);

    const out = runCli(["node", "snapdate", dir]);
    assert.match(out, /PREVIEW\s+IMG_001\.JPG -> 2026-05-14_IMG_001\.jpg/);
    assert.equal(fs.existsSync(photo), true, "file must not be renamed during dry-run");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("--apply renames photos and skips non-photos and already-dated files", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "snapdate-apply-"));
  try {
    const p1 = path.join(dir, "trip.png");
    const p2 = path.join(dir, "2026-01-01_already.jpg");
    const txt = path.join(dir, "notes.txt");
    fs.writeFileSync(p1, "png");
    fs.writeFileSync(p2, "jpg");
    fs.writeFileSync(txt, "hello");
    const fixedDate = new Date("2026-08-20T09:30:00Z");
    fs.utimesSync(p1, fixedDate, fixedDate);

    const out = runCli(["node", "snapdate", dir, "--apply"]);
    assert.match(out, /RENAMED\s+trip\.png -> 2026-08-20_trip\.png/);
    assert.equal(fs.existsSync(path.join(dir, "2026-08-20_trip.png")), true);
    assert.equal(fs.existsSync(p2), true);
    assert.equal(fs.existsSync(txt), true);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
