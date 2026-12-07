// Add food tab: tab switching, meal tabs, USDA/Open Food Facts search, Recent and My foods lists.
import * as store from '../../core/store.js';
import { MEALS } from '../../core/store.js';
import { $, $$, ui } from '../../core/ui.js';
import { searchFoods } from './providers/index.js';
import * as recipeUI from '../recipes/recipe-ui.js';
import * as mealsUI from '../saved-meals/meals-ui.js';
import { foodRow } from './food-row.js';
import { openFood } from './food-dialog.js';
import { stopScanning } from '../scanner/scanner-ui.js';
import { releaseOcrSoon } from '../label-photo/label-ui.js';
import { renderRestaurants } from '../restaurants/restaurants-ui.js';

export function renderAddTab() {
  renderMealTabs();
  $$('#add-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.tab === ui.addTab));
  $$('#view-add .tab').forEach((t) => (t.hidden = t.dataset.tab !== ui.addTab));
  if (ui.addTab !== 'scan') stopScanning();
  if (ui.addTab !== 'label') releaseOcrSoon();
  if (ui.addTab === 'restaurants') renderRestaurants();
  if (ui.addTab === 'mine') renderMine();
  if (ui.addTab === 'search' && !$('#search-input').value) setTimeout(() => $('#search-input').focus(), 50);
}

export function renderMealTabs() {
  $('#add-meal').innerHTML = MEALS.map((m) =>
    `<button type="button" role="tab" data-meal="${m}" aria-selected="${m === ui.addMeal}" class="${m === ui.addMeal ? 'active' : ''}">${m}</button>`).join('');
  mealsUI.renderStrip();
}

export function renderMine() {
  mealsUI.renderMyMeals();
  const { myFoods, recent } = store.getState();
  const recipes = recipeUI.recipeFoods();
  $('#my-recipes-head').hidden = !recipes.length;
  $('#my-recipes').innerHTML = recipes.map(foodRow).join('');
  $('#my-foods').innerHTML = myFoods.map(foodRow).join('');
  $('#recent-foods').innerHTML = recent.map(foodRow).join('');
  if (!myFoods.length && !recent.length) {
    $('#recent-foods').innerHTML = '<li class="list-label" style="text-transform:none">Foods you add will show up here for one-tap logging.</li>';
  }
}

async function runSearch(query) {
  query = query.trim();
  if (!query) return;
  ui.searchAbort?.abort();
  const ctrl = new AbortController();
  ui.searchAbort = ctrl;
  const status = $('#search-status');
  status.className = 'status';
  status.textContent = 'Searching USDA and Open Food Facts…';
  $('#search-results').innerHTML = '';

  const { usdaFoods, offFoods, errors } = await searchFoods(query, { apiKey: store.getState().settings.usdaApiKey, signal: ctrl.signal });
  if (ctrl.signal.aborted) return;

  // Local matches first (my foods + recent), then both databases.
  const q = query.toLowerCase();
  const { myFoods, recent } = store.getState();
  const local = [...recipeUI.recipeFoods(), ...myFoods, ...recent].filter((f, i, a) => a.findIndex((x) => x.id === f.id) === i && f.name.toLowerCase().includes(q)).slice(0, 5);

  let html = '';
  if (local.length) html += `<li class="list-label">Your foods</li>${local.map(foodRow).join('')}`;
  if (usdaFoods.length) html += `<li class="list-label">USDA FoodData Central</li>${usdaFoods.map(foodRow).join('')}`;
  if (offFoods.length) html += `<li class="list-label">Open Food Facts</li>${offFoods.map(foodRow).join('')}`;
  $('#search-results').innerHTML = html;

  const count = local.length + usdaFoods.length + offFoods.length;
  if (errors.length) {
    status.className = 'status error';
    status.textContent = `${count ? '' : 'No results. '}${errors.join(' · ')}`;
  } else {
    status.textContent = count ? '' : `No foods found for “${query}”.`;
  }
}

export function bindAddFood() {
  // Add-food tabs
  $('#add-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tab]');
    if (!b) return;
    ui.addTab = b.dataset.tab;
    renderAddTab();
  });
  $('#add-meal').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-meal]');
    if (!b) return;
    ui.addMeal = b.dataset.meal;
    renderMealTabs();
  });

  // Any food list → open dialog
  $('#view-add').addEventListener('click', (e) => {
    const li = e.target.closest('li[data-food]');
    if (li) {
      const food = ui.foodCache.get(li.dataset.food);
      if (food) openFood(food);
    }
  });

  $('#search-form').onsubmit = (e) => {
    e.preventDefault();
    $('#search-input').blur();
    runSearch($('#search-input').value);
  };

}
