'use strict';

// engine.js - the machinery between the player's hand and the story.
// It owns the canvas, the clock, Wren's feet and the mouse. A click walks
// Wren to the hotspot, then the story answers; travel hotspots change the
// room once their lines have been heard. Nothing in here knows the plot.

window.LK = window.LK || {};
LK.engine = { pending: null, lastTs: 0, t: 0, chimed: false };

LK.engine.room = function () { return LK.ROOMS[LK.S.room]; };

LK.engine.travel = function (roomId) {
  LK.S.room = roomId;
  var enter = LK.ROOMS[roomId].enter;
  LK.S.wren.x = enter.x;
  LK.S.wren.y = enter.y;
  LK.S.wren.tx = enter.x;
  LK.S.wren.walking = false;
  LK.engine.pending = null;
};

LK.engine.afterLines = function (spot) {
  return function () {
    if (spot && spot.go) {
      var dest = spot.go();
      if (dest) { LK.engine.travel(dest); return; }
    }
    if (LK.S.flags.lampLit && !LK.S.flags.endingSeen) {
      if (!LK.engine.chimed) { LK.engine.chimed = true; LK.audio.chime(); }
      LK.ui.showEnding();
    }
  };
};

LK.engine.dispatch = function (spot) {
  var S = LK.S;
  if (S.held && spot.act) {
    var item = S.held;
    LK.hold(null);
    LK.ui.refreshInventory();
    var lines = LK.story.useOn(item, spot.id);
    if (spot.id === 'window' && S.flags.windowPried) LK.audio.thunk();
    LK.ui.say(lines, LK.engine.afterLines(spot));
    return;
  }
  if (spot.act) {
    var out = LK.story[spot.act]();
    if (spot.id === 'window' && S.flags.windowPried) LK.audio.thunk();
    LK.ui.say(out, LK.engine.afterLines(spot));
    return;
  }
  if (spot.go) {
    var dest = spot.go();
    if (dest) LK.engine.travel(dest);
  }
};

LK.engine.clickSpot = function (spot) {
  var w = LK.S.wren;
  var dx = spot.sx - w.x;
  var dy = spot.sy - w.y;
  if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
    LK.engine.dispatch(spot);
    return;
  }
  w.tx = spot.sx;
  w.ty = spot.sy;
  w.face = dx >= 0 ? 1 : -1;
  w.walking = true;
  LK.engine.pending = spot;
};

LK.engine.step = function (dt) {
  var w = LK.S.wren;
  if (!w.walking) return;
  var dx = w.tx - w.x;
  var dy = (w.ty || w.y) - w.y;
  var dist = Math.sqrt(dx * dx + dy * dy);
  var stride = 350 * dt;
  if (dist <= stride) {
    w.x = w.tx; w.y = w.ty || w.y;
    w.walking = false;
    var spot = LK.engine.pending;
    LK.engine.pending = null;
    if (spot) LK.engine.dispatch(spot);
  } else {
    w.x += (dx / dist) * stride;
    w.y += (dy / dist) * stride;
    w.face = dx >= 0 ? 1 : -1;
  }
};

LK.engine.hit = function (x, y) {
  var spots = LK.engine.room().hotspots;
  for (var i = spots.length - 1; i >= 0; i--) {
    var s = spots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
  }
  return null;
};

LK.engine.draw = function (ctx) {
  var t = (LK.frozenT !== undefined && LK.frozenT !== null) ? LK.frozenT : LK.engine.t;
  var room = LK.engine.room();
  room.paint(ctx, t);
  var w = LK.S.wren;
  var bob = w.walking ? Math.abs(Math.sin(LK.engine.t * 11)) * 3 : 0;
  LK.paint.wren(ctx, w.x, w.y - bob, w.face, 122, LK.has('lantern'));
  if (LK.S.room === 'dock') LK.paint.rain(ctx, t, 1234, 130);
};

LK.engine.frame = function (ts) {
  var dt = Math.min(0.05, (ts - LK.engine.lastTs) / 1000 || 0);
  LK.engine.lastTs = ts;
  LK.engine.t += dt;
  LK.engine.step(dt);
  var ctx = LK.engine.ctx;
  ctx.clearRect(0, 0, LK.paint.W, LK.paint.H);
  LK.engine.draw(ctx);
  requestAnimationFrame(LK.engine.frame);
};

LK.engine.toGame = function (ev) {
  var rect = LK.engine.canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) * (LK.paint.W / rect.width),
    y: (ev.clientY - rect.top) * (LK.paint.H / rect.height),
    cx: ev.clientX - rect.left,
    cy: ev.clientY - rect.top
  };
};

LK.resetAll = function () {
  LK.S = LK.freshState();
  LK.engine.chimed = false;
  LK.engine.pending = null;
  LK.ui.queue = [];
  LK.ui.current = null;
  LK.ui.refreshInventory();
  LK.ui.say(LK.TEXT.opening);
};

LK.engine.boot = function () {
  LK.engine.canvas = document.getElementById('game');
  LK.engine.ctx = LK.engine.canvas.getContext('2d');
  var canvas = LK.engine.canvas;

  canvas.addEventListener('mousemove', function (ev) {
    var p = LK.engine.toGame(ev);
    LK.ui.moveCursor(p.cx, p.cy);
    if (LK.ui.busy()) { LK.ui.setCursor(null); return; }
    var spot = LK.engine.hit(p.x, p.y);
    if (!spot) { LK.ui.setCursor(null); return; }
    if (LK.S.held && spot.act) {
      LK.ui.setCursor('Use ' + LK.ITEMS[LK.S.held].name + ' on \u00b7 ' + spot.name);
    } else {
      LK.ui.setCursor(spot.verb + ' \u00b7 ' + spot.name);
    }
  });

  canvas.addEventListener('click', function (ev) {
    LK.audio.start();
    if (!document.getElementById('startCard').hidden) return;
    if (LK.ui.busy()) { LK.ui.advance(); return; }
    var p = LK.engine.toGame(ev);
    var spot = LK.engine.hit(p.x, p.y);
    if (spot) LK.engine.clickSpot(spot);
  });

  document.getElementById('plate').addEventListener('click', function () {
    if (LK.ui.busy()) LK.ui.advance();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'h' || ev.key === 'H') {
      LK.ui.say([['Wren (thinking)', LK.story.hint()]]);
    }
    if (ev.key === 'm' || ev.key === 'M') {
      var muted = LK.audio.toggle();
      document.getElementById('muteBtn').textContent = muted ? 'Weather: off' : 'Weather: on';
    }
    if ((ev.key === ' ' || ev.key === 'Enter') && LK.ui.busy()) {
      ev.preventDefault();
      LK.ui.advance();
    }
  });

  LK.ui.wire();
  LK.ui.refreshInventory();
  requestAnimationFrame(LK.engine.frame);
};
