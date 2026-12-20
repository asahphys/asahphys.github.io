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
// ---- Certifications (last section): preview + title + issuer · date, newest first; click opens the PDF ----
set("#cert-sub", S.certSubtitle || "");
const CERTS = (S.certifications || []).slice().sort((a, b) => tm(b.date) - tm(a.date));
$("#cert-list").innerHTML = CERTS.map(c => `<a class="cert" href="${esc(c.file || c.link || "#")}" target="_blank" rel="noopener"><div class="cthumb">${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy" draggable="false">` : ""}</div><div class="meta"><b>${esc(c.title)}</b><small>${esc(c.issuer || "")}${fmtDate(c.date) ? (c.issuer ? " · " : "") + fmtDate(c.date) : ""}</small></div></a>`).join("");
if (!CERTS.length) $("#certifications").style.display = "none";
// Google Drive icon in the footer: shown only when content.js has a "drive" link
(() => { const d = document.getElementById("drive-link"); if (!d) return; if (S.drive) d.href = S.drive; else d.remove(); })();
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
dots.innerHTML = G.length > 1 ? G.map((_, i) => `<i data-i="${i}"></i>`).join("") : ""; // one photo -> no dot bar
if (G.length < 2) document.querySelectorAll("#gallery .arr").forEach(a => a.remove()); // one photo -> no arrows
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
// ---- Light / dark mode: button next to the logo, remembers the choice, first visit = light ----
(() => {
  const root = document.documentElement, btn = $("#theme"), meta = document.querySelector('meta[name="theme-color"]');
  const apply = t => {
    root.dataset.theme = t;
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", String(t === "dark"));
    if (meta) meta.setAttribute("content", t === "dark" ? "#1b1a18" : "#faf9f5");
  };
  let saved = null; try { saved = localStorage.getItem("theme"); } catch (e) {}
  apply(root.dataset.theme === "dark" || root.dataset.theme === "light" ? root.dataset.theme : (saved === "dark" ? "dark" : "light"));
  btn.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", t); } catch (e) {} apply(t); };
})();
// ---- Top bar gets a thin rule once the page scrolls ----
(() => {
  const head = document.querySelector("header"); if (!head) return;
  const upd = () => head.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", upd, { passive: true }); upd();
})();
