# Code map

Fuel Log is a no-build static PWA. Code is organised **one folder per feature**. Start here, open the feature's `README.md`, and you should not need to scan anything else.

```
index.html, sw.js, manifest.webmanifest, env.js   root files (must stay at the root)
core/            app shell + shared: app.js, store.js (data shapes), nutrients.js, config.js, env-boot.js, base.css
features/
  today/           daily log, day stepper, calendar dialog + design/
  add-food/        search, recent, custom foods; providers/ (Open Food Facts, USDA)
  scanner/         barcode camera (ZXing fallback)
  label-photo/     nutrition label OCR (Tesseract)
  restaurants/     provider interface + one file per restaurant
  saved-meals/     foods eaten together + design/
  recipes/         recipe book, parsing, sharing
  groceries/       grocery list, households
  swaps/           healthier ideas, same-menu swaps
  watch/           "keep an eye on" limits
  trends/          charts
  goals/           profile, recommended goals, per-meal targets
  garmin/          burned calories, deficit card (server: supabase/functions/garmin)
  accounts-sync/   Supabase sign-in and sync
  settings/        settings categories + design/
  theme/           selectable looks (CSS loaded last)
supabase/        schema.sql and the garmin edge function (deploy paths, so not under features/)
tools/           check-shell.mjs (verifies the service worker precache list)
vendor/          third-party libraries (zxing, supabase, tesseract)
```

## Rules for new work (Dion's standing request)

1. **Every new feature gets its own folder** under `features/<name>/` with its JS, its CSS (`<name>.css`), any mockups (`design/`), and a short `README.md`: what it does, key files, data model, gotchas.
2. Don't add new files to the repo root or to `core/` unless they are truly shared by every feature. Shared helpers go in `core/`.
3. When adding a file: link its CSS in `index.html`, add it to the `SHELL` list in `sw.js`, and bump the cache version there. Run `node tools/check-shell.mjs` to confirm nothing is missing.
4. Import with relative paths (`../../core/store.js`). Features may import `core/` and, sparingly, other features; keep dependencies visible in the README.
5. Update this map and the feature README in the same PR. Feature logic goes in the feature folder, never into `core/app.js` (it only wires features together). A feature exports `render*` and one `bind*` function; `app.js` calls `bind*` at start. To call another feature's screen without importing it, use `hooks` in `core/ui.js`.
6. PRs target `staging`; always give the test link https://xdionx.github.io/calories/test/.
