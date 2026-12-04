/* script.js - builds every screen from content.js. You normally do NOT need to edit this file. */
(function () {
  "use strict";
  const C = websiteContent;
  const app = document.getElementById("app");

  /* ---------- small helpers ---------- */
  // el("p","cls","text") makes <p class="cls">text</p>. Uses textContent, so text is always safe.
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function btn(text, cls, onClick) {
    const b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;
  // go() plays a page-turn (or book-opening on the cover) before changing screens.
  function go(hash) {
    const page = app.firstElementChild;
    if (reduce || !page || busy) { location.hash = hash; return; }
    busy = true;
    const isCover = page.classList.contains("cover") && hash === "prologue";
    page.classList.add(isCover ? "opening" : "leaving");
    setTimeout(() => { busy = false; location.hash = hash; }, isCover ? 560 : 330);
  }
  // reveal(): the element "inks in" the first time it scrolls into view.
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  function reveal(node, delay) {
    if (!io) return node;
    node.classList.add("reveal");
    if (delay) node.style.animationDelay = delay + "ms";
    io.observe(node);
    return node;
  }
  function paragraphs(list) {
    const box = el("div", "prose");
    list.forEach(t => box.appendChild(reveal(el("p", "", t))));
    return box;
  }
  const FLOWER = '<svg class="flower" viewBox="0 0 64 64" aria-hidden="true"><g fill="#C58F91" opacity=".85"><circle cx="32" cy="14" r="10"/><circle cx="50" cy="28" r="10"/><circle cx="43" cy="49" r="10"/><circle cx="21" cy="49" r="10"/><circle cx="14" cy="28" r="10"/></g><circle cx="32" cy="34" r="8" fill="#C6A46A"/></svg>';
  const ENVELOPE = '<svg class="env" viewBox="0 0 80 56" aria-hidden="true"><rect x="2" y="4" width="76" height="48" rx="3" fill="#F5EFE3" stroke="#8B7055" stroke-width="2"/><path d="M3 6l37 28L77 6" fill="none" stroke="#8B7055" stroke-width="2"/><circle cx="40" cy="34" r="6" fill="#C58F91"/></svg>';

  /* ---------- music ---------- */
  const dock = document.getElementById("music-dock");
  const panel = document.getElementById("music-panel");
  const toggle = document.getElementById("music-toggle");
  const bgPlay = document.getElementById("bg-play");
  const bgMute = document.getElementById("bg-mute");
  let bg = null, bgOk = false, chapterAudio = null, chapterBtn = null, bgWasPlaying = false;

  if (C.backgroundMusic) {
    bg = new Audio(C.backgroundMusic);
    bg.loop = true; bg.preload = "none"; bgOk = true;
    bg.addEventListener("error", () => { bgOk = false; dock.hidden = true; }); // missing file: hide controls
  }
  function refreshDock() {
    bgPlay.textContent = bg && !bg.paused ? "Pause music" : "Play music";
    bgMute.textContent = bg && bg.muted ? "Unmute" : "Mute";
  }
  function playBg() { if (bg && bgOk) bg.play().then(refreshDock).catch(refreshDock); }
  toggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
  });
  bgPlay.addEventListener("click", () => {
    boxYield();
    stopChapterSong(false);
    if (bg.paused) playBg(); else { bg.pause(); refreshDock(); }
  });
  bgMute.addEventListener("click", () => { bg.muted = !bg.muted; if (chapterAudio) chapterAudio.muted = bg.muted; if (box.audio) box.audio.muted = bg.muted; refreshDock(); });

  // Chapter songs: only one sound at a time. The background music pauses, then resumes afterward.
  function playChapterSong(src, button) {
    stopChapterSong(false);
    bgWasPlaying = bg && !bg.paused;
    if (bg) bg.pause();
    chapterAudio = new Audio(src);
    chapterAudio.muted = bg ? bg.muted : false;
    chapterBtn = button;
    chapterAudio.addEventListener("ended", () => stopChapterSong(true));
    chapterAudio.addEventListener("error", () => { button.textContent = "Song file not found"; button.disabled = true; stopChapterSong(true); });
    chapterAudio.play().catch(() => {});
    button.textContent = "Stop chapter song";
    refreshDock();
  }
  function stopChapterSong(resumeBg) {
    if (!chapterAudio) return;
    chapterAudio.pause(); chapterAudio = null;
    if (chapterBtn && !chapterBtn.disabled) chapterBtn.textContent = "Play chapter song";
    chapterBtn = null;
    if (resumeBg && bgWasPlaying) playBg();
    refreshDock();
  }
  // Videos have their own sound: pause the music while a video plays, resume afterwards.
  let bgPausedForVideo = false;
  function onVideoPlay(v) {
    document.querySelectorAll("video").forEach(o => { if (o !== v) o.pause(); });
    stopChapterSong(false);
    if (bg && !bg.paused) { bgPausedForVideo = true; bg.pause(); refreshDock(); }
  }
  function onVideoStop() {
    if (!bgPausedForVideo) return;
    if ([...document.querySelectorAll("video")].some(x => !x.paused && !x.ended)) return;
    bgPausedForVideo = false; playBg();
  }
  function songControls(song) {
    if (!song) return null;                       // no song configured: hide the control
    const row = el("div", "song");
    const b = btn("Play chapter song", "chip", () => { chapterAudio && chapterBtn === b ? stopChapterSong(true) : playChapterSong(song, b); });
    row.appendChild(b);
    row.appendChild(btn("Back to background music", "chip", () => { stopChapterSong(false); playBg(); }));
    return row;
  }

  /* ---------- music box (epilogue): disc spins + needle lowers while the song plays ---------- */
  const box = { audio: null, bgWas: false, active: false, ui: null };
  function boxPlay(src, ui) {
    stopChapterSong(false);
    if (!box.active) box.bgWas = !!(bg && !bg.paused);   // remember if the background music was on
    box.active = true;
    if (bg) bg.pause();
    if (!box.audio && src) {
      box.audio = new Audio(src); box.audio.loop = true; box.audio.muted = bg ? bg.muted : false;
      box.audio.addEventListener("error", () => { box.audio = null; ui.note("The song file isn't added yet, so the box only turns for now."); });
    }
    if (box.audio) box.audio.play().catch(() => {});
    ui.setPlaying(true); refreshDock();
  }
  function boxPause(ui) { if (box.audio) box.audio.pause(); ui.setPlaying(false); }   // the position is kept
  function boxYield() {                                  // the dock's play button takes over
    if (!box.active) return;
    if (box.audio) box.audio.pause();
    if (box.ui) box.ui.setPlaying(false);
    box.active = false; box.bgWas = false;
  }
  function boxLeave() {                                  // leaving the epilogue: stop, bring the background music back
    if (box.audio) { box.audio.pause(); box.audio = null; }
    if (box.active) { box.active = false; if (box.bgWas) playBg(); box.bgWas = false; }
    box.ui = null;
  }
  function musicBox(cfg) {
    if (!cfg) return null;
    const wrap = el("section", "mbox-wrap");
    wrap.setAttribute("aria-label", cfg.label);
    wrap.appendChild(el("p", "mbox-label", cfg.label));
    const mb = el("div", "mbox");
    const discBtn = el("button", "disc-btn"); discBtn.type = "button";
    const disc = el("div", "disc");
    if (cfg.disc) {
      const img = el("img"); img.alt = cfg.discAlt || "";
      img.addEventListener("error", () => img.remove());
      img.src = cfg.disc; disc.appendChild(img);
    }
    discBtn.appendChild(disc);
    const arm = el("div", "arm"); arm.appendChild(el("span", "needle"));
    mb.appendChild(discBtn); mb.appendChild(arm); mb.appendChild(el("span", "pivot"));
    wrap.appendChild(mb);
    const note = el("p", "hand center mbox-note"); note.setAttribute("aria-live", "polite");
    let playing = false;
    const toggleBtn = btn("", "btn ghost", () => toggle());
    const ui = {
      setPlaying(v) {
        playing = v; mb.classList.toggle("playing", v);
        toggleBtn.textContent = v ? "❚❚ Pause" : "▶ Play the song";
        discBtn.setAttribute("aria-label", v ? "Pause the song" : "Play the song");
        discBtn.setAttribute("aria-pressed", String(v));
      },
      note(t) { note.textContent = t; }
    };
    function toggle() { if (playing) boxPause(ui); else boxPlay(cfg.song, ui); }
    discBtn.addEventListener("click", () => toggle());
    ui.setPlaying(false);
    box.ui = ui;
    wrap.appendChild(toggleBtn); wrap.appendChild(note);
    return wrap;
  }

  /* ---------- lightbox ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let lbList = [], lbIndex = 0, lbOpener = null, touchX = null;
  function showPhoto(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIndex].src;
    lbImg.alt = lbList[lbIndex].caption || "Photo";
    lbCap.textContent = lbList[lbIndex].caption || "";
    const many = lbList.length > 1;
    document.getElementById("lb-prev").hidden = !many;
    document.getElementById("lb-next").hidden = !many;
  }
  function openLightbox(list, i, opener) {
    lbList = list; lbOpener = opener; showPhoto(i);
    lb.hidden = false; document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function closeLightbox() {
    lb.hidden = true; document.body.style.overflow = "";
    if (lbOpener) lbOpener.focus();
  }
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => showPhoto(lbIndex - 1));
  document.getElementById("lb-next").addEventListener("click", () => showPhoto(lbIndex + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") closeLightbox(); }); // tap outside to close
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {            // swipe left/right
    if (touchX === null || lbList.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 50) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
  });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && lbList.length > 1) showPhoto(lbIndex - 1);
    if (e.key === "ArrowRight" && lbList.length > 1) showPhoto(lbIndex + 1);
  });

  function gallery(photos, altBase, videos) {
    photos = photos || []; videos = videos || [];
    if (!photos.length && !videos.length) return null;     // nothing to show: gallery hidden
    const g = el("div", "gallery");
    photos.forEach((p, i) => {
      const b = el("button", "polaroid"); b.type = "button";
      b.setAttribute("aria-label", "Open photo " + (i + 1) + (p.caption ? ": " + p.caption : ""));
      const img = el("img"); img.loading = "lazy"; img.alt = p.caption || altBase;
      img.addEventListener("load", () => img.classList.add("dev")); // photo "develops" like a Polaroid
      img.src = p.src;
      img.addEventListener("error", () => { img.replaceWith(el("div", "photo-missing", "Photo not found yet")); }); // missing file never breaks the page
      b.appendChild(img);
      if (p.caption) b.appendChild(el("span", "", p.caption));
      b.addEventListener("click", () => openLightbox(photos, i, b));
      reveal(b, (i % 2) * 140);
      g.appendChild(b);
    });
    videos.forEach((v, k) => {                                // short video cards
      const card = el("div", "polaroid vcard");
      const vid = el("video"); vid.controls = true; vid.preload = "metadata";
      vid.setAttribute("playsinline", ""); vid.setAttribute("aria-label", v.caption || "Video");
      if (v.poster) vid.poster = v.poster;
      vid.addEventListener("play", () => onVideoPlay(vid));
      vid.addEventListener("pause", onVideoStop);
      vid.addEventListener("ended", onVideoStop);
      vid.addEventListener("error", () => vid.replaceWith(el("div", "photo-missing", "Video not available yet")));
      vid.src = v.src + (v.poster ? "" : "#t=0.1");          // #t=0.1 makes phones show a first frame
      card.appendChild(vid);
      if (v.caption) card.appendChild(el("span", "", v.caption));
      reveal(card, ((photos.length + k) % 2) * 140);
      g.appendChild(card);
    });
    return g;
  }

  /* ---------- little line icons used as stickers (clock, hourglass, camera...) ---------- */
  const ICONS = {
    clock: '<circle cx="12" cy="12" r="9"/><path class="hr" d="M12 12l3 2"/><path class="min" d="M12 12V6.5"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h2M12 14h2"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.5-3h4l1.5 3"/>',
    film: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 3v18M16 3v18M4 8h4M4 13h4M4 18h4M16 8h4M16 13h4M16 18h4"/>',
    plane: '<path d="M21 3L3 10.5l7 2.5 2.5 7.5z"/><path d="M10 13L21 3"/>',
    ticket: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M15 6v12" stroke-dasharray="2 2"/>',
    gamepad: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".7"/><circle cx="17.5" cy="14" r=".7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5l-5.3 2.9 1.2-6L3.4 9.3l6-.7z"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    cloud: '<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1A4.5 4.5 0 0 1 17 18z"/>',
    envelope: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5"/>',
    flower: '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="6" r="2.8"/><circle cx="17.3" cy="10" r="2.8"/><circle cx="15.3" cy="16.3" r="2.8"/><circle cx="8.7" cy="16.3" r="2.8"/><circle cx="6.7" cy="10" r="2.8"/>',
    leaf: '<path d="M5 19C5 10 11 5 20 4c0 9-5 15-13 15zM5 19l8-8"/>',
    signpost: '<path d="M12 3v18M5 6h11l3 2.5-3 2.5H5zM19 14H8l-3 2.5L8 19h11z"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    gift: '<rect x="4" y="10" width="16" height="10" rx="1"/><path d="M3 7h18v3H3zM12 7v13M12 7c-3 0-4-4-1.5-4S12 7 12 7zM12 7c3 0 4-4 1.5-4S12 7 12 7z"/>'
  };
  function icon(name, i) {
    if (!ICONS[name]) return null;
    const w = el("span", "ico ico-" + name); w.style.setProperty("--i", i || 0);
    w.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
    return w;
  }
  function stickers(names, centered) {                 // a row of small animated icons
    if (!names || !names.length) return null;
    const row = el("div", "stickers" + (centered ? " center" : "")); row.setAttribute("aria-hidden", "true");
    names.forEach((n, i) => { const ic = icon(n, i); if (ic) row.appendChild(ic); });
    return row;
  }
  function watermarks(page, names) {                   // two big faint icons in the page corners
    if (!names || !names.length) return;
    [["a", names[0]], ["b", names[Math.min(1, names.length - 1)]]].forEach(([pos, n]) => {
      const ic = icon(n, 0); if (!ic) return;
      ic.className = "mark " + pos; ic.setAttribute("aria-hidden", "true"); page.appendChild(ic);
    });
  }

  /* ---------- screens ---------- */
  let lastChapter = null;

  function cover() {
    const p = el("section", "page cover");
    if (C.coverLabel) p.appendChild(el("p", "hand tag", C.coverLabel));
    p.insertAdjacentHTML("beforeend", FLOWER);
    const h = el("h1"); h.setAttribute("aria-label", C.title);
    let n = 0;
    C.title.split(" ").forEach((w, wi, arr) => {          // letters appear one by one, like ink
      const word = el("span", "word"); word.setAttribute("aria-hidden", "true");
      [...w].forEach(ch => { const l = el("span", "ink", ch); l.style.animationDelay = (300 + n++ * 45) + "ms"; word.appendChild(l); });
      h.appendChild(word);
      if (wi < arr.length - 1) h.appendChild(document.createTextNode(" "));
    });
    p.appendChild(h);
    p.appendChild(el("p", "sub", C.subtitle));
    p.appendChild(btn(C.openButtonText, "btn", () => { playBg(); go("prologue"); })); // music starts only after this click
    p.appendChild(el("p", "hand", C.coverNote));
    return p;
  }

  function prologue() {
    const p = el("section", "page");
    p.appendChild(el("p", "hand", C.prologue.label));
    p.appendChild(el("h2", "", C.prologue.title));
    p.appendChild(paragraphs(C.prologue.text));
    p.appendChild(el("div", "torn"));
    p.appendChild(btn(C.prologue.buttonText, "btn", () => go("contents")));
    return p;
  }

  function contents() {
    const p = el("section", "page");
    p.appendChild(el("h2", "", C.contentsTitle));
    const ul = el("ul", "toc");
    let k = 0;
    function entry(num, title, summary, hash, id) {
      const li = el("li"); li.style.animationDelay = (k++ * 70) + "ms";
      const b = el("button"); b.type = "button";
      if (id === lastChapter) b.setAttribute("aria-current", "true");
      b.appendChild(el("span", "num", num));
      const wrap = el("span");
      wrap.appendChild(el("span", "t", title));
      if (summary) wrap.appendChild(el("small", "", summary));
      b.appendChild(wrap);
      b.addEventListener("click", () => go(hash));
      li.appendChild(b); ul.appendChild(li);
    }
    C.chapters.forEach(c => entry(c.number, c.title, c.summary, c.id, c.id));
    entry("✎", C.epilogue.title, "", "epilogue", "epilogue");
    p.appendChild(ul);
    return p;
  }

  function chapter(i) {
    const c = C.chapters[i];
    lastChapter = c.id;
    const has = (c.photos && c.photos.length) || (c.videos && c.videos.length);
    const p = el("article", "page wide");
    const top = el("div", "topbar");
    top.appendChild(btn("‹ Contents", "link", () => go("contents")));
    top.appendChild(el("span", "hand", "Chapter " + c.number + " of " + C.chapters.length));
    p.appendChild(top);
    const rib = btn(c.number, "ribbon", () => go("contents"));   // bookmark ribbon: back to contents
    rib.setAttribute("aria-label", "Back to contents. You are in chapter " + c.number);
    p.appendChild(rib);
    watermarks(p, c.icons);
    const st = stickers(c.icons); if (st) p.appendChild(st);
    p.appendChild(el("h2", "", c.title));
    p.appendChild(el("div", "torn"));
    const layout = el("div", "layout" + (has ? " has-photos" : ""));
    const textCol = el("div");
    textCol.appendChild(paragraphs(c.text));
    const s = songControls(c.song); if (s) textCol.appendChild(s);
    layout.appendChild(textCol);
    const g = gallery(c.photos, c.title, c.videos); if (g) layout.appendChild(g);
    p.appendChild(layout);
    const pager = el("div", "pager");
    pager.appendChild(btn(i === 0 ? "‹ Contents" : "‹ Previous chapter", "btn ghost", () => go(i === 0 ? "contents" : C.chapters[i - 1].id)));
    pager.appendChild(btn(i === C.chapters.length - 1 ? "Epilogue ›" : "Next chapter ›", "btn", () => go(i === C.chapters.length - 1 ? "epilogue" : C.chapters[i + 1].id)));
    p.appendChild(pager);
    return p;
  }

  const BIGENV = '<svg class="env-big" viewBox="0 0 200 140" aria-hidden="true"><rect x="3" y="3" width="194" height="134" rx="4" fill="#F5EFE3" stroke="#8B7055" stroke-width="2.5"/><path d="M3 137L80 70M197 137L120 70" stroke="#8B7055" stroke-width="1.5" fill="none"/><polygon class="flap" points="3,3 197,3 100,82" fill="#E9DDC8" stroke="#8B7055" stroke-width="2.5" stroke-linejoin="round"/><g class="seal"><circle cx="100" cy="80" r="17" fill="#C58F91"/><text x="100" y="87" text-anchor="middle" font-size="20" fill="#F5EFE3">♥</text></g></svg>';

  function epilogue() {
    const e = C.epilogue;
    lastChapter = e.id;
    const p = el("article", "page letter");
    watermarks(p, e.icons);
    const est = stickers(e.icons, true); if (est) p.appendChild(est);
    p.appendChild(el("p", "hand center", e.letterHeading));
    p.appendChild(el("h2", "center", e.title));

    // 1) the sealed envelope
    const sealed = el("div", "sealed center");
    const env = el("button", "env-btn"); env.type = "button";   // the envelope itself is the button
    env.setAttribute("aria-label", "Open the letter");
    env.insertAdjacentHTML("beforeend", BIGENV);
    env.addEventListener("click", () => openLetter());
    sealed.appendChild(env);
    sealed.appendChild(el("p", "hand", "Tap the envelope to open the letter"));
    // 2) the letter itself (hidden until the envelope is opened)
    const body = el("div", "letter-body"); body.hidden = true; body.tabIndex = -1;
    body.appendChild(paragraphs(e.letter));
    const fin = paragraphs(e.closing); fin.classList.add("final"); body.appendChild(fin);
    body.appendChild(reveal(el("p", "sign", "— " + C.author)));
    const mbx = musicBox(e.musicBox); if (mbx) body.appendChild(mbx);
    const g = gallery(e.photos, e.title); if (g) body.appendChild(g);
    const pager = el("div", "pager");
    pager.appendChild(btn("‹ Contents", "btn ghost", () => go("contents")));
    pager.appendChild(btn("Continue ›", "btn", () => go("end")));
    body.appendChild(pager);

    function openLetter() {
      if (sealed.classList.contains("opened")) return;
      sealed.classList.add("opened");
      setTimeout(() => { sealed.hidden = true; body.hidden = false; body.focus({ preventScroll: true }); }, reduce ? 0 : 900);
    }
    sealed.appendChild(btn("‹ Contents", "link", () => go("contents")));
    p.appendChild(sealed);
    p.appendChild(body);
    return p;
  }

  function ending() {
    const p = el("section", "page cover");
    p.insertAdjacentHTML("beforeend", FLOWER);
    p.appendChild(el("h2", "", C.closing.title));
    p.appendChild(el("p", "sub", C.closing.text));
    const again = btn(C.closing.buttonText, "btn ghost", () => rewind(again));
    p.appendChild(again);
    return p;
  }

  /* ---------- themes + falling decoration (petals, stars, leaves...) ---------- */
  const fx = document.getElementById("fx");
  let currentTheme = null;
  function setTheme(name) {
    document.body.dataset.theme = name;                // CSS colours/patterns/shapes depend on this
    if (name === currentTheme) return;
    currentTheme = name;
    fx.replaceChildren();
    if (reduce) return;
    const n = innerWidth < 600 ? 10 : 16;
    for (let i = 0; i < n; i++) {
      const p = el("span", "p");
      p.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      p.style.setProperty("--s", (7 + Math.random() * 9).toFixed(1) + "px");
      p.style.setProperty("--d", (15 + Math.random() * 12).toFixed(1) + "s");
      p.style.setProperty("--dl", "-" + (Math.random() * 25).toFixed(1) + "s");
      p.style.setProperty("--sw", (Math.random() * 90 - 45).toFixed(0) + "px");
      fx.appendChild(p);
    }
  }

  /* ---------- "reverse time" finale: the clock spins backwards through every chapter ---------- */
  function rewind(button) {
    if (reduce) { location.hash = "cover"; return; }
    button.disabled = true;
    const stops = [{ n: "✎", t: C.epilogue.title, theme: C.epilogue.theme }];
    C.chapters.slice().reverse().forEach(c => stops.push({ n: c.number, t: c.title, theme: c.theme }));
    let ticks = "";
    for (let i = 0; i < 12; i++) ticks += '<line x1="100" y1="12" x2="100" y2="' + (i % 3 ? 20 : 26) + '" transform="rotate(' + i * 30 + ' 100 100)"/>';
    const ov = el("div"); ov.id = "rewind"; ov.setAttribute("aria-hidden", "true");
    ov.innerHTML = '<div class="rw-rays"></div><div class="rw-rings"><i></i><i></i><i></i></div><div class="rw-grain"></div>' +
      '<svg class="rw-clock" viewBox="0 0 200 200"><circle class="face" cx="100" cy="100" r="94"/><circle class="inner" cx="100" cy="100" r="86"/><g class="ticks">' + ticks + '</g>' +
      '<line class="rw-hr" x1="100" y1="100" x2="100" y2="58"/><line class="rw-min" x1="100" y1="100" x2="100" y2="30"/><circle class="hub" cx="100" cy="100" r="5"/></svg>' +
      '<div class="rw-label"><span class="rw-n"></span><span class="rw-t"></span></div><div class="rw-flash"></div>';
    document.body.appendChild(ov);
    const label = ov.querySelector(".rw-label"), n = ov.querySelector(".rw-n"), t = ov.querySelector(".rw-t");
    document.body.classList.add("rewinding");
    void ov.offsetWidth; ov.classList.add("on");

    // the background music slows down like a tape rewinding
    let slow = null;
    if (bg && !bg.paused) {
      try { bg.preservesPitch = bg.mozPreservesPitch = bg.webkitPreservesPitch = false; } catch (e) {}
      let r = 1;
      slow = setInterval(() => { r = Math.max(0.5, r - 0.02); try { bg.playbackRate = r; } catch (e) {} }, 120);
    }
    const timers = []; let finished = false;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    function show(stop) {
      n.textContent = stop.n; t.textContent = stop.t;
      if (stop.theme) setTheme(stop.theme);               // colours change as time goes back
      label.classList.remove("swap"); void label.offsetWidth; label.classList.add("swap");
    }
    const gaps = [750, 640, 560, 490, 430, 380, 340, 300];
    let at = 900;
    stops.forEach((s, i) => { later(() => show(s), at); at += gaps[i] || 300; });
    function finish(fast) {
      if (finished) return; finished = true;
      timers.forEach(clearTimeout);
      ov.classList.add("flash");                           // bright flash, then back to the very beginning
      setTimeout(() => {
        if (slow) { clearInterval(slow); try { bg.playbackRate = 1; bg.preservesPitch = true; } catch (e) {} }
        document.body.classList.remove("rewinding");
        location.hash = "cover";
        ov.classList.add("off");
        setTimeout(() => ov.remove(), 1300);
      }, fast ? 250 : 650);
    }
    later(() => finish(false), at + 700);
    ov.addEventListener("click", () => finish(true));      // tap to skip
  }

  /* ---------- router: the web address (#chapter-3) decides which screen shows ---------- */
  function route() {
    const h = location.hash.replace("#", "") || "cover";
    stopChapterSong(true);
    boxLeave();
    if (io) io.disconnect();
    if (!lb.hidden) closeLightbox();
    let node;
    const idx = C.chapters.findIndex(c => c.id === h);
    let theme = C.defaultTheme || "default";
    if (idx >= 0) theme = C.chapters[idx].theme || theme;
    else if (h === "epilogue" || h === "end") theme = C.epilogue.theme || theme;
    setTheme(theme);
    if (idx >= 0) node = chapter(idx);
    else if (h === "prologue") node = prologue();
    else if (h === "contents") node = contents();
    else if (h === "epilogue") node = epilogue();
    else if (h === "end") node = ending();
    else node = cover();
    app.replaceChildren(node);
    onVideoStop();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    document.title = (idx >= 0 ? C.chapters[idx].title + " | " : "") + C.title;
    dock.hidden = !(bgOk && h !== "cover");
    refreshDock(); onScroll();
  }
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  }
  // Arrow keys and swipes turn the chapter pages (only when the photo viewer is closed)
  function turn(dir) {
    const h = location.hash.replace("#", ""), i = C.chapters.findIndex(c => c.id === h);
    if (i < 0) return;
    if (dir > 0) go(i === C.chapters.length - 1 ? "epilogue" : C.chapters[i + 1].id);
    else go(i === 0 ? "contents" : C.chapters[i - 1].id);
  }
  document.addEventListener("keydown", e => {
    if (!lb.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.activeElement && document.activeElement.tagName === "VIDEO") return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });
  let sx = null, sy = null;
  app.addEventListener("touchstart", e => { if (e.target.closest && e.target.closest("video")) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  app.addEventListener("touchend", e => {
    if (sx === null || !lb.hidden) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) > 90 && Math.abs(dy) < 45) turn(dx < 0 ? 1 : -1);
  });
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("hashchange", route);
  route();
})();
