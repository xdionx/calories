// Panda Express. Source: FastFoodNutrition.org per-item pages
// (https://fastfoodnutrition.org/panda-express), read 2026-12-08. That site lists
// Panda's published nutrition. Covers the main entrees, appetizers and sides (one
// serving each, as sold on a plate). NOT included yet: kids meals, drinks, sauces,
// desserts and a few newer entrees. Asian Chicken and Teriyaki Chicken show identical
// numbers on the site (both 340 kcal); worth re-checking against Panda's own PDF.

import { createStaticProvider, row, clean } from './provider.js';

// name, category, serving, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol
const it = (name, category, serving, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol) => {
  const r = row(name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, { cholesterol });
  r.nutrients = clean(r.nutrients);
  return { ...r, serving };
};
const U = undefined;

export const pandaexpress = createStaticProvider({
  id: 'pandaexpress', name: 'Panda Express', color: '#d62300', note: 'Main menu, via FastFoodNutrition',
  items: [
    it('Orange Chicken', 'Chicken', '5.7 oz', 370, 19, 38, 17, 3.5, 620, 1, 14, 60),
    it('Beyond Orange Chicken', 'Chicken', '4.75 oz', 440, 13, 47, 22, 5, 810, 5, 15, 0),
    it('Asian Chicken', 'Chicken', '6 oz', 340, 41, 14, 13, 3.5, 630, 3, 10, 195),
    it('Teriyaki Chicken', 'Chicken', '6 oz', 340, 41, 14, 13, 3.5, 630, 3, 10, 195),
    it('Grilled Teriyaki Chicken', 'Chicken', '6 oz', 300, 36, 8, 13, 4, 530, 0, 8, 185),
    it('Black Pepper Chicken', 'Chicken', '6.3 oz', 280, 13, 15, 19, 3.5, 1130, 1, 7, 55),
    it('Honey Sesame Chicken Breast', 'Chicken', '5.3 oz', 490, 16, 40, 22, 4, 480, 2, 19, 45),
    it('Kung Pao Chicken', 'Chicken', '6.2 oz', 290, 16, 14, 19, 3.5, 970, 2, 6, 55),
    it('Mushroom Chicken', 'Chicken', '5.7 oz', 220, 12, 11, 14, 2.5, 840, 1, 4, 50),
    it('String Bean Chicken Breast', 'Chicken', '5.6 oz', 190, 14, 13, 9, 2, 590, 4, 4, 34),
    it('SweetFire Chicken Breast', 'Chicken', '5.8 oz', 380, 13, 47, 15, 3, 320, 1, 27, 35),
    it('Beijing Beef', 'Beef', '5.6 oz', 470, 13, 46, 26, 5, 660, 1, 24, 25),
    it('Broccoli Beef', 'Beef', '5.4 oz', 150, 9, 13, 7, 1.5, 520, 2, 7, 12),
    it('Black Pepper Angus Steak', 'Beef', '5.1 oz', 180, 19, 10, 7, 2, 750, 1, 6, 40),
    it('Honey Walnut Shrimp', 'Shrimp', '3.7 oz', 360, 13, 35, 23, 3.5, 440, 2, 9, 100),
    it('Chicken Egg Roll', 'Appetizers', '1 egg roll', 200, 8, 16, 12, 4, 390, 2, 2, 20),
    it('Cream Cheese Rangoon', 'Appetizers', '1 order', 190, 5, 24, 8, 5, 180, 2, 1, 35),
    it('Chow Mein', 'Sides', '9.4 oz', 510, 13, 80, 20, 3.5, 860, 6, 9, 0),
    it('Fried Rice', 'Sides', '9.3 oz', 520, 11, 85, 16, 3, 850, 1, 3, 120),
    it('Steamed White Rice', 'Sides', '8.1 oz', 380, 7, 86, 0, 0, 0, 0, 0, 0),
    it('Super Greens (entree)', 'Sides', '3.5 oz', 45, 3, 5, 1.5, 0, 130, 3, 2, 0),
  ],
});
