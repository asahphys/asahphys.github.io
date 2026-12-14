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
// ---- Auto-play for the round profile gallery (like the Photos slideshow) ----
// Moves on every S.galleryInterval seconds (default 7). The active dot fills up as a progress bar;
// it pauses on mouse hover, while the photo is off-screen or the tab is hidden, and restarts after a manual swipe/click.
(() => {
  const sec = S.galleryInterval === undefined ? 7 : +S.galleryInterval, gal = $("#gallery");
  if (!(sec > 0) || G.length < 2) return;
  gal.style.setProperty("--g-dur", sec + "s"); gal.classList.add("auto");
  let hover = false, offscreen = false;
  const sync = () => gal.classList.toggle("paused", hover || offscreen || document.hidden);
  const restart = () => dots.querySelectorAll("i").forEach((d, k) => { d.classList.remove("run"); if (k === cur) { void d.offsetWidth; d.classList.add("run"); } });
  dots.addEventListener("animationend", () => go((cur + 1) % G.length));
  const show0 = show; show = i => { show0(i); restart(); };
  gal.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; sync(); } });
  gal.addEventListener("pointerleave", () => { hover = false; sync(); });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { offscreen = !es[0].isIntersecting; sync(); }, { threshold: .25 }).observe(gal);
  restart(); sync();
})();
$("#menu").onclick = () => $("nav").classList.toggle("open"); document.querySelectorAll("nav a").forEach(a => a.onclick = () => $("nav").classList.remove("open"));
// ---- Light / dark mode: button next to the logo, remembers the choice, first visit = light (Solar Day) ----
(() => {
  const root = document.documentElement, btn = $("#theme"), meta = document.querySelector('meta[name="theme-color"]');
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const saved = () => { try { const t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  const apply = t => {
    root.dataset.theme = t;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    if (meta) meta.setAttribute("content", t === "dark" ? "#071b26" : "#eef4f1");
    window.dispatchEvent(new Event("themechange"));
  };
  apply(root.dataset.theme === "dark" || root.dataset.theme === "light" ? root.dataset.theme : (saved() || "light"));
  // the new mode opens in a growing circle from the switch (browsers without View Transitions simply switch)
  btn.onclick = e => {
    const t = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", t); } catch (er) {}
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm) return apply(t);
    const b = btn.getBoundingClientRect(), x = e && e.clientX ? e.clientX : b.left + b.width / 2, y = e && e.clientY ? e.clientY : b.top + b.height / 2;
    const rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => apply(t));
    vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rr}px at ${x}px ${y}px)`] },
      { duration: 800, easing: "cubic-bezier(.65,0,.25,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  };
})();
// ---- Theme: Future MBA × clean energy × neural network (look only, content.js is never touched) ----
// Light mode = "Solar Day": California's golden hills, a wind farm on the ridge, a solar farm and power lines feeding a future city.
// Dark mode  = "Neural Night": the same grid after dark; the ANN glows like constellations and the city lights up as you scroll.
// A small live ANN (canvas) runs behind the page: forward passes fire layer by layer, the mouse pointer acts as an input
// neuron, and scrolling "trains" the network (its strong weights emerge). Scrolling also moves the sun / moon, drives the
// EV along the road and charges the battery in the top bar. Scenery is inline SVG + CSS; the canvas draws at ~30 fps,
// sleeps in hidden tabs, and is drawn once (no motion) with reduced motion.
(() => {
  const root = document.documentElement, sky = document.getElementById("sky");
  document.getElementById("season-cap")?.remove();
  const mm = q => window.matchMedia && matchMedia(q).matches;
  const calm = mm("(prefers-reduced-motion: reduce)"), fine = mm("(hover: hover) and (pointer: fine)");
  let sd = 7, scrollP = 0;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const r = Math.random, f = (v, d = 1) => (+v).toFixed(d), rad = a => a * Math.PI / 180;
  const paint = (v, prop = "fill") => /^(#|url|rgb|none)/.test(v) ? `${prop}="${v}"` : `class="${v}"`;
  const P = (d, c, x = "") => `<path d="${d}" ${paint(c)}${x}/>`;
  const R = (x, y, w, h, c, x2 = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${paint(c)}${x2}/>`;
  const C = (x, y, rr, c, x2 = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" ${paint(c)}${x2}/>`;
  const pt = (cx, cy, rr, a) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];

  // ---------- the landscape: one drawing, coloured for day (n = false) or night (n = true) ----------
  const ridge = x => 188 + 13 * Math.sin(x / 92 + .6) + 7 * Math.sin(x / 37 + 2) + Math.max(0, x - 940) * .34; // back hills fall away toward the city
  const front = x => 243 + 9 * Math.sin(x / 118 + 2.2) + 5 * Math.sin(x / 51);
  const hill = (fn, x0, x1, base) => { let d = `M${x0} ${base}`; for (let x = x0; x <= x1; x += 10) d += `L${x} ${f(fn(x))}`; return d + `L${x1} ${base}Z`; };
  const turbine = (x, b, h, k, n) => {
    const hy = b - h, L = h * .5, col = n ? "#173a4b" : "#f6f9f8", edge = n ? "" : ` stroke="#b6c7ca" stroke-width=".5"`, spd = f(4 + rnd() * 4);
    let s = P(`M${f(x - 2.3 * k)} ${f(b)}L${f(x - .85 * k)} ${f(hy)}L${f(x + .85 * k)} ${f(hy)}L${f(x + 2.3 * k)} ${f(b)}Z`, col, edge);
    s += R(x - 1.6 * k, hy - 1.9 * k, 6 * k, 3.8 * k, col, ` rx="${f(1.5 * k)}"` + edge);
    const bl = `M0 0C${f(1.7 * k)} ${f(-L * .25)} ${f(1.3 * k)} ${f(-L * .75)} 0 ${f(-L)}C${f(-.7 * k)} ${f(-L * .6)} ${f(-1.2 * k)} ${f(-L * .2)} 0 0Z`;
    s += `<g transform="translate(${f(x)} ${f(hy)})"><g class="rot" style="animation-duration:${spd}s;animation-delay:${f(-rnd() * 8)}s">` +
      [0, 120, 240].map(a => `<path d="${bl}" transform="rotate(${a})" fill="${col}"${edge}/>`).join("") + `</g>` + C(0, 0, 1.5 * k, n ? "#2a5468" : "#dbe5e5") + `</g>`;
    if (n) s += C(x + 1.4 * k, hy - 2.6 * k, 1.1, "#ff4d5e", ` class="blink" style="animation-delay:${f(-rnd() * 1.4)}s"`);
    return s;
  };
  const oak = (x, y, k, c) => R(x - .7 * k, y - 4 * k, 1.4 * k, 4.4 * k, c) + C(x, y - 7.5 * k, 5.4 * k, c) + C(x - 5 * k, y - 5.2 * k, 4 * k, c) + C(x + 5 * k, y - 5.6 * k, 4.3 * k, c);
  const pylon = (x, b, h, col) => { const t = b - h;
    return `<path d="M${f(x - 7)} ${f(b)}L${f(x - 1.6)} ${f(t)}L${f(x + 1.6)} ${f(t)}L${f(x + 7)} ${f(b)}M${f(x - 11)} ${f(t + 5)}H${f(x + 11)}M${f(x - 8)} ${f(t + 12)}H${f(x + 8)}M${f(x - 6)} ${f(b - 5)}L${f(x + 4.6)} ${f(t + 14)}M${f(x + 6)} ${f(b - 5)}L${f(x - 4.6)} ${f(t + 14)}" stroke="${col}" stroke-width="1.2" fill="none"/>`; };
  const wire = (pts, sag) => { let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += `Q${f((x0 + x1) / 2)} ${f(Math.max(y0, y1) + sag)} ${f(x1)} ${f(y1)}`; } return d; };
  const city = n => { // the future city the grid feeds; at night its windows light up as you scroll
    let s = "", x = 1046, stripes = ""; const win = Array.from({ length: 5 }, () => ["", "", ""]);
    while (x < 1600) {
      const w = 16 + rnd() * 22, mid = 1 - Math.abs((x - 1310) / 250), h = 38 + rnd() * 34 + Math.max(0, mid) * 92, top = 250 - h;
      s += R(x, top, w, h + 4, n ? (rnd() > .5 ? "#0f2d3d" : "#14394c") : (rnd() > .5 ? "#c2d6de" : "#d3e3e8"));
      if (rnd() < .3) s += P(`M${f(x + 2)} ${f(top)}l4 -4.5h${f(w - 8)}l-4 4.5z`, n ? "#1d5a78" : "#2f6a92"); // rooftop solar
      else if (rnd() < .35) s += R(x + w / 2 - .5, top - 11, 1, 11, n ? "#1e4a5b" : "#9fb6bf") + (n ? C(x + w / 2, top - 11.5, 1.4, "#ff4d5e", ` class="blink"`) : "");
      if (n) { for (let yy = top + 5; yy < 246; yy += 6) for (let xx = x + 3; xx < x + w - 3; xx += 5) if (rnd() < .55) win[Math.min(4, Math.floor(rnd() * 5))][Math.floor(rnd() * 3)] += `M${f(xx)} ${f(yy)}h2v2.6h-2z`; }
      else for (let yy = top + 4; yy < 246; yy += 5) stripes += `M${f(x + 2.5)} ${f(yy)}h${f(w - 5)}v1.1h-${f(w - 5)}z`;
      x += w + 2 + rnd() * 4;
    }
    if (n) { const cols = ["#ffe3a3", "#a8f0ff", "#7cf0c1"]; win.forEach((g, b) => g.forEach((d, c) => { if (d) s += `<path class="win" style="--th:${f(b * .2 - .05, 2)}" d="${d}" fill="${cols[c]}"/>`; })); }
    else s += `<path d="${stripes}" fill="#eef6f8" opacity=".8"/>`;
    return s;
  };
  const solar = n => { // three rows of tilted panels with a light glint sweeping across them
    let pv = "", cells = "", legs = "";
    [[268, 384, 860], [279, 364, 882], [290, 344, 904]].forEach(([y, x0, x1]) => { for (let x = x0; x < x1; x += 27) {
      pv += `M${x} ${y}L${x + 24} ${y}L${x + 27} ${y - 8}L${x + 3} ${y - 8}Z`; cells += `M${x + 8} ${y}L${x + 11} ${y - 8}M${x + 16} ${y}L${x + 19} ${y - 8}`; legs += `M${x + 12} ${y}V${y + 4}`; } });
    const id = n ? "pvn" : "pvd";
    return `<defs><clipPath id="${id}"><path d="${pv}"/></clipPath><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="${n ? "#9ff3ff" : "#ffffff"}" stop-opacity="${n ? .4 : .85}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<path d="${legs}" stroke="${n ? "#163a4b" : "#7f919c"}" stroke-width="1.2"/>` +
      `<path d="${pv}" fill="${n ? "#0f2f47" : "#24527a"}" stroke="${n ? "#1f4b63" : "#d6e2e9"}" stroke-width=".6"/><path d="${cells}" stroke="${n ? "#1a4560" : "#5d86a8"}" stroke-width=".4"/>` +
      `<g clip-path="url(#${id})"><g class="glint"><rect x="300" y="250" width="110" height="50" fill="url(#${id}g)" transform="skewX(-18)"/></g></g>`;
  };
  const storage = n => { // battery storage next to the solar farm
    let s = "";
    [924, 952, 980].forEach((x, i) => {
      s += R(x, 274, 24, 16, n ? "#12303f" : "#f4f7f6", n ? ` rx="1.5"` : ` rx="1.5" stroke="#aebfc4" stroke-width=".6"`);
      for (let j = 0; j < 4; j++) s += R(x + 3 + j * 5, 279, 3, 6, n ? "#3ee0a1" : "#0e9f6e", ` rx=".6" opacity="${j < 3 - (i % 2) ? .95 : .25}"${n && j === 2 ? ` class="blink" style="animation-delay:${f(-i * .4)}s"` : ""}`);
    });
    return s;
  };
  const LAND = n => {
    sd = n ? 9 : 5;
    let s = P("M0 240V172Q120 142 250 162Q360 178 470 152Q590 126 700 158Q820 142 940 152Q1060 122 1180 148Q1300 170 1420 140Q1520 122 1600 142V240Z", n ? "#0d2636" : "#bcd3d9");
    s += city(n);
    s += P(hill(ridge, 0, 1130, 262), n ? "#0c2533" : "#e3c47e");
    [[52, 1], [128, .86], [206, .95], [292, .8], [384, .92], [470, .78], [560, .9], [648, .82], [742, .95], [836, .8], [920, .72]].forEach(([x, k]) => s += turbine(x, ridge(x) + 3, 46 * k, k, n));
    s += P(hill(front, 0, 1600, 300), n ? "#091d29" : "#d3ad62");
    s += turbine(26, front(26) + 3, 96, 1.55, n) + turbine(250, front(250) + 3, 74, 1.25, n);
    const oc = n ? "#06151e" : "#7d8a43", oc2 = n ? "#081b26" : "#6a7838";
    for (let i = 0; i < 16; i++) { const x = 60 + i * 64 + rnd() * 40; if (x > 330 && x < 910) continue; s += oak(x, front(x) + 4, .8 + rnd() * .5, i % 2 ? oc : oc2); }
    // the transmission line that carries the energy into the city
    const pyl = [150, 420, 690, 1000].map(x => [x, front(x) + 2]), pc = n ? "#1f4a5b" : "#7c8f96";
    pyl.forEach(([x, b]) => s += pylon(x, b, 52, pc));
    const top = [[-20, 205], ...pyl.map(([x, b]) => [x, b - 47]), [1092, 228]], low = [[-20, 213], ...pyl.map(([x, b]) => [x, b - 40]), [1092, 236]];
    const w1 = wire(top, 9), w2 = wire(low, 8);
    s += `<path d="${w1}" stroke="${pc}" stroke-width=".8" fill="none"/><path d="${w2}" stroke="${pc}" stroke-width=".8" fill="none"/>`;
    if (n) s += `<path class="flow" d="${w1}" stroke="#3ee0a1" stroke-width="5" stroke-opacity=".22" stroke-dasharray="14 106"/><path class="flow f2" d="${w2}" stroke="#4fd0f5" stroke-width="5" stroke-opacity=".2" stroke-dasharray="14 106"/>`;
    s += `<path class="flow" d="${w1}" stroke="${n ? "#b9ffe4" : "#0e9f6e"}" stroke-width="1.8" stroke-dasharray="14 106"/><path class="flow f2" d="${w2}" stroke="${n ? "#c9f4ff" : "#1590b5"}" stroke-width="1.6" stroke-dasharray="14 106"/>`;
    s += solar(n) + storage(n);
    // the road
    s += R(0, 296, 1600, 24, n ? "#06141c" : "#46535a") + R(0, 294.5, 1600, 2, n ? "#173a4b" : "#efe6cf");
    s += `<path d="M0 309H1600" stroke="${n ? "#2f6f6a" : "#f6e6b4"}" stroke-width="1.6" stroke-dasharray="18 16" opacity="${n ? .7 : .9}"/>`;
    if (n) s += `<path class="trail" d="M0 304H1600" stroke="#ff4d6a" stroke-width="1.5" stroke-dasharray="44 196" stroke-linecap="round" opacity=".8"/><path class="trail t2" d="M0 314H1600" stroke="#c9fff0" stroke-width="1.5" stroke-dasharray="30 210" stroke-linecap="round" opacity=".75"/>`;
    return s;
  };

  // the EV on the road (headlight beam at night); wheels turn with the scroll
  const EV = n => {
    const body = n ? "#123543" : "#f5f8f8", edge = n ? "#2a6577" : "#9fb2b7", glass = n ? "#07151c" : "#2a4652", rim = n ? "#8fb3bd" : "#d9e2e4", acc = n ? "#3ee0a1" : "#0e9f6e";
    let s = `<svg viewBox="0 0 160 62" aria-hidden="true">`;
    if (n) s += `<defs><linearGradient id="hl" x1="0" x2="1"><stop offset="0" stop-color="#e6fff7" stop-opacity=".55"/><stop offset="1" stop-color="#e6fff7" stop-opacity="0"/></linearGradient></defs>` + P("M154 35L280 18L280 60Z", "url(#hl)") + `<ellipse cx="80" cy="58" rx="64" ry="3" fill="#3ee0a1" opacity=".28"/>`;
    s += `<ellipse cx="80" cy="60" rx="68" ry="2.2" fill="rgba(0,0,0,.22)"/>`;
    s += `<g transform="matrix(-1 0 0 1 162 0)">` + P("M8 42Q8 33 20 31L50 28Q64 15 90 14L104 14Q124 15 138 27L150 30Q157 32 157 40L156 46Q155 49 151 49L135 49A13 13 0 0 0 109 49L53 49A13 13 0 0 0 27 49L12 49Q8 49 8 45Z", body, ` stroke="${edge}" stroke-width=".8"`);
    s += P("M56 28Q68 18 90 17.5L103 17.5Q119 18.5 130 27Z", glass) + `<path d="M92 17.5V28" stroke="${body}" stroke-width="2"/></g>`; // drawn mirrored: long hood at the front (right), facing the way it drives
    s += `<path d="M14 39H152" stroke="${acc}" stroke-width="1.6" stroke-linecap="round"/>`;
    s += R(147, 33, 9, 2.2, n ? "#dffcff" : "#bfe6ef", ` rx="1.1"`) + R(7, 34, 5, 2.4, "#ff4d5e", ` rx="1.2"`);
    s += C(24, 34, 1.6, acc, ` class="port"`);
    [40, 122].map(x => 162 - x).forEach(x => s += `<g class="wh"><circle cx="${x}" cy="49" r="10.5" fill="#141a1f"/><circle cx="${x}" cy="49" r="6.8" fill="${rim}"/><path d="M${x} 42.6L${x + 2} 49L${x} 55.4L${x - 2} 49ZM${x - 6.4} 49L${x} 47L${x + 6.4} 49L${x} 51Z" fill="${n ? "#4a6d78" : "#9aabb0"}"/><circle cx="${x}" cy="49" r="1.8" fill="${acc}"/></g>`);
    return s + `</svg>`;
  };
  const stars = k => Array.from({ length: k }, () => `${f(r() * 100, 2)}vw ${f(r() * 62, 2)}vh 0 ${f(r() * .9, 1)}px rgba(${f(200 + r() * 55, 0)},255,${f(235 + r() * 20, 0)},${f(.45 + r() * .55, 2)})`).join(",");
  const cloud = () => `<i class="cloud" style="--y:${f(4 + r() * 26)}vh;--w:${f(240 + r() * 300, 0)}px;--t:${f(150 + r() * 110, 0)}s;--dl:${f(-r() * 250, 0)}s;--o:${f(.55 + r() * .35, 2)}"></i>`;

  // ---------- the live neural network behind the page ----------
  const nn = (() => {
    const cv = document.createElement("canvas"), cx = cv.getContext("2d"), cache = document.createElement("canvas"), kx = cache.getContext("2d");
    cv.className = "nn"; cv.setAttribute("aria-hidden", "true");
    const PAL = {
      d: { node: "14,42,51", nodeA: .36, edge: "14,42,51", ea: .05, pos: "14,159,110", neg: "227,155,15", sa: .22, lw: 1, sig: "14,159,110", core: "6,96,66", glow: "14,159,110", ptr: "21,144,181" },
      n: { node: "214,255,240", nodeA: .5, edge: "150,235,210", ea: .065, pos: "62,224,161", neg: "255,194,77", sa: .4, lw: 1.5, sig: "125,255,204", core: "240,255,250", glow: "62,224,161", ptr: "79,208,245" }
    };
    let W = 0, H = 0, VH = 0, Y0 = 0, dpr = 1, layers = [], nodes = [], edges = [], sig = [], pal = PAL.d, night = false, trained = -1, last = 0, next = 0, ptr = null, on = false;
    const layout = () => {
      // the canvas only covers the band where the network lives (less to redraw each frame)
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; VH = innerHeight; Y0 = Math.round(VH * .1); H = Math.round(VH * .56);
      cv.style.top = Y0 + "px"; cv.style.height = H + "px";
      [cv, cache].forEach(c => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
      sd = 77;
      const counts = W < 640 ? [4, 6, 6, 3] : W < 1100 ? [5, 7, 8, 6, 4] : [5, 7, 9, 9, 7, 4], L = counts.length, top = VH * .14 - Y0, bot = VH * .6 - Y0;
      layers = counts.map((c, li) => {
        const x = W * (.05 + .9 * li / (L - 1)) + (rnd() - .5) * W * .03, gap = (bot - top) / c;
        return Array.from({ length: c }, (_, j) => ({ x: x + (rnd() - .5) * W * .014, y: top + gap * (j + .5) + (rnd() - .5) * gap * .5, r: 1.8 + rnd() * 1.5, a: 0, ph: rnd() * 6.3, cool: 0, out: [] }));
      });
      nodes = layers.flat(); edges = [];
      layers.forEach((ly, li) => li < L - 1 && ly.forEach(a => layers[li + 1].forEach(b => { const e = { a, b, w: rnd() * 2 - 1 }; edges.push(e); a.out.push(e); })));
      sig = []; trained = -1;
    };
    // all the connections are drawn once into a cache; the "learned" (strong) weights grow in as you scroll
    const paintEdges = t => {
      kx.setTransform(dpr, 0, 0, dpr, 0, 0); kx.clearRect(0, 0, W, H); kx.lineCap = "round";
      kx.beginPath(); edges.forEach(e => { kx.moveTo(e.a.x, e.a.y); kx.lineTo(e.b.x, e.b.y); });
      kx.strokeStyle = `rgba(${pal.edge},${pal.ea})`; kx.lineWidth = .7; kx.stroke();
      edges.forEach(e => {
        const s = Math.max(0, (Math.abs(e.w) - .55) / .45), a = t * s * pal.sa; if (a < .012) return;
        kx.beginPath(); kx.moveTo(e.a.x, e.a.y); kx.lineTo(e.b.x, e.b.y);
        kx.strokeStyle = `rgba(${e.w > 0 ? pal.pos : pal.neg},${f(a, 3)})`; kx.lineWidth = .5 + pal.lw * s * t; kx.stroke();
      });
    };
    // a neuron fires: it lights up and sends signals along its strongest outgoing weights
    const fire = (nd, g) => {
      nd.a = 1; if (g.seen.has(nd)) return; g.seen.add(nd);
      if (!nd.out.length || g.n >= g.max) return;
      nd.out.slice().sort((p, q) => q.w - p.w).slice(0, Math.random() < .4 ? 3 : 2).forEach(e => { if (g.n++ < g.max) sig.push({ e, g, t: 0, d: .55 + Math.random() * .35 }); });
    };
    const wave = all => { const g = { n: 0, max: all ? 72 : 26, seen: new Set() }, L0 = layers[0];
      (all ? L0 : [L0[Math.floor(r() * L0.length)], L0[Math.floor(r() * L0.length)]]).forEach(nd => fire(nd, g)); };
    const dot = (x, y, rr, col) => { cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, rr, 0, 6.2832); cx.fill(); };
    const draw = (now, dt) => {
      const t = .2 + .8 * scrollP;
      if (Math.abs(t - trained) > .02) { trained = t; paintEdges(t); }
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(cache, 0, 0);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.lineCap = "round";
      if (ptr) { // the visitor's pointer is one more input neuron
        nodes.map(nd => [nd, Math.hypot(nd.x - ptr.x, nd.y - ptr.y)]).filter(q => q[1] < 220).sort((p, q) => p[1] - q[1]).slice(0, 4).forEach(([nd, d]) => {
          const k = 1 - d / 220; cx.strokeStyle = `rgba(${pal.ptr},${f(k * .45, 3)})`; cx.lineWidth = .6 + k;
          cx.beginPath(); cx.moveTo(ptr.x, ptr.y); cx.lineTo(nd.x, nd.y); cx.stroke(); nd.a = Math.max(nd.a, k * .6);
          if (d < 46 && now > nd.cool) { nd.cool = now + 1600; fire(nd, { n: 0, max: 14, seen: new Set() }); }
        });
        dot(ptr.x, ptr.y, 2.4, `rgba(${pal.ptr},.55)`);
      }
      for (let i = sig.length - 1; i >= 0; i--) {
        const s = sig[i]; s.t += dt / s.d;
        if (s.t >= 1) { sig.splice(i, 1); fire(s.e.b, s.g); continue; }
        const e = s.e, k = s.t < .5 ? 2 * s.t * s.t : 1 - Math.pow(-2 * s.t + 2, 2) / 2, k0 = Math.max(0, k - .14);
        const x = e.a.x + (e.b.x - e.a.x) * k, y = e.a.y + (e.b.y - e.a.y) * k;
        cx.strokeStyle = `rgba(${pal.sig},.55)`; cx.lineWidth = 1.6;
        cx.beginPath(); cx.moveTo(e.a.x + (e.b.x - e.a.x) * k0, e.a.y + (e.b.y - e.a.y) * k0); cx.lineTo(x, y); cx.stroke();
        dot(x, y, 6, `rgba(${pal.glow},.16)`); dot(x, y, 1.9, `rgba(${pal.core},.95)`);
      }
      const tw = now / 1000;
      nodes.forEach(nd => {
        nd.a = Math.max(0, nd.a - dt * 1.3);
        dot(nd.x, nd.y, nd.r, `rgba(${pal.node},${f(night ? pal.nodeA + .25 * Math.sin(tw * 1.3 + nd.ph) : pal.nodeA, 3)})`);
        if (nd.a > .02) { dot(nd.x, nd.y, nd.r + 4 + nd.a * 9, `rgba(${pal.glow},${f(nd.a * .22, 3)})`); dot(nd.x, nd.y, nd.r + .9, `rgba(${pal.sig},${f(nd.a, 3)})`); }
      });
    };
    const loop = now => {
      requestAnimationFrame(loop);
      if (now - last < 32) return;            // ~30 fps is plenty for a background
      const dt = Math.min(.08, (now - last) / 1000); last = now;
      if (now > next) { wave(false); next = now + 1500 + r() * 1700; }
      draw(now, dt);
    };
    const theme = n => { night = n; pal = n ? PAL.n : PAL.d; if (!W) layout(); trained = -1; draw(performance.now(), 0); };
    const start = () => {
      if (on) return; on = true;
      if (calm) return draw(0, 0);
      last = performance.now(); next = last + 2600;
      setTimeout(() => wave(true), 260);   // the first forward pass sweeps the screen while "Welcome" powers up
      requestAnimationFrame(loop);
      if (fine) {
        addEventListener("pointermove", e => { if (e.pointerType === "mouse") ptr = { x: e.clientX, y: e.clientY - Y0 }; }, { passive: true });
        addEventListener("mouseout", e => { if (!e.relatedTarget) ptr = null; });
        addEventListener("blur", () => ptr = null);
      }
    };
    let rt = 0;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => {
      if (innerWidth === W && Math.abs(innerHeight - VH) < 140) return;   // ignore the mobile address bar
      layout(); draw(performance.now(), 0);
    }, 160); });
    return { cv, theme, start };
  })();

  const build = () => {
    if (!sky) return;
    const n = root.dataset.theme === "dark";
    sky.dataset.mode = n ? "night" : "day";
    sky.innerHTML = n
      ? `<i class="sk-a" style="background:linear-gradient(180deg,#04152a 0%,#08233a 38%,#0b3042 60%,#10404d 78%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#020a14 0%,#05172a 45%,#082636 66%,#0b3140 80%)"></i>` +
        `<i class="grid"></i><div class="stars-box"><i class="stars" style="box-shadow:${stars(80)}"></i><i class="stars s2" style="box-shadow:${stars(55)}"></i><i class="stars s3" style="box-shadow:${stars(36)}"></i></div>` +
        `<i class="moon"></i>` + cloud() + `<i class="shoot" style="--sy:10vh"></i><i class="shoot" style="--sy:26vh;--dl:-7s"></i><i class="sat"></i>` +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${LAND(true)}</svg>` +
        `<div class="car">${EV(true)}</div>`
      : `<i class="sk-a" style="background:linear-gradient(180deg,#bfe3f5 0%,#dbeff3 36%,#eef6ef 58%,#fbf1d6 78%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#a8cfe7 0%,#e2dfcd 40%,#f9d8a2 62%,#f6c27c 80%)"></i>` +
        `<i class="grid"></i><i class="sun"><i class="rays"></i></i>` + cloud() + cloud() + cloud() +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${LAND(false)}</svg><i class="land-tint"></i>` +
        `<div class="car">${EV(false)}</div>`;
    sky.insertBefore(nn.cv, sky.querySelector(".land"));
    nn.theme(n);
  };

  // ---------- little animated icons next to the section headings ----------
  const ICONS = {
    leadership: `<g class="hub"><path class="e" d="M24 24L24 7M24 24L40.2 18.7M24 24L34 37.8M24 24L14 37.8M24 24L7.8 18.7"/>` +
      `<path class="fl" d="M24 7L24 24"/><path class="fl d2" d="M40.2 18.7L24 24"/><path class="fl d3" d="M34 37.8L24 24"/><path class="fl" d="M14 37.8L24 24"/><path class="fl d2" d="M7.8 18.7L24 24"/>` +
      `<circle class="t" cx="24" cy="7" r="3.4"/><circle class="g" cx="40.2" cy="18.7" r="3.4"/><circle class="c" cx="34" cy="37.8" r="3.4"/><circle class="t" cx="14" cy="37.8" r="3.4"/><circle class="g" cx="7.8" cy="18.7" r="3.4"/></g>` +
      `<circle class="ping" cx="24" cy="24" r="6.5"/><circle class="k" cx="24" cy="24" r="6.5"/><circle class="c" cx="24" cy="24" r="2.8"/>`,
    projects: (() => {
      const L = [[7, [13, 24, 35]], [24, [8.5, 19, 29, 39.5]], [41, [18, 30]]];
      let e = "", n = "";
      for (let i = 0; i < 2; i++) L[i][1].forEach(y0 => L[i + 1][1].forEach(y1 => e += `M${L[i][0]} ${y0}L${L[i + 1][0]} ${y1}`));
      L.forEach(([x, ys], i) => ys.forEach(y => n += `<circle class="k" cx="${x}" cy="${y}" r="3.2"/><circle class="c act a${i + 1}" cx="${x}" cy="${y}" r="3.2"/>`));
      return `<path class="e" d="${e}"/><path class="fl" d="M7 13L24 19"/><path class="fl d2" d="M7 35L24 29"/><path class="fl d3" d="M24 19L41 18"/><path class="fl" d="M24 29L41 30"/>` + n;
    })(),
    photos: `<rect class="ws" x="5" y="14" width="38" height="27" rx="5"/><path class="k" d="M16 14l3-5h10l3 5z"/><circle class="k" cx="24" cy="27" r="10"/>` +
      `<g class="ap">` + [0, 60, 120, 180, 240, 300].map((a, i) => `<path class="${i % 2 ? "t" : "c"}" d="M24 27L24 19.4L30.6 23.2Z" transform="rotate(${a} 24 27)"/>`).join("") + `</g>` +
      `<circle class="scr" cx="24" cy="27" r="2.6"/><rect class="g" x="35" y="17.5" width="4.5" height="3" rx="1"/>` +
      `<path class="g flash" d="M42 2l1.2 4.8 4.8 1.2-4.8 1.2-1.2 4.8-1.2-4.8-4.8-1.2 4.8-1.2z"/>`,
    music: [16, 9, 13, 6, 12, 8, 17].map((y, i) => `<rect class="${["c", "t", "g"][i % 3]} eq" x="${4.2 + i * 6}" y="${y}" width="3.6" height="${38 - y}" rx="1.8" style="animation-duration:${[.9, 1.2, .7, 1.05, .8, 1.3, .95][i]}s;animation-delay:-${f(i * .23, 2)}s"/>`).join("") +
      `<rect class="k" x="3" y="40" width="42" height="2" rx="1"/>`,
    movies: `<rect class="k" x="4" y="8" width="40" height="31" rx="3"/>` + [7, 13, 19, 25, 31, 37].map(x => `<rect class="w" x="${x}" y="10" width="3.4" height="2.4" rx=".6"/><rect class="w" x="${x}" y="34.6" width="3.4" height="2.4" rx=".6"/>`).join("") +
      `<rect class="scr" x="7" y="14.5" width="34" height="18" rx="1.5"/><path class="c play" d="M21 18.6v9.8l8.4-4.9z"/><rect class="g prog" x="4" y="42" width="40" height="2.2" rx="1.1"/>`
  };
  Object.entries(ICONS).forEach(([id, svg]) => {
    const h = document.querySelector(`#${id} > h2`);
    if (h && !h.querySelector(".h-ic")) h.insertAdjacentHTML("afterbegin", `<span class="h-ic" aria-hidden="true"><svg viewBox="0 0 48 48">${svg}</svg></span>`);
  });

  // ---------- the round profile photo as the cell body of a neuron: dendrites, orbits, signals flowing in ----------
  const gal = document.getElementById("gallery");
  if (gal && gal.style.display !== "none" && !gal.querySelector(".g-orbit")) {
    sd = 31;
    let s = `<svg class="g-orbit" viewBox="0 0 200 200" aria-hidden="true"><circle class="go-ring2" cx="100" cy="100" r="98"/>`;
    s += `<g class="go-spin"><circle class="go-ring" cx="100" cy="100" r="88"/>` + [20, 140, 260].map((a, i) => C(...pt(100, 100, 88, rad(a)), 2.1, `go-n ${["", "t", "g"][i]}`)).join("") + `</g>`;
    s += `<g class="go-spin rev">` + [80, 200, 320].map((a, i) => C(...pt(100, 100, 98, rad(a)), 1.4, `go-n ${["t", "g", ""][i]}`)).join("") + `</g>`;
    for (let i = 0; i < 9; i++) {
      const a = rad(i * 40 + rnd() * 18 - 9), r1 = 91 + rnd() * 7, b = (rnd() - .5) * .2, cls = ["", "t", "g"][i % 3];
      const p0 = pt(100, 100, 79, a), pm = pt(100, 100, (79 + r1) / 2, a + b), p1 = pt(100, 100, r1, a + b * 1.6);
      const d = `M${f(p1[0])} ${f(p1[1])}Q${f(pm[0])} ${f(pm[1])} ${f(p0[0])} ${f(p0[1])}`;
      s += `<path class="go-d" d="${d}"/><path class="go-f" d="${d}" style="animation-delay:${f(-rnd() * 2.6)}s"/>` + C(...p1, 1.9, `go-n ${cls}`);
      if (i % 3 === 0) s += C(...p1, 1.9, `go-n go-p ${cls}`, ` style="animation-delay:${f(-i * .4)}s"`);
      if (rnd() < .6) { const q = pt(100, 100, r1 - 1, a + b * 1.6 + (rnd() < .5 ? .1 : -.1)); s += `<path class="go-d" d="M${f(pm[0])} ${f(pm[1])}L${f(q[0])} ${f(q[1])}"/>` + C(...q, 1.1, "go-n t"); }
    }
    gal.insertAdjacentHTML("afterbegin", s + `</svg>`);
  }

  // ---------- the Photos slideshow: a small spinning-turbine badge on the viewfinder ----------
  const fr = document.getElementById("ph-frame");
  if (fr && !fr.querySelector(".ph-badge")) {
    const bl = "M0 0C1.6 -3 1.3 -9 0 -12.5C-.7 -8 -1.2 -3 0 0Z";
    fr.insertAdjacentHTML("afterbegin", `<svg class="ph-badge" viewBox="0 0 56 56" aria-hidden="true">` +
      `<circle cx="28" cy="28" r="26" stroke-width="1" style="fill:var(--card2);stroke:var(--line2)"/>` +
      `<g class="pb-ring"><circle cx="28" cy="28" r="22" fill="none" stroke-width="1.4" stroke-dasharray="2 4.2" stroke-linecap="round" style="stroke:var(--accent)"/></g>` +
      `<path d="M14 44H42" stroke-width="1.6" stroke-linecap="round" style="stroke:var(--accent)"/><path d="M26.9 44L27.4 25H28.6L29.1 44Z" style="fill:var(--deep)"/>` +
      `<g transform="translate(28 25)"><g class="pb-rot">` + [0, 120, 240].map(a => `<path d="${bl}" transform="rotate(${a})" style="fill:var(--deep)"/>`).join("") + `</g><circle r="1.9" style="fill:var(--accent)"/></g></svg>`);
  }

  // ---------- energy-grid strip above the footer: wind, solar, storage, EVs and a data centre on one power line ----------
  sd = 51;
  const fzWheels = (xs, y, rr) => xs.map(x => `<g class="fz-wh"><circle class="fz-fig" cx="${x}" cy="${y}" r="${rr}"/><circle class="fz-gl" cx="${x}" cy="${y}" r="${f(rr * .45)}"/><path class="fz-line" d="M${f(x - rr * .45)} ${y}H${f(x + rr * .45)}" stroke-width="1"/></g>`).join("");
  const fzTurb = (x, h, k) => { const hy = 78 - h, L = h * .55, bl = `M0 0C${f(1.6 * k)} ${f(-L * .25)} ${f(1.2 * k)} ${f(-L * .75)} 0 ${f(-L)}C${f(-.7 * k)} ${f(-L * .6)} ${f(-1.1 * k)} ${f(-L * .2)} 0 0Z`;
    return P(`M${f(x - 2 * k)} 78L${f(x - .8 * k)} ${f(hy)}L${f(x + .8 * k)} ${f(hy)}L${f(x + 2 * k)} 78Z`, "fz-fig") +
      `<g transform="translate(${x} ${f(hy)})"><g class="fz-rot" style="animation-delay:${f(-rnd() * 3)}s;animation-duration:${f(2.6 + rnd() * 2)}s">` + [0, 120, 240].map(a => `<path class="fz-fig" d="${bl}" transform="rotate(${a})"/>`).join("") + `</g>` + C(0, 0, 1.6 * k, "fz-hi") + `</g>`; };
  const fzPylon = x => `<path class="fz-line" d="M${x - 7} 78L${x - 1.5} 22L${x + 1.5} 22L${x + 7} 78M${x - 12} 26H${x + 12}M${x - 9} 33H${x + 9}M${x - 6} 70L${x + 4.6} 36M${x + 6} 70L${x - 4.6} 36" stroke-width="1.3"/>`;
  const fzSolar = (x0, k, y) => { let d = "", lg = ""; for (let i = 0; i < k; i++) { const x = x0 + i * 19; d += `M${x} ${y}L${x + 16} ${y}L${x + 19} ${y - 9}L${x + 3} ${y - 9}Z`; lg += `M${x + 8} ${y}V${y + 4}`; }
    return `<path class="fz-line" d="${lg}" stroke-width="1.2"/>` + P(d, "fz-pv") + `<path class="fz-pvl" d="${d}"/>`; };
  const fzBattery = x => R(x, 64, 24, 14, "fz-fig", ` rx="1.5"`) + [0, 1, 2].map(i => R(x + 4 + i * 6, 68, 4, 6, `fz-f2${i === 2 ? " fz-blink" : ""}`, ` rx=".6"`)).join("");
  const fzCharger = x => R(x, 60, 9, 28, "fz-fig", ` rx="2"`) + R(x + 2, 64, 5, 6, "fz-gl") + R(x + 3, 74, 3, 3, "fz-f2 fz-blink") + `<path class="fz-line" d="M${x + 9} 71Q${x + 20} 80 ${x + 27} 95" stroke-width="1.4"/>`;
  const fzEV = x => `<g class="fz-bob">` + `<g transform="matrix(-1 0 0 1 ${2 * x + 80} 0)">` + P(`M${x} 100Q${x} 94 ${x + 8} 93L${x + 22} 92Q${x + 30} 85 ${x + 44} 85L${x + 52} 85Q${x + 62} 86 ${x + 68} 92L${x + 76} 94Q${x + 80} 95 ${x + 80} 99V102Q${x + 80} 104 ${x + 77} 104H${x + 3}Q${x} 104 ${x} 101Z`, "fz-fig") +
    P(`M${x + 25} 92Q${x + 33} 87.5 ${x + 44} 87.5L${x + 51} 87.5Q${x + 59} 88 ${x + 64} 92Z`, "fz-gl") + `</g>` + R(x + 4, 97, 72, 1.6, "fz-f2") + C(x + 78, 97.5, 1.3, "fz-hi") + `</g>` + fzWheels([x + 16, x + 63], 104, 5.5);
  const fzBus = x => `<g class="fz-bob" style="animation-delay:-.15s">` + P(`M${x} 102V82Q${x} 76 ${x + 6} 76H${x + 96}Q${x + 104} 76 ${x + 106} 84L${x + 107} 102Q${x + 107} 104 ${x + 104} 104H${x + 3}Q${x} 104 ${x} 102Z`, "fz-fig") +
    [8, 22, 36, 50, 64, 78].map(d => R(x + d, 80, 11, 8, "fz-gl", ` rx="1.2"`)).join("") + P(`M${x + 92} 80H${x + 99}Q${x + 103} 80 ${x + 104} 88H${x + 92}Z`, "fz-gl") +
    R(x, 93, 107, 2.4, "fz-f2") + R(x + 30, 72.5, 44, 3.5, "fz-fig", ` rx="1"`) + C(x + 105, 98, 1.5, "fz-hi") + `</g>` + fzWheels([x + 20, x + 86], 104, 6);
  const fzBike = x => [x - 13, x + 13].map(c => `<g class="fz-wh"><circle class="fz-line" cx="${c}" cy="97" r="7" stroke-width="1.8"/><path class="fz-line" d="M${c - 7} 97H${c + 7}M${c} 90V104" stroke-width=".6"/></g>`).join("") +
    `<path class="fz-line" d="M${x - 13} 97L${x - 2} 97L${x + 8} 86L${x - 6} 86L${x - 13} 97M${x - 2} 97L${x - 6} 83M${x + 13} 97L${x + 8} 82L${x + 11} 80" stroke-width="1.8"/>` + R(x - 5, 87.5, 8, 4, "fz-f2", ` rx="1"`) +
    `<g class="fz-bob"><path class="fz-fig" d="M${x - 8} 83Q${x - 5} 70 ${x + 4} 71L${x + 6} 75Q${x} 77 ${x - 2} 84Z"/><circle class="fz-fig" cx="${x + 6}" cy="66" r="4.4"/><path class="fz-line" d="M${x + 3} 74L${x + 10} 81" stroke-width="2.1"/></g>` +
    `<line class="fz-line fz-l1" x1="${x - 6}" y1="83" x2="${x - 2}" y2="96" stroke-width="2.4" style="transform-origin:${x - 6}px 83px"/>`;
  const fzDC = x => R(x, 52, 58, 26, "fz-fig", ` rx="2"`) + [0, 1, 2].map(i => R(x + 6, 57 + i * 6, 46, 2.4, "fz-gl")).join("") + R(x + 28, 47, 1.4, 5, "fz-fig") +
    `<path class="fz-line" d="M${x + 12} 43L${x + 24} 37M${x + 12} 43L${x + 24} 47M${x + 24} 37L${x + 36} 42M${x + 24} 47L${x + 36} 42M${x + 36} 42L${x + 46} 42" stroke-width="1"/>` +
    [[12, 43], [24, 37], [24, 47], [36, 42], [46, 42]].map(([dx, dy], i) => C(x + dx, dy, 2.2, "fz-f2 fz-blink", ` style="animation-delay:-${f(i * .24, 2)}s"`)).join("");
  const fzHouse = x => P(`M${x} 78V64L${x + 13} 54L${x + 26} 64V78Z`, "fz-fig") + P(`M${x + 2} 63L${x + 13} 55L${x + 18} 58.7L${x + 7} 66.7Z`, "fz-pv") + R(x + 15, 68, 6, 10, "fz-gl");
  const w1 = "M0 26Q160 40 320 26Q480 40 640 26Q800 40 960 26", w2 = "M0 33Q160 46 320 33Q480 46 640 33Q800 46 960 33";
  const tile = `<svg viewBox="0 0 960 110" aria-hidden="true">` + fzTurb(72, 60, 1.1) + fzTurb(128, 46, .9) + fzTurb(905, 54, 1) +
    fzSolar(160, 6, 74) + fzSolar(168, 6, 87) + fzBattery(288) + fzCharger(338) + fzEV(360) + fzBike(494) + fzDC(540) + fzBus(652) +
    fzHouse(786) + fzHouse(826) + [0, 320, 640].map(fzPylon).join("") +
    `<path class="fz-wire" d="${w1}"/><path class="fz-wire" d="${w2}"/><path class="fz-flow" d="${w1}"/><path class="fz-flow" d="${w2}" style="animation-delay:-.7s"/></svg>`;
  const foot = document.querySelector("footer");
  if (foot && !document.querySelector(".frieze")) foot.insertAdjacentHTML("beforebegin", `<div class="frieze" aria-hidden="true"><div class="fz-track">${tile}${tile}${tile}</div></div>`);
  const fz = document.querySelector(".frieze"); // the strip only moves while it is on screen (keeps the page light)
  if (fz && "IntersectionObserver" in window) new IntersectionObserver(es => fz.classList.toggle("off", !es[0].isIntersecting)).observe(fz);

  // ---------- scroll meter in the top bar: energy runs along the line and charges the battery ----------
  const head = document.querySelector("header");
  if (head && !head.querySelector(".charge")) head.insertAdjacentHTML("beforeend", `<div class="charge" aria-hidden="true"><i class="ch-fill"></i><i class="ch-head"></i>` +
    `<svg class="ch-bat" viewBox="0 0 28 15"><rect x="1" y="1.5" width="22" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="23.8" y="5" width="2.6" height="5" rx="1.2" fill="currentColor"/>` +
    `<rect class="lv" x="3" y="3.5" width="18" height="8" rx="1.6"/><path class="bolt" d="M13.4 2.6 9 8.2h3.1l-1 4.4 4.6-5.8h-3.2z"/></svg></div>`);
  const bar = document.querySelector(".charge");

  // ---------- scroll: time of day / depth of night, network training, EV, battery ----------
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight, p = Math.min(1, Math.max(0, max > 0 ? scrollY / max : 0)), q = calm ? .3 : p;
    scrollP = calm ? .45 : p;
    if (sky) sky.style.cssText = `--p:${q.toFixed(4)};--pi:${(q * q).toFixed(4)};--pe:${(1 - (1 - q) * (1 - q)).toFixed(4)}`;
    if (bar) { bar.style.cssText = `--p:${p.toFixed(4)}`; bar.classList.toggle("hit", p > .985); }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  addEventListener("load", update);
  addEventListener("themechange", () => { build(); update(); });
  // the switch's sun / moon squishes a little when pressed
  const sw = document.getElementById("theme");
  if (sw) sw.addEventListener("click", () => { sw.classList.remove("flip"); void sw.offsetWidth; sw.classList.add("flip"); });
  build(); update(); nn.start();
})();
