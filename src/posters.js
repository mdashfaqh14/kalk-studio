/* Asset strategy C: every project poster is designed in code on a 2D canvas, using the site's own
   fonts (Archivo at any width, IBM Plex Mono), then exported once as a PNG data URL. Seeded, so the
   posters never change between visits. Palette is strictly paper / ink / safety yellow. */

export const P = "#EEEDE8", I = "#0B0B0B", Y = "#FFE500";
const W = 600, H = 840;
const STRETCH = { 62: "extra-condensed", 75: "condensed", 87: "semi-condensed", 100: "normal", 112: "semi-expanded", 125: "expanded" };

const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function type(ctx, str, x, y, { size = 40, weight = 800, stretch = 100, color = I, align = "left", base = "alphabetic", mono = false } = {}) {
  ctx.font = mono ? `500 ${size}px "IBM Plex Mono", monospace` : `${weight} ${size}px "Archivo Variable", "Archivo", sans-serif`;
  if ("fontStretch" in ctx) ctx.fontStretch = mono ? "normal" : STRETCH[stretch] || "normal";
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
  ctx.fillText(str, x, y);
}

function frame(ctx, p, fg) {
  type(ctx, "KALK", 36, 58, { size: 22, mono: true, color: fg });
  type(ctx, `No.${p.no}`, W - 36, 58, { size: 22, mono: true, color: fg, align: "right" });
  type(ctx, p.client.toUpperCase(), 36, H - 38, { size: 18, mono: true, color: fg });
  type(ctx, p.year, W - 36, H - 38, { size: 18, mono: true, color: fg, align: "right" });
}

const STYLES = [
  // 0 giant number bleeding off the edge
  (ctx, p) => {
    ctx.fillStyle = Y; ctx.fillRect(0, 0, W, H);
    type(ctx, p.no, -40, H + 60, { size: 760, weight: 900, stretch: 62, color: I });
    type(ctx, p.title.toUpperCase(), 36, 150, { size: 64, weight: 900, stretch: 125 });
    frame(ctx, p, I);
  },
  // 1 one word stacked at every width
  (ctx, p) => {
    ctx.fillStyle = I; ctx.fillRect(0, 0, W, H);
    const widths = [62, 75, 87, 100, 112, 125, 112, 100, 87, 75];
    widths.forEach((w, i) => type(ctx, p.title.toUpperCase(), W / 2, 150 + i * 66, { size: 74, weight: 900, stretch: w, color: i === 5 ? Y : P, align: "center" }));
    frame(ctx, p, P);
  },
  // 2 halftone field + one yellow sun
  (ctx, p, r) => {
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = Y; ctx.beginPath(); ctx.arc(390, 300, 150, 0, 7); ctx.fill();
    ctx.fillStyle = I;
    for (let y = 120; y < H - 90; y += 24) for (let x = 24; x < W; x += 24) {
      const d = Math.hypot(x - 120, y - 700) / 900;
      const rad = Math.max(0, 10 * (1 - d) - 1.5);
      if (rad > 0.4) { ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); }
    }
    type(ctx, p.title.toUpperCase(), 36, 160, { size: 70, weight: 900, stretch: 75 });
    frame(ctx, p, I);
  },
  // 3 vertical bars
  (ctx, p, r) => {
    ctx.fillStyle = I; ctx.fillRect(0, 0, W, H);
    let x = 0;
    while (x < W) { const w = 8 + r() * 60; ctx.fillStyle = r() > 0.7 ? Y : r() > 0.5 ? P : I; ctx.fillRect(x, 90, w, H - 260); x += w + 6 + r() * 20; }
    ctx.fillStyle = I; ctx.fillRect(0, H - 250, W, 160);
    type(ctx, p.title.toUpperCase(), 36, H - 120, { size: 96, weight: 900, stretch: 62, color: P });
    frame(ctx, p, P);
  },
  // 4 concentric rings, off centre
  (ctx, p) => {
    ctx.fillStyle = Y; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = I;
    for (let i = 1; i < 16; i++) { ctx.lineWidth = i % 3 ? 4 : 14; ctx.beginPath(); ctx.arc(420, 520, i * 34, 0, 7); ctx.stroke(); }
    ctx.fillStyle = Y; ctx.fillRect(0, 96, 330, 110);
    type(ctx, p.title.toUpperCase(), 36, 180, { size: 68, weight: 900, stretch: 87 });
    frame(ctx, p, I);
  },
  // 5 square grid, some filled
  (ctx, p, r) => {
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, H);
    const s = 88, ox = 36, oy = 210;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const v = r(); ctx.fillStyle = v > 0.62 ? I : v > 0.5 ? Y : P;
      ctx.fillRect(ox + i * s, oy + j * s, s - 6, s - 6);
      ctx.strokeStyle = I; ctx.lineWidth = 2; ctx.strokeRect(ox + i * s, oy + j * s, s - 6, s - 6);
    }
    type(ctx, p.title.toUpperCase(), 36, 160, { size: 62, weight: 900, stretch: 112 });
    frame(ctx, p, I);
  },
  // 6 huge arrow
  (ctx, p) => {
    ctx.fillStyle = I; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = Y; ctx.beginPath();
    ctx.moveTo(60, 560); ctx.lineTo(330, 560); ctx.lineTo(330, 700); ctx.lineTo(560, 440); ctx.lineTo(330, 180); ctx.lineTo(330, 320); ctx.lineTo(60, 320); ctx.closePath(); ctx.fill();
    type(ctx, p.title.toUpperCase(), 36, 150, { size: 60, weight: 900, stretch: 125, color: P });
    frame(ctx, p, P);
  },
  // 7 cropped initial
  (ctx, p) => {
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = Y; ctx.fillRect(300, 0, 300, H);
    type(ctx, p.title[0].toUpperCase(), 80, H + 120, { size: 980, weight: 900, stretch: 125 });
    type(ctx, p.title.toUpperCase(), 36, 150, { size: 56, weight: 900, stretch: 100 });
    frame(ctx, p, I);
  },
  // 8 sine lines
  (ctx, p) => {
    ctx.fillStyle = Y; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = I; ctx.lineWidth = 3;
    for (let k = 0; k < 22; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) { const y = 260 + k * 22 + Math.sin(x * 0.018 + k * 0.35) * (10 + k * 1.6); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
    }
    type(ctx, p.title.toUpperCase(), 36, 170, { size: 72, weight: 900, stretch: 62 });
    frame(ctx, p, I);
  },
  // 9 diagonal stripes + label box
  (ctx, p) => {
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-Math.PI / 4); ctx.fillStyle = I;
    for (let x = -900; x < 900; x += 56) ctx.fillRect(x, -900, 24, 1800);
    ctx.restore();
    ctx.fillStyle = Y; ctx.fillRect(36, 330, W - 72, 170); ctx.strokeStyle = I; ctx.lineWidth = 6; ctx.strokeRect(36, 330, W - 72, 170);
    type(ctx, p.title.toUpperCase(), W / 2, 440, { size: 70, weight: 900, stretch: 75, align: "center" });
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, 84); ctx.fillRect(0, H - 76, W, 76);
    frame(ctx, p, I);
  },
  // 10 half sun on a horizon
  (ctx, p) => {
    ctx.fillStyle = I; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = Y; ctx.beginPath(); ctx.arc(W / 2, 520, 230, Math.PI, 0); ctx.fill();
    ctx.fillStyle = P; for (let i = 0; i < 9; i++) ctx.fillRect(0, 540 + i * (6 + i * 3), W, 2 + i);
    type(ctx, p.title.toUpperCase(), W / 2, 190, { size: 82, weight: 900, stretch: 112, color: P, align: "center" });
    frame(ctx, p, P);
  },
  // 11 type specimen
  (ctx, p) => {
    ctx.fillStyle = P; ctx.fillRect(0, 0, W, H);
    type(ctx, "Aa", 24, 470, { size: 420, weight: 900, stretch: 100 });
    ctx.fillStyle = Y; ctx.fillRect(36, 520, W - 72, 6);
    const lines = ["ABCDEFGHIJKLM", "NOPQRSTUVWXYZ", "abcdefghijklm", "0123456789!?&"];
    lines.forEach((l, i) => type(ctx, l, 36, 590 + i * 46, { size: 40, weight: [900, 600, 400, 200][i], stretch: [62, 87, 100, 125][i] }));
    type(ctx, p.title.toUpperCase(), 36, 140, { size: 50, weight: 900, stretch: 125 });
    frame(ctx, p, I);
  },
];

export function renderPoster(p, scale = 1) {
  const c = document.createElement("canvas");
  c.width = W * scale; c.height = H * scale;
  const ctx = c.getContext("2d");
  ctx.scale(scale, scale);
  STYLES[p.style](ctx, p, rng(17 + p.style * 31));
  return c.toDataURL("image/png");
}
