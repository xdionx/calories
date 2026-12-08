// Create-a-food form (also the review screen after reading a label photo).
import { NUTRIENTS } from '../../core/nutrients.js';
import * as store from '../../core/store.js';
import { $, $$, esc, hooks } from '../../core/ui.js';
import { openFood } from './food-dialog.js';

export function openCustom({ title = 'Create a food', values = {}, fixed = [], estimated = [], warnings = [], serving = '', grams = null, perContainer = null, note = '', barcode = '' } = {}) {
  const form = $('#custom-form');
  form.reset();
  custom.grams = grams;
  custom.perContainer = perContainer;
  custom.barcode = barcode;
  form.elements.note.value = note;
  $('#custom-title').textContent = title;
  form.elements.serving.value = serving || '1 serving';
  $$('#custom-form label[data-field], #custom-form label.field-check, #custom-form label.field-est').forEach((l) => l.classList.remove('field-check', 'field-est'));
  let extra = false;
  for (const [k, v] of Object.entries(values)) {
    const input = form.elements[k];
    if (!input) continue;
    input.value = +(+v).toFixed(2);
    const label = input.closest('label');
    if (fixed.includes(k)) label.classList.add('field-check');
    if (estimated.includes(k)) label.classList.add('field-est');
    if (!CUSTOM_MAIN.includes(k)) extra = true;
  }
  const notes = [...warnings];
  if (fixed.length) notes.push('Fields outlined in orange were hard to read. Check them against the label.');
  if (estimated.length) notes.push('Dashed fields are rough: they were worked out from the label\'s % Daily Value.');
  const warn = $('#custom-warn');
  warn.innerHTML = notes.map((n) => `<p>${esc(n)}</p>`).join('');
  warn.hidden = !notes.length;
  $('#custom-more').open = extra;
  $('#custom-dialog').showModal();
  if (!form.elements.name.value) setTimeout(() => form.elements.name.focus(), 50);
}

const CUSTOM_MAIN = ['kcal', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium', 'satFat', 'caffeine'];

const custom = { grams: null, perContainer: null, barcode: '' };

function buildCustomExtras() {
  $('#custom-more-fields').innerHTML = NUTRIENTS.filter((n) => !CUSTOM_MAIN.includes(n.key)).map((n) =>
    `<label data-field="${n.key}">${esc(n.label)} (${esc(n.unit)}) <input name="${n.key}" type="number" step="any" min="0" inputmode="decimal"></label>`).join('');
}

/**
 * Opens the food form. With `values` (from a label photo) the fields are
 * filled in; `fixed` ones are marked "check me" and `estimated` ones are
 * marked as rough.
 */

export function saveCustomFood(form) {
  const data = Object.fromEntries(new FormData(form));
  const nutrients = {};
  for (const n of NUTRIENTS) {
    const v = data[n.key];
    if (v !== '' && v != null && Number.isFinite(parseFloat(v))) nutrients[n.key] = parseFloat(v);
  }
  const units = [{ label: data.serving.trim() || '1 serving', factor: 1 }];
  // Label photos know the serving's weight and how many servings are in the package.
  if (custom.grams > 0) units.push({ label: 'g', factor: 1 / custom.grams }, { label: '100 g', factor: 100 / custom.grams });
  if (custom.perContainer > 1) units.push({ label: `whole package (${custom.perContainer} servings)`, factor: custom.perContainer });
  const food = {
    id: `custom:${Date.now()}`,
    source: 'My food',
    name: data.name.trim(),
    brand: '',
    ...(custom.barcode ? { barcode: custom.barcode } : {}),
    ...(data.note.trim() ? { note: data.note.trim() } : {}),
    nutrients,
    units,
    defaultUnit: 0,
  };
  store.saveMyFood(food);
  form.reset();
  $('#custom-dialog').close();
  hooks.renderMine();
  openFood(food);
}

export function bindCustomFood() {
  buildCustomExtras();
  $('#new-food').onclick = () => openCustom();
  $('#custom-close').onclick = () => $('#custom-dialog').close();
  $('#custom-form').onsubmit = (e) => {
    e.preventDefault();
    saveCustomFood(e.target);
  };
}
