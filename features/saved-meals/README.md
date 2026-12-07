# Saved meals

Foods usually eaten together, logged again in one tap. Not a recipe.

- **Files:** `meals-ui.js` (all UI: save-as-meal, pick foods, Your meals strip, edit/delete, usual meal suggestion), `saved-meals.css`, `design/` (mockups 1-9 and README with the screen list).
- **Data model:** `meal:<id>` sync item `{ id, name, items:[{food,unitIndex,qty}], meal, uses, lastUsed, createdAt, updatedAt }`, shape documented in `core/store.js`. Logging one makes a normal entry per food, each with `group: { id, mealId, name }`; Today shows them as a group. Editing or deleting a saved meal never changes entries already logged.
- **Gotchas:** no SQL needed (rides on `sync_items`). Empty name = auto name "A, B + 1 more".
