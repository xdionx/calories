// Dairy Queen. Source: the open "fastfood_calories" dataset (TidyTuesday 2018-09-04, which
// compiled the chains' published nutrition pages in 2017):
// https://github.com/rfordatascience/tidytuesday/tree/master/data/2018/2018-09-04
// DATED (2017): menu items and values may have changed; new items are missing. Items
// without a published value for a nutrient leave it out. Read 2026-12-08.

import { createStaticProvider, row, clean } from './provider.js';

// name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol
const it = (name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, cholesterol) => {
  const r = row(name, category, kcal, protein, carbs, fat, satFat, sodium, fiber, sugar, { cholesterol });
  r.nutrients = clean(r.nutrients);
  return r;
};

export const dairyQueen = createStaticProvider({
  id: 'dairyqueen', name: "Dairy Queen", color: '#e4002b', note: 'Published nutrition, 2017 snapshot',
  items: [
    it("1/2 lb. FlameThrower\u00ae GrillBurger", "Menu", 1000, 46, 40, 74, 26, 1610, 2, 9, 170),
    it("1/2 lb. GrillBurger with Cheese", "Menu", 800, 40, 44, 51, 20, 1280, 3, 13, 135),
    it("1/4 lb. Bacon Cheese GrillBurger", "Menu", 630, 30, 44, 37, 13, 1250, 2, 13, 95),
    it("1/4 lb. GrillBurger with Cheese", "Menu", 540, 23, 44, 30, 11, 1020, 3, 13, 70),
    it("1/4 lb. Mushroom Swiss GrillBurger", "Menu", 570, 24, 39, 35, 11, 820, 2, 8, 75),
    it("Original Cheeseburger", "Menu", 400, 19, 34, 18, 9, 930, 1, 8, 65),
    it("Original Double Cheeseburger", "Menu", 630, 34, 34, 34, 18, 1240, 1, 9, 125),
    it("4 Piece Chicken Strip Basket w/ Country Gravy", "Menu", 1030, 35, 105, 53, 9, 2780, 9, 4, 80),
    it("6 Piece Chicken Strip Basket w/ Country Gravy", "Menu", 1260, 49, 121, 66, 11, 3500, 12, 4, 120),
    it("Bacon Cheese Dog", "Menu", 420, 19, 26, 26, 11, 1140, 1, 3, 60),
    it("Cheese Dog", "Menu", 390, 16, 26, 24, 11, 1000, 1, 3, 50),
    it("Chili Cheese Dog", "Menu", 380, 16, 23, 24, 11, 900, 1, 3, 55),
    it("Chili Dog", "Menu", 330, 13, 24, 20, 8, 1050, 1, 5, 40),
    it("Hot Dog", "Menu", 290, 11, 22, 17, 7, 900, 1, 4, 35),
    it("Relish Dog", "Menu", 350, 13, 30, 20, 8, 1000, 1, 6, 35),
    it("Barbecue Pork Sandwich", "Menu", 310, 17, 41, 9, 3, 830, 2, 9, 50),
    it("Breaded Mushrooms", "Menu", 250, 7, 36, 9, 1, 500, 2, 1, 0),
    it("Regular Cheese Curds", "Menu", 550, 35, 0, 45, 25, 900, 0, 0, 150),
    it("Large Cheese Curds", "Menu", 1050, 43, 52, 75, 43, 2210, 0, 30, 180),
    it("Chili Cheese Mega Dog", "Menu", 760, 32, 48, 49, 21, 1570, 2, 6, 100),
    it("Corn Dog", "Menu", 260, 6, 26, 15, 4, 450, 1, 7, 20),
    it("Crispy Fish Sandwich", "Menu", 470, 17, 53, 22, 3, 1210, 2, 7, 20),
    it("Deluxe Cheeseburger", "Menu", 400, 20, 35, 18, 9, 930, 1, 9, 65),
    it("Deluxe Double Cheeseburger", "Menu", 640, 34, 35, 34, 18, 1240, 1, 9, 125),
    it("Deluxe Double Hamburger", "Menu", 540, 29, 34, 26, 13, 750, 1, 9, 100),
    it("Deluxe Hamburger", "Menu", 350, 17, 34, 14, 7, 680, 1, 9, 50),
    it("DQ Ultimate\u00ae Burger", "Menu", 780, 41, 34, 48, 22, 1390, 1, 7, 150),
    it("Pork Tenderloin Sandwich", "Menu", 580, 19, 48, 34, 7, 910, 2, 6, 45),
    it("Steak Finger Basket", "Menu", 910, 23, 95, 48, 13, 2210, 5, 2, 45),
    it("3 chicken strips Chicken Strips", "Menu", 350, 22, 22, 20, 3, 960, 10, 0, 60),
    it("Chicken Bacon Ranch Sandwich", "Menu", 500, 33, 45, 20, 8, 1190, 3, 3, 65),
    it("Chicken Mozzarella Sandwich", "Menu", 640, 34, 68, 25, 8, 1530, 4, 3, 60),
    it("Crispy Chicken BLT Salad", "Menu", 520, 37, 25, 31, 10, 1470, 9, 6, 100),
    it("Crispy Chicken Garden Greens Salad", "Menu", 280, 17, 24, 13, 2, 670, 9, 6, 40),
    it("Crispy Chicken Sandwich", "Menu", 600, 24, 59, 30, 5, 1250, 7, 8, 55),
    it("Crispy Chicken Wrap", "Menu", 350, 12, 30, 21, 5, 820, 2, 1, 35),
    it("Grilled Chicken BLT Salad", "Menu", 380, 42, 11, 19, 9, 1540, 3, 6, 100),
    it("Grilled Chicken Garden Greens Salad", "Menu", 150, 23, 10, 2, 0.5, 730, 3, 6, 40),
    it("Grilled Chicken Sandwich", "Menu", 360, 25, 32, 15, 3, 1040, 1, 5, 50),
    it("Grilled Chicken Wrap", "Menu", 280, 15, 22, 15, 4, 800, 1, 1, 30),
    it("Side Salad", "Menu", 20, 1, 5, 0, 0, 15, 2, 3, 0),
    it("Turkey BLT Sandwich", "Menu", 550, 30, 45, 26, 8, 1420, 3, 3, 60),
  ],
});
