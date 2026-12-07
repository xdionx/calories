# Barcode scanner

Camera scanning from Add food. Uses the browser's `BarcodeDetector` when present, else the bundled ZXing (`vendor/zxing.min.js`, loaded lazily).

- **Files:** `scanner.js` (`startScanner`), `scanner.css`. Called from `startScanning`/`handleBarcode` in `core/app.js`; the lookup is `lookupBarcode` in `features/add-food/providers`.
- **Gotchas:** ZXing tries 0/90/±45° views per frame (upright cans failed with a horizontal-band crop). Camera needs HTTPS or localhost. The vendor script path is resolved with `import.meta.url`, so update it if this folder moves.
