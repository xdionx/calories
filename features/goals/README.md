# Profile, goals, per-meal targets

- **Files:** `targets.js` (recommended calories/macros from profile, latest weight and 14-day average Garmin burn), `meal-targets.js` (gentle per-meal share of the daily goal), `goals.css` (weight, profile, meal targets).
- **UI:** Settings > Profile/Goals in `core/app.js` (`renderProfile`, `renderRecommend`, `renderMealForm`, `readProfileForm`).
- **Data:** `settings.profile` (shape in `core/store.js`), `goals`, `weight:<date>` (always kg).
- **Gotchas:** per-meal targets are a guide, going over is never styled as failure.
