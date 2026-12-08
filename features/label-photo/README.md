# Nutrition label photos (OCR)

Add food > Label: photo of a Nutrition Facts panel, read on-device, shown in the Create-a-food form for review.

- **Files:** `ocr.js` (lazy-loads Tesseract from `vendor/tesseract/`, about 7 MB, deliberately NOT in the service worker precache), `label.js` (`parseLabel`, `scoreReading`: pure logic, fixes OCR misreads), `label-photo.css`. UI glue is `label-ui.js` (`handleLabelPhoto`, `releaseOcrSoon`, `setPendingBarcode`).
- **Gotchas:** supplement panels (B vitamins, caffeine, extras go to food Notes). A barcode miss offers a label photo. `ocr.js` finds the engine files via `new URL('../../vendor/tesseract/', import.meta.url)`; keep the trailing slash.
