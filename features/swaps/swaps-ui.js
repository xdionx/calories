// Healthier-ideas UI: the ideas list, and the dialog opened from the swap icon on a Today entry.
import * as store from '../../core/store.js';
import { $, esc, ui, hooks } from '../../core/ui.js';
import { analyze } from './swaps.js';
import { menuAlternatives, isRestaurantFood } from './swaps-menu.js';

export const sumNutrients = (list) => list.reduce((t, e) => ({ kcal: t.kcal + (e.nutrients.kcal || 0), protein: t.protein + (e.nutrients.protein || 0), fiber: t.fiber + (e.nutrients.fiber || 0) }), { kcal: 0, protein: 0, fiber: 0 });

export const mealSum = sumNutrients;

// Today so far (plus the food being looked at, if it isn't logged yet) against the goals.
export function dayContext(extra = null) {
  const { goals } = store.getState();
  const t = store.totalsFor(ui.date);
  const add = (k) => (t[k] || 0) + (extra ? extra[k] || 0 : 0);
  return { kcal: add('kcal'), kcalGoal: goals.kcal, protein: add('protein'), proteinGoal: goals.protein, fiber: add('fiber'), fiberGoal: 28 };
}

// Ideas panel, in order: same-menu replacements, lighter swaps, then additions that round out the meal.
// `alts` are the like-for-like items from the same restaurant's menu (loaded separately).
export const ideaList = (a, alts = []) => [...alts, ...a.swaps, ...a.adds];

export function swapHtml(a, alts = [], food = null) {
  let html = '';
  const outside = food && isRestaurantFood(food);
  if (alts.length) html += `<p class="muted small">Same menu, a lighter pick next time:</p>${ideaButtons(alts, 0)}`;
  if (a.swaps.length || (a.concerns.length && !alts.length)) {
    const lead = a.concerns.length
      ? `This one leans on ${esc(joinWords(a.concerns))}.`
      : 'Big for what it gives you in protein and fiber.';
    const tail = a.swaps.length ? (outside ? ' Or skip the drive-through, something to make or order instead:' : ' Similar, but lighter:') : " I don't have a simple swap that cuts it much.";
    html += `<p class="muted small">${lead}${tail}</p>${ideaButtons(a.swaps, alts.length)}`;
  }
  if (a.adds.length) html += `<p class="muted small">${esc([...a.notes, a.gaps.length ? `Light on ${joinWords(a.gaps)}. Add one of these:` : 'Round it out:'].join(' '))}</p>${ideaButtons(a.adds, alts.length + a.swaps.length)}`;
  return html || '<p class="muted small">This looks fine as it is.</p>';
}

export async function openEntrySwaps(entry) {
  const a = analyze(entry.food, entry.nutrients, mealSum(store.entriesFor(ui.date).filter((x) => x.meal === entry.meal)), dayContext(), entry.meal);
  swapDlg.swaps = ideaList(a);
  swapDlg.meal = entry.meal;
  $('#sw-title').textContent = entry.food.name;
  $('#sw-body').innerHTML = swapHtml(a, [], entry.food);
  $('#swap-dialog').showModal();
  const alts = await menuAlternatives(entry.food, entry.food.nutrients);
  if (alts.length && swapDlg.meal === entry.meal && $('#sw-title').textContent === entry.food.name && $('#swap-dialog').open) {
    swapDlg.swaps = ideaList(a, alts);
    $('#sw-body').innerHTML = swapHtml(a, alts, entry.food);
  }
}

const ideaButtons = (list, offset) => list.map((f, i) => `
    <button type="button" class="swap-item" data-swap="${offset + i}">
      <span><b>${esc(f.name)}</b><small>${esc(f.units[0].label)} · ${Math.round(f.nutrients.kcal)} kcal</small></span>
      <span class="swap-kcal swap-gain">${esc(f.gain.split(' · ').join('\n'))}</span></button>`).join('');

const joinWords = (w) => (w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w[w.length - 1] : w[0] || '');

// From the Today list: ideas for something already logged, shown only when its icon is tapped.
const swapDlg = { swaps: [], meal: null };

export function bindSwapDialog() {
  $('#sw-close').addEventListener('click', () => $('#swap-dialog').close());
  $('#sw-body').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-swap]');
    if (!b) return;
    $('#swap-dialog').close();
    hooks.openFood(swapDlg.swaps[+b.dataset.swap], { meal: swapDlg.meal });
  });
}
