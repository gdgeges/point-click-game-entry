'use strict';

// rooms.js - the four rooms of Gull Rock: what they look like and what can
// be touched in them. Each hotspot names its verb for the cursor, the spot
// Wren walks to, and the story function that answers. Travel hotspots carry
// a `go` room instead of a story function.

window.LK = window.LK || {};

function hs(id, name, verb, x, y, w, h, sx, sy, act, go) {
  return { id: id, name: name, verb: verb, x: x, y: y, w: w, h: h, sx: sx, sy: sy, act: act || null, go: go || null };
}

// ---------------------------------------------------------------- the dock

function paintDock(ctx, t) {
  var P = LK.paint, f = LK.S.flags;
  P.grad(ctx, 0, 470, [[0, '#0b1626'], [0.7, '#132741'], [1, '#1a3050']]);
  // the rock and the tower, far left
  P.poly(ctx, [[0, 470], [30, 300], [70, 170], [150, 170], [185, 300], [200, 470]], '#0d1622');
  P.rect(ctx, 78, 60, 62, 115, '#0a1220');
  P.poly(ctx, [[70, 62], [148, 62], [109, 26]], '#0a1220');
  if (f.lampLit) {
    P.glow(ctx, 109, 92, 90, 0.5);
    P.circle(ctx, 109, 92, 9, '#ffd982');
    var bx = 109 + Math.cos(t * 0.35) * 300;
    P.poly(ctx, [[109, 92], [bx + 420, 40], [bx + 420, 150]], 'rgba(255, 214, 130, 0.07)');
  } else {
    P.circle(ctx, 109, 92, 9, '#1d2c44');
  }
  // sea across the back, the Meridian on it
  P.sea(ctx, 300, 170, t);
  P.ship(ctx, 985, 356, 0.9, true);
  // the cottage, left of centre, and its lean-to storehouse
  P.rect(ctx, 190, 330, 270, 230, '#1c2735');
  P.poly(ctx, [[175, 332], [325, 268], [475, 332]], '#101a28');
  P.rect(ctx, 285, 405, 65, 75, f.windowPried ? '#3a2c18' : '#0e1a2c');
  ctx.strokeStyle = '#060b14'; ctx.lineWidth = 4;
  ctx.strokeRect(285, 405, 65, 75);
  ctx.beginPath(); ctx.moveTo(317, 405); ctx.lineTo(317, 480); ctx.stroke();
  if (f.windowPried) P.glow(ctx, 317, 442, 55, 0.35);
  P.rect(ctx, 460, 395, 140, 165, '#18222f');
  P.poly(ctx, [[452, 397], [530, 356], [608, 397]], '#0e1725');
  P.rect(ctx, 502, 432, 58, 128, f.storeOpen ? '#4a3a20' : '#0c1524');
  ctx.strokeStyle = '#060b14'; ctx.strokeRect(502, 432, 58, 128);
  // dock planks
  P.grad(ctx, 470, 720, [[0, '#2a2019'], [1, '#171208']]);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3;
  for (var i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 500 + i * 28); ctx.lineTo(1280, 492 + i * 30); ctx.stroke(); }
  // harbour board with Pip asleep on top
  P.rect(ctx, 1018, 398, 10, 124, '#241a10');
  P.rect(ctx, 1130, 398, 10, 124, '#241a10');
  P.rect(ctx, 1006, 392, 146, 96, '#31241a');
  ctx.strokeStyle = '#171008'; ctx.strokeRect(1006, 392, 146, 96);
  P.rect(ctx, 1020, 406, 118, 10, '#c9b489');
  P.rect(ctx, 1020, 428, 96, 8, '#8d9db5');
  P.rect(ctx, 1020, 448, 108, 8, '#a08b62');
  // Pip: a small white comma of a gull
  P.circle(ctx, 1058, 384, 11, '#dfe6ee');
  P.circle(ctx, 1070, 378, 6, '#dfe6ee');
  P.poly(ctx, [[1075, 378], [1084, 381], [1075, 383]], '#d9a441');
  // crate
  P.rect(ctx, 792, 548, 92, 76, '#4a3823');
  ctx.strokeStyle = '#2c2013'; ctx.lineWidth = 4; ctx.strokeRect(792, 548, 92, 76);
  ctx.beginPath(); ctx.moveTo(792, 548); ctx.lineTo(884, 624); ctx.moveTo(884, 548); ctx.lineTo(792, 624); ctx.stroke();
  // Mara, waiting by the water
  LK.paint.mara(ctx, 700, 640, 122);
  // the rowboat, riding at the dock's edge
  P.poly(ctx, [[918, 556], [1180, 556], [1130, 606], [962, 606]], '#3a2a18');
  P.poly(ctx, [[918, 556], [1180, 556], [1164, 572], [934, 572]], '#543e24');
  P.rect(ctx, 960, 540, 150, 8, '#2c2013');
  P.poly(ctx, [[1000, 548], [1150, 500], [1156, 508], [1006, 556]], '#2c2013');
}

function paintCottage(ctx, t) {
  var P = LK.paint, f = LK.S.flags;
  P.grad(ctx, 0, 720, [[0, '#241a12'], [1, '#17100a']]);
  P.rect(ctx, 0, 0, 1280, 560, '#2b2016');
  // floorboards
  P.grad(ctx, 560, 720, [[0, '#3a2a19'], [1, '#241708']]);
  // window, left wall, pried open
  P.rect(ctx, 92, 300, 108, 172, '#0d1830');
  ctx.strokeStyle = '#120c06'; ctx.lineWidth = 6; ctx.strokeRect(92, 300, 108, 172);
  if (f.windowPried) { P.poly(ctx, [[92, 300], [150, 322], [150, 452], [92, 472]], '#13264a'); }
  // fireplace and mantel, centre-left
  P.rect(ctx, 300, 380, 180, 180, '#1d130b');
  P.rect(ctx, 330, 440, 120, 120, '#0d0805');
  var fl = 0.75 + Math.sin(t * 9.3) * 0.12 + Math.sin(t * 23.7) * 0.08;
  P.glow(ctx, 390, 520, 72 * fl, 0.42);
  P.poly(ctx, [[352, 560], [390, 478], [428, 560]], 'rgba(255, 140, 50, 0.85)');
  P.poly(ctx, [[368, 560], [390, 508], [412, 560]], 'rgba(255, 205, 110, 0.9)');
  P.rect(ctx, 286, 356, 208, 22, '#120c06');
  // the stopped clock on the mantel
  P.circle(ctx, 336, 330, 24, '#0f0b07');
  ctx.strokeStyle = '#c9b489'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(336, 330, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(336, 330); ctx.lineTo(336, 314); ctx.moveTo(336, 330); ctx.lineTo(347, 335); ctx.stroke();
  // portrait of the brothers
  P.rect(ctx, 566, 258, 118, 128, '#101820');
  ctx.strokeStyle = '#6d5a33'; ctx.lineWidth = 5; ctx.strokeRect(566, 258, 118, 128);
  P.circle(ctx, 600, 310, 15, '#8a6a4d'); P.circle(ctx, 650, 310, 15, '#75573d');
  P.poly(ctx, [[580, 386], [586, 336], [616, 336], [620, 386]], '#233246');
  P.poly(ctx, [[632, 386], [638, 336], [668, 336], [672, 386]], '#2c2434');
  // desk with the logbook
  P.rect(ctx, 756, 486, 176, 16, '#241708');
  P.rect(ctx, 766, 502, 14, 60, '#1a1006'); P.rect(ctx, 904, 502, 14, 60, '#1a1006');
  P.rect(ctx, 800, 462, 74, 24, '#5d2f35');
  P.rect(ctx, 806, 466, 62, 4, '#c9b489');
  // coat on its hook by the door
  P.poly(ctx, [[1022, 348], [1058, 330], [1094, 348], [1102, 470], [1072, 470], [1058, 420], [1044, 470], [1014, 470]], '#31435c');
  P.circle(ctx, 1058, 336, 13, '#c98f6d');
  P.rect(ctx, 1046, 318, 24, 8, '#1d2c44');
}

function paintStorehouse(ctx, t) {
  var P = LK.paint;
  P.rect(ctx, 0, 0, 1280, 570, '#1a1d20');
  P.grad(ctx, 570, 720, [[0, '#26221c'], [1, '#171410']]);
  // shelves along the back wall
  for (var s = 0; s < 3; s++) {
    P.rect(ctx, 120, 210 + s * 110, 420, 12, '#332619');
    for (var i = 0; i < 5; i++) {
      P.rect(ctx, 140 + i * 82, 168 + s * 110, 44, 42, i % 2 ? '#3d4b63' : '#5d2f35');
    }
  }
  if (!LK.has('oilcan')) {
    // the oil can, waiting on the middle shelf
    P.poly(ctx, [[330, 320], [366, 320], [362, 292], [334, 292]], '#8d9db5');
    P.poly(ctx, [[362, 296], [392, 276], [396, 282], [366, 306]], '#7488a3');
  }
  // the oil drum, right of centre
  P.rect(ctx, 700, 380, 130, 180, '#37424e');
  ctx.strokeStyle = '#232b33'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(700, 424); ctx.lineTo(830, 424); ctx.moveTo(700, 516); ctx.lineTo(830, 516); ctx.stroke();
  P.rect(ctx, 748, 356, 34, 26, '#232b33');
  P.circle(ctx, 812, 452, 9, '#c79a3b');
  // coal sacks, far right
  P.poly(ctx, [[980, 560], [990, 440], [1060, 420], [1120, 450], [1126, 560]], '#22201e');
  P.poly(ctx, [[1060, 560], [1070, 470], [1150, 455], [1200, 485], [1204, 560]], '#2a2724');
  // door, centre-right, standing open once unlocked
  P.rect(ctx, 560, 300, 96, 260, LK.S.flags.storeOpen ? '#0d1420' : '#241a10');
  ctx.strokeStyle = '#0c0906'; ctx.lineWidth = 5; ctx.strokeRect(560, 300, 96, 260);
}

function paintLampRoom(ctx, t) {
  var P = LK.paint, f = LK.S.flags;
  P.grad(ctx, 0, 720, [[0, '#0d1626'], [1, '#0a101c']]);
  // the great window onto the sea, clipped to its frame
  P.rect(ctx, 330, 60, 620, 380, '#0a1830');
  ctx.save();
  ctx.beginPath(); ctx.rect(336, 66, 608, 368); ctx.clip();
  P.sea(ctx, 300, 140, t);
  P.ship(ctx, 472, 292, 0.7, true);
  ctx.restore();
  ctx.strokeStyle = '#1c2735'; ctx.lineWidth = 10; ctx.strokeRect(330, 60, 620, 380);
  ctx.beginPath(); ctx.moveTo(640, 60); ctx.lineTo(640, 440); ctx.stroke();
  if (f.lampLit) {
    // beam sweeping out of the window band
    var a = t * 0.35;
    var bx = 640 + Math.cos(a) * 260;
    P.poly(ctx, [[640, 240], [bx - 90, 440], [bx + 90, 440]], 'rgba(255, 214, 130, 0.10)');
  }
  // the lens: tier on tier of glass at the room's heart
  var cx = 640, cy = 300;
  if (f.lampLit) P.glow(ctx, cx, cy, 240, 0.55);
  for (var i = 0; i < 5; i++) {
    var w = 120 - Math.abs(i - 2) * 18;
    P.rect(ctx, cx - w / 2, 218 + i * 34, w, 30, f.lampLit ? '#e8c877' : '#27364d');
    ctx.strokeStyle = '#0a101c'; ctx.lineWidth = 2;
    ctx.strokeRect(cx - w / 2, 218 + i * 34, w, 30);
  }
  P.rect(ctx, cx - 70, 392, 140, 14, '#1c2735');
  P.rect(ctx, cx - 12, 406, 24, 90, '#1c2735');
  // reservoir tank, left, standing on the floor
  P.rect(ctx, 120, 400, 110, 160, '#37424e');
  P.poly(ctx, [[120, 400], [230, 400], [212, 372], [138, 372]], '#2a333d');
  P.rect(ctx, 132, 430, 86, 12, f.oilIn ? '#c79a3b' : '#141a21');
  P.rect(ctx, 112, 556, 126, 8, 'rgba(0,0,0,0.4)');
  // fuse box on the right wall
  P.rect(ctx, 1050, 300, 84, 110, '#232b33');
  ctx.strokeStyle = '#0c0f13'; ctx.lineWidth = 4; ctx.strokeRect(1050, 300, 84, 110);
  P.circle(ctx, 1092, 336, 10, f.fuseIn ? '#ffd982' : '#4a2020');
  P.rect(ctx, 1066, 372, 52, 8, '#141a21');
  // chart table, front right
  P.rect(ctx, 880, 520, 220, 14, '#241a10');
  P.rect(ctx, 896, 534, 12, 50, '#1a1006'); P.rect(ctx, 1072, 534, 12, 50, '#1a1006');
  P.rect(ctx, 912, 498, 150, 24, '#c9b489');
  ctx.strokeStyle = '#8d9db5'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(924, 510); ctx.lineTo(1050, 506); ctx.stroke();
  // stairs down, far right: four treads and a rail, all inside the room
  for (var st = 0; st < 4; st++) P.rect(ctx, 1152 + st * 26, 486 + st * 22, 118 - st * 26, 12, '#232f42');
  ctx.strokeStyle = '#2c3a50'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(1150, 470); ctx.lineTo(1268, 552); ctx.stroke();
  P.grad(ctx, 560, 720, [[0, '#141c2a'], [1, '#0a0f18']]);
}

LK.ROOMS = {
  dock: {
    title: 'The Dock',
    paint: paintDock,
    enter: { x: 300, y: 640 },
    hotspots: [
      hs('mara', 'Mara', 'Talk to', 648, 428, 104, 212, 640, 646, 'talkMara'),
      hs('boat', 'Rowboat', 'Search', 912, 492, 272, 118, 1030, 648, 'actBoat'),
      hs('crate', 'Dock crate', 'Open', 788, 544, 100, 84, 838, 652, 'actCrate'),
      hs('board', 'Harbour board', 'Read', 1002, 388, 154, 104, 1078, 640, 'actBoard'),
      hs('gull', 'Pip the gull', 'Look at', 1040, 366, 52, 30, 1064, 640, 'actGull'),
      hs('sea', 'The sea', 'Look at', 690, 90, 590, 215, 1000, 640, 'actSea'),
      hs('window', 'Cottage window', 'Force', 282, 402, 72, 82, 318, 646, 'actWindow', function () { return LK.S.flags.windowPried ? 'cottage' : null; }),
      hs('storedoor', 'Storehouse door', 'Open', 498, 428, 66, 132, 530, 646, 'actStoreDoor', function () { return LK.S.flags.storeOpen ? 'storehouse' : null; }),
      hs('steps', 'Steps to the lamp', 'Climb', 16, 470, 150, 180, 110, 648, null, function () { return 'lamp'; })
    ]
  },
  cottage: {
    title: 'The Cottage',
    paint: paintCottage,
    enter: { x: 168, y: 640 },
    hotspots: [
      hs('windowin', 'Window', 'Climb out', 88, 296, 116, 180, 150, 646, null, function () { return 'dock'; }),
      hs('mantel', 'Mantel', 'Search', 282, 318, 216, 66, 390, 646, 'actMantel'),
      hs('clock', 'Stopped clock', 'Look at', 308, 296, 58, 58, 340, 646, 'actClock'),
      hs('portrait', 'Portrait', 'Look at', 562, 254, 126, 136, 624, 646, 'actPortrait'),
      hs('logbook', 'Logbook', 'Read', 752, 452, 184, 60, 840, 646, 'actLogbook'),
      hs('coat', 'Tomas\u2019s coat', 'Search', 1008, 322, 100, 152, 1056, 646, 'actCoat')
    ]
  },
  storehouse: {
    title: 'The Storehouse',
    paint: paintStorehouse,
    enter: { x: 608, y: 640 },
    hotspots: [
      hs('shelf', 'Shelf', 'Search', 116, 150, 428, 190, 330, 646, 'actShelf'),
      hs('drum', 'Oil drum', 'Use', 696, 352, 138, 208, 764, 652, 'actDrum'),
      hs('sacks', 'Coal sacks', 'Look at', 972, 412, 238, 148, 1080, 646, 'actSacks'),
      hs('doorin', 'Door', 'Leave by', 556, 296, 104, 264, 608, 646, null, function () { return 'dock'; })
    ]
  },
  lamp: {
    title: 'The Lamp Room',
    paint: paintLampRoom,
    enter: { x: 1120, y: 640 },
    hotspots: [
      hs('reservoir', 'Reservoir', 'Fill', 112, 366, 126, 168, 176, 646, 'actReservoir'),
      hs('lens', 'The great lens', 'Light', 540, 200, 200, 210, 640, 646, 'actLens'),
      hs('fusebox', 'Fuse box', 'Open', 1044, 294, 96, 122, 1090, 646, 'actFusebox'),
      hs('chart', 'Chart table', 'Look at', 876, 492, 228, 48, 990, 646, 'actChart'),
      hs('stairs', 'Stairs down', 'Descend', 1172, 452, 108, 160, 1210, 648, null, function () { return 'dock'; })
    ]
  }
};
