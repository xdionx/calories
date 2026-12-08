// Settings screen: the category list and one-category-at-a-time navigation, backup export/import,
// the API key form. The forms inside each category belong to goals, accounts-sync, garmin and theme.
import * as store from '../../core/store.js';
import * as sync from '../accounts-sync/sync.js';
import * as garmin from '../garmin/garmin.js';
import * as theme from '../theme/theme.js';
import * as mealTargets from '../goals/meal-targets.js';
import { $, $$, ui, toast } from '../../core/ui.js';
import { renderAccount } from '../accounts-sync/account-ui.js';
import { renderGarmin } from '../garmin/garmin-ui.js';
import { renderMealForm, updateGoalCheck, renderProfile } from '../goals/goals-ui.js';

export function showSettingsSection(section) {
  const open = SETTINGS_SECTIONS.includes(section) ? section : '';
  ui.settingsSection = open;
  $('#settings-home').hidden = Boolean(open);
  $('#build-line').hidden = Boolean(open);
  $('#settings-back').hidden = !open;
  $$('#view-settings .settings-section').forEach((el) => (el.hidden = el.dataset.section !== open));
  if (!open) renderSettingsSummary();
  document.querySelector('main').scrollTo({ top: 0 });
}

export function renderSettings() {
  renderSettingsSummary();
  const { goals, settings } = store.getState();
  const gf = $('#goals-form');
  for (const k of ['kcal', 'protein', 'carbs', 'fat']) gf.elements[k].value = goals[k];
  gf.elements.restingKcal.value = goals.restingKcal || '';
  $('#api-form').elements.usdaApiKey.value = settings.usdaApiKey || '';
  updateGoalCheck();
  renderMealForm();
  renderAccount();
  renderGarmin();
  renderProfile();
}

const SETTINGS_SECTIONS = ['profile', 'goals', 'display', 'apis'];

// Swiping right from the left edge of the screen inside a Settings category
// goes back to the category list, like the back gesture in phone apps.
function initSettingsSwipeBack() {
  const view = document;
  const EDGE = 32;
  let start = null;
  view.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    start = e.touches.length === 1 && ui.view === 'settings' && ui.settingsSection && t.clientX <= EDGE ? { x: t.clientX, y: t.clientY } : null;
  }, { passive: true });
  view.addEventListener('touchmove', (e) => {
    if (!start) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = Math.abs(t.clientY - start.y);
    if (dy > 40 && dy > dx) start = null; // a scroll, not a swipe
    else if (dx > 70 && dx > dy * 1.5) {
      start = null;
      showSettingsSection('');
    }
  }, { passive: true });
  view.addEventListener('touchend', () => (start = null), { passive: true });
  view.addEventListener('touchcancel', () => (start = null), { passive: true });
}

function renderSettingsSummary() {
  const b = window.FUEL_BUILD;
  $('#build-line').textContent = b ? `Fuel Log build ${b.n} (${b.sha})` : '';
  const { goals, settings } = store.getState();
  const a = sync.getAccount();
  const set = (k, t) => { const el = $(`[data-summary="${k}"]`); if (el) el.textContent = t; };
  set('profile', a.user ? `Signed in as ${a.user.email || 'you'}` : 'Account, body details, backup');
  set('goals', `${Math.round(goals.kcal || 0).toLocaleString()} kcal · ${Math.round(goals.protein || 0)}P ${Math.round(goals.carbs || 0)}C ${Math.round(goals.fat || 0)}F${mealTargets.enabled(settings) ? ' · meal targets on' : ''}`);
  const t = theme.THEMES.find((x) => x.id === theme.current()) || theme.THEMES[0];
  set('display', `Look: ${t.name}`);
  set('apis', `Garmin ${garmin.hasKey() ? 'connected' : 'not set up'} · USDA ${settings.usdaApiKey ? 'your key' : 'demo key'}`);
}

export function bindSettings() {
  $$('#settings-home .cat-row').forEach((b) => (b.onclick = () => showSettingsSection(b.dataset.section)));
  $('#settings-back').onclick = () => showSettingsSection('');
  initSettingsSwipeBack();

  $('#api-form').onsubmit = (e) => {
    e.preventDefault();
    store.setSettings({ usdaApiKey: e.target.elements.usdaApiKey.value.trim() });
    toast('Saved');
  };
  $('#export-btn').onclick = () => {
    const blob = new Blob([store.exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fuel-log-backup-${store.todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#import-file').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      store.importData(await file.text());
      toast('Backup restored');
      renderSettings();
    } catch (err) {
      toast(err.message);
    }
    e.target.value = '';
  };

}
