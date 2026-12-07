// Garmin and calories-burned UI: the deficit/surplus card, Garmin settings and sync button,
// the burned-calories dialog, and the Apple Health link import.
import * as store from '../../core/store.js';
import * as sync from '../accounts-sync/sync.js';
import * as garmin from './garmin.js';
import * as targets from '../goals/targets.js';
import { $, esc, round, fmt, ui, toast, dayLabel, timeAgo, authStatus } from '../../core/ui.js';
import { renderRecommend } from '../goals/goals-ui.js';

export function renderBalance() {
  const card = $('#balance-card');
  const bal = store.balanceFor(ui.date);
  const isToday = ui.date === store.todayKey();
  if (!bal) {
    const hint = garmin.hasKey()
      ? garmin.status.state === 'syncing' ? 'Getting calories burned from Garmin…' : 'No calories burned from Garmin for this day yet.'
      : 'Connect Garmin in Settings, or type in calories burned, to see your deficit or surplus.';
    card.innerHTML = `
      <div class="card-head"><h2>Deficit or surplus</h2></div>
      <div class="bal-empty"><p class="muted small">${esc(hint)}</p><button class="btn small" data-burn-edit>Add burned</button></div>`;
    return;
  }
  const surplus = bal.net > 0;
  const label = Math.abs(bal.net) < 1 ? 'balanced' : surplus ? 'surplus' : 'deficit';
  const src = { garmin: 'Garmin', manual: 'entered by you', health: 'Apple Health' }[bal.source] || bal.source;
  const restingNote = bal.restingFromGoal
    ? bal.resting ? `resting ${fmt(bal.resting)} from your goal` : 'no resting burn yet: set it in Settings → Daily goals'
    : `resting ${fmt(bal.resting)}`;
  card.innerHTML = `
    <div class="card-head"><h2>Deficit or surplus${isToday ? ' so far' : ''}</h2><button class="btn ghost small" data-burn-edit>Edit</button></div>
    <div class="bal-eq">
      <div><b>${fmt(bal.eaten)}</b><span>eaten</span></div>
      <div class="op">−</div>
      <div><b>${fmt(bal.burned)}</b><span>burned</span></div>
      <div class="op">=</div>
      <div class="net ${surplus ? 'surplus' : ''}"><b>${fmt(Math.abs(bal.net))}</b><span>kcal ${label}</span></div>
    </div>
    <div class="bal-split">Active ${fmt(bal.active)} + ${esc(restingNote)} · ${esc(src)}</div>`;
}

export const burnDlg = { date: null };

export function openBurn(date = ui.date) {
  burnDlg.date = date;
  const b = store.burnFor(date);
  const f = $('#burn-form').elements;
  f.active.value = b ? b.active : '';
  f.resting.value = b?.resting ?? '';
  const [y, m, d] = date.split('-').map(Number);
  $('#burn-date').textContent = new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }) +
    (b?.source === 'garmin' ? ' · from Garmin. Saving here stops Garmin updating this day.' : '');
  $('#burn-clear').hidden = !b;
  $('#burn-dialog').showModal();
}

export function renderGarmin() {
  const form = $('#garmin-form');
  const has = garmin.hasKey();
  const signedIn = Boolean(sync.getAccount().user);
  form.elements.garminKey.placeholder = has ? 'Key saved to your account' : 'Paste key';
  $('#garmin-pull').disabled = !has || !signedIn || garmin.status.state === 'syncing';
  $('#garmin-forget').hidden = !has;
  const st = garmin.status;
  let msg = '';
  let kind = '';
  if (!signedIn) msg = 'Sign in under Settings › Profile to use Garmin.';
  else if (st.state === 'syncing') msg = 'Getting calories from Garmin…';
  else if (st.state === 'error') [msg, kind] = [st.message, 'error'];
  else if (garmin.localOnly()) [msg, kind] = [`Your key is saved only on this device, so your other devices can't use it. Paste it again and tap Save key. (${garmin.localOnly()})`, 'error'];
  else if (has && garmin.lastPulled()) [msg, kind] = [`Last pulled from Garmin ${timeAgo(new Date(garmin.lastPulled()))}.`, 'ok'];
  else if (has) msg = 'Key saved. Tap "Pull last 14 days" to fetch.';
  authStatus('#garmin-status', msg, kind);
}

// Sync button under the ring on Today: only there when Garmin is connected
// (key saved and signed in). Pulls the day being viewed, whichever it is.
export function renderGarminSync() {
  const btn = $('#garmin-sync');
  const show = garmin.hasKey() && Boolean(sync.getAccount().user);
  btn.hidden = !show;
  if (!show) return;
  const syncing = garmin.status.state === 'syncing';
  const future = ui.date > store.todayKey();
  btn.disabled = syncing || future;
  btn.classList.toggle('syncing', syncing);
  btn.querySelector('span').textContent = syncing ? 'Syncing…' : 'Garmin';
  const day = ui.date === store.todayKey() ? 'today' : dayLabel(ui.date);
  const label = future ? "Garmin can't sync a day that hasn't happened yet" : `Sync Garmin for ${day}`;
  btn.title = label;
  btn.setAttribute('aria-label', label);
}

export async function syncGarminDay() {
  const date = ui.date;
  if (date > store.todayKey()) return;
  const day = date === store.todayKey() ? 'today' : dayLabel(date);
  try {
    const r = await garmin.pull(date, date);
    if (!r.days) return toast(`Garmin had no calories for ${day} yet`);
    const kept = store.burnFor(date)?.source === 'manual' ? ' (kept the calories burned you typed in)' : '';
    toast(`Synced Garmin for ${day}${kept}`);
  } catch (e) {
    toast(e.message);
  }
}

export async function pullGarmin(days = 14) {
  const end = store.todayKey();
  try {
    const r = await garmin.pull(store.shiftDate(end, -(days - 1)), end);
    const w = r.weights ? `, ${r.weights} weigh-in${r.weights > 1 ? 's' : ''}` : '';
    toast(r.days ? `Garmin: ${r.days} day${r.days > 1 ? 's' : ''} of calories${w}` : 'Garmin had no calories for those days');
  } catch (e) {
    toast(e.message);
  }
}

// Apple Health / Shortcuts: opening
//   …/calories/?burn=2026-11-09&active=650&resting=1720
// saves that day's calories burned. See README.md.
export function importBurnFromUrl() {
  const q = new URLSearchParams(location.search);
  if (!q.has('burn')) return;
  const date = q.get('burn') || store.todayKey();
  const active = parseFloat(q.get('active'));
  if (/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(active)) {
    const resting = parseFloat(q.get('resting'));
    store.setBurn(date, { active, resting: Number.isFinite(resting) ? resting : null, source: q.get('source') === 'manual' ? 'manual' : 'health' });
    ui.date = date;
    setTimeout(() => toast(`Saved ${round(active)} active kcal for ${date === store.todayKey() ? 'today' : date}`), 300);
  }
  history.replaceState(null, '', location.pathname + location.hash);
}

export function bindGarmin() {
  $('#garmin-form').onsubmit = async (e) => {
    e.preventDefault();
    const input = e.target.elements.garminKey;
    const key = input.value.trim();
    if (!key) return toast('Paste your Garmin Personal API key first.');
    if (!sync.getAccount().user) return toast('Sign in first (Settings → Account).');
    authStatus('#garmin-status', 'Checking the key with Garmin…');
    try {
      await garmin.saveKey(key);
      input.value = '';
      toast('Garmin key saved to your account');
      renderGarmin();
      pullGarmin();
    } catch (err) {
      authStatus('#garmin-status', err.message, 'error');
    }
  };
  $('#garmin-pull').onclick = () => pullGarmin();
  $('#garmin-sync').onclick = syncGarminDay;
  $('#garmin-forget').onclick = async () => {
    if (!confirm('Remove the Garmin key from your account? Every device stops pulling from Garmin. Calories already pulled stay in your log.')) return;
    try {
      await garmin.removeKey();
      toast('Garmin key removed');
    } catch (err) {
      toast(err.message);
    }
    renderGarmin();
  };

  $('#balance-card').addEventListener('click', (e) => {
    if (e.target.closest('[data-burn-edit]')) openBurn();
  });
  $('#burn-close').onclick = () => $('#burn-dialog').close();
  $('#burn-form').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    store.setBurn(burnDlg.date, { active: f.active.value, resting: f.resting.value, source: 'manual' });
    $('#burn-dialog').close();
    toast('Saved');
  };
  $('#burn-clear').onclick = () => {
    store.removeBurn(burnDlg.date);
    $('#burn-dialog').close();
    toast(garmin.hasKey() ? 'Cleared. Garmin will fill it in again on its next pull.' : 'Cleared');
    // Let Garmin re-fill a day the user cleared.
    garmin.forgetPulled(burnDlg.date);
    garmin.refreshAround(burnDlg.date);
  };

}

export function bindGarminEvents() {
garmin.onChange((st) => {
  // New Garmin calories or weight can move the recommended goals.
  if (st.state === 'ok') targets.applyIfAuto();
  if (ui.view === 'settings') {
    renderGarmin();
    renderRecommend();
  }
  if (ui.view === 'today') renderBalance();
  renderGarminSync();
});
}
