// Offline support: the app shell is cached; food database calls always go to
// the network (and fail gracefully when offline).
// The test site (/calories/test/) runs its own copy of this worker on the
// same domain, so it keeps a separately named cache and each copy only clears
// out its own old caches.
const TEST = self.registration.scope.includes('/test/');
const CACHE = (TEST ? 'fuel-log-test-' : 'fuel-log-') + 'v56';
const mine = (k) => TEST ? k.startsWith('fuel-log-test-') : !k.startsWith('fuel-log-test-');
const SHELL = [
  './', 'index.html', 'env.js', 'core/env-boot.js', 'core/base.css', 'features/today/today.css', 'features/add-food/add-food.css', 'features/scanner/scanner.css', 'features/restaurants/restaurants.css', 'features/trends/trends.css', 'features/settings/settings.css', 'features/accounts-sync/accounts-sync.css', 'features/garmin/garmin.css', 'features/recipes/recipes.css', 'features/goals/goals.css', 'features/label-photo/label-photo.css', 'features/swaps/swaps.css', 'features/groceries/groceries.css', 'features/watch/watch.css', 'features/saved-meals/saved-meals.css', 'features/theme/theme.css', 'features/theme/theme.js', 'features/goals/meal-targets.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'favicon.ico',
  'core/app.js', 'core/store.js', 'features/accounts-sync/sync.js', 'features/garmin/garmin.js', 'features/goals/targets.js', 'features/trends/trends.js', 'core/config.js', 'core/nutrients.js', 'features/scanner/scanner.js',
  'features/recipes/recipes.js', 'features/recipes/recipe-ui.js', 'features/label-photo/label.js', 'features/label-photo/ocr.js', 'features/swaps/swaps.js', 'features/swaps/swaps-menu.js', 'features/watch/watch.js', 'features/recipes/recipe-share.js', 'features/groceries/groceries.js', 'features/groceries/household.js', 'features/groceries/grocery-ui.js', 'features/saved-meals/meals-ui.js',
  'features/add-food/providers/index.js', 'features/add-food/providers/openfoodfacts.js', 'features/add-food/providers/usda.js',
  'features/restaurants/index.js', 'features/restaurants/chickfila.js', 'features/restaurants/fastfood.js', 'features/restaurants/provider.js', 'features/restaurants/sample-menus.js',
  'features/restaurants/dominos.js', 'features/restaurants/jimmyjohns.js', 'features/restaurants/jurassictacos.js', 'features/restaurants/littlecaesars.js', 'features/restaurants/mobettahs.js', 'features/restaurants/raisingcanes.js', 'features/restaurants/zupas.js', 'features/restaurants/burgerking.js', 'features/restaurants/arbys.js', 'features/restaurants/sonic.js', 'features/restaurants/dairyqueen.js', 'features/restaurants/subway.js', 'features/restaurants/kfc.js', 'features/restaurants/pandaexpress.js',
  'core/ui.js', 'features/accounts-sync/account-ui.js', 'features/add-food/add-food.js',
  'features/add-food/custom-food.js', 'features/add-food/food-dialog.js', 'features/add-food/food-row.js',
  'features/garmin/garmin-ui.js', 'features/goals/goals-ui.js', 'features/goals/weight.js',
  'features/label-photo/label-ui.js', 'features/restaurants/restaurants-ui.js', 'features/scanner/scanner-ui.js',
  'features/settings/settings.js', 'features/swaps/swaps-ui.js', 'features/today/date-dialog.js',
  'features/today/today.js', 'features/trends/trends-ui.js', 'features/watch/watch-ui.js',
  'vendor/zxing.min.js', 'vendor/supabase.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && mine(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Network first so updates show up, cache as fallback for offline.
  e.respondWith(
    // no-cache: always check with the server, so a phone never mixes a
    // fresh page with older scripts from the browser's HTTP cache.
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
