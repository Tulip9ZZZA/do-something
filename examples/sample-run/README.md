# snapdate: Rename messy photo folders by date without losing files

`snapdate` is a sample open source project generated end-to-end by `do-something` from the rough idea "a CLI that renames photos by date".

## Quickstart

```bash
node bin/snapdate.mjs ./my-photos
node bin/snapdate.mjs ./my-photos --apply
```

## Why snapdate

- **Dry-run by default**: Previews every rename before touching disk.
- **Collision-safe**: Appends `_1`, `_2` instead of overwriting existing files.
- **Zero dependencies**: Runs on plain Node.js 18+.

## Limits and known gaps

- Uses file modification timestamps (`mtime`) in v0.1.0; embedded EXIF parsing is saved for v0.2.0.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md).
