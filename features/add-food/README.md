# Add food (search, recent, custom foods, food dialog)

The Add tab: food database search, Recent/Saved/My foods, the create-a-food form, and the dialog used to log or edit an entry.

- **Files:** `add-food.js` (tab switching, meal tabs, search, Recent/My foods lists; `bindAddFood`), `food-dialog.js` (`openFood`, nutrition preview, add/edit/delete entry, ideas panel; `bindFoodDialog`), `custom-food.js` (create-a-food form, also the label review screen; `openCustom`), `food-row.js` (`foodRow`, one food in a list), `add-food.css`.
- **Providers (`providers/`):** `index.js` (`searchFoods`, `lookupBarcode`, combines sources), `openfoodfacts.js` (packaged foods, barcodes), `usda.js` (FoodData Central; `DEMO_KEY` unless the user adds a key in Settings).
- **Food shape:** documented at the top of `core/store.js`.
- **Gotchas:** USDA and Open Food Facts are blocked in the dev sandbox, so test with mocks. The shell calls into this feature through `hooks.openFood`, `hooks.renderMealTabs`, `hooks.renderAddTab`, `hooks.renderMine` (see `core/ui.js`). Related: `features/scanner`, `features/label-photo`, `features/restaurants`, `features/saved-meals`.
