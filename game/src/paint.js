'use strict';

// paint.js - every brush the game owns.
// Flat night colours, hard silhouettes, warm points of lamplight. Rooms call
// these helpers and add their own furniture; figures are drawn standing on
// a floor line, feet at (x, y), facing left or right.

window.LK = window.LK || {};
LK.paint = {};

LK.paint.W = 1280;
LK.paint.H = 720;

LK.paint.grad = function (ctx, y0, y1, stops) {
  var g = ctx.createLinearGradient(0, y0, 0, y1);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, LK.paint.W, y1 - y0);
  return g;
};

LK.paint.rect = function (ctx, x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
};

LK.paint.poly = function (ctx, pts, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fill();
};

LK.paint.circle = function (ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

// A small deterministic random stream, so a staged frame rains the same
// rain every time it is drawn.
LK.paint.rng = function (seed) {
  var s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

LK.paint.rain = function (ctx, t, seed, count) {
  var rnd = LK.paint.rng(seed);
  ctx.strokeStyle = 'rgba(174, 194, 224, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (var i = 0; i < count; i++) {
    var x = rnd() * (LK.paint.W + 200) - 100;
    var y = rnd() * LK.paint.H;
    var drift = (t * 0.9 + rnd() * 0.2) % 1;
    y = (y + drift * 160) % LK.paint.H;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 26);
  }
  ctx.stroke();
};

LK.paint.sea = function (ctx, y, h, t) {
  LK.paint.grad(ctx, y, y + h, [[0, '#16283f'], [1, '#0a1524']]);
  ctx.strokeStyle = 'rgba(190, 214, 240, 0.25)';
  ctx.lineWidth = 2;
  var rnd = LK.paint.rng(77);
  ctx.beginPath();
  for (var i = 0; i < 46; i++) {
    var sx = rnd() * LK.paint.W;
    var sy = y + 8 + rnd() * (h - 16);
    var len = 14 + rnd() * 30;
    var wob = Math.sin(t * 1.4 + sx * 0.05) * 3;
    ctx.moveTo(sx, sy + wob);
    ctx.lineTo(sx + len, sy + wob);
  }
  ctx.stroke();
};

// The Meridian: a low black hull, two masts, three lights that burn whether
// or not anyone is watching. lit=false draws her dark and running blind.
LK.paint.ship = function (ctx, x, y, s, lit) {
  ctx.save();
  ctx.translate(x, y + Math.sin(LK.t * 0.9) * 2 * s);
  ctx.scale(s, s);
  LK.paint.poly(ctx, [[-150, 0], [150, 0], [118, 26], [-118, 26]], '#060b14');
  LK.paint.rect(ctx, -3, -92, 5, 92, '#060b14');
  LK.paint.rect(ctx, 62, -74, 4, 74, '#060b14');
  LK.paint.rect(ctx, -96, -34, 74, 20, '#060b14');
  if (lit) {
    var glow = ctx.createRadialGradient(0, -20, 2, 0, -20, 90);
    glow.addColorStop(0, 'rgba(255, 214, 130, 0.20)');
    glow.addColorStop(1, 'rgba(255, 214, 130, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-160, -120, 320, 150);
    LK.paint.circle(ctx, -60, -22, 4.5, '#ffd982');
    LK.paint.circle(ctx, 0, -30, 4.5, '#ffd982');
    LK.paint.circle(ctx, 60, -22, 4.5, '#ffd982');
  }
  ctx.restore();
};

LK.paint.glow = function (ctx, x, y, r, strength) {
  var g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, 'rgba(255, 205, 110, ' + strength + ')');
  g.addColorStop(1, 'rgba(255, 205, 110, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
};

// Wren: mustard oilskin, sou'wester hat, the storm lantern in her hand once
// Mara has given it. h is her height in pixels.
LK.paint.wren = function (ctx, x, y, face, h, hasLantern) {
  var u = h / 120;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face * u, u);
  // coat
  LK.paint.poly(ctx, [[-13, 0], [-10, -62], [-6, -84], [6, -84], [10, -62], [14, 0], [5, 0], [2, -40], [-3, 0]], '#c79a3b');
  LK.paint.poly(ctx, [[-10, -62], [-6, -84], [6, -84], [10, -62], [8, -58], [-8, -58]], '#a87f2d');
  // head and sou'wester
  LK.paint.circle(ctx, 0, -94, 10, '#d9a37e');
  LK.paint.poly(ctx, [[-15, -100], [15, -100], [9, -108], [-7, -108]], '#8a6524');
  LK.paint.rect(ctx, -7, -112, 14, 5, '#8a6524');
  // arm and lantern
  LK.paint.poly(ctx, [[8, -58], [20, -38], [17, -34], [6, -52]], '#a87f2d');
  if (hasLantern) {
    LK.paint.rect(ctx, 15, -36, 9, 13, '#2c2c34');
    LK.paint.circle(ctx, 19.5, -29, 3.4, '#ffd982');
  }
  ctx.restore();
  if (hasLantern) LK.paint.glow(ctx, x + face * 20 * u, y - 29 * u, 60 * u, 0.30);
};

// Mara: dark shawl, long skirt, hair pinned up, a net-mender's patience.
LK.paint.mara = function (ctx, x, y, h) {
  var u = h / 120;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  LK.paint.poly(ctx, [[-17, 0], [-9, -58], [9, -58], [17, 0]], '#3d4b63');
  LK.paint.poly(ctx, [[-13, -56], [0, -86], [13, -56], [10, -48], [-10, -48]], '#5d2f35');
  LK.paint.circle(ctx, 0, -94, 10, '#c98f6d');
  LK.paint.poly(ctx, [[-10, -98], [10, -98], [6, -106], [-6, -106]], '#2a2a30');
  LK.paint.circle(ctx, 0, -105, 4, '#2a2a30');
  // basket at her feet
  LK.paint.poly(ctx, [[16, 0], [34, 0], [31, -12], [19, -12]], '#6d5230');
  ctx.restore();
};
