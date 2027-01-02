(function () {
  "use strict";

  var S = window.SITE, A = window.GameArt, Wd = window.World;
  var icon = A.icon, esc = A.esc;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function get(path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, S); }
  function sfx(k) { try { BirthdaySong.sfx(k); } catch (e) {} }
  function shortName(c) { return c.name.replace(/^The /, ""); }
  Wd.injectDefs();

  /* ============================================================
     Progress starts fresh on every page load (add ?keep to resume) ·
     ?skip skips the code ·
     ?unlock opens every level (handy while you're editing)
     ============================================================ */
  var STORE = "rose21-game-v3";
  function fresh() {
    return { character: null, dogName: null, done: [], clues: [], gifts: [], wrong: 0, knowsAnswer: false,
             eggs: [], unread: 0, best: {}, seen: [], levelsSeen: [] };
  }
  if (!params.has("keep")) { try { localStorage.removeItem(STORE); } catch (e) {} }
  var state = (function () {
    try { var s = JSON.parse(localStorage.getItem(STORE)); if (s) return Object.assign(fresh(), s); } catch (e) {}
    return fresh();
  })();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }
  var unlockAll = params.has("unlock");

  var NODES = [];
  S.levels.forEach(function (lv, li) {
    lv.nodes.forEach(function (n, ni) {
      NODES.push(Object.assign({}, n, { id: (li + 1) + "-" + (ni + 1), level: li, index: NODES.length }));
    });
  });
  function isDone(n) { return state.done.indexOf(n.id) !== -1; }
  function isOpen(n) { return unlockAll || n.index === 0 || isDone(NODES[n.index - 1]); }
  function allDone() { return NODES.every(isDone); }
  function currentNode() {
    for (var i = 0; i < NODES.length; i++) if (!isDone(NODES[i])) return NODES[i];
    return NODES[NODES.length - 1];
  }
  function levelOpen(li) { return isOpen(NODES.filter(function (n) { return n.level === li; })[0]); }
  function stars() { return NODES.filter(function (n) { return n.boss && isDone(n); }).length; }
  function character() { return S.characters.filter(function (c) { return c.id === state.character; })[0] || S.characters[0]; }
  function dogName() { return state.dogName || S.dog.defaultName; }
  var CLUE_IDS = Object.keys(S.clues);

  /* Golden eggs: some in the garden, some inside games */
  var WORLD_EGGS = [
    { id: "w1", after: 0, dx: 135, y: 650 }, { id: "w2", after: 2, dx: -128, y: 452 },
    { id: "w3", after: 4, dx: 180, y: 300 }, { id: "w4", after: 6, dx: 126, y: 654 },
    { id: "w5", after: 10, dx: -178, y: 470 }, { id: "w6", after: 12, dx: 140, y: 652 }
  ];
  var ZONE_EGGS = NODES.filter(function (n) { return n.egg; }).map(function (n) { return "z-" + n.id; });
  var EGG_TOTAL = WORLD_EGGS.length + ZONE_EGGS.length;
  function hasEgg(id) { return state.eggs.indexOf(id) !== -1; }

  function score() {
    var s = 0;
    Object.keys(state.best).forEach(function (k) { s += state.best[k]; });
    return s + state.eggs.length * S.eggs.points;
  }

  /* ---------- Placeholders for missing pictures ---------- */
  function toPlaceholder(img) {
    if (img.hasAttribute("data-hide-on-error")) { img.remove(); return; }
    var parts = (img.getAttribute("data-ph") || "Photo").split(" · ");
    var ph = document.createElement("div");
    ph.className = "ph";
    ph.innerHTML = "<span>" + parts[0] + "</span>" + (parts[1] ? "<small>" + parts[1] + "</small>" : "");
    img.replaceWith(ph);
  }
  document.addEventListener("error", function (e) { if (e.target.tagName === "IMG") toPlaceholder(e.target); }, true);

  $$("[data-text]").forEach(function (el) { el.textContent = get(el.getAttribute("data-text")) || ""; });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ============================================================
     Screens
     ============================================================ */
  function show(id) {
    $$(".screen").forEach(function (s) { s.classList.toggle("is-active", s.id === id); });
    document.body.setAttribute("data-screen", id);
    window.scrollTo(0, 0);
    if (id === "intro") typeIntro();
    if (id === "game") {
      refreshHud();
      requestAnimationFrame(function () { renderWorld(); placeToken(here(), false); scrollToToken(false, here()); });
    }
  }
  /* The first screen types itself out, as if she's reading along */
  var typed = false;
  function typeIntro() {
    if (typed) return; typed = true;
    var els = $$("#intro [data-type]"), go = $(".intro__go"), sc = $("#intro .scroll");
    go.classList.add("is-waiting");
    els.forEach(function (el) { el.textContent = ""; });
    var k = 0, ticks = 0;
    sc.classList.remove("is-open"); void sc.offsetWidth;
    setTimeout(function () { sfx("unroll"); sc.classList.add("is-open"); }, 350);
    setTimeout(function () { sfx("magic"); next(); }, reduceMotion ? 400 : 1700);
    function next() {
      if (k >= els.length) { go.classList.remove("is-waiting"); return; }
      var el = els[k++], text = get(el.getAttribute("data-type")) || "", i = 0;
      if (reduceMotion) { el.textContent = text; return next(); }
      el.classList.add("is-typing");
      (function step() {
        i++;
        el.textContent = text.slice(0, i);
        if (i < text.length) {
          var ch = text[i - 1];
          if (ch !== " " && ++ticks % 2 === 0) sfx("tick");
          return setTimeout(step, /[.!?]/.test(ch) ? 320 : ch === "," ? 160 : 38);
        }
        el.classList.remove("is-typing");
        if (k >= els.length) sfx("sparkle");
        setTimeout(next, 450);
      })();
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (b) { sfx("tap"); show(b.getAttribute("data-go")); }
  });

  /* ============================================================
     Gate: countdown + secret code
     ============================================================ */
  var gateForm = $(".gate__form"), gateInput = $("#code"), gateMsg = $(".gate__msg");
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }
  var codes = S.codes.map(norm);
  var target = Date.parse(S.countdown.unlockAt);
  var cdTimer = null;
  function tick() {
    var diff = Math.max(0, target - Date.now()), s = Math.floor(diff / 1000);
    $('[data-cd="d"]').textContent = pad(Math.floor(s / 86400));
    $('[data-cd="h"]').textContent = pad(Math.floor(s / 3600) % 24);
    $('[data-cd="m"]').textContent = pad(Math.floor(s / 60) % 60);
    $('[data-cd="s"]').textContent = pad(s % 60);
    if (diff <= 0) {
      clearInterval(cdTimer);
      $(".countdown__label").textContent = "It's time. Happy birthday!";
      gateInput.disabled = false; $("button", gateForm).disabled = false;
      gateMsg.textContent = ""; gateInput.focus();
    }
  }
  if (S.countdown.enabled && Date.now() < target) {
    $(".countdown").hidden = false;
    gateInput.disabled = true;
    $("button", gateForm).disabled = true;
    gateMsg.textContent = "Patience, player. The code works from midnight.";
    cdTimer = setInterval(tick, 1000);
    tick();
  }
  gateForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (gateInput.disabled) return;
    if (codes.indexOf(norm(gateInput.value)) !== -1) { enter(true); return; }
    gateForm.classList.remove("is-wrong"); void gateForm.offsetWidth; gateForm.classList.add("is-wrong");
    gateMsg.textContent = gateInput.value.trim() ? "Wrong code. Try again." : "You'll need the code.";
    sfx("wrong");
  });

  function enter(withSong) {
    if (withSong) BirthdaySong.unlock();
    if (state.character) {
      show("game");
      setTimeout(function () { toast("Welcome back, " + shortName(character()) + "!"); afterReturn(); }, 700);
    } else {
      show("intro");
      Confetti.burst(reduceMotion ? 0 : 140);
    }
    if (withSong) setTimeout(playSong, 500);
  }

  /* ============================================================
     Happy Birthday, with lyrics on the intro screen
     ============================================================ */
  var soundBtn = $(".hud__sound"), lyric = $(".intro__lyric");
  var LYRICS = ["Happy birthday to you ♪", "Happy birthday to you ♪", "Happy birthday, dear " + S.name + " ♪", "Happy birthday to you ♪"];
  function updateSound() { soundBtn.classList.toggle("is-playing", BirthdaySong.isPlaying()); }
  function playSong() {
    BirthdaySong.play({
      onLine: function (i) { lyric.classList.remove("is-on"); void lyric.offsetWidth; lyric.textContent = LYRICS[i]; lyric.classList.add("is-on"); },
      onEnd: function () { lyric.classList.remove("is-on"); updateSound(); }
    });
    updateSound();
  }
  soundBtn.addEventListener("click", function () {
    BirthdaySong.unlock();
    if (BirthdaySong.isPlaying()) BirthdaySong.stop(); else playSong();
    updateSound();
  });

  /* ============================================================
     Character select: full-body, and each one has a move
     ============================================================ */
  var charsEl = $(".chars"), goBtn = $(".select__go"), picked = null;
  var LADDER = (function () {
    var rope = function (x) { return '<path d="M' + x + ' -60V236" stroke="#b98a55" stroke-width="4.5" stroke-linecap="round"/><path d="M' + x + ' -60V236" stroke="#8a5f33" stroke-width="4.5" stroke-dasharray="2 5" opacity=".55"/>'; };
    var rungs = "";
    for (var y = 228; y > -60; y -= 47) rungs += '<rect x="12" y="' + (y - 3) + '" width="94" height="7" rx="3.5" fill="#c99a62" stroke="#8a5f33" stroke-width="1.2"/>';
    return '<svg class="fig__ladder" viewBox="0 0 122 232" aria-hidden="true">' + rungs + rope(19) + rope(99) + "</svg>";
  })();
  charsEl.style.setProperty("--count", S.characters.length);
  charsEl.innerHTML = S.characters.map(function (c) {
    return '<button class="char" type="button" role="radio" aria-checked="false" data-id="' + c.id + '" data-motion="' + (c.motion || "hop") + '">' +
      '<span class="char__stage"><span class="char__glow"></span>' + (c.motion === "climb" ? Wd.figureHTML(c).replace('<span class="fig">', '<span class="fig">' + LADDER) : Wd.figureHTML(c)) + "</span>" +
      '<span class="char__name">' + c.name + "</span>" +
      "</button>";
  }).join("");
  $$(".char", charsEl).forEach(function (b) {
    function move() { b.classList.toggle("is-moving", false); void b.offsetWidth; b.classList.toggle("is-moving", true); }
    b.addEventListener("mouseenter", move);
    b.addEventListener("focus", move);
    b.addEventListener("click", function () {
      picked = b.getAttribute("data-id");
      $$(".char", charsEl).forEach(function (x) {
        x.classList.toggle("is-on", x === b);
        x.classList.remove("is-moving");
        x.setAttribute("aria-checked", String(x === b));
      });
      void b.offsetWidth;
      b.classList.add("is-moving");
      var c = S.characters.filter(function (x) { return x.id === picked; })[0];
      goBtn.disabled = false;
      goBtn.textContent = "Play";
      sfx("good");
    });
  });
  goBtn.addEventListener("click", function () {
    if (!picked) return;
    state.character = picked; save();
    sfx("win");
    show("game");
    setTimeout(afterReturn, 900);
  });

  /* ============================================================
     The garden: a sideways world, 700 units tall, scaled to fit
     ============================================================ */
  var worldEl = $("#world"), track = $(".world__track"), scene = $(".world__scene");
  var WH = Wd.H;

  function smooth(p) {
    function r(v) { return Math.round(v * 10) / 10; }
    var d = "M" + p[0][0] + " " + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      d += "C" + r(p1[0] + (p2[0] - p0[0]) / 6) + " " + r(p1[1] + (p2[1] - p0[1]) / 6) + " " + r(p2[0] - (p3[0] - p1[0]) / 6) + " " + r(p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + " " + p2[1];
    }
    return d;
  }
  var LAY = (function () {
    var x = 330, levels = [], pos = {}, pts = [[-60, 592]];
    S.levels.forEach(function (lv, li) {
      var gate = x;
      pts.push([gate, 592]);
      x += 250;
      NODES.filter(function (n) { return n.level === li; }).forEach(function (n) {
        var y = n.boss ? 536 : Math.round(540 + 42 * Math.sin(n.index * 1.35));
        pos[n.id] = { x: x, y: y };
        pts.push([x, y]);
        x += n.boss ? 330 : 255;
      });
      levels.push({ gate: gate, x0: gate - 160, x1: x });
      x += 40;
    });
    var W = x + 720;
    pts.push([W + 60, 588]);
    return { W: W, levels: levels, pos: pos, path: smooth(pts), nodeXs: NODES.map(function (n) { return pos[n.id].x; }), fountainX: pos["1-1"].x + 127 };
  })();

  var TYPE_ICON = { memory: "photo", video: "play", letter: "letter", paint: "brush", quiz: "quiz", scramble: "letters", snakes: "ladder", simon: "pattern", match: "cards", catch: "bills", final: "gift", farm: "sprout", shooter: "target", guess: "note", race: "race", blocks: "pick", whatwas: "play", cakes: "cake", origami: "boat", mines: "bomb", sus: "sus", diner: "diner" };
  var GIFT_ICON = { shoes: "shoe", dress: "dress", trip: "plane" };
  var FEATURE_NAMES = { lotus: "a lotus pond", red: "a string of red lanterns", phin: "a little coffee stall", pho: "a noodle cart", blue: "a little blue pond", shell: "a patch of sand", sun: "that big sun", star: "a red flag with a yellow star" };

  var sceneKey = null, sceneArt = null, bfHTML = null, newFeatures = [], scale = 1;

  function butterflies() {
    if (bfHTML) return bfHTML;
    var h = "";
    for (var i = 0; i < 24; i++) {
      var x = 120 + (LAY.W - 240) * ((i + Math.random() * .8) / 24), y = 150 + Math.random() * 250;
      h += '<div class="bfly" style="left:' + Math.round(x) + "px;top:" + Math.round(y) + 'px"><div class="bfly__fly" style="offset-path:path(\'' + Wd.flightPath(i * 31 + 7) + "');animation-duration:" + (14 + Math.random() * 12).toFixed(1) + "s;animation-delay:-" + (Math.random() * 20).toFixed(1) + 's">' + Wd.butterfly(i) + "</div></div>";
    }
    for (var j = 0; j < 46; j++) {
      var fx2 = Math.round(80 + (LAY.W - 160) * Math.random()), fy2 = Math.round(300 + Math.random() * 360);
      h += '<i class="mote" style="left:' + fx2 + "px;top:" + fy2 + "px;animation-duration:" + (5 + Math.random() * 6).toFixed(1) + "s," + (2 + Math.random() * 3).toFixed(1) + "s;animation-delay:-" + (Math.random() * 8).toFixed(1) + 's"></i>';
    }
    return (bfHTML = h);
  }

  function renderWorld() {
    var revealed = S.levels.map(function (_, li) { return levelOpen(li); });
    var key = revealed.join(",");
    if (key !== sceneKey) {
      sceneArt = Wd.scenery({ W: LAY.W, levels: LAY.levels.map(function (l, i) { return Object.assign({ revealed: revealed[i] }, l); }), path: LAY.path, nodeXs: LAY.nodeXs, fountainX: LAY.fountainX });
      sceneKey = key;
    }
    var W = LAY.W, cur = currentNode(), h = "";
    h += '<svg class="world__bg" viewBox="0 0 ' + W + " " + WH + '" width="' + W + '" height="' + WH + '" aria-hidden="true">' + sceneArt.bg + "</svg>";

    // Vietnam creeping in, one clue at a time
    newFeatures = [];
    h += '<div class="world__features">';
    state.clues.forEach(function (c) {
      var f = Wd.feature(c), anchor = NODES.filter(function (n) { return n.clue === c; })[0];
      if (!f || !anchor) return;
      var p = LAY.pos[anchor.id], isNew = state.seen.indexOf(c) === -1;
      if (isNew) newFeatures.push(c);
      h += '<div class="feature feature--' + c + " " + f.cls + (isNew ? " is-new" : "") + '" style="left:' + (p.x + f.dx) + "px;top:" + (f.y - f.h) + "px;width:" + f.w + "px;height:" + f.h + 'px">' + f.svg + "</div>";
    });
    h += "</div>";

    // Level nodes
    h += '<div class="world__nodes">';
    NODES.forEach(function (n) {
      var p = LAY.pos[n.id], open = isOpen(n), done = isDone(n), now = n === cur && !done;
      var cls = "node node--" + n.type + (n.boss ? " is-boss" : "") + (done ? " is-done" : open ? " is-open" : " is-locked") + (now ? " is-current" : "");
      var ico = done ? icon("check") : !open ? icon("lock") : n.boss && n.gift ? icon(GIFT_ICON[n.gift] || "gift") : icon(n.type === "guess" && n.kind === "trend" ? "trend" : TYPE_ICON[n.type] || "star");
      h += '<button class="' + cls + '" type="button" data-node="' + n.index + '" style="left:' + p.x + "px;top:" + p.y + 'px" aria-label="' + esc(n.title) + (open ? "" : " (locked)") + '">' +
        '<span class="node__orb">' + ico + "</span>" +
        '<span class="node__label">' + (n.boss ? "<em>★ Boss level</em>" : "") + esc(n.title) + (state.best[n.id] ? '<small>Best ' + state.best[n.id] + "</small>" : "") + "</span>" +
      "</button>";
    });
    h += "</div>";

    // Golden eggs tucked into the garden
    h += '<div class="world__eggs">';
    WORLD_EGGS.forEach(function (e) {
      var anchor = NODES[e.after];
      if (hasEgg(e.id) || !isOpen(anchor)) return;
      var p = LAY.pos[anchor.id];
      h += '<button class="wegg" type="button" data-egg="' + e.id + '" style="left:' + (p.x + e.dx) + "px;top:" + e.y + 'px" aria-label="A note from Debi Debi">' + Wd.EGG + "</button>";
    });
    h += "</div>";

    h += '<div class="token"><span class="token__me">' + Wd.figureHTML(character()) + '</span><span class="token__dog"' + (state.dogName ? "" : " hidden") + ">" + A.DOG + "</span></div>";
    h += '<svg class="world__fg" viewBox="0 0 ' + W + " " + WH + '" width="' + W + '" height="' + WH + '" aria-hidden="true">' + sceneArt.fg + "</svg>";
    h += '<div class="world__bfs" aria-hidden="true">' + butterflies() + "</div>";

    if (!unlockAll) {
      var hidden = revealed.indexOf(false);
      if (hidden !== -1) {
        var fx = LAY.levels[hidden].gate - 260;
        h += '<div class="fog" style="left:' + fx + "px;width:" + (W - fx + 40) + 'px"><p class="fog__label">The garden keeps going…<small>Finish this part to find out what\'s next.</small></p></div>';
      }
    }
    scene.innerHTML = h;
    scene.style.width = W + "px";
    scene.style.height = WH + "px";
    applyScale();
    if (newFeatures.length) { state.seen = state.seen.concat(newFeatures); save(); }
  }

  function applyScale() {
    scale = worldEl.clientHeight / WH || 1;
    scene.style.transform = "scale(" + scale + ")";
    track.style.width = Math.ceil(LAY.W * scale) + "px";
    track.style.height = Math.floor(WH * scale) + "px";
  }
  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { if ($("#game").classList.contains("is-active")) { applyScale(); scrollToToken(false); } }, 120);
  });

  var at = 0;   // the node the token is standing on
  function here() { return NODES[at]; }
  function placeToken(n, animate) {
    var tk = $(".token", scene);
    if (!tk) return;
    var p = LAY.pos[n.id];
    tk.classList.toggle("no-anim", !animate);
    tk.classList.toggle("is-walking", !!animate);
    tk.style.left = (p.x - (n.boss ? 104 : 92)) + "px";
    tk.style.top = (p.y + 38) + "px";
    if (animate) setTimeout(function () { tk.classList.remove("is-walking"); }, 1500);
  }
  function scrollToToken(smoothly, n) {
    var p = LAY.pos[(n || currentNode()).id];
    var left = p.x * scale - worldEl.clientWidth * 0.42;
    worldEl.scrollTo({ left: Math.max(0, left), behavior: smoothly && !reduceMotion ? "smooth" : "auto" });
  }

  // Scrolling: wheel goes sideways, and you can drag with a mouse
  var drag = null, suppressClick = false;
  worldEl.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { worldEl.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });
  worldEl.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, sl: worldEl.scrollLeft, moved: false };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) { drag.moved = true; worldEl.classList.add("is-dragging"); }
    if (drag.moved) worldEl.scrollLeft = drag.sl - dx;
  });
  window.addEventListener("pointerup", function () {
    if (drag && drag.moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 60); }
    drag = null; worldEl.classList.remove("is-dragging");
  });
  worldEl.addEventListener("scroll", function () { if (worldEl.scrollLeft > 40) $(".scroll-hint").classList.remove("is-on"); }, { passive: true });

  scene.addEventListener("click", function (e) {
    if (suppressClick) return;
    var egg = e.target.closest(".wegg");
    if (egg) { collectEgg(egg.getAttribute("data-egg"), egg, true); egg.classList.add("is-found"); setTimeout(function () { egg.remove(); }, 500); return; }
    var b = e.target.closest(".node");
    if (!b) return;
    var n = NODES[Number(b.getAttribute("data-node"))];
    if (!isOpen(n)) {
      b.classList.remove("is-shake"); void b.offsetWidth; b.classList.add("is-shake");
      sfx("wrong");
      bubble("That one's locked. Finish the glowing one first!");
      return;
    }
    if (n.index !== at) {
      if (n.index === at + 1) { walk(1, function () { sfx("tap"); openStage(n, b.querySelector(".node__orb")); }); return; }
      b.classList.remove("is-shake"); void b.offsetWidth; b.classList.add("is-shake");
      bubble("Walk there first. Use the arrow keys.");
      return;
    }
    sfx("tap");
    openStage(n, b.querySelector(".node__orb"));
  });

  /* Walking: right arrow to the next stop, left arrow back, Enter to go in */
  var walking = false;
  function walk(dir, then) {
    if (walking || returning || !stage.hidden || $(".pee.is-on") || document.querySelector("dialog[open]")) return;
    var to = at + dir;
    if (to < 0 || to >= NODES.length) return;
    if (dir > 0 && !isOpen(NODES[to])) { bubble("Finish this one first!"); sfx("wrong"); return; }
    walking = true; at = to; sfx("tap");
    placeToken(here(), true); scrollToToken(true, here());
    setTimeout(function () {
      walking = false;
      if (dir > 0 && peeDue()) { pendingPee = false; peeBreak().then(function () { if (then) then(); }); return; }
      if (then) then(); else if (!isDone(here())) bubble(tipFor(here()));
    }, 1400);
  }
  document.addEventListener("keydown", function (e) {
    if (!$("#game").classList.contains("is-active") || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight") { e.preventDefault(); walk(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); walk(-1); }
    else if (e.key === "Enter" && stage.hidden && !walking && !document.querySelector("dialog[open]") && !$(".pee.is-on")) {
      var b = scene.querySelector('.node[data-node="' + at + '"]'); if (b) { e.preventDefault(); sfx("tap"); openStage(here(), b.querySelector(".node__orb")); }
    }
  });
  $(".walkpad__l").addEventListener("click", function () { walk(-1); });
  $(".walkpad__r").addEventListener("click", function () { walk(1); });
  $(".walkpad__go").addEventListener("click", function () {
    var b = scene.querySelector('.node[data-node="' + at + '"]'); if (b && !walking) { sfx("tap"); openStage(here(), b.querySelector(".node__orb")); }
  });

  var TIPS = {
    memory: "A memory! Tap it to take a look.",
    video: "Ooh, a video. Press play!",
    letter: "There's a letter here for you.",
    paint: "Press Enter, or click the circle, to go in.",
    quiz: "Pop quiz time. I believe in you!",
    guess: "Name that song! Show me what you've got.",
    meme: "Guess the meme. You're chronically online, this is your moment.",
    trend: "Trends! You're chronically online, this is your moment.",
    scramble: "Words! Be quick, the clock's ticking.",
    snakes: "Snakes & ladders? I'm totally going to win.",
    farm: "Garden Town! Plant, harvest, deliver. Go go go.",
    simon: "Watch closely, then copy me.",
    match: "Boss level! Beat the clock to win your first prize.",
    shooter: "Boss level! Lock and load. Every round counts.",
    race: "A race! Arrow keys or the buttons. Don't let the dog win.",
    blocks: "Block Quest! Dig for diamonds. Stay away from the lava.",
    whatwas: "A clip from the vault. Do you remember what this was about?",
    cakes: "Boss level! The palace bakery is open.",
    origami: "Grandma's paper boat.",
    mines: "Careful where you step. Bombs everywhere.",
    sus: "Something's sus on the ship. Do your tasks, then find the impostor.",
    diner: "Lunch rush at the diner. Keep the guests happy!",
    catch: "Catch the good stuff, dodge the bills.",
    final: "Last one. What do you think your big present is?"
  };
  function tipFor(n) { return TIPS[n.type === "guess" && n.kind === "meme" ? "meme" : n.type]; }
  var bubbleTimer;
  function bubble(text, ms) {
    var b = $(".bubble");
    if (!text) { b.classList.remove("is-on"); return; }
    b.innerHTML = text;
    b.classList.add("is-on");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { b.classList.remove("is-on"); }, ms || 7000);
  }

  /* ============================================================
     HUD
     ============================================================ */
  var shownScore = null;
  function refreshHud() {
    var c = character();
    $(".hud__avatar").innerHTML = A.avatarInner(c);
    $(".hud__name").textContent = shortName(c);
    var sc = score(), el = $(".hud__score b");
    if (shownScore !== null && sc !== shownScore && !reduceMotion) countUp(el, shownScore, sc); else el.textContent = sc.toLocaleString();
    shownScore = sc;
    var st = stars(), starsBtn = $(".hud__stars");
    starsBtn.hidden = st === 0 && !state.gifts.length;
    starsBtn.innerHTML = [0, 1, 2].map(function (i) { return '<span class="hud__star' + (i < st ? " is-won" : "") + '">' + icon("star") + "</span>"; }).join("");
    $(".hud__eggs-count").textContent = state.eggs.length + "/" + EGG_TOTAL;
    $(".hud__eggs").classList.toggle("has-unread", state.unread > 0);
    $(".hud__bag-count").textContent = state.clues.length;
    checkVault();
  }
  function countUp(el, from, to) {
    var t0 = performance.now();
    (function step(t) {
      var f = Math.min(1, (t - t0) / 900);
      el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - f, 3))).toLocaleString();
      if (f < 1) requestAnimationFrame(step);
    })(t0);
  }
  function floatPoints(pts, near) {
    var r = (near || $(".hud__score")).getBoundingClientRect();
    var f = document.createElement("span");
    f.className = "float-pts";
    f.textContent = "+" + pts;
    f.style.left = (r.left + r.width / 2) + "px";
    f.style.top = (r.top + r.height / 2) + "px";
    document.body.appendChild(f);
    setTimeout(function () { f.remove(); }, 1400);
  }

  /* ============================================================
     Zones: every game is its own full-screen world
     ============================================================ */
  var ZONES = {
    memory: "Memory Lane", video: "The Cinema", letter: "The Writing Desk", paint: "The Studio", song: "The Stage", trend: "The Feed",
    quiz: "The Quiz Show", match: "The Card Room", snakes: "The Game Room", farm: "Garden Town", shooter: "The Firing Range", race: "The Racetrack", blocks: "The Mines", whatwas: "The Screening Room", cakes: "The Palace Bakery", origami: "Grandma's Table", mines: "Bomb Squad", sus: "The Space Station", diner: "Rosie's Diner",
    "catch": "The Real World", final: "Passport Control", scramble: "The Word Lab", simon: "The Light Room"
  };
  function zoneKey(n) { return n.type === "guess" ? (n.kind === "trend" ? "trend" : "song") : n.type; }

  var stage = $("#stage"), stageBody = $(".stage__body"), stageTimer = $(".stage__timer");
  var cleanup = null, activeTimer = null, eggTimer = null, lastOrigin = null;

  function makeTimer(sec, onEnd) {
    stopTimer();
    var left = sec, el = $("span", stageTimer);
    stageTimer.hidden = false;
    el.textContent = left;
    stageTimer.classList.remove("is-low");
    var iv = setInterval(function () {
      left--;
      el.textContent = Math.max(0, left);
      stageTimer.classList.toggle("is-low", left <= 10);
      if (left <= 5 && left > 0) sfx("tap");
      if (left <= 0) { clearInterval(iv); activeTimer = null; onEnd(); }
    }, 1000);
    activeTimer = { stop: function () { clearInterval(iv); stageTimer.classList.remove("is-low"); }, left: function () { return Math.max(0, left); } };
    return activeTimer;
  }
  function stopTimer() { if (activeTimer) { activeTimer.stop(); activeTimer = null; } }

  function openStage(n, origin) {
    var r = origin ? origin.getBoundingClientRect() : null;
    lastOrigin = r ? { x: Math.max(0, Math.min(innerWidth, r.left + r.width / 2)), y: Math.max(0, Math.min(innerHeight, r.top + r.height / 2)) } : null;
    stage.style.setProperty("--wx", lastOrigin ? lastOrigin.x + "px" : "50%");
    stage.style.setProperty("--wy", lastOrigin ? lastOrigin.y + "px" : "50%");
    var z = zoneKey(n);
    stage.setAttribute("data-zone", z);
    $(".zone-title b", stage).textContent = ZONES[z] || n.title;
    $(".zone-title small", stage).textContent = n.boss ? "Boss level" : "Entering";
    $(".stage__title").textContent = n.title;
    stage.classList.remove("is-entered", "is-on");
    stage.hidden = false;
    document.body.classList.add("is-staged");
    void stage.offsetWidth;
    stage.classList.add("is-on");
    sfx("whoosh");
    bubble("");
    mount(n);
    setTimeout(function () { stage.classList.add("is-entered"); }, reduceMotion ? 0 : 1050);
  }
  /* TEMPORARY: "Next" skips the current activity while Debi Debi reviews. Delete before the birthday. */
  if ($(".devnext")) $(".devnext").addEventListener("click", function () { var n = stageNode; if (n && stageApi) { stopTimer(); stageApi.win(); } });
  var stageNode = null, stageApi = null;
  function mount(n) {
    teardown();
    stageBody.innerHTML = "";
    stageBody.scrollTop = 0;
    var box = document.createElement("div");
    box.className = "stage__inner stage__inner--" + n.type;
    stageBody.appendChild(box);
    var api = {
      node: n, character: character(), dogName: dogName(), clueCount: state.clues.length, best: state.best[n.id] || 0,
      sfx: sfx, judge: judge, openBag: openBag,
      timer: makeTimer,
      win: function () {
        if (api.won) return; api.won = true;
        if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
        var left = activeTimer ? activeTimer.left() : 0;
        stopTimer();
        complete(n, (n.boss ? 300 : 100) + left * 10);
      },
      lose: function (msg) { stopTimer(); showLose(n, msg); }
    };
    var fn = window.Games[n.type];
    stageNode = n; stageApi = api;
    cleanup = fn ? fn(box, api) : null;
    box._api = api;
    if (n.egg && !hasEgg("z-" + n.id)) eggTimer = setTimeout(function () { spawnZoneEgg(n); }, 4500 + Math.random() * 7000);
  }
  function teardown() {
    stopTimer();
    clearTimeout(eggTimer);
    $$(".zegg", stage).forEach(function (e) { e.remove(); });
    stageTimer.hidden = true;
    if (typeof cleanup === "function") cleanup();
    cleanup = null;
  }
  function closeStage(then) {
    teardown();
    if (lastOrigin) { stage.style.setProperty("--wx", lastOrigin.x + "px"); stage.style.setProperty("--wy", lastOrigin.y + "px"); }
    stage.classList.remove("is-on", "is-entered");
    document.body.classList.remove("is-staged");
    setTimeout(function () { stage.hidden = true; stageBody.innerHTML = ""; if (then) then(); }, reduceMotion ? 50 : 620);
  }
  $(".stage__back").addEventListener("click", function () {
    sfx("tap");
    closeStage(function () { renderWorld(); placeToken(here(), false); afterReturn(); });
  });

  function showLose(n, msg) {
    if (typeof cleanup === "function") cleanup();
    cleanup = null;
    stageTimer.hidden = true;
    sfx("wrong");
    stageBody.innerHTML =
      '<div class="stage__inner"><div class="lose card">' +
        '<p class="kicker">Not this time</p>' +
        '<h3 class="lose__title">' + esc(msg || "Try again?") + "</h3>" +
        '<p class="sub">Nobody said adulthood would be easy. Your prize is still waiting.</p>' +
        '<div class="lose__btns"><button class="btn btn--lg" type="button" data-retry>Try again</button>' +
        '<button class="btn btn--ghost" type="button" data-leave>Back to the garden</button></div>' +
      "</div></div>";
    $("[data-retry]", stageBody).addEventListener("click", function () { sfx("tap"); mount(n); });
    $("[data-leave]", stageBody).addEventListener("click", function () { closeStage(function () { renderWorld(); placeToken(here(), false); afterReturn(); }); });
  }

  /* ---------- Golden eggs ---------- */
  function spawnZoneEgg(n) {
    if (stage.hidden || hasEgg("z-" + n.id)) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "zegg";
    b.setAttribute("aria-label", "A note from Debi Debi");
    b.innerHTML = Wd.EGG;
    var side = Math.random();
    b.style.left = (side < .5 ? 3 + Math.random() * 10 : 84 + Math.random() * 10) + "%";
    b.style.top = (22 + Math.random() * 58) + "%";
    b.addEventListener("click", function () {
      collectEgg("z-" + n.id, b, false);
      b.classList.add("is-found");
      setTimeout(function () { b.remove(); }, 500);
    });
    stage.appendChild(b);
    sfx("coin");
  }
  function collectEgg(id, el, showNow) {
    if (hasEgg(id)) return;
    state.eggs.push(id);
    sfx("coin");
    floatPoints(S.eggs.points, el);
    Confetti.burst(reduceMotion ? 0 : 30);
    if (showNow) { save(); refreshHud(); showEggNote(state.eggs.length - 1); }
    else {
      state.unread++; save(); refreshHud();
      toast("You found a note from " + S.eggs.from + "! Read it back in the garden.");
    }
  }
  function eggNote(k) { return S.eggs.notes[k] || "Another one! You're unstoppable."; }
  function noteHTML(t) { return /^icon:/.test(t) ? '<span class="note-pic">' + icon(t.slice(5)) + "</span>" : esc(t); }
  function showEggNote(k) {
    return reward({
      art: Wd.EGG, artClass: "modal__art--egg",
      kicker: "Note " + (k + 1) + " of " + EGG_TOTAL,
      title: "A note from " + S.eggs.from,
      text: noteHTML(eggNote(k)),
      extra: '<p class="egg-points">+' + S.eggs.points + " points</p>",
      button: "Thanks, " + S.eggs.from
    });
  }
  var eggsDlg = $("#eggs");
  $(".hud__eggs").addEventListener("click", function () {
    sfx("tap");
    var n = state.eggs.length;
    state.unread = 0; save(); refreshHud();
    $(".eggs__intro", eggsDlg).textContent = n
      ? S.eggs.from + " has left notes all around. You've found " + n + " of " + EGG_TOTAL + ". Some are tucked into the garden, some pop up inside the games."
      : S.eggs.from + " has left notes all around. Find them! Some are tucked into the garden, some pop up inside the games.";
    $(".eggs__list", eggsDlg).innerHTML = state.eggs.map(function (_, k) {
      return '<li class="eggs__item"><span class="eggs__ico">' + Wd.EGG + "</span><span><b>Note " + (k + 1) + "</b><em>" + noteHTML(eggNote(k)) + "</em></span></li>";
    }).join("") + (n < EGG_TOTAL ? '<li class="eggs__item is-missing"><span class="eggs__ico">?</span><span><b>' + (EGG_TOTAL - n) + " still hidden</b><em>Keep looking.</em></span></li>" : "");
    eggsDlg.showModal();
  });


  /* ============================================================
     The Vault: funny clips unlocked by wins and golden eggs
     ============================================================ */
  var V = S.vault, vaultDlg = $("#vault"), vaultAt = -1, vaultPrevSeen = 0;
  function vaultOpen() { return Math.min(V.clips.length, V.perUnlock * (state.done.length + state.eggs.length)); }
  function clipSrc(c, ext) { return "videos/clips/" + c.id + "." + ext; }
  function checkVault() {
    var n = vaultOpen(), known = state.vaultKnown || 0;
    $(".hud__vault-count").textContent = n;
    $(".hud__vault").classList.toggle("has-unread", n > (state.vaultSeen || 0));
    if (n > known) {
      state.vaultKnown = n; save();
      if (false) setTimeout(function () { toast((n - known) + " new clips unlocked in " + V.title + "!"); }, 900);
    }
  }
  function vaultIntroIfNew() {
    if (state.vaultIntro || vaultOpen() === 0) return null;
    state.vaultIntro = true; save();
    return reward({
      art: '<span class="vault-art">' + icon("play") + "</span>", artClass: "modal__art--vault",
      kicker: "Special memory unlocked",
      title: "You found " + V.title,
      text: "Every game you win and every note you find unlocks more clips. Embarrassing ones. You've been warned.",
      button: "Watch now", alt: "Later"
    }).then(function (w) { if (w === "main") openVault(0); });
  }
  function renderVaultGrid() {
    var n = vaultOpen();
    $(".vault__title", vaultDlg).textContent = V.title;
    $(".vault__intro", vaultDlg).textContent = n
      ? n + " of " + V.clips.length
      : "Locked.";
    $(".vault__grid", vaultDlg).innerHTML = V.clips.map(function (c, i) {
      var open = i < n;
      return '<li><button class="vclip' + (open ? "" : " is-locked") + (open && i >= vaultPrevSeen ? " is-new" : "") + '" type="button" data-clip="' + i + '"' + (open ? "" : " disabled") + ">" +
        '<span class="vclip__img"' + (open ? ' style="background-image:url(' + clipSrc(c, "jpg") + ')"' : "") + ">" + (open ? icon("play") : icon("lock")) + "</span>" +
        (open && c.title ? '<span class="vclip__t">' + esc(c.title) + "</span>" : "") + "</button></li>";
    }).join("");
  }
  function endCaption(v, c, el) {
    el.textContent = c.endCaption || ""; el.classList.remove("is-on");
    v.ontimeupdate = c.endCaption ? function () { el.classList.toggle("is-on", v.duration && v.currentTime >= v.duration - (c.endCaptionFor || 3.5)); } : null;
  }
  function playClip(i) {
    var c = V.clips[i], n = vaultOpen(); vaultAt = i;
    var v = $(".vault__video", vaultDlg);
    endCaption(v, c, $(".vault__cap", vaultDlg));
    var vo = $(".vault__overlay", vaultDlg); vo.hidden = !c.overlay; if (c.overlay) vo.src = c.overlay;
    v.poster = clipSrc(c, "jpg"); v.src = clipSrc(c, "mp4");
    $(".vault__year", vaultDlg).textContent = c.year || "";
    $(".vault__name", vaultDlg).textContent = c.title || "";
    $(".vault__note", vaultDlg).textContent = c.note || "";
    $(".vault__prev", vaultDlg).disabled = i === 0;
    $(".vault__next", vaultDlg).disabled = i + 1 >= n;
    $(".vault__next", vaultDlg).textContent = i + 1 >= n ? (n < V.clips.length ? "Next one's locked" : "That's all of them") : "Next clip";
    $(".vault__grid-view", vaultDlg).hidden = true;
    $(".vault__player", vaultDlg).hidden = false;
    BirthdaySong.stop && BirthdaySong.stop(); updateSound();
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function showVaultGrid() {
    var v = $(".vault__video", vaultDlg); v.pause();
    renderVaultGrid();
    $(".vault__player", vaultDlg).hidden = true;
    $(".vault__grid-view", vaultDlg).hidden = false;
  }
  function openVault(playIndex) {
    sfx("tap");
    var n = vaultOpen();
    vaultPrevSeen = state.vaultSeen || 0;
    state.vaultSeen = n; save(); refreshHud();
    renderVaultGrid();
    if (typeof playIndex === "number" && playIndex < n) playClip(playIndex); else showVaultGrid();
    if (!vaultDlg.open) vaultDlg.showModal();
    // previously-unseen markers clear next time
  }
  $(".hud__vault").addEventListener("click", function () { openVault(); });
  $(".vault__grid", vaultDlg).addEventListener("click", function (e) {
    var b = e.target.closest("[data-clip]"); if (b && !b.disabled) playClip(+b.getAttribute("data-clip"));
  });
  $(".vault__back", vaultDlg).addEventListener("click", showVaultGrid);
  $(".vault__prev", vaultDlg).addEventListener("click", function () { if (vaultAt > 0) playClip(vaultAt - 1); });
  $(".vault__next", vaultDlg).addEventListener("click", function () { if (vaultAt + 1 < vaultOpen()) playClip(vaultAt + 1); });
  vaultDlg.addEventListener("close", function () { var v = $(".vault__video", vaultDlg); v.pause(); v.removeAttribute("src"); v.load(); });


  /* ---------- The dog needs to pee: watch a clip on the phone meanwhile ---------- */
  var pendingPee = false, peeEl = $(".pee");
  function peeDue() { return pendingPee && state.dogName && state.done.length >= 2 && nextUnwatched() >= 0; }
  function nextUnwatched() {
    var w = state.watched || [], ids = V.intermissions || [];
    for (var k = 0; k < ids.length; k++) {
      var i = -1; V.clips.forEach(function (c, j) { if (c.id === ids[k]) i = j; });
      if (i >= 0 && w.indexOf(i) === -1) return i;
    }
    return -1;
  }
  function peeBreak() {
    var i = nextUnwatched();
    if (i < 0 || !state.dogName) return Promise.resolve();
    return new Promise(function (resolve) {
      var c = V.clips[i], d = dogName(), first = !(state.watched && state.watched.length);
      state.watched = (state.watched || []).concat(i); save(); refreshHud();
      var say = $(".pee__say", peeEl), v = $(".phone__video", peeEl), tap = $(".phone__tap", peeEl), btn = $(".pee__btn", peeEl), tip = $(".pee__tip", peeEl);
      var timers = [];
      function later(f, ms) { timers.push(setTimeout(f, ms)); }
      function line(t) { say.classList.remove("is-on"); void say.offsetWidth; say.textContent = t; say.classList.add("is-on"); }
      $(".pee__dog", peeEl).innerHTML = A.DOG;
      $(".phone__title", peeEl).textContent = "";
      peeEl.className = "pee"; peeEl.hidden = false;
      tip.hidden = true;
      btn.textContent = "Skip";
      line("I need to pee. I need to pee.");
      try { if (BirthdaySong.isPlaying()) { BirthdaySong.stop(); updateSound(); } } catch (e) {}
      requestAnimationFrame(function () { peeEl.classList.add("is-on"); });
      later(function () { peeEl.classList.add("is-peeing"); say.classList.remove("is-on"); }, 2600);
      later(function () {
        peeEl.classList.add("has-phone");
        v.poster = clipSrc(c, "jpg"); v.src = clipSrc(c, "mp4");
        v.onloadedmetadata = function () { $(".phone", peeEl).classList.toggle("phone--land", v.videoWidth > v.videoHeight); };
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () { tap.hidden = false; });
      }, 6400);
      tap.onclick = function () { tap.hidden = true; v.play(); };
      v.onclick = function () { if (v.paused) v.play(); else v.pause(); };
      v.onended = function () { finish(true); };
      endCaption(v, c, $(".phone__cap", peeEl));
      var ov = $(".phone__overlay", peeEl); ov.hidden = !c.overlay; if (c.overlay) ov.src = c.overlay;
      var finished = false;
      function finish(natural) {
        if (finished) return; finished = true;
        peeEl.classList.remove("is-peeing"); peeEl.classList.add("is-done");
        say.classList.remove("is-on");
        btn.textContent = "Back to the garden";
      }
      btn.onclick = function () {
        if (!finished) { v.pause(); finish(false); later(close, 900); return; }
        close();
      };
      function close() {
        timers.forEach(clearTimeout);
        v.pause(); v.removeAttribute("src"); v.load();
        peeEl.classList.remove("is-on");
        setTimeout(function () { peeEl.hidden = true; peeEl.className = "pee"; $(".phone", peeEl).classList.remove("phone--land"); resolve(); }, 400);
      }
    });
  }

  /* ============================================================
     Finishing a node: the dog, clues, prizes, stars
     ============================================================ */
  var rewardEl = $("#reward");
  function reward(o) {
    return new Promise(function (resolve) {
      var art = $(".modal__art", rewardEl);
      art.innerHTML = o.art || "";
      art.className = "modal__art" + (o.artClass ? " " + o.artClass : "");
      $(".modal__kicker", rewardEl).textContent = o.kicker || "";
      $(".modal__title", rewardEl).textContent = o.title || "";
      $(".modal__text", rewardEl).innerHTML = o.text || "";
      $(".modal__extra", rewardEl).innerHTML = o.extra || "";
      var btn = $(".modal__btn", rewardEl), alt = $(".modal__alt", rewardEl);
      rewardEl.classList.toggle("modal--scroll", !!o.scroll);
      rewardEl.classList.toggle("modal--yesno", !!o.runaway);
      if (o.scroll) { rewardEl.classList.remove("is-open"); setTimeout(function () { rewardEl.classList.add("is-open"); }, 60); sfx("unroll"); setTimeout(function () { sfx("magic"); }, 500); }
      btn.textContent = o.button || "Continue";
      alt.hidden = !o.alt;
      alt.textContent = o.alt || "";
      function done(e, which) {
        if (e) e.preventDefault();
        btn.removeEventListener("click", onMain);
        alt.removeEventListener("click", onAlt);
        rewardEl.removeEventListener("cancel", onMain);
        rewardEl.onpointermove = null; alt.onpointerdown = null; alt.style.transform = ""; alt.classList.remove("is-runaway");
        if (o.onDone) o.onDone(rewardEl);
        rewardEl.close();
        sfx("tap");
        resolve(which);
      }
      function onMain(e) { done(e, "main"); }
      function onAlt(e) { if (o.runaway) { e.preventDefault(); runAway(); return; } done(e, "alt"); }
      /* the "No" button that never lets itself be clicked */
      alt.style.transform = ""; alt.classList.toggle("is-runaway", !!o.runaway);
      var lastP = null, home = null, off = [0, 0];
      function runAway() {
        var box = rewardEl.getBoundingClientRect(), y0 = btn.getBoundingClientRect();
        if (!home) { var h = alt.getBoundingClientRect(); home = [h.left - off[0], h.top - off[1], h.width, h.height]; }
        var r = { left: home[0] + off[0], top: home[1] + off[1], width: home[2], height: home[3] }, homeL = home[0], homeT = home[1];
        var pad = 18, best = null, bestScore = -1;
        for (var t = 0; t < 40; t++) {
          var L = box.left + pad + Math.random() * (box.width - pad * 2 - r.width);
          var T = box.top + pad + Math.random() * (box.height - pad * 2 - r.height);
          if (L < y0.right + 14 && L + r.width > y0.left - 14 && T < y0.bottom + 14 && T + r.height > y0.top - 14) continue;
          var cx = L + r.width / 2, cy = T + r.height / 2;
          var far = lastP ? Math.hypot(cx - lastP[0], cy - lastP[1]) : 999;
          var moved = Math.hypot(L - r.left, T - r.top);
          var score = Math.min(far, 260) + Math.min(moved, 140) * .5;
          if (score > bestScore) { bestScore = score; best = [L, T]; }
        }
        if (!best) return;
        off = [Math.round(best[0] - homeL), Math.round(best[1] - homeT)];
        alt.style.transform = "translate(" + off[0] + "px," + off[1] + "px)";
      }
      function near(e) {
        if (!o.runaway || alt.hidden) return;
        lastP = [e.clientX, e.clientY];
        var r = home ? { left: home[0] + off[0], top: home[1] + off[1], width: home[2], height: home[3] } : alt.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        if (Math.hypot(e.clientX - cx, e.clientY - cy) < Math.max(r.width, r.height) * .85) runAway();
      }
      rewardEl.onpointermove = near;
      alt.onpointerdown = function (e) { if (o.runaway) { e.preventDefault(); runAway(); } };
      btn.addEventListener("click", onMain);
      alt.addEventListener("click", onAlt);
      rewardEl.addEventListener("cancel", onMain);
      rewardEl.showModal();
      if (o.focus) setTimeout(function () {
        var inp = $(o.focus, rewardEl);
        if (inp) { inp.focus(); inp.addEventListener("keydown", function (e) { if (e.key === "Enter") onMain(e); }); }
      }, 80);
    });
  }
  function giftArt(id) {
    var g = S.gifts[id];
    return '<figure class="gift-art">' + icon(GIFT_ICON[id], "gift-art__ico") + '<img src="' + g.image + '" alt="' + esc(g.name) + '" data-hide-on-error></figure>';
  }
  function giftReveal(id) {
    var g = S.gifts[id];
    return '<figure class="reveal"><span class="reveal__glow"></span><span class="reveal__spark s1"></span><span class="reveal__spark s2"></span><span class="reveal__spark s3"></span><img class="reveal__img reveal__img--' + id + '" src="' + g.image + '" alt="' + esc(g.title) + '"></figure>';
  }
  function starsArt(filled) {
    return '<span class="stars-art">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < filled ? "is-won" : "") + '">' + icon("star") + "</span>"; }).join("") + "</span>";
  }

  function complete(n, pts) {
    var first = !isDone(n);
    if (first) state.done.push(n.id);
    if (first && n.gift !== "trip" && !n.boss && state.done.length >= 3 && state.done.length % 2 === 1 && state.done.length < NODES.length - 1) pendingPee = true;
    var prev = state.best[n.id] || 0, newHigh = false;
    if (pts > prev) { state.best[n.id] = pts; newHigh = prev > 0; }
    var steps = Promise.resolve();
    sfx("win");
    Confetti.burst(reduceMotion ? 0 : (n.boss ? 160 : 60));
    floatPoints(pts);
    if (newHigh) setTimeout(function () { toast("New high score: " + pts + " points!"); }, 400);

    if (state.done.length === 3 && first && !state.dogName) {
      steps = steps.then(function () {
        return reward({
          art: A.DOG, artClass: "modal__art--dog",
          kicker: "A surprise for you",
          title: "It's a dog!",
          text: "You've asked for one every birthday for as long as I can remember. So here it is: your very own (virtual) puppy. It'll come with you for the rest of the adventure.",
          extra: '<label class="name-label" for="dog-name">What will you call your dog?</label><input id="dog-name" class="name-input" type="text" maxlength="18" placeholder="' + esc(S.dog.defaultName) + '" autocomplete="off">',
          button: "Adopt",
          focus: "#dog-name",
          onDone: function (m) { state.dogName = $("#dog-name", m).value.trim() || S.dog.defaultName; save(); }
        });
      });
    }
    if (n.clue && state.clues.indexOf(n.clue) === -1) {
      state.clues.push(n.clue);
      if (false) steps = steps.then(function () {
        var c = S.clues[n.clue], count = state.clues.indexOf(n.clue) + 1;
        return reward({
          art: icon(n.clue), artClass: "modal__art--clue",
          kicker: "Clue " + count + " of " + CLUE_IDS.length,
          title: c.name,
          text: c.clue + (count === 1 ? "<br><br><b>Clues point to your biggest present.</b> They're all in your backpack. And keep an eye on the garden…" : ""),
          button: "Into the backpack"
        });
      });
    }
    if (n.boss && first) {
      var lvNum = n.level + 1, lv = S.levels[n.level], total = lv.nodes.length;
      steps = steps.then(function () {
        var more = lvNum < S.levels.length;
        return reward({
          art: starsArt(lvNum), artClass: "modal__art--stars",
          kicker: total + " out of " + total + " · Level " + lvNum,
          title: lv.cleared || (more ? "Level " + lvNum + " complete!" : "Every star is yours"),
          text: "Star " + lvNum + " of " + S.levels.length + " is yours.",
          button: more ? "What did I win?" : "Claim the big one"
        });
      });
      if (n.gift && n.gift !== "trip" && state.gifts.indexOf(n.gift) === -1) {
        state.gifts.push(n.gift);
        steps = steps.then(function () {
          var g = S.gifts[n.gift];
          return reward({ art: '<span class="present">' + icon("gift") + "</span>", artClass: "modal__art--present", kicker: "🥁 Drum roll…", title: "You've unlocked your " + (n.gift === "dress" ? "first" : "second") + " gift", text: "", button: "Open your present" })
            .then(function () { sfx("magic"); Confetti.burst(reduceMotion ? 0 : 120); return reward({ art: giftReveal(n.gift), artClass: "modal__art--reveal", kicker: "", title: g.reveal || g.title, text: "", button: "Add to my wardrobe" }); });
        });
      }
    }
    steps.then(function () {
      if (n.gift === "trip") {
        if (state.gifts.indexOf("trip") === -1) state.gifts.push("trip");
        save();
        closeStage(function () { renderWorld(); placeToken(here(), false); });
        refreshHud();
        openTrip(true);
        return;
      }
      closeStage(function () {
        renderWorld();
        placeToken(here(), false);
        scrollToToken(false, here());
        setTimeout(afterReturn, 400);
      });
      refreshHud();
    });
  }

  /* What happens every time she lands back in the garden */
  var returning = false;
  function afterReturn() {
    if (returning) return;
    returning = true;
    var chain = Promise.resolve();
    var cur = currentNode();
    if (!allDone() && state.levelsSeen.indexOf(cur.level) === -1) {
      state.levelsSeen.push(cur.level); save();
      var li = cur.level, lv = S.levels[li];
      renderWorld(); placeToken(here(), false);
      chain = chain.then(function () {
        var count = lv.nodes.length;
        if (li === 0) return reward({
          scroll: true, title: S.story.title, text: S.story.text, button: S.story.button
        }).then(function () {
          var R = S.story.rules;
          return reward({
            scroll: true, title: R.title, button: R.button,
            extra: '<ul class="rules">' + R.items.map(function (it) { return '<li><span class="rules__ico">' + icon(it[0]) + "</span><span>" + it[1] + "</span></li>"; }).join("") + "</ul>"
          });
        }).then(function () {
          return reward({ kicker: "Level 1", title: S.story.level1, text: "", button: "Yes", alt: "No", runaway: true });
        });
        return reward({
          art: starsArt(stars()), artClass: "modal__art--stars",
          kicker: "Level " + (li + 1) + " of " + S.levels.length,
          title: lv.title,
          text: lv.question,
          button: "Let's go"
        });
      });
    }
    var unread = state.unread;
    if (unread > 0) {
      state.unread = 0; save();
      for (var k = state.eggs.length - unread; k < state.eggs.length; k++) (function (k) { chain = chain.then(function () { return showEggNote(k); }); })(k);
    }
    chain.then(function () {
      returning = false;
      refreshHud();
      if (newFeatures.length) {
        var f = newFeatures[newFeatures.length - 1];
        bubble("Wait… was " + FEATURE_NAMES[f] + " always there? The garden's changing.", 8000);
        newFeatures = [];
      } else if (!allDone()) setTimeout(function () { bubble(tipFor(currentNode())); }, 300);
      if (!state.done.length) $(".scroll-hint").classList.add("is-on");
    });
  }

  /* ============================================================
     Guessing the big present
     ============================================================ */
  function has(g, words) { return words.some(function (w) { return g.indexOf(" " + w + " ") !== -1; }); }
  var NOS = ["Nope. Keep playing, keep collecting.", "Not quite! Read your clues again.", "Good guess… but no.", "Hmm, no. Think about what you've found."];
  function judge(raw) {
    var g = " " + String(raw).toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
    var flat = g.replace(/\s/g, "");
    if (!flat) return { ok: false, msg: "Go on, type something." };
    if (S.answers.some(function (a) { return flat.indexOf(a.replace(/\s/g, "")) !== -1; })) return { ok: true };
    if (has(g, ["hanoi", "saigon", "ho chi minh", "hoi an", "da nang", "danang", "halong", "ha long", "nha trang", "hue", "mekong"]))
      return { ok: false, msg: "So close! Which country is that in? Say it properly." };
    if (has(g, ["thailand", "phuket", "bangkok", "bali", "indonesia", "malaysia", "singapore", "cambodia", "laos", "philippines", "sri lanka", "maldives", "myanmar", "krabi"]))
      return { ok: false, msg: "Right part of the world… wrong country." };
    if (has(g, ["japan", "korea", "china", "paris", "france", "europe", "london", "dubai", "america", "usa", "italy", "australia", "switzerland"]))
      return { ok: false, msg: "Love the ambition. But think south-east." };
    if (has(g, ["trip", "travel", "holiday", "vacation", "flight", "flights", "journey", "beach", "island", "abroad", "getaway", "tour", "cruise", "adventure", "asia"]))
      return { ok: false, msg: "Warm. Very warm. But where exactly?" };
    if (has(g, ["phone", "iphone", "laptop", "car", "money", "cash", "bag", "watch", "ring", "necklace", "jewellery", "jewelry", "makeup", "perfume", "shoes", "dress", "puppy", "dog", "cat"]))
      return { ok: false, msg: "Lovely… but no. Think bigger. Think further away." };
    if (has(g, ["idk", "no idea", "dont know", "don t know", "not sure", "help", "hint"]))
      return { ok: false, msg: "Look at your clues again: a lotus, the colour red, a yellow star… where would you find all of them?" };
    state.wrong++; save();
    if (state.wrong >= 6) return { ok: false, msg: "Keep going. It will all make sense at the very end." };
    return { ok: false, msg: NOS[state.wrong % NOS.length] };
  }

  /* ---------- Backpack (and guessing early) ---------- */
  var bag = $("#bag");
  function openBag() {
    var n = state.clues.length;
    $(".bag__intro", bag).textContent = n
      ? "You've found " + n + " of " + CLUE_IDS.length + ". Every clue points to your biggest present. Can you guess it yet?"
      : "Empty for now. Play the games to find clues.";
    $(".bag__list", bag).innerHTML = CLUE_IDS.map(function (id) {
      var have = state.clues.indexOf(id) !== -1, c = S.clues[id];
      return have
        ? '<li class="bag__item"><span class="bag__ico">' + icon(id) + "</span><span><b>" + c.name + "</b><em>" + c.clue + "</em></span></li>"
        : '<li class="bag__item is-missing"><span class="bag__ico">?</span><span><b>Not found yet</b><em>Keep playing.</em></span></li>';
    }).join("");
    var fb = $(".guess-feedback", bag); fb.textContent = ""; fb.className = "msg guess-feedback";
    $("input", bag).value = "";
    $(".bag__guess", bag).hidden = state.gifts.indexOf("trip") !== -1;
    bag.showModal();
  }
  $(".hud__bag").addEventListener("click", function () { sfx("tap"); openBag(); });
  $(".guess-form", bag).addEventListener("submit", function (e) {
    e.preventDefault();
    var r = judge($("input", bag).value), fb = $(".guess-feedback", bag), f = e.target;
    if (r.ok) {
      state.knowsAnswer = true; save();
      sfx("win");
      bag.close();
      Confetti.burst(reduceMotion ? 0 : 90);
      reward({
        art: icon("plane"), artClass: "modal__art--clue",
        kicker: "You worked it out",
        title: "A trip to Vietnam?!",
        text: "That's right. You can unlock your surprise right now, or keep playing and win everything else first. Up to you, grown-up.",
        button: "Keep playing", alt: "Unlock it now"
      }).then(function (which) {
        if (which === "alt") {
          if (state.gifts.indexOf("trip") === -1) state.gifts.push("trip");
          save(); refreshHud();
          openTrip(true);
        } else toast("Love the dedication. The garden's waiting.");
      });
      return;
    }
    fb.className = "msg guess-feedback";
    fb.textContent = r.msg;
    f.classList.remove("is-wrong"); void f.offsetWidth; f.classList.add("is-wrong");
    sfx("wrong");
  });

  /* ---------- Stars + prizes ---------- */
  var prizes = $("#prizes");
  $(".hud__stars").addEventListener("click", function () {
    sfx("tap");
    $(".prizes__list", prizes).innerHTML = S.levels.map(function (lv, li) {
      var id = lv.gift, g = S.gifts[id], have = state.gifts.indexOf(id) !== -1;
      return '<div class="prize' + (have ? " is-won" : "") + '">' +
        (have ? giftArt(id) : '<div class="prize__lock">' + icon("lock") + "</div>") +
        '<div class="prize__body"><p class="kicker">' + g.level + "</p><h4>" + (have ? g.name : "???") + "</h4><p>" + (have ? g.text : "Win level " + (li + 1) + " to find out.") + "</p>" +
        (have && id === "trip" ? '<button class="btn btn--sm" type="button" data-trip>See it again</button>' : "") +
        "</div></div>";
    }).join("");
    var t = $("[data-trip]", prizes);
    if (t) t.addEventListener("click", function () { prizes.close(); openTrip(false); });
    prizes.showModal();
  });

  $$("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d && d.id !== "reward") d.close(); });
  });

  /* ============================================================
     The big reveal
     ============================================================ */
  var trip = $("#trip");
  function openTrip(animate) {
    var T = S.trip, g = S.gifts.trip;
    $(".trip__inner", trip).innerHTML =
      '<p class="kicker">' + g.level + " · " + g.title + "</p>" +
      '<p class="trip__lead">' + esc(S.name) + ", you're going to</p>" +
      '<h2 class="trip__dest">' + T.destination.split("").map(function (ch, i) { return '<span style="--i:' + i + '">' + ch + "</span>"; }).join("") + "</h2>" +
      '<div class="pass">' +
        '<div class="pass__main">' +
          '<div class="pass__head"><span>Boarding pass</span><span>Birthday Air</span></div>' +
          '<div class="pass__route">' +
            '<div class="pass__city"><small>From</small><strong>HOME</strong><span>Wherever you are</span></div>' +
            '<div class="pass__plane"><i></i>' + icon("plane", "pass__plane-ico") + "<i></i></div>" +
            '<div class="pass__city pass__city--to"><small>To</small><strong>' + T.code + "</strong><span>" + T.place + "</span></div>" +
          "</div>" +
          '<dl class="pass__meta">' +
            "<div><dt>Passenger</dt><dd>" + esc(S.name.toUpperCase()) + "</dd></div>" +
            "<div><dt>Player</dt><dd>" + esc(shortName(character())) + "</dd></div>" +
            "<div><dt>Date</dt><dd>" + T.date + "</dd></div>" +
            "<div><dt>Fare</dt><dd>Paid in full</dd></div>" +
          "</dl>" +
        "</div>" +
        '<div class="pass__stub"><div><small>Gate</small><strong>' + S.age + '</strong></div><div><small>Seat</small><strong>Window</strong></div><div class="pass__barcode"></div></div>' +
      "</div>" +
      '<h3 class="trip__h">Everything is taken care of</h3>' +
      '<ul class="checklist">' + T.checklist.map(function (c, i) {
        return '<li style="--i:' + i + '">' + icon("check", "checklist__tick") + "<span>" + c[0] + "</span><em>" + c[1] + "</em></li>";
      }).join("") + "</ul>" +
      '<h3 class="trip__h">What\'s waiting for you</h3>' +
      '<div class="exps">' + T.experiences.map(function (x) {
        return '<div class="exp"><span class="exp__ico">' + icon(x.icon) + "</span><h4>" + x.title + "</h4><p>" + x.text + "</p></div>";
      }).join("") + "</div>" +
      '<div class="trip__note card"><div class="trip__dog">' + A.DOG + "</div><p>" + T.note + '</p><p class="trip__sign">Love, ' + esc(S.from) + "</p></div>" +
      '<button class="btn btn--lg trip__song" type="button">Play the song again</button>';
    trip.hidden = false;
    trip.scrollTop = 0;
    document.body.classList.add("is-staged");
    trip.classList.toggle("is-animate", !!animate);
    requestAnimationFrame(function () { trip.classList.add("is-on"); });
    $(".trip__song", trip).addEventListener("click", function () { BirthdaySong.unlock(); playSong(); Confetti.burst(80); });
    if (animate) {
      setTimeout(function () { Confetti.burst(reduceMotion ? 0 : 220); }, 400);
      setTimeout(function () { Confetti.burst(reduceMotion ? 0 : 120); }, 2200);
      setTimeout(playSong, 1200);
    }
  }
  $(".trip__close").addEventListener("click", function () {
    trip.classList.remove("is-on");
    document.body.classList.remove("is-staged");
    setTimeout(function () { trip.hidden = true; }, 350);
    renderWorld(); placeToken(here(), false); refreshHud();
  });

  /* ============================================================
     Toast
     ============================================================ */
  var toastEl = $(".toast"), toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3400);
  }

  /* ============================================================
     Confetti
     ============================================================ */
  var Confetti = (function () {
    var cv = $(".confetti"), cx = cv.getContext("2d"), list = [], raf = null, dpr = 1;
    var COLS = ["#ef6fa8", "#f7b1cd", "#e8559a", "#ffffff", "#f6c667", "#1e1a1f", "#fbd0e2"];
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
    size(); window.addEventListener("resize", size);
    function burst(n) {
      for (var i = 0; i < n; i++) {
        list.push({
          x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .3, y: innerHeight * .4,
          vx: (Math.random() - .5) * 18, vy: -Math.random() * 15 - 5,
          w: 6 + Math.random() * 7, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
          c: COLS[(Math.random() * COLS.length) | 0], t: 0, round: Math.random() < .3
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step() {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, innerWidth, innerHeight);
      list = list.filter(function (p) {
        p.t++; p.vy += .32; p.vx *= .985; p.vy *= .99;
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        if (p.y > innerHeight + 20) return false;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.cos(p.t / 6));
        cx.fillStyle = p.c;
        if (p.round) { cx.beginPath(); cx.arc(0, 0, p.w / 2.4, 0, 7); cx.fill(); } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cx.restore();
        return true;
      });
      raf = list.length ? requestAnimationFrame(step) : null;
      if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
    }
    return { burst: function (n) { if (n > 0) burst(n); } };
  })();

  /* ============================================================
     Start
     ============================================================ */
  if (params.has("test")) window.__game = { state: state, NODES: NODES, save: save, stageBox: function () { return $(".stage__inner", stageBody); } };
  refreshHud();
  if (params.has("skip")) enter(false);
  else setTimeout(function () { if (!gateInput.disabled) gateInput.focus(); }, 300);
})();
