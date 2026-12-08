# Restaurants

Per-restaurant menus with nutrition, browsed from Add food > Restaurants.

- **Interface:** `provider.js` (`createStaticProvider`, `createJsonProvider`, `row`, `clean`, `menuItemToFood`). Registry: `index.js` (`RESTAURANTS`, `getRestaurant`). To add one: write `<name>.js`, import it in `index.js`, add it to `sw.js`'s SHELL list (`node tools/check-shell.mjs` checks).
- **Menus:** `chickfila.js`, `dominos.js`, `jimmyjohns.js`, `littlecaesars.js`, `mobettahs.js` (official guides); `fastfood.js` (McDonald's/Wendy's/Taco Bell: third-party, USDA-based); `raisingcanes.js` (FastFoodNutrition.org); `jurassictacos.js` (ESTIMATES, no published nutrition); `zupas.js` (official API read live, 1-week device cache, bundled fallback; CORS from github.io unverified); `burgerking.js`, `arbys.js`, `sonic.js`, `dairyqueen.js`, `subway.js` (2017 snapshot from the open TidyTuesday fastfood_calories dataset; dated, flagged in each header); `kfc.js` (PARTIAL), `pandaexpress.js` (main menu; FastFoodNutrition.org per-item pages, headers list what is missing); `sample-menus.js` (approximate placeholders).
- **UI:** `restaurants-ui.js` (`renderRestaurants`, `openRestaurant`, `filterRestaurant`, `bindRestaurants`); `restaurants.css`.
- **Gotchas:** each file's header comment records its source and read date. Related: `features/swaps/swaps-menu.js` uses these menus for like-for-like swaps.

- **Top-100 effort:** official nutrition sites are blocked from the build sandbox, so only chains with a reachable, citable source are added; see the PR for the list of chains still missing.
