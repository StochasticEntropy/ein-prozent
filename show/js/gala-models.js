import * as coin from './gala-coin.js';
import * as digital from './gala-digital.js';
import * as puzzles from './gala-puzzles.js';
import * as letters from './gala-letters.js';
import * as blocks from './gala-blocks.js';
import * as cuts from './gala-cuts.js';
import * as nets from './gala-nets.js';
import * as paper from './gala-paper.js';
import * as track from './gala-track.js';

import * as grid from './gala-grid.js';
import * as dice from './gala-dice.js';

import * as clocks from './gala-clocks.js';
import * as lab from './gala-lab.js';
import * as belts from './gala-belts.js';
import * as gears from './gala-transmission.js';

export const models=new Map();
for(const group of [coin,digital,puzzles,letters,blocks,cuts,nets,paper,track,grid,dice,lab,belts,gears,clocks]) {
  for(const id of group.ids) {
    if(models.has(id))throw Error('Doppeltes Modell '+id);
    models.set(id,group.makeModel);
  }
}
