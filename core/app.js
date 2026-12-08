// App shell: wires the features together. Each screen's code lives in features/<name>/
// (see FEATURES.md). This file only owns navigation, shared event wiring and start-up.
import { scaleNutrients } from './nutrients.js';
import * as store from './store.js';
import { $, $$, ui, toast, hooks, thumb } from './ui.js';
import * as sync from '../features/accounts-sync/sync.js';
import { bindAccount, bindAccountEvents } from '../features/accounts-sync/account-ui.js';
import { renderAddTab, renderMealTabs, renderMine, bindAddFood } from '../features/add-food/add-food.js';
import { bindCustomFood } from '../features/add-food/custom-food.js';
import { openFood, bindFoodDialog } from '../features/add-food/food-dialog.js';
import * as garmin from '../features/garmin/garmin.js';
import { importBurnFromUrl, bindGarmin, bindGarminEvents } from '../features/garmin/garmin-ui.js';
import { bindGoals } from '../features/goals/goals-ui.js';
import { bindWeight } from '../features/goals/weight.js';
import * as targets from '../features/goals/targets.js';
import * as groceryUI from '../features/groceries/grocery-ui.js';
import { bindLabel } from '../features/label-photo/label-ui.js';
import * as recipeUI from '../features/recipes/recipe-ui.js';
import { bindRestaurants } from '../features/restaurants/restaurants-ui.js';
import * as mealsUI from '../features/saved-meals/meals-ui.js';
import { bindScanner, stopScanning } from '../features/scanner/scanner-ui.js';
import { showSettingsSection, renderSettings, bindSettings } from '../features/settings/settings.js';
import { bindSwapDialog } from '../features/swaps/swaps-ui.js';
import * as theme from '../features/theme/theme.js';
import { setDate, renderDate, renderToday, bindToday } from '../features/today/today.js';
import { bindDateDialog } from '../features/today/date-dialog.js';
import { renderTrends, bindTrends } from '../features/trends/trends-ui.js';

function showView(view, section = '') {
  if (ui.view === 'recipes' && view === 'recipes') return recipeUI.home();
  if (view === 'settings') showSettingsSection(section);
  if (ui.view === 'recipes' && view !== 'recipes' && !recipeUI.canLeave()) return;
  ui.view = view;
  $$('.view').forEach((v) => (v.hidden = v.dataset.view !== view));
  $$('.tabbar button').forEach((b) => b.classList.toggle('active', b.dataset.nav === view));
  if (view !== 'add') stopScanning();
  if (view === 'add') renderAddTab();
  if (view === 'trends') renderTrends();
  if (view === 'settings') renderSettings();
  if (view === 'recipes') recipeUI.render();
  if (view === 'groceries') groceryUI.render();
  document.querySelector('main').scrollTo({ top: 0 });
}

function bind() {
  bindToday();
  bindDateDialog();
  $$('.tabbar button').forEach((b) => (b.onclick = () => showView(b.dataset.nav)));
  bindSettings();
  bindAddFood();
  bindSwapDialog();
  bindScanner();
  bindRestaurants();
  bindCustomFood();
  bindLabel();
  bindFoodDialog();
  // Close sheets when tapping the backdrop
  for (const d of $$('dialog.sheet')) {
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
    });
  }

  bindGoals();
  bindWeight();
  bindGarmin();
  bindTrends();

  // iPhone Safari ignores user-scalable=no; block pinch zoom directly.
  ['gesturestart', 'gesturechange'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopScanning();
    else garmin.refreshAround(ui.date);
  });
}

store.subscribe((_state, source) => {
  renderToday();
  if (ui.view === 'trends') renderTrends();
  if (ui.view === 'add') {
    mealsUI.renderStrip();
    if (ui.addTab === 'mine') renderMine();
  }
  if (ui.view === 'recipes' && source === 'sync') recipeUI.refresh();
  // Goals or settings arriving from another device: refresh the form unless
  // the user is typing in it.
  const typing = document.activeElement?.matches('#goals-form input, #api-form input, #garmin-form input, #profile-form input, #profile-form select');
  if (ui.view === 'settings' && source === 'sync' && !typing) renderSettings();
  // Another device linked Garmin: start pulling here too.
  if (source === 'sync') garmin.refreshAround(ui.date);
});

bindAccountEvents();
bindGarminEvents();

Object.assign(hooks, { showView, setDate, openFood, renderMealTabs, renderAddTab, renderMine, renderSettings });

theme.apply();
theme.renderPicker($('#theme-grid'));
importBurnFromUrl();
// A photo that fails to load falls back to the lettered placeholder.
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG' && e.target.parentElement?.classList.contains('thumb')) {
    e.target.parentElement.classList.add('none');
    e.target.remove();
  }
}, true);

bind();
bindAccount();
recipeUI.init({ openFood, toast });
mealsUI.init({
  toast,
  thumb: (f) => thumb(f, 'sm'),
  getDate: () => ui.date,
  getView: () => ui.view,
  getAddMeal: () => ui.addMeal,
  setAddMeal: (m) => { ui.addMeal = m; },
  recipeFoods: () => recipeUI.recipeFoods(),
  renderToday,
});
groceryUI.init({ toast, goSettings: () => showView('settings', 'profile') });
sync.init();
renderDate();
renderToday();
garmin.refreshAround(ui.date);
targets.applyIfAuto();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service worker not registered', e));
}

// Exposed for debugging and for plugging in providers from the console.
window.fuelLog = { store, scaleNutrients };
