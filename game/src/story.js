'use strict';

// story.js - what happens when Wren touches the world.
// Every hotspot act returns the lines it speaks and changes LK.S to match.
// The engine (engine.js) only walks Wren over and hands her the lines;
// all consequence lives here, so the self-check can play the same night
// without a screen.

window.LK = window.LK || {};

LK.story = {};

var F = function () { return LK.S.flags; };

// --- Mara -----------------------------------------------------------------

LK.story.talkMara = function () {
  var f = F();
  if (f.lampLit && !f.maraFinalSaid) {
    f.maraFinalSaid = true;
    return LK.TEXT.maraFinal;
  }
  if (!f.metMara) {
    f.metMara = true;
    LK.give('lantern');
    return LK.TEXT.maraFirst;
  }
  if (f.boatSearched && !f.maraSawBoat) {
    f.maraSawBoat = true;
    return LK.TEXT.maraBoatSeen;
  }
  if (!f.askedTomas) return LK.story.maraTopic('tomas');
  if (!f.askedShip) return LK.story.maraTopic('ship');
  if (!f.askedLamp) return LK.story.maraTopic('lamp');
  f.idleFlip = !f.idleFlip;
  return [LK.TEXT.maraIdle[f.idleFlip ? 1 : 0]];
};

LK.story.maraTopic = function (topic) {
  var f = F();
  if (topic === 'tomas') { f.askedTomas = true; return LK.TEXT.maraTomas; }
  if (topic === 'ship') { f.askedShip = true; return LK.TEXT.maraShip; }
  if (topic === 'lamp') { f.askedLamp = true; return LK.TEXT.maraLamp; }
  return LK.TEXT.maraTopics;
};

// --- The dock ---------------------------------------------------------------

LK.story.actCrate = function () {
  if (LK.has('wrench')) return LK.TEXT.crateAgain;
  LK.give('wrench');
  return LK.TEXT.crateOpen;
};

LK.story.actBoard = function () { return LK.TEXT.board; };
LK.story.actGull = function () { return LK.TEXT.gull; };
LK.story.actSea = function () { return LK.TEXT.sea; };

LK.story.actBoat = function () {
  var f = F();
  if (f.boatSearched) return LK.TEXT.boatAgain;
  if (!f.readLog) return LK.TEXT.boatEarly;
  f.boatSearched = true;
  LK.give('fuse');
  return LK.TEXT.boatSearch;
};

// --- The cottage --------------------------------------------------------------

LK.story.actWindow = function () {
  var f = F();
  if (f.windowPried) return LK.TEXT.windowOpen;
  if (!LK.has('wrench')) return LK.TEXT.windowStuck;
  f.windowPried = true;
  return LK.TEXT.windowPried;
};

LK.story.actCoat = function () {
  if (LK.has('key')) return LK.TEXT.coatAgain;
  LK.give('key');
  return LK.TEXT.coat;
};

LK.story.actMantel = function () {
  if (LK.has('matches')) return LK.TEXT.mantelAgain;
  LK.give('matches');
  return LK.TEXT.mantel;
};

LK.story.actPortrait = function () { return LK.TEXT.portrait; };

LK.story.actClock = function () {
  return [['', 'The clock stopped at twelve, mid-chime by the look of its hands. Whatever broke in this house tonight, it broke at midnight - the same hour the lamp went out.']];
};

LK.story.actLogbook = function () {
  var f = F();
  if (f.readLog) return LK.TEXT.logbookAgain;
  f.readLog = true;
  LK.give('logbook');
  return LK.TEXT.logbook;
};

// --- The storehouse -----------------------------------------------------------

LK.story.actStoreDoor = function () {
  var f = F();
  if (f.storeOpen) return LK.TEXT.storeEnter;
  if (!LK.has('key')) return LK.TEXT.storeLocked;
  f.storeOpen = true;
  return LK.TEXT.storeUnlock;
};

LK.story.actShelf = function () {
  if (LK.has('oilcan')) return LK.TEXT.shelfAgain;
  LK.give('oilcan');
  return LK.TEXT.shelf;
};

LK.story.actSacks = function () { return LK.TEXT.sacks; };

LK.story.actDrum = function () {
  var f = F();
  if (!LK.has('oilcan')) return LK.TEXT.drumNoCan;
  if (f.canFilled) return LK.TEXT.drumFull;
  f.canFilled = true;
  return LK.TEXT.drumFill;
};

// --- The lamp room --------------------------------------------------------------

LK.story.actReservoir = function () {
  var f = F();
  if (f.oilIn) return LK.TEXT.reservoirDone;
  if (!LK.has('oilcan')) return LK.TEXT.reservoirEmpty;
  if (!LK.S.flags.canFilled) {
    return [['Wren', 'The can is empty. Pouring air into the reservoir helps no one - the drum in the storehouse first.']];
  }
  f.oilIn = true;
  return LK.TEXT.reservoirPour;
};

LK.story.actFusebox = function () {
  var f = F();
  if (f.fuseIn) return LK.TEXT.fuseboxDone;
  if (!LK.has('fuse')) return LK.TEXT.fuseboxRefuse;
  f.fuseIn = true;
  return LK.TEXT.fuseboxFit;
};

LK.story.actChart = function () {
  return [['', 'The chart of the harbour mouth, Tomas\u2019s soundings pencilled in over thirty years. The Teeth are marked in red, thick as a warning can be drawn.']];
};

LK.story.actLens = function () {
  var f = F();
  if (f.lampLit) return [['', 'The great lamp turns above the harbour, steady and sure. It will burn until long past dawn.']];
  if (!LK.has('matches')) {
    if (!f.oilIn && !f.fuseIn) return LK.TEXT.lampRefuseDry;
    return [['Wren', 'Oil and fuse are ready, but I have nothing to strike. The matches are in the cottage, on the mantel, where Tomas always kept them.']];
  }
  if (!f.oilIn && !f.fuseIn) return LK.TEXT.lampRefuseDry;
  if (!f.oilIn) return LK.TEXT.lampRefuseOil;
  if (!f.fuseIn) return LK.TEXT.lampRefuseFuse;
  f.lampLit = true;
  return LK.TEXT.lampLight;
};

// --- Using one thing on another -------------------------------------------------

LK.story.useOn = function (item, spotId) {
  if (item === 'wrench' && spotId === 'window') return LK.story.actWindow();
  if (item === 'key' && spotId === 'storedoor') return LK.story.actStoreDoor();
  if (item === 'oilcan' && spotId === 'drum') return LK.story.actDrum();
  if (item === 'oilcan' && spotId === 'reservoir') return LK.story.actReservoir();
  if (item === 'fuse' && spotId === 'fusebox') return LK.story.actFusebox();
  if (item === 'matches' && spotId === 'lens') return LK.story.actLens();
  if (item === 'lantern') {
    return [['Wren', 'The lantern is for seeing by, not for using on things. It is doing its work already.']];
  }
  var it = LK.ITEMS[item];
  return [['Wren', 'No. ' + (it ? it.name : 'That') + ' does not belong there, and the night is too short for guessing.']];
};

LK.story.examine = function (item) {
  var it = LK.ITEMS[item];
  return [['', it ? it.examine : 'Nothing to say about it.']];
};

// --- What Wren thinks (the hint) --------------------------------------------------

LK.story.hint = function () {
  var f = F();
  var T = LK.TEXT.hints;
  if (f.lampLit) return T.done;
  if (!f.metMara) return T.start;
  if (!LK.has('wrench')) return T.lantern;
  if (!f.windowPried) return T.wrench;
  if (!f.readLog) return (LK.has('key') || LK.has('matches')) ? T.cottage : T.window;
  if (!f.boatSearched) return T.fuseKnown;
  if (!f.storeOpen) return T.fuse;
  if (!LK.has('oilcan') || !f.canFilled) return T.store;
  if (!(f.oilIn && f.fuseIn)) return T.oil;
  return T.ready;
};
