# Today (daily log, day navigation)

The home tab: calorie ring, macro bars, meal cards, micronutrient panel, day switching.

- **Code:** `today.js` (`renderToday`, `renderDate`, `setDate`, `stepDay`, `initDaySwipe`, `renderMicros`, `bindToday`), `date-dialog.js` (the calendar behind the date pill; `bindDateDialog`).
- **Pieces drawn on Today but owned elsewhere:** weight card (`features/goals/weight.js`), deficit/surplus card and Garmin sync button (`features/garmin/garmin-ui.js`), "Keep an eye on" (`features/watch/watch-ui.js`), saved-meal extras on meal cards (`features/saved-meals`), swap icon (`features/swaps/swaps-ui.js`).
- **CSS:** `today.css` (also the day stepper and day-change slide animation). Markup is in `index.html` (`#view-today`, `#date-dialog`).
- **Design mockups:** `design/` (the three day-stepper options; the one-pill stepper was chosen).
- **Data:** log entries from `core/store.js` (`entry:<id>`), `weights`, `burn`.
- **Gotchas:** swipe right-to-left goes to the NEXT day (Dion's preference). A saved meal logged to a day shows as one group (`entry.group`). `setDate` is registered as `hooks.setDate` in `core/app.js` so other features (trends) can open a day.
