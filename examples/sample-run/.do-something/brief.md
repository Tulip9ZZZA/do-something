# Idea Brief: snapdate

## Problem
Camera and phone exports have unreadable names like `IMG_4821.JPG`, making folders hard to sort by date.

## Who It Is For
Anyone with a folder of photos and Node.js 18+ who wants safe, dated filenames.

## What Done Means (v1)
- Running `node bin/snapdate.mjs <folder>` previews `YYYY-MM-DD_<name>` renames without changing files.
- Running `node bin/snapdate.mjs <folder> --apply` performs the renames safely without overwriting collisions.
- Automated tests pass in a clean temporary folder.

## Explicitly Out of Scope (Not in v1)
- Embedded binary EXIF parsing (deferred to v0.2.0).
- Recursive subfolder renaming.
