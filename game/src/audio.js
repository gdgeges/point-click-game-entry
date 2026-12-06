'use strict';

// audio.js - the weather, synthesized. No audio files: rain is filtered
// noise, wind is the same noise breathing through a slow gate, and the
// lamp's chime is two struck sine tones. Everything starts on the player's
// first click, as browsers require, and M (or the button) stills it.

window.LK = window.LK || {};
LK.audio = { ctx: null, master: null, muted: false, started: false };

LK.audio.start = function () {
  if (LK.audio.started) return;
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  var ctx = new AC();
  LK.audio.ctx = ctx;
  var master = ctx.createGain();
  master.gain.value = LK.audio.muted ? 0 : 0.5;
  master.connect(ctx.destination);
  LK.audio.master = master;

  // a loop of noise, shared by rain and wind
  var len = ctx.sampleRate * 2;
  var buf = ctx.createBuffer(1, len, ctx.sampleRate);
  var data = buf.getChannelData(0);
  var last = 0;
  for (var i = 0; i < len; i++) {
    var white = Math.random() * 2 - 1;
    last = (last + 0.04 * white) / 1.04;
    data[i] = last * 2.6;
  }
  var src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  var rainFilter = ctx.createBiquadFilter();
  rainFilter.type = 'bandpass';
  rainFilter.frequency.value = 1900;
  rainFilter.Q.value = 0.45;
  var rainGain = ctx.createGain();
  rainGain.gain.value = 0.16;
  src.connect(rainFilter); rainFilter.connect(rainGain); rainGain.connect(master);

  var windFilter = ctx.createBiquadFilter();
  windFilter.type = 'lowpass';
  windFilter.frequency.value = 320;
  var windGain = ctx.createGain();
  windGain.gain.value = 0.10;
  src.connect(windFilter); windFilter.connect(windGain); windGain.connect(master);

  var lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  var lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.055;
  lfo.connect(lfoGain); lfoGain.connect(windGain.gain);
  lfo.start();
  src.start();
  LK.audio.started = true;
  var roll = function () {
    LK.audio.thunder();
    LK.audio.thunderTimer = setTimeout(roll, 16000 + Math.random() * 22000);
  };
  LK.audio.thunderTimer = setTimeout(roll, 7000 + Math.random() * 8000);
};

LK.audio.toggle = function () {
  LK.audio.muted = !LK.audio.muted;
  if (LK.audio.master && LK.audio.ctx) {
    LK.audio.master.gain.setTargetAtTime(LK.audio.muted ? 0 : 0.5, LK.audio.ctx.currentTime, 0.2);
  }
  return LK.audio.muted;
};

LK.audio.chime = function () {
  if (!LK.audio.ctx || LK.audio.muted) return;
  var ctx = LK.audio.ctx;
  [523.25, 783.99].forEach(function (freq, i) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    var t0 = ctx.currentTime + i * 0.35;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.4);
    o.connect(g); g.connect(LK.audio.master);
    o.start(t0); o.stop(t0 + 2.5);
  });
};

LK.audio.thunk = function () {
  if (!LK.audio.ctx || LK.audio.muted) return;
  var ctx = LK.audio.ctx;
  var o = ctx.createOscillator();
  var g = ctx.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(120, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.16);
  g.gain.setValueAtTime(0.25, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
  o.connect(g); g.connect(LK.audio.master);
  o.start(); o.stop(ctx.currentTime + 0.22);
};

// Distant thunder, far out over the water: two seconds of low noise that
// swells and dies. start() schedules it; the storm keeps its own time.
LK.audio.thunder = function () {
  if (!LK.audio.ctx || LK.audio.muted) return;
  var ctx = LK.audio.ctx;
  var len = Math.floor(ctx.sampleRate * 2.4);
  var buf = ctx.createBuffer(1, len, ctx.sampleRate);
  var data = buf.getChannelData(0);
  var last = 0;
  for (var i = 0; i < len; i++) {
    var white = Math.random() * 2 - 1;
    last = (last + 0.03 * white) / 1.03;
    data[i] = last * 3.2;
  }
  var src = ctx.createBufferSource();
  src.buffer = buf;
  var lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 160;
  var g = ctx.createGain();
  var t0 = ctx.currentTime;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.5);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.4);
  src.connect(lp); lp.connect(g); g.connect(LK.audio.master);
  src.start(t0); src.stop(t0 + 2.5);
};
