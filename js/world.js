/* ============================================================
   The butterfly garden: scenery, the Vietnamese things that
   appear as clues are found, butterflies, golden eggs, and the
   stand-in characters (until the real caricatures arrive).
   Everything is drawn in a 700-unit-tall world.
   ============================================================ */
(function () {
  "use strict";

  var H = 700, HZ = 405; // world height, horizon line

  function mulberry(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var rnd = mulberry(21);
  function R(a, b) { return a + rnd() * (b - a); }
  function n(v) { return Math.round(v * 10) / 10; }
  function C(x, y, r, fill, extra) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function E(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (extra || "") + "/>"; }

  /* ---------- Shared gradients, injected once ---------- */
  function rg(id, a, b, c) {
    return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>';
  }
  function lgv(id, stops) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join("") + "</linearGradient>";
  }
  var DEFS =
    rg("gPink", "#fbe3e6", "#eab0bd", "#c97f93") +
    rg("gPink2", "#fcefe9", "#efc7c6", "#d79ea4") +
    rg("gBlossom", "#fff6f0", "#f4cfd0", "#d99aa6") +
    rg("gRose", "#f7c9cf", "#d2677e", "#9c3f55") +
    rg("gGreen", "#dfe8c0", "#93ad72", "#5a7648") +
    rg("gDeep", "#c3d3a0", "#667f4e", "#3f5637") +
    rg("gLilac", "#f3ecf6", "#c4b2dc", "#8c78b4") +
    rg("gBlue", "#eef3f4", "#a9c1d3", "#6f8ea9") +
    rg("gMagenta", "#f8d9e0", "#d07596", "#9a4767") +
    rg("gPalm", "#c7d9a4", "#6b915a", "#3b5e3c") +
    rg("gSage", "#e6ecd6", "#aebf98", "#76896a") +
    rg("gOlive", "#e8e2b0", "#a8a45e", "#6d6b3a") +
    rg("gTeal", "#d4e8df", "#7fae9c", "#4a7a6c") +
    rg("gAutumn", "#fbe3b8", "#e3a05a", "#a9602f") +
    rg("gCoral", "#fde0d2", "#ee9d88", "#b9604f") +
    rg("gButter", "#fff6d2", "#f2d67f", "#c3a048") +
    rg("gPlum", "#eedbe8", "#a9789c", "#6e4766") +
    rg("gMintB", "#eef8ef", "#b7dcc0", "#7eab8c") +
    rg("gWhite", "#ffffff", "#f7efe9", "#dccfc6") +
    rg("gGold", "#fff8d8", "#f6cd58", "#c48b22") +
    rg("gStone", "#ffffff", "#f1e7dc", "#d9c8b6") +
    rg("gLantR", "#ffd9c2", "#ef4f45", "#b3262a") +
    rg("gLantY", "#fff4c8", "#f8c34a", "#d08a1d") +
    rg("gLantP", "#ffe1f0", "#f36fb0", "#c23d82") +
    rg("gLantO", "#ffe6c8", "#f89545", "#c85f1d") +
    '<radialGradient id="gGlow"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="gSunGlow"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd7a0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="gWater" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#e6fbff"/><stop offset=".6" stop-color="#9fdbe6"/><stop offset="1" stop-color="#64b6c8"/></radialGradient>' +
    '<radialGradient id="gReef" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#c9f4f4"/><stop offset=".6" stop-color="#4fc3cf"/><stop offset="1" stop-color="#2a8fab"/></radialGradient>' +
    lgv("gSky", [[0, "#b9cfd6"], [.35, "#e3dfd6"], [.7, "#f6e0cf"], [1, "#fbeadb"]]) +
    lgv("gSkyTrop", [[0, "#9ccad6"], [.5, "#d9ebe4"], [1, "#fbe6c8"]]) +
    lgv("gSea", [[0, "#5fc0cf"], [1, "#a7e3e6"]]) +
    lgv("gShade", [[0, "#4d5f3a", 0], [1, "#4d5f3a", .28]]) +
    '<linearGradient id="gRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e6" stop-opacity=".55"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="gCap" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f28b7a"/><stop offset="1" stop-color="#b8433a"/></radialGradient>' +
    '<pattern id="lattice" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="18" height="18" fill="#fbf4ec" fill-opacity=".25"/><path d="M0 0H18M0 0V18" stroke="#f3e6d6" stroke-width="3.2"/><path d="M0 1.6H18M1.6 0V18" stroke="#d6c1aa" stroke-width=".8" opacity=".6"/></pattern>';

  function injectDefs() {
    if (document.getElementById("world-defs")) return;
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.id = "world-defs";
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("width", "0"); s.setAttribute("height", "0");
    s.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    s.innerHTML = "<defs>" + DEFS + "</defs>";
    document.body.insertBefore(s, document.body.firstChild);
  }

  /* ============================================================
     Little drawings
     ============================================================ */
  function leaf(x, y, len, ang, fill, rib) {
    var w = len * 0.3;
    return '<g transform="translate(' + n(x) + " " + n(y) + ") rotate(" + n(ang) + ')">' +
      P("M0 0Q" + n(len * .45) + " " + n(-w) + " " + n(len) + " 0Q" + n(len * .45) + " " + n(w) + " 0 0Z", fill) +
      (rib !== false ? P("M2 0L" + n(len * .92) + " 0", null, ' stroke="rgba(255,255,255,.35)" stroke-width="1.2"') : "") + "</g>";
  }
  var INK = "#5b4038";
  /* foliage clump: an ink outline drawn under the fills so only the outer edge shows */
  function clump(blobs, g, shade) {
    var out = "", fill = "";
    blobs.forEach(function (b) { out += C(b[0], b[1], b[2] + 1.6, INK); });
    blobs.forEach(function (b) { fill += C(b[0], b[1], b[2], "url(#" + g + ")"); });
    var hi = "";
    blobs.forEach(function (b, i) { if (i % 2 === 0) hi += P("M" + n(b[0] - b[2] * .55) + " " + n(b[1] - b[2] * .2) + "a" + n(b[2] * .6) + " " + n(b[2] * .6) + " 0 0 1 " + n(b[2] * .7) + " " + n(-b[2] * .5), null, ' stroke="rgba(255,250,230,.55)" stroke-width="1.6" stroke-linecap="round"'); });
    var sh = "";
    if (shade !== false) blobs.forEach(function (b, i) { if (i % 3 === 1) sh += P("M" + n(b[0] - b[2] * .5) + " " + n(b[1] + b[2] * .45) + "q" + n(b[2] * .5) + " " + n(b[2] * .35) + " " + n(b[2]) + " 0", null, ' stroke="' + INK + '" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"'); });
    return out + fill + hi + sh;
  }
  function bush(x, y, r, g) {
    var o = [[-.72, -.05, .58], [-.34, -.48, .62], [.2, -.55, .64], [.68, -.12, .56], [0, -.08, .7]], b = [];
    o.forEach(function (k) { b.push([x + k[0] * r + R(-2, 2), y + k[1] * r + R(-2, 2), k[2] * r * R(.92, 1.06)]); });
    return clump(b, g);
  }
  function trunk(d, w) {
    return P(d, null, ' stroke="' + INK + '" stroke-width="' + (w + 3) + '" stroke-linecap="round"') + P(d, null, ' stroke="#9a735e" stroke-width="' + w + '" stroke-linecap="round"') +
      P(d, null, ' stroke="#c2a08a" stroke-width="' + Math.max(1, w * .22) + '" stroke-linecap="round" stroke-dasharray="6 10" opacity=".7"');
  }
  function toadstool(x, y, s) {
    return E(x, y + 1, 9 * s, 2.5 * s, "rgba(60,40,30,.18)") +
      P("M" + n(x - 3 * s) + " " + n(y) + "q-1 " + n(-8 * s) + " " + n(1 * s) + " " + n(-11 * s) + "h" + n(4 * s) + "q" + n(2 * s) + " " + n(3 * s) + " " + n(1 * s) + " " + n(11 * s) + "z", "#f6ecdc", ' stroke="' + INK + '" stroke-width="1"') +
      P("M" + n(x - 10 * s) + " " + n(y - 10 * s) + "q" + n(10 * s) + " " + n(-14 * s) + " " + n(20 * s) + " 0z", "url(#gCap)", ' stroke="' + INK + '" stroke-width="1.1"') +
      C(x - 4 * s, y - 14 * s, 1.6 * s, "#fff5e6") + C(x + 3 * s, y - 16 * s, 1.3 * s, "#fff5e6") + C(x + 6 * s, y - 12 * s, 1.1 * s, "#fff5e6");
  }
  function castle(x, by, s, col) {
    var t = "";
    function tower(tx, w, h, roofH) {
      t += '<rect x="' + n(tx - w / 2) + '" y="' + n(by - h) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + col + '"/>';
      t += P("M" + n(tx - w / 2 - 3 * s) + " " + n(by - h) + "L" + n(tx) + " " + n(by - h - roofH) + "L" + n(tx + w / 2 + 3 * s) + " " + n(by - h) + "Z", col);
      t += P("M" + n(tx) + " " + n(by - h - roofH) + "l0 " + n(-8 * s) + "l" + n(7 * s) + " " + n(2.5 * s) + "l" + n(-7 * s) + " " + n(2.5 * s), null, ' stroke="' + col + '" stroke-width="1.2" fill="' + col + '"');
      t += '<rect x="' + n(tx - 1.6 * s) + '" y="' + n(by - h * .7) + '" width="' + n(3.2 * s) + '" height="' + n(6 * s) + '" rx="1.6" fill="#fbe7c4" opacity=".85"/>';
    }
    t += '<rect x="' + n(x - 34 * s) + '" y="' + n(by - 30 * s) + '" width="' + n(68 * s) + '" height="' + n(30 * s) + '" fill="' + col + '"/>';
    for (var i = -3; i <= 3; i++) t += '<rect x="' + n(x + i * 9 * s - 3 * s) + '" y="' + n(by - 35 * s) + '" width="' + n(6 * s) + '" height="' + n(6 * s) + '" fill="' + col + '"/>';
    tower(x - 34 * s, 16 * s, 58 * s, 22 * s); tower(x + 34 * s, 16 * s, 50 * s, 20 * s); tower(x, 20 * s, 76 * s, 30 * s);
    t += P("M" + n(x - 6 * s) + " " + n(by) + "v" + n(-11 * s) + "a" + n(6 * s) + " " + n(6 * s) + " 0 0 1 " + n(12 * s) + " 0v" + n(11 * s) + "z", "#7d8a8c", ' opacity=".5"');
    return "<g>" + t + "</g>";
  }
  function hydrangea(x, y, r, g) {
    var s = leaf(x - r * .3, y + r * .5, r * 1.1, 160, "#5f8f5a") + leaf(x + r * .3, y + r * .5, r * 1.1, 20, "#6a9a62");
    for (var i = 0; i < 16; i++) {
      var a = i * 2.4, d = Math.sqrt(i / 16) * r * .8;
      s += C(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, r * .3, "url(#" + g + ")", ' stroke="rgba(255,255,255,.55)" stroke-width="1"');
    }
    return s;
  }
  function rose(x, y, r, g) {
    return C(x, y, r, "url(#" + (g || "gRose") + ")") +
      P("M" + n(x - r * .45) + " " + n(y) + "a" + n(r * .45) + " " + n(r * .45) + " 0 1 1 " + n(r * .6) + " " + n(r * .3) + "a" + n(r * .28) + " " + n(r * .28) + " 0 1 1 -" + n(r * .25) + " -" + n(r * .35), null, ' stroke="rgba(120,20,60,.45)" stroke-width="1.3" stroke-linecap="round"');
  }
  function daisy(x, y, r) {
    var s = "";
    for (var i = 0; i < 8; i++) s += E(x, y - r * .55, r * .22, r * .55, "#fff", ' transform="rotate(' + (i * 45) + " " + n(x) + " " + n(y) + ')"');
    return s + C(x, y, r * .28, "#f6c667");
  }
  function frangipani(x, y, r) {
    var s = "";
    for (var i = 0; i < 5; i++) s += E(x, y - r * .5, r * .32, r * .56, "#fffaf0", ' transform="rotate(' + (i * 72 + 15) + " " + n(x) + " " + n(y) + ')" stroke="#f3d9a0" stroke-width=".8"');
    return s + C(x, y, r * .22, "#f8c34a");
  }
  function lotusFlower(x, y, s) {
    var out = "";
    [-55, -28, 0, 28, 55].forEach(function (a) {
      out += E(x, y - 9 * s, 4.6 * s, 10 * s, "url(#gPink)", ' transform="rotate(' + a + " " + n(x) + " " + n(y) + ')" stroke="#fff" stroke-width=".8"');
    });
    return out + C(x, y - 3 * s, 3 * s, "#f6c667");
  }
  function cloud(x, y, s) {
    var b = [[x - 34 * s, y - 4 * s, 20 * s], [x - 10 * s, y - 16 * s, 26 * s], [x + 20 * s, y - 12 * s, 22 * s], [x + 42 * s, y, 15 * s], [x, y + 2 * s, 20 * s]];
    var o = "", f = "";
    b.forEach(function (c) { o += C(c[0], c[1], c[2] + 1.4, "rgba(150,120,120,.35)"); f += C(c[0], c[1], c[2], "#fffaf3"); });
    return '<g opacity=".92">' + o + f + P("M" + n(x - 50 * s) + " " + n(y + 14 * s) + "H" + n(x + 56 * s), null, ' stroke="#fffaf3" stroke-width="' + n(10 * s) + '" stroke-linecap="round"') + "</g>";
  }
  function blossomTree(x, y, h, g) {
    var s = trunk("M" + n(x) + " " + n(y) + "C" + n(x - 8) + " " + n(y - h * .35) + " " + n(x + 10) + " " + n(y - h * .55) + " " + n(x + 2) + " " + n(y - h * .8), 10) +
      trunk("M" + n(x + 2) + " " + n(y - h * .5) + "Q" + n(x + 24) + " " + n(y - h * .66) + " " + n(x + 36) + " " + n(y - h * .8), 5) +
      trunk("M" + n(x) + " " + n(y - h * .6) + "Q" + n(x - 20) + " " + n(y - h * .7) + " " + n(x - 30) + " " + n(y - h * .84), 4);
    var cy = y - h * .86, r = h * .32, b = [];
    [[-.85, .1, .5], [-.5, -.35, .58], [0, -.55, .6], [.5, -.38, .58], [.88, .05, .5], [-.3, .15, .62], [.32, .12, .6], [0, -.1, .55]].forEach(function (k) {
      b.push([x + k[0] * r + R(-3, 3), cy + k[1] * r + R(-3, 3), k[2] * r * R(.9, 1.08)]);
    });
    s += clump(b, g || "gBlossom");
    for (var i = 0; i < 18; i++) s += C(x + R(-r, r), cy + R(-r * .7, r * .5), R(1.4, 2.6), i % 3 ? "#c97f93" : "#fff6ee", ' opacity=".75"');
    for (var j = 0; j < 5; j++) s += E(x + R(-r * 1.4, r * 1.4), y + R(-6, 8), 2.2, 1.2, "#e8b5bd", ' opacity=".8"');
    return s;
  }
  function roundTree(x, y, h, g) {
    var s = trunk("M" + n(x) + " " + n(y) + "Q" + n(x + 4) + " " + n(y - h * .3) + " " + n(x) + " " + n(y - h * .6), Math.max(4, h * .065));
    s += bush(x, y - h * .58, h * .44, g || "gGreen");
    if (g === "gGreen" || g === "gDeep" || g === "gOlive") for (var i = 0; i < 7; i++) if (rnd() < .5) s += C(x + R(-h * .32, h * .32), y - h * .58 + R(-h * .3, h * .05), R(2.5, 4), rnd() < .5 ? "#e8635a" : "#f4c35a", ' stroke="' + INK + '" stroke-width=".8"');
    return s;
  }
  /* tall narrow cypress / poplar */
  function cypress(x, y, h, g) {
    var w = h * R(.15, .22), b = [];
    for (var i = 0; i < 6; i++) { var t = i / 5; b.push([x + R(-2, 2), y - h * (.18 + t * .72), w * (1 - t * .55) * R(.9, 1.05)]); }
    return trunk("M" + n(x) + " " + n(y) + "L" + n(x) + " " + n(y - h * .2), Math.max(3, h * .04)) + clump(b, g || "gDeep");
  }
  /* weeping willow: dome + hanging strands */
  function willow(x, y, h, g) {
    var s = trunk("M" + n(x) + " " + n(y) + "C" + n(x - 6) + " " + n(y - h * .3) + " " + n(x + 8) + " " + n(y - h * .5) + " " + n(x) + " " + n(y - h * .72), Math.max(5, h * .06));
    var cy = y - h * .72, r = h * .4;
    s += bush(x, cy, r * .85, g || "gSage");
    for (var i = 0; i < 16; i++) {
      var dx = -r * 1.05 + i * r * 2.1 / 15, len = R(h * .35, h * .6), top = cy - r * .1 + Math.abs(dx) * .15;
      s += P("M" + n(x + dx) + " " + n(top) + "q" + n(R(-6, 6)) + " " + n(len * .5) + " " + n(R(-4, 4)) + " " + n(len), null, ' stroke="' + INK + '" stroke-width="5.5" stroke-linecap="round" opacity=".55"') +
        P("M" + n(x + dx) + " " + n(top) + "q" + n(R(-6, 6)) + " " + n(len * .5) + " " + n(R(-4, 4)) + " " + n(len), null, ' stroke="url(#' + (g || "gSage") + ')" stroke-width="4" stroke-linecap="round"');
    }
    return s;
  }
  /* a lollipop topiary in a pot */
  function topiary(x, y, h, g) {
    var s = '<rect x="' + n(x - h * .11) + '" y="' + n(y - h * .16) + '" width="' + n(h * .22) + '" height="' + n(h * .16) + '" rx="3" fill="#c9875e" stroke="' + INK + '" stroke-width="1.4"/>';
    s += trunk("M" + n(x) + " " + n(y - h * .16) + "L" + n(x) + " " + n(y - h * .62), 3);
    return s + clump([[x, y - h * .74, h * .22], [x - h * .08, y - h * .68, h * .14], [x + h * .09, y - h * .7, h * .14]], g || "gGreen");
  }
  /* pine: stacked ink-outlined tiers */
  function pine(x, y, h, g) {
    var s = trunk("M" + n(x) + " " + n(y) + "L" + n(x) + " " + n(y - h * .2), Math.max(3, h * .05)), col = "url(#" + (g || "gTeal") + ")";
    for (var i = 0; i < 4; i++) {
      var ty = y - h * (.12 + i * .2), w = h * (.36 - i * .07), th = h * .34;
      s += P("M" + n(x - w) + " " + n(ty) + "Q" + n(x) + " " + n(ty + 8) + " " + n(x + w) + " " + n(ty) + "L" + n(x) + " " + n(ty - th) + "Z", col, ' stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"');
    }
    return s;
  }
  function wisteria(x, y, h) {
    var s = trunk("M" + n(x) + " " + n(y) + "C" + n(x + 8) + " " + n(y - h * .4) + " " + n(x - 10) + " " + n(y - h * .6) + " " + n(x) + " " + n(y - h * .85), 9);
    s += bush(x, y - h * .82, h * .36, "gGreen");
    for (var i = 0; i < 9; i++) {
      var dx = R(-h * .38, h * .38), top = y - h * .78 + R(-10, 14), len = R(26, 50);
      s += E(x + dx, top + len / 2, R(6, 9), len / 2, "url(#gLilac)", ' stroke="' + INK + '" stroke-opacity=".45" stroke-width="1"');
    }
    return s;
  }
  function palm(x, y, h, lean) {
    var tx = x + lean, ty = y - h, s = "";
    s += P("M" + n(x) + " " + n(y) + "Q" + n(x + lean * .2) + " " + n(y - h * .6) + " " + n(tx) + " " + n(ty), null, ' stroke="#a27b5c" stroke-width="11" stroke-linecap="round"');
    s += P("M" + n(x) + " " + n(y) + "Q" + n(x + lean * .2) + " " + n(y - h * .6) + " " + n(tx) + " " + n(ty), null, ' stroke="#7d5b40" stroke-width="11" stroke-dasharray="2 9" opacity=".6"');
    [-160, -130, -100, -70, -40, -12, 15].forEach(function (a) { s += leaf(tx, ty, h * R(.42, .55), a + R(-8, 8), "url(#gPalm)"); });
    s += C(tx - 4, ty + 4, 5, "#7d5b40") + C(tx + 5, ty + 5, 5, "#6e4e35");
    return s;
  }
  function banana(x, y, h) {
    var s = P("M" + n(x) + " " + n(y) + "L" + n(x) + " " + n(y - h * .45), null, ' stroke="#7aa35c" stroke-width="8" stroke-linecap="round"');
    [-150, -115, -70, -35].forEach(function (a) { s += leaf(x, y - h * .45, h * .6, a, "#5f9e58"); });
    return s;
  }
  function karst(x, by, w, h, col, op) {
    return P("M" + n(x) + " " + n(by) + "C" + n(x - 4) + " " + n(by - h * .75) + " " + n(x + w * .12) + " " + n(by - h) + " " + n(x + w * .5) + " " + n(by - h) +
      "C" + n(x + w * .88) + " " + n(by - h) + " " + n(x + w + 4) + " " + n(by - h * .7) + " " + n(x + w) + " " + n(by) + "Z", col, ' opacity="' + op + '"');
  }
  function wave(x0, x1, base, a1, p1, a2, p2) {
    var d = "M" + n(x0) + " " + (H) + "L" + n(x0) + " " + n(base);
    for (var x = x0; x <= x1 + 40; x += 40) d += "L" + n(x) + " " + n(base + a1 * Math.sin(x / p1) + a2 * Math.sin(x / p2 + 1));
    return d + "L" + n(x1 + 40) + " " + H + "Z";
  }

  /* A garden arch like the front of an old storybook. */
  function arch(cx, by, sign, g) {
    var w = 128, yc = by - 232, s = '<g class="arch">';
    s += E(cx, by + 6, w + 40, 12, "rgba(80,60,50,.12)");
    [-1, 1].forEach(function (k) {
      var px = cx + k * w - 16;
      s += '<rect x="' + n(px) + '" y="' + n(yc) + '" width="32" height="' + n(by - yc) + '" fill="url(#lattice)" stroke="#efe2d2" stroke-width="5" rx="3"/>';
    });
    var ro = w + 16, ri = w - 16;
    s += P("M" + n(cx - ro) + " " + n(yc) + "A" + ro + " " + ro + " 0 0 1 " + n(cx + ro) + " " + n(yc) + "L" + n(cx + ri) + " " + n(yc) + "A" + ri + " " + ri + " 0 0 0 " + n(cx - ri) + " " + n(yc) + "Z", "url(#lattice)", ' stroke="#efe2d2" stroke-width="5"');
    for (var a = 0; a <= 180; a += 13) {
      var rad = a * Math.PI / 180, fx = cx - Math.cos(rad) * w, fy = yc - Math.sin(rad) * w;
      s += leaf(fx, fy, 22, a + 60, "#5f8f5a", false) + rose(fx + R(-4, 4), fy + R(-4, 4), R(8, 12), g);
    }
    for (var i = 0; i < 7; i++) {
      var k2 = i % 2 ? 1 : -1, yy = yc + 20 + i * 30;
      s += leaf(cx + k2 * w, yy, 20, k2 > 0 ? 20 : 160, "#5f8f5a", false) + rose(cx + k2 * w + R(-6, 6), yy, R(7, 10), g);
    }
    if (sign) {
      var sy = yc - ri + 26;
      s += P("M" + n(cx - 60) + " " + n(yc - ri + 2) + "L" + n(cx - 60) + " " + n(sy) + "M" + n(cx + 60) + " " + n(yc - ri + 2) + "L" + n(cx + 60) + " " + n(sy), null, ' stroke="#b89a7c" stroke-width="2.5"');
      s += P("M" + n(cx - 90) + " " + n(sy + 3) + "Q" + n(cx) + " " + n(sy - 5) + " " + n(cx + 90) + " " + n(sy + 3) + "L" + n(cx + 86) + " " + n(sy + 40) + "Q" + n(cx) + " " + n(sy + 45) + " " + n(cx - 86) + " " + n(sy + 40) + "Z", "#8a6248", ' stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"');
      s += P("M" + n(cx - 80) + " " + n(sy + 14) + "Q" + n(cx) + " " + n(sy + 9) + " " + n(cx + 80) + " " + n(sy + 14) + "M" + n(cx - 78) + " " + n(sy + 30) + "Q" + n(cx) + " " + n(sy + 34) + " " + n(cx + 78) + " " + n(sy + 30), null, ' stroke="#6f4c37" stroke-width="1.2" opacity=".7"');
      s += C(cx - 78, sy + 10, 2, "#d9c19c") + C(cx + 78, sy + 10, 2, "#d9c19c");
      s += '<text x="' + n(cx) + '" y="' + n(sy + 28) + '" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="600" font-size="20" fill="#fbf0dc">' + sign + "</text>";
    }
    return s + "</g>";
  }

  function fountain(cx, by) {
    var s = '<g class="fountain">';
    s += E(cx, by, 96, 22, "url(#gStone)", ' stroke="#d9c6b2" stroke-width="3"') + E(cx, by - 4, 80, 14, "url(#gWater)");
    s += '<rect x="' + n(cx - 10) + '" y="' + n(by - 86) + '" width="20" height="82" fill="url(#gStone)" stroke="#d9c6b2" stroke-width="2"/>';
    s += E(cx, by - 86, 46, 11, "url(#gStone)", ' stroke="#d9c6b2" stroke-width="2"') + E(cx, by - 89, 36, 6, "url(#gWater)");
    s += '<rect x="' + n(cx - 5) + '" y="' + n(by - 130) + '" width="10" height="42" fill="url(#gStone)"/>' + C(cx, by - 133, 9, "url(#gStone)");
    [-1, 1].forEach(function (k) {
      s += P("M" + n(cx) + " " + n(by - 138) + "Q" + n(cx + k * 30) + " " + n(by - 175) + " " + n(cx + k * 42) + " " + n(by - 92), null, ' class="jet" stroke="#bfe9f3" stroke-width="3" stroke-linecap="round"');
      s += P("M" + n(cx + k * 30) + " " + n(by - 90) + "Q" + n(cx + k * 62) + " " + n(by - 100) + " " + n(cx + k * 74) + " " + n(by - 8), null, ' class="jet" stroke="#bfe9f3" stroke-width="2.5" stroke-linecap="round"');
    });
    return s + "</g>";
  }

  /* ============================================================
     The whole scene.  L = { W, levels:[{gate,x0,x1}], path, nodeXs }
     ============================================================ */
  function scenery(L) {
    rnd = mulberry(2127);
    var W = L.W, l2 = L.levels[1].x0, l3 = L.levels[2].x0;
    function reg(x) { return x < l2 ? 0 : x < l3 ? 1 : 2; }
    function nearNode(x, d) { return L.nodeXs.some(function (nx) { return Math.abs(nx - x) < d; }); }
    function stops(a) {
      return a.map(function (s) { return '<stop offset="' + Math.max(0, Math.min(1, s[0] / W)).toFixed(4) + '" stop-color="' + s[1] + '"/>'; }).join("");
    }
    function lgh(id, a) { return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + W + '" y2="0">' + stops(a) + "</linearGradient>"; }
    function fade(id, x0, x1) {
      return '<linearGradient id="' + id + 'G" gradientUnits="userSpaceOnUse" x1="' + x0 + '" y1="0" x2="' + x1 + '" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient>' +
        '<mask id="' + id + '"><rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'G)"/></mask>';
    }
    var defs = "<defs>" +
      lgh("wGround", [[0, "#dfe3bf"], [l2, "#d5ddb3"], [l3, "#cedfa6"], [W - 1000, "#d3e2a6"], [W - 560, "#efdfb9"], [W, "#f3e3c2"]]) +
      lgh("wMid", [[0, "#c9cfae"], [l2 - 200, "#c4caa9"], [l2 + 300, "#c2c0cf"], [l3, "#b9cdb0"], [l3 + 600, "#a3c2a0"]]) +
      lgh("wFar", [[0, "#d9dccd"], [l2, "#d6d4dc"], [l3, "#cfdcd6"], [W, "#c3dada"]]) +
      fade("wTrop", l3 - 500, l3 + 500) + fade("wSea", W - 1150, W - 850) +
      "</defs>";

    var bg = defs;
    bg += '<rect width="' + W + '" height="' + (HZ + 40) + '" fill="url(#gSky)"/>';
    bg += '<rect width="' + W + '" height="' + (HZ + 40) + '" fill="url(#gSkyTrop)" mask="url(#wTrop)"/>';
    bg += C(520, 130, 190, "url(#gGlow)") + C(l2 + 500, 110, 170, "url(#gGlow)");
    bg += C(l3 + 760, 250, 260, "url(#gSunGlow)") + C(l3 + 760, 250, 62, "#ffe08e", ' opacity=".9"');
    for (var x = 120; x < W; x += R(380, 620)) bg += cloud(x, R(60, 190), R(.7, 1.25));

    // light rays falling through the sky
    for (x = 200; x < W; x += R(700, 1100)) bg += P("M" + n(x) + " -10L" + n(x + 90) + " -10L" + n(x + 380) + " " + (HZ + 30) + "L" + n(x + 140) + " " + (HZ + 30) + "Z", "url(#gRay)", ' opacity=".7"');
    // misty far ridges and a fairy-tale castle on the hill
    bg += P(wave(0, W, 300, 30, 420, 14, 160), "#cdd6d4", ' opacity=".7"');
    bg += castle(L.fountainX + 520, 300 + 30 * Math.sin((L.fountainX + 520) / 420) + 14 * Math.sin((L.fountainX + 520) / 160 + 1) + 4, 1, "#b5c0c0");
    bg += castle(l2 + 900, 300 + 30 * Math.sin((l2 + 900) / 420) + 14 * Math.sin((l2 + 900) / 160 + 1) + 4, .75, "#b9c2c6");
    bg += P(wave(0, W, 338, 22, 310, 12, 123), "url(#wFar)");
    // Limestone islands: the Vietnam coast creeping in
    for (x = l3 - 160; x < W; x += R(70, 140)) bg += karst(x, HZ - 8, R(50, 95), R(80, 170), "#b9d5d0", R(.55, .8).toFixed(2));
    // The sea at the very end
    bg += '<rect x="' + (W - 1200) + '" y="' + (HZ - 22) + '" width="1200" height="50" fill="url(#gSea)" mask="url(#wSea)"/>';
    for (x = W - 700; x < W; x += R(120, 200)) bg += karst(x, HZ + 4, R(40, 80), R(60, 120), "#8fbdb5", ".9");
    bg += P(wave(0, W, 376, 16, 260, 9, 97), "url(#wMid)");

    // Back row: small, hazy trees for depth
    var BACK = ["gSage", "gTeal", "gMintB", "gOlive", "gPlum", "gBlossom"];
    bg += '<g opacity=".55" style="filter:saturate(.7)">';
    for (x = 20; x < W - 760; x += R(40, 95)) {
      var bk = R(0, 1), byb = HZ - R(2, 12), hb = R(55, 105), gb = BACK[Math.floor(rnd() * BACK.length)];
      bg += bk < .35 ? cypress(x, byb, hb * 1.3, gb) : bk < .55 ? pine(x, byb, hb * 1.1, gb) : roundTree(x, byb, hb, gb);
    }
    bg += "</g>";
    // Front row along the horizon: every kind, every size, every shade
    var KINDS = [
      [["blossom", "gBlossom"], ["blossom", "gWhite"], ["blossom", "gCoral"], ["round", "gGreen"], ["wis"], ["topiary", "gDeep"], ["cypress", "gDeep"], ["willow", "gSage"], ["round", "gButter"]],
      [["wis"], ["round", "gGreen"], ["round", "gAutumn"], ["round", "gPlum"], ["willow", "gMintB"], ["pine", "gTeal"], ["cypress", "gOlive"], ["blossom", "gLilac"], ["round", "gOlive"], ["topiary", "gSage"]],
      [["palm"], ["palm"], ["banana"], ["round", "gCoral"], ["round", "gTeal"], ["blossom", "gMagenta"], ["cypress", "gPalm"], ["round", "gButter"]]
    ];
    for (x = 30; x < W; x += R(70, 210)) {
      var r0 = reg(x), by = HZ + R(6, 24);
      if (x > W - 760) continue;
      var k = KINDS[r0][Math.floor(rnd() * KINDS[r0].length)], sc = rnd() < .2 ? R(1.25, 1.5) : rnd() < .35 ? R(.55, .75) : R(.82, 1.12);
      var hh = 150 * sc;
      if (k[0] === "blossom") bg += blossomTree(x, by, hh, k[1]);
      else if (k[0] === "round") bg += roundTree(x, by, hh * .95, k[1]);
      else if (k[0] === "wis") bg += wisteria(x, by, hh);
      else if (k[0] === "cypress") bg += cypress(x, by, hh * 1.25, k[1]);
      else if (k[0] === "willow") bg += willow(x, by, hh * 1.05, k[1]);
      else if (k[0] === "pine") bg += pine(x, by, hh * 1.1, k[1]);
      else if (k[0] === "topiary") bg += topiary(x, by, hh * .6, k[1]);
      else if (k[0] === "palm") bg += palm(x, by, hh * 1.2, R(-40, 40));
      else bg += banana(x, by, hh * .85);
    }
    for (x = W - 740; x < W; x += R(190, 280)) bg += palm(x, HZ + 14, R(170, 230), R(-50, 20));
    // Hedges
    bg += P(wave(0, W, HZ + 14, 5, 80, 3, 33), "url(#wGround)");
    for (x = 0; x < W; x += R(46, 72)) {
      var r1 = reg(x), HG = [["gPink2", "gBlossom", "gGreen", "gSage", "gCoral", "gDeep"], ["gGreen", "gLilac", "gDeep", "gOlive", "gAutumn", "gTeal"], ["gPalm", "gMagenta", "gDeep", "gButter", "gTeal", "gCoral"]][r1], g = HG[Math.floor(rnd() * HG.length)];
      if (x > W - 620 && rnd() < .7) continue;
      bg += bush(x, HZ + R(22, 32), R(22, 58), g);
    }
    bg += '<rect y="' + (HZ + 20) + '" width="' + W + '" height="' + (H - HZ) + '" fill="url(#gShade)"/>';

    // Entrance + level arches
    bg += arch(L.levels[0].gate, 585, "Rose's Garden", "gRose");
    bg += arch(L.levels[1].gate, 585, L.levels[1].revealed ? "Level 2" : "", "gLilac");
    bg += arch(L.levels[2].gate, 585, L.levels[2].revealed ? "Level 3" : "", "gMagenta");
    bg += fountain(L.fountainX, 452);

    // Flower beds just behind the path
    for (x = 20; x < W; x += R(58, 92)) {
      var r2 = reg(x), y = R(448, 470);
      if (L.levels.some(function (lv) { return Math.abs(lv.gate - x) < 150; }) || Math.abs(x - L.fountainX) < 110) continue;
      if (r2 === 0) bg += rnd() < .5 ? hydrangea(x, y, R(18, 26), rnd() < .6 ? "gPink" : "gLilac") : rose(x, y, R(8, 11)) + rose(x + 14, y + 6, R(7, 10)) + leaf(x, y + 8, 20, 150, "#5f8f5a");
      else if (r2 === 1) bg += hydrangea(x, y, R(18, 26), rnd() < .5 ? "gBlue" : "gLilac");
      else bg += rnd() < .5 ? bush(x, y + 10, R(16, 24), "gMagenta") : frangipani(x, y, 11) + frangipani(x + 16, y + 8, 9) + leaf(x, y + 12, 24, 160, "#4f9a64");
    }

    // The path
    bg += P(L.path, null, ' stroke="' + INK + '" stroke-width="90" stroke-linecap="round" stroke-linejoin="round" opacity=".55"');
    bg += P(L.path, null, ' stroke="#e3cfae" stroke-width="86" stroke-linecap="round" stroke-linejoin="round"');
    bg += P(L.path, null, ' stroke="#efe0c4" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"');
    bg += P(L.path, null, ' stroke="#f7eedc" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" opacity=".75"');
    bg += P(L.path, null, ' stroke="#c9ad84" stroke-width="3" stroke-dasharray="2 17 1 29" stroke-linecap="round" opacity=".7"');
    bg += P(L.path, null, ' class="world__done" stroke="#c97f93" stroke-width="5" stroke-dasharray="1 14" stroke-linecap="round"');

    // Little things in the grass
    for (x = 10; x < W; x += R(24, 60)) {
      var yy = R(610, 690);
      if (rnd() < .08) bg += toadstool(x, yy, R(.8, 1.2));
      else if (rnd() < .4) bg += daisy(x, yy, R(4, 6));
      else bg += P("M" + n(x) + " " + n(yy) + "l-4 -12M" + n(x) + " " + n(yy) + "l1 -14M" + n(x) + " " + n(yy) + "l6 -11", null, ' stroke="#7fa86b" stroke-width="2" stroke-linecap="round" opacity=".7"');
    }

    /* ---------- In front of everything ---------- */
    var fg = "";
    for (x = -20; x < W + 40; x += R(62, 96)) {
      if (nearNode(x, 95)) continue;
      var r3 = reg(x), base = H + R(0, 24);
      if (r3 === 0) fg += leaf(x - 10, base - 20, 60, -130, "#5f8f5a") + hydrangea(x, base - 40, R(34, 52), rnd() < .55 ? "gPink" : "gLilac") + (rnd() < .5 ? rose(x + 38, base - 26, 14) : "");
      else if (r3 === 1) fg += leaf(x, base, 90, -110, "#4f8a52") + leaf(x, base, 80, -70, "#5f9a5c") + hydrangea(x + 20, base - 44, R(32, 48), rnd() < .5 ? "gBlue" : "gLilac");
      else fg += leaf(x, base, 120, -120, "#3f8a55") + leaf(x, base, 110, -62, "#4f9a64") + frangipani(x + 16, base - 60, 14) + (rnd() < .5 ? bush(x + 44, base - 10, 26, "gMagenta") : "");
    }
    // Garlands hanging from the top, like a frame
    for (x = 180; x < W; x += R(420, 640)) {
      var r4 = reg(x);
      fg += P("M" + n(x - 90) + " -4Q" + n(x) + " 46 " + n(x + 90) + " -4", null, ' stroke="#6f8f5a" stroke-width="3"');
      for (var k = 0; k < 9; k++) {
        var t = k / 8, gx = x - 90 + 180 * t, gy = -4 + 4 * 50 * t * (1 - t);
        if (r4 === 0) fg += C(gx, gy, R(7, 10), "url(#gBlossom)") + leaf(gx, gy, 14, R(40, 140), "#6f8f5a", false);
        else if (r4 === 1) fg += E(gx, gy + 24, 8, R(22, 34), "url(#gLilac)") + leaf(gx, gy, 14, R(40, 140), "#6f8f5a", false);
        else fg += leaf(gx, gy, R(26, 40), R(50, 130), "url(#gPalm)") + (k % 3 === 0 ? frangipani(gx, gy + 6, 8) : "");
      }
    }
    return { bg: bg, fg: fg };
  }

  /* ============================================================
     Things that appear as clues are found
     ============================================================ */
  function lantern(x, y, g) {
    return '<g class="sway" style="animation-delay:' + (R(-3, 0)).toFixed(2) + 's">' +
      P("M" + n(x) + " " + n(y - 14) + "L" + n(x) + " " + n(y - 4), null, ' stroke="#6b4a3a" stroke-width="1.5"') +
      '<rect x="' + n(x - 6) + '" y="' + n(y - 6) + '" width="12" height="5" rx="1" fill="#8a5a2a"/>' +
      E(x, y + 13, 13, 16, "url(#" + g + ")") +
      P("M" + n(x) + " " + n(y - 2) + "Q" + n(x - 11) + " " + n(y + 13) + " " + n(x) + " " + n(y + 28) + "M" + n(x) + " " + n(y - 2) + "Q" + n(x + 11) + " " + n(y + 13) + " " + n(x) + " " + n(y + 28), null, ' stroke="rgba(120,40,10,.35)" stroke-width="1"') +
      E(x - 4, y + 7, 3, 6, "#fff", ' opacity=".45"') +
      '<rect x="' + n(x - 6) + '" y="' + n(y + 27) + '" width="12" height="4" rx="1" fill="#8a5a2a"/>' +
      P("M" + n(x) + " " + n(y + 31) + "L" + n(x) + " " + n(y + 44), null, ' stroke="#d9453a" stroke-width="2"') + "</g>";
  }

  var FEATURES = {
    lotus: { w: 280, h: 110, y: 475, dx: -13, svg: function () {
      var s = E(140, 66, 136, 40, "#cfe6d8") + E(140, 62, 126, 33, "url(#gWater)");
      [[60, 60], [110, 76], [190, 70], [225, 56], [85, 48]].forEach(function (p) { s += E(p[0], p[1], 17, 7, "#69a865", ' stroke="#4f8a4c" stroke-width="1"'); });
      s += lotusFlower(70, 58, 1.2) + lotusFlower(150, 68, 1.5) + lotusFlower(210, 60, 1.1);
      return s;
    } },
    hat: { w: 110, h: 118, y: 458, dx: 72, svg: function () {
      var sk = "#c98e6a";
      return leaf(8, 108, 30, -60, "#5f9a5c") + leaf(22, 110, 24, -110, "#6aa866") + leaf(96, 110, 26, -70, "#5f9a5c") +
        P("M40 58Q30 72 36 88L62 88Q64 72 56 58Z", "#8fb8de") +
        P("M36 88L33 112L42 112L48 94L53 112L62 112L62 88Z", "#2f2a33") +
        C(48, 50, 8, sk) +
        P("M22 46L48 20L74 46Z", "#ecd49f", ' stroke="#b89560" stroke-width="2" stroke-linejoin="round"') +
        P("M30 40L66 40M38 32L58 32", null, ' stroke="#c9a56a" stroke-width="1.4"') +
        P("M56 64L72 78", null, ' stroke="' + sk + '" stroke-width="5" stroke-linecap="round"') +
        '<rect x="70" y="74" width="20" height="14" rx="3" fill="#7fb9a8"/>' + P("M90 78L102 70", null, ' stroke="#7fb9a8" stroke-width="3" stroke-linecap="round"') +
        C(104, 80, 2, "#9fd6e6") + C(100, 88, 1.6, "#9fd6e6") + C(106, 92, 1.8, "#9fd6e6");
    } },
    phin: { w: 150, h: 112, y: 455, dx: 52, svg: function () {
      return '<rect x="92" y="2" width="54" height="22" rx="5" fill="#f6c667"/><text x="119" y="17" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="11" fill="#3b1f33">Cà phê</text>' +
        P("M119 24L119 44", null, ' stroke="#8a6a4a" stroke-width="2"') +
        '<rect x="34" y="70" width="76" height="7" rx="2" fill="#6b4a3a"/>' + P("M42 77L38 108M102 77L106 108", null, ' stroke="#6b4a3a" stroke-width="4" stroke-linecap="round"') +
        '<rect x="2" y="86" width="28" height="7" rx="2" fill="#e0506a"/>' + P("M6 93L4 110M26 93L28 110", null, ' stroke="#c23a55" stroke-width="3"') +
        '<rect x="116" y="86" width="28" height="7" rx="2" fill="#4f8fd8"/>' + P("M120 93L118 110M140 93L142 110", null, ' stroke="#3a6fb5" stroke-width="3"') +
        P("M58 46L80 46L78 70L60 70Z", "#ffffff", ' opacity=".8" stroke="#ddd"') + P("M59 52L79 52L78 70L60 70Z", "#5a3826") + P("M60 63L78 63L78 70L60 70Z", "#f1e2c8") +
        '<rect x="61" y="32" width="16" height="13" rx="2" fill="#c9ccd1" stroke="#9aa0a8"/><rect x="56" y="43" width="26" height="3" rx="1" fill="#b2b7bf"/>' +
        P("M64 28q-4 -6 0 -12M72 28q4 -6 0 -12", null, ' class="steam" stroke="#fff" stroke-width="2" stroke-linecap="round"');
    } },
    lantern: { w: 330, h: 190, y: 452, dx: -38, svg: function () {
      var s = '<rect x="6" y="10" width="9" height="180" rx="3" fill="#c9a56a"/><rect x="315" y="10" width="9" height="180" rx="3" fill="#c9a56a"/>' +
        P("M6 40h9M6 90h9M6 140h9M315 40h9M315 90h9M315 140h9", null, ' stroke="#a8844c" stroke-width="2"') +
        P("M11 22Q165 90 319 22", null, ' stroke="#6b4a3a" stroke-width="2"');
      ["gLantR", "gLantY", "gLantP", "gLantO", "gLantR", "gLantY"].forEach(function (g, i) {
        var t = (i + 1) / 7, x = (1 - t) * (1 - t) * 11 + 2 * (1 - t) * t * 165 + t * t * 319, y = (1 - t) * (1 - t) * 22 + 2 * (1 - t) * t * 90 + t * t * 22;
        s += lantern(x, y + 14, g);
      });
      return s;
    } },
    pho: { w: 170, h: 150, y: 455, dx: 42, svg: function () {
      var s = P("M14 34L156 34L144 10L26 10Z", "#f29ab9") + P("M44 10L38 34M70 10L68 34M100 10L102 34M126 10L132 34", null, ' stroke="#fff" stroke-width="7"') +
        P("M24 34L24 76M146 34L146 76", null, ' stroke="#8a6a4a" stroke-width="4"') +
        '<rect x="20" y="76" width="130" height="44" rx="5" fill="#a6714e"/><rect x="30" y="84" width="110" height="28" rx="4" fill="#f6e3c4"/>' +
        '<text x="85" y="104" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="900" font-size="17" fill="#b83a55">Phở</text>' +
        '<rect x="36" y="52" width="40" height="25" rx="5" fill="#b8bec6"/>' + E(56, 52, 20, 4, "#9aa0a8") +
        E(110, 72, 16, 5, "#fff", ' stroke="#4f8fd8" stroke-width="2"') + E(110, 66, 16, 5, "#fff", ' stroke="#4f8fd8" stroke-width="2"') +
        C(42, 126, 11, "#5a4a44") + C(128, 126, 11, "#5a4a44") + C(42, 126, 4, "#c9ccd1") + C(128, 126, 4, "#c9ccd1") +
        P("M48 46q-5 -7 0 -14q5 -7 0 -14M60 46q-5 -7 0 -14q5 -7 0 -14", null, ' class="steam" stroke="#fff" stroke-width="2.4" stroke-linecap="round"');
      return s;
    } },
    mask: { w: 270, h: 120, y: 482, dx: -8, svg: function () {
      var s = E(135, 66, 132, 44, "#e8dcc6") + E(135, 62, 122, 36, "url(#gReef)");
      [[70, 80, "#f36fa0"], [110, 84, "#f89545"], [170, 82, "#ef5f7a"], [205, 76, "#f7b24a"]].forEach(function (c) {
        s += P("M" + c[0] + " " + c[1] + "l0 -20m0 8l-9 -10m9 4l8 -12m-8 20l12 -6", null, ' stroke="' + c[2] + '" stroke-width="4.5" stroke-linecap="round"');
      });
      s += '<g class="fish">' + E(140, 52, 9, 5, "#f89545") + P("M131 52l-8 -5l0 10z", "#f89545") + C(144, 51, 1.2, "#333") + "</g>";
      s += '<g class="fish fish--2">' + E(92, 60, 7, 4, "#f7d14a") + P("M85 60l-6 -4l0 8z", "#f7d14a") + "</g>";
      s += '<rect x="214" y="22" width="40" height="22" rx="9" fill="#bfe9f3" stroke="#e8559a" stroke-width="5"/>' + P("M234 22v22", null, ' stroke="#e8559a" stroke-width="3"') +
        P("M254 30q14 -2 12 -26", null, ' stroke="#1e1a1f" stroke-width="5" stroke-linecap="round"') + P("M214 33q-16 6 -20 20", null, ' stroke="#1e1a1f" stroke-width="3"');
      return s;
    } },
    shell: { w: 230, h: 200, y: 472, dx: 12, svg: function () {
      var s = E(115, 180, 112, 20, "#f6e2bd") + palm(160, 178, 160, -40);
      s += C(60, 172, 10, "#f9d7c4", ' stroke="#e7a98a" stroke-width="2"') + P("M54 172a6 6 0 1 1 8 4a3 3 0 1 1 -3 -4", null, ' stroke="#d48a6a" stroke-width="1.5"');
      s += P("M92 184L80 166Q92 156 104 166Z", "#ffc2d1", ' stroke="#e58aa8" stroke-width="1.5"') + P("M92 184L86 165M92 184L92 162M92 184L98 165", null, ' stroke="#e58aa8" stroke-width="1"');
      s += P("M128 176l4 -9 4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6z", "#f89545");
      return s;
    } },
    passport: { w: 230, h: 190, y: 452, dx: 12, svg: function () {
      var s = '<rect x="32" y="74" width="166" height="108" fill="#f4c95d"/>' +
        P("M14 82Q115 56 216 82L198 42Q115 20 32 42Z", "#a8543a") +
        P("M44 44L38 78M64 38L60 72M86 34L84 68M108 32L108 66M130 33L132 67M152 36L156 70M174 40L180 76M194 44L202 80", null, ' stroke="#7f3a24" stroke-width="2"') +
        '<rect x="96" y="116" width="38" height="66" fill="#6b3f2a"/><rect x="100" y="122" width="13" height="26" fill="#7c4a33"/><rect x="117" y="122" width="13" height="26" fill="#7c4a33"/>' +
        '<rect x="46" y="100" width="32" height="38" fill="#3f8f6e"/>' + P("M62 100v38M46 112h32M46 125h32", null, ' stroke="#2c6a50" stroke-width="2"') +
        '<rect x="152" y="100" width="32" height="38" fill="#3f8f6e"/>' + P("M168 100v38M152 112h32M152 125h32", null, ' stroke="#2c6a50" stroke-width="2"') +
        lantern(88, 100, "gLantR") + lantern(142, 100, "gLantR") +
        '<rect x="186" y="164" width="18" height="18" rx="2" fill="#c0704a"/>' + bush(195, 164, 14, "gDeep");
      return s;
    } },
    ticket: { w: 300, h: 80, y: 110, dx: -40, cls: "feature--fly", svg: function () {
      return P("M0 22L160 18L160 56L0 52L14 37Z", "#fff", ' stroke="#f29ab9" stroke-width="2"') +
        '<text x="86" y="44" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="900" font-size="19" fill="#d2407f">✈ PQC</text>' +
        P("M160 37L204 38", null, ' stroke="#9aa0a8" stroke-width="1.5"') +
        E(250, 38, 44, 12, "#fff", ' stroke="#d9d9e0" stroke-width="1.5"') + P("M280 30q14 2 14 8q0 6 -14 8z", "#e8559a") +
        P("M236 38L222 58L236 58L258 40Z", "#f7b1cd") + P("M214 34L206 18L216 18L228 32Z", "#f7b1cd") +
        C(262, 35, 2.4, "#7fb3e6") + C(252, 35, 2.4, "#7fb3e6") + C(242, 35, 2.4, "#7fb3e6") + P("M212 40h76", null, ' stroke="#e8559a" stroke-width="2"');
    } }
  };
  function feature(id) {
    var f = FEATURES[id];
    if (!f) return null;
    rnd = mulberry(id.length * 97);
    return { w: f.w, h: f.h, y: f.y, dx: f.dx, cls: f.cls || "", svg: '<svg viewBox="0 0 ' + f.w + " " + f.h + '" width="' + f.w + '" height="' + f.h + '" aria-hidden="true">' + f.svg() + "</svg>" };
  }

  /* ---------- Butterflies ---------- */
  var BF = [["#f49ac1", "#e0609a"], ["#c9b3f5", "#9b80e0"], ["#7fb2ff", "#3e6fd8"], ["#ffc08a", "#f1864a"], ["#fff3f8", "#f3a6c6"], ["#ff8fc0", "#c23d82"]];
  function wings(sign, c1, c2) {
    var k = sign;
    return P("M0 -1C" + (-6 * k) + " -15 " + (-21 * k) + " -17 " + (-19 * k) + " -4C" + (-18 * k) + " 2 " + (-8 * k) + " 3 0 0Z", c1, ' stroke="#3b1f33" stroke-width=".8"') +
      P("M0 1C" + (-11 * k) + " 4 " + (-15 * k) + " 15 " + (-6 * k) + " 14C" + (-2 * k) + " 13 0 7 0 1Z", c2, ' stroke="#3b1f33" stroke-width=".8"') +
      C(-15 * k, -8, 1.6, "#fff", ' opacity=".85"') + C(-11 * k, -12, 1.2, "#fff", ' opacity=".85"');
  }
  function butterfly(i) {
    var c = BF[i % BF.length];
    return '<svg class="bf" viewBox="-22 -18 44 36" aria-hidden="true"><g class="bf__l">' + wings(1, c[0], c[1]) + '</g><g class="bf__r">' + wings(-1, c[0], c[1]) + "</g>" +
      E(0, 1, 1.5, 7, "#3b1f33") + P("M0 -6q-3 -6 -6 -8M0 -6q3 -6 6 -8", null, ' stroke="#3b1f33" stroke-width=".8"') + "</svg>";
  }
  function flightPath(seed) {
    rnd = mulberry(seed);
    var pts = [], d = "M0 0";
    for (var i = 0; i < 4; i++) pts.push([R(-160, 220), R(-120, 60)]);
    d += "C" + n(pts[0][0]) + " " + n(pts[0][1]) + " " + n(pts[1][0]) + " " + n(pts[1][1]) + " " + n(pts[2][0]) + " " + n(pts[2][1]);
    d += "S" + n(pts[3][0]) + " " + n(pts[3][1]) + " 0 0";
    return d;
  }

  /* ---------- A folded note from Debi Debi (used where the eggs were) ---------- */
  var EGG = '<svg class="egg-svg note-svg" viewBox="0 0 44 50" aria-hidden="true">' +
    '<g transform="rotate(-6 22 25)">' +
    '<path d="M6 7h26l7 7v30H6z" fill="#fffdf7" stroke="#e7b9cc" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M32 7v7h7" fill="#fbe3ee" stroke="#e7b9cc" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M11 21h20M11 27h22M11 33h14" stroke="#f1a9c8" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M29 35.5c-1.6-1.6-4.2-.6-4.2 1.6 0 2.3 4.2 4.9 4.2 4.9s4.2-2.6 4.2-4.9c0-2.2-2.6-3.2-4.2-1.6z" fill="#e8609d"/>' +
    '<rect x="15" y="3" width="13" height="7" rx="1.5" fill="#f7b1cd" opacity=".85" transform="rotate(4 21 6)"/>' +
    '</g></svg>';

  /* ---------- Stand-in full-body characters ---------- */
  var LOOK = {
    warrior:   { a: "#6d2b5a", b: "#4a1b3e", acc: "sword" },
    itgirl:    { a: "#ff5fa2", b: "#d9407f", acc: "glasses" },
    princess:  { a: "#f9c3d6", b: "#e996b6", acc: "crown", gown: true },
    passenger: { a: "#b9a3f5", b: "#8f76dc", acc: "headphones" },
    queen:     { a: "#9fd8bd", b: "#e8553d", acc: "crown", gown: true },
    crafty:    { a: "#3b5bd1", b: "#1f2a44", acc: "sword" },
    original:  { a: "#f4f7f2", b: "#dfe6dc", acc: "glasses" }
  };
  function figure(ch) {
    var L = LOOK[ch && ch.id] || LOOK.itgirl, sk = "#c98e6a", hr = "#2a1a1c", s = "";
    s += E(50, 184, 26, 5, "rgba(60,20,40,.16)");
    s += P("M31 32C27 58 29 80 36 94L64 94C71 80 73 58 69 32Z", hr);
    s += '<rect x="40" y="124" width="8" height="54" rx="4" fill="' + sk + '"/><rect x="52" y="124" width="8" height="54" rx="4" fill="' + sk + '"/>';
    s += E(43, 179, 7.5, 4, "#fff", ' stroke="#e0609a" stroke-width="1.5"') + E(57, 179, 7.5, 4, "#fff", ' stroke="#e0609a" stroke-width="1.5"');
    s += P("M38 62Q28 84 29 106", null, ' stroke="' + sk + '" stroke-width="7" stroke-linecap="round"') + P("M62 62Q72 84 71 106", null, ' stroke="' + sk + '" stroke-width="7" stroke-linecap="round"');
    s += L.gown ? P("M37 56Q50 52 63 56L66 84L86 176L14 176L34 84Z", L.a) + P("M50 90L46 176M50 90L62 176M50 90L30 176", null, ' stroke="' + L.b + '" stroke-width="1.5" opacity=".6"')
                : P("M37 56Q50 52 63 56L65 84L76 134L24 134L35 84Z", L.a) + P("M44 96L40 134M56 96L60 134", null, ' stroke="' + L.b + '" stroke-width="1.5" opacity=".6"');
    s += '<rect x="35" y="82" width="30" height="5" rx="2" fill="' + (L.acc === "sword" ? "#f6c667" : L.b) + '"/>';
    s += '<rect x="46" y="46" width="8" height="11" fill="' + sk + '"/>' + C(50, 35, 15, sk);
    s += P("M34 35C33 17 67 17 66 35C61 25 46 23 34 35Z", hr);
    s += E(44, 37, 1.8, 2.3, "#2a1a1c") + E(56, 37, 1.8, 2.3, "#2a1a1c") + P("M45 43q5 4 10 0", null, ' stroke="#8a3a3a" stroke-width="1.6" stroke-linecap="round"');
    s += C(40, 41, 2.6, "#f07aa8", ' opacity=".45"') + C(60, 41, 2.6, "#f07aa8", ' opacity=".45"');
    if (L.acc === "sword") s += P("M72 104L90 50", null, ' stroke="#dfe4ea" stroke-width="4.5" stroke-linecap="round"') + P("M66 98L78 104", null, ' stroke="#f6c667" stroke-width="4" stroke-linecap="round"') + P("M34 28h32", null, ' stroke="#e8559a" stroke-width="3"');
    if (L.acc === "glasses") s += '<rect x="38" y="33" width="10" height="7" rx="3" fill="#1e1a1f"/><rect x="52" y="33" width="10" height="7" rx="3" fill="#1e1a1f"/>' + P("M48 36h4", null, ' stroke="#1e1a1f" stroke-width="1.5"') + '<rect x="66" y="100" width="16" height="13" rx="3" fill="#fff"/>' + P("M70 100q4 -6 8 0", null, ' stroke="#fff" stroke-width="2"');
    if (L.acc === "crown") s += P("M38 22L40 11L45 17L50 8L55 17L60 11L62 22Z", "#f6c667", ' stroke="#c48b22" stroke-width="1"') + C(50, 15, 1.6, "#e8559a");
    if (L.acc === "headphones") s += P("M35 33Q35 14 50 14Q65 14 65 33", null, ' stroke="#3b1f33" stroke-width="3.5"') + '<rect x="31" y="30" width="8" height="12" rx="3" fill="#f49ac1"/><rect x="61" y="30" width="8" height="12" rx="3" fill="#f49ac1"/>' + '<rect x="68" y="98" width="8" height="14" rx="2" fill="#1e1a1f"/>';
    return '<svg class="fig__svg" viewBox="0 0 100 190" aria-hidden="true">' + s + "</svg>";
  }
  function figureHTML(ch, cls) {
    return '<span class="fig' + (cls ? " " + cls : "") + '">' + figure(ch) +
      (ch && ch.image ? '<img class="fig__img" src="' + ch.image + '" alt="" data-hide-on-error>' : "") + "</span>";
  }
  document.addEventListener("load", function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains("fig__img")) t.parentNode.classList.add("has-img");
  }, true);

  window.World = { H: H, HZ: HZ, injectDefs: injectDefs, scenery: scenery, feature: feature, butterfly: butterfly, flightPath: flightPath, EGG: EGG, figure: figure, figureHTML: figureHTML };
})();
