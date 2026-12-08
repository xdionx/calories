# Fuel Log: notes for Claude

- Read `FEATURES.md` first (code map), then the `README.md` in the feature folder you are touching.
- **Every new feature lives in its own folder** `features/<name>/` (JS, CSS, design mockups, README). Follow the rules in `FEATURES.md`. Keep READMEs current.
- `core/app.js` only wires features together; never add feature logic to it.
- No build step. New JS/CSS must be added to `index.html` (CSS) and `sw.js` SHELL, and the SW cache version bumped.
- PRs target `staging`, not `main`. After pushing, always give the test link https://xdionx.github.io/calories/test/.
- Keep everything inside the app: no flows that send the user to other tabs or console scripts.
- Supabase SQL: paste the full SQL in the chat reply as a code block.
- Never edit `env.js` by hand (the Pages workflow rewrites it).
