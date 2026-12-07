# Healthier ideas (swaps)

Shown only when the lightbulb/ideas icon is tapped on a logged food.

- **Files:** `swaps.js` (`analyze`: flags sugar/sat fat/cholesterol/sodium bias, suggests fixes; pure logic), `swaps-menu.js` (like-for-like swaps from the same restaurant's menu, uses `features/restaurants`), `swaps-ui.js` (`swapHtml`, `ideaList`, `openEntrySwaps`, the ideas dialog; `dayContext`, `mealSum`), `swaps.css`. The ideas panel inside the food dialog is `renderSwaps` in `features/add-food/food-dialog.js`.
- **Gotchas:** order of ideas: same-menu replacements, lighter swaps, then additions that round out the meal.
