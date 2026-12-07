# Add food (search, recent, custom foods)

The Add tab: food database search, Recent/Saved/My foods, create-a-custom-food form, and the food dialog used to log or edit an entry.

- **Providers (`providers/`):** `index.js` (`searchFoods`, `lookupBarcode`, combines sources), `openfoodfacts.js` (packaged foods, barcodes), `usda.js` (FoodData Central; `DEMO_KEY` unless the user adds a key in Settings).
- **UI:** in `core/app.js`: `renderAddTab`, `runSearch`, `openFood`/`saveFromDialog`, `openCustom`/`saveCustomFood`, `renderMine`. Markup in `index.html`.
- **CSS:** `add-food.css` (segmented control, add form, food photos).
- **Food shape:** documented at the top of `core/store.js`.
- **Gotchas:** USDA and Open Food Facts are blocked in the dev sandbox, so test with mocks. Related: `features/scanner`, `features/label-photo`, `features/restaurants`, `features/saved-meals`.
