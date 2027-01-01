(function () {
  "use strict";

  var S = window.SITE;
  var A = window.GameArt;
  var icon = A.icon, esc = A.esc;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function get(path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, S); }
  function sfx(k) { try { BirthdaySong.sfx(k); } catch (e) {} }

  /* ============================================================
     Saved progress.  ?reset clears it · ?skip skips the code ·
     ?unlock opens every level (handy while you're editing)
     ============================================================ */
  var STORE = "rose21-game-v2";
  function fresh() { return { character: null, dogName: null, done: [], clues: [], gifts: [], wrong: 0, knowsAnswer: false }; }
  if (params.has("reset")) { try { localStorage.removeItem(STORE); } catch (e) {} }
  var state = (function () {
    try { var s = JSON.parse(localStorage.getItem(STORE)); if (s) return Object.assign(fresh(), s); } catch (e) {}
    return fresh();
  })();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }
  var unlockAll = params.has("unlock");

  /* Every node in play order */
  var NODES = [];
  S.levels.forEach(function (lv, li) {
    lv.nodes.forEach(function (n, ni) {
      NODES.push(Object.assign({}, n, { id: (li + 1) + "-" + (ni + 1), level: li, index: NODES.length }));
    });
  });
  function isDone(n) { return state.done.indexOf(n.id) !== -1; }
  function isOpen(n) { return unlockAll || n.index === 0 || isDone(NODES[n.index - 1]); }
  function currentNode() {
    for (var i = 0; i < NODES.length; i++) if (!isDone(NODES[i])) return NODES[i];
    return NODES[NODES.length - 1];
  }
  function character() { return S.characters.filter(function (c) { return c.id === state.character; })[0] || S.characters[0]; }
  function dogName() { return state.dogName || S.dog.defaultName; }
  var CLUE_IDS = Object.keys(S.clues);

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
    window.scrollTo(0, 0);
    if (id === "game") {
      refreshHud();
      renderMap();
      setTimeout(function () { placeToken(false); scrollToToken(false); }, 30);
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
      setTimeout(function () { toast("Welcome back, " + character().name.replace(/^The /, "") + "!"); }, 600);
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
     Character select
     ============================================================ */
  var charsEl = $(".chars"), goBtn = $(".select__go"), picked = null;
  charsEl.innerHTML = S.characters.map(function (c) {
    return '<button class="char" type="button" role="radio" aria-checked="false" data-id="' + c.id + '">' +
      '<span class="avatar avatar--lg">' + A.avatarInner(c) + "</span>" +
      '<span class="char__name">' + c.name + "</span>" +
      '<span class="char__tag">' + c.tagline + "</span>" +
      '<span class="char__perk">' + icon("star") + "<span>" + c.perk + "</span></span>" +
      "</button>";
  }).join("");
  $$(".char", charsEl).forEach(function (b) {
    b.addEventListener("click", function () {
      picked = b.getAttribute("data-id");
      $$(".char", charsEl).forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", String(x === b)); });
      var c = S.characters.filter(function (x) { return x.id === picked; })[0];
      goBtn.disabled = false;
      goBtn.textContent = "Play as " + c.name.replace(/^The /, "");
      sfx("good");
    });
  });
  goBtn.addEventListener("click", function () {
    if (!picked) return;
    state.character = picked; save();
    sfx("win");
    show("game");
    setTimeout(function () { bubble(TIPS[currentNode().type]); }, 700);
  });

  /* ============================================================
     The map
     ============================================================ */
  var mapEl = $("#map"), nodesEl = $(".map__nodes"), pathEl = $(".map__path");
  var token = $(".token");
  var XS = [50, 74, 56, 26, 46];
  var TYPE_ICON = { memory: "photo", video: "play", letter: "letter", paint: "brush", quiz: "quiz", scramble: "letters", snakes: "ladder", simon: "pattern", match: "cards", catch: "bills", final: "plane" };
  var GIFT_ICON = { shoes: "shoe", dress: "dress", trip: "plane" };
  var coords = {};

  function renderMap() {
    var html = "", y = 30;
    S.levels.forEach(function (lv, li) {
      var first = NODES.filter(function (n) { return n.level === li; })[0];
      var locked = !isOpen(first);
      var won = state.gifts.indexOf(lv.gift) !== -1;
      html += '<div class="level-banner' + (locked ? " is-locked" : "") + (won ? " is-won" : "") + '" style="top:' + y + 'px">' +
        '<span class="level-banner__num">' + (locked ? icon("lock") : "") + "Level " + (li + 1) + "</span>" +
        '<span class="level-banner__title">' + lv.title + "</span>" +
        '<span class="level-banner__sub">' + lv.subtitle + " · Prize: " + (won ? S.gifts[lv.gift].name : "???") + "</span>" +
      "</div>";
      y += 190;
      NODES.filter(function (n) { return n.level === li; }).forEach(function (n, k) {
        var x = n.boss ? 50 : XS[k % XS.length];
        coords[n.id] = { x: x, y: y + 40 };
        var cur = n === currentNode() && !isDone(n);
        var cls = "node node--" + n.type + (n.boss ? " is-boss" : "") + (isDone(n) ? " is-done" : isOpen(n) ? " is-open" : " is-locked") + (cur ? " is-current" : "");
        var ico = isDone(n) ? icon("check") : !isOpen(n) ? icon("lock") : n.boss && n.gift ? icon(GIFT_ICON[n.gift] || "gift") : icon(TYPE_ICON[n.type] || "star");
        html += '<button class="' + cls + '" type="button" data-node="' + n.index + '" style="left:' + x + "%;top:" + y + 'px" aria-label="' + esc(n.title) + (isOpen(n) ? "" : " (locked)") + '">' +
          '<span class="node__orb">' + ico + "</span>" +
          '<span class="node__label">' + (n.boss ? "<em>Boss level</em>" : "") + n.title.replace(/^Boss: /, "") + "</span>" +
        "</button>";
        y += n.boss ? 170 : 140;
      });
      y += 30;
    });
    nodesEl.innerHTML = html;
    mapEl.style.height = (y + 80) + "px";
    drawPath();
  }

  function drawPath() {
    var w = nodesEl.clientWidth || 360;
    var pts = NODES.map(function (n) { return { x: coords[n.id].x / 100 * w, y: coords[n.id].y, done: isDone(n) }; });
    var d = "M" + pts[0].x + " " + pts[0].y, dDone = "";
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      var seg = " C" + a.x + " " + my + " " + b.x + " " + my + " " + b.x + " " + b.y;
      d += seg;
      if (a.done) dDone += (dDone ? "" : "M" + a.x + " " + a.y) + seg;
    }
    pathEl.setAttribute("viewBox", "0 0 " + w + " " + mapEl.offsetHeight);
    pathEl.style.width = w + "px";
    pathEl.style.height = mapEl.offsetHeight + "px";
    pathEl.innerHTML = '<path class="map__road" d="' + d + '"/><path class="map__dash" d="' + d + '"/>' + (dDone ? '<path class="map__done" d="' + dDone + '"/>' : "");
  }
  window.addEventListener("resize", function () { if ($("#game").classList.contains("is-active")) { drawPath(); placeToken(false); } });

  nodesEl.addEventListener("click", function (e) {
    var b = e.target.closest(".node");
    if (!b) return;
    var n = NODES[Number(b.getAttribute("data-node"))];
    if (!isOpen(n)) {
      b.classList.remove("is-shake"); void b.offsetWidth; b.classList.add("is-shake");
      sfx("wrong");
      bubble("That one's locked. Finish the glowing one first!");
      return;
    }
    sfx("tap");
    openStage(n);
  });

  function placeToken(animate) {
    var n = currentNode(), c = coords[n.id];
    if (!c) return;
    var w = nodesEl.clientWidth;
    token.classList.toggle("no-anim", !animate);
    token.style.left = (c.x / 100 * w + nodesEl.offsetLeft) + "px";
    token.style.top = (c.y - (n.boss ? 86 : 74)) + "px";
    $(".token__avatar").innerHTML = A.avatarInner(character());
    var dog = $(".token__dog");
    dog.hidden = !state.dogName;
    dog.innerHTML = A.DOG;
    token.classList.toggle("is-left", c.x > 60);
  }
  function scrollToToken(smooth) {
    var r = token.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top - window.innerHeight * 0.4, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
  }

  var TIPS = {
    memory: "A memory! Tap it to take a look.",
    video: "Ooh, a video. Press play!",
    letter: "There's a letter here for you.",
    paint: "Tap the glowing circle to start your adventure.",
    quiz: "Pop quiz time. I believe in you!",
    scramble: "Words! Be quick, the clock's ticking.",
    snakes: "Snakes & ladders? I'm totally going to win.",
    simon: "Watch closely, then copy me.",
    match: "Boss level! Beat the clock to win your first prize.",
    catch: "Boss level! Catch the good stuff, dodge the bills.",
    final: "Last one. Where do you think we're going?"
  };
  var bubbleTimer;
  function bubble(text) {
    var b = $(".token__bubble");
    if (!text) { b.classList.remove("is-on"); return; }
    b.innerHTML = (state.dogName ? "<b>" + esc(dogName()) + ":</b> " : "") + text;
    b.classList.add("is-on");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { b.classList.remove("is-on"); }, 7000);
  }

  /* ============================================================
     HUD
     ============================================================ */
  function refreshHud() {
    var c = character();
    $(".hud__avatar").innerHTML = A.avatarInner(c);
    $(".hud__name").textContent = c.name.replace(/^The /, "");
    var n = currentNode();
    var allDone = state.done.length === NODES.length;
    $(".hud__level").textContent = allDone ? "All levels complete" : "Level " + (n.level + 1) + " · " + S.levels[n.level].title;
    $$(".hud__gift").forEach(function (g) {
      var id = g.getAttribute("data-gift"), have = state.gifts.indexOf(id) !== -1;
      g.classList.toggle("is-won", have);
      g.innerHTML = have ? icon(GIFT_ICON[id]) : icon("lock");
    });
    $(".hud__bag-count").textContent = state.clues.length;
  }

  /* ============================================================
     A level, opened
     ============================================================ */
  var stage = $("#stage"), stageBody = $(".stage__body"), stageTimer = $(".stage__timer");
  var cleanup = null, activeTimer = null;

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
    activeTimer = { stop: function () { clearInterval(iv); stageTimer.classList.remove("is-low"); } };
    return activeTimer;
  }
  function stopTimer() { if (activeTimer) { activeTimer.stop(); activeTimer = null; } }

  function openStage(n) {
    $(".stage__title").textContent = n.title;
    stage.hidden = false;
    document.body.classList.add("is-staged");
    requestAnimationFrame(function () { stage.classList.add("is-on"); });
    bubble("");
    mount(n);
  }
  function mount(n) {
    teardown();
    stageBody.innerHTML = "";
    stageBody.scrollTop = 0;
    var box = document.createElement("div");
    box.className = "stage__inner";
    stageBody.appendChild(box);
    var api = {
      node: n, character: character(), dogName: dogName(), clueCount: state.clues.length,
      sfx: sfx, judge: judge, openBag: openBag,
      timer: makeTimer,
      win: function () { stopTimer(); complete(n); },
      lose: function (msg) { stopTimer(); showLose(n, msg); }
    };
    var fn = window.Games[n.type];
    cleanup = fn ? fn(box, api) : null;
  }
  function teardown() {
    stopTimer();
    stageTimer.hidden = true;
    if (typeof cleanup === "function") cleanup();
    cleanup = null;
  }
  function closeStage() {
    teardown();
    stage.classList.remove("is-on");
    document.body.classList.remove("is-staged");
    setTimeout(function () { stage.hidden = true; stageBody.innerHTML = ""; }, 350);
  }
  $(".stage__back").addEventListener("click", function () { sfx("tap"); closeStage(); });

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
        '<button class="btn btn--ghost" type="button" data-leave>Back to the map</button></div>' +
      "</div></div>";
    $("[data-retry]", stageBody).addEventListener("click", function () { sfx("tap"); mount(n); });
    $("[data-leave]", stageBody).addEventListener("click", function () { closeStage(); });
  }

  /* ============================================================
     Finishing a node: the dog, clues, prizes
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
      var btn = $(".modal__btn", rewardEl);
      btn.textContent = o.button || "Continue";
      function done(e) {
        if (e) e.preventDefault();
        btn.removeEventListener("click", done);
        rewardEl.removeEventListener("cancel", done);
        if (o.onDone) o.onDone(rewardEl);
        rewardEl.close();
        sfx("tap");
        resolve();
      }
      btn.addEventListener("click", done);
      rewardEl.addEventListener("cancel", done);
      var nameInput = null;
      rewardEl.showModal();
      if (o.focus) setTimeout(function () {
        nameInput = $(o.focus, rewardEl);
        if (nameInput) {
          nameInput.focus();
          nameInput.addEventListener("keydown", function (e) { if (e.key === "Enter") done(e); });
        }
      }, 80);
    });
  }

  function giftArt(id) {
    var g = S.gifts[id];
    return '<figure class="gift-art">' + icon(GIFT_ICON[id], "gift-art__ico") + '<img src="' + g.image + '" alt="' + esc(g.name) + '" data-hide-on-error></figure>';
  }

  function complete(n) {
    if (!isDone(n)) state.done.push(n.id);
    var steps = Promise.resolve();
    sfx("win");
    Confetti.burst(reduceMotion ? 0 : (n.boss ? 160 : 60));

    if (n.type === "paint" && !state.dogName) {
      steps = steps.then(function () {
        return reward({
          art: A.DOG, artClass: "modal__art--dog",
          kicker: "You won your first present",
          title: "It's a dog!",
          text: "You've asked for one every birthday for as long as I can remember. So here it is: your very own (virtual) puppy. It'll come with you for the rest of the adventure.",
          extra: '<label class="name-label" for="dog-name">What will you call your dog?</label><input id="dog-name" class="name-input" type="text" maxlength="18" placeholder="' + esc(S.dog.defaultName) + '" autocomplete="off">',
          button: "Adopt",
          focus: "#dog-name",
          onDone: function (m) {
            var v = $("#dog-name", m).value.trim();
            state.dogName = v || S.dog.defaultName;
            save();
          }
        });
      });
    }
    if (n.clue && state.clues.indexOf(n.clue) === -1) {
      state.clues.push(n.clue);
      steps = steps.then(function () {
        var c = S.clues[n.clue], count = state.clues.indexOf(n.clue) + 1;
        return reward({
          art: icon(n.clue), artClass: "modal__art--clue",
          kicker: "Clue " + count + " of " + CLUE_IDS.length,
          title: c.name,
          text: c.clue + (count === 1 ? "<br><br><b>Clues point to your biggest present.</b> Collect them, and you might just work out what it is. They're all in your backpack." : ""),
          button: "Into the backpack"
        });
      });
    }
    if (n.gift && n.gift !== "trip" && state.gifts.indexOf(n.gift) === -1) {
      state.gifts.push(n.gift);
      steps = steps.then(function () {
        var g = S.gifts[n.gift];
        return reward({
          art: giftArt(n.gift), artClass: "modal__art--gift",
          kicker: g.level + " unlocked",
          title: g.title,
          text: "<b>" + g.name + ".</b> " + g.text,
          button: "Claim it"
        });
      }).then(function () {
        var more = n.level + 1 < S.levels.length;
        return reward({
          art: icon("star"), artClass: "modal__art--clue",
          kicker: "Level " + (n.level + 1) + " complete",
          title: more ? "Level " + (n.level + 2) + " unlocked" : "All done!",
          text: more ? "<b>" + S.levels[n.level + 1].title + "</b> is open. The prizes only get bigger from here." : "",
          button: "Let's go"
        });
      });
    }
    save();

    steps.then(function () {
      if (n.gift === "trip") {
        if (state.gifts.indexOf("trip") === -1) state.gifts.push("trip");
        save();
        closeStage();
        refreshHud();
        openTrip(true);
        return;
      }
      closeStage();
      refreshHud();
      renderMap();
      placeToken(true);
      setTimeout(function () { scrollToToken(true); }, 250);
      var next = currentNode();
      setTimeout(function () { if (!isDone(next)) bubble(TIPS[next.type]); }, 1000);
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
      return { ok: false, msg: "Look at your clues: a hat, a lantern, noodles… where would you find all of them?" };
    state.wrong++; save();
    if (state.wrong >= 6) return { ok: false, msg: "Big hint: the ticket stub says PQC. Look it up if you have to!" };
    return { ok: false, msg: NOS[state.wrong % NOS.length] };
  }

  /* ---------- Backpack ---------- */
  var bag = $("#bag");
  function openBag() {
    var n = state.clues.length;
    $(".bag__intro", bag).textContent = n
      ? "You've found " + n + " of " + CLUE_IDS.length + ". Every clue points to your biggest present."
      : "Empty for now. Play the levels to find clues.";
    $(".bag__list", bag).innerHTML = CLUE_IDS.map(function (id) {
      var have = state.clues.indexOf(id) !== -1, c = S.clues[id];
      return have
        ? '<li class="bag__item"><span class="bag__ico">' + icon(id) + "</span><span><b>" + c.name + "</b><em>" + c.clue + "</em></span></li>"
        : '<li class="bag__item is-missing"><span class="bag__ico">?</span><span><b>Not found yet</b><em>Keep playing.</em></span></li>';
    }).join("");
    var fb = $(".guess-feedback", bag); fb.textContent = ""; fb.className = "msg guess-feedback";
    $("input", bag).value = "";
    $(".bag__guess", bag).hidden = n < 3;
    bag.showModal();
  }
  $(".hud__bag").addEventListener("click", function () { sfx("tap"); openBag(); });
  $(".guess-form", bag).addEventListener("submit", function (e) {
    e.preventDefault();
    var r = judge($("input", bag).value), fb = $(".guess-feedback", bag), f = e.target;
    if (r.ok) {
      state.knowsAnswer = true; save();
      fb.className = "msg guess-feedback is-good";
      fb.textContent = "You got it! But you still have to reach Passport control to claim it. Nothing's free, remember?";
      sfx("good");
      return;
    }
    fb.className = "msg guess-feedback";
    fb.textContent = r.msg;
    f.classList.remove("is-wrong"); void f.offsetWidth; f.classList.add("is-wrong");
    sfx("wrong");
  });

  /* ---------- Prizes ---------- */
  var prizes = $("#prizes");
  $(".hud__gifts").addEventListener("click", function () {
    sfx("tap");
    $(".prizes__list", prizes).innerHTML = S.levels.map(function (lv, li) {
      var id = lv.gift, g = S.gifts[id], have = state.gifts.indexOf(id) !== -1;
      return '<div class="prize' + (have ? " is-won" : "") + '">' +
        (have ? giftArt(id) : '<div class="prize__lock">' + icon("lock") + "</div>") +
        '<div class="prize__body"><p class="kicker">' + g.level + "</p><h4>" + (have ? g.name : "Locked") + "</h4><p>" + (have ? g.text : "Beat Level " + (li + 1) + " to unlock.") + "</p>" +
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
            "<div><dt>Player</dt><dd>" + esc(character().name.replace(/^The /, "")) + "</dd></div>" +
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
    renderMap(); placeToken(false);
  });

  /* ============================================================
     Toast
     ============================================================ */
  var toastEl = $(".toast"), toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3200);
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
  refreshHud();
  if (params.has("skip")) enter(false);
  else setTimeout(function () { if (!gateInput.disabled) gateInput.focus(); }, 300);
})();
