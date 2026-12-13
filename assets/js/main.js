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
// ---- Light / dark mode: button next to the logo, remembers the choice, first visit = light (Pacific day) ----
(() => {
  const root = document.documentElement, btn = $("#theme"), meta = document.querySelector('meta[name="theme-color"]');
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const saved = () => { try { const t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  const apply = t => {
    root.dataset.theme = t;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    if (meta) meta.setAttribute("content", t === "dark" ? "#0d0e2c" : "#fbf7ef");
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
// ---- California theme: Pacific Coast scenery behind the whole page (look only, content.js is never touched) ----
// Light mode = a sunny day on the Pacific Coast Highway: bright morning at the top of the page, golden hour by the footer.
// Dark mode  = Los Angeles after dark: violet dusk at the top, deep night at the bottom (city lights, neon pier, searchlights).
// Scrolling moves the sun / moon, sails the boats, drives the convertible along the coast road and drives a tiny car
// along the top bar to the palm at its end. Everything is inline SVG + CSS; motion is transform/opacity only.
(() => {
  const root = document.documentElement, sky = document.getElementById("sky");
  document.getElementById("season-cap")?.remove();
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const r = Math.random, f = (v, d = 1) => (+v).toFixed(d), rad = a => a * Math.PI / 180;
  const paint = (v, prop = "fill") => /^(#|url|rgb)/.test(v) ? `${prop}="${v}"` : `class="${v}"`;
  const P = (d, c, x = "") => `<path d="${d}" ${paint(c)}${x}/>`;
  const R = (x, y, w, h, c, x2 = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" ${paint(c)}${x2}/>`;
  const C = (x, y, rr, c, x2 = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" ${paint(c)}${x2}/>`;
  const wl = (y, a, p) => { let d = `M-120 ${y}`; for (let x = -120, i = 0; x < 1720; x += p, i++) d += ` q${p / 2} ${i % 2 ? a : -a} ${p} 0`; return d; };
  const bez = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;

  // ---------- palm trees (scenery, portrait, stamp, coast-road strip all use the same drawing) ----------
  // one frond: a curved leaf from the crown, with a serrated edge so it reads as palm leaflets
  const frond = (cx, cy, a, L, d, W) => {
    const ca = Math.cos(rad(a)), sa = Math.sin(rad(a)), tx = cx + L * ca, ty = cy + L * sa + d;
    const qx = cx + .55 * L * ca, qy = cy + .55 * L * sa - .22 * L * Math.abs(ca), up = [], dn = [];
    for (let i = 1; i <= 14; i++) {
      const t = i / 14, x = bez(cx, qx, tx, t), y = bez(cy, qy, ty, t);
      const dx = 2 * (1 - t) * (qx - cx) + 2 * t * (tx - qx), dy = 2 * (1 - t) * (qy - cy) + 2 * t * (ty - qy), l = Math.hypot(dx, dy) || 1;
      const w = W * Math.pow(Math.sin(Math.PI * Math.min(t * 1.08, 1)), .75) * (i % 2 ? 1 : .42);
      up.push(`${f(x - dy / l * w)} ${f(y + dx / l * w)}`); dn.unshift(`${f(x + dy / l * w * .75)} ${f(y - dx / l * w * .75)}`);
    }
    return `M${f(cx)} ${f(cy)}L${up.join("L")}L${dn.join("L")}Z`;
  };
  const FR = [[-172, .95, .5], [-146, 1, .42], [-118, .85, .2], [-92, .72, .08], [-64, .86, .2], [-34, 1, .42], [-8, .95, .52], [196, .8, .55], [14, .8, .6]];
  // x,b = foot of the trunk; h = height; lean = how far the crown sits to the side; k = size of the fronds
  const palm = (x, b, h, lean, k, c, nuts = true) => {
    const cx = x + lean, cy = b - h, w0 = 6.5 * k, w1 = 3 * k, mx = x + lean * .15, my = b - h * .55, L = 46 * k;
    let s = `<g class="palm" style="transform-origin:${f(x)}px ${f(b)}px;animation-delay:${f(-rnd() * 6)}s">`;
    s += P(`M${f(x - w0)} ${f(b)}Q${f(mx - w0 * .7)} ${f(my)} ${f(cx - w1)} ${f(cy + 3 * k)}L${f(cx + w1)} ${f(cy + 3 * k)}Q${f(mx + w0 * .7)} ${f(my)} ${f(x + w0)} ${f(b)}Z`, c.tr);
    if (c.ring) for (let i = 1; i < 11; i++) {
      const t = i / 11, px = bez(x, mx, cx, t), py = bez(b, my, cy, t), ww = (w0 + (w1 - w0) * t) * .85;
      s += `<path d="M${f(px - ww)} ${f(py)}q${f(ww)} ${f(2.2 * k)} ${f(ww * 2)} 0" ${paint(c.ring, "stroke")} stroke-width="${f(k, 2)}" fill="none"/>`;
    }
    s += `<g class="fr" style="transform-origin:${f(cx)}px ${f(cy)}px;animation-delay:${f(-rnd() * 4)}s">`;
    FR.forEach(([a, l, d], i) => s += P(frond(cx, cy, a + (rnd() - .5) * 12, L * l, L * d, 6.5 * k), i % 2 ? c.l1 : c.l2));
    if (nuts && c.nut) [[-3, 3], [2.6, 4], [0, 6.2]].forEach(([dx, dy]) => s += C(cx + dx * k, cy + dy * k, 2.5 * k, c.nut));
    return s + `</g></g>`;
  };
  const PALM_D = { tr: "#8b6b4b", ring: "#6c5238", l1: "#2f8c5f", l2: "#1e6b48", nut: "#6e4e2c" };
  const PALM_N = { tr: "#0b0c22", ring: "", l1: "#0d0f2a", l2: "#08091d", nut: "" };

  // ---------- the coast: one drawing, coloured for day (n = false) or night (n = true) ----------
  const bridge = n => {
    const col = n ? "#2d2554" : "#d4492e", dk = n ? "#221c44" : "#a93a24";
    const main = x => bez(128, 268, 128, (x - 270) / 300), left = x => bez(206, 196, 128, (x - 190) / 80), right = x => bez(128, 196, 206, (x - 570) / 80);
    let sus = "", s = "";
    for (let x = 280; x < 562; x += 10) sus += `M${x} ${f(main(x))}V204`;
    for (let x = 200; x < 268; x += 10) sus += `M${x} ${f(left(x))}V204`;
    for (let x = 580; x < 646; x += 10) sus += `M${x} ${f(right(x))}V204`;
    s += `<path d="${sus}" stroke="${col}" stroke-width=".9" opacity=".8"/>`;
    s += `<path d="M190 206Q232 196 270 128Q420 268 570 128Q608 196 650 206" stroke="${col}" stroke-width="2.4" fill="none"/>`;
    s += R(184, 202, 472, 5, col) + R(184, 207, 472, 2.4, dk);
    [270, 570].forEach(x => {
      s += R(x - 9, 124, 5, 102, col) + R(x + 4, 124, 5, 102, col) + R(x - 10, 120, 20, 5, col);
      [134, 156, 178, 212].forEach(y => s += R(x - 9, y, 18, 3.4, dk));
      if (n) s += C(x, 116.5, 2.2, "#ff4d5e", ` class="blink${x > 400 ? " b2" : ""}"`);
    });
    if (n) { // string lights on the cables and the deck
      for (let x = 276; x < 566; x += 11) s += C(x, main(x) - .6, 1.15, "#ffe7b0", (x / 11) % 3 < 1 ? ` class="tw" style="animation-delay:${f(-rnd() * 4)}s"` : "");
      for (let x = 196; x < 650; x += 15) s += C(x, 204.5, .9, "#ffd27a");
    }
    return s;
  };
  const skyline = n => { // the city across the bay
    let s = "", x = 862;
    while (x < 1160) {
      const w = 14 + rnd() * 20, mid = 1 - Math.abs((x - 1010) / 170), h = 22 + rnd() * 28 + Math.max(0, mid) * 72;
      s += R(x, 226 - h, w, h, n ? (rnd() > .5 ? "#1d1a47" : "#24205a") : (rnd() > .5 ? "#b4c7d9" : "#c4d4e3"));
      if (n) {
        for (let yy = 226 - h + 5; yy < 221; yy += 6) for (let xx = x + 3; xx < x + w - 3; xx += 5)
          if (rnd() < .42) s += R(xx, yy, 2, 2.6, ["#ffd98a", "#ffe9bf", "#9fe7ff", "#ffb4cf"][Math.floor(rnd() * 4)], rnd() < .22 ? ` class="tw" style="animation-delay:${f(-rnd() * 6)}s"` : "");
        if (h > 82) s += R(x + w / 2 - .5, 226 - h - 7, 1, 7, "#2a2660") + C(x + w / 2, 226 - h - 7.5, 1.6, "#ff4d5e", ` class="blink"`);
      } else if (rnd() < .65) for (let yy = 226 - h + 6; yy < 220; yy += 7) s += R(x + 3, yy, w - 6, 1.2, "#e2ebf3", ` opacity=".85"`);
      x += w + 1 + rnd() * 3;
    }
    return s;
  };
  const boat = (x, y, k, n, cls) => {
    let s = `<g class="ship ${cls}" style="transform-box:fill-box;transform-origin:50% 90%">`;
    s += P(`M${f(x - 18 * k)} ${y}L${f(x + 20 * k)} ${y}L${f(x + 14 * k)} ${f(y + 6 * k)}L${f(x - 13 * k)} ${f(y + 6 * k)}Z`, n ? "#2b2752" : "#ffffff", n ? "" : ` stroke="#8fa6b8" stroke-width=".6"`);
    s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${f(y - 34 * k)}" stroke="${n ? "#3a3566" : "#5b6470"}" stroke-width="1.2"/>`;
    s += P(`M${x + 1} ${f(y - 33 * k)}L${x + 1} ${f(y - 3 * k)}L${f(x + 19 * k)} ${f(y - 3 * k)}Z`, n ? "#3a3470" : "#ffffff", n ? "" : ` stroke="#c9d6df" stroke-width=".5"`);
    s += P(`M${x - 1} ${f(y - 28 * k)}L${x - 1} ${f(y - 3 * k)}L${f(x - 14 * k)} ${f(y - 3 * k)}Z`, n ? "#2f2a5e" : "#ff8a6b");
    if (n) s += C(x, y - 34 * k, 1.3, "#ffe2a0", ` class="tw"`);
    return s + `</g>`;
  };
  const surfer = n => {
    const sea = n ? "#222f72" : "#2aa6cc", lip = n ? "#8fb0ff" : "#ffffff", fig = n ? "#07081a" : "#1d2b3a";
    let s = P("M926 272Q972 270 1000 254Q1028 236 1058 235Q1086 236 1094 251Q1084 244 1073 247Q1062 252 1069 262Q1082 271 1114 272Z", sea);
    s += `<path d="M1000 254Q1028 236 1058 235Q1086 236 1094 251Q1084 244 1073 247" stroke="${lip}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"/>`;
    s += `<path d="M1040 262Q1054 258 1066 262" stroke="${lip}" stroke-width="1.2" fill="none" opacity=".5"/>`;
    s += `<g class="surf" style="transform-box:fill-box;transform-origin:50% 100%">`;
    s += `<ellipse cx="1027" cy="251" rx="15" ry="2.6" fill="${n ? "#ff5c8a" : "#ff6b4a"}" transform="rotate(-14 1027 251)"/>`;
    s += `<path d="M1021 250L1025 241L1031 248M1025 241L1028 231" stroke="${fig}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="M1028 234L1019 230M1028 234L1037 231" stroke="${fig}" stroke-width="2" stroke-linecap="round"/>` + C(1029.5, 227.5, 3, fig);
    return s + `</g>`;
  };
  const pier = n => {
    const wood = n ? "#1b1940" : "#8a6a4a", dk = n ? "#120f2c" : "#6b5038", rail = n ? "#2c2860" : "#d8c6ab";
    let s = "";
    for (let x = 1168; x < 1600; x += 22) s += R(x, 236, 3.4, 48, dk);
    s += R(1156, 230, 444, 6, wood);
    let rl = "M1156 224H1600";
    for (let x = 1160; x < 1600; x += 12) rl += `M${x} 224V230`;
    s += `<path d="${rl}" stroke="${rail}" stroke-width="1"/>`;
    if (n) for (let x = 1170; x < 1600; x += 24) s += C(x, 223, 1.2, "#ffd98a");
    // arcade with a striped awning
    s += R(1430, 204, 80, 26, n ? "#1d1a44" : "#f7efe2") + P("M1424 205L1516 205L1510 196L1430 196Z", n ? "#2c2760" : "#ff6b4a");
    for (let x = 1434; x < 1508; x += 12) s += R(x, 196, 6, 9, n ? "#3fe0d0" : "#ffffff", n ? ` opacity=".55"` : "");
    s += R(1440, 212, 16, 10, n ? "#ffcf7a" : "#9fd6ea") + R(1464, 212, 16, 10, n ? "#ff8fb0" : "#9fd6ea") + R(1490, 211, 12, 19, n ? "#ffcf7a" : "#c98e5e");
    // Ferris wheel
    const cx = 1290, cy = 166, rr = 54;
    s += `<path d="M${cx} ${cy}L${cx - 26} 230M${cx} ${cy}L${cx + 26} 230" stroke="${n ? "#2c2862" : "#c8b9a4"}" stroke-width="3.4"/>`;
    let w = `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${n ? "#ff5c8a" : "#ef5a3c"}" stroke-width="${n ? 1.6 : 2.6}"/><circle cx="${cx}" cy="${cy}" r="${rr - 9}" fill="none" stroke="${n ? "#3fe0d0" : "#f6a92b"}" stroke-width="1.2" opacity=".85"/>`;
    for (let i = 0; i < 16; i++) {
      const a = rad(i * 22.5), x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
      w += `<line x1="${cx}" y1="${cy}" x2="${f(x)}" y2="${f(y)}" stroke="${n ? "#b892ff" : "#c8b9a4"}" stroke-width=".8" opacity="${n ? .5 : .9}"/>`;
      w += n ? C(x, y, 2.4, "#ff5c8a", ` class="bulb" style="animation-delay:${f(-i * .15, 2)}s"`) : C(x, y, 3.6, ["#14a3b8", "#f6a92b", "#ff6b4a", "#ffffff"][i % 4], ` stroke="#8a6a4a" stroke-width=".4"`);
    }
    s += `<g class="fw" style="transform-origin:${cx}px ${cy}px">${w}</g>` + C(cx, cy, 4, n ? "#ffd36b" : "#f6a92b");
    return s;
  };
  const lifeguard = n => {
    const leg = n ? "#15132f" : "#f4efe6";
    let s = `<path d="M884 287L890 256M914 287L908 256M887 272H911M918 252L940 287" stroke="${leg}" stroke-width="2.4"/>`;
    s += R(880, 238, 38, 20, n ? "#1d1a44" : "#7fd3ea") + P("M876 239L899 228L922 239Z", n ? "#262058" : "#ff6b4a");
    s += R(886, 243, 26, 8, n ? "#ffcf7a" : "#e9f7fc", n ? ` class="tw"` : "");
    if (!n) s += `<path d="M899 228V213" stroke="#6b5038" stroke-width="1.2"/>` + P("M899.5 213L911 216L899.5 219Z", "#ff6b4a", ` class="flag"`);
    return s;
  };
  const COAST = n => {
    sd = n ? 9 : 5;
    let s = `<defs><linearGradient id="sea-${n ? "n" : "d"}" x1="0" y1="0" x2="0" y2="1">` + (n
      ? `<stop offset="0" stop-color="#2a2867"/><stop offset="1" stop-color="#0b0f31"/>`
      : `<stop offset="0" stop-color="#55c3e0"/><stop offset="1" stop-color="#1c80b5"/>`) + `</linearGradient></defs>`;
    // far coastal mountains, hazy
    s += P("M0 226V164Q110 128 240 156Q330 174 430 148Q540 118 660 158Q780 140 900 156Q1020 124 1150 148Q1270 170 1380 138Q1490 116 1600 146V226Z", n ? "#1c1944" : "#aac6de");
    s += skyline(n);
    // headland on the left, a hill with little houses on the far side of the bridge
    s += P("M0 226V172Q46 150 104 158Q160 166 196 206L210 226Z", n ? "#17143a" : "#d8b77e") + P("M0 226V194Q70 178 130 192Q176 204 210 226Z", n ? "#120f30" : "#c7a26a");
    s += P("M636 226Q660 202 712 196Q780 190 846 212L860 226Z", n ? "#17143a" : "#d2b37b");
    for (let i = 0; i < 9; i++) {
      const x = 672 + i * 17 + rnd() * 6, h = 6 + rnd() * 9;
      s += R(x, 207 - h, 10, h + 6, n ? "#211d4c" : (i % 3 ? "#fbf6ec" : "#ffe1c9"));
      if (n) s += R(x + 3, 209 - h, 3, 3, "#ffd98a", rnd() < .4 ? ` class="tw"` : "");
      else s += R(x - 1, 205 - h, 12, 2.2, "#d9644a");
    }
    // the Pacific
    s += R(0, 226, 1600, 94, `url(#sea-${n ? "n" : "d"})`) + `<path d="M0 226H1600" stroke="${n ? "#ff8fb0" : "#f2fbff"}" stroke-width="1.2" opacity="${n ? .35 : .8}"/>`;
    if (n) { // reflections of the city and the neon pier
      for (let i = 0; i < 14; i++) { const x = 880 + rnd() * 260, y = 232 + rnd() * 36, w = 10 + rnd() * 26; s += R(x, y, w, 1.4, ["#ffd98a", "#9fe7ff", "#ffb4cf"][i % 3], ` class="shimmer" opacity=".6" style="transform-box:fill-box;transform-origin:center;animation-delay:${f(-rnd() * 2.6)}s"`); }
      for (let i = 0; i < 8; i++) { const w = 12 + rnd() * 30; s += R(1290 - w / 2 + (rnd() - .5) * 40, 238 + i * 5, w, 1.4, i % 2 ? "#ff5c8a" : "#3fe0d0", ` class="shimmer" opacity=".6" style="transform-box:fill-box;transform-origin:center;animation-delay:${f(-rnd() * 2.6)}s"`); }
    } else for (let i = 0; i < 16; i++) s += R(rnd() * 1560, 232 + rnd() * 40, 6 + rnd() * 16, 1.4, "#ffffff", ` class="shimmer" style="transform-box:fill-box;transform-origin:center;animation-delay:${f(-rnd() * 2.6)}s"`);
    s += bridge(n);
    s += `<path class="wv" d="${wl(244, 3, 60)}" stroke="${n ? "#9fb3ff" : "#ffffff"}" stroke-opacity="${n ? .16 : .5}" stroke-width="1.5" fill="none"/><path class="wv wv2" d="${wl(262, 4, 84)}" stroke="${n ? "#9fb3ff" : "#ffffff"}" stroke-opacity="${n ? .12 : .38}" stroke-width="1.5" fill="none"/>`;
    s += `<g class="ship-go">${boat(700, 238, 1, n, "")}${boat(782, 246, .78, n, "s2")}</g>`;
    s += surfer(n) + pier(n);
    // beach, lifeguard tower, the coast road
    s += P("M0 320V282Q260 272 560 280Q900 290 1220 278Q1420 272 1600 280V320Z", n ? "#1a1738" : "#f2dcae") + `<path d="M0 282Q260 272 560 280Q900 290 1220 278Q1420 272 1600 280" stroke="${n ? "#2a2556" : "#fff6dc"}" stroke-width="2" fill="none"/>`;
    s += lifeguard(n);
    if (!n) s += `<line x1="562" y1="292" x2="568" y2="252" stroke="#6b5038" stroke-width="2"/>` + P("M536 260Q564 232 596 252Z", "#ff6b4a") + P("M555 255L565 240L575 252Z", "#ffffff") +
      R(578, 288, 30, 5, "#14a3b8", ` rx="1"`) + `<ellipse cx="636" cy="276" rx="3.4" ry="16" fill="#f6a92b" transform="rotate(12 636 276)"/><path d="M633 262L639 290" stroke="#ffffff" stroke-width="1" transform="rotate(12 636 276)"/>`;
    s += R(0, 298, 1600, 22, n ? "#11122b" : "#4b515d") + R(0, 296, 1600, 2.5, n ? "#2a2656" : "#ece4d2");
    s += `<path d="M0 309H1600" stroke="${n ? "#4a4680" : "#fff2c2"}" stroke-width="1.8" stroke-dasharray="18 16" opacity="${n ? .6 : .9}"/>`;
    if (n) s += `<path class="trail" d="M0 304H1600" stroke="#ff3b5c" stroke-width="1.6" stroke-dasharray="46 194" stroke-linecap="round" opacity=".85"/><path class="trail t2" d="M0 314H1600" stroke="#fff1c8" stroke-width="1.6" stroke-dasharray="30 210" stroke-linecap="round" opacity=".8"/>`;
    // palms along the road
    const pc = n ? PALM_N : PALM_D;
    s += palm(1198, 297, 128, -10, .8, pc) + palm(760, 297, 104, 8, .7, pc);
    s += palm(98, 297, 150, -16, .95, pc) + palm(34, 297, 204, 24, 1.15, pc);
    s += palm(1482, 297, 178, -22, 1.05, pc) + palm(1552, 297, 216, 16, 1.2, pc);
    return s;
  };

  // the convertible on the coast road (surfboard in the back). Night: headlights on.
  const CAR = n => {
    const body = n ? "#1f7f88" : "#27b3a7", dk = n ? "#145a60" : "#1b847b", chr = n ? "#a3abc4" : "#eef3f6", ln = "#1b1f2a", fig = n ? "#0e1030" : "#22313d";
    let s = `<svg viewBox="0 0 160 66" aria-hidden="true">`;
    if (n) s += `<defs><linearGradient id="hb" x1="0" x2="1"><stop offset="0" stop-color="#fff4c4" stop-opacity=".7"/><stop offset="1" stop-color="#fff4c4" stop-opacity="0"/></linearGradient></defs>` + P("M154 39L270 20L270 64Z", "url(#hb)") + C(10, 41, 10, "#ff3b4f", ` opacity=".3"`);
    s += `<ellipse cx="80" cy="65" rx="70" ry="2.4" fill="rgba(0,0,0,.2)"/>`;
    s += `<g transform="rotate(-24 42 22)"><ellipse cx="42" cy="22" rx="30" ry="5.2" fill="${n ? "#f2e9ff" : "#ffffff"}" stroke="${n ? "#b892ff" : "#b8c7d2"}" stroke-width=".8"/><path d="M15 22H69" stroke="${n ? "#ff5c8a" : "#ff6b4a"}" stroke-width="1.6"/></g>`;
    s += R(66, 22, 6, 12, dk, ` rx="2"`);                                              // seat back
    s += `<path class="hair" d="M80 13Q72 11 66 15Q72 14 78 17Z" fill="${fig}"/>`;   // hair in the wind
    s += P("M78 34Q77 24 84 22Q91 22 91 30L91 34Z", fig) + C(84, 16, 5.4, fig);       // driver
    s += `<path d="M88 26L98 27" stroke="${fig}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="99" cy="27" rx="1.6" ry="4" fill="${ln}" transform="rotate(-20 99 27)"/>`;
    s += P("M12 44Q10 36 22 34L60 32Q64 31 70 31L104 31Q112 31 118 34L146 36Q156 38 156 46L155 51Q154 55 148 55L134 55A12 12 0 0 0 110 55L52 55A12 12 0 0 0 28 55L16 55Q11 54 11 49Z", body);
    s += P("M104 31L111 15L114 16L109 31Z", n ? "#3a4a8a" : "#bfe9f5", ` stroke="${chr}" stroke-width=".8" opacity=".9"`);
    s += R(18, 41, 130, 2.4, chr, ` rx="1" opacity=".9"`) + `<path d="M76 34V53" stroke="${dk}" stroke-width="1.1"/>` + R(80, 37, 7, 1.6, chr, ` rx=".8"`);
    s += C(152, 41, 2.4, "#fff7d0") + R(11, 38, 4, 5, "#e5484d", ` rx="1"`) + R(150, 47, 8, 3, chr, ` rx="1.4"`) + R(6, 47, 8, 3, chr, ` rx="1.4"`);
    [40, 122].forEach(x => s += `<g class="wh"><circle cx="${x}" cy="55" r="10.5" fill="${ln}"/><circle cx="${x}" cy="55" r="5.6" fill="${chr}"/><path d="M${x - 5.6} 55H${x + 5.6}M${x} 49.4V60.6M${x - 4} 51L${x + 4} 59M${x + 4} 51L${x - 4} 59" stroke="${ln}" stroke-width="1.1"/></g>`);
    return s + `</svg>`;
  };
  // a jet: contrail by day, blinking navigation lights by night
  const JET = n => `<svg viewBox="0 0 64 20" aria-hidden="true">` + (n
    ? P("M6 10.5L50 9L60 10.5L50 12Z", "#2a2856") + C(8, 10.5, 1.6, "#ff4d5e", ` class="blink"`) + C(56, 10.5, 1.6, "#5dffb0", ` class="blink b2"`) + C(32, 9.8, 1.2, "#ffffff", ` class="blink"`)
    : `<defs><linearGradient id="ct" x1="1" x2="0"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
      `<rect x="-260" y="9.4" width="266" height="2.2" rx="1.1" fill="url(#ct)"/><rect x="-230" y="12.8" width="236" height="1.6" rx=".8" fill="url(#ct)" opacity=".7"/>` +
      P("M28 9.5L21 1.5L26 1.5L38 9.5Z", "#d6e0e9") + P("M6 11Q6 8 12 8L50 8Q60 8 63 11Q60 14 50 14L12 14Q6 14 6 11Z", "#f6f9fb", ` stroke="#9fb3c4" stroke-width=".6"`) +
      P("M28 12.5L21 19L26 19L38 12.5Z", "#c9d5df") + P("M7 9L3 2.5L8 2.5L14 9Z", "#ff6b4a") + `<path d="M48 10.2H57" stroke="#8fb5cc" stroke-width="1.4" stroke-linecap="round"/>`) + `</svg>`;
  const GULLS = `<svg viewBox="0 0 120 40" aria-hidden="true"><g fill="none" stroke="#3d5470" stroke-width="1.8" stroke-linecap="round">` +
    `<path class="gull" d="M0 10Q6 2 12 10Q18 2 24 10"/><path class="gull" d="M40 22Q45 15 50 22Q55 15 60 22"/><path class="gull" d="M78 6Q82 0 86 6Q90 0 94 6"/></g></svg>`;
  const stars = n => Array.from({ length: n }, () => `${f(r() * 100, 2)}vw ${f(r() * 60, 2)}vh 0 ${f(r() * .9, 1)}px rgba(255,${f(225 + r() * 30, 0)},${f(235 + r() * 20, 0)},${f(.5 + r() * .5, 2)})`).join(",");
  const cloud = () => `<i class="cloud" style="--y:${f(4 + r() * 28)}vh;--w:${f(240 + r() * 300, 0)}px;--t:${f(140 + r() * 110, 0)}s;--dl:${f(-r() * 250, 0)}s;--o:${f(.6 + r() * .35, 2)}"></i>`;

  const build = () => {
    if (!sky) return;
    const n = root.dataset.theme === "dark";
    sky.dataset.mode = n ? "night" : "day";
    sky.innerHTML = n
      ? `<i class="sk-a" style="background:linear-gradient(180deg,#120f3e 0%,#36195a 30%,#7c2a68 48%,#d24f6c 60%,#ff9568 70%,#ffc08a 78%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#03041a 0%,#090d30 45%,#1a1546 66%,#2c1d4d 80%)"></i>` +
        `<div class="stars-box"><i class="stars" style="box-shadow:${stars(70)}"></i><i class="stars s2" style="box-shadow:${stars(50)}"></i><i class="stars s3" style="box-shadow:${stars(36)}"></i></div>` +
        `<i class="moon"></i>` + cloud() + cloud() +
        `<i class="shoot" style="--sy:10vh"></i><i class="shoot" style="--sy:24vh;--dl:-6s"></i>` +
        `<i class="spot-l" style="left:58vw"></i><i class="spot-l l2" style="left:66vw"></i>` +
        `<div class="jet">${JET(true)}</div>` +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${COAST(true)}</svg>` +
        `<div class="car">${CAR(true)}</div>`
      : `<i class="sk-a" style="background:linear-gradient(180deg,#58b4ea 0%,#8fd0f2 38%,#d2eefa 60%,#f3fbfd 76%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#5571c2 0%,#c48aae 26%,#ff9f7c 46%,#ffc47c 60%,#ffe2a4 76%)"></i>` +
        `<i class="sun"><i class="rays"></i></i>` + cloud() + cloud() + cloud() + cloud() +
        `<div class="gulls">${GULLS}</div><div class="jet">${JET(false)}</div>` +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${COAST(false)}</svg><i class="land-tint"></i>` +
        `<div class="car">${CAR(false)}</div>`;
  };

  // ---------- little characters next to the section headings ----------
  const ICONS = {
    leadership: `<g class="ray"><path class="sg" d="M24 5.5v3.6M24 39v3.6M5.5 24h3.6M38.9 24h3.6M10.9 10.9l2.5 2.5M34.6 34.6l2.5 2.5M37.1 10.9l-2.5 2.5M13.4 34.6l-2.5 2.5"/></g><path class="g" d="M13 24a11 11 0 0 1 22 0z"/>` +
      `<g class="hop"><path class="sk" d="M18.5 23v-3.2q0-2 2-2h7q2 0 2 2V23"/><rect class="k" x="7" y="23" width="34" height="19" rx="3.5"/><rect class="c" x="7" y="30" width="34" height="2.6"/><rect class="g" x="21" y="28" width="6" height="7" rx="1.4"/></g>`,
    projects: `<rect class="k" x="8" y="8" width="32" height="24" rx="2.5"/><rect class="scr" x="10.5" y="10.5" width="27" height="19" rx="1"/>` +
      `<rect class="c bar" x="14" y="18" width="4.6" height="10.5" rx=".6"/><rect class="g bar b2" x="21.7" y="13.5" width="4.6" height="15" rx=".6"/><rect class="t bar b3" x="29.4" y="20" width="4.6" height="8.5" rx=".6"/>` +
      `<path class="lid" d="M4 33H44L41 38.5H7Z"/><rect class="k" x="20" y="33" width="8" height="1.8" rx=".9"/>`,
    photos: `<g class="print"><rect class="ws" x="14" y="33" width="20" height="13" rx="1"/><rect class="scr" x="16.5" y="35" width="15" height="7"/></g>` +
      `<rect class="ws" x="6" y="12" width="36" height="25" rx="5"/><rect class="c" x="10" y="12.8" width="3" height="10"/><rect class="g" x="13" y="12.8" width="3" height="10"/><rect class="t" x="16" y="12.8" width="3" height="10"/>` +
      `<circle class="k" cx="28" cy="25" r="8"/><circle class="scr" cx="28" cy="25" r="5"/><circle class="w" cx="26.3" cy="23.2" r="1.4"/><rect class="k" x="34" y="15" width="5.5" height="4" rx="1"/><rect class="k" x="12" y="34" width="24" height="1.6" rx=".8"/>` +
      `<path class="g flash" d="M42 2l1.2 4.8 4.8 1.2-4.8 1.2-1.2 4.8-1.2-4.8-4.8-1.2 4.8-1.2z"/>`,
    music: `<rect class="k" x="5" y="13" width="38" height="25" rx="3.5"/><rect class="w" x="9" y="16.5" width="30" height="9" rx="1.5"/><rect class="c" x="9" y="16.5" width="30" height="2.4"/><rect class="g" x="9" y="18.9" width="30" height="1.3"/>` +
      `<rect class="scr" x="13" y="27" width="22" height="7.4" rx="3.7"/><g class="reel"><circle class="w" cx="18" cy="30.7" r="3"/><path class="rk" d="M18 28.2v5M15.5 30.7h5"/></g><g class="reel"><circle class="w" cx="30" cy="30.7" r="3"/><path class="rk" d="M30 28.2v5M27.5 30.7h5"/></g>` +
      `<path class="lid" d="M12 38L15 35H33L36 38Z"/>` +
      `<g class="note"><circle class="c" cx="41" cy="10" r="1.9"/><rect class="c" x="42.1" y="2" width="1.1" height="8"/><path class="c" d="M42.1 2L46 3.3L46 4.8L43.2 3.8Z"/></g><g class="note n2"><circle class="t" cx="6" cy="9" r="1.7"/><rect class="t" x="7" y="2" width="1" height="7"/></g>`,
    movies: `<rect class="k" x="8" y="21" width="32" height="21" rx="2.5"/><rect class="w" x="12" y="27" width="24" height="2" rx="1"/><rect class="w" x="12" y="32" width="17" height="2" rx="1"/><rect class="c" x="12" y="37" width="10" height="2" rx="1"/>` +
      `<rect class="k" x="8" y="16.5" width="32" height="5"/><path class="w" d="M13 16.5h4l-3 5h-4zM21 16.5h4l-3 5h-4zM29 16.5h4l-3 5h-4zM37 16.5h3v1.6l-2 3.4h-4z"/>` +
      `<g class="clap"><rect class="k" x="8" y="10.5" width="32" height="5" rx="1"/><path class="w" d="M13 10.5h4l-3 5h-4zM21 10.5h4l-3 5h-4zM29 10.5h4l-3 5h-4zM37 10.5h3v1.6l-2 3.4h-4z"/></g>` +
      `<path class="g flash" d="M42 2l1.4 3.2 3.5.3-2.7 2.3.8 3.4-3-1.8-3 1.8.8-3.4-2.7-2.3 3.5-.3z"/>`
  };
  Object.entries(ICONS).forEach(([id, svg]) => {
    const h = document.querySelector(`#${id} > h2`);
    if (h && !h.querySelector(".h-ic")) h.insertAdjacentHTML("afterbegin", `<span class="h-ic" aria-hidden="true"><svg viewBox="0 0 48 48">${svg}</svg></span>`);
  });

  // ---------- palms peeking from behind the round profile photo ----------
  const gal = document.getElementById("gallery");
  if (gal && gal.style.display !== "none" && !gal.querySelector(".g-palms")) {
    sd = 31;
    const pc = { tr: "gp-tr", ring: "gp-rg", l1: "gp-lf", l2: "gp-lf2", nut: "gp-tr" };
    gal.insertAdjacentHTML("afterbegin", `<svg class="g-palms" viewBox="0 0 200 200" aria-hidden="true">${palm(20, 200, 150, 8, .95, pc)}${palm(186, 200, 104, -8, .7, pc)}</svg>`);
  }

  // ---------- the Photos slideshow as a California postcard: a palm stamp with a postmark ----------
  const fr = document.getElementById("ph-frame");
  if (fr && !fr.querySelector(".stamp")) {
    sd = 41;
    const ink = { tr: "#3b2448", ring: "", l1: "#3b2448", l2: "#2c1a38", nut: "" };
    fr.insertAdjacentHTML("afterbegin", `<svg class="stamp" viewBox="0 0 56 68" aria-hidden="true"><defs><linearGradient id="stp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffbe6e"/><stop offset=".55" stop-color="#ff7d6b"/><stop offset="1" stop-color="#8b4f9e"/></linearGradient></defs>` +
      `<rect x="2" y="2" width="52" height="64" fill="#fffaf0" stroke="#fffaf0" stroke-width="4.4" stroke-dasharray="2.4 2.2"/><rect x="6" y="6" width="44" height="56" fill="url(#stp)"/>` +
      `<circle cx="35" cy="38" r="9" fill="#fff1b8"/><rect x="6" y="42" width="44" height="20" fill="#1f86b8"/><path d="M6 46q5.5-3 11 0t11 0t11 0t11 0M6 52q5.5-3 11 0t11 0t11 0t11 0" stroke="#bfe9f5" stroke-width="1.1" fill="none"/>` +
      palm(17, 62, 40, 4, .42, ink, false) +
      `<g class="pm" fill="none" style="stroke:var(--mut)" stroke-width="1.3"><circle cx="2" cy="30" r="14"/><circle cx="2" cy="30" r="10" stroke-width=".8"/><path d="M-48 22q6-4 12 0t12 0t12 0t12 0M-48 28q6-4 12 0t12 0t12 0t12 0M-48 34q6-4 12 0t12 0t12 0t12 0M-48 40q6-4 12 0t12 0t12 0t12 0" stroke-width="1.1"/></g></svg>`);
  }

  // ---------- coast-road strip above the footer: a small parade along the Pacific Coast Highway ----------
  const person = (x, kind) => {
    let s = `<g class="fz-bob" style="animation-delay:${f(-x / 300, 2)}s">`;
    s += `<line class="fz-line fz-l1" x1="${x}" y1="63" x2="${x - 4}" y2="80" stroke-width="3" style="transform-origin:${x}px 63px"/><line class="fz-line fz-l2" x1="${x}" y1="63" x2="${x + 4}" y2="80" stroke-width="3" style="transform-origin:${x}px 63px"/>`;
    s += `<path class="fz-fig" d="M${x - 5} 48Q${x} 45 ${x + 5} 48L${x + 4} 65L${x - 4} 65Z"/><circle class="fz-fig" cx="${x + 1}" cy="40.5" r="5"/>`;
    if (kind === "surf") s += `<path class="fz-line" d="M${x + 3} 50L${x + 2} 57" stroke-width="2.4"/><ellipse class="fz-f2" cx="${x}" cy="57" rx="21" ry="3.4" transform="rotate(-6 ${x} 57)"/>`;
    if (kind === "brief") s += `<path class="fz-line" d="M${x - 3} 50L${x - 7} 60M${x + 3} 50L${x + 6} 61" stroke-width="2.4"/><rect class="fz-f2" x="${x + 1}" y="61" width="12" height="8.5" rx="1.5"/><path class="fz-line" d="M${x + 4.5} 61V59.2H${x + 9.5}V61" stroke-width="1.2"/><rect class="fz-hi" x="${x - 9.5}" y="57" width="4" height="5.5" rx=".8"/>`;
    if (kind === "jog") s += `<path class="fz-line" d="M${x - 3} 50L${x - 8} 57L${x - 4} 61M${x + 3} 50L${x + 9} 55L${x + 13} 51" stroke-width="2.2"/><path class="fz-f2" d="M${x - 4} 37.5H${x + 6}V39.6H${x - 4}Z"/>`;
    if (kind === "selfie") s += `<path class="fz-line" d="M${x + 3} 50L${x + 9} 46" stroke-width="2.2"/><line class="fz-line" x1="${x + 8}" y1="47" x2="${x + 22}" y2="22" stroke-width="1.6"/><rect class="fz-f2" x="${x + 19}" y="13" width="7" height="11" rx="1.4" transform="rotate(-20 ${x + 22} 18)"/><path class="fz-hi flash" d="M${x + 29} 8l1 3.4 3.4 1-3.4 1-1 3.4-1-3.4-3.4-1 3.4-1z"/>`;
    return s + `</g>`;
  };
  const wheels = (xs, y, rr) => xs.map(cx => `<g class="fz-wh"><circle class="fz-fig" cx="${cx}" cy="${y}" r="${rr}"/><circle class="fz-gl" cx="${cx}" cy="${y}" r="${f(rr * .45)}"/><path class="fz-line" d="M${f(cx - rr * .45)} ${y}H${f(cx + rr * .45)}" stroke-width="1"/></g>`).join("");
  const van = x => `<g class="fz-bob" style="animation-delay:-.1s">` +
    `<ellipse class="fz-f2" cx="${x + 40}" cy="67" rx="34" ry="2.6"/><ellipse class="fz-hi" cx="${x + 46}" cy="63.6" rx="28" ry="2.2"/><rect class="fz-fig" x="${x + 14}" y="67" width="2" height="4"/><rect class="fz-fig" x="${x + 66}" y="67" width="2" height="4"/>` +
    `<path class="fz-fig" d="M${x} 98V80Q${x} 70 ${x + 10} 70H${x + 66}Q${x + 80} 70 ${x + 86} 84L${x + 88} 92V98Q${x + 88} 101 ${x + 85} 101H${x + 3}Q${x} 101 ${x} 98Z"/>` +
    `<rect class="fz-f2" x="${x}" y="88" width="88" height="3.4"/>` + [12, 28, 44].map(d => `<rect class="fz-gl" x="${x + d}" y="74" width="12" height="8" rx="1.5"/>`).join("") +
    `<path class="fz-gl" d="M${x + 62} 74H${x + 72}Q${x + 78} 74 ${x + 81} 82H${x + 62}Z"/><circle class="fz-hi" cx="${x + 86}" cy="94" r="1.8"/></g>` + wheels([x + 18, x + 70], 101, 7);
  const conv = x => `<g class="fz-bob" style="animation-delay:-.2s">` +
    `<ellipse class="fz-hi" cx="${x + 24}" cy="80" rx="20" ry="2.8" transform="rotate(-22 ${x + 24} 80)"/>` +
    `<path class="fz-line" d="M${x + 45} 76Q${x + 37} 73 ${x + 31} 77" stroke-width="2"/><circle class="fz-fig" cx="${x + 49}" cy="77" r="4.4"/><path class="fz-fig" d="M${x + 44} 89V84Q${x + 49} 80 ${x + 54} 84V89Z"/>` +
    `<path class="fz-fig" d="M${x} 97Q${x} 89 ${x + 8} 88L${x + 60} 87L${x + 65} 80L${x + 68} 80L${x + 67} 87L${x + 84} 89Q${x + 93} 91 ${x + 93} 97V99Q${x + 93} 101 ${x + 90} 101H${x + 3}Q${x} 101 ${x} 98Z"/>` +
    `<rect class="fz-f2" x="${x + 4}" y="92" width="86" height="2.6"/><circle class="fz-hi" cx="${x + 92}" cy="94" r="1.6"/></g>` + wheels([x + 18, x + 75], 102, 6.5);
  const skater = x => `<g class="fz-bob"><path class="fz-line" d="M${x - 5} 76L${x - 1} 63L${x + 6} 76" stroke-width="3"/>` +
    `<path class="fz-fig" d="M${x - 5} 48Q${x} 45 ${x + 5} 48L${x + 3} 64L${x - 4} 64Z"/><circle class="fz-fig" cx="${x + 2}" cy="41" r="5"/><path class="fz-line" d="M${x - 3} 51L${x - 14} 56M${x + 3} 51L${x + 13} 46" stroke-width="2.3"/>` +
    `<path class="fz-f2" d="M${x - 14} 76Q${x - 15} 79 ${x - 11} 79H${x + 12}Q${x + 16} 79 ${x + 15} 76Z"/></g><circle class="fz-fig" cx="${x - 8}" cy="81" r="2"/><circle class="fz-fig" cx="${x + 9}" cy="81" r="2"/>`;
  const bike = x => [x - 14, x + 14].map(cx => `<g class="fz-wh"><circle class="fz-line" cx="${cx}" cy="72" r="8" stroke-width="2"/><path class="fz-line" d="M${cx - 8} 72H${cx + 8}M${cx} 64V80" stroke-width=".7"/></g>`).join("") +
    `<path class="fz-line" d="M${x - 14} 72L${x - 2} 72L${x + 8} 60L${x - 6} 60L${x - 14} 72M${x - 2} 72L${x - 6} 57M${x + 14} 72L${x + 9} 56L${x + 12} 54" stroke-width="2"/>` +
    `<g class="fz-bob"><path class="fz-fig" d="M${x - 8} 57Q${x - 5} 43 ${x + 4} 44L${x + 6} 48Q${x} 50 ${x - 2} 58Z"/><circle class="fz-fig" cx="${x + 6}" cy="39" r="4.6"/><path class="fz-line" d="M${x + 3} 47L${x + 10} 55" stroke-width="2.2"/></g>` +
    `<line class="fz-line fz-l1" x1="${x - 6}" y1="57" x2="${x - 2}" y2="72" stroke-width="2.6" style="transform-origin:${x - 6}px 57px"/>`;
  const dog = x => `<g class="fz-bob"><path class="fz-line fz-l1" d="M${x - 8} 72L${x - 10} 80M${x + 7} 72L${x + 9} 80" stroke-width="2.3" style="transform-origin:${x}px 72px"/><path class="fz-line fz-l2" d="M${x - 5} 72L${x - 3} 80M${x + 4} 72L${x + 2} 80" stroke-width="2.3" style="transform-origin:${x}px 72px"/>` +
    `<ellipse class="fz-fig" cx="${x}" cy="69" rx="11" ry="4.6"/><circle class="fz-fig" cx="${x + 12}" cy="62.5" r="4.4"/><path class="fz-fig" d="M${x + 14} 61L${x + 20} 63.5L${x + 15} 66Z"/><path class="fz-fig" d="M${x + 9} 60L${x + 10} 54.5L${x + 13} 59Z"/><path class="fz-line" d="M${x - 10} 67Q${x - 16} 62 ${x - 14} 57" stroke-width="2"/></g>`;
  sd = 51;
  const FZP = { tr: "fz-fig", ring: "", l1: "fz-lf", l2: "fz-lf", nut: "" };
  const tile = `<svg viewBox="0 0 960 110" aria-hidden="true">${palm(34, 81, 66, 6, .55, FZP, false)}${van(70)}${person(214, "surf")}${palm(292, 81, 58, -6, .5, FZP, false)}${skater(352)}${conv(410)}` +
    `${person(566, "brief")}${palm(632, 81, 70, 8, .58, FZP, false)}${bike(706)}${person(786, "jog")}${dog(816)}${palm(878, 81, 60, -5, .5, FZP, false)}${person(930, "selfie")}</svg>`;
  const foot = document.querySelector("footer");
  if (foot && !document.querySelector(".frieze")) foot.insertAdjacentHTML("beforebegin", `<div class="frieze" aria-hidden="true"><div class="fz-track">${tile}${tile}${tile}</div></div>`);
  const fz = document.querySelector(".frieze"); // the parade only moves while it is on screen (keeps the page light)
  if (fz && "IntersectionObserver" in window) new IntersectionObserver(es => fz.classList.toggle("off", !es[0].isIntersecting)).observe(fz);

  // ---------- tiny car scroll meter in the top bar: it drives to the palm at the end ----------
  const head = document.querySelector("header");
  if (head && !head.querySelector(".road-bar")) {
    sd = 61;
    head.insertAdjacentHTML("beforeend", `<div class="road-bar" aria-hidden="true">` +
      `<svg class="rb-car" viewBox="0 0 32 15"><path d="M2 10Q2 7 5 6.6L11 6Q13 3 17 3H21Q24 3 25.5 6.4L29 7Q31 7.6 31 10V11.5Q31 12.5 30 12.5H3Q2 12.5 2 11.5Z" style="fill:var(--accent)"/><path d="M13 6.2L15.4 3.9H20.6L22.8 6.2Z" style="fill:var(--sw-b)"/><circle cx="8.5" cy="12.4" r="2.4" style="fill:var(--deep)"/><circle cx="24.5" cy="12.4" r="2.4" style="fill:var(--deep)"/><circle cx="30.2" cy="9" r=".9" fill="#fff3c4"/></svg>` +
      `<svg class="rb-palm" viewBox="0 0 24 26"><circle class="rb-sun" cx="16" cy="8" r="6" style="fill:var(--gold)"/>${palm(9, 26, 21, 2, .3, { tr: "rb-tr", ring: "", l1: "rb-lf", l2: "rb-lf", nut: "" }, false)}</svg></div>`);
  }
  const bar = document.querySelector(".road-bar");

  // ---------- a soft sunset glow follows the pointer over the cards ----------
  if (!calm && window.matchMedia && matchMedia("(hover: hover)").matches) {
    let ev = null, raf = 0;
    addEventListener("pointermove", e => {
      ev = e; if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; const c = ev.target && ev.target.closest ? ev.target.closest(".lead, .song, .movie") : null; if (!c) return;
        const b = c.getBoundingClientRect(); c.style.setProperty("--mx", f(ev.clientX - b.left, 0) + "px"); c.style.setProperty("--my", f(ev.clientY - b.top, 0) + "px");
      });
    }, { passive: true });
  }

  // ---------- scroll: time of day / depth of night, boats, convertible, top-bar car ----------
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight, p = calm ? .25 : Math.min(1, Math.max(0, max > 0 ? scrollY / max : 0));
    const v = `--p:${p.toFixed(4)};--pi:${(p * p).toFixed(4)};--pe:${(1 - (1 - p) * (1 - p)).toFixed(4)}`;
    if (sky) sky.style.cssText = v;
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
  build(); update();
})();
