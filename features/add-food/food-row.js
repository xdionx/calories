// One food in a list (search results, restaurant menus, recent/my foods).
import { esc, round, ui, thumb } from '../../core/ui.js';

export const shortUnit = (label) => (label.length > 18 ? label.replace(/\s*\(.*\)/, '') : label);

export function foodRow(food) {
  ui.foodCache.set(food.id, food);
  const unit = food.units[food.defaultUnit || 0];
  const kcal = (food.nutrients.kcal || 0) * unit.factor;
  const p = (food.nutrients.protein || 0) * unit.factor;
  const c = (food.nutrients.carbs || 0) * unit.factor;
  const f = (food.nutrients.fat || 0) * unit.factor;
  const sub = [food.brand && food.brand !== food.source ? food.brand : '', food.category || ''].filter(Boolean).join(' · ');
  return `
    <li data-food="${esc(food.id)}">
      ${thumb(food)}
      <div class="info">
        <div class="name">${esc(food.name)}</div>
        <div class="sub"><span class="tag">${esc(food.source)}</span>${esc(sub)}</div>
        <div class="sub">P ${round(p)}g · C ${round(c)}g · F ${round(f)}g</div>
      </div>
      <div class="kcal">${round(kcal)}<small>kcal / ${esc(shortUnit(unit.label))}</small></div>
    </li>`;
}
