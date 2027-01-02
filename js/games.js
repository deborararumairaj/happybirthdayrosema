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
    red: '<path d="M24 6C18 15 12 21.5 12 29a12 12 0 0 0 24 0C36 21.5 30 15 24 6z" fill="#e0354f" stroke="#b0223a"/><path d="M18.5 28.5c0 3.2 1.8 5.6 4.5 6.6" stroke="#fff" opacity=".7"/>',
    blue: '<path d="M5 17c3.2-3 6.3-3 9.5 0s6.3 3 9.5 0 6.3-3 9.5 0 6.3 3 9.5 0"/><path d="M5 26c3.2-3 6.3-3 9.5 0s6.3 3 9.5 0 6.3-3 9.5 0 6.3 3 9.5 0"/><path d="M5 35c3.2-3 6.3-3 9.5 0s6.3 3 9.5 0 6.3-3 9.5 0 6.3 3 9.5 0"/>',
    sun: '<circle cx="24" cy="24" r="8.5"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M37.4 10.6l-3.5 3.5M14.1 33.9l-3.5 3.5"/>',
    keys: '<rect x="17" y="8" width="14" height="13" rx="3"/><rect x="3" y="26" width="13" height="13" rx="3"/><rect x="17.5" y="26" width="13" height="13" rx="3"/><rect x="32" y="26" width="13" height="13" rx="3"/><path d="M24 17.5v-6M21.5 14 24 11.5 26.5 14M12.5 32.5h-6M9 30l-2.5 2.5L9 35M35.5 32.5h6M39 30l2.5 2.5L39 35M24 29.5v6M21.5 33 24 35.5 26.5 33"/>',
    mouse: '<rect x="13" y="6" width="22" height="36" rx="11"/><path d="M24 6v11M13 17h22"/>',
    bag: '<path d="M11 16h26l2 26H9z"/><path d="M18 16v-3a6 6 0 0 1 12 0v3"/>',
    heart: '<path d="M24 40S7 30 7 18.5C7 13 11 9 16 9c3.6 0 6.5 2 8 5 1.5-3 4.4-5 8-5 5 0 9 4 9 9.5C41 30 24 40 24 40z"/>',
    bomb: '<circle cx="22" cy="28" r="13"/><path d="M30 18l5-5"/><path d="M36 8l2 2M40 12l2-1M38 5l1-2"/>',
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
    note: '<path d="M18 35V11l20-4v24"/><circle cx="13" cy="35" r="5"/><circle cx="33" cy="31" r="5"/>',
    sprout: '<path d="M24 42V22"/><path d="M24 24c-10 0-14-6-14-13 8 0 14 5 14 13zM24 21c0-8 6-13 14-13 0 7-4 13-14 13z"/><path d="M14 42h20"/>',
    target: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3" fill="currentColor"/>',
    trend: '<path d="M7 35l11-11 7 7 15-15"/><path d="M31 16h9v9"/>',
    cake: '<path d="M8 40h32V26H8z"/><path d="M8 30c4 3 8-3 12 0s8-3 12 0 6-2 8 0"/><path d="M14 26v-6M24 26v-8M34 26v-6"/><path d="M14 17q2-3 0-5M24 15q2-3 0-5M34 17q2-3 0-5"/>',
    boat: '<path d="M6 30h36l-6 10H12z"/><path d="M24 30V8l12 22"/><path d="M24 12 14 30"/><path d="M4 44q5-3 10 0t10 0 10 0 10 0"/>',
    sus: '<path d="M14 24c0-8 4-14 10-14s10 6 10 14v12c0 3-2 5-4 5h-2c-2 0-2-2-2-4v-2h-4v2c0 2 0 4-2 4h-2c-2 0-4-2-4-5z"/><circle cx="24" cy="18" r="6"/><path d="M10 24v10"/>',
    diner: '<path d="M8 30a16 16 0 0 1 32 0z"/><path d="M4 34h40"/><path d="M24 14v-4M20 10h8"/>',
    pick: '<path d="M8 16c9-9 23-9 32 0"/><path d="M24 12 38 42"/><path d="M21 14l6-3"/>',
    race: '<path d="M10 42V7"/><path d="M10 8h26l-5 7 5 7H10"/><path d="M16 8v14M22 8v14M28 8v14" stroke-dasharray="3 3"/>',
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

  var CHAR_ICON = { shades: "glasses", speaker: "star", crafty: "sword", original: "glasses", queen: "crown", warrior: "sword", itgirl: "glasses", princess: "crown", passenger: "car" };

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
        (api.best ? '<p class="ready__best">Your best: <b>' + api.best + " pts</b>. Beat it.</p>" : "") +
        '<button class="btn btn--lg" type="button">' + (opts.button || "Start") + "</button>" +
      "</div>";
    el.querySelector(".btn").addEventListener("click", function () { api.sfx("tap"); onStart(); });
  }

  var Games = {};

  /* ============================================================
     Memories, videos and letters: look, then collect
     ============================================================ */
  Games.memory = function (el, api) {
    var photos = (api.node.photos || []).map(function (p) { return typeof p === "string" ? { src: p } : p; }), i = 0;
    el.innerHTML =
      '<div class="viewer">' +
        (api.node.text ? '<p class="viewer__text">' + api.node.text + "</p>" : "") +
        '<div class="viewer__frame">' + photos.map(function (p, k) {
          return '<figure class="viewer__slide' + (k === 0 ? " is-on" : "") + '"><img' + (k > 1 ? ' loading="lazy"' : "") + ' decoding="async" src="' + p.src + '" alt="A memory" data-ph="Memory · ' + p.src + '"></figure>';
        }).join("") + "</div>" +
        '<p class="viewer__cap" aria-live="polite">' + esc(photos[0] && photos[0].caption || "") + "</p>" +
        (photos.length > 1 ? '<div class="viewer__nav"><button class="round" data-d="-1" aria-label="Previous">‹</button><span class="viewer__dots">' +
          photos.map(function (_, k) { return '<i class="' + (k === 0 ? "is-on" : "") + '"></i>'; }).join("") +
          '</span><button class="round" data-d="1" aria-label="Next">›</button></div>' : "") +
        '<button class="btn btn--lg viewer__go" type="button">Collect this memory</button>' +
      "</div>";
    function show(n) {
      i = (n + photos.length) % photos.length;
      el.querySelectorAll(".viewer__slide").forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
      el.querySelectorAll(".viewer__dots i").forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
      var cap = el.querySelector(".viewer__cap"); cap.classList.remove("is-on"); void cap.offsetWidth; cap.textContent = photos[i].caption || ""; cap.classList.add("is-on");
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
    var go = el.querySelector(".viewer__go"), fav = api.node.favourite, asked = false;
    if (fav) go.textContent = "I've seen them all";
    go.addEventListener("click", function () {
      if (!fav || asked) return api.win();
      asked = true; api.sfx("tap");
      var v = el.querySelector(".viewer");
      v.innerHTML =
        '<h3 class="fav__ask">' + esc(api.node.favAsk) + "</h3>" +
        '<div class="fav__grid">' + photos.map(function (p, k) { return '<button class="fav__pic" type="button" data-k="' + k + '"><img src="' + p.src + '" alt=""></button>'; }).join("") + "</div>" +
        '<p class="fav__msg" aria-live="polite"></p>';
      v.querySelectorAll(".fav__pic").forEach(function (b) {
        b.addEventListener("click", function () {
          if (v.classList.contains("is-picked")) return;
          v.classList.add("is-picked"); b.classList.add("is-chosen"); api.sfx("good");
          var msg = v.querySelector(".fav__msg");
          msg.textContent = api.node.favTrick;
          setTimeout(function () {
            var p = photos.filter(function (x) { return x.src === fav; })[0] || { src: fav };
            v.innerHTML =
              '<h3 class="fav__ask">' + esc(api.node.favReveal) + "</h3>" +
              '<figure class="fav__win"><span class="reveal__spark s1"></span><span class="reveal__spark s2"></span><span class="reveal__spark s3"></span><img src="' + p.src + '" alt="My favourite"></figure>' +
              '<button class="btn btn--lg viewer__go" type="button">Collect this memory</button>';
            api.sfx("win");
            v.querySelector(".viewer__go").addEventListener("click", function () { api.win(); });
          }, 2400);
        });
      });
    });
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
     Paint by numbers: a butterfly, painted like a real canvas
     ============================================================ */
  var PBN = { 1: "#f6e4e8", 2: "#93b67c", 3: "#4d7848", 4: "#3b1f33", 5: "#e68aaa", 6: "#c4577f", 7: "#f7c6d4" };
  var PBN_NAMES = { 1: "Blush", 2: "Leaf", 3: "Forest", 4: "Plum", 5: "Rose", 6: "Berry", 7: "Petal" };

  function butterflyRegions() {
    var regs = [], spots = [], cx = 200;
    function r1(v) { return Math.round(v * 10) / 10; }
    function pt(sign, by, a, r) { var rad = a * Math.PI / 180; return [r1(cx + sign * (6 + r * Math.cos(rad))), r1(by - r * Math.sin(rad))]; }
    function arc(sign, by, rf, a0, a1, f) {
      var out = [], steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 4));
      for (var i = 0; i <= steps; i++) { var a = a0 + (a1 - a0) * i / steps; out.push(pt(sign, by, a, rf(a) * f)); }
      return out;
    }
    function wing(sign, by, rf, bounds, spotR) {
      for (var k = 0; k < bounds.length - 1; k++) {
        var a0 = bounds[k], a1 = bounds[k + 1], am = (a0 + a1) / 2;
        [[0, .42, 6], [.42, .8, k % 2 ? 7 : 5], [.8, 1, 4]].forEach(function (band) {
          var outer = arc(sign, by, rf, a0, a1, band[1]);
          var inner = band[0] ? arc(sign, by, rf, a1, a0, band[0]) : [pt(sign, by, am, 0)];
          var lab = pt(sign, by, am, rf(am) * (band[0] ? (band[0] + band[1]) / 2 : .26));
          regs.push({ d: "M" + outer.concat(inner).map(function (p) { return p.join(" "); }).join("L") + "Z", n: band[2], x: lab[0], y: lab[1] });
        });
        var sp = pt(sign, by, am, rf(am) * .9);
        spots.push([sp[0], sp[1], spotR]);
      }
    }
    var fore = function (a) { return 100 + 80 * Math.sin(Math.PI * (a + 10) / 88); };
    var hind = function (a) { return 78 + 50 * Math.sin(Math.PI * (a + 82) / 74); };

    regs.push({ d: "M0 0H400V320H0Z", n: 1, x: 372, y: 30, x2: 28, y2: 30 });
    [[20, 320, 122, 234, 38], [62, 320, 18, 214, 28], [380, 320, 280, 236, 38], [340, 320, 388, 212, 28]].forEach(function (L) {
      var bx = L[0], by = L[1], tx = L[2], ty = L[3], w = L[4];
      var mx = (bx + tx) / 2, my = (by + ty) / 2, len = Math.hypot(tx - bx, ty - by), px = -(ty - by) / len * w, py = (tx - bx) / len * w;
      regs.push({ d: "M" + bx + " " + by + "Q" + r1(mx + px) + " " + r1(my + py) + " " + tx + " " + ty + "Z", n: 2, x: r1(mx + px * .4), y: r1(my + py * .4) });
      regs.push({ d: "M" + bx + " " + by + "Q" + r1(mx - px) + " " + r1(my - py) + " " + tx + " " + ty + "Z", n: 3, x: r1(mx - px * .4), y: r1(my - py * .4) });
    });
    [-1, 1].forEach(function (s) { wing(s, 164, hind, [-82, -63, -45, -27, -8], 4.5); });
    [-1, 1].forEach(function (s) { wing(s, 150, fore, [-10, 8, 26, 44, 62, 78], 5.5); });
    regs.push({ d: "M200 118C209 118 210 150 208 200C206 236 194 236 192 200C190 150 191 118 200 118Z", n: 4, x: 200, y: 170 });
    regs.push({ d: "M191 108a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z", n: 4, x: 200, y: 111 });
    return { regs: regs, spots: spots };
  }

  Games.paint = function (el, api) {
    var art = butterflyRegions(), regs = art.regs;
    var counts = {}, total = regs.length, done = 0, sel = null, painting = false, lastTap = 0, finished = false;
    regs.forEach(function (r) { counts[r.n] = (counts[r.n] || 0) + 1; });
    var left = Object.assign({}, counts);

    el.innerHTML =
      '<div class="paint">' +
        '<p class="paint__text">' + (api.node.text || "") + "</p>" +
        '<div class="canvas-frame">' +
          '<svg class="pbn" viewBox="0 0 400 320" aria-label="Paint by numbers picture">' +
            '<defs><filter id="paintFx" x="-2%" y="-2%" width="104%" height="104%">' +
              '<feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4" result="wob"/>' +
              '<feDisplacementMap in="SourceGraphic" in2="wob" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
              '<feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="2" seed="9" result="br"/>' +
              '<feColorMatrix in="br" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.18" result="ba"/>' +
              '<feComposite in="ba" in2="d" operator="in" result="bt"/>' +
              '<feBlend in="d" in2="bt" mode="multiply"/>' +
            '</filter>' +
            '<radialGradient id="sheen" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
            '<g class="pbn__paint" filter="url(#paintFx)">' +
              regs.map(function (r, i) { return '<path class="rg" data-i="' + i + '" data-n="' + r.n + '" d="' + r.d + '"/>'; }).join("") +
              '<g class="pbn__spots">' + art.spots.map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" fill="#fff8f2"/>'; }).join("") + "</g>" +
              '<path class="pbn__antennae" d="M197 101Q186 76 172 68M203 101Q214 76 228 68" fill="none" stroke="#3b1f33" stroke-width="2.2" stroke-linecap="round"/>' +
              '<circle cx="172" cy="68" r="3" fill="#3b1f33"/><circle cx="228" cy="68" r="3" fill="#3b1f33"/>' +
            "</g>" +
            '<g class="pbn__nums" aria-hidden="true">' +
              regs.map(function (r) {
                return '<text x="' + r.x + '" y="' + r.y + '">' + r.n + "</text>" + (r.x2 ? '<text x="' + r.x2 + '" y="' + r.y2 + '">' + r.n + "</text>" : "");
              }).join("") +
            "</g>" +
            '<rect class="pbn__sheen" width="400" height="320" fill="url(#sheen)"/>' +
          "</svg>" +
        "</div>" +
        '<div class="palette">' + Object.keys(PBN).map(function (k) {
          return '<button class="pot" type="button" data-c="' + k + '" style="--c:' + PBN[k] + '" aria-label="Colour ' + k + ", " + PBN_NAMES[k] + '"><span class="pot__paint"></span><b>' + k + "</b></button>";
        }).join("") + "</div>" +
        '<div class="bar"><span></span></div>' +
        '<p class="paint__status">Pick paint pot 1 to begin.</p>' +
      "</div>";

    var svg = el.querySelector(".pbn"), status = el.querySelector(".paint__status"), fill = el.querySelector(".bar span");
    var paths = el.querySelectorAll(".rg");

    el.querySelectorAll(".pot").forEach(function (b) {
      b.addEventListener("click", function () {
        sel = b.getAttribute("data-c");
        el.querySelectorAll(".pot").forEach(function (s) { s.classList.toggle("is-on", s === b); });
        svg.setAttribute("data-sel", sel);
        status.textContent = left[sel] ? PBN_NAMES[sel] + ": tap or drag over every " + sel + "." : PBN_NAMES[sel] + " is all done. Pick another pot.";
        api.sfx("tap");
      });
    });

    function paintRegion(p, isTap) {
      if (finished || !p || !p.classList || !p.classList.contains("rg") || p.classList.contains("is-done")) return;
      if (!sel) { if (isTap) status.textContent = "Dip into a paint pot first."; return; }
      var nn = p.getAttribute("data-n");
      if (nn !== sel) {
        if (isTap) { p.classList.remove("is-wrong"); void p.getBoundingClientRect(); p.classList.add("is-wrong"); api.sfx("wrong"); status.textContent = "That patch is number " + nn + "."; }
        return;
      }
      p.classList.add("is-done");
      p.style.fill = PBN[nn];
      done++; left[nn]--;
      var now = Date.now();
      if (now - lastTap > 70) { api.sfx("tap"); lastTap = now; }
      fill.style.width = (done / total * 100) + "%";
      if (!left[nn]) {
        el.querySelector('.pot[data-c="' + nn + '"]').classList.add("is-complete");
        if (done < total) status.textContent = PBN_NAMES[nn] + " is finished! Pick another pot.";
      }
      if (done === total) {
        finished = true;
        svg.classList.add("is-finished");
        status.textContent = "Look at that. A real painting.";
        api.sfx("good");
        setTimeout(function () { api.win(); }, 1900);
      }
    }
    svg.addEventListener("pointerdown", function (e) { painting = true; paintRegion(e.target, true); });
    svg.addEventListener("pointermove", function (e) {
      if (!painting) return;
      paintRegion(document.elementFromPoint(e.clientX, e.clientY), false);
    });
    function stop() { painting = false; }
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    el._paintAll = function () { paths.forEach(function (p) { sel = p.getAttribute("data-n"); paintRegion(p, false); }); };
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
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var peek = api.character.id === "queen";
    var perk = bonus ? "Secret power: +5 seconds" : peek ? "Secret power: a royal sneak peek at every card" : "";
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
    var immune = api.character.id === "shades";
    ready(el, api, {
      icon: "ladder", meta: "First to 25 wins. " + api.dogName + " has little legs, so rolls 1 to 4.",
      perk: immune ? "Secret power: snakes can't bite you" : "", button: "Let's play"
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
            if (note) status.textContent = note.replace("Up to", api.dogName + " goes up to").replace("Down to", api.dogName + " slides down to");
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
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 60) + bonus;
    var t = null;
    ready(el, api, { icon: "letters", meta: words.length + " words · " + time + " seconds", perk: bonus ? "Secret power: +5 seconds" : "", button: "Start the clock" }, function () {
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
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var itgirl = api.character.id === "speaker";
    var time = (n.time || 30) + bonus, target = n.target || 15;
    var perk = bonus ? "Secret power: +5 seconds" : itgirl ? "Secret power: hearts count double" : "";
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
     Name that song / Name that trend
     ============================================================ */
  function normText(s) { return String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, ""); }

  Games.guess = function (el, api) {
    var n = api.node, items = shuffle(n.items), need = Math.min(n.need || 4, items.length);
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var freeOpts = api.character.id === "original";
    var time = (n.time || 90) + bonus, t = null, alive = true;
    var word = n.kind === "meme" ? "meme" : n.kind === "trend" ? "trend" : "song";
    var perk = bonus ? "Secret power: +5 seconds" : "";
    ready(el, api, { icon: n.kind === "trend" ? "trend" : "note", meta: "Get " + need + " of " + items.length + " · " + time + " seconds", perk: perk, button: "Start the clock" }, function () {
      t = api.timer(time, function () { alive = false; api.lose("Time's up! You got " + got + " of " + need + ". Again?"); });
      round(0);
    });
    var got = 0, results = [];

    function round(i) {
      if (!alive) return;
      if (got >= need) { alive = false; t.stop(); setTimeout(api.win, 300); return; }
      if (i >= items.length || items.length - i < need - got) { alive = false; api.lose("You got " + got + ". You needed " + need + ". One more go?"); return; }
      var it = items[i], tries = 0, showing = false;
      el.innerHTML =
        '<div class="guess">' +
          '<div class="guess__dots">' + items.map(function (_, k) { return '<i class="' + (results[k] === true ? "is-right" : results[k] === false ? "is-miss" : k === i ? "is-now" : "") + '"></i>'; }).join("") + "</div>" +
          '<p class="guess__count">' + (word === "song" ? "Song " : word === "meme" ? "Meme " : "Trend ") + (i + 1) + " · " + got + " of " + need + " so far</p>" +
          (it.image ? '<img class="guess__img" src="' + it.image + '" alt="A meme">' : '<div class="guess__emoji" aria-label="Emoji clue">' + it.emoji + "</div>") +
          (it.hint ? '<p class="guess__hint">' + it.hint + "</p>" : "") +
          '<form class="field guess__form" autocomplete="off"><input type="text" placeholder="Name the ' + word + '…" aria-label="Your answer" spellcheck="false"><button class="btn" type="submit">Answer</button></form>' +
          '<div class="guess__opts"' + (showing ? "" : " hidden") + ">" + shuffle(it.options).map(function (o) { return '<button class="opt opt--sm" type="button">' + esc(o) + "</button>"; }).join("") + "</div>" +
          '<p class="msg guess__msg" aria-live="polite"></p>' +
          '<div class="guess__links"><button class="linkish guess__show" type="button"' + (showing ? " hidden" : "") + '>Show me options</button><button class="linkish guess__skip" type="button">Skip</button></div>' +
        "</div>";
      var input = el.querySelector("input"), msg = el.querySelector(".guess__msg"), form = el.querySelector("form"), opts = el.querySelector(".guess__opts");
      setTimeout(function () { if (input && window.innerWidth > 700) input.focus(); }, 100);
      function right() {
        results[i] = true; got++;
        api.sfx("good");
        el.querySelector(".guess").classList.add("is-right");
        msg.className = "msg guess__msg is-good";
        msg.textContent = "Yes! " + it.answer + ".";
        el.querySelectorAll("button, input").forEach(function (b) { b.disabled = true; });
        setTimeout(function () { round(i + 1); }, 1000);
      }
      function wrong(text) {
        tries++;
        api.sfx("wrong");
        form.classList.remove("is-wrong"); void form.offsetWidth; form.classList.add("is-wrong");
        msg.className = "msg guess__msg";
        msg.textContent = text;
        if (tries >= (freeOpts ? 1 : 2) && opts.hidden) { opts.hidden = false; el.querySelector(".guess__show").hidden = true; msg.textContent = text + " Here are some options."; }
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var g = normText(input.value);
        if (!g) { msg.textContent = "Type your answer, or tap Skip."; return; }
        var ok = normText(it.answer) === g || it.accept.some(function (a) { var x = normText(a); return x && (g.indexOf(x) !== -1 || (g.length > 3 && x.indexOf(g) !== -1 && g.length >= x.length - 2)); });
        if (ok) right(); else wrong(["Not that one.", "Nope! Think again.", "Close? No."][tries % 3]);
      });
      opts.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () {
          if (normText(b.textContent) === normText(it.answer)) { b.classList.add("is-right"); right(); }
          else { b.classList.add("is-wrong"); b.disabled = true; wrong("Not that one."); }
        });
      });
      el.querySelector(".guess__show").addEventListener("click", function (e) { api.sfx("tap"); opts.hidden = false; e.target.hidden = true; });
      el.querySelector(".guess__skip").addEventListener("click", function () {
        api.sfx("tap"); results[i] = false;
        msg.textContent = "It was " + it.answer + ".";
        el.querySelectorAll("button, input").forEach(function (b) { b.disabled = true; });
        setTimeout(function () { round(i + 1); }, 1100);
      });
    }
    return function () { alive = false; if (t) t.stop(); };
  };

  /* ============================================================
     Garden Town: plant, grow, harvest, deliver
     ============================================================ */
  var CROPS = {
    wheat:      { e: "🌾", name: "Wheat",        time: 3 },
    corn:       { e: "🌽", name: "Corn",         time: 4 },
    strawberry: { e: "🍓", name: "Strawberries", time: 5 },
    tulip:      { e: "🌷", name: "Tulips",       time: 6 }
  };
  Games.farm = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 100) + bonus, t = null, alive = true, tick = null;
    var orders = n.orders || [
      { who: "Debi Debi's café", need: { wheat: 3, strawberry: 2 } },
      { who: api.dogName + "'s snack stand", need: { corn: 3, tulip: 2 } },
      { who: "The garden market", need: { wheat: 2, strawberry: 2, tulip: 2 } }
    ];
    ready(el, api, { icon: "sprout", meta: "Fill " + orders.length + " orders · " + time + " seconds", perk: bonus ? "Secret power: +5 seconds" : "", button: "Open the farm" }, start);

    function start() {
      var barn = { wheat: 0, corn: 0, strawberry: 0, tulip: 0 }, seed = "wheat", filled = 0;
      var plots = [0, 1, 2, 3, 4, 5].map(function () { return { crop: null, t0: 0 }; });
      el.innerHTML =
        '<div class="farm">' +
          '<div class="farm__orders">' + orders.map(function (o, k) {
            return '<div class="order" data-k="' + k + '"><p class="order__who">' + esc(o.who) + '</p><p class="order__need">' +
              Object.keys(o.need).map(function (c) { return '<span data-c="' + c + '">' + CROPS[c].e + " <b>" + o.need[c] + "</b></span>"; }).join("") +
              '</p><button class="btn btn--sm order__go" type="button" disabled>Deliver</button></div>';
          }).join("") + "</div>" +
          '<div class="field-grid">' + plots.map(function (_, k) { return '<button class="plot" type="button" data-k="' + k + '" aria-label="Plot ' + (k + 1) + '"><span class="plot__crop"></span><span class="plot__bar"><i></i></span></button>'; }).join("") + "</div>" +
          '<div class="farm__seeds">' + Object.keys(CROPS).map(function (c) {
            return '<button class="seed' + (c === seed ? " is-on" : "") + '" type="button" data-c="' + c + '"><span>' + CROPS[c].e + "</span><small>" + CROPS[c].time + "s</small><b class=\"seed__have\" data-have=\"" + c + '">0</b></button>';
          }).join("") + "</div>" +
          '<p class="farm__help">Pick a seed, tap a plot to plant. Tap it again when it\'s ready. The number on each seed is what\'s in your barn.</p>' +
        "</div>";
      var plotEls = el.querySelectorAll(".plot");

      function drawBarn() {
        Object.keys(barn).forEach(function (c) { el.querySelector('[data-have="' + c + '"]').textContent = barn[c]; });
        orders.forEach(function (o, k) {
          var card = el.querySelector('.order[data-k="' + k + '"]');
          if (o.done) return;
          var ok = Object.keys(o.need).every(function (c) { return barn[c] >= o.need[c]; });
          card.querySelector(".order__go").disabled = !ok;
          card.classList.toggle("is-ready", ok);
          Object.keys(o.need).forEach(function (c) { card.querySelector('[data-c="' + c + '"]').classList.toggle("is-met", barn[c] >= o.need[c]); });
        });
      }
      el.querySelectorAll(".seed").forEach(function (b) {
        b.addEventListener("click", function () {
          seed = b.getAttribute("data-c"); api.sfx("tap");
          el.querySelectorAll(".seed").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        });
      });
      plotEls.forEach(function (b, k) {
        b.addEventListener("click", function () {
          var p = plots[k];
          if (!p.crop) {
            p.crop = seed; p.t0 = Date.now(); p.ready = false;
            b.className = "plot is-growing";
            b.querySelector(".plot__crop").textContent = "🌱";
            api.sfx("tap");
          } else if (p.ready) {
            barn[p.crop]++;
            var pop = document.createElement("span"); pop.className = "plot__pop"; pop.textContent = "+1 " + CROPS[p.crop].e; b.appendChild(pop);
            setTimeout(function () { pop.remove(); }, 800);
            p.crop = null; p.ready = false;
            b.className = "plot";
            b.querySelector(".plot__crop").textContent = "";
            b.querySelector(".plot__bar i").style.width = "0";
            api.sfx("coin");
            drawBarn();
          } else {
            b.classList.remove("is-shake"); void b.offsetWidth; b.classList.add("is-shake");
          }
        });
      });
      el.querySelectorAll(".order__go").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = Number(b.closest(".order").getAttribute("data-k")), o = orders[k];
          Object.keys(o.need).forEach(function (c) { barn[c] -= o.need[c]; });
          o.done = true; filled++;
          var card = b.closest(".order"); card.classList.add("is-done"); card.classList.remove("is-ready");
          b.textContent = "Delivered ✓"; b.disabled = true;
          api.sfx("win");
          drawBarn();
          if (filled === orders.length) { alive = false; clearInterval(tick); t.stop(); setTimeout(api.win, 700); }
        });
      });
      tick = setInterval(function () {
        plots.forEach(function (p, k) {
          if (!p.crop || p.ready) return;
          var f = Math.min(1, (Date.now() - p.t0) / (CROPS[p.crop].time * 1000));
          plotEls[k].querySelector(".plot__bar i").style.width = (f * 100) + "%";
          if (f > .5) plotEls[k].querySelector(".plot__crop").textContent = "🌿";
          if (f >= 1) {
            p.ready = true;
            plotEls[k].className = "plot is-ready";
            plotEls[k].querySelector(".plot__crop").textContent = CROPS[p.crop].e;
          }
        });
      }, 120);
      t = api.timer(time, function () { alive = false; clearInterval(tick); api.lose("The market closed! " + filled + " of " + orders.length + " orders filled. Again?"); });
    }
    return function () { alive = false; clearInterval(tick); if (t) t.stop(); };
  };

  /* ============================================================
     Target range: you're running, aim steady, hit the boards
     ============================================================ */
  Games.shooter = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 35) + bonus, shotsMax = n.shots || 7, need = n.hits || 4;
    var raf = null, t = null, alive = true, cleanupFns = [];
    var callsign = (api.character.name || "Rose").replace(/^The /, "").toUpperCase();
    ready(el, api, {
      icon: "target", meta: "Drop " + need + " targets · " + shotsMax + " rounds · " + time + " seconds",
      perk: bonus ? "Secret power: +5 seconds" : "", button: "Lock and load"
    }, start);

    function start() {
      el.innerHTML =
        '<div class="shooter shooter--ops">' +
          '<div class="shooter__hud">' +
            '<span class="ops-chip"><small>Operation</small>Birthday</span>' +
            '<span class="ops-chip ops-chip--hits"><small>Targets</small><b>0</b>/' + need + '</span>' +
            '<span class="ops-chip ops-chip--ammo"><small>Ammo</small><b>' + shotsMax + '</b>/' + shotsMax + '<span class="shooter__ammo"></span></span>' +
          '</div>' +
          '<div class="ops-feed" aria-live="polite"></div>' +
          '<canvas class="shooter__canvas"></canvas>' +
          '<p class="shooter__help">Callsign <b>' + esc(callsign) + '</b>. You\'re on the move: aim, then click or tap to fire. Headshots count double points. Every round counts.</p>' +
        "</div>";
      var cv = el.querySelector("canvas"), cx = cv.getContext("2d"), ammoEl = el.querySelector(".shooter__ammo"), ammoNum = el.querySelector(".ops-chip--ammo b"), hitsEl = el.querySelector(".ops-chip--hits b"), feed = el.querySelector(".ops-feed");
      var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size();
      window.addEventListener("resize", size); cleanupFns.push(function () { window.removeEventListener("resize", size); });

      var shots = shotsMax, hits = 0, targets = [], fx = [], casings = [], spawnT = .5, scroll = 0, kick = 0, shake = 0, elapsed = 0, flash = 0, hitmark = 0, tracer = null;
      var aim = { x: W * .55, y: H * .45 };
      function drawAmmo() {
        ammoNum.textContent = shots; ammoEl.innerHTML = "";
        for (var i = 0; i < shotsMax; i++) ammoEl.innerHTML += '<i class="' + (i < shots ? "" : "is-used") + '"></i>';
        ammoEl.parentNode.classList.toggle("is-low", shots <= 2);
      }
      drawAmmo();
      function say(txt, good) {
        var p = document.createElement("p"); p.className = "ops-feed__line" + (good ? " is-good" : ""); p.textContent = txt;
        feed.appendChild(p); setTimeout(function () { p.remove(); }, 2200);
        while (feed.children.length > 3) feed.firstChild.remove();
      }

      // running: the whole view bobs and the sight drifts
      function sway() { return { x: Math.sin(elapsed * 2.1) * 14 + Math.sin(elapsed * 5.3) * 4, y: Math.cos(elapsed * 1.6) * 10 + Math.abs(Math.sin(elapsed * 6)) * 5 - kick }; }
      function sight() { var s = sway(); return { x: aim.x + s.x, y: aim.y + s.y }; }
      function setAim(e) { var r = cv.getBoundingClientRect(); aim.x = e.clientX - r.left; aim.y = e.clientY - r.top - (e.pointerType === "touch" ? 70 : 0); }
      cv.addEventListener("pointermove", setAim);
      cv.addEventListener("pointerdown", function (e) { setAim(e); if (e.pointerType === "mouse") fire(); });
      cv.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") fire(); });

      function muzzle() { var b = gunBase(); return { x: b.x - 150 * b.s, y: b.y - 62 * b.s }; }
      function gunBase() { var s = Math.min(1.1, W / 800); return { x: W * .8 + (aim.x - W / 2) * .08, y: H + 10 + Math.abs(Math.sin(elapsed * 6)) * 6 + kick * .8, s: s }; }

      function fire() {
        if (!alive || shots <= 0) return;
        shots--; drawAmmo();
        var s = sight(), hit = null;
        targets.forEach(function (tg) {
          if (tg.hit || tg.rise < .85) return;
          var hx = tg.x, hy = tg.y - tg.r * 1.55, head = Math.hypot(s.x - hx, s.y - hy) < tg.r * .5;
          var body = Math.abs(s.x - tg.x) < tg.r * .78 && s.y > tg.y - tg.r * 1.05 && s.y < tg.y + tg.r * 1.3;
          if (head || body) { var d = Math.hypot(s.x - tg.x, s.y - tg.y); if (!hit || d < hit.d) hit = { tg: tg, d: d, head: head }; }
        });
        kick = 20; shake = 7; flash = 1;
        var m = muzzle(); tracer = { x1: m.x, y1: m.y, x2: s.x, y2: s.y, life: 1 };
        casings.push({ x: m.x + 60, y: m.y + 30, vx: 120 + Math.random() * 80, vy: -220 - Math.random() * 80, r: 0 });
        api.sfx("shot");
        if (hit) {
          hit.tg.hit = true; hits++; hitsEl.textContent = hits; hitmark = 1;
          for (var i = 0; i < 12; i++) fx.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 360, vy: (Math.random() - .8) * 300, life: .6 + Math.random() * .3, spark: true });
          fx.push({ x: hit.tg.x, y: hit.tg.y - hit.tg.r * 2.2, text: hit.head ? "HEADSHOT" : "TARGET DOWN", life: 1 });
          say((hit.head ? "Headshot" : "Target down") + "  ·  " + hits + "/" + need, true);
          setTimeout(function () { api.sfx(hit.head ? "win" : "coin"); }, 60);
          if (hits >= need) { say("Area clear. Nice shooting, " + callsign + ".", true); end(true); return; }
        } else {
          fx.push({ x: s.x, y: s.y, life: .8, dust: true });
          if (shots === 2) say("Two rounds left. Make them count.");
        }
        if (shots <= 0 && hits < need) setTimeout(function () { if (alive) end(false, "Out of ammo! " + hits + " of " + need + " down. Reload and go again?"); }, 600);
      }
      function spawn() {
        var groundY = H * .8, depth = .6 + Math.random() * .5;
        var r = Math.max(18, Math.min(W, H) * .07 * depth);
        targets.push({
          x: W * (.18 + Math.random() * .7), y: groundY - H * (.02 + (1.1 - depth) * .22), r: r, depth: depth,
          rise: 0, up: true, life: Math.max(1.2, 2.3 - elapsed / 25), fall: 0,
          vx: Math.random() < .4 ? (Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 60) : 0
        });
        targets.sort(function (a, b) { return a.depth - b.depth; });
      }
      function end(won, msg) {
        if (!alive) return;
        alive = false; cancelAnimationFrame(raf);
        if (won) { t.stop(); setTimeout(api.win, 900); } else api.lose(msg || "Time's up!");
      }
      t = api.timer(time, function () { end(false, "Time's up! " + hits + " of " + need + " down. Go again?"); });
      say("Moving in. Targets ahead.");

      function building(x, w, h, col, groundY) {
        cx.fillStyle = col; cx.fillRect(x, groundY - h, w, h);
        cx.fillStyle = "rgba(255,200,120,.18)";
        for (var wy = groundY - h + 12; wy < groundY - 14; wy += 22) for (var wx = x + 8; wx < x + w - 12; wx += 20) if ((wx * 7 + wy * 3) % 5 > 1) cx.fillRect(wx, wy, 9, 10);
      }
      var last = 0;
      function frame(ts) {
        if (!alive) return;
        var dt = Math.min(.05, last ? (ts - last) / 1000 : 0); last = ts; elapsed += dt;
        scroll += dt * 140; kick *= .82; shake *= .84; flash *= .6; hitmark *= .9;
        spawnT -= dt;
        if (spawnT <= 0 && targets.filter(function (x) { return !x.hit; }).length < 3) { spawn(); spawnT = .8 + Math.random() * .8; }
        var groundY = H * .8;
        cx.save();
        if (shake > .3) cx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
        // dusk sky
        var sky = cx.createLinearGradient(0, 0, 0, groundY);
        sky.addColorStop(0, "#1d2b3a"); sky.addColorStop(.55, "#8a5a4a"); sky.addColorStop(1, "#e8a35f");
        cx.fillStyle = sky; cx.fillRect(0, 0, W, H);
        cx.fillStyle = "rgba(255,214,150,.9)"; cx.beginPath(); cx.arc(W * .72, groundY - H * .12, 34, 0, 7); cx.fill();
        // far ridges
        function ridge(speed, baseY, amp, col, per) {
          cx.fillStyle = col; cx.beginPath(); cx.moveTo(0, groundY);
          for (var x = 0; x <= W + 20; x += 16) { var u = (x + scroll * speed) / per; cx.lineTo(x, baseY - Math.abs(Math.sin(u)) * amp - Math.abs(Math.sin(u * 2.7)) * amp * .35); }
          cx.lineTo(W, groundY); cx.fill();
        }
        ridge(.1, groundY - H * .12, H * .14, "#4a3a44", 160);
        // compound: buildings and containers scrolling past
        var off = (scroll * .45) % 420;
        for (var bx = -off - 60; bx < W + 100; bx += 420) {
          building(bx, 120, H * .22, "#3b3037", groundY);
          building(bx + 150, 80, H * .14, "#433640", groundY);
          cx.fillStyle = "#5b4a3a"; cx.fillRect(bx + 250, groundY - 46, 110, 46);
          cx.strokeStyle = "rgba(0,0,0,.25)"; cx.lineWidth = 2;
          for (var cl = bx + 258; cl < bx + 355; cl += 12) { cx.beginPath(); cx.moveTo(cl, groundY - 44); cx.lineTo(cl, groundY - 2); cx.stroke(); }
        }
        // ground
        var gr = cx.createLinearGradient(0, groundY, 0, H);
        gr.addColorStop(0, "#b98a5c"); gr.addColorStop(1, "#7a5638");
        cx.fillStyle = gr; cx.fillRect(0, groundY, W, H - groundY);
        cx.strokeStyle = "rgba(60,35,20,.35)"; cx.lineWidth = 3;
        for (var tx = -((scroll * 1.4) % 60); tx < W; tx += 60) { cx.beginPath(); cx.moveTo(tx, groundY + 30); cx.lineTo(tx + 26, groundY + 30); cx.stroke(); }

        // targets: steel silhouettes that pop up from behind sandbags
        targets = targets.filter(function (tg) {
          tg.x += tg.vx * dt;
          if (tg.x < W * .08 || tg.x > W * .95) tg.vx *= -1;
          if (tg.hit) tg.fall = Math.min(1, tg.fall + dt * 3.5);
          else if (tg.up) { tg.rise = Math.min(1, tg.rise + dt * 5); tg.life -= dt; if (tg.life <= 0) tg.up = false; }
          else tg.rise -= dt * 4;
          if (tg.rise <= 0 && !tg.up) return false;
          if (tg.fall >= 1 && (tg.dead = (tg.dead || 0) + dt) > .6) return false;
          var r = tg.r, baseY = tg.y + r * 1.4;
          cx.save();
          cx.beginPath(); cx.rect(tg.x - r * 3, 0, r * 6, baseY); cx.clip();
          cx.translate(tg.x, baseY);
          cx.scale(1, (tg.hit ? Math.cos(tg.fall * 1.45) : 1));
          cx.translate(0, (1 - Math.min(1, tg.rise)) * r * 3.2);
          // silhouette
          cx.fillStyle = tg.hit ? "#6b6f64" : "#3d4436";
          cx.beginPath();
          cx.moveTo(-r * .8, 0); cx.lineTo(-r * .8, -r * 1.9); cx.quadraticCurveTo(-r * .8, -r * 2.35, -r * .35, -r * 2.45);
          cx.lineTo(r * .35, -r * 2.45); cx.quadraticCurveTo(r * .8, -r * 2.35, r * .8, -r * 1.9); cx.lineTo(r * .8, 0); cx.closePath(); cx.fill();
          cx.beginPath(); cx.arc(0, -r * 2.95, r * .5, 0, 7); cx.fill();
          cx.strokeStyle = "rgba(255,255,255,.55)"; cx.lineWidth = 2;
          cx.beginPath(); cx.arc(0, -r * 1.4, r * .42, 0, 7); cx.stroke();
          cx.beginPath(); cx.arc(0, -r * 1.4, r * .16, 0, 7); cx.stroke();
          cx.beginPath(); cx.arc(0, -r * 2.95, r * .2, 0, 7); cx.stroke();
          cx.restore();
          // sandbags in front
          cx.fillStyle = "#9c7d55";
          for (var sb = -2; sb <= 2; sb++) { cx.beginPath(); cx.ellipse(tg.x + sb * r * .62, baseY - r * .12, r * .4, r * .24, 0, 0, 7); cx.fill(); }
          cx.fillStyle = "#8a6c47";
          for (var sb2 = -1.5; sb2 <= 1.5; sb2++) { cx.beginPath(); cx.ellipse(tg.x + sb2 * r * .62, baseY - r * .48, r * .38, r * .22, 0, 0, 7); cx.fill(); }
          return true;
        });

        // tracer + effects
        if (tracer && tracer.life > 0) {
          cx.strokeStyle = "rgba(255,230,150," + tracer.life + ")"; cx.lineWidth = 2;
          cx.beginPath(); cx.moveTo(tracer.x1, tracer.y1); cx.lineTo(tracer.x2, tracer.y2); cx.stroke();
          tracer.life -= dt * 8;
        }
        fx = fx.filter(function (p) {
          p.life -= dt * 1.3; if (p.life <= 0) return false;
          cx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
          if (p.spark) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 700 * dt; cx.fillStyle = "#ffd27a"; cx.fillRect(p.x, p.y, 3, 3); }
          else if (p.dust) { cx.fillStyle = "rgba(200,170,130,.7)"; cx.beginPath(); cx.arc(p.x, p.y, 14 * (1.3 - p.life), 0, 7); cx.fill(); }
          else { cx.fillStyle = "#fff"; cx.font = "800 16px Poppins, sans-serif"; cx.textAlign = "center"; cx.fillText(p.text, p.x, p.y - (1 - p.life) * 26); }
          cx.globalAlpha = 1; return true;
        });

        // the rifle, first person
        var g = gunBase(), ang = Math.atan2(aim.y - g.y, aim.x - g.x) + Math.PI;
        cx.save(); cx.translate(g.x, g.y); cx.rotate(Math.max(-.35, Math.min(.5, ang - .35)) * .35); cx.scale(g.s, g.s);
        cx.fillStyle = "#1c1d1f";
        cx.beginPath(); cx.moveTo(-150, -70); cx.lineTo(-40, -78); cx.lineTo(60, -70); cx.lineTo(120, -40); cx.lineTo(140, 40); cx.lineTo(60, 40); cx.lineTo(20, -30); cx.lineTo(-150, -56); cx.closePath(); cx.fill();
        cx.fillStyle = "#2b2d30"; cx.fillRect(-60, -98, 70, 18); cx.fillRect(-40, -104, 30, 8);
        cx.fillStyle = "#e8609d"; cx.fillRect(-58, -95, 6, 12);
        cx.fillStyle = "#24262a"; cx.beginPath(); cx.moveTo(-20, -56); cx.lineTo(10, -56); cx.lineTo(0, 10); cx.lineTo(-30, 10); cx.closePath(); cx.fill();
        cx.fillStyle = "#151617"; cx.fillRect(-175, -68, 30, 8);
        cx.fillStyle = "#c98e6a"; cx.beginPath(); cx.ellipse(-90, -52, 34, 18, -.2, 0, 7); cx.fill();
        cx.restore();
        if (flash > .05) {
          var m = muzzle(); cx.fillStyle = "rgba(255,210,120," + flash + ")";
          cx.beginPath(); for (var k = 0; k < 10; k++) { var a = k / 10 * Math.PI * 2, rr = (k % 2 ? 14 : 36) * flash; cx.lineTo(m.x + Math.cos(a) * rr, m.y + Math.sin(a) * rr); } cx.fill();
          cx.fillStyle = "rgba(255,180,90," + flash * .25 + ")"; cx.fillRect(0, 0, W, H);
        }
        casings = casings.filter(function (c) {
          c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 900 * dt; c.r += dt * 14;
          if (c.y > H + 20) return false;
          cx.save(); cx.translate(c.x, c.y); cx.rotate(c.r); cx.fillStyle = "#d9a441"; cx.fillRect(-5, -2, 10, 4); cx.restore(); return true;
        });

        // vignette
        var vg = cx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75);
        vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.45)");
        cx.fillStyle = vg; cx.fillRect(0, 0, W, H);

        // red-dot reticle + hit marker
        var s = sight();
        cx.strokeStyle = "rgba(255,255,255,.85)"; cx.lineWidth = 2;
        cx.beginPath(); cx.moveTo(s.x - 22, s.y); cx.lineTo(s.x - 9, s.y); cx.moveTo(s.x + 9, s.y); cx.lineTo(s.x + 22, s.y); cx.moveTo(s.x, s.y + 9); cx.lineTo(s.x, s.y + 22); cx.stroke();
        cx.fillStyle = "#ff3b5c"; cx.shadowColor = "#ff3b5c"; cx.shadowBlur = 8; cx.beginPath(); cx.arc(s.x, s.y, 3, 0, 7); cx.fill(); cx.shadowBlur = 0;
        if (hitmark > .05) {
          cx.strokeStyle = "rgba(255,255,255," + hitmark + ")"; cx.lineWidth = 3;
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { cx.beginPath(); cx.moveTo(s.x + q[0] * 8, s.y + q[1] * 8); cx.lineTo(s.x + q[0] * 18, s.y + q[1] * 18); cx.stroke(); });
        }
        cx.restore();
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      el._test = {
        fire: fire,
        aimAt: function (x, y) { var s = sway(); aim.x = x - s.x; aim.y = y - s.y; },
        targets: function () { return targets.map(function (tg) { return { x: tg.x, y: tg.y - tg.r * 1.4, top: tg.y - tg.r * 1.4, hit: tg.hit, state: tg.rise >= .85 && tg.up ? "up" : "down" }; }); }
      };
    }
    return function () { alive = false; cancelAnimationFrame(raf); if (t) t.stop(); cleanupFns.forEach(function (f) { f(); }); };
  };


  /* ============================================================
     Rally: a top-down race. Arrow keys / WASD, or the 4 buttons.
     ============================================================ */
  Games.race = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 70) + bonus, LEN = n.length || 7000;
    var raf = null, t = null, alive = true, cleanupFns = [];
    ready(el, api, {
      icon: "race", meta: "Finish first · " + time + " seconds · arrow keys, WASD or the buttons",
      perk: bonus ? "Secret power: +5 seconds" : "", button: "Start your engine"
    }, start);

    function start() {
      el.innerHTML =
        '<div class="race">' +
          '<div class="race__hud"><span class="race__pos">P<b>4</b>/4</span><span class="race__bar"><i></i></span><span class="race__spd"><b>0</b> km/h</span></div>' +
          '<canvas class="race__canvas" tabindex="0"></canvas>' +
          '<div class="race__count" aria-live="polite"></div>' +
          '<div class="race__pad">' +
            '<button type="button" data-k="left" aria-label="Steer left">◀</button>' +
            '<div class="race__pad-mid"><button type="button" data-k="up" aria-label="Accelerate">▲</button><button type="button" data-k="down" aria-label="Brake">▼</button></div>' +
            '<button type="button" data-k="right" aria-label="Steer right">▶</button>' +
          "</div>" +
          '<p class="race__help">▲ go · ▼ brake · ◀ ▶ steer. Stay on the road, dodge the cones, hit the pink arrows for a boost.</p>' +
        "</div>";
      var cv = el.querySelector("canvas"), cx = cv.getContext("2d");
      var posEl = el.querySelector(".race__pos b"), barEl = el.querySelector(".race__bar i"), spdEl = el.querySelector(".race__spd b"), countEl = el.querySelector(".race__count");
      var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      size(); window.addEventListener("resize", size); cleanupFns.push(function () { window.removeEventListener("resize", size); });

      var keys = {};
      var KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
      function kd(e) { var k = KEYMAP[e.code]; if (k) { keys[k] = true; e.preventDefault(); } }
      function ku(e) { var k = KEYMAP[e.code]; if (k) { keys[k] = false; e.preventDefault(); } }
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
      cleanupFns.push(function () { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); });
      Array.prototype.forEach.call(el.querySelectorAll(".race__pad button"), function (b) {
        var k = b.getAttribute("data-k");
        function on(e) { e.preventDefault(); keys[k] = true; b.classList.add("is-on"); }
        function off() { keys[k] = false; b.classList.remove("is-on"); }
        b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
      });
      cv.focus();

      function center(d) { return Math.sin(d / 520) * .9 + Math.sin(d / 210 + 1) * .35; }
      var MAX = 330, me = { d: 0, x: 0, v: 0, name: "You", col: "#e8609d", me: true, spin: 0, boost: 0 };
      var rivals = [
        { d: 0, x: -.55, v: 0, name: "Debi Debi", col: "#7fd6c2", top: 300, lane: -.45 },
        { d: 0, x: .55, v: 0, name: api.dogName || "Mochi", col: "#f6c667", top: 292, lane: .45 },
        { d: -40, x: 0, v: 0, name: "The boys", col: "#6f8cff", top: 306, lane: 0 }
      ];
      var cars = [me].concat(rivals);
      me.d = -40; me.x = 0;
      // obstacles
      var items = [], rng = 7;
      function rand() { rng = (rng * 16807) % 2147483647; return rng / 2147483647; }
      for (var d0 = 500; d0 < LEN - 200; d0 += 170 + rand() * 180) items.push({ d: d0, off: (rand() - .5) * 1.5, kind: rand() < .28 ? "boost" : "cone", hit: false });

      var started = false, finished = false, elapsed = 0, countdown = 3.2, place = 4;
      t = null;
      function end(won, msg) {
        if (!alive) return;
        alive = false; cancelAnimationFrame(raf);
        if (won) { if (t) t.stop(); setTimeout(api.win, 1200); } else api.lose(msg);
      }
      function toScreen(d, x) { var sc = H / 900; return { y: H * .78 - (d - me.d) * sc, x: W / 2 + (x + center(d) - center(me.d)) * W * .26 }; }
      function drawCar(c, p, sc) {
        cx.save(); cx.translate(p.x, p.y); cx.rotate((c.spin || 0) + (c.steer || 0) * .25); cx.scale(sc, sc);
        cx.fillStyle = "rgba(0,0,0,.25)"; cx.fillRect(-15, -22, 34, 50);
        cx.fillStyle = "#1e1a1f"; [[-17, -16], [11, -16], [-17, 10], [11, 10]].forEach(function (w) { cx.fillRect(w[0], w[1], 6, 12); });
        cx.fillStyle = c.col; cx.beginPath(); if (cx.roundRect) cx.roundRect(-13, -26, 26, 52, 8); else cx.rect(-13, -26, 26, 52); cx.fill();
        cx.fillStyle = "rgba(30,26,31,.75)"; cx.fillRect(-9, -14, 18, 10); cx.fillRect(-9, 8, 18, 6);
        cx.fillStyle = "#fff"; cx.fillRect(-2, -26, 4, 52);
        if (c.me) { cx.fillStyle = "#fff"; cx.font = "800 9px Poppins, sans-serif"; cx.textAlign = "center"; cx.fillText("21", 0, 4); }
        cx.restore();
        cx.fillStyle = "rgba(255,255,255,.9)"; cx.font = "700 11px Poppins, sans-serif"; cx.textAlign = "center";
        if (!c.me) cx.fillText(c.name, p.x, p.y - 34 * sc);
      }

      var last = 0;
      function frame(ts) {
        if (!alive) return;
        var dt = Math.min(.05, last ? (ts - last) / 1000 : 0); last = ts;
        if (!started) {
          countdown -= dt;
          var c = Math.ceil(countdown - .2);
          var txt = c > 0 ? String(c) : "GO!";
          if (countEl.textContent !== txt) { countEl.textContent = txt; countEl.classList.remove("is-on"); void countEl.offsetWidth; countEl.classList.add("is-on"); api.sfx(c > 0 ? "tap" : "coin"); }
          if (countdown <= 0) { started = true; setTimeout(function () { countEl.textContent = ""; }, 600); t = api.timer(time, function () { end(false, "Out of time! Floor it and go again?"); }); }
        } else if (!finished) {
          elapsed += dt;
          // player physics
          var top = MAX * (me.boost > 0 ? 1.3 : 1);
          if (keys.up) me.v += 190 * dt; else me.v -= 60 * dt;
          if (keys.down) me.v -= 380 * dt;
          var steer = (keys.left ? -1 : 0) + (keys.right ? 1 : 0); me.steer = steer;
          me.x += steer * dt * (1.2 + me.v / MAX * .9);
          var offRoad = Math.abs(me.x) > 1.05;
          if (offRoad) top *= .45;
          me.v = Math.max(0, Math.min(top, me.v > top ? me.v - 300 * dt : me.v));
          me.x = Math.max(-1.6, Math.min(1.6, me.x));
          me.boost -= dt; me.spin *= .9;
          me.d += me.v * dt;
          // rivals
          rivals.forEach(function (r, i) {
            var want = r.top * (.92 + .08 * Math.sin(elapsed * .7 + i * 2));
            r.v += (want - r.v) * Math.min(1, dt * .9);
            r.x += (r.lane + Math.sin(elapsed * .9 + i) * .2 - r.x) * dt * 2;
            r.d += r.v * dt;
          });
          // bumps between cars
          rivals.forEach(function (r) {
            if (Math.abs(r.d - me.d) < 48 && Math.abs(r.x - me.x) < .32) {
              var push = me.x < r.x ? -1 : 1; me.x += push * .08; r.x -= push * .05;
              me.v *= .93; shake(4);
            }
          });
          // items
          items.forEach(function (it) {
            if (it.hit || Math.abs(it.d - me.d) > 26 || Math.abs(it.off - me.x) > .22) return;
            it.hit = true;
            if (it.kind === "cone") { me.v *= .45; me.spin = .9; api.sfx("wrong"); shake(8); }
            else { me.boost = 1.2; me.v = Math.max(me.v, MAX * 1.15); api.sfx("coin"); }
          });
          place = 1 + rivals.filter(function (r) { return r.d > me.d; }).length;
          if (me.d >= LEN) {
            finished = true;
            countEl.textContent = place === 1 ? "1ST!" : "P" + place;
            countEl.classList.remove("is-on"); void countEl.offsetWidth; countEl.classList.add("is-on");
            if (place === 1) { api.sfx("win"); end(true); }
            else setTimeout(function () { end(false, "You finished P" + place + ". So close! Rematch?"); }, 900);
          }
        }
        posEl.textContent = place;
        barEl.style.width = Math.max(0, Math.min(100, me.d / LEN * 100)) + "%";
        spdEl.textContent = Math.round(me.v * .62);

        // draw
        cx.save();
        if (shk > .3) { cx.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk); shk *= .85; }
        cx.fillStyle = "#7cc48f"; cx.fillRect(0, 0, W, H);
        var sc = H / 900, step = 14;
        var dTop = me.d + H * .78 / sc + 40, dBot = me.d - (H * .22) / sc - 40;
        for (var d = Math.floor(dBot / step) * step; d < dTop; d += step) {
          var p = toScreen(d, 0), rw = W * .26, stripe = Math.floor(d / (step * 4)) % 2;
          cx.fillStyle = stripe ? "#72b985" : "#7cc48f"; cx.fillRect(0, p.y - step * sc, W, step * sc + 1);
          cx.fillStyle = stripe ? "#e8609d" : "#fff"; cx.fillRect(p.x - rw * 1.12, p.y - step * sc, rw * 2.24, step * sc + 1);
          cx.fillStyle = "#5a5560"; cx.fillRect(p.x - rw * 1.02, p.y - step * sc, rw * 2.04, step * sc + 1);
          if (stripe) { cx.fillStyle = "rgba(255,255,255,.7)"; cx.fillRect(p.x - rw * .35 - 2, p.y - step * sc, 4, step * sc + 1); cx.fillRect(p.x + rw * .35 - 2, p.y - step * sc, 4, step * sc + 1); }
          // trees and flowers at the sides
          if (Math.floor(d / step) % 9 === 0) {
            var side = (Math.floor(d / step) % 18 === 0) ? -1 : 1;
            cx.fillStyle = "#4f9a68"; cx.beginPath(); cx.arc(p.x + side * rw * 1.55, p.y, 22 * sc * 2, 0, 7); cx.fill();
            cx.fillStyle = "#f7b1cd"; cx.beginPath(); cx.arc(p.x + side * rw * 1.5, p.y - 8, 5, 0, 7); cx.fill();
          }
        }
        // start + finish lines
        [0, LEN].forEach(function (ld) {
          var p = toScreen(ld, 0), rw = W * .26;
          if (p.y < -20 || p.y > H + 20) return;
          for (var i = 0; i < 16; i++) for (var j = 0; j < 2; j++) { cx.fillStyle = (i + j) % 2 ? "#1e1a1f" : "#fff"; cx.fillRect(p.x - rw + i * rw / 8, p.y - 10 + j * 8, rw / 8, 8); }
        });
        items.forEach(function (it) {
          if (it.hit && it.kind === "boost") return;
          var p = toScreen(it.d, it.off);
          if (p.y < -30 || p.y > H + 30) return;
          if (it.kind === "cone") {
            cx.save(); cx.translate(p.x, p.y); if (it.hit) cx.rotate(1.2);
            cx.fillStyle = "#ff8a3d"; cx.beginPath(); cx.moveTo(0, -14); cx.lineTo(9, 8); cx.lineTo(-9, 8); cx.closePath(); cx.fill();
            cx.fillStyle = "#fff"; cx.fillRect(-5, -2, 10, 3); cx.restore();
          } else {
            cx.fillStyle = "rgba(232,96,157,.9)";
            for (var a = 0; a < 2; a++) { cx.beginPath(); cx.moveTo(p.x - 14, p.y + 6 - a * 12); cx.lineTo(p.x, p.y - 6 - a * 12); cx.lineTo(p.x + 14, p.y + 6 - a * 12); cx.lineTo(p.x + 14, p.y + 12 - a * 12); cx.lineTo(p.x, p.y - a * 12); cx.lineTo(p.x - 14, p.y + 12 - a * 12); cx.fill(); }
          }
        });
        cars.slice().sort(function (a, b) { return a.d - b.d; }).forEach(function (c) {
          var p = toScreen(c.d, c.x);
          if (p.y < -60 || p.y > H + 60) return;
          drawCar(c, p, Math.max(.8, Math.min(1.3, W / 520)));
        });
        if (me.boost > 0) { cx.fillStyle = "rgba(255,255,255,.35)"; for (var sl = 0; sl < 6; sl++) cx.fillRect(Math.random() * W, Math.random() * H, 2, 40); }
        cx.restore();
        raf = requestAnimationFrame(frame);
      }
      var shk = 0; function shake(v) { shk = Math.max(shk, v); }
      raf = requestAnimationFrame(frame);
      el._test = { keys: keys, me: me, rivals: rivals, items: items, finish: function () { me.d = LEN - 5; rivals.forEach(function (r) { r.d = Math.min(r.d, LEN - 400); }); me.v = MAX; } };
    }
    return function () { alive = false; cancelAnimationFrame(raf); if (t) t.stop(); cleanupFns.forEach(function (f) { f(); }); };
  };

  /* ============================================================
     Block Quest: dig down through blocky ground, find 3 diamonds
     ============================================================ */
  Games.blocks = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 90) + bonus, need = n.need || 3;
    var t = null, alive = true, cleanupFns = [];
    ready(el, api, {
      icon: "pick", meta: "Find " + need + " diamonds · " + time + " seconds · 3 hearts",
      perk: bonus ? "Secret power: +5 seconds" : "", button: "Start digging"
    }, start);

    function start() {
      var COLS = 11, ROWS = 12;
      var seed = 21; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      // build the world: 0 air, 1 grass, 2 dirt, 3 stone, 4 coal, 5 iron, 6 gold, 7 diamond, 8 lava, 9 bedrock, 10 tnt
      var g = [];
      for (var r = 0; r < ROWS; r++) { g[r] = []; for (var c = 0; c < COLS; c++) {
        var v = r < 2 ? 0 : r === 2 ? 1 : r < 5 ? 2 : 3;
        if (r === ROWS - 1) v = 9;
        else if (r >= 5) { var q = rnd(); if (q < .1) v = 4; else if (q < .17) v = 5; else if (q < .21 && r > 6) v = 6; else if (q < .27 && r > 6) v = 8; else if (q < .3) v = 10; }
        g[r][c] = v;
      } }
      // place diamonds deep, never right next to each other
      var placed = 0, guard = 0;
      while (placed < need + 1 && guard++ < 200) { var rr = 7 + Math.floor(rnd() * (ROWS - 8)), cc = Math.floor(rnd() * COLS); if (g[rr][cc] === 3 || g[rr][cc] === 4) { g[rr][cc] = 7; placed++; } }
      var HARD = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 3, 10: 1 };
      var NAMES = { 4: "Coal", 5: "Iron", 6: "Gold", 7: "Diamond" };
      var me = { r: 1, c: 5 }, hearts = 3, gems = 0, loot = 0, dmg = {}, lastMine = null;

      el.innerHTML =
        '<div class="blocks">' +
          '<div class="blocks__hud"><span class="blocks__hearts"></span><span class="blocks__gems">💎 <b>0</b> / ' + need + '</span><span class="blocks__loot">⛏ <b>0</b></span></div>' +
          '<div class="blocks__grid" style="--cols:' + COLS + '"></div>' +
          '<div class="race__pad blocks__pad">' +
            '<button type="button" data-k="left" aria-label="Left">◀</button>' +
            '<div class="race__pad-mid"><button type="button" data-k="up" aria-label="Jump up">▲</button><button type="button" data-k="down" aria-label="Dig down">▼</button></div>' +
            '<button type="button" data-k="right" aria-label="Right">▶</button>' +
          "</div>" +
          '<p class="blocks__help">Tap a block next to you (or use the arrow keys) to dig. Harder blocks take more hits. Watch out for lava. TNT goes boom.</p>' +
        "</div>";
      var grid = el.querySelector(".blocks__grid");
      function heartsHTML() { var h = ""; for (var i = 0; i < 3; i++) h += '<i class="' + (i < hearts ? "" : "is-lost") + '">♥</i>'; return h; }
      function render() {
        var h = "";
        for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
          var v = g[r][c], isMe = r === me.r && c === me.c, near = Math.abs(r - me.r) + Math.abs(c - me.c) === 1;
          var dm = dmg[r + "," + c] || 0;
          h += '<button type="button" class="blk blk--' + v + (near ? " is-near" : "") + (dm ? " is-cracked-" + Math.min(2, dm) : "") + (r < 2 ? " is-sky" : "") + '" data-r="' + r + '" data-c="' + c + '" aria-label="block">' +
            (isMe ? '<span class="blk__me"><img src="' + esc(api.character.image || "") + '" alt="" onerror="this.remove()"><span class="blk__pick">⛏</span></span>' : "") + "</button>";
        }
        grid.innerHTML = h;
        el.querySelector(".blocks__hearts").innerHTML = heartsHTML();
        el.querySelector(".blocks__gems b").textContent = gems;
        el.querySelector(".blocks__loot b").textContent = loot;
      }
      function solid(r, c) { return r >= 0 && r < ROWS && c >= 0 && c < COLS && g[r][c] !== 0 && g[r][c] !== 8; }
      function fall() {
        var fell = 0;
        while (me.r + 1 < ROWS && g[me.r + 1][me.c] === 0) { me.r++; fell++; }
        if (me.r + 1 < ROWS && g[me.r + 1][me.c] === 8) { ouch("Lava! Hot hot hot."); }
        return fell;
      }
      function ouch(msg) {
        hearts--; api.sfx("wrong");
        grid.classList.remove("is-hurt"); void grid.offsetWidth; grid.classList.add("is-hurt");
        toastIn(msg + (hearts > 0 ? " " + hearts + " hearts left." : ""));
        if (hearts <= 0) { render(); end(false, "Out of hearts! The lava won this time. Dig again?"); return; }
        me.r = 1; me.c = 5; // back to the surface
      }
      function toastIn(msg) {
        var p = document.createElement("p"); p.className = "blocks__pop"; p.textContent = msg; el.querySelector(".blocks").appendChild(p);
        setTimeout(function () { p.remove(); }, 1600);
      }
      function explode(r0, c0) {
        api.sfx("boom"); grid.classList.remove("is-boom"); void grid.offsetWidth; grid.classList.add("is-boom");
        for (var r = r0 - 1; r <= r0 + 1; r++) for (var c = c0 - 1; c <= c0 + 1; c++) {
          if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
          var v = g[r][c];
          if (v === 9 || v === 8) continue;
          if (v === 7) { gems++; toastIn("BOOM! A diamond flew out!"); }
          else if (NAMES[v]) loot++;
          g[r][c] = 0;
        }
        if (Math.abs(me.r - r0) <= 1 && Math.abs(me.c - c0) <= 1) ouch("Too close to the TNT!");
      }
      function act(r, c) {
        if (!alive) return;
        if (Math.abs(r - me.r) + Math.abs(c - me.c) !== 1 || r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
        var v = g[r][c];
        if (v === 0) {
          if (r < me.r && !solid(me.r + 1, me.c) && me.r + 1 < ROWS) return; // can't jump from mid-air
          if (r < me.r && !solid(r, c - 1) && !solid(r, c + 1) && !solid(r + 1, c) ) { /* a jump straight up: allowed one block */ }
          me.r = r; me.c = c; api.sfx("tap");
          if (r >= me.r) fall(); else setTimeout(function () { if (alive && g[me.r + 1] && g[me.r + 1][me.c] === 0) { fall(); render(); check(); } }, 350);
          render(); check(); return;
        }
        if (v === 9) { toastIn("Bedrock. Even you can't dig that."); return; }
        if (v === 8) { ouch("Don't touch the lava!"); render(); return; }
        if (v === 10) { explode(r, c); fall(); render(); check(); return; }
        var k = r + "," + c; dmg[k] = (dmg[k] || 0) + 1;
        api.sfx("tap");
        if (dmg[k] >= HARD[v]) {
          delete dmg[k];
          if (v === 7) { gems++; api.sfx("win"); toastIn("Diamond! " + gems + " of " + need); }
          else if (NAMES[v]) { loot++; api.sfx("coin"); toastIn("+1 " + NAMES[v]); }
          g[r][c] = 0;
          if (r > me.r || (r === me.r)) { /* dug sideways or down: walk/fall into it only if down */ }
          if (r === me.r + 1) { me.r = r; fall(); }
        }
        render(); check();
      }
      function check() { if (gems >= need && alive) { toastIn("That's " + need + " diamonds!"); end(true); } }
      function end(won, msg) {
        if (!alive) return; alive = false;
        if (won) { t.stop(); setTimeout(api.win, 900); } else api.lose(msg);
      }
      grid.addEventListener("click", function (e) { var b = e.target.closest(".blk"); if (b) act(+b.getAttribute("data-r"), +b.getAttribute("data-c")); });
      var DIR = { left: [0, -1], right: [0, 1], up: [-1, 0], down: [1, 0] };
      var KEYMAP = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
      function kd(e) { var k = KEYMAP[e.code]; if (k) { e.preventDefault(); act(me.r + DIR[k][0], me.c + DIR[k][1]); } }
      window.addEventListener("keydown", kd); cleanupFns.push(function () { window.removeEventListener("keydown", kd); });
      Array.prototype.forEach.call(el.querySelectorAll(".blocks__pad button"), function (b) {
        b.addEventListener("click", function () { var k = b.getAttribute("data-k"); act(me.r + DIR[k][0], me.c + DIR[k][1]); });
      });
      t = api.timer(time, function () { end(false, "Time's up! " + gems + " of " + need + " diamonds. Dig again?"); });
      render();
      el._test = { grid: g, me: me, act: act, diamonds: function () { var out = []; for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) if (g[r][c] === 7) out.push([r, c]); return out; } };
    }
    return function () { alive = false; if (t) t.stop(); cleanupFns.forEach(function (f) { f(); }); };
  };


  /* ============================================================
     Guess the memory: type a guess first; options come after 2 misses
     ============================================================ */
  Games.whatwas = function (el, api) {
    var n = api.node, tries = 0, done = false;
    el.innerHTML =
      '<div class="whatwas card">' +
        '<p class="whatwas__q">What was this about?</p>' +
        '<div class="whatwas__screen"><video src="videos/clips/' + esc(n.clip) + '.mp4" poster="videos/clips/' + esc(n.clip) + '.jpg" controls playsinline preload="metadata"></video></div>' +
        '<form class="guess__form whatwas__form" autocomplete="off"><input class="guess__input" type="text" placeholder="Type your guess" aria-label="Your guess"><button class="btn" type="submit">Guess</button></form>' +
        '<div class="whatwas__opts" hidden>' + n.options.map(function (o, i) { return '<button class="opt" type="button" data-i="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div>" +
        '<p class="msg whatwas__msg" aria-live="polite"></p>' +
        '<div class="whatwas__reveal" hidden><p></p><button class="btn" type="button">Collect this memory</button></div>' +
      "</div>";
    var msg = el.querySelector(".whatwas__msg"), form = el.querySelector("form"), input = form.querySelector("input"), opts = el.querySelector(".whatwas__opts");
    function norm(t) { return String(t).toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (done) return;
      var g = norm(input.value); if (!g) return;
      if ((n.accept || []).some(function (a) { return g.indexOf(norm(a)) !== -1; })) return right();
      miss();
      input.value = "";
    });
    opts.addEventListener("click", function (e) {
      var b = e.target.closest(".opt"); if (!b || done || b.disabled) return;
      if (+b.getAttribute("data-i") === n.answer) { b.classList.add("is-right"); right(); }
      else { b.classList.add("is-wrong"); b.disabled = true; miss(); }
    });
    function miss() {
      tries++; api.sfx("wrong");
      form.classList.remove("is-wrong"); void form.offsetWidth; form.classList.add("is-wrong");
      if (tries === 2 && opts.hidden) { opts.hidden = false; form.hidden = true; msg.textContent = "Okay, okay. Here are some options."; }
      else msg.textContent = ["Nope!", "Not even close.", "Watch it again…", "Nope. Try another."][tries % 4];
    }
    function right() {
      done = true; api.sfx("win"); form.hidden = true;
      msg.textContent = tries ? "Got there in the end!" : "First try. You remember everything!";
      var r = el.querySelector(".whatwas__reveal"); r.hidden = false;
      r.querySelector("p").textContent = n.story || "";
      r.querySelector(".btn").addEventListener("click", function () { el.querySelector("video").pause(); api.win(); });
    }
  };

  /* ============================================================
     The palace bakery (Purble-style): build the cake on the order card
     ============================================================ */
  Games.cakes = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 120) + bonus, need = n.need || 4;
    var t = null, alive = true;
    var SPONGE = { choc: ["#6b3d26", "#8a5534"], vanilla: ["#f0c75a", "#f8dc86"], berry: ["#f07aa0", "#f7a3bf"] };
    var ICING = { pink: ["#f05d9a", "#ff9cc6"], white: ["#f4f1ee", "#ffffff"], mint: ["#5cc98c", "#9ae6ba"] };
    var SHAPES = ["round", "square", "heart"], DECOR = ["none", "hearts", "smiles", "clovers", "dots"], TOPS = ["none", "cherry", "sprinkles", "candles"];
    ready(el, api, { icon: "cake", meta: need + " cakes · " + time + " seconds", perk: bonus ? "Secret power: +5 seconds" : "", button: "Open the bakery" }, start);

    function cakeSVG(c, w) {
      var tiers = c.tiers || [], th = 30, W = 120, H = 60 + Math.max(1, tiers.length) * th + 40;
      var s = '<svg viewBox="0 0 ' + W + " " + H + '" class="pcake" style="width:' + (w || 120) + 'px" aria-hidden="true">';
      var base = H - 14;
      s += '<ellipse cx="60" cy="' + (base + 6) + '" rx="54" ry="7" fill="rgba(0,0,0,.25)"/><ellipse cx="60" cy="' + (base + 2) + '" rx="50" ry="7" fill="#f6f6fb" stroke="#9aa0b8" stroke-width="1.5"/>';
      if (!c.shape) return s + "</svg>";
      var x0 = 18, x1 = 102, topY = base;
      tiers.forEach(function (tr, i) {
        var y1 = base - i * th, y0 = y1 - th, sp = SPONGE[tr.sponge] || ["#ece0c9", "#f6eddc"], ic = tr.icing && ICING[tr.icing];
        if (c.shape === "round") s += '<path d="M' + x0 + " " + y0 + "V" + y1 + "a42 9 0 0 0 84 0V" + y0 + 'z" fill="' + sp[0] + '"/><ellipse cx="60" cy="' + y0 + '" rx="42" ry="9" fill="' + sp[1] + '"/>';
        else if (c.shape === "square") s += '<rect x="' + x0 + '" y="' + (y0 - 6) + '" width="84" height="' + (th + 6) + '" fill="' + sp[0] + '"/><rect x="' + x0 + '" y="' + (y0 - 8) + '" width="84" height="8" fill="' + sp[1] + '"/>';
        else s += '<path d="M' + x0 + " " + y0 + "V" + y1 + "q21 8 42 0q21 8 42 0V" + y0 + 'z" fill="' + sp[0] + '"/><path d="M' + x0 + " " + y0 + "q10-10 21-6t21 6q10-10 21-6t21 6q-21 8-42 0q-21 8-42 0z" + '" fill="' + sp[1] + '"/>';
        s += '<path d="M' + (x0 + 4) + " " + (y0 + 8) + "V" + (y1 - 2) + '" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round"/>';
        if (ic) {
          var d = "M" + (x0 - 2) + " " + (y0 - (c.shape === "square" ? 9 : 4));
          for (var k = 0; k <= 6; k++) { var xx = x0 - 2 + k * 14.6; d += "L" + xx + " " + (y0 + (k % 2 ? 11 : 5)) + "q3 5 6 0"; }
          d += "L" + (x1 + 2) + " " + (y0 - (c.shape === "square" ? 9 : 4)) + (c.shape === "round" ? "a44 10 0 0 0 -88 0z" : c.shape === "heart" ? "q-10-11-22-6t-21 6q-10-11-22-6t-21 6z" : "z");
          s += '<path d="' + d + '" fill="' + ic[0] + '" stroke="' + ic[0] + '" stroke-linejoin="round"/>';
          s += '<path d="M' + (x0 + 6) + " " + (y0 - 1) + "q20 -5 40 -3" + '" stroke="' + ic[1] + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
        }
        if (c.decor && c.decor !== "none") for (var q = 0; q < 3; q++) s += decor(c.decor, 36 + q * 24, y1 - th * .42);
        topY = y0;
      });
      var ty = topY - (c.shape === "square" ? 8 : 4);
      if (c.top === "cherry") s += '<path d="M60 ' + (ty - 10) + 'q5-9 12-10" stroke="#3c8a3a" stroke-width="2" fill="none"/><circle cx="60" cy="' + (ty - 5) + '" r="7" fill="#e3203f"/><circle cx="57" cy="' + (ty - 8) + '" r="2" fill="#fff" opacity=".8"/>';
      if (c.top === "sprinkles") { var cl = ["#ff5fa2", "#4fd6ff", "#ffd23f", "#8f6bff", "#5ce08a"]; for (var i = 0; i < 16; i++) { var sx = 28 + (i * 37) % 64, sy = ty - 2 + (i * 13) % 7; s += '<rect x="' + sx + '" y="' + sy + '" width="6" height="2.2" rx="1" fill="' + cl[i % 5] + '" transform="rotate(' + (i * 47 % 180) + " " + (sx + 3) + " " + (sy + 1) + ')"/>'; } }
      if (c.top === "candles") [44, 60, 76].forEach(function (x, i) { s += '<rect x="' + (x - 2.5) + '" y="' + (ty - 20) + '" width="5" height="18" rx="1" fill="' + ["#8f6bff", "#ff5fa2", "#4fd6ff"][i] + '"/><path d="M' + x + " " + (ty - 30) + "q4 5 0 9q-4-4 0-9z" + '" fill="#ffb938"/>'; });
      return s + "</svg>";
    }
    function decor(k, x, y) {
      if (k === "hearts") return '<path d="M' + x + " " + (y + 4) + "c-6-4-7-9-3.5-10.5 2-.8 3.5.5 3.5 2 0-1.5 1.5-2.8 3.5-2 3.5 1.5 2.5 6.5-3.5 10.5z" + '" fill="#e3203f" stroke="#fff" stroke-width=".8"/>';
      if (k === "smiles") return '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="#ffd23f" stroke="#c98d00" stroke-width=".8"/><circle cx="' + (x - 2) + '" cy="' + (y - 1.5) + '" r=".9"/><circle cx="' + (x + 2) + '" cy="' + (y - 1.5) + '" r=".9"/><path d="M' + (x - 2.6) + " " + (y + 1.2) + "q2.6 2.4 5.2 0" + '" stroke="#000" stroke-width=".9" fill="none"/>';
      if (k === "clovers") return [[0, -3], [-3, 0], [3, 0]].map(function (o) { return '<circle cx="' + (x + o[0]) + '" cy="' + (y + o[1]) + '" r="2.8" fill="#2fa84f"/>'; }).join("") + '<path d="M' + x + " " + y + "l1 6" + '" stroke="#2fa84f" stroke-width="1.2"/>';
      return '<circle cx="' + (x - 5) + '" cy="' + y + '" r="2.2" fill="#fff"/><circle cx="' + x + '" cy="' + (y + 3) + '" r="2.2" fill="#4fd6ff"/><circle cx="' + (x + 5) + '" cy="' + y + '" r="2.2" fill="#ff5fa2"/>';
    }
    function chip(kind, v) {
      var c;
      if (kind === "shape") c = { shape: v, tiers: [{ sponge: "", icing: "" }] };
      else if (kind === "sponge") c = { shape: "round", tiers: [{ sponge: v }] };
      else if (kind === "icing") c = { shape: "round", tiers: [{ sponge: "vanilla", icing: v }] };
      else if (kind === "decor") return '<svg viewBox="0 0 40 30" style="width:40px">' + (v === "none" ? '<path d="M12 8l16 14M28 8L12 22" stroke="#8b86a8" stroke-width="3" stroke-linecap="round"/>' : decor(v, 20, 15)) + "</svg>";
      else if (kind === "top") { if (v === "none") return chip("decor", "none"); c = { shape: "round", tiers: [{ sponge: "vanilla", icing: "white" }], top: v }; }
      else return '<svg viewBox="0 0 40 30" style="width:40px"><path d="M8 20h24M8 12h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M20 4v22M9 15h22" stroke="#6a3fb5" stroke-width="3" stroke-linecap="round"/></svg>';
      return cakeSVG(c, 44);
    }
    function randomOrder(prev) {
      for (var tries = 0; tries < 40; tries++) {
        var nt = 1 + Math.floor(Math.random() * 3), o = { shape: SHAPES[Math.floor(Math.random() * 3)], tiers: [], decor: DECOR[1 + Math.floor(Math.random() * 4)], top: TOPS[1 + Math.floor(Math.random() * 3)] };
        for (var i = 0; i < nt; i++) o.tiers.push({ sponge: Object.keys(SPONGE)[Math.floor(Math.random() * 3)], icing: Object.keys(ICING)[Math.floor(Math.random() * 3)] });
        if (!prev) return o;
        var diff = (o.shape !== prev.shape) + (o.tiers.length !== prev.tiers.length) + (o.decor !== prev.decor) + (o.top !== prev.top) + (o.tiers[0].sponge !== prev.tiers[0].sponge) + (o.tiers[0].icing !== prev.tiers[0].icing);
        if (diff >= 4) return o;
      }
      return o;
    }
    function same(a, b) {
      return a.shape === b.shape && (a.decor || "none") === b.decor && (a.top || "none") === b.top && a.tiers.length === b.tiers.length &&
        a.tiers.every(function (t, i) { return t.sponge === b.tiers[i].sponge && t.icing === b.tiers[i].icing; });
    }
    function start() {
      var made = 0, order = null, cake = null;
      var COLS = [
        ["shape", ["round", "square", "heart"]],
        ["sponge", ["choc", "vanilla", "berry"]],
        ["icing", ["pink", "white", "mint"]],
        ["layer", ["add"]],
        ["decor", ["hearts", "smiles", "clovers", "dots"]],
        ["top", ["cherry", "sprinkles", "candles"]]
      ];
      el.innerHTML =
        '<div class="pp">' +
          '<div class="pp__wall">' +
            '<div class="pp__order"><div class="pp__order-art"></div></div>' +
            '<div class="pp__machines">' +
              '<span class="pp__m pp__m--a"><i></i></span><span class="pp__m pp__m--b"><i></i></span><span class="pp__m pp__m--c"><i></i></span><span class="pp__m pp__m--d"><i></i></span><span class="pp__m pp__m--e"><i></i></span>' +
            "</div>" +
            '<div class="pp__screen"><b>0</b>/' + need + "</div>" +
          "</div>" +
          '<div class="pp__belt"><div class="pp__tread"></div><div class="pp__cake"></div><div class="pp__box"></div></div>' +
          '<div class="pp__floor">' +
            '<div class="pp__panel">' + COLS.map(function (col) {
              return '<div class="pp__col">' + col[1].map(function (v) { return '<button class="pp__btn" type="button" data-k="' + col[0] + '" data-v="' + v + '" aria-label="' + col[0] + " " + v + '">' + chip(col[0], v) + "</button>"; }).join("") + "</div>";
            }).join("") + "</div>" +
            '<div class="pp__ctrl"><button class="pp__go pp__go--trash" type="button" aria-label="Throw it away">✕</button><button class="pp__go pp__go--send" type="button" aria-label="Send it">➜</button></div>' +
          "</div>" +
        "</div>";
      var cakeEl = el.querySelector(".pp__cake"), belt = el.querySelector(".pp__belt");
      function fresh() { cake = { shape: null, tiers: [], decor: "none", top: "none" }; draw(); cakeEl.style.left = "6%"; }
      function draw() { cakeEl.innerHTML = cakeSVG(cake, 130); }
      function nextOrder() { order = randomOrder(order); el.querySelector(".pp__order-art").innerHTML = cakeSVG(order, 92); fresh(); }
      el.querySelector(".pp__panel").addEventListener("click", function (e) {
        var b = e.target.closest(".pp__btn"); if (!b || !alive) return;
        var k = b.getAttribute("data-k"), v = b.getAttribute("data-v"), col = ["shape", "sponge", "icing", "layer", "decor", "top"].indexOf(k);
        if (k !== "shape" && !cake.shape) { nope(); return; }
        if (k === "shape") { cake.shape = v; if (!cake.tiers.length) cake.tiers.push({ sponge: "", icing: "" }); }
        else if (k === "sponge") cake.tiers[cake.tiers.length - 1].sponge = v;
        else if (k === "icing") { var tr = cake.tiers[cake.tiers.length - 1]; if (!tr.sponge) { nope(); return; } tr.icing = v; }
        else if (k === "layer") { var last = cake.tiers[cake.tiers.length - 1]; if (!last.sponge || cake.tiers.length >= 3) { nope(); return; } cake.tiers.push({ sponge: "", icing: "" }); }
        else cake[k] = v;
        api.sfx("tap");
        cakeEl.style.left = (6 + col * 13) + "%";
        var m = el.querySelectorAll(".pp__m")[Math.min(4, Math.max(0, col - 1))]; if (m) { m.classList.remove("is-pour"); void m.offsetWidth; m.classList.add("is-pour"); }
        setTimeout(function () { draw(); cakeEl.classList.remove("is-pop"); void cakeEl.offsetWidth; cakeEl.classList.add("is-pop"); }, 180);
      });
      function nope() { api.sfx("wrong"); cakeEl.classList.remove("is-wrong"); void cakeEl.offsetWidth; cakeEl.classList.add("is-wrong"); }
      el.querySelector(".pp__go--trash").addEventListener("click", function () { if (!alive) return; api.sfx("tap"); cakeEl.classList.add("is-trash"); setTimeout(function () { cakeEl.classList.remove("is-trash"); fresh(); }, 450); });
      el.querySelector(".pp__go--send").addEventListener("click", function () {
        if (!alive || !cake.shape) return;
        cakeEl.style.left = "84%";
        if (same(cake, order)) {
          made++; el.querySelector(".pp__screen b").textContent = made; api.sfx("coin");
          setTimeout(function () { cakeEl.classList.add("is-boxed"); }, 500);
          if (made >= need) { alive = false; t.stop(); setTimeout(api.win, 1300); return; }
          setTimeout(function () { cakeEl.classList.remove("is-boxed"); nextOrder(); }, 1300);
        } else { setTimeout(function () { nope(); }, 450); setTimeout(fresh, 1300); }
      });
      t = api.timer(time, function () { alive = false; api.lose("The bakery closed! " + made + " of " + need + " cakes. Bake again?"); });
      nextOrder();
      el._test = { order: function () { return order; }, build: function () { cake = JSON.parse(JSON.stringify(order)); draw(); }, send: function () { el.querySelector(".pp__go--send").click(); } };
    }
    return function () { alive = false; if (t) t.stop(); };
  };

  /* ============================================================
     Grandma's paper boat: crease, then drag to fold (the flap follows your finger)
     ============================================================ */
  Games.origami = function (el, api) {
    var STEPS = [
      { say: "Fold the paper in half, top to bottom.", crease: [40, 120, 200, 120], from: [120, 18], to: [120, 222],
        base: [[[40, 120], [200, 120], [200, 230], [40, 230]]], flap: [[[40, 10], [200, 10], [200, 120], [40, 120]]] },
      { say: "Fold the left corner down to the middle.", crease: [120, 120, 40, 200], from: [50, 128], to: [112, 192],
        base: [[[120, 120], [200, 120], [200, 230], [40, 230], [40, 200]]], flap: [[[40, 120], [120, 120], [40, 200]]] },
      { say: "Now the right corner, to match.", crease: [120, 120, 200, 200], from: [190, 128], to: [128, 192],
        base: [[[120, 120], [200, 200], [200, 230], [40, 230], [40, 200]], [[120, 200], [120, 120], [40, 200]]], flap: [[[120, 120], [200, 120], [200, 200]]] },
      { say: "Fold the bottom strip up.", crease: [40, 200, 200, 200], from: [120, 226], to: [120, 176],
        base: [[[40, 200], [120, 120], [200, 200]]], lines: ["M120 120V200"], flap: [[[40, 200], [200, 200], [200, 230], [40, 230]]] },
      { say: "Open it from the middle and squash it flat.", morph: true, from: [120, 196], to: [120, 236],
        a: [[[40, 200], [120, 120], [200, 200], [120, 200]], [[40, 170], [200, 170], [200, 200], [40, 200]]],
        b: [[[70, 165], [120, 95], [170, 165], [120, 165]], [[70, 165], [170, 165], [120, 235], [120, 235]]] },
      { say: "Fold the bottom corner up to the top.", crease: [70, 165, 170, 165], from: [120, 228], to: [120, 102],
        base: [[[70, 165], [120, 95], [170, 165]]], lines: ["M95 130H145"], flap: [[[70, 165], [170, 165], [120, 235]]] },
      { say: "Last one. Gently pull it open.", morph: true, from: [120, 104], to: [120, 44],
        a: [[[70, 165], [120, 95], [170, 165], [120, 165]], [[70, 165], [120, 95], [170, 165], [120, 165]]],
        b: [[[34, 160], [206, 160], [176, 206], [64, 206]], [[84, 158], [120, 66], [156, 158], [120, 158]]] }
    ];
    el.innerHTML =
      '<div class="origami card">' +
        '<p class="origami__step">Step <b>1</b> of ' + STEPS.length + "</p>" +
        '<p class="origami__say"></p>' +
        '<svg class="origami__stage" viewBox="0 0 240 260" aria-label="Paper to fold">' +
          '<defs><pattern id="paperPat" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="14" height="14" fill="#f7c9d6"/><circle cx="4" cy="4" r="1.6" fill="#ee9fb6"/><circle cx="11" cy="10" r="1.2" fill="#fff" opacity=".7"/></pattern>' +
          '<filter id="paperSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5b4038" flood-opacity=".25"/></filter></defs>' +
          '<g class="origami__water" opacity="0"><path d="M0 200q20-10 40 0t40 0 40 0 40 0 40 0 40 0V260H0Z" fill="#a9d6e2"/><path d="M0 212q20-8 40 0t40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>' +
          '<g class="origami__paper" filter="url(#paperSh)"></g>' +
          '<line class="origami__crease" stroke-dasharray="6 6"/>' +
          '<g class="origami__drag"><line class="origami__arrow"/><circle class="origami__handle" r="12"/></g>' +
        "</svg>" +
      "</div>";
    var svg = el.querySelector("svg"), paper = el.querySelector(".origami__paper"), creaseL = el.querySelector(".origami__crease");
    var dragG = el.querySelector(".origami__drag"), handle = el.querySelector(".origami__handle"), arrow = el.querySelector(".origami__arrow");
    var i = 0, phase = "crease", drag = null, u = 0, anim = null, finished = false;
    function d(pts) { return "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + "Z"; }
    function poly(pts, back, extra) { return '<path d="' + d(pts) + '" fill="' + (back ? "#fde8ee" : "url(#paperPat)") + '" stroke="#5b4038" stroke-width="1.6" stroke-linejoin="round"' + (extra || "") + "/>"; }
    function fold(p, c, s) {
      var ax = c[0], ay = c[1], vx = c[2] - c[0], vy = c[3] - c[1], L = vx * vx + vy * vy;
      var k = ((p[0] - ax) * vx + (p[1] - ay) * vy) / L, fx = ax + vx * k, fy = ay + vy * k;
      return [fx + (p[0] - fx) * s, fy + (p[1] - fy) * s];
    }
    function lerp(a, b, t) { return a.map(function (pg, j) { return pg.map(function (p, q) { var e = b[j][q]; return [p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t]; }); }); }
    function render() {
      var s = STEPS[i], h = "";
      if (s.morph) lerp(s.a, s.b, u).forEach(function (pg) { h += poly(pg, false); });
      else {
        s.base.forEach(function (pg) { h += poly(pg, false); });
        (s.lines || []).forEach(function (l) { h += '<path d="' + l + '" stroke="#c98ea0" stroke-width="1.2" stroke-dasharray="3 3" fill="none"/>'; });
        var sc = 1 - 2 * u, shade = Math.abs(sc);
        s.flap.forEach(function (pg) { h += poly(pg.map(function (p) { return fold(p, s.crease, sc); }), sc < 0, ' style="filter:brightness(' + (0.82 + 0.18 * shade).toFixed(2) + ')"'); });
      }
      paper.innerHTML = h;
      var f = s.from, tt = s.to;
      handle.setAttribute("cx", f[0] + (tt[0] - f[0]) * u); handle.setAttribute("cy", f[1] + (tt[1] - f[1]) * u);
    }
    function show() {
      var s = STEPS[i]; u = 0;
      el.querySelector(".origami__step b").textContent = i + 1;
      el.querySelector(".origami__say").textContent = s.say + (s.crease ? " First, trace along the dotted line to make the crease." : " Drag the pink dot up along the arrow to fold it.");
      phase = s.crease ? "crease" : "fold";
      if (s.crease) { ["x1", "y1", "x2", "y2"].forEach(function (a, k) { creaseL.setAttribute(a, s.crease[k]); }); creaseL.classList.remove("is-done"); creaseL.style.display = ""; }
      else creaseL.style.display = "none";
      dragG.style.display = phase === "fold" ? "" : "none";
      arrow.setAttribute("x1", s.from[0]); arrow.setAttribute("y1", s.from[1]); arrow.setAttribute("x2", s.to[0]); arrow.setAttribute("y2", s.to[1]);
      render();
    }
    function pt(e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 240, (e.clientY - r.top) / r.height * 260]; }
    svg.addEventListener("pointerdown", function (e) {
      if (anim || finished) return;
      var p = pt(e), s = STEPS[i];
      if (phase === "crease") drag = { mode: "crease", min: null, max: null };
      else if (Math.hypot(p[0] - (s.from[0] + (s.to[0] - s.from[0]) * u), p[1] - (s.from[1] + (s.to[1] - s.from[1]) * u)) < 40) drag = { mode: "fold" };
      if (drag) { svg.setPointerCapture(e.pointerId); e.preventDefault(); }
    });
    svg.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var p = pt(e), s = STEPS[i];
      if (drag.mode === "crease") {
        var c = s.crease, vx = c[2] - c[0], vy = c[3] - c[1], L2 = vx * vx + vy * vy;
        var k = ((p[0] - c[0]) * vx + (p[1] - c[1]) * vy) / L2, dist = Math.abs((p[0] - c[0]) * vy - (p[1] - c[1]) * vx) / Math.sqrt(L2);
        if (dist < 28) { drag.min = drag.min == null ? k : Math.min(drag.min, k); drag.max = drag.max == null ? k : Math.max(drag.max, k); }
        if (drag.max != null && drag.max - drag.min > .7) { drag = null; phase = "fold"; creaseL.classList.add("is-done"); el.querySelector(".origami__say").textContent = "Creased! Now drag the pink dot up along the arrow to fold it."; api.sfx("tap"); dragG.style.display = ""; }
      } else {
        var fx = s.to[0] - s.from[0], fy = s.to[1] - s.from[1];
        u = Math.max(0, Math.min(1, ((p[0] - s.from[0]) * fx + (p[1] - s.from[1]) * fy) / (fx * fx + fy * fy)));
        render();
      }
    });
    svg.addEventListener("pointerup", function () {
      if (!drag) return; var m = drag.mode; drag = null;
      if (m === "fold") settle(u > .5 ? 1 : 0);
    });
    function settle(target) {
      var from = u, t0 = performance.now(), dur = 260;
      anim = true;
      (function step(now) {
        var k = Math.min(1, (now - t0) / dur); u = from + (target - from) * (1 - Math.pow(1 - k, 3)); render();
        if (k < 1) return requestAnimationFrame(step);
        anim = null;
        if (target === 1) done();
      })(t0);
    }
    function done() {
      api.sfx("coin"); dragG.style.display = "none"; creaseL.style.display = "none";
      i++;
      if (i >= STEPS.length) { i--; return finish(); }
      setTimeout(show, 350);
    }
    function finish() {
      finished = true;
      el.querySelector(".origami__say").textContent = "Just like Grandma taught us.";
      el.querySelector(".origami__water").setAttribute("opacity", "1");
      paper.classList.add("is-floating");
      api.sfx("win");
      setTimeout(api.win, 2200);
    }
    show();
    el._test = { step: function () { return i; }, skip: function () { if (anim || finished) return; phase = "fold"; settle(1); } };
  };

  /* ============================================================
     Bomb Squad: open every tile that isn't a bomb
     ============================================================ */
  Games.mines = function (el, api) {
    var n = api.node, N = n.size || 8, B = n.bombs || 10;
    var cells, opened, flagged, started, lives, busy, flagMode = false, over = false;
    ready(el, api, { icon: "bomb", meta: N + " × " + N + " · " + B + " bombs · 3 lives", button: "Start" }, start);
    function start() {
      cells = []; opened = 0; started = false; lives = 3; busy = false; over = false;
      for (var k = 0; k < N * N; k++) cells.push({ bomb: false, open: false, flag: false, n: 0, hit: false });
      el.innerHTML =
        '<div class="mines">' +
          '<div class="mines__bar"><span class="mines__lives"></span><span class="mines__left"></span><button class="mines__flag" type="button" aria-pressed="false">🚩 Flag</button></div>' +
          '<div class="mines__grid" style="--n:' + N + '">' + cells.map(function (_, k) { return '<button class="mcell" type="button" data-k="' + k + '"></button>'; }).join("") + "</div>" +
        "</div>";
      var grid = el.querySelector(".mines__grid"), flagBtn = el.querySelector(".mines__flag");
      flagBtn.addEventListener("click", function () { flagMode = !flagMode; flagBtn.setAttribute("aria-pressed", String(flagMode)); flagBtn.classList.toggle("is-on", flagMode); });
      grid.addEventListener("click", function (e) { var b = e.target.closest(".mcell"); if (b) tap(+b.getAttribute("data-k"), flagMode); });
      grid.addEventListener("contextmenu", function (e) { var b = e.target.closest(".mcell"); if (b) { e.preventDefault(); tap(+b.getAttribute("data-k"), true); } });
      var lp = null;
      grid.addEventListener("pointerdown", function (e) { var b = e.target.closest(".mcell"); if (!b || e.pointerType === "mouse") return; lp = setTimeout(function () { lp = "done"; tap(+b.getAttribute("data-k"), true); }, 450); });
      grid.addEventListener("pointerup", function (e) { if (lp === "done") { e.preventDefault(); setTimeout(function () { lp = null; }, 0); } else { clearTimeout(lp); lp = null; } });
      grid.addEventListener("click", function (e) { if (lp === "done") e.stopImmediatePropagation(); }, true);
      draw();
    }
    function nb(k) { var r = Math.floor(k / N), c = k % N, out = []; for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; var rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(rr * N + cc); } return out; }
    function plant(safe) {
      var keep = [safe].concat(nb(safe)), placed = 0;
      while (placed < B) { var k = Math.floor(Math.random() * N * N); if (cells[k].bomb || keep.indexOf(k) !== -1) continue; cells[k].bomb = true; placed++; }
      cells.forEach(function (c, k) { c.n = nb(k).filter(function (j) { return cells[j].bomb; }).length; });
    }
    function tap(k, flag) {
      if (busy || over) return;
      var c = cells[k]; if (c.open) return;
      if (flag) { c.flag = !c.flag; api.sfx("tap"); draw(); return; }
      if (c.flag) return;
      if (!started) { started = true; plant(k); }
      if (c.bomb) return boom(k);
      flood(k); api.sfx("tap"); draw();
      if (opened >= N * N - B) { over = true; api.sfx("win"); setTimeout(api.win, 900); }
    }
    function flood(k) {
      var stack = [k];
      while (stack.length) {
        var j = stack.pop(), c = cells[j]; if (c.open || c.flag) continue;
        c.open = true; opened++;
        if (c.n === 0) nb(j).forEach(function (q) { if (!cells[q].open) stack.push(q); });
      }
    }
    function boom(k) {
      lives--; busy = true; cells[k].hit = true; cells[k].flag = true;
      api.sfx("boom");
      var grid = el.querySelector(".mines__grid"); grid.classList.add("is-reveal", "is-shake");
      draw();
      setTimeout(function () {
        grid.classList.remove("is-reveal", "is-shake"); busy = false; draw();
        if (lives <= 0) { over = true; api.lose("Boom! Out of lives. Try again?"); }
      }, 2600);
    }
    function draw() {
      var grid = el.querySelector(".mines__grid"), reveal = grid.classList.contains("is-reveal");
      Array.prototype.forEach.call(grid.children, function (b, k) {
        var c = cells[k];
        b.className = "mcell" + (c.open ? " is-open n" + c.n : "") + (c.flag && !c.open ? " is-flag" : "") + (c.hit ? " is-hit" : "") + (reveal && c.bomb ? " is-bomb" : "");
        b.textContent = c.open ? (c.n || "") : (reveal && c.bomb) || c.hit ? "💣" : c.flag ? "🚩" : "";
      });
      el.querySelector(".mines__lives").textContent = "❤️".repeat(Math.max(0, lives)) + "🖤".repeat(3 - Math.max(0, lives));
      el.querySelector(".mines__left").textContent = (N * N - B - opened) + " tiles to go";
    }
    el._test = { win: function () { api.win(); } };
  };

  /* ============================================================
     Sus: tasks on the space station, then find the impostor
     ============================================================ */
  Games.sus = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 120) + bonus;
    var t = null, alive = true, timers = [];
    var CREW = [
      { id: "pink", name: "Pink", col: "#f07aa8" }, { id: "lime", name: "Lime", col: "#9bd65a" }, { id: "blue", name: "Blue", col: "#5e8df0" },
      { id: "yellow", name: "Yellow", col: "#f4c84a" }, { id: "purple", name: "Purple", col: "#a47ee8" }, { id: "white", name: "White", col: "#eceaf0" }
    ];
    var ROOMS = ["Kitchen", "Greenhouse", "Engine room", "Bridge", "Storage", "Med bay"];
    ready(el, api, {
      icon: "sus", meta: "Finish 3 tasks, then vote out the impostor · " + time + " seconds",
      perk: bonus ? "Secret power: +5 seconds" : "", button: "Board the ship"
    }, start);
    function bean(c, extra) {
      return '<svg class="crew" viewBox="0 0 60 70" aria-hidden="true"' + (extra || "") + '>' +
        '<ellipse cx="30" cy="66" rx="18" ry="3.5" fill="rgba(0,0,0,.18)"/>' +
        '<path d="M10 42c0-14 8-24 20-24s20 10 20 24v14c0 5-3 8-7 8h-3c-3 0-4-3-4-6v-3h-12v3c0 3-1 6-4 6h-3c-4 0-7-3-7-8z" fill="' + c.col + '" stroke="#2a2230" stroke-width="2.5"/>' +
        '<circle cx="30" cy="22" r="17" fill="rgba(210,235,255,.55)" stroke="#2a2230" stroke-width="2.5"/>' +
        '<circle cx="30" cy="24" r="10" fill="' + c.col + '" stroke="#2a2230" stroke-width="2"/>' +
        '<circle cx="26" cy="23" r="1.8" fill="#2a2230"/><circle cx="34" cy="23" r="1.8" fill="#2a2230"/><path d="M27 28q3 2 6 0" stroke="#2a2230" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M20 12a14 14 0 0 1 10-5" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".8"/>' +
        '<rect x="4" y="38" width="8" height="16" rx="3" fill="' + c.col + '" stroke="#2a2230" stroke-width="2"/></svg>';
    }
    function start() {
      var done = 0;
      el.innerHTML =
        '<div class="sus">' +
          '<div class="sus__bar"><span class="sus__tasks">Tasks <b>0</b> / 3</span><span class="sus__prog"><i></i></span></div>' +
          '<div class="sus__main"></div>' +
        "</div>";
      var main = el.querySelector(".sus__main");
      t = api.timer(time, function () { alive = false; api.lose("The impostor got away! Back to the ship?"); });
      function taskDone() {
        done++; api.sfx("coin");
        el.querySelector(".sus__tasks b").textContent = done;
        el.querySelector(".sus__prog i").style.width = (done / 3 * 100) + "%";
        timers.push(setTimeout(done >= 3 ? meeting : nextTask, 600));
      }
      var tasks = [wires, swipe, download];
      function nextTask() { if (alive) tasks[done](); }
      // task 1: connect the wires
      function wires() {
        var cols = ["#e8424a", "#3a7bf0", "#f4c84a", "#e86ee0"], right = cols.slice().sort(function () { return Math.random() - .5; });
        main.innerHTML = '<div class="task"><h4>Fix the wiring</h4><p>Drag each wire to the same colour.</p><svg class="wires" viewBox="0 0 300 220">' +
          '<rect width="300" height="220" rx="12" fill="#2d2a33"/>' +
          cols.map(function (c, i) { return '<rect x="8" y="' + (26 + i * 48) + '" width="30" height="16" rx="3" fill="' + c + '"/><circle class="wire-a" data-c="' + c + '" cx="46" cy="' + (34 + i * 48) + '" r="9" fill="' + c + '"/>'; }).join("") +
          right.map(function (c, i) { return '<rect x="262" y="' + (26 + i * 48) + '" width="30" height="16" rx="3" fill="' + c + '"/><circle class="wire-b" data-c="' + c + '" cx="254" cy="' + (34 + i * 48) + '" r="9" fill="' + c + '"/>'; }).join("") +
          '<g class="wire-lines"></g><line class="wire-drag" stroke-width="8" stroke-linecap="round"/></svg></div>';
        var svg = main.querySelector("svg"), lines = svg.querySelector(".wire-lines"), dl = svg.querySelector(".wire-drag"), cur = null, fixed = 0;
        function P(e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 300, (e.clientY - r.top) / r.height * 220]; }
        svg.addEventListener("pointerdown", function (e) { var a = e.target.closest(".wire-a"); if (!a || a.classList.contains("is-fixed")) return; cur = a; svg.setPointerCapture(e.pointerId); dl.setAttribute("stroke", a.getAttribute("data-c")); dl.setAttribute("x1", a.getAttribute("cx")); dl.setAttribute("y1", a.getAttribute("cy")); dl.setAttribute("x2", a.getAttribute("cx")); dl.setAttribute("y2", a.getAttribute("cy")); });
        svg.addEventListener("pointermove", function (e) { if (!cur) return; var p = P(e); dl.setAttribute("x2", p[0]); dl.setAttribute("y2", p[1]); });
        svg.addEventListener("pointerup", function (e) {
          if (!cur) return; var p = P(e), hit = null;
          Array.prototype.forEach.call(svg.querySelectorAll(".wire-b"), function (b) { if (Math.hypot(p[0] - b.getAttribute("cx"), p[1] - b.getAttribute("cy")) < 22) hit = b; });
          if (hit && hit.getAttribute("data-c") === cur.getAttribute("data-c")) {
            lines.innerHTML += '<line x1="' + cur.getAttribute("cx") + '" y1="' + cur.getAttribute("cy") + '" x2="' + hit.getAttribute("cx") + '" y2="' + hit.getAttribute("cy") + '" stroke="' + cur.getAttribute("data-c") + '" stroke-width="8" stroke-linecap="round"/>';
            cur.classList.add("is-fixed"); fixed++; api.sfx("tap");
            if (fixed === 4) taskDone();
          } else if (hit) api.sfx("wrong");
          dl.setAttribute("x2", dl.getAttribute("x1")); dl.setAttribute("y2", dl.getAttribute("y1")); cur = null;
        });
        main._wires = function () { fixed = 3; taskDone(); };
      }
      // task 2: swipe the card at the right speed
      function swipe() {
        main.innerHTML = '<div class="task"><h4>Swipe your ID card</h4><p>Drag the card across the reader. Not too fast, not too slow.</p>' +
          '<div class="swipe"><div class="swipe__slot"><span class="swipe__light"></span><span class="swipe__msg">Swipe card</span></div><div class="swipe__card">' + bean(CREW[0], ' style="width:34px"') + '<b>' + esc((api.character.name || "Rose").replace(/^The /, "")) + '</b></div></div></div>';
        var card = main.querySelector(".swipe__card"), box = main.querySelector(".swipe"), msgEl = main.querySelector(".swipe__msg"), light = main.querySelector(".swipe__light"), st = null;
        card.addEventListener("pointerdown", function (e) { st = { x: e.clientX, t: performance.now(), w: box.clientWidth - card.offsetWidth }; card.setPointerCapture(e.pointerId); card.style.transition = "none"; });
        card.addEventListener("pointermove", function (e) { if (!st) return; var dx = Math.max(0, Math.min(st.w, e.clientX - st.x)); card.style.transform = "translateX(" + dx + "px)"; st.dx = dx; });
        card.addEventListener("pointerup", function () {
          if (!st) return; var dt = performance.now() - st.t, full = (st.dx || 0) >= st.w * .92;
          card.style.transition = ""; 
          if (!full) { msgEl.textContent = "Bad read. Try again."; light.className = "swipe__light is-bad"; card.style.transform = ""; api.sfx("wrong"); }
          else if (dt < 450) { msgEl.textContent = "Too fast. Try again."; light.className = "swipe__light is-bad"; card.style.transform = ""; api.sfx("wrong"); }
          else if (dt > 2200) { msgEl.textContent = "Too slow. Try again."; light.className = "swipe__light is-bad"; card.style.transform = ""; api.sfx("wrong"); }
          else { msgEl.textContent = "Accepted. Thank you!"; light.className = "swipe__light is-good"; taskDone(); }
          st = null;
        });
      }
      // task 3: hold to download
      function download() {
        main.innerHTML = '<div class="task"><h4>Download the ship\'s log</h4><p>Press and hold the button until it reaches 100%.</p><div class="dl"><div class="dl__bar"><i></i></div><b class="dl__pct">0%</b><button class="btn dl__btn" type="button">Hold to download</button></div></div>';
        var btn = main.querySelector(".dl__btn"), bar = main.querySelector(".dl__bar i"), pct = main.querySelector(".dl__pct"), v = 0, iv = null;
        function go() { if (iv) return; iv = setInterval(function () { v = Math.min(100, v + 2.5); bar.style.width = v + "%"; pct.textContent = Math.round(v) + "%"; if (v >= 100) { clearInterval(iv); iv = null; btn.disabled = true; taskDone(); } }, 60); }
        function stop() { clearInterval(iv); iv = null; }
        btn.addEventListener("pointerdown", go); btn.addEventListener("pointerup", stop); btn.addEventListener("pointerleave", stop);
        timers.push({ clear: stop });
      }
      // the meeting: read the clues, vote
      function meeting() {
        if (!alive) return;
        var crew = CREW.slice(1).sort(function () { return Math.random() - .5; }).slice(0, 5);
        var imp = crew[Math.floor(Math.random() * crew.length)];
        var room = ROOMS[Math.floor(Math.random() * ROOMS.length)];
        var others = crew.filter(function (c) { return c !== imp; });
        var clues = [];
        clues.push(api.dogName + " sniffed something fishy in the " + room + ".");
        var pair = others.slice(0, 2);
        clues.push(pair[0].name + " and " + pair[1].name + " were doing tasks together the whole time.");
        clues.push(others[2].name + " was on the camera in the " + ROOMS[(ROOMS.indexOf(room) + 2) % ROOMS.length] + ".");
        clues.push(others[3].name + " says: \"I saw " + imp.name + " walk into the " + room + " and not come out for ages.\"");
        clues.sort(function () { return Math.random() - .5; });
        main.innerHTML = '<div class="meeting"><h4>Emergency meeting!</h4><p class="meeting__sub">Someone sabotaged the ship. Read the clues, then vote.</p>' +
          '<ul class="meeting__clues">' + clues.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
          '<div class="meeting__crew">' + crew.map(function (c) { return '<button class="meeting__vote" type="button" data-id="' + c.id + '">' + bean(c) + "<span>" + c.name + "</span></button>"; }).join("") + "</div>" +
          '<p class="msg meeting__msg" aria-live="polite"></p></div>';
        api.sfx("wrong");
        var votes = 0;
        main.querySelector(".meeting__crew").addEventListener("click", function (e) {
          var b = e.target.closest(".meeting__vote"); if (!b || !alive || b.disabled) return;
          var c = crew.filter(function (x) { return x.id === b.getAttribute("data-id"); })[0];
          b.classList.add("is-ejected"); b.disabled = true;
          var m = main.querySelector(".meeting__msg");
          if (c === imp) { alive = false; t.stop(); m.textContent = c.name + " was the impostor. Ship saved!"; m.classList.add("is-good"); api.sfx("win"); setTimeout(api.win, 1400); }
          else { votes++; api.sfx("wrong"); m.textContent = c.name + " was not the impostor." + (votes >= 2 ? " The impostor wins this round…" : " One more chance. Read the clues again!"); if (votes >= 2) { alive = false; setTimeout(function () { api.lose("Wrong crewmate ejected twice! The impostor won. Try again?"); }, 1400); } }
        });
        main._imp = imp.id;
      }
      wires();
      el._test = { main: main, finishTask: function () { taskDone(); }, imp: function () { return main._imp; } };
    }
    return function () { alive = false; if (t) t.stop(); timers.forEach(function (x) { if (x && x.clear) x.clear(); else clearTimeout(x); }); };
  };

  /* ============================================================
     Rosie's Diner: seat them, take orders, serve, get paid
     ============================================================ */
  Games.diner = function (el, api) {
    var n = api.node;
    var bonus = api.character.id === "crafty" ? 5 : 0;
    var time = (n.time || 100) + bonus, goal = n.goal || 120;
    var raf = null, t = null, alive = true;
    var DISHES = [["🍝", "Pasta"], ["🍔", "Burger"], ["🥗", "Salad"], ["🍰", "Cake"], ["🍜", "Noodles"]];
    var FACES = ["👩", "👨", "👵", "👴", "👧", "🧑", "👩‍🦱", "👨‍🦰"];
    ready(el, api, {
      icon: "diner", meta: "Earn $" + goal + " in tips before closing · " + time + " seconds",
      perk: bonus ? "Secret power: +5 seconds" : "", button: "Open the diner"
    }, start);
    function start() {
      el.innerHTML =
        '<div class="diner">' +
          '<div class="diner__bar"><span class="diner__cash">$<b>0</b> / ' + goal + '</span><span class="diner__hand">Hands: <b>free</b></span></div>' +
          '<div class="diner__floor">' +
            '<div class="diner__door"><small>Waiting</small><div class="diner__queue"></div></div>' +
            '<div class="diner__tables">' + [0, 1, 2, 3].map(function (i) { return '<button class="dtable" type="button" data-t="' + i + '"><span class="dtable__top"></span><span class="dtable__who"></span><span class="dtable__bubble"></span><span class="dtable__pat"><i></i></span></button>'; }).join("") + "</div>" +
            '<div class="diner__kitchen"><small>Kitchen</small><button class="diner__pass" type="button"></button></div>' +
            '<img class="diner__me" src="' + esc(api.character.image || "") + '" alt="" onerror="this.style.display=\'none\'">' +
          "</div>" +
          '<p class="diner__help">Tap a guest, then a free table. Tap the table to take the order, then the kitchen. When the food is ready, tap it, then the table. Tap again to collect the tip.</p>' +
        "</div>";
      var cash = 0, queue = [], tables = [null, null, null, null], kitchen = [], hand = null, spawnT = 1, id = 0;
      var qEl = el.querySelector(".diner__queue"), passEl = el.querySelector(".diner__pass"), meEl = el.querySelector(".diner__me"), floor = el.querySelector(".diner__floor");
      function walkTo(target) {
        var fr = floor.getBoundingClientRect(), r = target.getBoundingClientRect();
        meEl.style.left = (r.left - fr.left + r.width / 2 - 24) + "px"; meEl.style.top = (r.top - fr.top + r.height - 60) + "px";
      }
      function setHand(h) { hand = h; el.querySelector(".diner__hand b").textContent = !h ? "free" : h.kind === "guest" ? "a guest" : h.kind === "food" ? h.dish[0] : "ticket"; }
      function render() {
        var qh = queue.map(function (g) { return '<button class="dguest' + (hand && hand.g === g ? " is-picked" : "") + '" type="button" data-g="' + g.id + '"><span>' + g.face + "</span><i></i></button>"; }).join("");
        if (qh !== qEl._h) { qEl.innerHTML = qh; qEl._h = qh; }
        Array.prototype.forEach.call(qEl.children, function (b, k) { if (queue[k]) b.querySelector("i").style.width = Math.max(0, queue[k].pat * 100) + "%"; });
        tables.forEach(function (g, i) {
          var b = el.querySelector('.dtable[data-t="' + i + '"]');
          b.className = "dtable" + (g ? " is-" + g.st : "");
          b.querySelector(".dtable__who").textContent = g ? g.face : "";
          var bub = "";
          if (g) bub = g.st === "menu" ? "📖" : g.st === "order" ? "✋" : g.st === "wait" ? g.dish[0] : g.st === "eat" ? "😋" : g.st === "pay" ? "💵" : "";
          b.querySelector(".dtable__bubble").textContent = bub;
          b.querySelector(".dtable__pat i").style.width = g ? Math.max(0, g.pat * 100) + "%" : "0";
        });
        var ph = kitchen.map(function (k) { return '<span class="dish' + (k.ready ? " is-ready" : "") + '">' + (k.ready ? k.dish[0] : "🔥") + "</span>"; }).join("") || "<em>Empty</em>";
        if (ph !== passEl._h) { passEl.innerHTML = ph; passEl._h = ph; }
        el.querySelector(".diner__cash b").textContent = cash;
      }
      qEl.addEventListener("click", function (e) { var b = e.target.closest(".dguest"); if (!b) return; var g = queue.filter(function (x) { return x.id == b.getAttribute("data-g"); })[0]; if (!g) return; setHand({ kind: "guest", g: g }); api.sfx("tap"); walkTo(b); render(); });
      el.querySelector(".diner__tables").addEventListener("click", function (e) {
        var b = e.target.closest(".dtable"); if (!b) return; var i = +b.getAttribute("data-t"), g = tables[i];
        walkTo(b);
        if (!g && hand && hand.kind === "guest") { queue.splice(queue.indexOf(hand.g), 1); var gg = hand.g; gg.st = "menu"; gg.timer = 2 + Math.random() * 2; gg.pat = 1; tables[i] = gg; setHand(null); api.sfx("tap"); }
        else if (g && g.st === "order") { kitchen.push({ dish: g.dish, t: 3 + Math.random() * 2, ready: false, table: i, g: g }); g.st = "wait"; g.pat = 1; api.sfx("tap"); }
        else if (g && g.st === "wait" && hand && hand.kind === "food" && hand.g === g) { g.st = "eat"; g.timer = 3; setHand(null); api.sfx("coin"); }
        else if (g && g.st === "pay") { var tip = 10 + Math.round(g.pat * 15); cash += tip; tables[i] = null; api.sfx("coin"); float("+$" + tip, b); if (cash >= goal) { alive = false; t.stop(); setTimeout(api.win, 700); } }
        else if (hand && hand.kind === "food" && (!g || hand.g !== g)) { api.sfx("wrong"); float("Wrong table!", b); }
        render();
      });
      passEl.addEventListener("click", function () {
        walkTo(passEl);
        var rd = kitchen.filter(function (k) { return k.ready; })[0];
        if (rd && !hand) { kitchen.splice(kitchen.indexOf(rd), 1); setHand({ kind: "food", dish: rd.dish, g: rd.g }); api.sfx("tap"); }
        render();
      });
      function float(txt, near) { var p = document.createElement("span"); p.className = "diner__float"; p.textContent = txt; var fr = floor.getBoundingClientRect(), r = near.getBoundingClientRect(); p.style.left = (r.left - fr.left + r.width / 2) + "px"; p.style.top = (r.top - fr.top) + "px"; floor.appendChild(p); setTimeout(function () { p.remove(); }, 1100); }
      var last = 0;
      function frame(ts) {
        if (!alive) return;
        var dt = Math.min(.1, last ? (ts - last) / 1000 : 0); last = ts;
        spawnT -= dt;
        if (spawnT <= 0 && queue.length < 3) { queue.push({ id: ++id, face: FACES[id % FACES.length], dish: DISHES[Math.floor(Math.random() * DISHES.length)], pat: 1, st: "queue" }); spawnT = 4 + Math.random() * 3; }
        queue.forEach(function (g) { g.pat -= dt / 22; });
        for (var q = queue.length - 1; q >= 0; q--) if (queue[q].pat <= 0) { if (hand && hand.g === queue[q]) setHand(null); queue.splice(q, 1); }
        tables.forEach(function (g, i) {
          if (!g) return;
          if (g.st === "menu") { g.timer -= dt; if (g.timer <= 0) { g.st = "order"; g.pat = 1; } }
          else if (g.st === "eat") { g.timer -= dt; if (g.timer <= 0) { g.st = "pay"; g.pat = 1; } }
          else if (g.st === "order" || g.st === "wait" || g.st === "pay") { g.pat -= dt / (g.st === "wait" ? 26 : 18); if (g.pat <= 0) { tables[i] = null; if (hand && hand.g === g) setHand(null); kitchen = kitchen.filter(function (k) { return k.g !== g; }); } }
        });
        kitchen.forEach(function (k) { if (!k.ready) { k.t -= dt; if (k.t <= 0) k.ready = true; } });
        render();
        raf = requestAnimationFrame(frame);
      }
      t = api.timer(time, function () { alive = false; api.lose("Closing time! You made $" + cash + " of $" + goal + ". Open up again?"); });
      render(); raf = requestAnimationFrame(frame);
      el._test = { addCash: function (v) { cash += v; if (cash >= goal) { alive = false; t.stop(); api.win(); } }, tables: tables, queue: queue, kitchen: kitchen };
    }
    return function () { alive = false; cancelAnimationFrame(raf); if (t) t.stop(); };
  };

  /* ============================================================
     Passport control — the final guess
     ============================================================ */
  Games.final = function (el, api) {
    var S = window.SITE;
    el.innerHTML =
      '<div class="final card">' +
        '<div class="final__dog">' + DOG + "</div>" +
        '<p class="final__speech">So. What do you think your big present is?</p>' +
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
      if (r.ok) { fb.textContent = "Yes!"; fb.classList.add("is-good"); api.sfx("win"); setTimeout(api.win, 600); return; }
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
