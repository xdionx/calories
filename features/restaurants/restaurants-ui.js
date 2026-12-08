// Restaurants tab glue: the restaurant grid and a restaurant's searchable menu.
import { RESTAURANTS, getRestaurant } from './index.js';
import { $, esc, ui } from '../../core/ui.js';
import { foodRow } from '../add-food/food-row.js';

export function renderRestaurants() {
  if (ui.restaurant) return;
  $('#restaurant-grid').hidden = false;
  $('#restaurant-menu').hidden = true;
  $('#restaurant-grid').innerHTML = RESTAURANTS.map((r) => `
    <button class="rest-tile" data-restaurant="${esc(r.id)}" style="--c:${esc(r.color || 'var(--accent)')}">
      <b>${esc(r.name)}</b>${r.note ? `<span>${esc(r.note)}</span>` : ''}
    </button>`).join('');
}

async function openRestaurant(id) {
  const r = getRestaurant(id);
  if (!r) return;
  ui.restaurant = r;
  $('#restaurant-grid').hidden = true;
  $('#restaurant-menu').hidden = false;
  $('#restaurant-name').textContent = r.name;
  $('#restaurant-search').value = '';
  await filterRestaurant('');
}

async function filterRestaurant(query) {
  const r = ui.restaurant;
  if (!r) return;
  const status = $('#restaurant-status');
  status.className = 'status';
  status.textContent = 'Loading menu…';
  try {
    const foods = await r.search(query);
    if (ui.restaurant !== r) return;
    let html = '';
    let lastCat = null;
    for (const f of foods) {
      if (f.category && f.category !== lastCat) {
        html += `<li class="list-label">${esc(f.category)}</li>`;
        lastCat = f.category;
      }
      html += foodRow(f);
    }
    $('#restaurant-results').innerHTML = html;
    status.textContent = foods.length ? '' : 'No menu items match.';
  } catch (e) {
    status.className = 'status error';
    status.textContent = e.message;
  }
}

export function bindRestaurants() {
  $('#restaurant-grid').addEventListener('click', (e) => {
    const t = e.target.closest('[data-restaurant]');
    if (t) openRestaurant(t.dataset.restaurant);
  });
  $('#restaurant-back').onclick = () => {
    ui.restaurant = null;
    renderRestaurants();
  };
  let restTimer;
  $('#restaurant-search').oninput = (e) => {
    clearTimeout(restTimer);
    restTimer = setTimeout(() => filterRestaurant(e.target.value), 150);
  };

}
