// KFC. Source: FastFoodNutrition.org per-item pages (https://fastfoodnutrition.org/kfc),
// read 2026-12-08. That site cites KFC's published nutrition. PARTIAL: only 9 signature
// items, not the full menu. Most pages list only calories, fat, sodium, carbs and
// protein, so other nutrients are left out rather than guessed. Mashed potatoes
// (individual/family sizes) are not included because the per-size values were unavailable.

import { createStaticProvider, row, clean } from './provider.js';

// name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol
const it = (name, category, serving, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol) => {
  const r = row(name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, { cholesterol });
  r.nutrients = clean(r.nutrients);
  return { ...r, serving };
};
const U = undefined;

export const kfc = createStaticProvider({
  id: 'kfc', name: 'KFC', color: '#e4002b', note: 'Partial menu, via FastFoodNutrition',
  items: [
    it('Original Recipe Chicken Breast', 'Chicken', '1 breast', 390, 39, 11, 21, U, 1190, U, U, U),
    it('Original Recipe Chicken Thigh', 'Chicken', '1 thigh', 280, 19, 8, 19, U, 910, U, U, U),
    it('Extra Crispy Chicken Breast', 'Chicken', '1 breast', 530, 35, 18, 35, U, 1150, U, U, U),
    it('Extra Crispy Tenders', 'Chicken', '3 tenders', 410, 29, 24, 22, U, 950, U, U, U),
    it('Chicken Pot Pie', 'Entrees', '1 pot pie', 720, 26, 60, 41, 25, 1750, 7, 5, 80),
    it('Famous Bowl', 'Entrees', '1 bowl', 740, 26, 81, 35, U, 2350, U, U, U),
    it('Secret Recipe Fries', 'Sides', '1 serving', 320, 5, 41, 15, U, 1100, U, U, U),
    it('Biscuit', 'Sides', '1 biscuit', 180, 4, 22, 8, U, 520, U, U, U),
  ],
});
