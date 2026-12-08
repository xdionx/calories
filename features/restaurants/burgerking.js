// Burger King. Source: the open "fastfood_calories" dataset (TidyTuesday 2018-09-04, which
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

export const burgerKing = createStaticProvider({
  id: 'burgerking', name: "Burger King", color: '#d62300', note: 'Published nutrition, 2017 snapshot',
  items: [
    it("American Brewhouse King", "Menu", 1550, 134, 21, 126, 47, 1820, 3, 7, 805),
    it("Bacon & Swiss Sourdough King", "Menu", 1000, 56, 48, 65, 24, 1320, 2, 8, 200),
    it("Bacon Cheeseburger", "Menu", 330, 18, 32, 16, 7, 830, 1, 7, 55),
    it("Bacon Cheeseburger Deluxe", "Menu", 290, 12, 28, 14, 6, 720, 1, 7, 40),
    it("Bacon King", "Menu", 1040, 57, 48, 48, 28, 1900, 1, 10, 220),
    it("Bacon King Jr", "Menu", 730, 32, 63, 39, 9, 1930, 0, 16, 90),
    it("BBQ Bacon King", "Menu", 1100, 57, 51, 75, 29, 1850, null, 13, 220),
    it("Cheeseburger", "Menu", 300, 16, 28, 14, 6, 710, 1, 6, 45),
    it("Double Bacon Cheeseburger", "Menu", 520, 31, 33, 31, 14, 1180, 1, 8, 105),
    it("Double Cheeseburger", "Menu", 450, 26, 29, 26, 12, 960, 1, 6, 95),
    it("Double Hamburger", "Menu", 360, 22, 28, 18, 8, 520, 1, 6, 70),
    it("Double Quarter Pound King", "Menu", 900, 56, 50, 54, 25, 1740, 2, 11, 210),
    it("Extra Long Cheeseburger", "Menu", 580, 26, 45, 33, 13, 1030, 2, 9, 85),
    it("Farmhouse King", "Menu", 1220, null, 62, 80, 28, 2050, null, 15, 335),
    it("Hamburger", "Menu", 260, 13, 28, 10, 4, 490, 1, 6, 35),
    it("Homestyle Cheeseburger", "Menu", 550, 30, 48, 27, 12, 1140, 2, 10, 95),
    it("Jalapeno King Sandwich", "Menu", 990, 55, 46, 65, 24, 1550, 2, 7, 205),
    it("Mushroom & Swiss King", "Menu", 940, 49, 45, 63, 21, 1380, null, 8, 175),
    it("Rodeo Burger", "Menu", 310, 9, 38, 13, 4, 450, 1, 9, 25),
    it("Rodeo King", "Menu", 1250, 60, 69, 82, 31, 2270, 3, 14, 230),
    it("Sourdough King Single", "Menu", 730, 35, 52, 43, 16, 1570, 2, 12, 125),
    it("Sourdough King Double", "Menu", 970, 55, 52, 61, 24, 1640, 2, 12, 205),
    it("Steakhouse King", "Menu", 1100, 50, 59, 74, 24, 1620, null, 13, 180),
    it("Bacon & Cheese Whopper", "Menu", 770, 29, 47, 48, 16, 1360, 2, 9, 95),
    it("DOUBLE WHOPPER w/o Cheese", "Menu", 900, 47, 51, 57, 19, 1050, 3, 11, 140),
    it("DOUBLE WHOPPER w/ Cheese", "Menu", 990, 52, 53, 65, 24, 1480, 3, 11, 160),
    it("WHOPPER w/o Cheese", "Menu", 660, 28, 49, 40, 12, 980, 2, 11, 90),
    it("WHOPPER w/ Cheese", "Menu", 760, 33, 53, 47, 16, 1410, 3, 11, 100),
    it("WHOPPER JR. w/o Cheese", "Menu", 340, 14, 28, 19, 5, 510, 2, 6, 40),
    it("WHOPPER JR. w/ Cheese", "Menu", 380, 16, 29, 23, 8, 730, 2, 6, 55),
    it("Bacon Cheddar Ranch Chicken Salad w/ grilled Chicken & Dressing", "Menu", 590, 42, 18, 40, 12, 1540, 3, 6, 150),
    it("Bacon Cheddar Ranch Chicken Salad w/ crispy Chicken & Dressing", "Menu", 720, 36, 32, 50, 13, 1960, 5, 7, 120),
    it("Chicken BLT Salad w/ Grilled Chicken", "Menu", 550, 36, 17, 37, 10, 1640, 3, 5, 115),
    it("Chicken BLT Salad w/ Crispy Chicken", "Menu", 690, 35, 31, 48, 12, 1750, 4, 8, 100),
    it("Chicken Caesar Salad w/ Grilled Chicken", "Menu", 530, 35, 26, 32, 5, 1640, 3, 6, 95),
    it("Chicken Caesar Salad w/ Crispy Chicken", "Menu", 670, 34, 40, 43, 7, 1760, 5, 8, 80),
    it("Chicken, Apple & Cranberry Salad w/ Grilled Chicken", "Menu", 560, 29, 40, 30, 7, 980, 4, 34, 90),
    it("Chicken, Apple & Cranberry Salad w/ Crispy Chicken", "Menu", 700, 28, 54, 41, 9, 1090, 5, 37, 80),
    it("Garden Grilled Chicken Salad w/ Grilled Chicken, no dressing", "Menu", 320, 36, 16, 14, 6, 650, 2, 4, 115),
    it("Garden Grilled Chicken Salad w/ Crispy Chicken, no dressing", "Menu", 450, 29, 30, 24, 7, 1070, 5, 6, 85),
    it("Side Caesar Salad with dressing", "Menu", 220, 6, 7, 20, 4, 540, 2, 3, 10),
    it("Side Garden Salad and Avocado Ranch Dressing", "Menu", 230, 5, 7, 21, 5, 520, 2, 3, 30),
    it("Bacon Cheddar Ranch Crispy Chicken Sandwich", "Menu", 830, 34, 57, 52, 14, 2100, null, 9, 110),
    it("BBQ Bacon Crispy Chicken Sandwich", "Menu", 440, 7, 44, 27, 4.5, 630, null, 13, 15),
    it("Big Fish Sandwich", "Menu", 530, 17, 54, 27, 4.5, 1360, 2, 7, 30),
    it("BK VEGGIE Burger", "Menu", 410, 22, 44, 16, 3, 1030, 7, 8, 5),
    it("Chicken Burger", "Menu", 480, 22, 42, 25, 2.5, 1160, 2, 10, 5),
    it("Chicken Cordon Bleu Sandwich", "Menu", 730, 32, 63, 39, 9, 1930, null, 16, 90),
    it("Chicken Fries", "Menu", 290, 16, 18, 17, 3, 780, 1, 1, 40),
    it("4 Piece Chicken Nuggets", "Menu", 190, 10, 10, 11, 2, 310, 1, 0, 25),
    it("6 Piece Chicken Nuggets", "Menu", 290, 15, 15, 17, 3, 460, 1, 0, 40),
    it("20 Piece Chicken Nuggets", "Menu", 950, 51, 50, 55, 11, 1530, 5, 0, 130),
    it("Chicken Nuggets (10pc)", "Menu", 470, 21, 34, 29, 5, 890, 5, 0, 50),
    it("Chicken Parmesan Sandwich", "Menu", 570, 32, 57, 25, 8, 1340, null, 9, 70),
    it("Crispy Buffalo Chicken Melt", "Menu", 580, 30, 56, 28, 8, 2310, null, 8, 70),
    it("Crispy Chicken Jr.", "Menu", 430, 12, 34, 28, 4.5, 760, 2, 4, 30),
    it("Crispy Chicken Sandwich", "Menu", 670, 23, 54, 41, 7, 1070, 2, 7, 60),
    it("Grilled Chicken Sandwich", "Menu", 470, 37, 39, 19, 3.5, 850, 2, 6, 85),
    it("Grilled Chili Cheese Dog", "Menu", 330, 14, 28, 19, 8, 980, 2, 5, 40),
    it("Grilled Hot Dog", "Menu", 310, 11, 32, 16, 6, 960, 2, 10, 30),
    it("Jalapeno Chicken Fries", "Menu", 300, 15, 19, 18, 3, 950, 1, 1, 40),
    it("Original Chicken Sandwich", "Menu", 630, 24, 46, 39, 7, 1390, 3, 4, 65),
    it("Pretzel Chicken Fries", "Menu", 340, 16, 21, 21, 3.5, 1200, 1, 1, 45),
    it("Rodeo Crispy Chicken Sandwich", "Menu", 410, 12, 53, 17, 3, 870, 2, 14, 20),
    it("Sourdough Chicken Club", "Menu", 840, 32, 62, 51, 12, 1760, 3, 7, 95),
    it("4 Piece Spicy Chicken Nuggets", "Menu", 210, 8, 11, 15, 3, 570, 2, 0, 20),
    it("Spicy Chicken Nuggets", "Menu", 530, 20, 28, 37, 7, 1420, null, 0, 55),
    it("Spicy Crispy Chicken Jr.", "Menu", 410, 12, 35, 25, 4.5, 850, 2, 5, 35),
    it("Spicy Crispy Chicken Sandwich", "Menu", 700, 25, 57, 42, 7, 1140, 3, 8, 65),
    it("Spicy Crispy Jalapeno Chicken Sandwich", "Menu", 760, 32, 58, 45, 11, 1720, 3, 8, 95),
  ],
});
