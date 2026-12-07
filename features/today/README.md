# Today (daily log, day navigation)

The home tab: calorie ring, macro bars, meal cards, micronutrient panel, burn/deficit card, weight, day switching.

- **Code:** no own module yet. It lives in `core/app.js` (the shell): `renderToday`, `renderDate`, `setDate`/`stepDay` (day stepper), `initDaySwipe`, `entryRow`, `macroBar`, `caffeineBar`, `renderMicros`, `renderWeight`/`openWeight`, `renderBalance`. Markup is in `index.html` (`#view-today`).
- **CSS:** `today.css` (also the Day stepper and day-change slide animation).
- **Design mockups:** `design/` (the three day-stepper options; the one-pill stepper was chosen).
- **Data:** log entries from `core/store.js` (`entry:<id>`), `weights`, `burn`.
- **Gotchas:** swipe right-to-left goes to the NEXT day (Dion's preference). A saved meal logged to a day shows as one group (`entry.group`). "Keep an eye on" is in `features/watch`, burn data in `features/garmin`.
