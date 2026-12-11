const S = Object.assign({ name: "Ardiansah", welcome: "", musicSubtitle: "", songs: [], role: "", headline: "", intro: "", photo: "", email: "", links: {}, about: [], education: [], leadership: [], projects: [], gallery: [] }, window.SITE || {});
const $ = (s, r = document) => r.querySelector(s) || document.createElement("div"), // missing element -> harmless dummy, so removing HTML blocks never breaks the script
 esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
set("#name", S.name); set("#welcome", S.welcome); set("#role", S.role); set("#headline", S.headline); set("#intro", S.intro);
// no intro text in content.js -> hide the empty text block and centre the photo gallery
if (![S.welcome, S.role, S.headline, S.intro, S.links.linkedin, S.links.github].some(Boolean)) { $("#hero-text").hidden = true; $("#home").classList.add("solo"); }
set("#footname", S.name); set("#year", new Date().getFullYear());
if (S.email && !/^TODO/i.test(S.email)) $("#mail").innerHTML = `· <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`;
$("#social").innerHTML = [["LinkedIn", S.links.linkedin], ["GitHub", S.links.github]].filter(x => x[1]).map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join("");
$("#about-text").innerHTML = S.about.map(p => `<p>${esc(p)}</p>`).join("");
$("#education-list").innerHTML = S.education.map(x => `<div class="row"><b>${esc(x.title)}</b><span>${esc(x.org)}${x.date ? " · " + esc(x.date) : ""}</span>${x.text ? `<p>${esc(x.text)}</p>` : ""}</div>`).join("");
// ---- Leadership: timeline cards (roles grouped by organisation, same names/order as LinkedIn) ----
const IC = {
  cal: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>`
};
const roleHTML = (r, h) => {
  const sk = r.skills || (r.skill ? [r.skill] : []);
  return `<${h}>${esc(r.title)}</${h}>${r.org ? `<div class="org">${esc(r.org)}</div>` : ""}<div class="lm">${r.type ? `<span class="tag">${esc(r.type)}</span>` : ""}${r.date ? `<span class="ic">${IC.cal}${esc(r.date)}${r.duration ? " · " + esc(r.duration) : ""}</span>` : ""}${r.location ? `<span class="ic">${IC.pin}${esc(r.location)}</span>` : ""}</div>${r.note ? `<div class="note">${esc(r.note)}</div>` : ""}${sk.length ? `<div class="skills">${sk.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div>` : ""}`;
};
$("#leadership-list").innerHTML = S.leadership.map((x, i) => {
  const roles = x.roles || [x];
  const body = roles.length > 1
    ? `<div class="lh"><h3>${esc(x.org)}</h3>${x.span ? `<span class="tag alt">${esc(x.span)}</span>` : ""}</div><div class="roles">${roles.map(r => `<div class="role">${roleHTML(r, "h4")}</div>`).join("")}</div>`
    : roleHTML({ ...roles[0], org: x.org || roles[0].org }, "h3");
  const hex = c => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "", bc = hex(x.color), bcd = hex(x.colorDark) || bc;
  return `<article class="lead rv" style="${bc ? `--bc:${bc};--bcd:${bcd};` : ""}--d:${i * 70}ms"><div class="lb">${body}</div></article>`;
}).join("");
// ---- Projects: same timeline cards as Leadership (no icons) ----
$("#project-list").innerHTML = S.projects.map((p, i) => {
  return `<article class="lead rv" style="--d:${i * 70}ms"><div class="lb"><h3>${esc(p.title)}</h3>${p.text ? `<div class="note">${esc(p.text)}</div>` : ""}${p.link ? `<a class="plink" href="${esc(p.link)}" target="_blank" rel="noopener">Repository →</a>` : ""}</div></article>`;
}).join("");
// ---- Fade-up when cards scroll into view ----
(() => {
  const els = [...document.querySelectorAll(".rv")];
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || calm) { els.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(el => io.observe(el));
})();
// ---- Music list (vinyl icon + title + artist) ----
const VINYL = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="61" rx="9" fill="#e6bd85" stroke="#c28f55" stroke-width="1.5"/><path d="M6 8h34M9 15h22M5 53h28M10 59h30M46 22h12M47 31h11M48 44h10" fill="none" stroke="#c28f55" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round"/><g class="disc"><circle cx="28" cy="34" r="24" fill="#1c1f26"/><circle cx="28" cy="34" r="21" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width=".8"/><circle cx="28" cy="34" r="17" fill="none" stroke="#fff" stroke-opacity=".11" stroke-width=".8"/><circle cx="28" cy="34" r="13" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width=".8"/><circle cx="28" cy="34" r="8.5" fill="#f6a623"/><circle cx="28" cy="28.6" r="1.2" fill="#fff" fill-opacity=".85"/><circle cx="28" cy="34" r="1.8" fill="#e9edf2"/></g><path d="M11.5 24.5A19 19 0 0 1 21.5 16.1" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/><g class="arm"><line x1="55" y1="10" x2="50" y2="41" stroke="#d5d9de" stroke-width="2" stroke-linecap="round"/><path d="M47.3 40 53.7 41.2 52.6 47.4 46.2 46.2Z" fill="#2a2d33"/><circle cx="49.4" cy="47.6" r="1.3" fill="#d64040"/></g><circle cx="55" cy="10" r="4.6" fill="#2a2d33"/><circle cx="55" cy="10" r="1.7" fill="#8b9199"/><circle cx="54.5" cy="56.5" r="2.7" fill="#2a2d33"/></svg>`;
set("#music-sub", S.musicSubtitle);
const tm = d => { const x = new Date(d).getTime(); return isNaN(x) ? Infinity : x; };
const SONGS = S.songs.slice().sort((a, b) => (tm(a.date) > tm(b.date)) - (tm(a.date) < tm(b.date))); // oldest first; songs without a date go last
$("#song-list").innerHTML = SONGS.map(s => `<div class="song"><div class="vinyl">${VINYL}</div><div class="meta"><b>${esc(s.title)}</b><small>by ${esc(s.artist)}</small></div></div>`).join("");
if (!S.songs.length) $("#music").style.display = "none";
// ---- Movies list (poster + title + release date, oldest first) ----
set("#movie-sub", S.movieSubtitle || "");
const MOVIES = (S.movies || []).slice().sort((a, b) => new Date(a.date) - new Date(b.date));
const fmtDate = d => { const t = new Date(d); return isNaN(t) ? "" : t.toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" }); };
$("#movie-list").innerHTML = MOVIES.map(m => `<div class="movie"><div class="poster"><img src="${esc(m.poster)}" alt="Poster of ${esc(m.title)}" loading="lazy" draggable="false"></div><div class="meta"><b>${esc(m.title)}</b>${fmtDate(m.date) ? `<small>Released ${fmtDate(m.date)}</small>` : ""}</div></div>`).join("");
if (!MOVIES.length) $("#movies").style.display = "none";
// ---- Photos I took myself: framed slideshow, separate from the face gallery ----
// Moves on by itself every S.photoInterval seconds (default 5). The progress bar's CSS animation is the timer,
// so pausing (hover, pause button, section off-screen, tab hidden) simply pauses that animation.
(() => {
  const PH = (S.photos || []).filter(p => p && p.src), frame = $("#ph-frame");
  if (!PH.length) { $("#photos").style.display = "none"; return; }
  set("#photo-sub", S.photoSubtitle || "");
  frame.style.setProperty("--ph-dur", (+S.photoInterval > 0 ? +S.photoInterval : 5) + "s");
  const stage = $("#ph-stage"), bars = $("#ph-bars"), count = $("#ph-count"), capEl = $("#ph-cap"), playBtn = $("#ph-play");
  const pad = n => String(n).padStart(2, "0");
  stage.insertAdjacentHTML("afterbegin", PH.map((p, i) =>
    `<figure class="ph" aria-hidden="true"><div class="ph-bg" style="background-image:url(&quot;${esc(p.src)}&quot;)"></div>` +
    `<img src="${esc(p.src)}" alt="${esc(p.caption || `Photo ${i + 1} taken by ${S.name}`)}" loading="${i < 2 ? "eager" : "lazy"}" draggable="false"></figure>`).join(""));
  bars.innerHTML = PH.map((_, i) => `<i data-i="${i}"><b></b></i>`).join("");
  const slides = [...stage.querySelectorAll(".ph")], segs = [...bars.children];
  let cur = -1, userPaused = false, hover = false, offscreen = false;
  const go = i => {
    i = (i + PH.length) % PH.length;
    slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", String(k !== i)); });
    segs.forEach((s, k) => { s.classList.remove("cur"); s.classList.toggle("done", k < i); });
    void bars.offsetWidth; segs[i].classList.add("cur"); // restart the 5 s bar
    const im = slides[i].querySelector("img"); im.style.animation = "none"; void im.offsetWidth; im.style.animation = "";
    [1, 2].forEach(d => slides[(i + d) % PH.length].querySelector("img").loading = "eager"); // preload the next ones
    cur = i; count.textContent = `${pad(i + 1)} / ${pad(PH.length)}`; capEl.textContent = PH[i].caption || "";
  };
  const sync = () => frame.classList.toggle("paused", userPaused || hover || offscreen || document.hidden);
  bars.addEventListener("animationend", () => go(cur + 1));
  bars.onclick = e => { const s = e.target.closest("i"); if (s) go(+s.dataset.i); };
  $(".ph-prev").onclick = () => go(cur - 1); $(".ph-next").onclick = () => go(cur + 1);
  playBtn.onclick = () => { userPaused = !userPaused; playBtn.setAttribute("aria-pressed", String(userPaused)); playBtn.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow"); sync(); };
  stage.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; sync(); } }); stage.addEventListener("pointerleave", () => { hover = false; sync(); });
  frame.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { offscreen = !es[0].isIntersecting; sync(); }, { threshold: .25 }).observe(frame);
  // swipe (finger or mouse drag)
  let x0 = null;
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; x0 = e.clientX; stage.classList.add("drag"); });
  const end = e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; stage.classList.remove("drag"); if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); };
  addEventListener("pointerup", end); addEventListener("pointercancel", () => { x0 = null; stage.classList.remove("drag"); });
  go(0); sync();
})();
// ---- Instagram-style gallery ----
const G = S.gallery, track = $("#track"), dots = $("#dots"); let cur = 0;
if (!G.length) $("#gallery").style.display = "none";
track.innerHTML = G.map(g => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" draggable="false"></figure>`).join("");
track.querySelectorAll("img").forEach(i => i.onerror = () => i.remove());
dots.innerHTML = G.map((_, i) => `<i data-i="${i}"></i>`).join("");
const go = i => track.scrollTo({ left: Math.max(0, Math.min(G.length - 1, i)) * track.clientWidth, behavior: "smooth" });
function show(i) {
  cur = i;
  if (!G[i]) return;

  $("#cap").textContent = "";
  $("#count").textContent = `${i + 1}/${G.length}`;

  dots.querySelectorAll("i").forEach((d, k) => {
    d.classList.toggle("on", k === i);
  });
}
track.addEventListener("scroll", () => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur) show(i); }, { passive: true });
$(".prev").onclick = () => go(cur - 1); $(".next").onclick = () => go(cur + 1); dots.onclick = e => e.target.dataset.i && go(+e.target.dataset.i);
$("#gallery").tabIndex = 0; $("#gallery").addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
let sx = 0, sl = 0, drag = false;
track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; drag = true; sx = e.clientX; sl = track.scrollLeft; track.classList.add("drag"); });
addEventListener("pointermove", e => { if (drag) track.scrollLeft = sl - (e.clientX - sx); });
addEventListener("pointerup", () => { if (!drag) return; drag = false; track.classList.remove("drag"); go(Math.round(track.scrollLeft / track.clientWidth)); });
show(0);
$("#menu").onclick = () => $("nav").classList.toggle("open"); document.querySelectorAll("nav a").forEach(a => a.onclick = () => $("nav").classList.remove("open"));
// ---- Light / dark mode: button next to the logo, remembers the choice, first visit = light (lavender sky) ----
(() => {
  const root = document.documentElement, btn = $("#theme"), meta = document.querySelector('meta[name="theme-color"]');
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const saved = () => { try { const t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  const apply = t => {
    root.dataset.theme = t;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    if (meta) meta.setAttribute("content", t === "dark" ? "#0f0d18" : "#e4dcef");
    window.dispatchEvent(new Event("themechange"));
  };
  apply(root.dataset.theme === "dark" || root.dataset.theme === "light" ? root.dataset.theme : (saved() || "light"));
  btn.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", t); } catch (e) {} apply(t); };
})();
// ---- Four seasons sky that changes as you scroll, like episodes of a drama ----
// Light mode = American drama (daytime): Spring D.C. -> Summer California -> Fall New England -> Winter New York.
// Dark mode  = Korean drama (night):     Spring Seoul -> Summer Jeju -> Autumn Gyeongju -> Winter Namsan.
// Welcome = spring, Leadership = summer, Projects = autumn, Music & Movies = winter, with a soft cross-fade between.
// Scenes are drawn once; scrolling only changes the opacity of two layers. Motion is CSS transforms only.
(() => {
  const sky = document.getElementById("sky"); if (!sky) return;
  const cap = $("#season-cap"), meta = document.querySelector('meta[name="theme-color"]');
  const ORDER = ["spring", "summer", "autumn", "winter"];
  const ANCHORS = ["#home", "#leadership", "#projects", "#music"]; // where each season is fully shown

  // --- tiny drawing helpers (viewBox 1600 x 300, ground at the bottom) ---
  const W = 1600, H = 300; let sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const P = (d, c, o = 1) => `<path d="${d}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
  const wave = (y, a, p) => { let d = `M0 ${y}`; for (let x = 0, i = 0; x < W; x += p, i++) d += ` Q${x + p / 2} ${y + (i % 2 ? a : -a)} ${x + p} ${y}`; return d + ` V${H} H0Z`; };
  const ridge = pts => `M0 ${H} L${pts.join(" L")} L${W} ${H}Z`;
  const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const mound = (x, b, w, h) => `M${x - w / 2} ${b}Q${x} ${b - 2 * h} ${x + w / 2} ${b}Z`;
  const pine = (x, b, h) => `M${x} ${b - h}L${x + h * .3} ${b}L${x - h * .3} ${b}Z`;
  const tree = (x, b, r, c, t) => P(rect(x - r * .09, b - r * 1.3, r * .18, r * 1.3), t) +
    `<g fill="${c}"><circle cx="${x}" cy="${b - r * 1.55}" r="${r}"/><circle cx="${x - r * .7}" cy="${b - r * 1.2}" r="${r * .7}"/><circle cx="${x + r * .72}" cy="${b - r * 1.25}" r="${r * .72}"/></g>`;
  const palm = (x, b, h, l, c) => {
    const tx = x + l, ty = b - h, st = w => `stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"`;
    let s = `<path d="M${x} ${b}Q${x + l * .2} ${b - h * .6} ${tx} ${ty}" ${st(7)}/>`;
    [[-70, 18], [-45, -6], [-8, -22], [40, -8], [72, 20], [-30, 32], [32, 34]].forEach(([dx, dy]) => s += `<path d="M${tx} ${ty}q${dx * .5} ${dy - 18} ${dx} ${dy}" ${st(5)}/>`);
    return s;
  };
  const skyline = (b, lo, hi, c, lit, mark) => {
    let s = "", x = 0;
    while (x < W) {
      const w = 34 + rnd() * 46, h = lo + rnd() * (hi - lo);
      if (mark && x < mark && x + w > mark - 40) { // landmark: stepped tower with a spire
        s += P(rect(mark - 32, b - h - 70, 64, h + 70) + rect(mark - 22, b - h - 100, 44, 30) + rect(mark - 12, b - h - 122, 24, 22) + rect(mark - 2, b - h - 168, 4, 46), c);
        x = mark + 34; continue;
      }
      s += P(rect(x, b - h, w - 3, h), c);
      if (rnd() < .18) s += P(rect(x + w / 2 - 1.5, b - h - 22, 3, 22), c);
      if (lit) for (let k = 0; k < 5; k++) if (rnd() < .55) s += win(x + 5 + rnd() * (w - 16), b - h + 8 + rnd() * (h - 14), 3.5, 4.5, lit);
      x += w;
    }
    return s;
  };
  const hanok = (x, b, w, h, c, lit) => {
    const y = b - h;
    return P(rect(x + w * .12, y, w * .76, h), c) +
      P(`M${x - w * .06} ${y + 5}Q${x + w * .1} ${y - 1} ${x + w * .18} ${y - h * .75}L${x + w * .82} ${y - h * .75}Q${x + w * .9} ${y - 1} ${x + w * 1.06} ${y + 5}Q${x + w / 2} ${y - 4} ${x - w * .06} ${y + 5}Z`, c) +
      (lit ? win(x + w * .3, y + h * .3, w * .14, h * .5, lit) + win(x + w * .56, y + h * .3, w * .14, h * .5, lit) : "");
  };
  const pagoda = (x, b, c) => { // three-storey stone pagoda (Gyeongju)
    let s = "", y = b;
    const blk = (w, h) => { s += P(rect(x - w / 2, y - h, w, h), c); y -= h; };
    blk(124, 14); blk(98, 24); blk(82, 10);
    [[46, 36, 92], [40, 22, 80], [34, 18, 68]].forEach(([bw, bh, rw]) => { blk(bw, bh); s += P(`M${x - rw / 2} ${y}q5 -2 9 -10h${rw - 18}q4 8 9 10z`, c); y -= 10; });
    return s + P(rect(x - 3, y - 28, 6, 28), c);
  };
  const tower = (x, t, b, c, lit) => // N Seoul Tower on Namsan
    P(rect(x - 5, t + 46, 10, b - t - 46) + rect(x - 10, t + 14, 20, 12) + rect(x - 1.5, t - 6, 3, 20), c) +
    `<rect x="${x - 17}" y="${t + 24}" width="34" height="24" rx="7" fill="${c}"/>` + P(rect(x - 14, t + 33, 28, 3), lit, .9);
  // a lit window; about a third of them slowly flicker on and off
  const win = (x, y, w, h, c) => `<path d="${rect(x, y, w, h)}" fill="${c}" opacity=".85"${rnd() < .35 ? ` class="tw" style="animation-delay:${(-rnd() * 6).toFixed(1)}s"` : ""}/>`;
  const row = (xs, fn) => xs.map(fn).join("");

  // --- the eight scenes: sky gradient, sun/moon glow, ground drawing, falling particles ---
  const SUN = (c = "255,246,220") => `radial-gradient(circle,rgba(${c},.95) 0,rgba(${c},.45) 28%,rgba(${c},0) 68%)`;
  const MOON = `radial-gradient(circle,#fbf5e6 0 34px,rgba(251,245,230,.28) 37px,rgba(251,245,230,.08) 90px,transparent 70%)`;
  const SCENES = {
    light: {
      spring: { place: "Spring · Washington, D.C.", rays: "255,236,228", tint: "radial-gradient(60% 55% at 6% 8%,rgba(255,180,210,.38),transparent 70%)", sky: ["#cfe3f4", "#f8e7ef"], glow: SUN(), fx: "petal", pc: ["#f5bcd0", "#f9d3e0", "#eea7c0"],
        draw: () => P(wave(208, 10, 320), "#d7dce9") + P(`M${930 - 8} 252L${930 - 5} 92L930 78L${930 + 5} 92L${930 + 8} 252Z`, "#b5bdcd") +
          row([110, 250, 390, 540, 680, 1160, 1300, 1440, 1580], (x, i) => tree(x, 262, 26 + (i % 3) * 5, i % 2 ? "#f1bfd2" : "#ecaec6", "#a98ea0")) +
          P(rect(0, 258, W, 42), "#c8d8e9") + P(rect(0, 266, W, 2) + rect(200, 276, 500, 1.5) + rect(900, 284, 520, 1.5), "#e4eef7", .8) },
      summer: { place: "Summer · California coast", rays: "255,232,180", flare: 1, tint: "linear-gradient(180deg,rgba(255,200,130,0) 35%,rgba(255,170,90,.22))", sky: ["#a7d6ef", "#fde8c6"], glow: SUN("255,238,190"), fx: "seed",
        draw: () => P(rect(0, 205, W, 95), "#8fc5dc") + P(wave(214, 3, 110), "#a6d3e5") +
          P("M0 300V262Q400 238 800 256T1600 248V300Z", "#efd5a6") +
          palm(250, 262, 130, 26, "#6c8a86") + palm(1040, 256, 158, 32, "#6c8a86") + palm(1125, 258, 120, -24, "#6c8a86") },
      autumn: { place: "Fall · New England", rays: "255,206,150", flare: 1, tint: "radial-gradient(75% 65% at 82% 0%,rgba(255,150,70,.32),transparent 70%)", sky: ["#d8e3ec", "#f8dcc0"], glow: SUN("255,236,205"), fx: "leaf", pc: ["#e0892f", "#c9502f", "#e9b04a", "#b8432a"],
        draw: () => { sd = 11; return P(wave(186, 14, 380), "#e8c6a6") + P(wave(222, 10, 260), "#dba174") +
          P(rect(886, 210, 30, 52), "#f6f0e6") + P("M881 212L901 184L921 212Z M898 184L901 140L904 184Z", "#f6f0e6") +
          row(Array.from({ length: 22 }, (_, i) => i * 74 + 20), (x, i) => i % 3 === 0 ? P(pine(x, 270, 60 + rnd() * 30), "#7a6b58") : tree(x, 272, 20 + rnd() * 10, ["#e0892f", "#c9502f", "#e9b04a"][i % 3], "#7a6b58")) +
          P(wave(268, 5, 220), "#b9774a"); } },
      winter: { place: "Winter · New York City", rays: "255,255,255", tint: "linear-gradient(180deg,rgba(190,205,228,.35),rgba(255,255,255,.15))", sky: ["#d6dfea", "#f3f5f8"], glow: SUN("255,255,255"), fx: "snow",
        draw: () => { sd = 3; return skyline(300, 70, 140, "#cbd3df") + (sd = 5, skyline(300, 40, 110, "#a8b3c5", 0, 960)) + P(rect(0, 284, W, 16), "#eef2f7"); } }
    },
    dark: {
      spring: { place: "Spring · Seoul", ko: "봄", bokeh: ["255,170,205", "255,210,170", "225,175,255"], tint: "radial-gradient(80% 50% at 50% 100%,rgba(240,130,180,.22),transparent 70%)", sky: ["#1b1733", "#3d2647"], glow: MOON, fx: "petal", pc: ["#f6c6d8", "#f2b0c9", "#fbe0ea"],
        draw: () => P(ridge(["0 190", "140 150", "260 176", "400 120", "520 166", "700 140", "860 172", "1000 116", "1150 160", "1320 134", "1460 170", "1600 150"]), "#2b2342") +
          row([110, 250, 400, 1150, 1300, 1450, 1580], (x, i) => tree(x, 282, 26 + (i % 3) * 5, i % 2 ? "#e9a7c3" : "#d98fb2", "#120e1e")) +
          hanok(560, 282, 150, 34, "#120e1e", "#ffcf8a") + hanok(740, 282, 170, 40, "#120e1e", "#ffcf8a") + hanok(940, 282, 140, 32, "#120e1e", "#ffcf8a") +
          P(rect(0, 280, W, 20), "#120e1e") },
      summer: { place: "Summer · Jeju Island", ko: "여름", bokeh: ["160,255,215", "225,250,150", "140,205,255"], tint: "radial-gradient(80% 50% at 50% 100%,rgba(60,200,190,.18),transparent 70%)", sky: ["#08172a", "#143a48"], glow: MOON, fx: "fly",
        draw: () => P("M0 300V236Q400 220 650 160L760 132Q800 124 840 132L950 160Q1200 220 1600 232V300Z", "#10283a") +
          P(rect(0, 250, W, 50), "#0b2533") + P(rect(1230, 258, 90, 2) + rect(1250, 268, 60, 2) + rect(1265, 278, 34, 2), "#dfeaf2", .35) +
          P(mound(170, 266, 440, 44) + mound(500, 266, 300, 26) + "M0 300V260Q420 254 700 274Q780 288 860 300Z", "#06121b") },
      autumn: { place: "Autumn · Gyeongju", ko: "가을", bokeh: ["255,190,90", "255,140,80", "255,220,150"], tint: "radial-gradient(80% 55% at 50% 100%,rgba(255,140,60,.25),transparent 70%)", sky: ["#1c1426", "#4a2a22"], glow: MOON, fx: "ginkgo", pc: ["#f2c14e", "#e8a93a", "#f7d679"],
        draw: () => P(mound(300, 272, 540, 70) + mound(760, 272, 420, 52) + mound(1280, 272, 620, 82), "#2b1b24") +
          row([140, 560, 1180, 1430], (x, i) => tree(x, 272, 30 + (i % 2) * 8, "#e8b53e", "#140c12")) +
          pagoda(960, 272, "#140c12") + P(rect(0, 270, W, 30), "#140c12") },
      winter: { place: "Winter · Namsan, Seoul", ko: "겨울", bokeh: ["255,214,140", "255,240,220", "170,200,255"], tint: "radial-gradient(80% 50% at 50% 100%,rgba(255,200,120,.14),transparent 70%)", sky: ["#0d1426", "#25314b"], glow: MOON, fx: "snow",
        draw: () => { sd = 9; return P(ridge(["0 200", "200 168", "380 190", "560 150", "760 186", "1100 160", "1300 184", "1460 156", "1600 176"]), "#1a2339") +
          skyline(300, 20, 64, "#0e1426", "#ffd68a") + P("M560 300Q900 120 1240 300Z", "#0a0f1c") + tower(900, 92, 214, "#0a0f1c", "#ffd68a"); } }
    }
  };

  // particles: n = [desktop, phone], size and fall time ranges. Depth z: near ones are bigger, faster, brighter.
  const FX = {
    snow: { n: [46, 22], s: [2, 7.5], t: [9, 22] },
    petal: { n: [26, 13], s: [8, 15], t: [11, 21] },
    leaf: { n: [20, 10], s: [12, 19], t: [10, 18] },
    ginkgo: { n: [20, 10], s: [11, 17], t: [10, 18] },
    seed: { n: [18, 9], s: [2.5, 5], t: [16, 26] },
    fly: { n: [26, 13], s: [3, 5.5], t: [7, 14] }
  };
  const r = Math.random, f = (v, d = 1) => v.toFixed(d);
  const stars = n => Array.from({ length: n }, () => `${f(r() * 100, 2)}vw ${f(r() * 55, 2)}vh 0 ${f(r() * .9, 1)}px rgba(255,255,255,${f(.5 + r() * .5, 2)})`).join(",");
  const cloud = () => `<i class="cloud" style="--y:${f(4 + r() * 26)}vh;--w:${f(260 + r() * 300, 0)}px;--t:${f(150 + r() * 120, 0)}s;--dl:${f(-r() * 260, 0)}s;--o:${f(.55 + r() * .35, 2)}"></i>`;

  // cinematic extras: sun rays + lens flare (American drama), soft bokeh lights (Korean drama)
  const bokeh = cols => Array.from({ length: innerWidth < 600 ? 7 : 12 }, (_, i) => { const s = 30 + r() * 90;
    return `<i style="left:${f(r() * 96)}%;top:${f(25 + r() * 60)}%;width:${f(s, 0)}px;height:${f(s, 0)}px;--c:${cols[i % cols.length]};--o:${f(.18 + r() * .3, 2)};--t:${f(9 + r() * 10)}s;--dl:${f(-r() * 18)}s;--bx:${f((r() - .5) * 60, 0)}px"></i>`; }).join("");
  const particles = sc => {
    const c = FX[sc.fx], n = c.n[innerWidth < 600 ? 1 : 0], pc = sc.pc || ["#fff"]; let html = "";
    for (let i = 0; i < n; i++) {
      const z = r(), s = c.s[0] + z * (c.s[1] - c.s[0]), t = c.t[1] - z * (c.t[1] - c.t[0]);
      html += `<i style="--x:${f(r() * 100)}%;--y:${f(40 + r() * 50)}%;--t:${f(t)}s;--dl:${f(-r() * t)}s;--o:${f(.4 + z * .55, 2)};--wx:${f((r() - .5) * 160, 0)}px">` +
        `<b style="--s:${f(s)}px;--sw:${f(12 + r() * 38, 0)}px;--st:${f(2.2 + r() * 2.8)}s;--sd:${f(-r() * 5)}s;--rx:${f(.3 + r() * .7, 2)};--c:${pc[i % pc.length]}"></b></i>`;
    }
    return `<div class="fx ${sc.fx}">${html}</div>`;
  };

  let layers = [], theme = "light", shown = -1;
  const build = () => {
    theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    sky.dataset.mode = theme;
    sky.innerHTML = ORDER.map((s, i) => {
      const sc = SCENES[theme][s], night = theme === "dark";
      return `<div class="scene ${s}" style="z-index:${i};background:linear-gradient(180deg,${sc.sky[0]},${sc.sky[1]})">` +
        (sc.tint ? `<i class="tint" style="background:${sc.tint}"></i>` : "") +
        `<i class="glow" style="--glow:${sc.glow}">${sc.rays ? `<i class="rays" style="--rc:${sc.rays}"></i>` : ""}</i>` +
        `<div class="atmo">${night ? `<i class="stars" style="box-shadow:${stars(40)}"></i><i class="stars s2" style="box-shadow:${stars(34)}"></i><i class="stars s3" style="box-shadow:${stars(28)}"></i>` + cloud() + cloud() : cloud() + cloud() + cloud() + cloud()}</div>` +
        (sc.flare ? `<i class="flare"></i>` : "") +
        (sc.bokeh ? `<div class="bokeh">${bokeh(sc.bokeh)}</div>` : "") +
        `<svg class="land" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice">${sc.draw()}</svg>` +
        particles(sc) + `</div>`;
    }).join("");
    layers = [...sky.querySelectorAll(".scene")]; shown = -1; update();
  };

  // where each season sits on the page (recomputed on resize, since lists change the page height)
  let A = [];
  const measure = () => {
    const H = document.documentElement.scrollHeight;
    A = ANCHORS.map((sel, i) => { const el = document.querySelector(sel); return el ? el.getBoundingClientRect().top + scrollY : H * i / 4; });
    A[0] = 0; for (let i = 1; i < 4; i++) if (A[i] <= A[i - 1]) A[i] = A[i - 1] + 1;
  };
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const update = () => {
    if (!layers.length) return;
    const y = scrollY + innerHeight * .45;
    let k = 0; while (k < 3 && y >= A[k + 1]) k++;
    // stay on the season, then cross-fade during the last 40% before the next section
    const a = k < 3 ? ease(((y - A[k]) / (A[k + 1] - A[k]) - .6) / .4) : 0;
    layers.forEach((el, i) => { const o = i === k ? 1 : i === k + 1 ? a : 0; el.style.opacity = o; el.classList.toggle("vis", o > 0); });
    const now = a > .5 ? k + 1 : k;
    if (now !== shown) {
      shown = now;
      const sc = SCENES[theme][ORDER[now]], ep = theme === "dark" ? `${now + 1}화 · ${sc.ko}` : `Episode ${now + 1}`;
      cap.innerHTML = `<small>${ep}</small>${sc.place}`;
      cap.classList.remove("swap"); void cap.offsetWidth; cap.classList.add("swap");
      if (meta) meta.setAttribute("content", sc.sky[0]);
    }
  };
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { measure(); onScroll(); });
  addEventListener("load", () => { measure(); update(); });
  addEventListener("themechange", build);
  measure(); build();
})();

// ---- Opening title sequence: a lightning strike, a flash, then the name. Once per visit; click or any key skips it. ----
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("reel")) return;
  if (S.intro_reel === false) { root.classList.remove("reel"); return; }
  try { sessionStorage.setItem("reel", "1"); } catch (e) {}
  const W = 1000, H = 1000, rr = Math.random;
  // midpoint-displacement bolt from the top edge down to where the name sits, with a few side branches
  const bolt = (x0, y0, x1, y1, rough, depth) => {
    let pts = [[x0, y0], [x1, y1]];
    for (let d = 0; d < depth; d++) {
      const n = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i], len = Math.hypot(bx - ax, by - ay);
        n.push([(ax + bx) / 2 + (rr() - .5) * len * rough, (ay + by) / 2 + (rr() - .5) * len * rough * .3], pts[i]);
      }
      pts = n;
    }
    return pts;
  };
  const d = pts => "M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");
  const main = bolt(560 + rr() * 80, -20, 500, 470, .55, 6);
  let paths = `<path class="b0" d="${d(main)}"/>`;
  [10, 22, 34].forEach((k, j) => { const [sx, sy] = main[k]; const dir = j % 2 ? 1 : -1;
    paths += `<path class="b1" style="animation-delay:${.04 + j * .03}s" d="${d(bolt(sx, sy, sx + dir * (90 + rr() * 120), sy + 110 + rr() * 120, .6, 4))}"/>`; });
  const el = document.createElement("div");
  el.id = "reel"; el.setAttribute("aria-hidden", "true");
  const letters = [...(S.name || "")].map((c, i) => `<span style="animation-delay:${1.05 + i * .045}s">${esc(c)}</span>`).join("");
  el.innerHTML = `<div class="reel-half top"></div><div class="reel-half bot"></div>` +
    `<svg class="reel-bolt" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><filter id="rglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#rglow)">${paths}</g></svg>` +
    `<i class="reel-flash"></i><div class="reel-title"><p class="reel-name">${letters}</p></div>` +
    `<button class="reel-skip" type="button">Skip intro</button>`;
  document.body.appendChild(el);
  root.classList.remove("reel"); // the reel itself now covers the page
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.add("out");
    document.querySelector("#home h1")?.classList.add("charged");
    setTimeout(() => el.remove(), 1000);
    removeEventListener("keydown", finish);
  };
  el.addEventListener("click", finish); addEventListener("keydown", finish);
  setTimeout(finish, 3300);
})();
