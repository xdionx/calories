// The food dialog: preview a food's nutrition, pick amount/unit/meal, add to the log or edit/delete an entry.
import { NUTRIENTS, formatAmount } from '../../core/nutrients.js';
import * as store from '../../core/store.js';
import { MEALS } from '../../core/store.js';
import { $, esc, round, ui, toast, hooks, MACROS, thumb } from '../../core/ui.js';
import { analyze } from '../swaps/swaps.js';
import { menuAlternatives } from '../swaps/swaps-menu.js';
import { sumNutrients, dayContext, ideaList, swapHtml } from '../swaps/swaps-ui.js';
import { LIMITS, foodFlags, foodStatus } from '../watch/watch.js';

export const dlg = { food: null, editing: null, meal: 'Breakfast' };

export function openFood(food, { entry = null, meal = ui.addMeal } = {}) {
  dlg.food = food;
  dlg.editing = entry;
  $('#fd-name').textContent = food.name;
  $('#fd-thumb').innerHTML = thumb(food, 'lg');
  $('#fd-note').textContent = food.note || '';
  $('#fd-meta').textContent = [food.brand, food.source, food.barcode ? `#${food.barcode}` : ''].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(' · ');
  $('#fd-unit').innerHTML = food.units.map((u, i) => `<option value="${i}">${esc(u.label)}</option>`).join('');
  dlg.meal = entry?.meal || meal;
  renderDialogMeals();
  $('#fd-unit').value = String(entry ? entry.unitIndex : food.defaultUnit || 0);
  $('#fd-qty').value = entry ? +entry.qty.toFixed(2) : (food.units[food.defaultUnit || 0].label === 'g' ? 100 : 1);
  $('#fd-delete').hidden = !entry;
  $('#fd-save').textContent = entry ? 'Save changes' : 'Add to log';
  $('.fd-more').open = false;
  $('#fd-swaps').hidden = true;
  updateFoodPreview();
  $('#food-dialog').showModal();
}

export function renderDialogMeals() {
  $('#fd-meal').innerHTML = MEALS.map((m) =>
    `<button type="button" role="tab" data-meal="${m}" aria-selected="${m === dlg.meal}" class="${m === dlg.meal ? 'active' : ''}">${m}</button>`).join('');
}

export function dialogQty() {
  const q = parseFloat($('#fd-qty').value);
  return Number.isFinite(q) && q >= 0 ? q : 0;
}

export function updateFoodPreview() {
  const food = dlg.food;
  if (!food) return;
  const unitIndex = +$('#fd-unit').value;
  const n = store.entryNutrients(food, unitIndex, dialogQty());
  $('#fd-kcal').textContent = round(n.kcal).toLocaleString();
  $('#fd-macros').innerHTML = MACROS.map((m) => `
    <div class="fd-macro" style="--c:${m.color}"><b>${formatAmount(n[m.key] || 0, 'g')}</b><span>${m.label}</span></div>`).join('');

  const limitKeys = new Set(LIMITS.map((l) => l.key));
  const flags = foodFlags(n);
  $('#fd-flags').hidden = !flags.length;
  $('#fd-flags').innerHTML = flags.map((f) => `<span class="fd-flag ${f.status}">${esc(f.label)} ${round(f.pct)}% of daily limit</span>`).join('');
  const groups = [['Details', 'detail'], ['Vitamins', 'vitamin'], ['Minerals', 'mineral'], ['Other', 'other']];
  let html = '';
  for (const [title, g] of groups) {
    const rows = NUTRIENTS.filter((x) => x.group === g && n[x.key] != null);
    if (!rows.length) continue;
    html += `<tr class="group"><td colspan="3">${title}</td></tr>`;
    html += rows.map((x) => `<tr class="${limitKeys.has(x.key) && x.dv ? 'fl-' + foodStatus((n[x.key] / x.dv) * 100) : ''}"><td>${x.label}</td><td>${formatAmount(n[x.key], x.unit)}</td><td>${x.dv ? `${round((n[x.key] / x.dv) * 100)}%` : ''}</td></tr>`).join('');
  }
  // The swap button only appears for heavier foods, and the ideas only show when asked for.
  const ideas = dlg.editing ? { flagged: false } : analyze(food, n, sumNutrients([...store.entriesFor(ui.date).filter((x) => x.meal === dlg.meal), { nutrients: n }]), dayContext(n), dlg.meal);
  $('#fd-swap-btn').hidden = !ideas.flagged;
  if (!ideas.flagged) $('#fd-swaps').hidden = true;
  if (!$('#fd-swaps').hidden) {
    renderSwaps(ideas, dlg.alts?.food === food ? dlg.alts.list : []);
    if (dlg.alts?.food !== food) {
      menuAlternatives(food, food.nutrients).then((list) => {
        dlg.alts = { food, list };
        if (dlg.food === food && !$('#fd-swaps').hidden && list.length) updateFoodPreview();
      });
    }
  }
  $('#fd-table').innerHTML = html || '<tr><td>No vitamin or mineral data for this food.</td></tr>';
}

function renderSwaps(a, alts = []) {
  dlg.swaps = ideaList(a, alts);
  $('#fd-swaps').innerHTML = swapHtml(a, alts, dlg.food);
}

export function saveFromDialog() {
  const unitIndex = +$('#fd-unit').value;
  const qty = dialogQty();
  const meal = dlg.meal;
  if (qty <= 0) return toast('Enter an amount above zero.');
  if (dlg.editing) {
    store.updateEntry(dlg.editing.date, dlg.editing.id, { unitIndex, qty, meal });
    toast('Updated');
  } else {
    store.addEntry({ date: ui.date, meal, food: dlg.food, unitIndex, qty });
    ui.addMeal = meal;
    hooks.renderMealTabs();
    toast(`Added to ${meal}`);
  }
  $('#food-dialog').close();
}

export function bindFoodDialog() {
  $('#fd-swap-btn').addEventListener('click', () => {
    const panel = $('#fd-swaps');
    panel.hidden = !panel.hidden;
    if (!panel.hidden) updateFoodPreview();
  });
  $('#fd-swaps').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-swap]');
    if (!b || dlg.editing) return;
    openFood(dlg.swaps[+b.dataset.swap], { meal: dlg.meal });
  });
  $('#fd-meal').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-meal]');
    if (!b) return;
    dlg.meal = b.dataset.meal;
    renderDialogMeals();
  });
  $('#fd-qty').oninput = updateFoodPreview;
  $('#fd-unit').onchange = () => {
    const unit = dlg.food.units[+$('#fd-unit').value];
    if (unit.label === 'g' && dialogQty() <= 10) $('#fd-qty').value = 100;
    else if (unit.label !== 'g' && dialogQty() >= 50) $('#fd-qty').value = 1;
    updateFoodPreview();
  };
  $('#fd-save').onclick = saveFromDialog;
  $('#fd-delete').onclick = () => {
    if (!dlg.editing) return;
    store.removeEntry(dlg.editing.date, dlg.editing.id);
    $('#food-dialog').close();
    toast('Removed');
  };
}
