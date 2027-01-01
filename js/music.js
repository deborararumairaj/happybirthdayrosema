/* ============================================================
   Happy Birthday, played either from a recording (SITE.song.file)
   or on a little music box built with the Web Audio API.
   BirthdaySong.play({ onLine(i), onEnd() }), .stop(), .isPlaying()
   ============================================================ */
(function () {
  "use strict";

  var BEAT = 0.6; // seconds per beat (3/4 time)

  // [midi note, beats]. Written a fifth up from G4 so it sits in a music-box range.
  var LINES = [
    [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2]],
    [[67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2]],
    [[67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2.6]],
    [[77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]]
  ];

  // One chord per bar: [start beat, chord]. Bar 7 starts late because of the held note on "Rose".
  var C = [48, 55, 64], G7 = [43, 53, 59], F = [41, 57, 60];
  var BARS = [[1, C], [4, G7], [7, G7], [10, C], [13, C], [16, F], [20.6, [C, G7]], [23.6, C]];

  var ctx = null, master = null, reverb = null;
  var sfxGain = null, audioEl = null, playing = false, timers = [], endTimer = null;

  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function setup() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;

    // A soft, small-room reverb from generated noise
    reverb = ctx.createConvolver();
    var len = ctx.sampleRate * 2.2, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    reverb.buffer = buf;
    var wet = ctx.createGain(); wet.gain.value = 0.28;
    master.connect(ctx.destination);
    master.connect(reverb); reverb.connect(wet); wet.connect(ctx.destination);
  }

  // A music-box tine: bright attack, a slightly inharmonic shimmer, long soft ring
  function tine(m, t, vel) {
    var f = freq(m);
    var partials = [[1, 1, 1.9], [2, .32, 1.1], [3.98, .12, .35], [6.1, .05, .15]];
    partials.forEach(function (p) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f * p[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vel * p[1] * 0.22, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + p[2]);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + p[2] + 0.05);
    });
  }

  function playSynth(opts) {
    setup();
    if (!ctx) { if (opts.onEnd) opts.onEnd(); return; }
    if (ctx.state === "suspended") ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(0.9, ctx.currentTime);

    var start = ctx.currentTime + 0.15, t = start, lineStarts = [];

    LINES.forEach(function (line) {
      lineStarts.push(t - start);
      line.forEach(function (n, i) {
        tine(n[0] + 12, t, i === 0 ? 0.85 : 1);
        t += n[1] * BEAT;
      });
    });
    var total = t - start;

    // Accompaniment: a low root on the downbeat, a soft chord tone on beats 2 and 3
    BARS.forEach(function (b) {
      var bar = b[1], barT = start + b[0] * BEAT;
      var halves = Array.isArray(bar[0]) ? bar : [bar];
      halves.forEach(function (ch, h) {
        var beats = halves.length === 2 ? 1.5 : 3;
        var bt = barT + h * 1.5 * BEAT;
        tine(ch[0] + 12, bt, 0.45);
        tine(ch[1] + 12, bt + BEAT * (beats === 3 ? 1 : .75), 0.22);
        if (beats === 3) tine(ch[2] + 12, bt + BEAT * 2, 0.22);
      });
    });

    lineStarts.forEach(function (s, i) {
      timers.push(setTimeout(function () { if (opts.onLine) opts.onLine(i); }, (s + 0.15) * 1000));
    });
    endTimer = setTimeout(finish, (total + 1.8) * 1000);
  }

  function playFile(src, opts) {
    if (!audioEl) {
      audioEl = new Audio(src);
      audioEl.preload = "auto";
      audioEl.addEventListener("ended", finish);
    }
    audioEl.currentTime = 0;
    var p = audioEl.play();
    var times = (window.SITE.song && window.SITE.song.lineTimes) || [];
    times.forEach(function (s, i) {
      timers.push(setTimeout(function () { if (opts.onLine) opts.onLine(i); }, s * 1000));
    });
    if (p && p.catch) p.catch(function () {
      // The recording couldn't play (missing file?): fall back to the music box
      clearTimers(); audioEl = null; useFile = false; playSynth(opts);
    });
  }

  var current = {}, useFile = !!(window.SITE.song && window.SITE.song.file);

  function clearTimers() {
    timers.forEach(clearTimeout); timers = [];
    clearTimeout(endTimer);
  }

  function finish() {
    clearTimers();
    playing = false;
    var cb = current.onEnd; current = {};
    if (cb) cb();
  }

  window.BirthdaySong = {
    // Call from inside a tap/click so the browser allows sound
    unlock: function () {
      if (useFile) return;
      setup();
      if (ctx && ctx.state === "suspended") ctx.resume();
    },
    play: function (opts) {
      opts = opts || {};
      this.stop(true);
      current = opts; playing = true;
      if (useFile) playFile(window.SITE.song.file, opts);
      else playSynth(opts);
    },
    stop: function (silent) {
      clearTimers();
      if (audioEl) audioEl.pause();
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
      var was = playing; playing = false;
      var cb = current.onEnd; current = {};
      if (!silent && was && cb) cb();
    },
    isPlaying: function () { return playing; },

    // Little game sounds: tap, good, wrong, coin, win
    sfx: function (kind) {
      if (window.SFX_OFF) return;
      setup();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      if (!sfxGain) { sfxGain = ctx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(ctx.destination); }
      var seqs = {
        tap: [[84, 0]],
        good: [[76, 0], [84, .09]],
        coin: [[88, 0], [95, .07]],
        wrong: [[55, 0], [50, .13]],
        win: [[72, 0], [76, .11], [79, .22], [84, .33], [88, .5]],
        pad0: [[72, 0]], pad1: [[76, 0]], pad2: [[79, 0]], pad3: [[84, 0]]
      };
      var t0 = ctx.currentTime + 0.01;
      if (kind === "shot" || kind === "boom") {
        // gunshot: a sharp noise crack over a low thump
        var sl = Math.floor(ctx.sampleRate * (kind === "boom" ? 0.9 : 0.35)), sb = ctx.createBuffer(1, sl, ctx.sampleRate), sd = sb.getChannelData(0);
        for (var j = 0; j < sl; j++) sd[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / sl, kind === "boom" ? 2 : 5);
        var ns = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), ng = ctx.createGain();
        ns.buffer = sb; lp.type = "lowpass"; lp.frequency.setValueAtTime(kind === "boom" ? 900 : 5200, t0); lp.frequency.exponentialRampToValueAtTime(300, t0 + 0.25);
        ng.gain.value = kind === "boom" ? 0.8 : 0.5;
        ns.connect(lp); lp.connect(ng); ng.connect(sfxGain); ns.start(t0);
        var th = ctx.createOscillator(), tg = ctx.createGain();
        th.type = "sine"; th.frequency.setValueAtTime(140, t0); th.frequency.exponentialRampToValueAtTime(40, t0 + 0.18);
        tg.gain.setValueAtTime(0.6, t0); tg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        th.connect(tg); tg.connect(sfxGain); th.start(t0); th.stop(t0 + 0.3);
        return;
      }
      if (kind === "whoosh") {
        // a swept burst of noise: into a new zone
        var len = Math.floor(ctx.sampleRate * 0.7), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
        var src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), wg = ctx.createGain();
        src.buffer = buf; bp.type = "bandpass"; bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(300, t0); bp.frequency.exponentialRampToValueAtTime(3200, t0 + 0.55);
        wg.gain.value = 0.55;
        src.connect(bp); bp.connect(wg); wg.connect(sfxGain);
        src.start(t0);
        return;
      }
      (seqs[kind] || []).forEach(function (n) {
        var o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + n[1];
        o.type = kind === "wrong" ? "triangle" : "sine";
        o.frequency.value = freq(n[0]);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "wrong" ? 0.25 : 0.3, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === "win" ? 0.6 : 0.28));
        o.connect(g); g.connect(sfxGain);
        o.start(t); o.stop(t + 0.7);
      });
    }
  };
})();
