// Restaurant registry. To plug in a real data source, write a provider (see
// provider.js for the interface and helpers) and add it to this list. Remove
// the matching sample provider when the real one replaces it.
//
// Example, a menu served as JSON from your own endpoint:
//
//   import { createJsonProvider } from './provider.js';
//   const burgerKing = createJsonProvider({
//     id: 'burgerking', name: 'Burger King', color: '#d62300',
//     url: 'https://example.com/menus/burger-king.json',
//   });

import { mcdonalds, wendys, tacobell } from './fastfood.js';
import { mobettahs } from './mobettahs.js';
import { jurassictacos } from './jurassictacos.js';
import { littlecaesars } from './littlecaesars.js';
import { dominos } from './dominos.js';
import { chickfila } from './chickfila.js';
import { jimmyjohns } from './jimmyjohns.js';
import { raisingcanes } from './raisingcanes.js';
import { zupas } from './zupas.js';
import { burgerKing } from './burgerking.js';
import { arbys } from './arbys.js';
import { sonic } from './sonic.js';
import { dairyQueen } from './dairyqueen.js';
import { subway } from './subway.js';
import { kfc } from './kfc.js';
import { pandaexpress } from './pandaexpress.js';

export const RESTAURANTS = [
  mobettahs,
  jurassictacos,
  littlecaesars,
  dominos,
  chickfila,
  jimmyjohns,
  raisingcanes,
  zupas,
  burgerKing,
  arbys,
  sonic,
  dairyQueen,
  subway,
  kfc,
  pandaexpress,
  mcdonalds,
  wendys,
  tacobell,
];

export const getRestaurant = (id) => RESTAURANTS.find((r) => r.id === id);
