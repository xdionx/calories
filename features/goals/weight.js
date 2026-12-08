// Body weight on Today: the card and the log-weight dialog.
import * as store from '../../core/store.js';
import * as targets from './targets.js';
import { $, esc, ui, toast, dayLabel } from '../../core/ui.js';

export const fmtWeight = (kg) => `${(Math.round(targets.kgToDisplay(kg) * 10) / 10).toLocaleString()} ${targets.weightUnit()}`;

export function renderWeight() {
  const w = store.weightFor(ui.date);
  const last = w || store.latestWeight(ui.date);
  const card = $('#weight-card');
  if (w) {
    card.innerHTML = `<div class="w-main"><span class="muted small">Weight</span><b>${fmtWeight(w.kg)}</b>
      <span class="muted small">${w.source === 'garmin' ? 'from Garmin' : 'entered by you'}</span></div>
      <button class="btn ghost small" data-weight-edit>Edit</button>`;
  } else {
    card.innerHTML = `<div class="w-main"><span class="muted small">Weight</span>
      <span class="muted small">${last ? `last ${fmtWeight(last.kg)} on ${esc(dayLabel(last.date, { month: 'short', day: 'numeric' }))}` : 'not logged yet'}</span></div>
      <button class="btn small" data-weight-edit>+ Log weight</button>`;
  }
}

export const weightDlg = { date: null };

export function openWeight(date = ui.date) {
  weightDlg.date = date;
  const w = store.weightFor(date);
  const prev = w || store.latestWeight(date);
  const f = $('#weight-form').elements;
  $('#weight-label').textContent = `Weight (${targets.weightUnit()})`;
  f.weight.value = w ? (Math.round(targets.kgToDisplay(w.kg) * 10) / 10) : '';
  f.weight.placeholder = prev ? String(Math.round(targets.kgToDisplay(prev.kg) * 10) / 10) : '';
  $('#weight-date').textContent = dayLabel(date, { weekday: 'long', month: 'short', day: 'numeric' }) +
    (w?.source === 'garmin' ? ' · from Garmin. Garmin will replace a typed weight if it has one for this day.' : '');
  $('#weight-clear').hidden = !w;
  $('#weight-dialog').showModal();
  f.weight.focus();
}

export function bindWeight() {
  $('#weight-card').addEventListener('click', (e) => {
    if (e.target.closest('[data-weight-edit]')) openWeight();
  });
  $('#weight-close').onclick = () => $('#weight-dialog').close();
  $('#weight-form').onsubmit = (e) => {
    e.preventDefault();
    const v = parseFloat(e.target.elements.weight.value);
    if (!(v > 0)) return;
    store.setWeight(weightDlg.date, { kg: targets.displayToKg(v), source: 'manual' });
    $('#weight-dialog').close();
    toast(targets.applyIfAuto() ? 'Weight saved. Goals updated.' : 'Weight saved');
  };
  $('#weight-clear').onclick = () => {
    store.removeWeight(weightDlg.date);
    $('#weight-dialog').close();
    toast('Cleared');
  };

}
