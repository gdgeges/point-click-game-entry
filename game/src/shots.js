'use strict';

// shots.js - staged, frozen frames for the screenshots.
// Each shot sets the state the picture claims, parks Wren, freezes the
// clock, and puts the spoken line on the plate, so a headless browser can
// photograph the game's own code telling the truth about itself.

window.LK = window.LK || {};
LK.shots = {};

LK.shots.plate = function (who, text) {
  document.getElementById('plate').classList.remove('resting');
  document.getElementById('plateWho').textContent = who;
  document.getElementById('plateText').textContent = text;
  LK.ui.current = ['shot', text];
};

LK.shots.apply = function (name) {
  document.getElementById('startCard').hidden = true;
  var S = LK.S;
  if (name === 'cover') {
    LK.frozenT = 2.0;
    S.flags.metMara = true;
    LK.give('lantern'); LK.give('wrench');
    S.wren.x = 452; S.wren.y = 640; S.wren.face = 1;
    LK.shots.plate('Mara', 'If it is dark when she rounds the point, she will come straight onto the Teeth. Forty years that light has kept her off them.');
  } else if (name === 'cottage') {
    LK.frozenT = 1.0;
    S.room = 'cottage';
    S.flags.windowPried = true; S.flags.readLog = true;
    LK.give('lantern'); LK.give('wrench'); LK.give('key'); LK.give('matches'); LK.give('logbook');
    S.wren.x = 700; S.wren.y = 640; S.wren.face = -1;
    LK.shots.plate('', '"Wren can be trusted with the rest." It is written down, so it is an order.');
  } else if (name === 'lamp') {
    LK.frozenT = 3.0;
    S.room = 'lamp';
    S.flags.oilIn = true; S.flags.fuseIn = true; S.flags.canFilled = true;
    LK.give('lantern'); LK.give('oilcan'); LK.give('matches');
    S.wren.x = 486; S.wren.y = 640; S.wren.face = 1;
    LK.shots.plate('Wren', 'Oil in, coil seated, reservoir full. One dry match is all the night has left to ask of me.');
  } else if (name === 'ending') {
    LK.frozenT = 4.2;
    S.room = 'lamp';
    S.flags.oilIn = true; S.flags.fuseIn = true; S.flags.lampLit = true;
    LK.give('lantern');
    S.wren.x = 470; S.wren.y = 640; S.wren.face = 1;
    LK.shots.plate('', 'Far out, three lights answer: the Meridian, altering course, safe. And low on the water, a small boat rows into the light.');
  }
  LK.ui.refreshInventory();
  document.title = 'SHOT ' + name;
};
