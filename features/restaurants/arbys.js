// Arby's. Source: the open "fastfood_calories" dataset (TidyTuesday 2018-09-04, which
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

export const arbys = createStaticProvider({
  id: 'arbys', name: "Arby's", color: '#d2232a', note: 'Published nutrition, 2017 snapshot',
  items: [
    it("Arby's Melt", "Menu", 330, 18, 40, 11, 4, 920, 2, 5, 30),
    it("Arby-Q Sandwich", "Menu", 400, 18, 58, 10, 3, 1230, 3, 23, 30),
    it("Beef 'n Cheddar Classic", "Menu", 450, 23, 45, 20, 6, 1280, 2, 9, 50),
    it("Beef 'n Cheddar Mid", "Menu", 630, 39, 48, 32, 11, 2100, 2, 9, 100),
    it("Bourbon BBQ Brisket Sandwich", "Menu", 650, 38, 51, 33, 12, 1460, 2, 15, 105),
    it("Bourbon BBQ Chicken Sandwich", "Menu", 690, 38, 66, 31, 9, 1990, 3, 16, 90),
    it("Bourbon BBQ Steak Sandwich", "Menu", 690, 38, 66, 31, 9, 1990, 3, 16, 90),
    it("Buttermilk Buffalo Chicken Sandwich", "Menu", 540, 29, 53, 24, 4.5, 2110, 2, 6, 60),
    it("Buttermilk Chicken Bacon & Swiss", "Menu", 650, 39, 56, 31, 9, 1750, 2, 9, 90),
    it("Buttermilk Chicken Cordon Bleu Sandwich", "Menu", 690, 41, 53, 35, 10, 2000, 1, 7, 110),
    it("Buttermilk Crispy Chicken Sandwich", "Menu", 550, 29, 52, 26, 4.5, 1480, 2, 6, 60),
    it("Classic French Dip & Swiss/Au Jus", "Menu", 540, 35, 50, 23, 11, 2500, 2, 3, 85),
    it("Classic Roast Beef", "Menu", 360, 23, 37, 14, 5, 970, 2, 5, 50),
    it("Double Roast Beef", "Menu", 510, 38, 38, 24, 9, 1610, 2, 5, 95),
    it("Fire-Roasted Philly Steak", "Menu", 640, 42, 46, 32, 11, 1950, 3, 4, 105),
    it("Grand Turkey Club", "Menu", 480, 30, 37, 24, 7, 1610, 2, 9, 65),
    it("Greek Gyro", "Menu", 710, 23, 55, 44, 13, 1360, 4, 6, 75),
    it("Half Pound Beef 'n Cheddar Sandwich", "Menu", 740, 49, 48, 39, 14, 2530, 2, 9, 130),
    it("Half Pound French Dip & Swiss", "Menu", 750, 55, 51, 36, 17, 3350, 2, 3, 150),
    it("Half Pound Roast Beef Sandwich", "Menu", 610, 48, 38, 30, 12, 2040, 2, 5, 130),
    it("Ham & Swiss Melt", "Menu", 300, 18, 37, 9, 4, 1030, 2, 6, 35),
    it("Loaded Italian Sandwich", "Menu", 680, 32, 49, 40, 14, 2270, 3, 7, 100),
    it("Pecan Chicken Salad Flatbread", "Menu", 710, 22, 53, 46, 7, 980, 4, 9, 65),
    it("Pecan Chicken Salad Sandwich", "Menu", 840, 33, 81, 44, 6, 1210, 6, 20, 75),
    it("2 piece Prime-Cut Chicken Tenders", "Menu", 240, 16, 19, 11, 1.5, 640, 1, 0, 30),
    it("3 piece Prime-Cut Chicken Tenders", "Menu", 360, 23, 28, 17, 2.5, 950, 2, 0, 45),
    it("5 piece Prime-Cut Chicken Tenders", "Menu", 600, 39, 47, 28, 4, 1590, 3, 0, 75),
    it("Reuben Sandwich", "Menu", 680, 37, 62, 31, 8, 2420, 4, 5, 80),
    it("Roast Beef Gyro", "Menu", 550, 24, 48, 29, 7, 1290, 3, 5, 60),
    it("Roast Turkey & Swiss Sandwich", "Menu", 710, 38, 79, 28, 7, 1930, 5, 15, 65),
    it("Roast Turkey & Swiss Wrap", "Menu", 520, 30, 39, 27, 9, 1640, 4, 6, 65),
    it("Roast Turkey, Ranch & Bacon Sandwich", "Menu", 800, 45, 79, 34, 10, 2420, 5, 16, 80),
    it("Roast Turkey, Ranch & Bacon Wrap", "Menu", 620, 37, 39, 34, 11, 2130, 4, 6, 85),
    it("Smoke Mountain w/ Beef Short Rib", "Menu", 740, 43, 62, 35, 13, 2050, 4, 17, 125),
    it("Smokehouse Beef Short Rib Sandwich", "Menu", 590, 26, 59, 59, 10, 1510, 4, 14, 75),
    it("Smokehouse Brisket", "Menu", 600, 33, 42, 35, 12, 1240, 2, 7, 110),
    it("Super Roast Beef", "Menu", 430, 23, 45, 17, 5, 1060, 3, 11, 45),
    it("Three Cheese Steak Sandwich", "Menu", 650, 30, 44, 36, 15, 1760, 2, 9, 115),
    it("Triple Decker Sandwich", "Menu", 1030, 62, 83, 51, 17, 2940, 5, 19, 155),
    it("Turkey Avocado Club", "Menu", 730, 41, 80, 28, 6, 2140, 6, 16, 65),
    it("Turkey Gyro", "Menu", 470, 25, 48, 20, 3.5, 1520, 3, 5, 45),
    it("Ultimate BLT", "Menu", 980, 43, 80, 55, 14, 2130, 6, 19, 85),
    it("Buffalo Chicken Slider", "Menu", 290, 12, 31, 13, 2, 860, 2, 2, 20),
    it("Chicken Tender 'n Cheese Slider", "Menu", 290, 15, 30, 12, 3.5, 720, 1, 1, 25),
    it("Corned Beef 'n Cheese Slider", "Menu", 220, 14, 21, 9, 3.5, 890, 1, 1, 30),
    it("Ham 'n Cheese Slider", "Menu", 210, 13, 21, 8, 3, 780, 1, 2, 25),
    it("Jalapeno Roast Beef 'n Cheese Slider", "Menu", 240, 14, 21, 11, 4.5, 670, 1, 1, 30),
    it("Pizza Slider", "Menu", 300, 13, 23, 17, 6, 930, 1, 2, 35),
    it("Roast Beef 'n Cheese Slider", "Menu", 240, 14, 21, 11, 4.5, 670, 1, 1, 30),
    it("Turkey 'n Cheese Slider", "Menu", 200, 14, 21, 7, 2.5, 760, 1, 2, 25),
    it("Chopped Side Salad", "Menu", 70, 5, 4, 5, 2.5, 100, 1, 2, 15),
    it("Crispy Chicken Farmhouse Salad", "Menu", 430, 28, 26, 24, 8, 1000, 4, 4, 65),
    it("Greek Gyro Salad", "Menu", 420, 10, 11, 37, 9, 700, 2, 4, 55),
    it("Roast Turkey Farmhouse Salad", "Menu", 230, 22, 8, 13, 7, 870, 2, 5, 55),
    it("Super Greek Salad", "Menu", 720, 22, 39, 53, 15, 1310, 5, 7, 85),
  ],
});
