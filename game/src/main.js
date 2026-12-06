'use strict';

// main.js - boot. The page loads the modules in order; this one starts the
// engine and then answers the two diagnostic doors: ?shot=<name> stages a
// screenshot frame, ?playtest=1 plays the whole night and reports.

window.addEventListener('DOMContentLoaded', function () {
  LK.engine.boot();
  var q = new URLSearchParams(window.location.search);
  if (q.has('shot')) {
    var known = ['cover', 'cottage', 'lamp', 'ending'];
    LK.shots.apply(known.indexOf(q.get('shot')) >= 0 ? q.get('shot') : 'cover');
  } else if (q.has('playtest')) {
    LK.selfcheck.run();
  }
});
