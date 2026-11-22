import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./lib/site-director/effects.css";
import { initSite, gsap, reducedMotion, isTouch, lockScroll } from "./lib/site-director/index.js";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { renderPoster } from "./posters.js";

gsap.registerPlugin(Draggable, InertiaPlugin);

/* ---------- content (fictional studio, fictional clients) ---------- */
const PROJECTS = [
  { title: "Nightboat", client: "Noordzee Lijn", disc: "Identity", year: "2026", style: 10, text: "A ferry line that only sails after dark. We built the identity from the one thing every passenger sees: the horizon line at 23:00." },
  { title: "Grid Opera", client: "Operahuis Maasoever", disc: "Campaign", year: "2026", style: 5, text: "A season of six operas, one square grid. Each production fills the grid in its own pattern, so the posters work as a set and alone." },
  { title: "Kiln", client: "Kiln & Co", disc: "Identity, packaging", year: "2025", style: 7, text: "A ceramics studio that fires in small batches. The K is cut from the same template as their kiln shelves." },
  { title: "Low Tide", client: "Low Tide Festival", disc: "Motion, print", year: "2025", style: 8, text: "Three days of slow electronic music on a beach. Everything in the identity moves at the speed of the water." },
  { title: "Ploeg", client: "KALK Type", disc: "Type design", year: "2025", style: 1, text: "Our first retail family: one skeleton, six widths, nine weights. Drawn for tight headlines and long signage." },
  { title: "Hollow Archive", client: "Het Holle Archief", disc: "Wayfinding", year: "2024", style: 3, text: "Wayfinding for an archive built inside an old grain silo. Bars of colour tell you which floor you're on before you read a word." },
  { title: "Signal", client: "Signaal Bakkerij", disc: "Identity", year: "2024", style: 6, text: "A bakery that opens at 05:00. The arrow points to the door, the queue and, on Saturdays, the street." },
  { title: "Concrete Choir", client: "Concrete Choir", disc: "Print", year: "2024", style: 4, text: "Twelve record sleeves, one ring for each track. Printed in two colours on our risograph, 300 copies each." },
  { title: "Tram 23", client: "Tramlijn Film", disc: "Motion", year: "2023", style: 0, text: "Opening titles for a documentary about a single tram line. Every stop got its own number, set very, very large." },
  { title: "Fieldnotes", client: "Polder Lab", disc: "Editorial", year: "2023", style: 2, text: "An annual report for a soil research lab, where every chart is made of the same dot." },
  { title: "Night Shift", client: "Nachtwerk Radio", disc: "Motion, sound", year: "2023", style: 9, text: "Idents for a radio station that only broadcasts between midnight and six. Stripes are the station's waveform." },
  { title: "Salt", client: "KALK Type", disc: "Type design", year: "2022", style: 11, text: "A text face with sharp, salty serifs-that-aren't. Our studio typeface since day one." },
].map((p, i) => ({ ...p, no: String(i + 1).padStart(2, "0") }));

/* ---------- live status bar ---------- */
const clock = document.getElementById("clock");
const tick = () => (clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(new Date()));
tick(); setInterval(tick, 1000);

/* ---------- index rows (built before initSite so the hover preview recipe finds them) ---------- */
const rowsEl = document.getElementById("rows");
rowsEl.innerHTML = PROJECTS.map((p, i) => `
  <a class="row" href="#p-${p.no}" data-i="${i}" data-preview="" role="row">
    <span class="cell--mono" role="cell">${p.no}</span>
    <span class="row__title" role="cell">${p.title}</span>
    <span class="hide-s" role="cell">${p.client}</span>
    <span class="hide-s cell--mono" role="cell">${p.disc}</span>
    <span class="cell--mono" role="cell">${p.year}</span>
  </a>`).join("");

/* ---------- hero wordmark: letters stretch near the pointer, in stepped increments ---------- */
const mark = document.querySelector(".mark");
const inner = document.querySelector(".mark__inner");
const letters = [...inner.children];
const widths = letters.map(() => 100);
let pointerX = null;

const availW = () => mark.clientWidth - parseFloat(getComputedStyle(mark).paddingLeft) * 2;
// Calibrate once (and on resize): pick the font size at which KALK at normal width fills the row,
// so the per-frame scaleX only compensates for the stretch, staying close to 1.
function calibrateMark() {
  inner.style.transform = "none";
  letters.forEach((l) => l.style.setProperty("--w", "100%"));
  inner.style.fontSize = "100px";
  inner.style.fontSize = (100 * availW()) / inner.scrollWidth + "px";
  letters.forEach((l, i) => l.style.setProperty("--w", widths[i] + "%"));
  fitMark();
}
function fitMark() {
  inner.style.transform = "none";
  inner.style.transform = `scaleX(${availW() / inner.scrollWidth})`;
}
function setWidths(target) {
  let changed = false;
  target.forEach((w, i) => {
    const q = Math.round(w / 9) * 9; // quantised: the type snaps, it doesn't glide
    const v = Math.max(62, Math.min(125, q));
    if (v !== widths[i]) { widths[i] = v; letters[i].style.setProperty("--w", v + "%"); changed = true; }
  });
  if (changed) fitMark();
}
addEventListener("pointermove", (e) => {
  const r = mark.getBoundingClientRect();
  pointerX = e.clientY > r.top - 40 && e.clientY < r.bottom + 40 ? e.clientX : null;
}, { passive: true });

let idle = 0;
function markLoop() {
  if (pointerX !== null) {
    setWidths(letters.map((l) => {
      const r = l.getBoundingClientRect();
      const d = Math.abs(pointerX - (r.left + r.width / 2)) / innerWidth;
      return 80 + 45 * Math.max(0, 1 - d * 3); // near letter goes wide, far ones condense a little
    }));
  } else {
    // idle: one letter at a time goes wide, in a stepped beat
    idle += 1;
    const beat = Math.floor(idle / 40) % (letters.length + 2);
    setWidths(letters.map((_, i) => (i === beat ? 125 : 82)));
  }
}

/* ---------- crosshair cursor with coordinates (raw: no easing at all) ---------- */
const coords = document.getElementById("coords");
if (!isTouch() && !reducedMotion()) {
  document.documentElement.classList.add("has-cross");
  const h = document.querySelector(".cross__h"), v = document.querySelector(".cross__v");
  addEventListener("pointermove", (e) => {
    h.style.transform = `translateY(${e.clientY}px)`;
    v.style.transform = `translateX(${e.clientX}px)`;
    coords.textContent = `X ${String(Math.round(e.clientX)).padStart(4, "0")} / Y ${String(Math.round(e.clientY + scrollY)).padStart(4, "0")}`;
  }, { passive: true });
}

/* ---------- project panel: an instant cut, like turning a page ---------- */
const panel = document.getElementById("panel");
let current = 0, lastFocus = null;
const $ = (id) => document.getElementById(id);
function fillPanel(i) {
  const p = PROJECTS[i]; current = i;
  $("panel-img").src = p.img; $("panel-img").alt = `${p.title} poster`;
  $("panel-no").textContent = `No.${p.no} / 12`;
  $("panel-title").textContent = p.title;
  $("panel-client").textContent = p.client;
  $("panel-disc").textContent = p.disc;
  $("panel-year").textContent = p.year;
  $("panel-text").textContent = p.text;
}
function openPanel(i) {
  lastFocus = document.activeElement;
  fillPanel(i);
  panel.hidden = false;
  document.documentElement.classList.add("panel-open");
  lockScroll(true);
  $("panel-close").focus();
}
function closePanel() {
  panel.hidden = true;
  document.documentElement.classList.remove("panel-open");
  lockScroll(false);
  lastFocus?.focus?.();
}
$("panel-close").addEventListener("click", closePanel);
$("panel-prev").addEventListener("click", () => fillPanel((current + 11) % 12));
$("panel-next").addEventListener("click", () => fillPanel((current + 1) % 12));
addEventListener("keydown", (e) => {
  if (panel.hidden) return;
  if (e.key === "Escape") closePanel();
  if (e.key === "ArrowRight") fillPanel((current + 1) % 12);
  if (e.key === "ArrowLeft") fillPanel((current + 11) % 12);
  if (e.key === "Tab") { // keep focus inside the dialog
    const f = [...panel.querySelectorAll("button")];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  }
});
rowsEl.addEventListener("click", (e) => {
  const row = e.target.closest(".row"); if (!row) return;
  e.preventDefault(); openPanel(+row.dataset.i);
});

/* ---------- The Wall: drag, throw, stack ---------- */
const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
let moves = 0, z = 10;
const scatter = (i, bw, bh, pw, ph) => {
  // 4 × 3 loose grid, jittered, so every poster starts visible but nothing looks arranged
  const cols = 4, rows = 3, cx = i % cols, cy = Math.floor(i / cols);
  const r = (n) => (Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
  const jx = Math.abs(r(1)), jy = Math.abs(r(2));
  return {
    x: (bw - pw) * ((cx + 0.15 + jx * 0.7) / cols) + (bw / cols - pw) * 0.1,
    y: 30 + (bh - ph - 60) * ((cy + jy * 0.3) / (rows - 0.7)),
    rotation: (r(3) * 2 - 1) * 9,
  };
};

function buildWall() {
  board.innerHTML = PROJECTS.map((p, i) => `<button class="poster" type="button" data-i="${i}" aria-label="Open ${p.title}, ${p.disc}, ${p.year}"><img src="${p.img}" alt="" draggable="false" /></button>`).join("");
  const posters = [...board.children];
  const coarse = matchMedia("(max-width: 860px)").matches || isTouch();
  if (coarse) { posters.forEach((el, i) => el.addEventListener("click", () => openPanel(i))); return; }

  const bw = board.clientWidth, bh = board.clientHeight;
  posters.forEach((el, i) => {
    const pw = el.offsetWidth, ph = el.offsetHeight;
    const s = scatter(i, bw, bh, pw, ph);
    gsap.set(el, { x: s.x, y: s.y, rotation: s.rotation, zIndex: i + 1 });
    const tilt = gsap.quickTo(el, "rotation", { duration: 0.4, ease: "power3.out" });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPanel(i); } });
    Draggable.create(el, {
      type: "x,y",
      bounds: board,
      inertia: !reducedMotion(),
      edgeResistance: 0.85,
      zIndexBoost: false,
      onPress() { gsap.set(el, { zIndex: ++z }); },
      onDragStart() { el.classList.add("is-dragging"); moves++; movesEl.textContent = String(moves).padStart(3, "0"); },
      onDrag() { tilt(gsap.utils.clamp(-22, 22, this.deltaX * 1.4)); },
      onThrowUpdate() { tilt(gsap.utils.clamp(-22, 22, (this.deltaX || 0) * 1.4)); },
      onDragEnd() { el.classList.remove("is-dragging"); tilt((Math.random() * 2 - 1) * 8); },
      onClick() { openPanel(i); },
    });
  });

  if (!reducedMotion()) {
    // entrance: posters get slapped onto the board one by one (stepped, no easing)
    gsap.from(posters, {
      scale: 1.6, autoAlpha: 0, duration: 0.24, ease: "steps(3)", stagger: 0.07,
      scrollTrigger: { trigger: board, start: "top 70%", once: true },
    });
  }
}

/* ---------- copy email ---------- */
const email = document.getElementById("email");
email.addEventListener("click", async () => {
  const state = email.querySelector(".email__state");
  try { await navigator.clipboard.writeText(email.dataset.email); state.textContent = "Copied ✓"; }
  catch { state.textContent = email.dataset.email; }
  email.classList.add("is-copied");
  setTimeout(() => { email.classList.remove("is-copied"); state.textContent = "Click to copy"; }, 1800);
});

/* ---------- boot: posters need the fonts, the rest needs the posters ---------- */
Promise.all([
  document.fonts.load('900 80px "Archivo Variable"'),
  document.fonts.load('500 20px "IBM Plex Mono"'),
]).catch(() => {}).then(() => {
  PROJECTS.forEach((p) => (p.img = renderPoster(p, 0.6)));
  [...rowsEl.children].forEach((row, i) => (row.dataset.preview = PROJECTS[i].img));
  calibrateMark();
  buildWall();
  addEventListener("resize", calibrateMark);

  initSite({
    motion: "raw",
    smooth: false, // brutalist: native scroll, no smoothing
    onReady() {
      if (reducedMotion()) return;
      gsap.ticker.add(markLoop);
      // the wordmark arrives in four hard frames
      gsap.from(letters, { yPercent: 100, duration: 0.32, ease: "steps(4)", stagger: 0.09 });
      gsap.from(".hero__row .cell", { autoAlpha: 0, duration: 0.2, ease: "steps(2)", stagger: 0.08, delay: 0.45 });
      gsap.utils.toArray(".sec-title").forEach((t) =>
        gsap.from(t, { clipPath: "inset(0 100% 0 0)", duration: 0.4, ease: "steps(5)", scrollTrigger: { trigger: t, start: "top 85%", once: true } }));
      gsap.utils.toArray(".row:not(.row--head), .svc li").forEach((r) =>
        gsap.from(r, { autoAlpha: 0, x: -24, duration: 0.24, ease: "steps(3)", scrollTrigger: { trigger: r, start: "top 92%", once: true } }));
    },
  });
});
