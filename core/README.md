# Core (app shell shared by every feature)

- `app.js`: shell and glue: view switching, Today, Add food UI, Settings, and wiring for every feature (see each feature's README for the functions it owns here). Big file; search by function name.
- `store.js`: localStorage persistence and the data shapes (food, entry, burn, weight, profile, saved meal, sync items). Read its header first.
- `nutrients.js`: nutrient list, Daily Values, scaling/summing.
- `config.js`: Supabase URLs and publishable keys (live and TEST).
- `env-boot.js`: test-site detection (orange banner, `test:` storage prefix). `env.js` at the root is rewritten by the Pages workflow; never edit it by hand.
- `base.css`: variables, reset, forms, tab bar, bottom sheet, test banner.
