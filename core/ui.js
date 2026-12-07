// Shared UI helpers and state used by every feature: DOM shortcuts, escaping,
// the toast, the small `ui` state object, and `hooks` (functions the app shell
// registers so features can call back into navigation without importing each other).
import * as store from './store.js';

export const $ = (sel, root = document) => root.querySelector(sel);

export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const round = (n) => Math.round(n || 0);

export const MACROS = [
  { key: 'protein', label: 'Protein', color: 'var(--protein)' },
  { key: 'carbs', label: 'Carbs', color: 'var(--carbs)' },
  { key: 'fat', label: 'Fat', color: 'var(--fat)' },
];

export function guessMeal() {
  const h = new Date().getHours();
  if (h < 10) return 'Breakfast';
  if (h < 15) return 'Lunch';
  if (h < 21) return 'Dinner';
  return 'Snacks';
}

export const ui = {
  date: store.todayKey(),
  view: 'today',
  addMeal: guessMeal(),
  addTab: 'search',
  microGroup: 'vitamin',
  trendDays: 7,
  restaurant: null,
  stopScan: null,
  searchAbort: null,
  foodCache: new Map(), // id → food, for list click handlers
};

let toastTimer;

// `action` ({ label, run }) adds a button, e.g. Undo.
export function toast(msg, action = null) {
  const t = $('#toast');
  t.textContent = msg;
  if (action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'toast-act';
    b.textContent = action.label;
    b.onclick = () => {
      t.classList.remove('show');
      action.run();
    };
    t.append(' ', b);
  }
  t.classList.toggle('actionable', !!action);
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), action ? 5000 : 2400);
}

export const fmt = (n) => round(n).toLocaleString();

export function dayLabel(key, opts = { weekday: 'short', month: 'short', day: 'numeric' }) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, opts);
}

export function timeAgo(d) {
  const s = Math.round((Date.now() - d) / 1000);
  if (s < 45) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

export function authStatus(sel, msg, kind = '') {
  const el = $(sel);
  el.textContent = msg;
  el.className = `status ${kind}`;
}

// Product photo (Open Food Facts gives one for most packaged foods), or a
// lettered placeholder for foods without one.
export const safeImage = (url) => (/^https:\/\/[^\s"'<>]+$/.test(url || '') ? url : '');

export function thumb(food, cls = '') {
  const url = safeImage(food.image);
  const letter = esc((food.name || '?').trim().charAt(0).toUpperCase());
  return url
    ? `<span class="thumb ${cls}" data-letter="${letter}"><img src="${esc(url)}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="thumb ${cls} none" data-letter="${letter}"></span>`;
}

// Filled in by core/app.js: showView, setDate, openFood, renderMealTabs, renderAddTab, renderMine, renderSettings.
export const hooks = {};
