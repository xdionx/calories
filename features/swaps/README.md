# Healthier ideas (swaps)

Shown only when the lightbulb/ideas icon is tapped on a logged food.

- **Files:** `swaps.js` (`analyze`: flags sugar/sat fat/cholesterol/sodium bias, suggests fixes; pure logic), `swaps-menu.js` (like-for-like swaps from the same restaurant's menu, uses `features/restaurants`), `swaps.css`. UI: `renderSwaps`, `openEntrySwaps`, `swapHtml` in `core/app.js`.
- **Gotchas:** order of ideas: same-menu replacements, lighter swaps, then additions that round out the meal.
