/* ============================================================
   The mini-games, plus the drawings they share.
   Each game is  Games[type](el, api)  and returns a cleanup function.
   api: node, character, dogName, win(), lose(msg), timer(sec, onEnd),
        sfx(kind), judge(text), clueCount
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Drawings ---------- */
  var ICONS = {
    lotus: '<path d="M24 37c-6.5-2.6-10-7.6-10-14 4.3 1 7.6 3.9 10 8 2.4-4.1 5.7-7 10-8 0 6.4-3.5 11.4-10 14z"/><path d="M24 31c-2.6-5.4-2.6-11.6 0-18 2.6 6.4 2.6 12.6 0 18z"/><path d="M14.4 25c-4-1.2-7.2-.6-9.4 1.4 2.4 5.6 8.6 9.6 19 10.6"/><path d="M33.6 25c4-1.2 7.2-.6 9.4 1.4-2.4 5.6-8.6 9.6-19 10.6"/><path d="M13 41.5h22"/>',
    hat: '<path d="M5.5 30.5 24 9.5l18.5 21z"/><path d="M5.5 30.5c5 3.2 32 3.2 37 0"/><path d="M11.8 23.5h24.4M17.5 17h13"/><path d="M16 32c2 7.5 14 7.5 16 0"/>',
    phin: '<path d="M18 7.5h12M24 7.5V5"/><path d="M14 11h20"/><path d="M15.5 11h17l-2 12.5h-13z"/><path d="M10.5 23.5h27"/><path d="M24 25v2.4"/><path d="M16.5 28h15l-1.6 14.5H18.1z"/><path d="M18 35h12"/>',
    lantern: '<path d="M24 4v4.5"/><path d="M19 8.5h10"/><path d="M19 8.5c-6 4-8.5 9-8.5 14.5S13 33 19 37h10c6-4 8.5-8.5 8.5-14s-2.5-10.5-8.5-14.5"/><path d="M24 8.5c-3 4-4.3 9-4.3 14.3S21 33 24 37c3-4 4.3-9 4.3-14.2S27 12.5 24 8.5z"/><path d="M19 37h10"/><path d="M22 37v6M24 37v7.5M26 37v6"/>',
    pho: '<path d="M6.5 24.5h35c0 9-7.3 15-17.5 15S6.5 33.5 6.5 24.5z"/><path d="M17 39.5h14"/><path d="M28 20.5 40.5 6M31.5 21.5 43.5 9.5"/><path d="M16 20c-2.2-2.2 2.2-4 0-7.5M21.5 20c-2.2-2.2 2.2-4 0-7.5"/><path d="M11.5 29c4 2 8.3-2 12.5 0s8.3-2 12.5 0"/>',
    mask: '<path d="M7 19c0-3.3 2.2-5.5 5.5-5.5h20c3.3 0 5.5 2.2 5.5 5.5v6.5c0 3.3-2.2 5.5-5.5 5.5h-5.3l-2.8-3h-4.8l-2.8 3h-4.3C9.2 31 7 28.8 7 25.5z"/><path d="M11 19.5c0-1.5 1-2.5 2.5-2.5h8M42 10v24c0 5-3 8.5-8.5 8.5H29"/><path d="M40 10h4"/>',
    shell: '<path d="M24 38.5 7.5 20.5C10.6 13.6 16.8 9.5 24 9.5s13.4 4.1 16.5 11z"/><path d="M24 38.5 14.6 12.6M24 38.5v-29M24 38.5l9.4-25.9M24 38.5 8.8 18.8M24 38.5l15.2-19.7"/><path d="M19 38.5h10l-2 4h-6z"/>',
    passport: '<rect x="12" y="5.5" width="24" height="37" rx="2.6"/><circle cx="24" cy="20.5" r="6.2"/><path d="M17.8 20.5h12.4M24 14.3c-2.2 2-2.2 10.4 0 12.4M24 14.3c2.2 2 2.2 10.4 0 12.4"/><path d="M18 33h12M20.5 37h7"/>',
    ticket: '<path d="M5.5 15h37v6.2a2.8 2.8 0 0 0 0 5.6V33h-37v-6.2a2.8 2.8 0 0 0 0-5.6z"/><path d="M32 15v18" stroke-dasharray="2 2.6"/><path d="M11 24h14M21 20l4 4-4 4"/>',
    heart: '<path d="M24 40S7 30 7 18.5C7 13 11 9 16 9c3.6 0 6.5 2 8 5 1.5-3 4.4-5 8-5 5 0 9 4 9 9.5C41 30 24 40 24 40z"/>',
    cake: '<path d="M9 40h30V27H9z"/><path d="M9 32c3 2.5 6 2.5 7.5 0s4.5-2.5 7.5 0 6 2.5 7.5 0 4.5-2.5 7.5 0"/><path d="M17 27v-6M24 27v-6M31 27v-6"/><path d="M17 17c-1.5-1.5 0-3.5 0-5M24 17c-1.5-1.5 0-3.5 0-5M31 17c-1.5-1.5 0-3.5 0-5"/>',
    gift: '<rect x="8" y="19" width="32" height="8" rx="1.5"/><path d="M11 27v14h26V27M24 19v22"/><path d="M24 19c-3-6-11-8-11-3 0 3 6 3 11 3zM24 19c3-6 11-8 11-3 0 3-6 3-11 3z"/>',
    star: '<path d="M24 7l5.2 10.8 11.8 1.6-8.6 8.2 2.1 11.7L24 33.7 13.5 39.3l2.1-11.7L7 19.4l11.8-1.6z"/>',
    balloon: '<path d="M24 31c-7 0-11-6-11-12.5S18 7 24 7s11 5 11 11.5S31 31 24 31z"/><path d="M22 31l2 3 2-3M24 34c-2 4 3 6 0 10"/>',
    paw: '<ellipse cx="24" cy="32" rx="8" ry="6.5"/><circle cx="13" cy="22" r="3.6"/><circle cx="19.5" cy="15" r="3.6"/><circle cx="28.5" cy="15" r="3.6"/><circle cx="35" cy="22" r="3.6"/>',
    photo: '<rect x="7" y="11" width="34" height="27" rx="3"/><circle cx="17" cy="21" r="3.5"/><path d="M8 35l10-9 7 6 6-5 10 8"/>',
    play: '<path d="M17 12.5v23l19-11.5z" fill="currentColor"/>',
    letter: '<rect x="7" y="12" width="34" height="25" rx="2.5"/><path d="M8 13.5l16 12 16-12"/>',
    brush: '<path d="M33 7l8 8-15 15-8-8z"/><path d="M18 22c-5 0-8 3-8 7 0 4-2 6-4 7 7 2 16 0 16-7"/>',
    quiz: '<circle cx="24" cy="24" r="17"/><path d="M19 19a5 5 0 1 1 7 4.6c-1.3.6-2 1.6-2 3V28"/><path d="M24 33.5v.5"/>',
    letters: '<rect x="6" y="15" width="11" height="13" rx="2"/><rect x="18.5" y="15" width="11" height="13" rx="2"/><rect x="31" y="15" width="11" height="13" rx="2"/><path d="M9 34h30"/>',
    ladder: '<path d="M15 6v36M33 6v36M15 13h18M15 22h18M15 31h18M15 40h18"/>',
    pattern: '<rect x="8" y="8" width="14" height="14" rx="3"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3"/>',
    cards: '<rect x="6" y="12" width="20" height="28" rx="3" transform="rotate(-8 16 26)"/><rect x="22" y="9" width="20" height="28" rx="3" transform="rotate(8 32 23)"/>',
    bills: '<rect x="6" y="14" width="36" height="20" rx="3"/><circle cx="24" cy="24" r="5"/><path d="M11 19v10M37 19v10"/>',
    plane: '<path d="M44 26.5v-3L27 14V6.5a3 3 0 0 0-6 0V14L4 23.5v3l17-4.5v10l-4.5 3V38l7.5-2 7.5 2v-3l-4.5-3V22z" fill="currentColor" stroke="none"/>',
    check: '<path d="M10 24.5 19.5 34 38 14.5"/>',
    lock: '<rect x="11" y="21" width="26" height="20" rx="4"/><path d="M16 21v-5a8 8 0 0 1 16 0v5"/>',
    shoe: '<path d="M5 30c6 0 9-3 12-7l4 3c3 2 7 3 11 3h6c3 0 5 2 5 5v2H5z"/><path d="M5 35h38"/>',
    dress: '<path d="M19 6l-2 8 3 5-9 23h26l-9-23 3-5-2-8"/><path d="M19 6c2 3 8 3 10 0M20 19h8"/>',
    sword: '<path d="M38 6l4 4-22 22-4-4z"/><path d="M12 28l8 8M9 39l6-6M14 30l4 4"/>',
    crown: '<path d="M7 35l3-19 8 8 6-12 6 12 8-8 3 19z"/><path d="M7 40h34"/>',
    glasses: '<path d="M4 20h40"/><rect x="6" y="20" width="15" height="11" rx="5"/><rect x="27" y="20" width="15" height="11" rx="5"/><path d="M21 23c1.5-1.5 4.5-1.5 6 0"/><path d="M38 10l1.2 2.8 2.8 1.2-2.8 1.2L38 18l-1.2-2.8-2.8-1.2 2.8-1.2z"/>',
    car: '<path d="M5 33v-7l5-8h21l8 8h4v7z"/><circle cx="14" cy="34" r="4"/><circle cx="35" cy="34" r="4"/><path d="M13 18l-2 8h26l-6-8M17 11l2-4 3 3 2-4 2 4 3-3 2 4"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "ico") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  var DOG = '<svg class="dog-svg" viewBox="0 0 64 64" aria-hidden="true">' +
    '<path d="M15 17c-7 2-10 13-8 23 1 5.5 7.5 5.5 9.5 0L21 23z" fill="#8a5a44"/>' +
    '<path d="M49 17c7 2 10 13 8 23-1 5.5-7.5 5.5-9.5 0L43 23z" fill="#8a5a44"/>' +
    '<ellipse cx="32" cy="34" rx="18.5" ry="17.5" fill="#eab98b"/>' +
    '<ellipse cx="32" cy="43" rx="10.5" ry="8.2" fill="#fff4e8"/>' +
    '<circle cx="24.5" cy="31" r="2.8" fill="#2b1f22"/><circle cx="39.5" cy="31" r="2.8" fill="#2b1f22"/>' +
    '<circle cx="25.4" cy="30" r=".9" fill="#fff"/><circle cx="40.4" cy="30" r=".9" fill="#fff"/>' +
    '<circle cx="19.5" cy="38" r="2.6" fill="#f59cc2" opacity=".55"/><circle cx="44.5" cy="38" r="2.6" fill="#f59cc2" opacity=".55"/>' +
    '<ellipse cx="32" cy="39" rx="3.8" ry="2.7" fill="#2b1f22"/>' +
    '<path d="M32 41.5v2.5M28.3 44.3c1.9 1.7 5.5 1.7 7.4 0" stroke="#2b1f22" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M30.4 45.6h3.2v2.6a1.6 1.6 0 0 1-3.2 0z" fill="#ef6fa8"/>' +
    '<path d="M18 50.5c8.5 5.5 19.5 5.5 28 0" stroke="#e8559a" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="32" cy="56" r="3" fill="#f6c667"/></svg>';

  var CHAR_ICON = { warrior: "sword", itgirl: "glasses", princess: "crown", passenger: "car" };

  function avatarInner(ch) {
    if (!ch) return "";
    return icon(CHAR_ICON[ch.id] || "star", "avatar__ico") +
      (ch.image ? '<img class="avatar__img" src="' + ch.image + '" alt="" data-hide-on-error>' : "");
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // A "ready?" card before each game, so the clock never starts by surprise
  function ready(el, api, opts, onStart) {
    var perk = opts.perk ? '<p class="perk">' + icon("star") + "<span>" + opts.perk + "</span></p>" : "";
    el.innerHTML =
      '<div class="ready card">' +
        '<div class="ready__ico">' + icon(opts.icon) + "</div>" +
        "<p class=\"ready__text\">" + (api.node.text || "") + "</p>" +
        (opts.meta ? '<p class="ready__meta">' + opts.meta + "</p>" : "") +
        perk +
        '<button class="btn btn--lg" type="button">' + (opts.button || "Start") + "</button>" +
      "</div>";
    el.querySelector(".btn").addEventListener("click", function () { api.sfx("tap"); onStart(); });
  }

  var Games = {};

  /* ============================================================
     Memories, videos and letters: look, then collect
     ============================================================ */
  Games.memory = function (el, api) {
    var photos = api.node.photos || [], i = 0;
    el.innerHTML =
      '<div class="viewer">' +
        '<p class="viewer__text">' + (api.node.text || "") + "</p>" +
        '<div class="viewer__frame">' + photos.map(function (src, k) {
          return '<figure class="viewer__slide' + (k === 0 ? " is-on" : "") + '"><img src="' + src + '" alt="A memory" data-ph="Memory · ' + src + '"></figure>';
        }).join("") + "</div>" +
        (photos.length > 1 ? '<div class="viewer__nav"><button class="round" data-d="-1" aria-label="Previous">‹</button><span class="viewer__dots">' +
          photos.map(function (_, k) { return '<i class="' + (k === 0 ? "is-on" : "") + '"></i>'; }).join("") +
          '</span><button class="round" data-d="1" aria-label="Next">›</button></div>' : "") +
        '<button class="btn btn--lg viewer__go" type="button">Collect this memory</button>' +
      "</div>";
    function show(n) {
      i = (n + photos.length) % photos.length;
      el.querySelectorAll(".viewer__slide").forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
      el.querySelectorAll(".viewer__dots i").forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
    }
    el.querySelectorAll("[data-d]").forEach(function (b) {
      b.addEventListener("click", function () { api.sfx("tap"); show(i + Number(b.getAttribute("data-d"))); });
    });
    var x0 = null, frame = el.querySelector(".viewer__frame");
    frame.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    frame.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); else show(i + 1);
    });
    el.querySelector(".viewer__go").addEventListener("click", function () { api.win(); });
  };

  Games.video = function (el, api) {
    el.innerHTML =
      '<div class="viewer">' +
        '<p class="viewer__text">' + (api.node.text || "") + "</p>" +
        '<div class="viewer__video"><video controls playsinline preload="metadata"' + (api.node.poster ? ' poster="' + api.node.poster + '"' : "") + ' src="' + api.node.src + '"></video>' +
        '<p class="viewer__missing" hidden>This video is still on its way.<small>' + api.node.src + "</small></p></div>" +
        '<button class="btn btn--lg viewer__go" type="button">Collect this memory</button>' +
      "</div>";
    var v = el.querySelector("video");
    v.addEventListener("error", function () { v.hidden = true; el.querySelector(".viewer__missing").hidden = false; });
    el.querySelector(".viewer__go").addEventListener("click", function () { v.pause(); api.win(); });
    return function () { v.pause(); };
  };

  Games.letter = function (el, api) {
    var n = api.node;
    el.innerHTML =
      '<div class="viewer">' +
        '<article class="paper">' +
          '<p class="paper__greet">' + n.greeting + "</p>" +
          n.paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
          '<p class="paper__sign">' + n.signoff + "<b>" + window.SITE.from + "</b></p>" +
        "</article>" +
        '<button class="btn btn--lg viewer__go" type="button">Keep this letter</button>' +
      "</div>";
    el.querySelector(".viewer__go").addEventListener("click", function () { api.win(); });
  };

  /* ============================================================
     Paint by numbers: reveals the dog
     ============================================================ */
  var DOG_ART = [
    "555555555555",
    "522555555225",
    "221111111122",
    "221111111122",
    "211211112112",
    "511211112115",
    "511114411115",
    "511142241115",
    "551144441155",
    "551113311155",
    "555333333555",
    "555555555555"
  ];
  var PAINT = { 1: "#eab98b", 2: "#3a2a2e", 3: "#ef6fa8", 4: "#fff4e8", 5: "#cfe8ff" };

  Games.paint = function (el, api) {
    var counts = {}, total = 0, done = 0, sel = null, painting = false, moved = false, lastTap = 0;
    DOG_ART.join("").split("").forEach(function (d) { counts[d] = (counts[d] || 0) + 1; total++; });
    var left = Object.assign({}, counts);

    el.innerHTML =
      '<div class="paint">' +
        '<p class="paint__text">' + (api.node.text || "") + "</p>" +
        '<div class="paint__grid" style="--n:' + DOG_ART[0].length + '">' +
          DOG_ART.map(function (row) {
            return row.split("").map(function (d) { return '<span class="cell" data-n="' + d + '">' + d + "</span>"; }).join("");
          }).join("") +
        "</div>" +
        '<div class="palette">' + Object.keys(PAINT).map(function (k) {
          return '<button class="swatch" type="button" data-c="' + k + '" style="--c:' + PAINT[k] + '" aria-label="Colour ' + k + '"><b>' + k + "</b><i></i></button>";
        }).join("") + "</div>" +
        '<div class="bar"><span></span></div>' +
        '<p class="paint__status">Pick colour 1 to begin.</p>' +
      "</div>";

    var grid = el.querySelector(".paint__grid");
    var status = el.querySelector(".paint__status");
    var fill = el.querySelector(".bar span");

    el.querySelectorAll(".swatch").forEach(function (b) {
      b.addEventListener("click", function () {
        sel = b.getAttribute("data-c");
        el.querySelectorAll(".swatch").forEach(function (s) { s.classList.toggle("is-on", s === b); });
        grid.setAttribute("data-sel", sel);
        status.textContent = left[sel] ? "Now tap (or drag over) every " + sel + "." : "Colour " + sel + " is all done. Pick another.";
        api.sfx("tap");
      });
    });

    function paintCell(c, isTap) {
      if (!c || !c.classList.contains("cell") || c.classList.contains("is-done")) return;
      if (!sel) { if (isTap) status.textContent = "Pick a colour first."; return; }
      var n = c.getAttribute("data-n");
      if (n !== sel) {
        if (isTap) { c.classList.remove("is-wrong"); void c.offsetWidth; c.classList.add("is-wrong"); api.sfx("wrong"); }
        return;
      }
      c.classList.add("is-done");
      c.style.background = PAINT[n];
      done++; left[n]--;
      var now = Date.now();
      if (now - lastTap > 70) { api.sfx("tap"); lastTap = now; }
      fill.style.width = (done / total * 100) + "%";
      if (!left[n]) {
        var sw = el.querySelector('.swatch[data-c="' + n + '"]');
        sw.classList.add("is-complete");
        status.textContent = done === total ? "" : "All the " + n + "s are done! Pick another colour.";
      }
      if (done === total) {
        grid.classList.add("is-finished");
        status.textContent = "Wait… is that who I think it is?";
        setTimeout(function () { api.win(); }, 1400);
      }
    }
    grid.addEventListener("pointerdown", function (e) {
      painting = true; moved = false;
      paintCell(e.target, true);
    });
    grid.addEventListener("pointermove", function (e) {
      if (!painting) return;
      moved = true;
      paintCell(document.elementFromPoint(e.clientX, e.clientY), false);
    });
    function stop() { painting = false; }
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return function () { window.removeEventListener("pointerup", stop); window.removeEventListener("pointercancel", stop); };
  };

  /* ============================================================
     Quiz
     ============================================================ */
  Games.quiz = function (el, api) {
    var qs = api.node.questions, i = 0;
    function render() {
      var q = qs[i];
      el.innerHTML =
        '<div class="quiz card">' +
          '<p class="quiz__count">Question ' + (i + 1) + " of " + qs.length + "</p>" +
          '<div class="bar"><span style="width:' + (i / qs.length * 100) + '%"></span></div>' +
          '<h3 class="quiz__q">' + q.q + "</h3>" +
          '<div class="quiz__opts">' + q.options.map(function (o, k) {
            return '<button class="opt" type="button" data-k="' + k + '"><b>' + "ABCD"[k] + "</b><span>" + o + "</span></button>";
          }).join("") + "</div>" +
          '<p class="msg quiz__msg" aria-live="polite"></p>' +
        "</div>";
      el.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = Number(b.getAttribute("data-k"));
          var right = q.answer === "any" || k === q.answer;
          var msg = el.querySelector(".quiz__msg");
          if (!right) {
            b.classList.remove("is-wrong"); void b.offsetWidth; b.classList.add("is-wrong");
            msg.textContent = ["Nope! Try again.", "Not quite…", "Think harder, grown-up."][Math.floor(Math.random() * 3)];
            api.sfx("wrong");
            return;
          }
          b.classList.add("is-right");
          el.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; });
          msg.textContent = q.answer === "any" ? "Correct. They're all correct." : "Correct!";
          msg.classList.add("is-good");
          api.sfx("good");
          setTimeout(function () {
            i++;
            if (i < qs.length) render(); else api.win();
          }, 900);
        });
      });
    }
    render();
  };

  /* ============================================================
     Memory match (boss) — against the clock
     ============================================================ */
  Games.match = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "warrior" ? 5 : 0;
    var peek = api.character.id === "princess";
    var perk = bonus ? "Warrior power: +5 seconds" : peek ? "Princess power: a sneak peek at every card" : "";
    var time = (n.time || 60) + bonus;

    ready(el, api, { icon: "cards", meta: "6 pairs · " + time + " seconds", perk: perk, button: "Start the clock" }, start);

    var t = null;
    function start() {
      var faces = (n.photos && n.photos.length >= 6)
        ? n.photos.slice(0, 6).map(function (src) { return '<img src="' + src + '" alt="" data-ph="·">'; })
        : ["heart", "cake", "paw", "gift", "star", "balloon"].map(function (k) { return icon(k); });
      var deck = shuffle(faces.concat(faces).map(function (f, k) { return { f: f, id: k % 6 }; }));
      el.innerHTML =
        '<div class="match">' +
          '<div class="match__grid">' + deck.map(function (c, k) {
            return '<button class="mcard" type="button" data-id="' + c.id + '" aria-label="Card ' + (k + 1) + '">' +
              '<span class="mcard__back">' + icon("heart") + '</span><span class="mcard__front">' + c.f + "</span></button>";
          }).join("") + "</div>" +
          '<p class="match__status">Pairs found: <b>0</b> / 6</p>' +
        "</div>";
      var open = [], found = 0, lock = false;
      var cards = el.querySelectorAll(".mcard");
      function go() {
        t = api.timer(time, function () { lock = true; api.lose("Time's up! Adulting is hard. Try again?"); });
      }
      if (peek) {
        lock = true;
        cards.forEach(function (c) { c.classList.add("is-open"); });
        el.querySelector(".match__status").textContent = "Royal sneak peek…";
        setTimeout(function () {
          cards.forEach(function (c) { c.classList.remove("is-open"); });
          el.querySelector(".match__status").innerHTML = "Pairs found: <b>0</b> / 6";
          lock = false; go();
        }, 2200);
      } else go();

      cards.forEach(function (c) {
        c.addEventListener("click", function () {
          if (lock || c.classList.contains("is-open") || c.classList.contains("is-matched")) return;
          c.classList.add("is-open"); api.sfx("tap");
          open.push(c);
          if (open.length < 2) return;
          lock = true;
          var a = open[0], b = open[1];
          if (a.getAttribute("data-id") === b.getAttribute("data-id")) {
            setTimeout(function () {
              a.classList.add("is-matched"); b.classList.add("is-matched");
              open = []; lock = false; found++;
              api.sfx("coin");
              el.querySelector(".match__status b").textContent = found;
              if (found === 6) { t.stop(); setTimeout(api.win, 500); }
            }, 350);
          } else {
            setTimeout(function () {
              a.classList.remove("is-open"); b.classList.remove("is-open");
              open = []; lock = false;
            }, 800);
          }
        });
      });
    }
    return function () { if (t) t.stop(); };
  };

  /* ============================================================
     Snakes & ladders — you vs. your dog
     ============================================================ */
  var LADDERS = { 3: 11, 8: 17, 13: 22 };
  var SNAKES = { 14: 4, 19: 7, 24: 16 };
  function sqPos(n) {
    var r = Math.floor((n - 1) / 5), c = (n - 1) % 5;
    if (r % 2) c = 4 - c;
    return { r: r, c: c, x: c * 20 + 10, y: (4 - r) * 20 + 10 };
  }

  Games.snakes = function (el, api) {
    var immune = api.character.id === "passenger";
    ready(el, api, {
      icon: "ladder", meta: "First to 25 wins. " + api.dogName + " has little legs, so rolls 1 to 4.",
      perk: immune ? "Passenger Princess power: snakes can't bite you" : "", button: "Let's play"
    }, start);

    var alive = true;
    function start() {
      var squares = "";
      for (var n = 1; n <= 25; n++) {
        var p = sqPos(n);
        squares += '<div class="sq' + ((p.r + p.c) % 2 ? " sq--alt" : "") + (n === 25 ? " sq--end" : "") + '" style="grid-row:' + (5 - p.r) + ";grid-column:" + (p.c + 1) + '">' + (n === 25 ? "★" : n) + "</div>";
      }
      function line(a, b) { var A = sqPos(a), B = sqPos(b); return { x1: A.x * 5, y1: A.y * 5, x2: B.x * 5, y2: B.y * 5 }; }
      var art = "";
      Object.keys(LADDERS).forEach(function (a) {
        var l = line(+a, LADDERS[a]);
        var dx = l.x2 - l.x1, dy = l.y2 - l.y1, len = Math.hypot(dx, dy), nx = -dy / len * 9, ny = dx / len * 9;
        art += '<g class="ladder"><line x1="' + (l.x1 + nx) + '" y1="' + (l.y1 + ny) + '" x2="' + (l.x2 + nx) + '" y2="' + (l.y2 + ny) + '"/><line x1="' + (l.x1 - nx) + '" y1="' + (l.y1 - ny) + '" x2="' + (l.x2 - nx) + '" y2="' + (l.y2 - ny) + '"/>';
        for (var k = 1; k < 6; k++) {
          var f = k / 6, cx = l.x1 + dx * f, cy = l.y1 + dy * f;
          art += '<line x1="' + (cx + nx) + '" y1="' + (cy + ny) + '" x2="' + (cx - nx) + '" y2="' + (cy - ny) + '"/>';
        }
        art += "</g>";
      });
      Object.keys(SNAKES).forEach(function (a) {
        var l = line(+a, SNAKES[a]);
        var mx = (l.x1 + l.x2) / 2, my = (l.y1 + l.y2) / 2;
        art += '<g class="snake"><path d="M' + l.x1 + " " + l.y1 + " Q " + (mx + 60) + " " + (my - 20) + " " + mx + " " + my + " T " + l.x2 + " " + l.y2 + '"/><circle cx="' + l.x1 + '" cy="' + l.y1 + '" r="11"/></g>';
      });

      el.innerHTML =
        '<div class="snakes">' +
          '<div class="board">' + squares +
            '<svg class="board__art" viewBox="0 0 500 500" aria-hidden="true">' + art + "</svg>" +
            '<span class="piece piece--me avatar avatar--xs">' + avatarInner(api.character) + "</span>" +
            '<span class="piece piece--dog">' + DOG + "</span>" +
          "</div>" +
          '<div class="snakes__controls">' +
            '<div class="die" aria-live="polite">–</div>' +
            '<button class="btn btn--lg snakes__roll" type="button">Roll</button>' +
          "</div>" +
          '<p class="snakes__status">Your turn. Roll the dice!</p>' +
        "</div>";

      var me = 0, dog = 0, busy = false;
      var pMe = el.querySelector(".piece--me"), pDog = el.querySelector(".piece--dog");
      var die = el.querySelector(".die"), status = el.querySelector(".snakes__status"), roll = el.querySelector(".snakes__roll");
      function place(piece, n, off) {
        if (n === 0) { piece.style.left = (off ? 14 : 4) + "%"; piece.style.top = "104%"; return; }
        var p = sqPos(n);
        piece.style.left = (p.x + (off ? 3 : -3)) + "%";
        piece.style.top = (p.y + (off ? 2 : -2)) + "%";
      }
      place(pMe, 0, false); place(pDog, 0, true);

      function move(who, steps) {
        var piece = who === "me" ? pMe : pDog;
        var pos = who === "me" ? me : dog;
        var target = Math.min(25, pos + steps);
        var seq = Promise.resolve();
        for (var s = pos + 1; s <= target; s++) {
          (function (s) { seq = seq.then(function () { if (!alive) return; place(piece, s, who === "dog"); api.sfx("tap"); return wait(230); }); })(s);
        }
        return seq.then(function () {
          var end = target, note = "";
          if (LADDERS[end]) { note = "A ladder! Up to " + LADDERS[end] + "."; end = LADDERS[end]; }
          else if (SNAKES[end]) {
            if (who === "me" && immune) note = "A snake… but Passenger Princesses don't get bitten.";
            else { note = "Oh no, a snake! Down to " + SNAKES[end] + "."; end = SNAKES[end]; }
          }
          if (end !== target) { place(piece, end, who === "dog"); api.sfx(end > target ? "coin" : "wrong"); }
          if (who === "me") me = end; else dog = end;
          return wait(end !== target ? 650 : 200).then(function () { return note; });
        });
      }

      roll.addEventListener("click", function () {
        if (busy) return;
        busy = true; roll.disabled = true;
        var r = 1 + Math.floor(Math.random() * 6);
        die.textContent = r; die.classList.remove("is-roll"); void die.offsetWidth; die.classList.add("is-roll");
        status.textContent = "You rolled a " + r + ".";
        move("me", r).then(function (note) {
          if (!alive) return;
          if (note) status.textContent = note;
          if (me >= 25) { status.textContent = "You win!"; setTimeout(api.win, 700); return; }
          return wait(900).then(function () {
            var d = 1 + Math.floor(Math.random() * 4);
            die.textContent = d; die.classList.remove("is-roll"); void die.offsetWidth; die.classList.add("is-roll");
            status.textContent = api.dogName + " rolled a " + d + ".";
            return move("dog", d);
          }).then(function (note) {
            if (!alive) return;
            if (note) status.textContent = api.dogName + ": " + note;
            if (dog >= 25) { api.lose(api.dogName + " got there first! Rematch?"); return; }
            setTimeout(function () { status.textContent = (note ? status.textContent + " " : "") + "Your turn."; busy = false; roll.disabled = false; }, 500);
          });
        });
      });
    }
    return function () { alive = false; };
  };

  /* ============================================================
     Word scramble — against the clock
     ============================================================ */
  Games.scramble = function (el, api) {
    var n = api.node, words = n.words.map(function (w) { return w.toUpperCase(); });
    var bonus = api.character.id === "warrior" ? 5 : 0;
    var time = (n.time || 60) + bonus;
    var t = null;
    ready(el, api, { icon: "letters", meta: words.length + " words · " + time + " seconds", perk: bonus ? "Warrior power: +5 seconds" : "", button: "Start the clock" }, function () {
      t = api.timer(time, function () { api.lose("Time's up! So close. Try again?"); });
      next(0);
    });
    function next(i) {
      if (i >= words.length) { t.stop(); api.win(); return; }
      var w = words[i], letters;
      do { letters = shuffle(w.split("")); } while (letters.join("") === w && w.length > 1);
      var picked = [];
      el.innerHTML =
        '<div class="scramble card">' +
          '<p class="quiz__count">Word ' + (i + 1) + " of " + words.length + "</p>" +
          '<div class="slots">' + w.split("").map(function () { return '<span class="slot"></span>'; }).join("") + "</div>" +
          '<div class="tiles">' + letters.map(function (l, k) { return '<button class="tile" type="button" data-k="' + k + '">' + l + "</button>"; }).join("") + "</div>" +
          '<button class="linkish scramble__clear" type="button">Clear</button>' +
        "</div>";
      var slots = el.querySelectorAll(".slot"), tiles = el.querySelectorAll(".tile");
      function draw() {
        slots.forEach(function (s, k) { s.textContent = picked[k] != null ? letters[picked[k]] : ""; s.classList.toggle("is-filled", picked[k] != null); });
        tiles.forEach(function (b, k) { b.disabled = picked.indexOf(k) !== -1; });
      }
      tiles.forEach(function (b) {
        b.addEventListener("click", function () {
          picked.push(Number(b.getAttribute("data-k"))); api.sfx("tap"); draw();
          if (picked.length === w.length) {
            var guess = picked.map(function (k) { return letters[k]; }).join("");
            if (guess === w) {
              el.querySelector(".slots").classList.add("is-right"); api.sfx("good");
              setTimeout(function () { next(i + 1); }, 650);
            } else {
              var s = el.querySelector(".slots"); s.classList.remove("is-wrong"); void s.offsetWidth; s.classList.add("is-wrong");
              api.sfx("wrong");
              setTimeout(function () { picked = []; draw(); }, 500);
            }
          }
        });
      });
      el.querySelector(".slots").addEventListener("click", function () { picked.pop(); draw(); });
      el.querySelector(".scramble__clear").addEventListener("click", function () { picked = []; draw(); });
    }
    return function () { if (t) t.stop(); };
  };

  /* ============================================================
     Copy me (a Simon-style pattern game)
     ============================================================ */
  Games.simon = function (el, api) {
    var goal = api.node.length || 5, alive = true;
    ready(el, api, { icon: "pattern", meta: "Reach a pattern of " + goal + " to win.", button: "I'm watching" }, start);
    function start() {
      el.innerHTML =
        '<div class="simon">' +
          '<div class="pads">' + [0, 1, 2, 3].map(function (k) { return '<button class="pad pad--' + k + '" type="button" data-k="' + k + '" aria-label="Pad ' + (k + 1) + '"></button>'; }).join("") + "</div>" +
          '<p class="simon__status">Watch…</p>' +
          '<div class="bar"><span></span></div>' +
        "</div>";
      var seq = [], input = [], accepting = false;
      var pads = el.querySelectorAll(".pad"), status = el.querySelector(".simon__status"), fill = el.querySelector(".bar span");
      function flash(k) {
        var p = pads[k]; p.classList.add("is-lit"); api.sfx("pad" + k);
        return wait(420).then(function () { p.classList.remove("is-lit"); return wait(160); });
      }
      function round() {
        if (!alive) return;
        seq.push(Math.floor(Math.random() * 4));
        input = []; accepting = false;
        status.textContent = "Watch… (" + seq.length + " of " + goal + ")";
        var p = wait(600);
        seq.forEach(function (k) { p = p.then(function () { if (alive) return flash(k); }); });
        p.then(function () { if (!alive) return; accepting = true; status.textContent = "Your turn!"; });
      }
      pads.forEach(function (b) {
        b.addEventListener("click", function () {
          if (!accepting) return;
          var k = Number(b.getAttribute("data-k"));
          flash(k);
          input.push(k);
          if (seq[input.length - 1] !== k) { accepting = false; api.lose("Wrong pad! Watch again?"); return; }
          if (input.length === seq.length) {
            accepting = false;
            fill.style.width = (seq.length / goal * 100) + "%";
            if (seq.length >= goal) { status.textContent = "Perfect!"; setTimeout(api.win, 700); }
            else { status.textContent = "Nice!"; setTimeout(round, 700); }
          }
        });
      });
      round();
    }
    return function () { alive = false; };
  };

  /* ============================================================
     Catch (boss) — grab the good things, dodge the bills
     ============================================================ */
  Games.catch = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "warrior" ? 5 : 0;
    var itgirl = api.character.id === "itgirl";
    var time = (n.time || 30) + bonus, target = n.target || 15;
    var perk = bonus ? "Warrior power: +5 seconds" : itgirl ? "It Girl power: hearts count double" : "";
    var raf = null, t = null, alive = true;
    ready(el, api, { icon: "gift", meta: "Score " + target + " in " + time + " seconds. Bills cost you 2.", perk: perk, button: "Start" }, start);

    function start() {
      el.innerHTML =
        '<div class="catch">' +
          '<div class="catch__score"><b>0</b> / ' + target + "</div>" +
          '<canvas class="catch__canvas"></canvas>' +
          '<p class="catch__help">Drag, or use ← → keys</p>' +
        "</div>";
      var cv = el.querySelector("canvas"), cx = cv.getContext("2d");
      var scoreEl = el.querySelector(".catch__score b");
      var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function size() {
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      size();
      var px = W / 2, target_x = px, score = 0, items = [], last = 0, spawnAcc = 0, flash = 0, keys = {};
      function setX(clientX) { var r = cv.getBoundingClientRect(); target_x = Math.max(30, Math.min(W - 30, clientX - r.left)); }
      cv.addEventListener("pointerdown", function (e) { setX(e.clientX); });
      cv.addEventListener("pointermove", function (e) { setX(e.clientX); });
      function kd(e) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { keys[e.key] = true; e.preventDefault(); } }
      function ku(e) { keys[e.key] = false; }
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);

      var GOOD = ["heart", "gift", "cake"], BAD = ["RENT", "TAX", "BILLS"];
      function spawn() {
        var bad = Math.random() < 0.32;
        items.push({ x: 24 + Math.random() * (W - 48), y: -30, v: 120 + Math.random() * 90 + (Date.now() - t0) / 300, bad: bad, k: bad ? BAD[(Math.random() * 3) | 0] : GOOD[(Math.random() * 3) | 0], r: Math.random() * 0.6 - 0.3 });
      }
      function drawGood(it) {
        cx.save(); cx.translate(it.x, it.y); cx.rotate(it.r);
        if (it.k === "heart") {
          cx.fillStyle = "#ef6fa8";
          cx.beginPath(); cx.moveTo(0, 12); cx.bezierCurveTo(-18, 0, -12, -16, 0, -6); cx.bezierCurveTo(12, -16, 18, 0, 0, 12); cx.fill();
        } else if (it.k === "gift") {
          cx.fillStyle = "#fff"; cx.fillRect(-13, -10, 26, 22);
          cx.fillStyle = "#ef6fa8"; cx.fillRect(-3, -10, 6, 22); cx.fillRect(-13, -3, 26, 5);
          cx.beginPath(); cx.arc(-5, -13, 5, 0, 7); cx.arc(5, -13, 5, 0, 7); cx.fill();
        } else {
          cx.fillStyle = "#fff4e8"; cx.beginPath(); cx.moveTo(-14, 10); cx.lineTo(14, 10); cx.lineTo(0, -14); cx.fill();
          cx.fillStyle = "#f7b1cd"; cx.fillRect(-10, 0, 20, 4);
          cx.fillStyle = "#e8559a"; cx.beginPath(); cx.arc(0, -14, 4, 0, 7); cx.fill();
        }
        cx.restore();
      }
      function drawBad(it) {
        cx.save(); cx.translate(it.x, it.y); cx.rotate(it.r);
        cx.fillStyle = "#1e1a1f"; roundRect(-24, -12, 48, 24, 6); cx.fill();
        cx.fillStyle = "#fff"; cx.font = "800 11px Poppins, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
        cx.fillText(it.k, 0, 1);
        cx.restore();
      }
      function roundRect(x, y, w, h, r) {
        cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r);
        cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath();
      }
      function drawPlayer() {
        var y = H - 34;
        var g = cx.createRadialGradient(px - 10, y - 10, 2, px, y, 34);
        g.addColorStop(0, "#fff"); g.addColorStop(.35, "#f7b1cd"); g.addColorStop(1, "#d9488c");
        cx.fillStyle = g; cx.beginPath(); cx.ellipse(px, y, 40, 20, 0, 0, 7); cx.fill();
        cx.fillStyle = "rgba(255,255,255,.9)"; cx.font = "800 12px Poppins, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
        cx.fillText(window.SITE.name.toUpperCase(), px, y + 1);
      }
      var t0 = Date.now();
      t = api.timer(time, function () { end(false); });
      function end(won) {
        if (!alive) return;
        alive = false; cancelAnimationFrame(raf);
        if (won) { t.stop(); api.win(); } else api.lose("Time's up! You scored " + score + ". Adult life is tough. Again?");
      }
      function frame(ts) {
        if (!alive) return;
        var dt = Math.min(0.05, last ? (ts - last) / 1000 : 0); last = ts;
        if (keys.ArrowLeft) target_x -= 420 * dt;
        if (keys.ArrowRight) target_x += 420 * dt;
        target_x = Math.max(30, Math.min(W - 30, target_x));
        px += (target_x - px) * Math.min(1, dt * 14);
        spawnAcc += dt;
        var rate = Math.max(0.38, 0.75 - (Date.now() - t0) / 60000);
        if (spawnAcc > rate) { spawnAcc = 0; spawn(); }
        cx.clearRect(0, 0, W, H);
        if (flash > 0) { cx.fillStyle = "rgba(30,26,31," + flash * 0.15 + ")"; cx.fillRect(0, 0, W, H); flash -= dt * 3; }
        items = items.filter(function (it) {
          it.y += it.v * dt;
          if (it.y > H - 56 && it.y < H - 10 && Math.abs(it.x - px) < 44) {
            if (it.bad) { score = Math.max(0, score - 2); flash = 1; api.sfx("wrong"); }
            else { score += (itgirl && it.k === "heart") ? 2 : 1; api.sfx("coin"); }
            scoreEl.textContent = score;
            if (score >= target) { end(true); }
            return false;
          }
          if (it.y > H + 30) return false;
          if (it.bad) drawBad(it); else drawGood(it);
          return true;
        });
        drawPlayer();
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      el._cleanup = function () { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
    }
    return function () { alive = false; cancelAnimationFrame(raf); if (t) t.stop(); if (el._cleanup) el._cleanup(); };
  };

  /* ============================================================
     Passport control — the final guess
     ============================================================ */
  Games.final = function (el, api) {
    var S = window.SITE;
    el.innerHTML =
      '<div class="final card">' +
        '<div class="final__dog">' + DOG + "</div>" +
        '<p class="final__speech"><b>' + esc(api.dogName) + ':</b> "Passport, please. And tell me: where are we going?"</p>' +
        '<p class="final__clues">You have ' + api.clueCount + " of " + Object.keys(S.clues).length + " clues. Open your backpack to read them.</p>" +
        '<button class="linkish final__bag" type="button">Open my backpack</button>' +
        '<form class="field guess-form" data-context="final" autocomplete="off">' +
          '<input type="text" placeholder="My big present is…" aria-label="Your guess" spellcheck="false">' +
          '<button class="btn" type="submit">Answer</button>' +
        "</form>" +
        '<p class="msg guess-feedback" aria-live="polite"></p>' +
      "</div>";
    el.querySelector(".final__bag").addEventListener("click", function () { api.openBag(); });
    el.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var r = api.judge(el.querySelector("input").value);
      var fb = el.querySelector(".guess-feedback");
      if (r.ok) { fb.textContent = "Stamp!"; fb.classList.add("is-good"); api.sfx("win"); setTimeout(api.win, 600); return; }
      fb.classList.remove("is-good");
      fb.textContent = r.msg;
      var f = el.querySelector("form"); f.classList.remove("is-wrong"); void f.offsetWidth; f.classList.add("is-wrong");
      api.sfx("wrong");
    });
    setTimeout(function () { var i = el.querySelector("input"); if (i) i.focus(); }, 300);
  };

  window.Games = Games;
  window.GameArt = { icon: icon, DOG: DOG, avatarInner: avatarInner, CHAR_ICON: CHAR_ICON, esc: esc };
})();
