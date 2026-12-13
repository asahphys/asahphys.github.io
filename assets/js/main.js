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
// ---- Light / dark mode: button next to the logo, remembers the choice, first visit = light (Aegean day) ----
(() => {
  const root = document.documentElement, btn = $("#theme"), meta = document.querySelector('meta[name="theme-color"]');
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const saved = () => { try { const t = localStorage.getItem("theme"); return t === "dark" || t === "light" ? t : null; } catch (e) { return null; } };
  const apply = t => {
    root.dataset.theme = t;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    if (meta) meta.setAttribute("content", t === "dark" ? "#16100d" : "#fffdf7");
    window.dispatchEvent(new Event("themechange"));
  };
  apply(root.dataset.theme === "dark" || root.dataset.theme === "light" ? root.dataset.theme : (saved() || "light"));
  btn.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", t); } catch (e) {} apply(t); };
})();
// ---- Achilles theme: living Greek scenery behind the whole page (look only, content.js is never touched) ----
// Light mode = a day on the Aegean: morning at the top of the page, sunset by the time you reach the footer.
// Dark mode  = night at the Greek camp before Troy: dusk at the top, deep night at the bottom (campfires, torches, Troy's walls).
// Scrolling moves the sun / moon, sails the ship, rolls the Trojan horse (on wheels) along the shore and flies an arrow
// towards Achilles' heel in the top bar. Everything is inline SVG + CSS; motion is transform/opacity only.
(() => {
  const root = document.documentElement, sky = document.getElementById("sky");
  document.getElementById("season-cap")?.remove();
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const r = Math.random, f = (v, d = 1) => (+v).toFixed(d);
  const P = (d, c, x = "") => `<path d="${d}" fill="${c}"${x}/>`;
  const R = (x, y, w, h, c, x2 = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}"${x2}/>`;
  const wl = (y, a, p) => { let d = `M-120 ${y}`; for (let x = -120, i = 0; x < 1720; x += p, i++) d += ` q${p / 2} ${i % 2 ? a : -a} ${p} 0`; return d; };

  // ---------- drawing pieces ----------
  const olive = (x, b, k = 1) => `<path d="M${x} ${b}q${-3 * k} ${-9 * k} ${2 * k} ${-16 * k}q${4 * k} ${-6 * k} ${-1 * k} ${-12 * k}" stroke="#6d5a40" stroke-width="${f(3 * k)}" fill="none" stroke-linecap="round"/>` +
    `<g fill="#7c8c4c"><ellipse cx="${x - 9 * k}" cy="${b - 27 * k}" rx="${13 * k}" ry="${8 * k}"/><ellipse cx="${x + 8 * k}" cy="${b - 31 * k}" rx="${12 * k}" ry="${7 * k}"/><ellipse cx="${x}" cy="${b - 38 * k}" rx="${11 * k}" ry="${7 * k}"/></g>` +
    `<g fill="#9cad69"><ellipse cx="${x - 5 * k}" cy="${b - 32 * k}" rx="${6 * k}" ry="${3 * k}"/><ellipse cx="${x + 9 * k}" cy="${b - 35 * k}" rx="${5 * k}" ry="${2.6 * k}"/></g>`;
  const temple = (cx, b) => {
    let s = R(cx - 94, b - 46, 188, 42, "#d4c8ae");
    for (let i = 0; i < 8; i++) { const x = cx - 90 + i * 24.6; s += R(x, b - 46, 10, 42, "#f7f2e6") + R(x - 2, b - 49, 14, 4, "#ece3cf") + R(x + 3, b - 44, 1, 38, "#e3d8c1"); }
    s += R(cx - 100, b - 59, 200, 10, "#f3ecdc") + R(cx - 100, b - 65, 200, 6, "#e7dcc5");
    for (let x = cx - 96; x < cx + 96; x += 12) s += R(x, b - 64, 3, 4, "#cdbf9f");
    s += P(`M${cx - 106} ${b - 65}L${cx} ${b - 92}L${cx + 106} ${b - 65}Z`, "#f7f2e6") + P(`M${cx - 88} ${b - 67}L${cx} ${b - 88}L${cx + 88} ${b - 67}Z`, "#ebe2cf");
    return s + R(cx - 100, b - 4, 200, 5, "#efe7d4") + R(cx - 106, b + 1, 212, 5, "#e6dcc6");
  };
  const ship = () => {
    let s = `<g class="ship-go"><g class="ship" style="transform-box:fill-box;transform-origin:50% 85%">`;
    s += `<line x1="780" y1="252" x2="780" y2="178" stroke="#6b4426" stroke-width="3"/><line x1="736" y1="188" x2="824" y2="188" stroke="#6b4426" stroke-width="2.5"/>`;
    s += P("M738 190L822 190Q829 214 820 237L740 237Q731 214 738 190Z", "#fbf6ea", ` stroke="#d8cdb6"`) + P("M735 203L825 203L826 209L734 209Z", "#b4532a", ` opacity=".85"`) + P("M734 220L826 220L825 226L735 226Z", "#b4532a", ` opacity=".85"`);
    s += P("M780 178L800 183L780 188Z", "#b4532a", ` class="pennant"`);
    for (let i = 0; i < 7; i++) { const x = 716 + i * 20; s += `<line class="oar" x1="${x}" y1="268" x2="${x - 14}" y2="294" stroke="#6b4426" stroke-width="2.5" stroke-linecap="round" style="transform-origin:${x}px 268px"/>`; }
    s += P("M688 248L702 268Q708 276 722 276L848 276Q862 276 872 266L900 266L876 259L870 248Z", "#6b4426") + P("M692 252L871 252L872 257L695 257Z", "#b4532a");
    s += `<path d="M689 249Q676 231 689 225Q699 229 693 239" stroke="#6b4426" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    s += `<g class="blinker"><ellipse cx="858" cy="263" rx="5" ry="3.2" fill="#fff"/><circle cx="859.5" cy="263" r="1.9" fill="#1b1b1b"/></g>`;
    return s + `</g></g>`;
  };
  const beach = () => // umbrella, lounger and an amphora with a straw: Achilles is on leave
    `<line x1="1012" y1="300" x2="1020" y2="250" stroke="#6b4426" stroke-width="2.5"/>` + P("M984 257Q1019 219 1056 251Z", "#b4532a") + P("M1012 254L1019 229L1032 252Z", "#fff") +
    `<polyline points="1030,301 1037,293 1076,293 1086,280" stroke="#6b4426" stroke-width="3" fill="none" stroke-linejoin="round"/><line x1="1040" y1="292" x2="1074" y2="292" stroke="#3f86c0" stroke-width="4"/><line x1="1074" y1="294" x2="1072" y2="301" stroke="#6b4426" stroke-width="2.5"/>` +
    P("M1092 300Q1087 293 1090 287Q1087 283 1091 281L1099 281Q1103 283 1100 287Q1103 293 1098 300Z", "#b4532a") + `<path d="M1090 290H1100" stroke="#2a1a10" stroke-width="1.4"/><path d="M1097 282L1100 272L1104 270" stroke="#ff6fa4" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;

  const DAY = () => {
    sd = 5;
    let s = `<defs><linearGradient id="sea-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#62b3df"/><stop offset="1" stop-color="#2f74ad"/></linearGradient></defs>`;
    s += P("M0 320V176L90 150L170 118L240 80L292 52L338 82L392 66L452 104L540 136L640 160L760 170L900 162L1040 150L1180 156L1320 140L1460 154L1600 146V320Z", "#bccbe0"); // Mount Olympus range
    s += P("M262 72L292 52L322 72L308 70L296 80L284 70Z M376 76L392 66L410 79L399 78L392 85Z", "#f7fafd");
    s += `<g fill="#fff" opacity=".85"><ellipse cx="286" cy="104" rx="72" ry="10"/><ellipse cx="346" cy="97" rx="46" ry="8"/></g>`;
    s += P("M0 320V234H1600V320Z", "url(#sea-d)") + `<path d="M0 234H1600" stroke="#eef7fc" stroke-width="1.5" opacity=".8"/>`;
    s += `<path class="wv" d="${wl(252, 3, 60)}" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none"/><path class="wv wv2" d="${wl(272, 4, 84)}" stroke="#fff" stroke-opacity=".38" stroke-width="1.6" fill="none"/>`;
    s += ship();
    s += P("M0 320V212Q100 190 210 204Q340 220 450 250Q520 270 570 320Z", "#a9b98a") + P("M0 320V246Q120 232 260 248Q380 264 470 320Z", "#97a874");
    s += olive(70, 216) + olive(160, 208, .9) + olive(410, 248, .8);
    s += P("M1040 320Q1100 252 1170 196Q1250 146 1340 146Q1470 148 1600 172V320Z", "#a9b98a") + P("M1130 320Q1210 252 1330 238Q1460 228 1600 242V320Z", "#97a874");
    s += temple(1330, 150) + olive(1190, 200, .8) + olive(1500, 160, .85);
    s += P("M0 320V294Q400 284 800 291T1600 289V320Z", "#ecd8a6") + `<path d="M0 294Q400 284 800 291T1600 289" stroke="#fbf1d6" stroke-width="2" fill="none"/>`;
    return s + beach();
  };

  const tent = (x, b, w, h, door, cls) => P(`M${x - w / 2} ${b}L${x} ${b - h}L${x + w / 2} ${b}Z`, "#3a2c45") + P(`M${x} ${b - h}L${x + w / 2} ${b}L${x + w * .12} ${b}Z`, "#2c2137") +
    P(`M${x - 7} ${b}L${x} ${b - h * .55}L${x + 7} ${b}Z`, door, ` class="${cls}"`) + `<line x1="${x}" y1="${b - h}" x2="${x}" y2="${b - h - 8}" stroke="#2c2137" stroke-width="2"/>`;
  const fire = (x, b) => {
    let s = `<circle cx="${x}" cy="${b - 12}" r="48" fill="url(#gl)"/>` +
      `<path d="M${x - 12} ${b}L${x + 12} ${b - 6}M${x - 12} ${b - 6}L${x + 12} ${b}" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/>` +
      P(`M${x} ${b - 3}q-10 -8 -3 -23q2 8 6 6q1 -8 -3 -15q14 9 8 32z`, "#ff9a3c", ` class="flame"`) + P(`M${x + 1} ${b - 3}q-6 -5 -1 -14q2 5 4 4q3 6 -3 10z`, "#ffd36b", ` class="flame f2"`);
    for (let i = 0; i < 5; i++) s += `<circle class="ember" cx="${f(x - 5 + rnd() * 10)}" cy="${b - 16}" r="${f(1 + rnd() * .9)}" fill="#ffc070" style="--t:${f(3 + rnd() * 2.5)}s;--dl:${f(-rnd() * 5)}s;--ex:${f((rnd() - .5) * 40, 0)}px"/>`;
    return s;
  };
  const NIGHT = () => {
    sd = 9;
    let s = `<defs><radialGradient id="gl"><stop offset="0" stop-color="#ffae55" stop-opacity=".7"/><stop offset="1" stop-color="#ff8a30" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="sea-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2a5c"/><stop offset="1" stop-color="#0f1736"/></linearGradient></defs>`;
    s += P("M0 320V196L120 180L260 196L380 170L520 192L660 186L800 200L960 184L1100 196L1240 176L1400 190L1600 178V320Z", "#1d1a40");
    s += P("M0 320V238H1600V320Z", "url(#sea-n)");
    for (let i = 0; i < 9; i++) { const w = 14 + rnd() * (58 - i * 3), y = 243 + i * 4.6 + rnd() * 2, x = 820 + (rnd() - .5) * (30 + i * 6); s += R(x - w / 2, y, w, 1.3, "#f6e7b8", ` class="shimmer" opacity=".7" style="transform-box:fill-box;transform-origin:center;animation-delay:${f(-rnd() * 2.4)}s"`); }
    s += `<path class="wv" d="${wl(256, 3, 70)}" stroke="#9fb3e6" stroke-opacity=".18" stroke-width="1.4" fill="none"/>`;
    // Troy: hill, palace roofs, walls, towers, Scaean gate, torches, lit windows
    s += P("M1000 320Q1040 262 1110 236L1600 222V320Z", "#18142f");
    s += P("M1196 172L1236 144L1276 172Z M1452 172L1486 150L1520 172Z", "#251e40") + R(1380, 138, 70, 34, "#251e40") + P("M1374 138L1415 120L1456 138Z", "#251e40");
    s += R(1110, 172, 490, 66, "#2c2448");
    for (let x = 1110; x < 1600; x += 18) s += R(x, 164, 10, 9, "#2c2448");
    s += `<path d="M1110 188H1600M1110 204H1600M1110 220H1600" stroke="#3a3060" stroke-width="1"/>`;
    [[1140, 48], [1290, 52], [1400, 52], [1540, 48]].forEach(([x, w]) => { s += R(x, 140, w, 98, "#332b54"); for (let k = 0; k < 4; k++) s += R(x + k * (w / 4) + 2, 131, w / 4 - 5, 10, "#332b54"); });
    s += P("M1346 238V202Q1371 180 1396 202V238Z", "#110d20") + `<path d="M1371 190V238" stroke="#2c2448" stroke-width="1.5"/>`;
    [[1152, 156], [1170, 156], [1302, 158], [1322, 158], [1412, 158], [1432, 158], [1552, 156], [1570, 156], [1394, 146], [1430, 146]].forEach(([x, y]) => s += R(x, y, 6, 9, "#ffb347", ` class="tw" style="animation-delay:${f(-rnd() * 6)}s"`));
    [1210, 1258, 1470, 1512].forEach(x => s += `<circle cx="${x}" cy="160" r="20" fill="url(#gl)"/><line x1="${x}" y1="172" x2="${x}" y2="162" stroke="#1a1430" stroke-width="2"/>` + P(`M${x} 163q-4 -4 0 -11q4 7 0 11z`, "#ffbe5c", ` class="flame"`));
    // the Greek camp: tents (one is binge-watching a K-drama), campfires, a hoplite toasting a marshmallow on his spear
    s += P("M0 320V236Q180 226 360 238Q470 246 560 268Q600 290 620 320Z", "#16132b");
    s += tent(60, 246, 70, 46, "#ffb35c", "glowf") + tent(160, 242, 64, 42, "#ffb35c", "glowf") + tent(290, 246, 70, 46, "#a6d6ff", "tv") + tent(450, 258, 60, 40, "#ffb35c", "glowf");
    s += fire(222, 254) + fire(372, 258);
    s += `<g fill="#0f0c1d"><circle cx="412" cy="236" r="5.5"/><path d="M405 233Q410 222 421 230" stroke="#0f0c1d" stroke-width="3" fill="none"/><path d="M406 241L418 241L420 256L404 256Z"/><path d="M404 256L396 258L398 262L420 262L420 256Z"/></g>` +
      `<line x1="404" y1="246" x2="378" y2="232" stroke="#2a1d16" stroke-width="2"/><rect x="373" y="228" width="6" height="5" rx="1.5" fill="#fff4e0"/>`;
    s += P("M470 290L486 300L548 300L560 290Z M566 294L578 302L626 302L636 294Z", "#0f0c1d") + `<path d="M516 290V262M600 294V270" stroke="#0f0c1d" stroke-width="2.5"/>`;
    // Athena's owl on a broken column
    s += R(650, 252, 24, 44, "#3a3260") + `<path d="M656 254V296M662 254V296M668 254V296" stroke="#2e2850" stroke-width="1.2"/>` + P("M644 246L680 246L678 253L646 253Z", "#463c70");
    s += P("M651 218L654 210L658 217L666 217L670 210L673 218Q677 236 662 246Q647 236 651 218Z", "#4b3f63") + P("M659 233L662 238L665 233Z", "#e0a040");
    s += `<g class="blinker"><circle cx="657" cy="226" r="4.4" fill="#ffc24d"/><circle cx="667" cy="226" r="4.4" fill="#ffc24d"/><circle cx="657.5" cy="226.5" r="1.9" fill="#1a1020"/><circle cx="667.5" cy="226.5" r="1.9" fill="#1a1020"/></g>`;
    return s + P("M0 320V296Q400 288 800 294T1600 292V320Z", "#221d38");
  };

  // the Trojan horse, on wheels. Day: sunglasses. Night: glowing eyes and a secret party inside.
  const HORSE = n => {
    const w = n ? "#6a4428" : "#a8743f", wd = n ? "#4a2e1a" : "#7f5428", ln = n ? "#2e1c10" : "#6a4320", pl = n ? "#553720" : "#8a5a2b";
    let s = `<svg viewBox="0 0 130 112" aria-hidden="true">`;
    s += `<path d="M30 48Q14 52 12 70Q18 64 25 61" stroke="${wd}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    [34, 46, 84, 96].forEach(x => s += R(x, 58, 8, 30, wd));
    s += `<rect x="26" y="34" width="82" height="30" rx="14" fill="${w}"/><path d="M33 44H102M30 54H105" stroke="${ln}" stroke-opacity=".45" stroke-width="1.2"/>`;
    s += P("M88 42L98 10L112 15L106 46Z", w) + P("M96 5L120 13Q125 18 120 24L102 24Z", w) + P("M99 6L101 -2L106 7Z", wd);
    s += `<path d="M97 11L92 21L96 21L90 31L95 31L89 41" stroke="${wd}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
    if (n) {
      s += `<path class="beam" d="M62 58L50 108L74 108Z" fill="#ff9ad0" opacity=".35"/><path class="beam b2" d="M70 58L60 108L86 108Z" fill="#8fe3ff" opacity=".35"/>`;
      s += `<rect class="party" x="58" y="46" width="16" height="12" rx="1.5" stroke="${ln}" stroke-width="1.5"/>`;
      s += `<circle cx="108" cy="14" r="6" fill="#ffb347" opacity=".35"/><circle cx="108" cy="14" r="2.6" fill="#ffd36b"/>`;
    } else {
      s += R(58, 46, 16, 12, wd, ` rx="1.5" stroke="${ln}" stroke-width="1.2"`) + `<circle cx="70" cy="52" r="1.2" fill="${ln}"/>`;
      s += P("M101 11.5H115Q116 17 111 18Q107 18 106.5 14Q105.5 18 102 17.5Q99.5 16 101 11.5Z", "#151515") + `<path d="M101 12L97 10" stroke="#151515" stroke-width="1.4"/><path d="M110 13L113 13" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>`;
    }
    s += `<rect x="16" y="86" width="102" height="9" rx="2" fill="${pl}"/>`;
    [28, 54, 80, 106].forEach(x => s += `<g class="wh"><circle cx="${x}" cy="99" r="10" fill="${pl}" stroke="${ln}" stroke-width="2"/><path d="M${x - 9} 99H${x + 9}M${x} 90V108M${x - 6.4} 92.6L${x + 6.4} 105.4M${x + 6.4} 92.6L${x - 6.4} 105.4" stroke="${ln}" stroke-width="1.4"/><circle cx="${x}" cy="99" r="2.4" fill="${ln}"/></g>`);
    return s + `</svg>`;
  };
  const PEGASUS = `<svg viewBox="0 0 110 64" aria-hidden="true"><g fill="#fff" stroke="#b9c9dc" stroke-width="1.2" stroke-linejoin="round">` +
    `<path d="M24 34Q16 30 8 36Q14 36 18 40Z"/><path d="M38 44L32 58M46 44L44 58M66 44L72 56M74 42L82 52" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="54" cy="38" rx="30" ry="11"/><path d="M76 34L86 14L100 18L94 24L86 40Z"/><path d="M86 14L84 8L90 13Z"/>` +
    `<g class="wing"><path d="M50 30Q40 6 58 2Q56 10 64 8Q60 16 68 16Q62 22 62 30Z"/></g></g><circle cx="94" cy="18" r="1.2" fill="#3a4a66"/></svg>`;
  const GULLS = `<svg viewBox="0 0 120 40" aria-hidden="true"><g fill="none" stroke="#4b5d78" stroke-width="1.8" stroke-linecap="round">` +
    `<path class="gull" d="M0 10Q6 2 12 10Q18 2 24 10"/><path class="gull" d="M40 22Q45 15 50 22Q55 15 60 22"/><path class="gull" d="M78 6Q82 0 86 6Q90 0 94 6"/></g></svg>`;
  const stars = n => Array.from({ length: n }, () => `${f(r() * 100, 2)}vw ${f(r() * 62, 2)}vh 0 ${f(r() * .9, 1)}px rgba(255,248,230,${f(.5 + r() * .5, 2)})`).join(",");
  const cloud = () => `<i class="cloud" style="--y:${f(4 + r() * 28)}vh;--w:${f(240 + r() * 300, 0)}px;--t:${f(140 + r() * 110, 0)}s;--dl:${f(-r() * 250, 0)}s;--o:${f(.6 + r() * .35, 2)}"></i>`;

  const build = () => {
    if (!sky) return;
    const n = root.dataset.theme === "dark";
    sky.dataset.mode = n ? "night" : "day";
    sky.innerHTML = n
      ? `<i class="sk-a" style="background:linear-gradient(180deg,#1b2452 0%,#3a2b5c 55%,#6b3d55 100%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#060a1f 0%,#111a3e 55%,#1c1b3d 100%)"></i>` +
        `<div class="stars-box"><i class="stars" style="box-shadow:${stars(70)}"></i><i class="stars s2" style="box-shadow:${stars(50)}"></i><i class="stars s3" style="box-shadow:${stars(36)}"></i></div>` +
        `<i class="moon"></i>` + cloud() + cloud() +
        `<i class="shoot" style="--sy:10vh"></i><i class="shoot" style="--sy:24vh;--dl:-6s"></i>` +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${NIGHT()}</svg>` +
        `<div class="horse">${HORSE(true)}</div>`
      : `<i class="sk-a" style="background:linear-gradient(180deg,#8ec8ec 0%,#c2e3f5 48%,#f4f2e8 100%)"></i><i class="sk-b" style="background:linear-gradient(180deg,#7290cf 0%,#d9a3b0 42%,#f6b981 72%,#fbdca4 100%)"></i>` +
        `<i class="sun"><i class="rays"></i></i>` + cloud() + cloud() + cloud() + cloud() +
        `<div class="gulls">${GULLS}</div><div class="pega">${PEGASUS}</div>` +
        `<svg class="land" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DAY()}</svg><i class="land-tint"></i>` +
        `<div class="horse">${HORSE(false)}</div>`;
  };

  // ---------- little characters next to the section headings ----------
  const ICONS = {
    leadership: `<path class="k" d="M10 26C10 15 17 10 26 10C35 10 40 16 40 25L40 37Q40 41 36 41L30 41Q28 34 24 33Q20 34 19 41L14 41Q10 41 10 36Z" style="fill:var(--gold)"/><path class="k" d="M27 23Q33 20 39.5 22.5L39.5 25Q33 26 27 23Z M33 27H37.5V36H35Z"/><path class="sk" d="M12 30Q17 30 18.5 36" style="stroke-opacity:.45"/>` +
      `<g class="plume"><path class="c" d="M11 17C11 6 22 1 31 3C38 5 42 11 41 18C37 12 31 10 25 11C19 12 14 14 11 17Z"/><path d="M16 12L14 8M21 9L20 4M27 8L27 3M33 9L35 5" stroke="var(--card2)" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`,
    projects: `<path class="k" d="M13 9L18 15L30 15L35 9L34 22C37 30 35 40 24 41C13 40 11 30 14 22Z"/><circle class="g" cx="19.3" cy="21" r="4.8"/><circle class="g" cx="28.7" cy="21" r="4.8"/>` +
      `<g class="blinker"><circle class="k" cx="20.3" cy="22.4" r="2.1"/><circle class="k" cx="29.7" cy="22.4" r="2.1"/></g><path class="g" d="M22.4 25L25.6 25L24 28Z"/>` +
      `<ellipse class="glow-scr" cx="24" cy="30" rx="10" ry="3" fill="#9fd3ff" opacity=".5"/><rect class="lid" x="11" y="30" width="26" height="14" rx="1.6"/><path class="g" d="M20.5 39.5Q23.5 33.5 28.5 35Q25.5 40.5 20.5 39.5Z"/><path class="sk" d="M20.5 39.5L18.5 41.5"/><rect class="k" x="8" y="44" width="32" height="2.2" rx="1"/>`,
    photos: `<rect class="k" x="13" y="4" width="22" height="40" rx="4.5"/><rect class="scr" x="15.5" y="9" width="17" height="30" rx="1.5"/><circle class="g" cx="28.5" cy="14" r="2.2"/>` +
      `<path class="w" d="M17.5 22L24 18L30.5 22Z"/><rect class="w" x="18.4" y="22.6" width="1.7" height="8"/><rect class="w" x="21.5" y="22.6" width="1.7" height="8"/><rect class="w" x="24.8" y="22.6" width="1.7" height="8"/><rect class="w" x="27.9" y="22.6" width="1.7" height="8"/><rect class="w" x="17" y="30.6" width="14" height="1.8"/>` +
      `<rect class="g" x="15.5" y="33" width="17" height="6" style="opacity:.75"/><circle class="w" cx="24" cy="6.6" r=".9"/><path class="g flash" d="M38 1L39.2 5.8L44 7L39.2 8.2L38 13L36.8 8.2L32 7L36.8 5.8Z"/>`,
    music: `<rect class="k" x="13" y="42" width="22" height="4" rx="1"/><path class="ws" d="M10 42C10 34 16 31 24 31C32 31 38 34 38 42Z"/>` +
      `<g class="nod"><path class="ws" d="M20.5 25V32H27.5V25"/><ellipse class="ws" cx="24" cy="17.5" rx="8" ry="9.5"/><path class="sk" d="M16.5 14q1.5-3 3.5-1q1.5-3 4-1q2-3 4-.5q2-2 3.5 1.5M19.5 18.5q1.5 1 3 0M25.5 18.5q1.5 1 3 0M21.5 23q2.5 1.8 5 0"/>` +
      `<path class="sc" d="M14.5 17C14.5 5 33.5 5 33.5 17"/><rect class="c" x="12" y="14.5" width="5" height="8.5" rx="2"/><rect class="c" x="31" y="14.5" width="5" height="8.5" rx="2"/></g>` +
      `<g class="note"><circle class="k" cx="40" cy="13" r="1.9"/><rect class="k" x="41.1" y="5" width="1.1" height="8"/><path class="k" d="M41.1 5L45 6.3L45 7.8L42.2 6.8Z"/></g><g class="note n2"><circle class="g" cx="5" cy="17" r="1.7"/><rect class="g" x="6" y="10" width="1" height="7"/></g>`,
    movies: `<g class="masks"><g transform="rotate(14 31 24)"><path class="k" d="M23 10Q31 7 39 10Q41 22 36 32Q31 37 26 32Q21 22 23 10Z"/><path class="hole" d="M26 18q2.5-2.4 4.5-.4q-2.2 1.6-4.5.4ZM32 17.6q2.2-2 4.5.4q-2.3 1.2-4.5-.4ZM27.5 29Q31 25 34.5 29Q31 27.5 27.5 29Z"/></g>` +
      `<g transform="rotate(-10 18 26)"><path class="g" d="M7 12Q16.5 9 26 12Q28 25 22 35Q16.5 40 11 35Q5 25 7 12Z"/><path class="k" d="M11 27Q16.5 34 22 27Q16.5 30.5 11 27Z"/>` +
      `<path class="sk" d="M7.5 18.6H25.5"/><rect x="9" y="16.4" width="6.6" height="5" rx="1.2" fill="#e5484d" stroke="var(--deep)" stroke-width="1.1"/><rect x="17.6" y="16.4" width="6.6" height="5" rx="1.2" fill="#3f8fe0" stroke="var(--deep)" stroke-width="1.1"/></g></g>`
  };
  Object.entries(ICONS).forEach(([id, svg]) => {
    const h = document.querySelector(`#${id} > h2`);
    if (h && !h.querySelector(".h-ic")) h.insertAdjacentHTML("afterbegin", `<span class="h-ic" aria-hidden="true"><svg viewBox="0 0 48 48">${svg}</svg></span>`);
  });

  // ---------- laurel wreath around the round profile photo ----------
  const gal = document.getElementById("gallery");
  if (gal && gal.style.display !== "none") {
    const C = 100, RR = 95, rad = a => a * Math.PI / 180;
    let w = "";
    const branch = (a0, a1, dir) => {
      const p = a => [C + RR * Math.cos(rad(a)), C + RR * Math.sin(rad(a))], [x0, y0] = p(a0), [x1, y1] = p(a1);
      w += `<path d="M${f(x0)} ${f(y0)}A${RR} ${RR} 0 0 ${dir > 0 ? 1 : 0} ${f(x1)} ${f(y1)}" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`;
      const steps = Math.round(Math.abs(a1 - a0) / 9);
      for (let i = 0; i <= steps; i++) {
        const a = a0 + (a1 - a0) * i / steps, [x, y] = p(a), t = a + 90 * dir, k = 1 - .45 * i / steps;
        [-38, 38].forEach((o, j) => {
          const ang = t + o, cx = x + 5.5 * k * Math.cos(rad(ang)), cy = y + 5.5 * k * Math.sin(rad(ang));
          w += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(7.5 * k)}" ry="${f(2.9 * k)}" transform="rotate(${f(ang)} ${f(cx)} ${f(cy)})" class="wr${(i + j) % 2}"/>`;
        });
      }
      const [tx, ty] = p(a1), ta = a1 + 90 * dir; // leaf at the tip
      w += `<ellipse cx="${f(tx + 5 * Math.cos(rad(ta)))}" cy="${f(ty + 5 * Math.sin(rad(ta)))}" rx="6" ry="2.4" transform="rotate(${f(ta)} ${f(tx + 5 * Math.cos(rad(ta)))} ${f(ty + 5 * Math.sin(rad(ta)))})" class="wr0"/>`;
    };
    branch(97, 212, 1); branch(83, -32, -1);
    w += `<path d="M100 194q-9 -5 -12 1q5 4 12 -1zM100 194q9 -5 12 1q-5 4 -12 -1z" fill="var(--clay)"/><path d="M99 195l-5 8M101 195l5 8" stroke="var(--clay)" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="194.5" r="2.3" fill="var(--clay)"/>`;
    gal.insertAdjacentHTML("beforeend", `<svg class="wreath" viewBox="0 0 200 200" aria-hidden="true"><style>.wr0{fill:var(--gold)}.wr1{fill:color-mix(in srgb,var(--gold) 72%,#5b4a12)}</style>${w}</svg>`);
  }

  // ---------- temple roof over the Photos slideshow ----------
  const fr = document.getElementById("ph-frame");
  if (fr) fr.insertAdjacentHTML("afterbegin", `<svg class="pediment" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">` +
    `<path d="M0 40L200 3L400 40Z" fill="var(--card)" stroke="var(--line2)" stroke-width="1.2" vector-effect="non-scaling-stroke"/><path d="M34 36L200 8L366 36Z" fill="none" stroke="var(--gold)" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>`);

  // ---------- pottery frieze above the footer: a small parade of Achilles' friends ----------
  const hop = (x, kind) => {
    let s = `<g class="fz-bob" style="animation-delay:${f(-x / 300, 2)}s">`;
    s += `<line class="fz-line fz-l1" x1="${x}" y1="44" x2="${x - 5}" y2="63" stroke-width="3.2" style="transform-origin:${x}px 44px"/><line class="fz-line fz-l2" x1="${x}" y1="44" x2="${x + 5}" y2="63" stroke-width="3.2" style="transform-origin:${x}px 44px"/>`;
    const shieldBack = kind === "cup" || kind === "rope";
    if (shieldBack) s += `<circle class="fz-fig" cx="${x - 8}" cy="33" r="9"/><circle class="fz-grl" cx="${x - 8}" cy="33" r="6" stroke-width="1"/>`;
    s += `<path class="fz-fig" d="M${x - 6} 27L${x + 6} 27L${x + 9} 46L${x - 9} 46Z"/><path class="fz-grl" d="M${x - 7} 37H${x + 7}M${x - 5} 46L${x - 6} 42M${x} 46V42M${x + 5} 46L${x + 6} 42" stroke-width="1"/>`;
    s += `<circle class="fz-fig" cx="${x + 1}" cy="19" r="5.5"/><path class="fz-line" d="M${x - 7} 15Q${x} 1 ${x + 10} 12" stroke-width="3.4"/><circle class="fz-gr" cx="${x + 3.6}" cy="18.2" r="1"/>`;
    if (kind === "spear") s += `<line class="fz-line" x1="${x - 3}" y1="58" x2="${x + 13}" y2="2" stroke-width="2"/><path class="fz-fig" d="M${x + 12} 6L${x + 15} -4L${x + 16} 7Z"/>`;
    if (kind === "selfie") s += `<line class="fz-line" x1="${x - 2}" y1="52" x2="${x + 20}" y2="4" stroke-width="2"/><g transform="rotate(-22 ${x + 21} 3)"><rect class="fz-fig" x="${x + 17}" y="-4" width="9" height="14" rx="1.6"/><rect class="fz-gr" x="${x + 18.5}" y="-2" width="6" height="9.5"/></g><path class="fz-fig flash" d="M${x + 27} -6l1 3.4 3.4 1-3.4 1-1 3.4-1-3.4-3.4-1 3.4-1z"/>`;
    if (kind === "cup") s += `<path class="fz-line" d="M${x + 3} 29L${x + 12} 23" stroke-width="2.6"/><path class="fz-fig" d="M${x + 10} 11H${x + 18}L${x + 17} 22H${x + 11}Z"/><path class="fz-grl" d="M${x + 10.5} 15H${x + 17.5}" stroke-width="1"/>` +
      `<path class="fz-line fz-steam" d="M${x + 12} 8q-2-3 0-5q2-2 0-5" stroke-width="1.3"/><path class="fz-line fz-steam n2" d="M${x + 16} 8q-2-3 0-5q2-2 0-5" stroke-width="1.3"/>`;
    if (kind === "lyre") s += `<path class="fz-line" d="M${x + 3} 30L${x + 9} 32" stroke-width="2.4"/><path class="fz-line" d="M${x + 7} 20Q${x + 5} 34 ${x + 12} 37Q${x + 19} 34 ${x + 17} 20" stroke-width="2.4"/><path class="fz-line" d="M${x + 6} 21H${x + 18}M${x + 10} 22V35M${x + 12} 22V36M${x + 14} 22V35" stroke-width=".8"/>` +
      `<g class="fz-steam"><circle class="fz-fig" cx="${x + 24}" cy="12" r="1.8"/><rect class="fz-fig" x="${x + 25}" y="4" width="1" height="8"/></g><g class="fz-steam n2"><circle class="fz-fig" cx="${x + 30}" cy="18" r="1.6"/><rect class="fz-fig" x="${x + 31}" y="11" width="1" height="7"/></g>`;
    if (kind === "rope") s += `<path class="fz-line" d="M${x - 3} 30L${x - 14} 33" stroke-width="2.6"/>`;
    if (!shieldBack && kind !== "lyre") s += `<circle class="fz-fig" cx="${x + 8}" cy="33" r="9"/><circle class="fz-grl" cx="${x + 8}" cy="33" r="6" stroke-width="1"/><circle class="fz-gr" cx="${x + 8}" cy="33" r="1.6"/>`;
    return s + `</g>`;
  };
  const fzHorse = x => `<path class="fz-line" d="M${x - 26} 34Q${x - 34} 38 ${x - 33} 48" stroke-width="3"/>` +
    [-20, -12, 4, 12].map(d => `<rect class="fz-fig" x="${x + d}" y="40" width="5" height="17"/>`).join("") +
    `<rect class="fz-fig" x="${x - 27}" y="28" width="44" height="16" rx="7"/><path class="fz-grl" d="M${x - 22} 34H${x + 12}M${x - 23} 39H${x + 13}" stroke-width=".9"/><rect class="fz-grl" x="${x - 8}" y="35" width="8" height="6" stroke-width=".9"/>` +
    `<path class="fz-fig" d="M${x + 7} 32L${x + 13} 13L${x + 21} 16L${x + 17} 36Z"/><path class="fz-fig" d="M${x + 12} 9L${x + 27} 14Q${x + 30} 17 ${x + 27} 20L${x + 15} 20Z"/><path class="fz-fig" d="M${x + 14} 10L${x + 15} 5L${x + 18} 10Z"/><circle class="fz-gr" cx="${x + 20}" cy="13.5" r="1"/>` +
    `<rect class="fz-fig" x="${x - 32}" y="55" width="54" height="4" rx="1"/>` + [-26, -10, 6, 18].map(d => `<g class="fz-wh"><circle class="fz-fig" cx="${x + d}" cy="62" r="4.6"/><path class="fz-grl" d="M${x + d - 3.4} 62H${x + d + 3.4}M${x + d} 58.6V65.4" stroke-width=".8"/></g>`).join("");
  const fzDog = x => `<g class="fz-bob"><path class="fz-line fz-l1" d="M${x - 8} 54L${x - 10} 63M${x + 7} 54L${x + 9} 63" stroke-width="2.4" style="transform-origin:${x}px 54px"/><path class="fz-line fz-l2" d="M${x - 5} 54L${x - 3} 63M${x + 4} 54L${x + 2} 63" stroke-width="2.4" style="transform-origin:${x}px 54px"/>` +
    `<ellipse class="fz-fig" cx="${x}" cy="51" rx="12" ry="5"/><circle class="fz-fig" cx="${x + 13}" cy="44" r="4.6"/><path class="fz-fig" d="M${x + 15} 42L${x + 22} 45L${x + 16} 48Z"/><path class="fz-fig" d="M${x + 10} 41L${x + 11} 35L${x + 14} 40Z"/><path class="fz-line" d="M${x - 11} 49Q${x - 17} 44 ${x - 15} 38" stroke-width="2.2"/><circle class="fz-gr" cx="${x + 14.5}" cy="43" r=".8"/></g>`;
  const fzOlive = x => `<path class="fz-line" d="M${x} 64q-3-12 2-20q3-6-1-12" stroke-width="3"/><g class="fz-fig"><ellipse cx="${x - 9}" cy="30" rx="12" ry="7"/><ellipse cx="${x + 9}" cy="26" rx="11" ry="6.5"/><ellipse cx="${x}" cy="19" rx="10" ry="6"/></g>`;
  const tile = `<svg viewBox="0 0 960 70" aria-hidden="true">${hop(50, "spear")}${hop(140, "cup")}${fzHorse(250)}<path class="fz-line" d="M326 33Q300 34 272 17" stroke-width="1.4"/>${hop(340, "rope")}${hop(450, "selfie")}${fzDog(545)}${hop(640, "lyre")}${hop(745, "spear")}${fzOlive(845)}${hop(920, "spear")}</svg>`;
  const foot = document.querySelector("footer");
  if (foot && !document.querySelector(".frieze")) foot.insertAdjacentHTML("beforebegin", `<div class="frieze" aria-hidden="true"><div class="fz-track">${tile}${tile}${tile}</div></div>`);
  const fz = document.querySelector(".frieze"); // the parade only marches while it is on screen (keeps the page light)
  if (fz && "IntersectionObserver" in window) new IntersectionObserver(es => fz.classList.toggle("off", !es[0].isIntersecting)).observe(fz);

  // ---------- arrow-to-the-heel scroll meter in the top bar ----------
  const head = document.querySelector("header");
  if (head && !head.querySelector(".heel-bar")) head.insertAdjacentHTML("beforeend",
    `<div class="heel-bar" aria-hidden="true"><svg class="hb-arrow" viewBox="0 0 44 10"><path d="M5 5H37" stroke="var(--deep)" stroke-width="1.6"/><path d="M36 1.5L44 5L36 8.5Z" fill="var(--deep)"/><path d="M0 1L7 5L0 9M4 1L11 5L4 9" stroke="var(--clay)" stroke-width="1.8" fill="none"/></svg>` +
    `<svg class="hb-heel" viewBox="0 0 28 18"><path d="M2.5 10Q1.5 3 7 2L10.5 2Q11.5 8 16 10L25 11Q28.5 12 27 15.5L5 16Q2.5 15.5 2.5 10Z" fill="#f0d2b2" stroke="var(--deep)" stroke-width="1"/><path d="M8 3L9 15.5M12.5 9L14 15.5M3 17H27" stroke="var(--clay)" stroke-width="1.5" fill="none"/>` +
    `<g class="aid"><rect x="1" y="8.5" width="7.5" height="4.6" rx="2" fill="#f5c48f" stroke="#b97a3e" stroke-width=".6" transform="rotate(-24 4.7 10.8)"/><circle cx="3.6" cy="11.2" r=".45" fill="#b97a3e"/><circle cx="5.6" cy="10.3" r=".45" fill="#b97a3e"/></g>` +
    `<path class="ouch" d="M-2 4L-5 1M0 2.5L0 -1.5M-3 7.5L-6.5 7.5" stroke="var(--clay)" stroke-width="1.2" stroke-linecap="round"/></svg></div>`);
  const bar = document.querySelector(".heel-bar");

  // ---------- scroll: time of day / depth of night, horse, ship, arrow ----------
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
  // the theme switch is a coin: it flips when pressed
  const coin = document.getElementById("theme");
  if (coin) coin.addEventListener("click", () => { coin.classList.remove("flip"); void coin.offsetWidth; coin.classList.add("flip"); });
  build(); update();
})();
