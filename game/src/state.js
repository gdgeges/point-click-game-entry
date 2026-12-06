'use strict';

// state.js - the night's memory.
// One plain object holds everything the game knows: where Wren stands, what
// she carries, and every small change the player has made to Gull Rock.
// The story functions in story.js read and write it; nothing else keeps state.

window.LK = window.LK || {};

LK.ITEMS = {
  lantern: {
    name: 'Storm Lantern',
    examine: 'Mara\u2019s storm lantern, trimmed and full. It throws a small, steady circle of light that the rain cannot quite put out.'
  },
  wrench: {
    name: 'Iron Wrench',
    examine: 'A heavy iron wrench, cold as the sea. Good for bolts, hinges, and windows that have swollen shut.'
  },
  key: {
    name: 'Brass Key',
    examine: 'The storehouse key, brass gone green at the edges. Tomas kept it in his coat pocket for thirty years.'
  },
  matches: {
    name: 'Matchbox',
    examine: 'A box of long matches from the mantel. The striking strip is worn, but the heads are dry.'
  },
  logbook: {
    name: 'Logbook',
    examine: 'The keeper\u2019s logbook, in Tomas\u2019s square hand. The last entry is the one that matters.'
  },
  oilcan: {
    name: 'Oil Can',
    examine: 'A keeper\u2019s oil can with a long spout, made for filling the lamp reservoir without spilling a drop.'
  },
  fuse: {
    name: 'Spare Fuse Coil',
    examine: 'A coil of fuse wire for the lamp\u2019s ignition box, none the worse for its night in the rowboat.'
  }
};

LK.freshState = function () {
  return {
    room: 'dock',
    wren: { x: 300, y: 618, face: 1, walking: false, tx: 300 },
    inventory: [],
    held: null,
    flags: {
      metMara: false,        // first talk done, lantern given
      askedTomas: false,     // Mara topic: Tomas
      askedShip: false,      // Mara topic: the Meridian
      askedLamp: false,      // Mara topic: the lamp
      windowPried: false,    // cottage window opened with the wrench
      readLog: false,        // logbook read: the fuse went to the boat
      boatSearched: false,   // spare fuse recovered from the rowboat
      maraSawBoat: false,    // Mara has commented on the searched boat
      storeOpen: false,      // storehouse unlocked with the brass key
      canFilled: false,      // oil can filled at the drum
      oilIn: false,          // reservoir filled
      fuseIn: false,         // fuse coil fitted
      lampLit: false,        // the great lamp burns again
      maraFinalSaid: false,  // Mara has spoken her last word
      idleFlip: false,       // alternates Mara's idle lines
      endingSeen: false      // the ending card has been shown
    }
  };
};

LK.S = LK.freshState();

LK.has = function (item) {
  return LK.S.inventory.indexOf(item) !== -1;
};

LK.give = function (item) {
  if (!LK.has(item)) LK.S.inventory.push(item);
};

LK.hold = function (item) {
  LK.S.held = (LK.S.held === item) ? null : item;
};
