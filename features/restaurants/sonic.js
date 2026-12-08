// Sonic. Source: the open "fastfood_calories" dataset (TidyTuesday 2018-09-04, which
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

export const sonic = createStaticProvider({
  id: 'sonic', name: "Sonic", color: '#0b3d91', note: 'Published nutrition, 2017 snapshot',
  items: [
    it("Hatch Green Chile Cheeseburger", "Menu", 710, 35, 44, 43, 17, 1120, 2, 7, 120),
    it("Jalapeno Burger", "Menu", 640, 31, 42, 37, 14, 930, 2, 6, 100),
    it("Jr. Burger", "Menu", 340, 15, 34, 17, 6, 640, 1, 6, 35),
    it("Jr. Chili Cheeseburger", "Menu", 410, 20, 32, 24, 9, 730, 1, 4, 55),
    it("Jr. Deluxe Burger", "Menu", 380, 15, 32, 23, 6, 470, 1, 4, 40),
    it("Jr. Deluxe Cheeseburger", "Menu", 450, 19, 33, 28, 9, 800, 1, 4, 60),
    it("Jr. Double Cheeseburger", "Menu", 600, 31, 35, 38, 16, 1350, 1, 7, 110),
    it("Sonic Bacon Cheeseburger (w/mayo)", "Menu", 870, 39, 45, 59, 20, 1350, 2, 7, 140),
    it("Sonic Burger W/ Mustard", "Menu", 640, 31, 43, 37, 14, 790, 2, 7, 100),
    it("Sonic Burger W/ Ketchup", "Menu", 650, 32, 46, 37, 14, 860, 2, 10, 100),
    it("Sonic Burger W/ Mayonnaise", "Menu", 740, 31, 44, 48, 15, 760, 2, 7, 110),
    it("Sonic Cheeseburger W/ Mustard", "Menu", 710, 35, 43, 43, 17, 1120, 2, 7, 120),
    it("Sonic Cheeseburger W/ Ketchup", "Menu", 720, 35, 47, 43, 17, 1190, 2, 10, 120),
    it("Sonic Cheeseburger W/ Mayonnaise", "Menu", 800, 35, 44, 54, 18, 1090, 2, 7, 130),
    it("Super Sonic Bacon Double Cheeseburger (w/mayo)", "Menu", 1280, 67, 44, 92, 36, 1630, 2, 7, 260),
    it("Super Sonic Double Cheeseburger W/ Mustard", "Menu", 1120, 63, 44, 76, 32, 1550, 2, 8, 235),
    it("Super Sonic Double Cheeseburger W/ Ketchup", "Menu", 1130, 63, 47, 76, 32, 1620, 2, 11, 235),
    it("Super Sonic Double Cheeseburger W/ Mayo", "Menu", 1220, 63, 45, 87, 34, 1520, 2, 8, 245),
    it("Super Sonic Jalapeno Double Cheeseburger", "Menu", 1120, 63, 43, 76, 32, 1690, 2, 7, 235),
    it("Veggie Burger W/ Ketchup", "Menu", 450, 15, 67, 14, 4, 1410, 5, 11, 10),
    it("Veggie Burger With Mustard", "Menu", 450, 15, 64, 14, 4, 1350, 5, 8, 10),
    it("Veggie Burger W/ Mustard", "Menu", 450, 15, 64, 14, 4, 1300, 5, 8, 10),
    it("Grilled Asiago Caesar Chicken Club Sandwich", "Menu", 610, 40, 44, 30, 7, 1570, 3, 8, 110),
    it("Crispy Asiago Caesar Chicken Club Sandwich", "Menu", 680, 31, 53, 39, 9, 1120, 4, 7, 80),
    it("Grilled Chicken Sandwich", "Menu", 430, 28, 33, 20, 4, 940, 2, 6, 80),
    it("Crispy Chicken Sandwich", "Menu", 570, 23, 47, 33, 5, 1060, 4, 6, 45),
    it("Chicken Strip Sandwich", "Menu", 450, 19, 43, 24, 4, 740, 1, 4, 35),
    it("3 Piece Crispy Chicken Tender Dinner", "Menu", 280, 22, 16, 14, 2.5, 800, 0, 0, 0),
    it("5 Piece Crispy Chicken Tender Dinner", "Menu", 470, 37, 26, 24, 4.5, 1340, 0, 0, 0),
    it("Deluxe Ultimate Chicken Sandwich", "Menu", 740, 33, 63, 39, 8, 1550, 4, 12, 90),
    it("Buffalo Dunked Ultimate Chicken Sandwich", "Menu", 1000, 23, 70, 61, 12, 4520, 5, 12, 125),
    it("Garlic Parmesan Dunked Ultimate Chicken Sandwich", "Menu", 1350, 23, 69, 100, 17, 2180, 4, 10, 190),
    it("Small Jumbo Popcorn Chicken", "Menu", 380, 18, 27, 22, 4, 1250, 3, 1, 45),
    it("Large Jumbo Popcorn Chicken", "Menu", 560, 27, 41, 32, 6, 1890, 5, 2, 65),
    it("Small Spicy Jumbo Popcorn Chicken", "Menu", 350, 21, 30, 17, 3, 860, 2, 0, 45),
    it("Large Spicy Jumbo Popcorn Chicken", "Menu", 610, 36, 51, 30, 5, 1500, 3, 0, 80),
    it("3 Piece Super Crunch Chicken Strip Dinner", "Menu", 970, 30, 109, 46, 8, 2160, 7, 9, 55),
    it("4 Piece Super Crunch Chicken Strip Dinner", "Menu", 1080, 37, 118, 51, 9, 2390, 8, 9, 75),
    it("5 Piece Super Crunch Chicken Strip Dinner", "Menu", 1190, 44, 126, 57, 10, 2610, 8, 9, 90),
    it("3 Piece Super Crunch Chicken Strips", "Menu", 330, 22, 25, 16, 3, 670, 2, 0, 55),
    it("4 Piece Super Crunch Chicken Strips", "Menu", 440, 29, 34, 21, 4, 900, 2, 1, 70),
    it("5 Piece Super Crunch Chicken Strips", "Menu", 550, 36, 42, 26, 5, 1120, 3, 1, 90),
    it("Traditional Ultimate Chicken Sandwich", "Menu", 730, 32, 62, 39, 8, 1540, 3, 11, 90),
    it("Ultimate Chicken Club", "Menu", 100, 39, 65, 64, 15, 2070, 4, 12, 100),
    it("All Beef All-american Style Dog \u2013 6\"", "Menu", 370, 12, 40, 18, 7, 1180, 1, 15, 40),
    it("All Beef Chicago Dog \u2013 6\"", "Menu", 430, 14, 49, 20, 7, 2310, 1, 17, 40),
    it("All Beef Chili Cheese Coney \u2013 6\"", "Menu", 410, 17, 30, 26, 11, 1140, 2, 4, 65),
    it("All Beef New York Dog \u2013 6\"", "Menu", 340, 13, 30, 19, 7, 1250, 3, 4, 40),
    it("All Beef Regular Hot Dog \u2013 6\"", "Menu", 320, 11, 27, 18, 7, 870, 1, 3, 40),
    it("Cheesy Bacon Pretzel Dog - 6 In.", "Menu", 500, 15, 46, 26, 10, 1410, 2, 7, 50),
    it("Corn Dog", "Menu", 210, 6, 23, 11, 4, 530, 2, 4, 20),
    it("Footlong Quarter Pound Coney", "Menu", 830, 30, 54, 54, 22, 1940, 3, 9, 85),
    it("The Original Pretzel Dog", "Menu", 320, 11, 27, 18, 7, 910, 1, 2, 35),
  ],
});
