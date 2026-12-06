'use strict';

// ui.js - everything that is not the painted world: the dialogue plate,
// the inventory strip, the cursor's label, the hint and the ending card.
// The engine talks to the game through this file; the story never touches
// the DOM at all.

window.LK = window.LK || {};
LK.ui = {};

LK.ui.el = function (id) { return document.getElementById(id); };

LK.ui.queue = [];
LK.ui.onDrain = null;
LK.ui.current = null;

LK.ui.say = function (lines, onDone) {
  for (var i = 0; i < lines.length; i++) LK.ui.queue.push(lines[i]);
  if (onDone) LK.ui.onDrain = onDone;
  if (!LK.ui.current) LK.ui.next();
};

LK.ui.busy = function () { return !!LK.ui.current; };

LK.ui.next = function () {
  var plate = LK.ui.el('plate');
  var line = LK.ui.queue.shift();
  LK.ui.current = line || null;
  if (!line) {
    plate.classList.add('resting');
    LK.ui.el('plateWho').textContent = '';
    LK.ui.el('plateText').textContent = 'The night is waiting. Click somewhere that matters.';
    var cb = LK.ui.onDrain;
    LK.ui.onDrain = null;
    if (cb) cb();
    return;
  }
  plate.classList.remove('resting');
  LK.ui.el('plateWho').textContent = line[0] || '';
  LK.ui.el('plateText').textContent = line[1];
};

LK.ui.advance = function () {
  if (LK.ui.current) LK.ui.next();
};

LK.ui.setCursor = function (text) {
  var c = LK.ui.el('cursorLabel');
  if (text) {
    c.textContent = text;
    c.classList.add('shown');
  } else {
    c.classList.remove('shown');
  }
};

LK.ui.moveCursor = function (x, y) {
  var c = LK.ui.el('cursorLabel');
  var maxX = 1280 - c.offsetWidth - 8;
  var maxY = 720 - 40;
  c.style.left = Math.max(4, Math.min(x + 18, maxX)) + 'px';
  c.style.top = Math.max(4, Math.min(y + 14, maxY)) + 'px';
};

LK.ui.refreshInventory = function () {
  var strip = LK.ui.el('inv');
  strip.innerHTML = '';
  LK.S.inventory.forEach(function (item) {
    var b = document.createElement('button');
    b.className = 'chip' + (LK.S.held === item ? ' held' : '');
    b.textContent = LK.ITEMS[item].name;
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (LK.S.held === item) {
        LK.hold(null);
        LK.ui.say(LK.story.examine(item));
      } else {
        LK.hold(item);
      }
      LK.ui.refreshInventory();
    });
    strip.appendChild(b);
  });
  if (!LK.S.inventory.length) {
    var s = document.createElement('span');
    s.className = 'invEmpty';
    s.textContent = ' pockets empty ';
    strip.appendChild(s);
  }
};

LK.ui.showEnding = function () {
  if (LK.S.flags.endingSeen) return;
  LK.S.flags.endingSeen = true;
  LK.ui.el('endCard').hidden = false;
};

LK.ui.hideEnding = function () {
  LK.ui.el('endCard').hidden = true;
};

LK.ui.wire = function () {
  LK.ui.el('hintBtn').addEventListener('click', function () {
    LK.ui.say([['Wren (thinking)', LK.story.hint()]]);
  });
  LK.ui.el('muteBtn').addEventListener('click', function () {
    var muted = LK.audio.toggle();
    LK.ui.el('muteBtn').textContent = muted ? 'Weather: off' : 'Weather: on';
  });
  LK.ui.el('againBtn').addEventListener('click', function () {
    LK.ui.hideEnding();
    LK.resetAll();
  });
  LK.ui.el('beginBtn').addEventListener('click', function () {
    LK.ui.el('startCard').hidden = true;
    LK.audio.start();
    LK.ui.say(LK.TEXT.opening);
  });
};
