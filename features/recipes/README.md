# Recipes (recipe book)

Recipes tab styled as a book. Paste a recipe, get nutrition per serving (printed numbers if present, else USDA/OFF matches with portion-weight conversions).

- **Files:** `recipes.js` (parse + match + nutrition, plus `parseIngredient`, also used by groceries), `recipe-ui.js` (cover, contents, pages, editor), `recipe-share.js` (opt-in sharing into the household), `recipes.css`.
- **Data:** `recipe:<id>` sync items; shared copies are `recipe:<you>:<id>` household rows (see `features/groceries`).
- **Gotchas:** users can toggle printed vs estimated numbers and change any match. Page-turn styling lives in `recipes.css` (cloth cover, cream pages).
