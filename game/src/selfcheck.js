'use strict';

// selfcheck.js - the game plays itself.
// Open game/index.html?playtest=1 and this script drives the real story
// functions through the canonical night: six wrong turns that must be
// refused, the whole solution in order, Mara's memory beats, a sweep of
// every hotspot in every room, and the hint at both ends of the night.
// The verdict lands in the page title and in #playtestReport as JSON.

window.LK = window.LK || {};
LK.selfcheck = {};

LK.selfcheck.run = function () {
  document.getElementById('startCard').hidden = true;
  var results = [];
  var check = function (name, ok) { results.push({ name: name, pass: !!ok }); };
  var T = LK.TEXT, st = LK.story;

  LK.S = LK.freshState();
  var hintAtStart = (st.hint() === T.hints.start);

  // the six wrong turns, each refused with its story reason
  check('refuse: light the lamp with no oil and no fuse', st.actLens() === T.lampRefuseDry && !LK.S.flags.lampLit);
  check('refuse: fill pockets at the oil drum with no can', st.actDrum() === T.drumNoCan && !LK.S.flags.canFilled);
  check('refuse: pry the cottage window with bare hands', st.actWindow() === T.windowStuck && !LK.S.flags.windowPried);
  check('refuse: search the boat before reading the logbook', st.actBoat() === T.boatEarly && !LK.S.flags.boatSearched);
  check('refuse: open the storehouse without the brass key', st.actStoreDoor() === T.storeLocked && !LK.S.flags.storeOpen);
  check('refuse: fit the fuse box with no spare coil', st.actFusebox() === T.fuseboxRefuse && !LK.S.flags.fuseIn);

  // the canonical night, step by step
  check('Mara\u2019s first talk gives the storm lantern', st.talkMara() === T.maraFirst && LK.has('lantern'));
  check('Mara answers the Tomas topic', st.maraTopic('tomas') === T.maraTomas && LK.S.flags.askedTomas);
  check('the dock crate gives the iron wrench', st.actCrate() === T.crateOpen && LK.has('wrench'));
  check('the wrench pries the cottage window', st.actWindow() === T.windowPried && LK.S.flags.windowPried);
  check('the coat gives the brass key', st.actCoat() === T.coat && LK.has('key'));
  check('the mantel gives the matches', st.actMantel() === T.mantel && LK.has('matches'));
  check('the logbook tells where the fuse went', st.actLogbook() === T.logbook && LK.S.flags.readLog);
  check('the rowboat gives up the spare fuse', st.actBoat() === T.boatSearch && LK.has('fuse'));
  check('Mara remembers the searched boat', st.talkMara() === T.maraBoatSeen && LK.S.flags.maraSawBoat);
  check('the brass key opens the storehouse', st.actStoreDoor() === T.storeUnlock && LK.S.flags.storeOpen);
  check('the shelf gives the oil can', st.actShelf() === T.shelf && LK.has('oilcan'));
  check('the drum fills the can', st.actDrum() === T.drumFill && LK.S.flags.canFilled);
  check('the reservoir takes the oil', st.actReservoir() === T.reservoirPour && LK.S.flags.oilIn);
  check('the fuse box takes the coil', st.actFusebox() === T.fuseboxFit && LK.S.flags.fuseIn);
  check('the lamp lights and the ending fires', st.actLens() === T.lampLight && LK.S.flags.lampLit);
  check('Mara has the last word', st.talkMara() === T.maraFinal && !!LK.S.flags.maraFinalSaid);

  var hintAtEnd = (st.hint() === T.hints.done);

  // sweep: every hotspot that can speak, in every room, answers and none throws
  var sweep = function (roomIds) {
    var ok = true, count = 0;
    LK.S = LK.freshState();
    roomIds.forEach(function (rid) {
      LK.ROOMS[rid].hotspots.forEach(function (spot) {
        if (!spot.act) return;
        count++;
        try {
          var lines = LK.story[spot.act]();
          if (!Array.isArray(lines) || lines.length < 1) ok = false;
        } catch (e) { ok = false; }
      });
    });
    return ok && count > 0;
  };
  check('sweep: dock and cottage hotspots all answer', sweep(['dock', 'cottage']));
  check('sweep: storehouse and lamp room hotspots all answer', sweep(['storehouse', 'lamp']));
  check('every item carries a name and an examine line', Object.keys(LK.ITEMS).every(function (k) {
    return LK.ITEMS[k].name && LK.ITEMS[k].examine;
  }));
  check('the hint knows the start and the end of the night', hintAtStart && hintAtEnd);

  var passed = results.filter(function (r) { return r.pass; }).length;
  var verdict = (passed === results.length) ? 'PLAYTEST PASS ' + passed + '/' + results.length
                                             : 'PLAYTEST FAIL ' + passed + '/' + results.length;
  document.title = verdict;
  var pre = document.getElementById('playtestReport');
  pre.hidden = false;
  pre.textContent = JSON.stringify({ verdict: verdict, results: results }, null, 2);
  if (window.console) console.log(verdict);
  return results;
};
