(function () {
  "use strict";

  var S = window.SITE;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function get(path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, S); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduceMotion ? Math.min(ms, 120) : ms); }); }

  /* ============================================================
     Saved progress (so a refresh doesn't lose what she's found)
     ?reset clears it, ?skip jumps past the gate while you're editing
     ============================================================ */
  var STORE = "rose21-progress-v1";
  function fresh() { return { items: [], key: false, chest: false, chestTried: false, box: false, guessed: false, wrong: 0 }; }
  if (params.has("reset")) { try { localStorage.removeItem(STORE); } catch (e) {} }
  var state = (function () {
    try { var s = JSON.parse(localStorage.getItem(STORE)); if (s) return Object.assign(fresh(), s); } catch (e) {}
    return fresh();
  })();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  /* ============================================================
     Little line drawings for the collectibles
     ============================================================ */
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
    key: '<circle cx="14" cy="24" r="7.5"/><circle cx="14" cy="24" r="2.6"/><path d="M21.5 24H42M35.5 24v5.5M40.5 24v6.5"/>',
    check: '<path d="M10 24.5 19.5 34 38 14.5"/>',
    play: '<path d="M17 12.5v23l19-11.5z" fill="currentColor" stroke="none"/>',
    plane: '<path d="M44 26.5v-3L27 14V6.5a3 3 0 0 0-6 0V14L4 23.5v3l17-4.5v10l-4.5 3V38l7.5-2 7.5 2v-3l-4.5-3V22z" fill="currentColor" stroke="none"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "ico") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  // The order she'll meet the clues in, taken from the journey
  var ITEM_ORDER = [];
  S.ages.forEach(function (a) {
    (a.moments || []).forEach(function (m) { if (m.type === "collectible") ITEM_ORDER.push(m.item); });
  });
  var TOTAL = ITEM_ORDER.length;

  /* ============================================================
     Placeholders for photos that haven't been added yet
     ============================================================ */
  function toPlaceholder(img) {
    if (img.hasAttribute("data-hide-on-error")) { img.remove(); return; }
    var label = img.getAttribute("data-ph") || "Photo";
    var parts = label.split(" · ");
    var ph = document.createElement("div");
    ph.className = "ph";
    ph.innerHTML = "<span>" + parts[0] + "</span>" + (parts[1] ? "<small>" + parts[1] + "</small>" : "");
    img.replaceWith(ph);
  }
  document.addEventListener("error", function (e) {
    if (e.target.tagName === "IMG") toPlaceholder(e.target);
  }, true);

  /* ============================================================
     Render everything from content.js
     ============================================================ */
  $$("[data-text]").forEach(function (el) { el.textContent = get(el.getAttribute("data-text")) || ""; });
  $$("[data-name]").forEach(function (el) { el.textContent = S.name; });
  $(".tracker__of").textContent = "of " + S.age;

  function envelopeHTML(d, opts) {
    opts = opts || {};
    return '<div class="env-moment' + (opts.big ? " env-moment--big" : "") + '" data-reveal>' +
      '<p class="script env-moment__label">' + d.label + "</p>" +
      '<button class="env" type="button" aria-expanded="false" aria-label="Open the envelope">' +
        '<span class="env__back"></span>' +
        '<span class="env__letter"><span class="env__letter-name script">' + S.name + "</span></span>" +
        '<span class="env__pocket"></span>' +
        '<span class="env__flap"></span>' +
        '<svg class="env__seal" viewBox="0 0 100 100" aria-hidden="true"><use href="#seal"/></svg>' +
      "</button>" +
      '<p class="env-moment__hint">Tap to open</p>' +
      '<div class="reveal-wrap"><div class="reveal-inner"><article class="letter">' +
        '<p class="letter__greeting script">' + d.greeting + "</p>" +
        d.paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
        '<p class="letter__signoff">' + d.signoff + "</p>" +
        '<p class="letter__signature script">' + S.from + "</p>" +
      "</article></div></div>" +
    "</div>";
  }

  function photoList(a) {
    if (Array.isArray(a.photos)) return a.photos;
    var n = a.photos || 1, out = [];
    for (var i = 1; i <= n; i++) out.push("photos/age-" + pad(a.age) + "-" + i + ".jpg");
    return out;
  }

  var ROT = [-2.4, 1.8, -1.2, 2.6];
  var CHECKPOINT_COPY = [
    { title: "Any guesses yet?", text: "There's something much bigger than anything you're expecting waiting at the end of all this. Want to take a wild guess?" },
    { title: "Still thinking?", text: "Look at the little things you've collected so far. What do they have in common?" }
  ];
  var checkpointCount = 0;

  function momentHTML(m, a) {
    if (m.type === "video") {
      return '<div class="film-moment" data-reveal>' +
        '<button class="film" type="button" data-src="' + m.src + '" aria-label="Play the video: ' + (m.label || "") + '">' +
          '<span class="film__screen">' +
            (m.poster ? '<img class="film__poster" src="' + m.poster + '" alt="" data-hide-on-error>' : "") +
            '<span class="film__grain"></span>' +
            '<span class="film__rec"><i></i>PLAY</span>' +
            '<span class="film__date">' + (m.date || "") + "</span>" +
            '<span class="film__btn">' + icon("play") + "</span>" +
          "</span>" +
        "</button>" +
        '<p class="film-moment__label">' + (m.label || "Press play") + "</p>" +
      "</div>";
    }
    if (m.type === "envelope") return envelopeHTML(m);
    if (m.type === "guess") {
      var c = CHECKPOINT_COPY[Math.min(checkpointCount++, CHECKPOINT_COPY.length - 1)];
      return '<div class="checkpoint" data-reveal>' +
        '<p class="eyebrow">A little pause</p>' +
        '<h4 class="checkpoint__title">' + c.title + "</h4>" +
        '<p class="checkpoint__text">' + c.text + "</p>" +
        '<form class="guess-form" data-context="inline" autocomplete="off">' +
          '<input type="text" name="guess" placeholder="Hmm, is it…" aria-label="Your guess" spellcheck="false">' +
          '<button type="submit" class="btn btn--rose">Guess</button>' +
        "</form>" +
        '<p class="guess-feedback" aria-live="polite"></p>' +
      "</div>";
    }
    return "";
  }

  var chaptersEl = $(".chapters");
  chaptersEl.innerHTML = S.ages.map(function (a, idx) {
    var moments = a.moments || [];
    var hasKey = moments.some(function (m) { return m.type === "key"; });
    var collectible = moments.filter(function (m) { return m.type === "collectible"; })[0];
    var photos = photoList(a).map(function (src, i) {
      return '<figure class="frame" style="--r:' + ROT[(i + idx) % ROT.length] + "deg;--d:" + (i * 140) + 'ms" data-reveal data-parallax="' + (i % 2 ? 0.05 : -0.04) + '">' +
        '<img src="' + src + '" alt="' + S.name + " at " + a.age + '" loading="lazy" data-ph="Age ' + a.age + " · " + src + '">' +
        (hasKey && i === 0 && !state.key ? '<button class="hidden-key" type="button" aria-label="A tiny golden key">' + icon("key") + "</button>" : "") +
      "</figure>";
    }).join("");
    var item = collectible && state.items.indexOf(collectible.item) === -1
      ? '<button class="collectible" type="button" data-item="' + collectible.item + '" aria-label="Something sparkly. Pick it up">' +
          '<span class="collectible__ring"></span>' + icon(collectible.item) + "</button>"
      : "";
    var rest = moments.filter(function (m) { return m.type !== "collectible" && m.type !== "key"; }).map(function (m) { return momentHTML(m, a); }).join("");

    return '<article class="chapter chapter--' + (a.layout || "single") + " chapter--" + (idx % 2 ? "odd" : "even") + '" id="age-' + a.age + '" data-age="' + a.age + '">' +
      '<header class="chapter__head" data-reveal>' +
        '<p class="chapter__age">Age ' + a.age + "</p>" +
        '<h3 class="chapter__title">' + a.title + "</h3>" +
        '<p class="chapter__text">' + a.text + "</p>" +
      "</header>" +
      '<div class="chapter__photos">' + photos + item + "</div>" +
      (rest ? '<div class="chapter__moments">' + rest + "</div>" : "") +
    "</article>";
  }).join("");

  $('[data-slot="first-letter"]').innerHTML = envelopeHTML(S.firstLetter, { big: true });

  $$("[data-gift]").forEach(function (el) {
    var g = S.gifts[el.getAttribute("data-gift")];
    el.innerHTML =
      '<figure class="gift-card__img"><img src="' + g.image + '" alt="' + g.title + '" data-ph="' + g.title + " · " + g.image + '"></figure>' +
      '<div class="gift-card__body"><p class="eyebrow">' + g.eyebrow + "</p>" +
      '<h3 class="gift-card__title">' + g.title + "</h3>" +
      '<p class="gift-card__text">' + g.text + "</p></div>";
  });

  var cl = S.closingLetter;
  $(".closing__letter").innerHTML =
    '<p class="eyebrow">' + cl.eyebrow + "</p>" +
    '<p class="letter__greeting script">' + cl.greeting + "</p>" +
    cl.paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("") +
    '<p class="letter__signoff">' + cl.signoff + "</p>" +
    '<p class="letter__signature script">' + S.from + "</p>";

  // Images that failed before the error listener was attached (the hero)
  $$("img").forEach(function (img) { if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) toPlaceholder(img); });

  /* ============================================================
     The gate: countdown, then the secret word
     ============================================================ */
  var gate = $(".gate");
  var gateForm = $(".gate__form");
  var gateInput = $("#code");
  var gateMsg = $(".gate__msg");
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }
  var codes = S.codes.map(norm);

  var target = Date.parse(S.countdown.unlockAt);
  var waiting = S.countdown.enabled && Date.now() < target;
  if (waiting) {
    var cd = $(".countdown");
    cd.hidden = false;
    gateInput.disabled = true;
    gateForm.querySelector("button").disabled = true;
    gateForm.classList.add("is-waiting");
    gateMsg.textContent = "The secret word works from midnight.";
    var tick = function () {
      var diff = Math.max(0, target - Date.now());
      var s = Math.floor(diff / 1000);
      $('[data-cd="d"]').textContent = pad(Math.floor(s / 86400));
      $('[data-cd="h"]').textContent = pad(Math.floor(s / 3600) % 24);
      $('[data-cd="m"]').textContent = pad(Math.floor(s / 60) % 60);
      $('[data-cd="s"]').textContent = pad(s % 60);
      if (diff <= 0) {
        clearInterval(timer);
        cd.classList.add("is-done");
        $(".countdown__label").textContent = "It's time. Happy birthday.";
        gateInput.disabled = false;
        gateForm.querySelector("button").disabled = false;
        gateForm.classList.remove("is-waiting");
        gateMsg.textContent = "";
        gateInput.focus();
      }
    };
    var timer = setInterval(tick, 1000);
    tick();
  }

  gateForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (gateInput.disabled) return;
    if (codes.indexOf(norm(gateInput.value)) !== -1) {
      openSite(true);
    } else {
      gateForm.classList.remove("is-wrong");
      void gateForm.offsetWidth;
      gateForm.classList.add("is-wrong");
      gateMsg.textContent = gateInput.value.trim() ? "Not quite. Try again." : "You'll need the secret word.";
    }
  });

  var opened = false;
  function openSite(withSong) {
    if (opened) return;
    opened = true;
    if (withSong) BirthdaySong.unlock(); // must happen inside the tap
    gate.classList.add("is-leaving");
    document.body.classList.remove("is-gated");
    window.scrollTo(0, 0);
    $(".sound-toggle").classList.add("is-visible");
    setTimeout(function () { gate.hidden = true; }, 1600);
    setTimeout(function () {
      $(".hero").classList.add("is-live");
      Petals.burst(reduceMotion ? 0 : 80);
    }, 350);
    if (withSong) setTimeout(playSong, 700);
    refreshTray();
  }

  /* ============================================================
     Happy Birthday + lyrics
     ============================================================ */
  var soundBtn = $(".sound-toggle");
  var soundLabel = $(".sound-toggle__label");
  var lyric = $(".hero__lyric");
  var LYRICS = ["Happy birthday to you", "Happy birthday to you", "Happy birthday, dear " + S.name, "Happy birthday to you"];

  function updateSound() {
    var on = BirthdaySong.isPlaying();
    soundBtn.classList.toggle("is-playing", on);
    soundLabel.textContent = on ? "Playing" : "Play the song";
    soundBtn.setAttribute("aria-label", on ? "Stop the song" : "Play Happy Birthday");
  }
  function playSong() {
    BirthdaySong.play({
      onLine: function (i) {
        lyric.classList.remove("is-on");
        void lyric.offsetWidth;
        lyric.textContent = LYRICS[i];
        lyric.classList.add("is-on");
      },
      onEnd: function () { lyric.classList.remove("is-on"); updateSound(); }
    });
    updateSound();
  }
  soundBtn.addEventListener("click", function () {
    BirthdaySong.unlock();
    if (BirthdaySong.isPlaying()) BirthdaySong.stop(); else playSong();
    updateSound();
  });
  $(".closing__replay").addEventListener("click", function () {
    BirthdaySong.unlock(); playSong(); Petals.burst(50);
  });

  /* ============================================================
     Scrollytelling: reveals, the age tracker, gentle parallax
     ============================================================ */
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealObs.unobserve(en.target); }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal]").forEach(function (el) { revealObs.observe(el); });

  var trackerNum = $(".tracker__num span");
  var tracker = $(".tracker");
  var currentAge = null;
  function setAge(age) {
    if (age === currentAge) return;
    currentAge = age;
    trackerNum.classList.remove("is-flip");
    void trackerNum.offsetWidth;
    trackerNum.textContent = age;
    trackerNum.classList.add("is-flip");
  }
  var ageObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) setAge(Number(en.target.getAttribute("data-age")));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$(".chapter").forEach(function (c) { ageObs.observe(c); });

  var journey = $(".journey__body");
  var fill = $(".tracker__fill");
  var parallaxEls = $$("[data-parallax]");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = window.innerHeight;
      var r = journey.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height));
      fill.style.transform = "scaleY(" + p + ")";
      fill.style.setProperty("--p", p);
      tracker.classList.toggle("is-active", r.top < vh * 0.5 && r.bottom > vh * 0.5);
      if (reduceMotion) return;
      parallaxEls.forEach(function (el) {
        var b = el.getBoundingClientRect();
        if (b.bottom < -100 || b.top > vh + 100) return;
        var off = (b.top + b.height / 2 - vh / 2) * Number(el.getAttribute("data-parallax"));
        el.style.translate = "0 " + off.toFixed(1) + "px";
      });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ============================================================
     Envelopes
     ============================================================ */
  document.addEventListener("click", function (e) {
    var env = e.target.closest(".env");
    if (!env) return;
    var wrap = env.closest(".env-moment");
    if (wrap.classList.contains("is-open")) return;
    wrap.classList.add("is-opening");
    env.setAttribute("aria-expanded", "true");
    setTimeout(function () {
      wrap.classList.add("is-open");
      Petals.burst(18, { from: env });
    }, reduceMotion ? 0 : 1100);
  });

  /* ============================================================
     Home videos
     ============================================================ */
  var videoModal = $("#video-modal");
  var video = $("video", videoModal);
  var videoMissing = $(".modal__video-missing", videoModal);
  document.addEventListener("click", function (e) {
    var f = e.target.closest(".film");
    if (!f) return;
    if (BirthdaySong.isPlaying()) { BirthdaySong.stop(); updateSound(); }
    var src = f.getAttribute("data-src");
    videoMissing.hidden = true;
    video.hidden = false;
    video.src = src;
    showModal(videoModal);
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  });
  video.addEventListener("error", function () {
    video.hidden = true;
    videoMissing.hidden = false;
    videoMissing.innerHTML = "This video is still on its way.<small>" + video.getAttribute("src") + "</small>";
  });
  videoModal.addEventListener("close", function () { video.pause(); video.removeAttribute("src"); video.load(); });

  function showModal(d) {
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  // Click on the backdrop closes a dialog
  $$("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  });

  /* ============================================================
     Toasts
     ============================================================ */
  var toastEl = $(".toast");
  var toastQ = [], toastBusy = false, toastTimer;
  function toast(o) {
    toastQ.push(o);
    if (!toastBusy) nextToast();
    else { clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 1400); }
  }
  function nextToast() {
    var o = toastQ.shift();
    if (!o) { toastBusy = false; return; }
    toastBusy = true;
    $(".toast__icon", toastEl).innerHTML = o.icon ? icon(o.icon) : "";
    $(".toast__title", toastEl).textContent = o.title || "";
    $(".toast__text", toastEl).textContent = o.text || "";
    var act = $(".toast__action", toastEl);
    act.hidden = !o.action;
    act.textContent = o.action ? o.action.label : "";
    act.onclick = o.action ? function () { hideToast(); o.action.run(); } : null;
    toastEl.classList.toggle("toast--gold", !!o.gold);
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, o.ms || 5200);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    toastEl.classList.remove("is-on");
    setTimeout(nextToast, 450);
  }
  toastEl.addEventListener("mouseenter", function () { clearTimeout(toastTimer); });
  toastEl.addEventListener("mouseleave", function () { if (toastEl.classList.contains("is-on")) toastTimer = setTimeout(hideToast, 2500); });

  /* ============================================================
     The collection tray
     ============================================================ */
  var tray = $(".tray");
  var trayBar = $(".tray__bar");
  var trayPanel = $("#tray-panel");
  var slotsEl = $(".tray__slots");
  slotsEl.innerHTML = ITEM_ORDER.map(function (id) {
    return '<span class="slot" data-slot="' + id + '">' + icon(id) + "</span>";
  }).join("");

  function gameRevealed() { return state.items.length >= 3 || state.guessed; }

  function refreshTray() {
    var n = state.items.length;
    tray.hidden = !(n || state.key) || !opened;
    $$(".slot", slotsEl).forEach(function (s) {
      s.classList.toggle("is-filled", state.items.indexOf(s.getAttribute("data-slot")) !== -1);
    });
    $(".tray__key").hidden = !state.key;
    $(".tray__key").innerHTML = icon("key");
    $(".tray__count").textContent = n + " / " + TOTAL;
    $(".tray__intro").textContent = state.guessed
      ? "You worked it out. These were all clues to your big present."
      : n >= TOTAL ? "You've found every one. You know what it is… don't you?"
      : gameRevealed() ? "These aren't random. Every one is a clue to your big present."
      : "Some curious little things you've picked up along the way.";
    $(".tray__list").innerHTML = ITEM_ORDER.map(function (id, i) {
      var have = state.items.indexOf(id) !== -1, it = S.items[id];
      if (!have) return '<li class="tray__item is-missing"><span class="tray__ico">?</span><span><strong>Still hiding</strong><em>Somewhere in your story…</em></span></li>';
      return '<li class="tray__item"><span class="tray__ico">' + icon(id) + "</span><span><strong>" + it.name + "</strong>" +
        (gameRevealed() ? "<em>" + it.clue + "</em>" : "<em>A strange little thing.</em>") + "</span></li>";
    }).join("") + (state.key ? '<li class="tray__item tray__item--key"><span class="tray__ico">' + icon("key") + '</span><span><strong>A little golden key</strong><em>' + (state.chest ? "It opened your first present." : "It must open something…") + "</em></span></li>" : "");
    var gb = $(".tray__guess");
    gb.hidden = !gameRevealed();
    gb.textContent = state.guessed ? "Go to your big present" : "Make a guess";
    $(".finale__progress").textContent = "You've found " + n + " of " + TOTAL + " clues." + (n < TOTAL ? " Some are still hiding further up." : "");
  }

  function setTray(open) {
    trayPanel.hidden = !open;
    trayBar.setAttribute("aria-expanded", String(open));
    tray.classList.toggle("is-open", open);
  }
  trayBar.addEventListener("click", function () { setTray(trayPanel.hidden); });
  document.addEventListener("click", function (e) {
    if (!trayPanel.hidden && !e.target.closest(".tray") && !e.target.closest("[data-open-tray]") && !e.target.closest(".toast")) setTray(false);
  });
  $$("[data-open-tray]").forEach(function (b) { b.addEventListener("click", function () { tray.hidden = false; setTray(true); }); });
  $(".tray__guess").addEventListener("click", function () {
    setTray(false);
    if (state.guessed) return goTo("finale");
    openGuess();
  });

  // Fly a picked-up thing from where it was into its slot in the tray
  function fly(fromEl, toEl, html, cb) {
    var a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    if (reduceMotion || !a.width || !b.width) { cb(); return; }
    var f = document.createElement("div");
    f.className = "flyer";
    f.innerHTML = html;
    f.style.cssText = "left:" + a.left + "px;top:" + a.top + "px;width:" + a.width + "px;height:" + a.height + "px";
    document.body.appendChild(f);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    var s = b.width / a.width;
    var anim = f.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: "translate(" + dx * 0.35 + "px," + (dy * 0.35 - 90) + "px) scale(1.5)", opacity: 1, offset: 0.35 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")", opacity: 0.9 }
    ], { duration: 1000, easing: "cubic-bezier(.5,0,.3,1)" });
    anim.onfinish = function () { f.remove(); cb(); };
  }

  function pop(el) { el.classList.remove("is-pop"); void el.offsetWidth; el.classList.add("is-pop"); }

  document.addEventListener("click", function (e) {
    var c = e.target.closest(".collectible");
    if (!c || c.classList.contains("is-taken")) return;
    var id = c.getAttribute("data-item");
    if (state.items.indexOf(id) === -1) state.items.push(id);
    save();
    c.classList.add("is-taken");
    tray.hidden = false;
    var slot = $('[data-slot="' + id + '"]', slotsEl);
    Petals.burst(10, { from: c, gold: true });
    fly($("svg", c), slot, icon(id), function () {
      refreshTray();
      pop(slot);
      announceItem(id);
    });
    setTimeout(function () { c.remove(); }, 400);
  });

  function announceItem(id) {
    var n = state.items.length, it = S.items[id];
    if (n === 1) toast({ icon: id, title: "Oh? What's this?", text: it.name + ". Keep hold of it for now." });
    else if (n === 2) toast({ icon: id, title: "Another one.", text: it.name + ". Funny, that." });
    else if (n === 3 && !state.guessed) toast({ icon: id, title: "These aren't random.", ms: 9000,
      text: "Every little thing you find is a clue to your big present. Collect them all, and see if you can guess it.",
      action: { label: "Read the clues", run: function () { setTray(true); } } });
    else if (n === TOTAL && !state.guessed) toast({ icon: id, title: "That's all " + TOTAL + ".", ms: 9000,
      text: it.clue + " You know what it is… don't you?",
      action: { label: "Make a guess", run: openGuess } });
    else toast({ icon: id, title: "Clue " + n + " of " + TOTAL, text: it.clue, ms: 7500 });
  }

  /* ---------- The hidden key ---------- */
  document.addEventListener("click", function (e) {
    var k = e.target.closest(".hidden-key");
    if (!k) return;
    state.key = true; save();
    k.classList.add("is-taken");
    tray.hidden = false;
    refreshTray();
    Petals.burst(14, { from: k, gold: true });
    fly($("svg", k), $(".tray__key"), icon("key"), function () {
      pop($(".tray__key"));
      toast({ icon: "key", gold: true, title: "A little golden key", ms: 8000,
        text: state.chestTried ? "That's what the chest needed." : "How tiny. I wonder what it opens…",
        action: state.chestTried ? { label: "Back to the chest", run: function () { goTo("chest"); } } : null });
    });
    setTimeout(function () { k.remove(); }, 300);
  });

  /* ============================================================
     Guessing the big present
     ============================================================ */
  function has(g, words) { return words.some(function (w) { return g.indexOf(" " + w + " ") !== -1; }); }
  var DEFAULT_NOS = [
    "Not quite. Keep collecting.",
    "Nope! Take another look at your clues.",
    "Good guess… but no.",
    "Hmm, no. Think about the little things you've found.",
    "Warmer than last time? Honestly, no."
  ];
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
      return { ok: false, msg: "Ooh, I like the ambition. But think south-east." };
    if (has(g, ["trip", "travel", "holiday", "vacation", "flight", "flights", "journey", "beach", "island", "abroad", "getaway", "tour", "cruise", "adventure", "asia"]))
      return { ok: false, msg: "Warm. Very warm. But where?" };
    if (has(g, ["phone", "iphone", "laptop", "car", "money", "cash", "bag", "watch", "ring", "necklace", "jewellery", "jewelry", "makeup", "perfume", "shoes", "dress", "puppy", "dog", "cat"]))
      return { ok: false, msg: "Lovely… but no. Think bigger. Think further away." };
    if (has(g, ["idk", "no idea", "dont know", "don t know", "not sure", "help", "hint"]))
      return { ok: false, msg: "Look at what you've collected. Food, a hat, a lantern… where would you find all of them?" };
    state.wrong++; save();
    if (state.wrong >= 6) return { ok: false, msg: "Here's a big hint: the ticket stub says PQC. Look it up if you have to!" };
    return { ok: false, msg: DEFAULT_NOS[state.wrong % DEFAULT_NOS.length] };
  }

  var guessModal = $("#guess-modal");
  var winModal = $("#win-modal");
  function openGuess() {
    var f = $(".guess-feedback", guessModal);
    f.textContent = ""; f.className = "guess-feedback";
    $("input", guessModal).value = "";
    showModal(guessModal);
    setTimeout(function () { $("input", guessModal).focus(); }, 60);
  }

  document.addEventListener("submit", function (e) {
    var form = e.target.closest(".guess-form");
    if (!form) return;
    e.preventDefault();
    var input = $("input", form);
    var fb = form.nextElementSibling;
    var r = judge(input.value);
    fb.className = "guess-feedback";
    if (!r.ok) {
      void fb.offsetWidth;
      fb.textContent = r.msg;
      fb.classList.add("is-no");
      form.classList.remove("is-wrong"); void form.offsetWidth; form.classList.add("is-wrong");
      return;
    }
    var ctx = form.getAttribute("data-context");
    state.guessed = true; save();
    refreshTray();
    markSolved();
    if (ctx === "finale") { openFinale(true); return; }
    if (guessModal.open) guessModal.close();
    Petals.burst(90);
    showModal(winModal);
  });

  function markSolved() {
    $$(".checkpoint").forEach(function (c) {
      c.classList.add("is-solved");
      $(".guess-form", c).hidden = true;
      var fb = $(".guess-feedback", c);
      fb.className = "guess-feedback is-yes";
      fb.textContent = "You got it! It's waiting for you at the very end.";
    });
  }

  function goTo(id) {
    $$("dialog[open]").forEach(function (d) { d.close(); });
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-goto]");
    if (b) goTo(b.getAttribute("data-goto"));
  });

  /* ============================================================
     Gift one: the chest
     ============================================================ */
  var chestSec = $("#chest");
  var chestBtn = $(".chest");
  var chestMsg = $(".chest__msg");
  var chestBack = $(".chest__back");
  var keyAge = (S.ages.filter(function (a) { return (a.moments || []).some(function (m) { return m.type === "key"; }); })[0] || {}).age;
  chestBack.textContent = "Take me back to when you were " + (keyAge != null ? keyAge : "little");

  chestBtn.addEventListener("click", function () {
    if (state.chest || chestSec.classList.contains("is-unlocking")) return;
    if (!state.key) {
      state.chestTried = true; save();
      chestBtn.classList.remove("is-shake"); void chestBtn.offsetWidth; chestBtn.classList.add("is-shake");
      chestMsg.innerHTML = "It's locked.<br>Somewhere back in your childhood, something small and golden is hiding. Around the time you hit double digits, perhaps…";
      chestBack.hidden = false;
      return;
    }
    openChest(true);
  });
  chestBack.addEventListener("click", function () { if (keyAge != null) goTo("age-" + keyAge); });

  function openChest(animate) {
    state.chest = true; save(); refreshTray();
    chestBack.hidden = true;
    if (!animate) { chestSec.classList.add("is-unlocking", "is-open", "is-revealed"); chestMsg.textContent = ""; return; }
    chestMsg.textContent = "Click.";
    chestSec.classList.add("is-unlocking");
    wait(1000).then(function () {
      chestSec.classList.add("is-open");
      chestMsg.textContent = "";
      Petals.burst(40, { from: chestBtn, gold: true });
      return wait(700);
    }).then(function () { chestSec.classList.add("is-revealed"); });
  }

  /* ============================================================
     Gift two: the wrapped box
     ============================================================ */
  var boxSec = $("#box");
  $(".giftbox").addEventListener("click", function () {
    if (state.box) return;
    openBox(true);
  });
  function openBox(animate) {
    state.box = true; save();
    boxSec.classList.add("is-open");
    $(".box__msg").textContent = "";
    if (!animate) { boxSec.classList.add("is-revealed"); return; }
    wait(1200).then(function () {
      boxSec.classList.add("is-revealed");
      Petals.burst(40, { from: $(".giftbox") });
    });
  }

  /* ============================================================
     Gift three: the big reveal
     ============================================================ */
  function openFinale(animate) {
    var T = S.trip, fin = $("#finale");
    $(".finale__lead").textContent = T.lead;
    $(".finale__dest").innerHTML = T.destination.split("").map(function (ch, i) {
      return '<span style="--i:' + i + '">' + ch + "</span>";
    }).join("");
    $(".pass").innerHTML =
      '<div class="pass__main">' +
        '<div class="pass__head"><span>Boarding pass</span><span>A birthday adventure</span></div>' +
        '<div class="pass__route">' +
          '<div class="pass__city"><small>From</small><strong>HOME</strong><span>Wherever you are</span></div>' +
          '<div class="pass__plane"><i></i>' + icon("plane", "pass__plane-ico") + "<i></i></div>" +
          '<div class="pass__city pass__city--to"><small>To</small><strong>' + T.code + "</strong><span>" + T.place + "</span></div>" +
        "</div>" +
        '<dl class="pass__meta">' +
          "<div><dt>Passenger</dt><dd>" + S.name.toUpperCase() + "</dd></div>" +
          "<div><dt>Date</dt><dd>" + T.date + "</dd></div>" +
          "<div><dt>Seat</dt><dd>Window, obviously</dd></div>" +
          "<div><dt>Fare</dt><dd>Paid in full, with love</dd></div>" +
        "</dl>" +
      "</div>" +
      '<div class="pass__stub">' +
        "<div><small>Gate</small><strong>" + S.age + "</strong></div>" +
        "<div><small>Class</small><strong>Birthday</strong></div>" +
        '<div class="pass__barcode"></div>' +
      "</div>";
    $(".checklist").innerHTML = T.checklist.map(function (c, i) {
      return '<li style="--i:' + i + '">' + icon("check", "checklist__tick") + "<span>" + c[0] + "</span><em>" + c[1] + "</em></li>";
    }).join("");
    $(".experiences").innerHTML = T.experiences.map(function (x, i) {
      return '<div class="exp" style="--i:' + i + '" data-reveal>' + icon(x.icon, "exp__ico") + "<h5>" + x.title + "</h5><p>" + x.text + "</p></div>";
    }).join("");
    $$(".exp").forEach(function (el) { revealObs.observe(el); });

    $(".finale__locked").hidden = true;
    var open = $(".finale__open");
    open.hidden = false;
    if (!animate) { fin.classList.add("is-unlocked", "is-settled"); return; }
    fin.classList.add("is-unlocked");
    open.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(function () { Petals.burst(reduceMotion ? 0 : 120); }, 500);
    setTimeout(function () { Petals.burst(reduceMotion ? 0 : 50); }, 2400);
  }

  /* ============================================================
     Petals: a light canvas flurry for the big moments
     ============================================================ */
  var Petals = (function () {
    var cv = $(".petals"), cx = cv.getContext("2d"), list = [], raf = null, dpr = 1;
    var PINKS = ["#f2c9cc", "#e9b0b5", "#f7dcdc", "#dca0a7", "#fbeee6"];
    var GOLDS = ["#e8cf9a", "#d9b574", "#f4e4bf"];
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    }
    size();
    window.addEventListener("resize", size);
    function burst(n, o) {
      o = o || {};
      var origin = null;
      if (o.from) { var r = o.from.getBoundingClientRect(); origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
      for (var i = 0; i < n; i++) {
        var cols = o.gold ? (Math.random() < .6 ? GOLDS : PINKS) : (Math.random() < .12 ? GOLDS : PINKS);
        list.push(origin ? {
          x: origin.x, y: origin.y,
          vx: (Math.random() - .5) * 7, vy: -Math.random() * 6 - 2,
          s: 4 + Math.random() * 5, r: Math.random() * 6.28, vr: (Math.random() - .5) * .2,
          f: Math.random() * 6.28, c: cols[(Math.random() * cols.length) | 0], t: 0, life: 110 + Math.random() * 60, g: .14
        } : {
          x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6,
          vx: (Math.random() - .5) * 1.2, vy: 1 + Math.random() * 1.6,
          s: 6 + Math.random() * 8, r: Math.random() * 6.28, vr: (Math.random() - .5) * .06,
          f: Math.random() * 6.28, c: cols[(Math.random() * cols.length) | 0], t: 0, life: 900, g: 0
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step() {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, innerWidth, innerHeight);
      list = list.filter(function (p) {
        p.t++;
        if (p.g) { p.vy += p.g; p.vx *= .98; } else { p.x += Math.sin(p.t / 30 + p.f) * .7; }
        p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += .05;
        var alpha = p.g ? Math.max(0, 1 - p.t / p.life) : 1;
        if (p.y > innerHeight + 30 || alpha <= 0 || p.t > p.life) return false;
        cx.save();
        cx.translate(p.x, p.y);
        cx.rotate(p.r);
        cx.scale(Math.cos(p.f) * .9 + .1, 1);
        cx.globalAlpha = alpha * .95;
        cx.fillStyle = p.c;
        cx.beginPath();
        cx.moveTo(0, -p.s);
        cx.bezierCurveTo(p.s * .9, -p.s * .6, p.s * .7, p.s * .7, 0, p.s);
        cx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .6, 0, -p.s);
        cx.fill();
        cx.restore();
        return true;
      });
      raf = list.length ? requestAnimationFrame(step) : null;
      if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
    }
    return { burst: function (n, o) { if (n > 0) burst(n, o); } };
  })();

  /* ============================================================
     Put back anything she's already done on an earlier visit
     ============================================================ */
  if (state.chest) openChest(false);
  if (state.box) openBox(false);
  if (state.guessed) { markSolved(); openFinale(false); }
  refreshTray();

  if (params.has("skip")) openSite(false);
  else setTimeout(function () { if (!gateInput.disabled) gateInput.focus(); }, 400);
})();
