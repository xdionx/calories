// Today: calorie ring, meal cards, day stepper and swipe, micronutrient panel.
// See README.md in this folder.
import { NUTRIENTS, NUTRIENT_MAP, formatAmount } from '../../core/nutrients.js';
import * as store from '../../core/store.js';
import { MEALS } from '../../core/store.js';
import { $, $$, esc, round, ui, hooks, MACROS, thumb } from '../../core/ui.js';
import * as mealTargets from '../goals/meal-targets.js';
import * as mealsUI from '../saved-meals/meals-ui.js';
import { analyze } from '../swaps/swaps.js';
import { mealSum, openEntrySwaps } from '../swaps/swaps-ui.js';
import { openFood } from '../add-food/food-dialog.js';
import { renderTrends } from '../trends/trends-ui.js';
import { renderWatch } from '../watch/watch-ui.js';
import { renderBalance, renderGarminSync } from '../garmin/garmin-ui.js';
import { renderWeight } from '../goals/weight.js';
import * as garmin from '../garmin/garmin.js';

export function setDate(key) {
  ui.date = key;
  renderDate();
  renderToday();
  if (ui.view === 'trends') renderTrends();
  garmin.refreshAround(key);
}

// Move one day back (-1) or forward (1). Today slides in from the right (from = 1) or the left (from = -1);
// arrows default to the side of the arrow, swipes follow the finger.
export function stepDay(dir, from = dir) {
  setDate(store.shiftDate(ui.date, dir));
  const v = $('#view-today');
  v.classList.remove('day-next', 'day-prev');
  void v.offsetWidth; // restart the animation on quick repeats
  v.addEventListener('animationend', () => v.classList.remove('day-next', 'day-prev'), { once: true });
  v.classList.add(from > 0 ? 'day-next' : 'day-prev');
}

// On Today, swiping anywhere changes the day: right to left goes to the next day,
// left to right goes to the previous day. Touches that start on something that scrolls
// sideways, or on a form control, are left alone.
export function initDaySwipe() {
  let start = null;
  const sideScroller = (el) => {
    for (; el && el !== document.body; el = el.parentElement) {
      if (el.matches('input, textarea, select, [contenteditable]')) return true;
      if (el.scrollWidth > el.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
    }
    return false;
  };
  document.addEventListener('touchstart', (e) => {
    start = null;
    if (e.touches.length !== 1 || ui.view !== 'today' || document.querySelector('dialog[open]')) return;
    if (sideScroller(e.target)) return;
    const t = e.touches[0];
    start = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!start) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = Math.abs(t.clientY - start.y);
    if (dy > 30 && dy > Math.abs(dx)) start = null; // a scroll, not a swipe
    else if (Math.abs(dx) > 70 && Math.abs(dx) > dy * 1.5) {
      start = null;
      // Finger moving left = next day, moving right = previous day; the page follows the finger.
      stepDay(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
  document.addEventListener('touchend', () => (start = null), { passive: true });
  document.addEventListener('touchcancel', () => (start = null), { passive: true });
}

export function renderDate() {
  const today = store.todayKey();
  let label;
  if (ui.date === today) label = 'Today';
  else if (ui.date === store.shiftDate(today, -1)) label = 'Yesterday';
  else if (ui.date === store.shiftDate(today, 1)) label = 'Tomorrow';
  else {
    const [y, m, d] = ui.date.split('-').map(Number);
    label = new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }
  $('#date-label').textContent = label;
}

export function renderToday() {
  const { goals } = store.getState();
  const totals = store.totalsFor(ui.date);
  const eaten = totals.kcal || 0;
  const left = goals.kcal - eaten;

  $('#kcal-goal').textContent = round(goals.kcal).toLocaleString();
  $('#kcal-eaten').textContent = round(eaten).toLocaleString();
  $('#kcal-left').textContent = Math.abs(round(left)).toLocaleString();
  $('#kcal-left-label').textContent = left >= 0 ? 'kcal left' : 'kcal over';

  const circ = 2 * Math.PI * 52;
  const pct = goals.kcal > 0 ? Math.min(eaten / goals.kcal, 1) : 0;
  const ring = $('#ring-fill');
  ring.style.strokeDasharray = `${circ}`;
  ring.style.strokeDashoffset = `${circ * (1 - pct)}`;
  ring.classList.toggle('over', left < 0);
  renderGarminSync();

  $('#macro-bars').innerHTML = MACROS.map((m) => macroBar(m, totals[m.key] || 0, goals[m.key])).join('') + caffeineBar(totals.caffeine);

  const entries = store.entriesFor(ui.date);
  $('#meals').innerHTML = MEALS.map((meal) => {
    const list = entries.filter((e) => e.meal === meal);
    const kcal = list.reduce((s, e) => s + (e.nutrients.kcal || 0), 0);
    const settings = store.getState().settings;
    const target = mealTargets.enabled(settings) ? mealTargets.targetFor(meal, goals.kcal, settings) : 0;
    const ms = mealTargets.status(kcal, target, meal);
    const extra = mealsUI.cardExtras(meal, list);
    return `
      <div class="card meal">
        <div class="card-head"><h2>${meal}</h2><span class="meal-kcal">${round(kcal).toLocaleString()}${target ? ` / ${target.toLocaleString()}` : ''} kcal</span></div>
        ${ms ? `<div class="meal-target ${ms.state}"><div class="bar"><i style="width:${Math.min(ms.pct, 1) * 100}%"></i></div><small>${esc(ms.text)}</small></div>` : ''}
        ${list.length ? mealsUI.entriesHtml(list, (e) => entryRow(e, mealSum(list))) : extra.top || '<div class="empty">Nothing logged yet.</div>'}
        <div class="meal-btns"><button class="btn small add-to-meal" data-add-meal="${meal}">+ Add food</button>${extra.button}</div>
      </div>`;
  }).join('');

  renderWatch(totals, entries.length > 0);
  renderMicros(totals);
  renderBalance();
  renderWeight();
}

export function renderMicros(totals = store.totalsFor(ui.date)) {
  const list = NUTRIENTS.filter((n) => n.group === ui.microGroup);
  $('#micro-list').innerHTML = list.map((n) => {
    const v = totals[n.key];
    const pct = n.dv && v != null ? (v / n.dv) * 100 : null;
    const limitNutrient = ['sodium', 'satFat', 'addedSugar', 'cholesterol'].includes(n.key);
    const color = limitNutrient && pct > 100 ? 'var(--over)' : 'var(--accent)';
    return `
      <div class="micro-row">
        <span>${n.label}</span>
        <span class="amt">${v != null ? formatAmount(v, n.unit) : '–'}</span>
        <span class="pct ${limitNutrient && pct != null ? dayStatus2(pct) : ''}">${pct != null ? `${round(pct)}%` : ''}</span>
        <div class="bar"><i style="width:${Math.min(pct || 0, 100)}%;background:${limitNutrient && pct >= 75 && pct <= 100 ? 'var(--warn)' : color}"></i></div>
      </div>`;
  }).join('');
  $$('#micro-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.group === ui.microGroup));
}

// Shown when something logged that day reports caffeine.
function caffeineBar(mg) {
  if (mg == null) return '';
  const limit = NUTRIENT_MAP.caffeine.dv;
  const pct = (mg / limit) * 100;
  return `
    <div class="macro-row caffeine-row">
      <div class="lbl"><span>Caffeine</span><b>${round(mg)} / ${limit} mg</b></div>
      <div class="bar"><i style="width:${Math.min(pct, 100)}%;background:var(--caffeine)" class="${pct > 100 ? 'over' : ''}"></i></div>
    </div>`;
}

function macroBar(m, value, goal) {
  const pct = goal > 0 ? (value / goal) * 100 : 0;
  return `
    <div class="macro-row">
      <div class="lbl"><span>${m.label}</span><b>${round(value)} / ${round(goal)} g</b></div>
      <div class="bar"><i style="width:${Math.min(pct, 100)}%;background:${m.color}" class="${pct > 110 ? 'over' : ''}"></i></div>
    </div>`;
}

function unitText(entry) {
  const unit = entry.food.units[entry.unitIndex] || entry.food.units[0];
  const qty = +entry.qty.toFixed(2);
  if (unit.label === 'g') return `${qty} g`;
  return qty === 1 ? unit.label : `${qty} × ${unit.label}`;
}

function entryRow(e, meal) {
  return `
    <div class="entry" data-entry="${e.id}">
      ${thumb(e.food, 'sm')}
      <div class="info">
        <div class="name">${esc(e.food.name)}</div>
        <div class="sub">${esc(e.food.brand ? `${e.food.brand} · ` : '')}${esc(unitText(e))}</div>
      </div>
      ${analyze(e.food, e.nutrients, meal, null, e.meal).flagged ? `<button type="button" class="swap-ico" data-swap-entry="${e.id}" aria-label="Healthier ideas for ${esc(e.food.name)}" title="Healthier ideas"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-5 6-8 10-10"/></svg></button>` : ''}
      <div class="kcal">${round(e.nutrients.kcal)}</div>
    </div>`;
}

const dayStatus2 = (pct) => (pct > 100 ? 'over' : pct >= 75 ? 'warn' : '');

export function bindToday() {
  $('#prev-day').onclick = () => stepDay(-1);
  $('#next-day').onclick = () => stepDay(1);
  $('#date-label').onclick = () => setDate(store.todayKey());
  initDaySwipe();

  $('#meals').addEventListener('click', (e) => {
    const add = e.target.closest('[data-add-meal]');
    if (add) {
      ui.addMeal = add.dataset.addMeal;
      return hooks.showView('add');
    }
    const ico = e.target.closest('[data-swap-entry]');
    if (ico) {
      const entry = store.entriesFor(ui.date).find((x) => x.id === ico.dataset.swapEntry);
      if (entry) openEntrySwaps(entry);
      return;
    }
    const row = e.target.closest('[data-entry]');
    if (row) {
      const entry = store.entriesFor(ui.date).find((x) => x.id === row.dataset.entry);
      if (entry) openFood(entry.food, { entry });
    }
  });

  $('#micro-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-group]');
    if (!b) return;
    ui.microGroup = b.dataset.group;
    renderMicros();
  });
}
