// Panda Express. Source: FastFoodNutrition.org per-item pages
// (https://fastfoodnutrition.org/panda-express), read 2026-12-08. PARTIAL: only 3 items
// (Orange Chicken, Chow Mein, Fried Rice) have been entered; the rest of the menu is
// still to do.

import { createStaticProvider, row } from './provider.js';

// name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol
const it = (name, category, serving, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol) =>
  ({ ...row(name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, { cholesterol }), serving });

export const pandaexpress = createStaticProvider({
  id: 'pandaexpress', name: 'Panda Express', color: '#d62300', note: 'Partial menu, via FastFoodNutrition',
  items: [
    it('Orange Chicken', 'Entrees', '5.7 oz', 370, 19, 38, 17, 3.5, 620, 1, 14, 60),
    it('Chow Mein', 'Sides', '9.4 oz', 510, 13, 80, 20, 3.5, 860, 6, 9, 0),
    it('Fried Rice', 'Sides', '9.3 oz', 520, 11, 85, 16, 3, 850, 1, 3, 120),
  ],
});
