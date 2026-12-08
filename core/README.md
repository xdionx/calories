# Core (app shell shared by every feature)

- `app.js`: start-up and wiring only (about 140 lines): view switching (`showView`), the store subscription, registering `hooks`, calling each feature's `bind*` function, service worker. Feature logic does NOT go here.
- `ui.js`: shared helpers (`$`, `$$`, `esc`, `round`, `toast`, `thumb`, ...), the `ui` state object (current date, view, add-food tab), and `hooks`: functions `app.js` registers (`showView`, `setDate`, `openFood`, `renderMealTabs`, `renderAddTab`, `renderMine`, `renderSettings`) so features can call back without importing each other (avoids import cycles).
- `store.js`: localStorage persistence and the data shapes (food, entry, burn, weight, profile, saved meal, sync items). Read its header first.
- `nutrients.js`: nutrient list, Daily Values, scaling/summing.
- `config.js`: Supabase URLs and publishable keys (live and TEST).
- `env-boot.js`: test-site detection (orange banner, `test:` storage prefix). `env.js` at the root is rewritten by the Pages workflow; never edit it by hand.
- `base.css`: variables, reset, forms, tab bar, bottom sheet, test banner.

Each feature module exports `render*` functions and one `bind*` function that attaches its event handlers; `app.js` calls the `bind*` functions once at start.
