# Saved meals: design notes (mockups; the feature is built, see ../README.md)

A saved meal is a shortcut to log several foods at once. It is not a recipe: no
ingredients or cooking, just "the foods I usually eat together".

## Screens
1. `1-today-save-as-meal` – a meal card on Today with 2+ foods shows **Save as meal**.
2. `2-save-meal-sheet` – name is optional (the placeholder shows the automatic name),
   adjust amounts, remove foods, add more, pick the usual meal tab (or Any).
3. `3-pick-foods` – **+ New meal** from scratch: tick several foods (Recent / My foods /
   Restaurants / search), then name it.
4. `4-add-food-meals-strip` – Add food shows a **Your meals** strip above the tabs.
   Tapping **+** logs the whole meal to the chosen tab (Lunch here), with Undo.
5. `5-saved-tab-meals` – the "Recent" tab becomes **Saved**: My meals, then My foods,
   then Recently added.
6. `6-add-meal-sheet` – tapping a meal (not the +) lets you pick the tab, untick what you
   skipped, and change portions for today only.
7. `7-today-logged-meals` – logged meals group together on Today, collapsed or expanded.
   Each food is still its own entry you can tap and edit.
7b. `7b-today-your-usual` – an empty meal card suggests the saved meal you usually eat there.
8. `8-edit-meal` / `9-delete-meal-confirm` – edit by press-and-hold or "Edit meal".
   Deleting only removes the shortcut. Foods already logged stay in your log.

## Unnamed meals
1 food: its name. 2 foods: "Greek yogurt & Banana". 3+: "Bacon, Scrambled eggs + 1 more".
Short names drop the brand prefix, anything in brackets, and text after a comma.
Thumbnails stack (up to 3).

## Data model
```
state.meals = [{
  id, name: '' ,                  // '' = show the automatic name
  items: [{ food, unitIndex, qty }],  // full food copy, like log entries
  meal: 'Breakfast' | ... | null,  // usual tab (null = Any)
  uses, lastUsed, createdAt, updatedAt
}]
```
- Synced as `meal:<id>` items in the existing `sync_items` table, the same way as
  `recipe:<id>`. No new SQL.
- Logging a meal adds normal entries (one per food), each with
  `group: { id, mealId, name }`. Totals, swaps, the watch card and trends work unchanged.
  Today groups entries that share `group.id`. Editing or deleting the saved meal never
  changes past entries.
- "Your usual" picks the saved meal whose usual tab matches, ordered by uses and lastUsed.
