// Settings forms for goals, per-meal targets and the body profile, plus the recommended goals box.
import * as store from '../../core/store.js';
import { MEALS } from '../../core/store.js';
import * as targets from './targets.js';
import * as mealTargets from './meal-targets.js';
import { $, esc, round, fmt, toast, hooks } from '../../core/ui.js';
import { fmtWeight } from './weight.js';

export function renderMealForm() {
  const { goals, settings } = store.getState();
  const f = $('#meal-form');
  f.elements.mealTargets.checked = mealTargets.enabled(settings);
  const split = mealTargets.getSplit(settings);
  for (const m of MEALS) if (document.activeElement !== f.elements[m]) f.elements[m].value = Math.round(split[m]);
  updateMealCheck();
}

export function updateMealCheck() {
  const f = $('#meal-form');
  const { goals } = store.getState();
  const sum = MEALS.reduce((s, m) => s + (+f.elements[m].value || 0), 0);
  const draft = { mealSplit: Object.fromEntries(MEALS.map((m) => [m, +f.elements[m].value || 0])) };
  const kc = MEALS.map((m) => `${m} ${mealTargets.targetFor(m, goals.kcal, draft).toLocaleString()}`).join(' · ');
  $('#meal-check').textContent = `${sum === 100 ? 'Adds up to 100%.' : `Adds up to ${sum}%; it will be scaled to 100%.`} About ${kc} kcal.`;
}

export function updateGoalCheck() {
  const gf = $('#goals-form');
  const v = (k) => parseFloat(gf.elements[k].value) || 0;
  const fromMacros = v('protein') * 4 + v('carbs') * 4 + v('fat') * 9;
  $('#goal-check').textContent = `Your macros add up to about ${round(fromMacros).toLocaleString()} kcal (protein and carbs 4 kcal/g, fat 9 kcal/g).`;
}

export function renderProfile() {
  const p = store.getProfile();
  const f = $('#profile-form').elements;
  f.birthday.value = p.birthday || '';
  f.sex.value = p.sex || '';
  f.units.value = p.units || 'imperial';
  f.plan.value = p.plan || 'maintain';
  f.autoGoals.checked = Boolean(p.autoGoals);
  fillHeight(+p.heightCm || 0);
  syncProfileFields(p.rate);
  renderRecommend();
}

export function renderRecommend() {
  const box = $('#recommend');
  const r = targets.recommend();
  if (!r.ready) {
    const names = { birthday: 'birthday', sex: 'sex', height: 'height', weight: 'a weight (log one on the Today screen)' };
    box.innerHTML = `<p class="muted small">Add your ${r.missing.map((m) => names[m]).join(', ')} and save to get recommended goals.</p>`;
    return;
  }
  const g = r.goals;
  const change = r.dailyChange
    ? `a ${fmt(Math.abs(r.dailyChange))} kcal ${r.dailyChange < 0 ? 'deficit' : 'surplus'} a day`
    : 'no deficit';
  const auto = store.getProfile().autoGoals;
  box.innerHTML = `
    <h3 class="small">Recommended daily goals</h3>
    <div class="rec-goals">
      <div><b>${fmt(g.kcal)}</b><span>kcal</span></div>
      <div><b>${g.protein} g</b><span>protein</span></div>
      <div><b>${g.carbs} g</b><span>carbs</span></div>
      <div><b>${g.fat} g</b><span>fat</span></div>
    </div>
    <p class="muted small">You burn about <b>${fmt(r.tdee)}</b> kcal a day (${esc(r.level?.label || '')}), based on ${esc(r.basis)}. Resting burn is about ${fmt(g.restingKcal)}.
      ${esc(targets.PLANS[r.plan])} means ${change}. Protein is ${r.proteinPerKg} g per kg of body weight (${fmtWeight(r.kg)}), fat is about 28% of calories, and carbs make up the rest.</p>
    ${r.notes.map((n) => `<p class="muted small">${esc(n)}</p>`).join('')}
    <p class="muted small">General guidelines, not medical advice.</p>
    ${auto ? '<p class="small">Your daily goals follow this automatically.</p>' : '<button class="btn" type="button" id="use-recommend">Use these goals</button>'}`;
}

function fillHeight(cm) {
  const f = $('#profile-form').elements;
  const totalIn = cm / 2.54;
  f.heightFt.value = cm ? Math.floor(totalIn / 12) : '';
  f.heightIn.value = cm ? Math.round((totalIn % 12) * 2) / 2 : '';
  f.heightCm.value = cm ? Math.round(cm) : '';
}

// Shows the right height inputs and rate choices for the chosen units/goal.
function syncProfileFields(rate) {
  const f = $('#profile-form').elements;
  const imperial = f.units.value === 'imperial';
  $('#profile-form .height-imperial').hidden = !imperial;
  $('#profile-form .height-metric').hidden = imperial;
  $('#profile-form .rate-field').hidden = f.plan.value === 'maintain';
  const opts = imperial
    ? [[0.5, '½ lb a week'], [1, '1 lb a week'], [1.5, '1½ lb a week'], [2, '2 lb a week']].map(([lb, t]) => [lb * 0.45359237, t])
    : [[0.25, '0.25 kg a week'], [0.5, '0.5 kg a week'], [0.75, '0.75 kg a week'], [1, '1 kg a week']];
  const current = rate || 0.45;
  let best = 0;
  opts.forEach(([kg], i) => {
    if (Math.abs(kg - current) < Math.abs(opts[best][0] - current)) best = i;
  });
  f.rate.innerHTML = opts.map(([kg, t], i) => `<option value="${kg}" ${i === best ? 'selected' : ''}>${t}</option>`).join('');
}

// Height from whichever inputs are showing, in cm.
function formHeightCm(imperial) {
  const f = $('#profile-form').elements;
  const cm = imperial ? ((+f.heightFt.value || 0) * 12 + (+f.heightIn.value || 0)) * 2.54 : +f.heightCm.value || 0;
  return cm ? Math.round(cm * 10) / 10 : 0;
}

function readProfileForm() {
  const f = $('#profile-form').elements;
  return {
    birthday: f.birthday.value,
    sex: f.sex.value,
    units: f.units.value,
    heightCm: formHeightCm(f.units.value === 'imperial'),
    plan: f.plan.value,
    rate: +f.rate.value || 0,
    autoGoals: f.autoGoals.checked,
  };
}

export function bindGoals() {
  $('#meal-form').oninput = updateMealCheck;
  $('#meal-form').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    store.setSettings({ mealTargets: f.mealTargets.checked, mealSplit: Object.fromEntries(MEALS.map((m) => [m, Math.max(0, +f[m].value || 0)])) });
    toast('Saved');
  };
  $('#meal-reset').onclick = () => {
    store.setSettings({ mealSplit: { ...mealTargets.DEFAULT_SPLIT } });
    toast('Back to the usual split');
  };
  $('#goals-form').oninput = updateGoalCheck;
  $('#goals-form').onsubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements;
    store.setGoals({ kcal: +f.kcal.value || 0, protein: +f.protein.value || 0, carbs: +f.carbs.value || 0, fat: +f.fat.value || 0, restingKcal: +f.restingKcal.value || 0 });
    if (store.getProfile().autoGoals) {
      // Typing goals by hand means the user wants to set them themselves.
      store.setProfile({ autoGoals: false });
      toast('Goals saved. Automatic goals turned off.');
      renderProfile();
    } else toast('Goals saved');
  };
  // Profile
  const pf = $('#profile-form');
  pf.elements.units.onchange = () => {
    // Keep the typed height when switching units.
    fillHeight(formHeightCm(pf.elements.units.value !== 'imperial'));
    syncProfileFields(+pf.elements.rate.value);
  };
  pf.elements.plan.onchange = () => syncProfileFields(+pf.elements.rate.value);
  pf.onsubmit = (e) => {
    e.preventDefault();
    const p = readProfileForm();
    if (p.birthday && targets.ageOn(p.birthday) == null) return toast('Check your birthday.');
    store.setProfile(p);
    const changed = targets.applyIfAuto();
    toast(changed ? 'Profile saved. Goals updated.' : 'Profile saved');
    hooks.renderSettings();
  };
  pf.addEventListener('click', (e) => {
    if (e.target.id !== 'use-recommend') return;
    const r = targets.recommend();
    if (!r.ready) return;
    store.setGoals(r.goals);
    toast('Goals updated');
    hooks.renderSettings();
  });

}
