/** The poster templates. One idea per plate, drawn in a 100 x 125 space. */
import { ACCENT, type Entry, type Plate, type Template } from "@/content/site";
import { alpha, blend, dark, light, on, PAPER, PLATE_INK, seeded, type Fill, type Pen } from "./kit";
import { drawWindow } from "./desks";
import { arrow, barcodeBars, cartridge, dirham, drawPhone, landscape, sum, tick, wrench, type Tone } from "./screens";

export type Job = { e: Entry; i: number; n: number; spec: Plate; c: Tone; no: string; portrait: CanvasImageSource | null };
type Draw = (p: Pen, j: Job) => void;

const ground = (p: Pen, fill: Fill) => p.rect(0, 0, 100, 125, fill);
const backdrop = (p: Pen, c: string) => ground(p, p.linear(0, 0, 0, 125, light(c, 0.12), c, dark(c, 0.1)));
const corners = (p: Pen, j: Job, color: string) => { p.mono(j.no, 6, 9, { color }); p.mono(j.e.status, 94, 9, { color, align: "right" }); };
const foot = (p: Pen, j: Job, color: string) => { p.mono(j.e.short, 6, 119, { color }); p.mono(j.e.kind, 94, 119, { color, align: "right" }); };
const both = (p: Pen, j: Job, color: string) => { corners(p, j, color); foot(p, j, color); };
/** Grey bars that stand for lines of text. */
const lines = (p: Pen, x: number, y: number, widths: number[], color: string, step = 3.4, h = 1.3) => widths.forEach((w, i) => p.round(x, y + i * step, w, h, h / 2, color));
/** A ground light enough to carry ink. */
const pale = (c: string) => on(c) === PLATE_INK;
/** A map pin with its point at (x, y), `s` wide. */
const drop = (p: Pen, x: number, y: number, s: number, c: Fill) => p.shape((q) => { const r = s / 2, cy = y - r * 1.73; q.moveTo(x, y); q.bezierCurveTo(x - r * 0.24, y - r * 0.62, x - r, cy + r * 0.82, x - r, cy); q.arc(x, cy, r, Math.PI, 0); q.bezierCurveTo(x + r, cy + r * 0.82, x + r * 0.24, y - r * 0.62, x, y); }, c);
const lastWord = (t: string) => t.split(" ").at(-1) ?? t;
/** Staggered dots whose size follows `value(x, y)`, 0..1. */
const halftoneDots = (p: Pen, cols: number, rows: number, color: string, value: (x: number, y: number) => number) => {
  const cell = 100 / cols, step = 125 / rows;
  for (let r = -1; r <= rows; r++) for (let q = -1; q <= cols; q++) {
    const x = (q + (r % 2 ? 0.5 : 0) + 0.5) * cell, y = (r + 0.5) * step, d = 0.62 * cell * Math.max(0.07, Math.min(1, value(x, y))) ** 1.25;
    p.disc(x, y, d, color);
  }
};

/* ------------------------------------------------------------------ phones */

const phone: Draw = (p, j) => {
  const { g } = j.c, ink = on(g), { stage = "front", screen = "shop" } = j.spec;
  backdrop(p, g);
  if (stage === "close") { p.disc(50, 96, 58, pale(g) ? light(g, 0.32) : light(g, 0.1)); p.at(17.5, 20, () => drawPhone(p, 65, screen, j.c)); corners(p, j, ink); }
  else if (stage === "tilt") { p.disc(52, 70, 46, pale(g) ? light(g, 0.32) : light(g, 0.14)); p.at(51, 68, () => p.at(-26, -53.6, () => drawPhone(p, 52, screen, j.c)), 0.16); corners(p, j, ink); }
  else { p.round(12, 34, 76, 91, 38, pale(g) ? light(g, 0.3) : light(g, 0.14)); p.at(28.2, 16.5, () => drawPhone(p, 43.6, screen, j.c)); both(p, j, ink); }
};

/** A web app in its window. With a `screen` as well, the phone that shares its data stands in front. */
const browser: Draw = (p, j) => {
  const { c } = j, { stage = "front", desk = "launcher", screen, bg = c.g } = j.spec, ink = on(bg);
  backdrop(p, bg);
  if (stage === "front") { p.disc(50, 66, 47, pale(bg) ? light(bg, 0.32) : light(bg, 0.1)); p.at(9, 17.5, () => drawWindow(p, 82, 90, desk, c)); both(p, j, ink); return; }
  p.disc(66, 78, 52, pale(bg) ? light(bg, 0.32) : light(bg, 0.1));
  p.at(8, 20, () => drawWindow(p, 122, 84, desk, c));
  if (screen) p.at(4.6, 54, () => drawPhone(p, 33, screen, c, 0.5));
  corners(p, j, ink); if (screen) p.mono(j.e.kind, 94, 119, { color: ink, align: "right" }); else foot(p, j, ink);
};

/* ---------------------------------------------------------------- commerce */

const cmyk: Draw = (p, j) => {
  ground(p, PAPER);
  p.mode("multiply", () => { p.disc(37, 45, 27, "#22A7DF"); p.disc(63, 45, 27, "#E4397C"); p.disc(50, 68, 27, "#F9D22E"); });
  p.disc(50, 53, 5.4, PLATE_INK);
  [["C", 22, 40], ["M", 78, 40], ["Y", 50, 86]].forEach(([t, x, y]) => p.serif(t as string, x as number, y as number, 11, { color: PLATE_INK, align: "center", italic: true }));
  p.serif("K", 50, 55, 6, { color: PAPER, align: "center", italic: true });
  both(p, j, PLATE_INK);
};

/** The compatibility finder: the cartridge that fits the printer. */
const finder: Draw = (p, j) => {
  const { k, p: magenta, s: cyan, g: yellow } = j.c, body = "#2B2A28";
  backdrop(p, cyan); p.disc(50, 50, 41, light(cyan, 0.16));
  p.shadow(3, 0.3, 1, 0.25, () => p.shape([[31, 18], [69, 18], [71, 34], [29, 34]], "#FDFBF6")); // paper in
  p.shadow(6, 1, 3, 0.38, () => p.round(15, 31, 70, 40, 5, p.linear(0, 31, 0, 71, "#3B3A37", body)));
  p.round(15, 31, 70, 9, 4, "#46443F"); p.disc(77, 35.6, 1.6, "#7FD0A2"); p.round(22, 34.4, 17, 2.6, 1.3, "#6B6861");
  p.round(28, 45, 44, 21, 3, "#131210"); p.ctx.save(); p.ctx.setLineDash([2.2, 1.8]); p.frame(31, 48, 38, 15, 2, 0.8, yellow); p.ctx.restore(); // the empty slot
  arrow(p, 50, 77, 9, "#fff", false, 1.7);
  p.shadow(4, 0.8, 2, 0.35, () => cartridge(p, 29, 87, 42, magenta));
  p.shadow(3, 0.4, 1.2, 0.3, () => p.disc(74, 87, 7.6, yellow)); tick(p, 73.8, 87.2, 7, k, 1.7);
  both(p, j, k);
};

/** A technician nearby: a spanner in a map pin. */
const pin: Draw = (p, j) => {
  const { k, p: magenta, g: yellow } = j.c;
  backdrop(p, magenta);
  p.ctx.save(); p.ctx.translate(50, 100); p.ctx.scale(1, 0.26); [40, 28, 16].forEach((r, i) => p.ring(0, 0, r, 1.6, alpha("#ffffff", 0.3 + i * 0.22))); p.disc(0, 0, 9, "rgba(0,0,0,.4)"); p.ctx.restore();
  p.shadow(6, 1.4, 3, 0.34, () => drop(p, 50, 100, 60, yellow)); p.disc(50, 48.2, 22, k); wrench(p, 41, 59.6, 31, PAPER, k, 0.67);
  both(p, j, PAPER);
};

/* -------------------------------------------------------------------- cash */

/** Every dirham: the new sign on a coin. */
const coin: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, x = 50, y = 61;
  backdrop(p, g); p.shadow(8, 1.8, 4.4, 0.45, () => p.disc(x, y, 42, dark(pop, 0.2)));
  for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; p.line([[x + Math.cos(a) * 39.6, y + Math.sin(a) * 39.6], [x + Math.cos(a) * 41.8, y + Math.sin(a) * 41.8]], 0.9, light(pop, 0.12), "butt"); }
  p.disc(x, y, 39, p.linear(20, 26, 80, 96, light(pop, 0.26), pop, dark(pop, 0.1))); p.ring(x, y, 35.4, 0.8, alpha(k, 0.4));
  dirham(p, 24.2, 83, 44, k);
  both(p, j, s);
};

/** A payment request on its way: two have signed, the third has just stamped it. */
const approvals: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c;
  backdrop(p, s);
  p.at(50, 61, () => {
    p.shadow(7, 1.4, 3.4, 0.3, () => p.round(-34, -44, 68, 88, 2.4, "#FDFBF6")); p.round(-34, -44, 68, 5, 2.4, g); p.rect(-34, -41.6, 68, 2.6, g);
    p.mono("Payment request", -27, -30, { color: g }); sum(p, "2,400", -27.4, -12.6, 19, k); p.rect(-27, -6.4, 54, 0.35, alpha(k, 0.25));
    ["Shop", "Accountant", "Admin"].forEach((t, i) => { const y = 1.4 + i * 13; if (i) p.rect(-21.9, y - 8.6, 0.6, 4.4, g); p.disc(-21.6, y, 4.6, i < 2 ? g : pop); tick(p, -21.8, y + 0.2, 4.2, "#fff", 1.1); p.sans(t, -13.4, y + 1.9, 5.4, { color: k }); p.round(19, y - 0.8, 8, 1.6, 0.8, alpha(k, 0.18)); });
  }, -0.05);
  p.at(66, 103, () => { p.ctx.globalAlpha = 0.95; p.round(-25, -7, 50, 14, 2, "#FDFBF6"); p.frame(-25, -7, 50, 14, 2, 1.5, pop); p.sans("APPROVED", 0, 2.6, 7.4, { color: pop, align: "center", ls: 0.03 }); }, -0.1);
  both(p, j, k);
};

/** What comes in and what goes out, as wide as the sums. */
const flow: Draw = (p, j) => {
  const { k, p: pop } = j.c, inn = pale(j.c.g) ? j.c.g : j.c.s, top = 34, X = [26, 45, 55, 74];
  const band = (x0: number, y0: number, x1: number, y1: number, h: number, c: Fill) => p.shape((q) => { const m = (x0 + x1) / 2, a = x0 === X[0] ? 0 : x0, b = x1 === X[3] ? 100 : x1; q.moveTo(a, y0); q.lineTo(x0, y0); q.bezierCurveTo(m, y0, m, y1, x1, y1); q.lineTo(b, y1); q.lineTo(b, y1 + h); q.lineTo(x1, y1 + h); q.bezierCurveTo(m, y1 + h, m, y0 + h, x0, y0 + h); q.lineTo(a, y0 + h); q.closePath(); }, c);
  ground(p, k);
  const into: [string, number, number][] = [["Collections", 17, 28], ["Bank loans", 55, 12], ["Short-term", 82, 18]], out: [string, number, number][] = [["Suppliers", 16, 21], ["Cheques", 47, 16], ["Requests", 72, 11], ["Repaid", 95, 10]];
  let at = top; into.forEach(([t, y, h], i) => { band(X[0], y, X[1], at, h, [inn, dark(inn, 0.22), light(inn, 0.35)][i]); p.sans(t, 5, y + h / 2 + 1.4, 4, { color: k }); at += h; });
  at = top; out.forEach(([t, y, h], i) => { const c = [pop, light(pop, 0.3), dark(pop, 0.2), light(pop, 0.55)][i]; band(X[2], at, X[3], y, h, c); p.sans(t, 95, y + h / 2 + 1.4, 4, { color: pale(c) ? k : PAPER, align: "right" }); at += h; });
  p.rect(X[1], top, X[2] - X[1], at - top, PAPER); dirham(p, 46, 66.4, 7, k);
  both(p, j, PAPER);
};

/* ---------------------------------------------------------------- launcher */

const apps: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, blue = "#3D55F0", cream = "#FCF4DE";
  ground(p, k);
  const tile = (x: number, y: number, w: number, h: number, bg: string, name: string, draw: () => void) => { p.clip((c) => c.roundRect(x, y, w, h, 4), () => { p.rect(x, y, w, h, bg); draw(); }); p.sans(name, x + 4, y + h - 4, 4.4, { color: on(bg) }); };
  tile(6, 15, 88, 30, pop, "HRM", () => { [[56, blue], [84, blue], [70, g]].forEach(([x, c], i) => { p.disc(x as number, i === 2 ? 26 : 27.4, i === 2 ? 5.4 : 4.4, c as string); p.disc(x as number, i === 2 ? 46 : 45, i === 2 ? 13 : 10.6, c as string); }); });
  tile(6, 48, 42.5, 29, cream, "Cashflow", () => { arrow(p, 22, 60, 13, "#2A9D75", false, 3.4); arrow(p, 36, 60, 13, ACCENT, true, 3.4); });
  tile(51.5, 48, 42.5, 29, blue, "Profit Tracker", () => { p.line([[56, 66], [65, 60], [72, 63], [80, 55], [89, 52.6]], 3, pop); p.disc(89, 52.6, 2.9, PAPER); });
  tile(6, 80, 42.5, 29, blue, "QuoteFlow", () => { p.round(17, 84.4, 20, 26, 1.8, PAPER); [0, 3.4].forEach((d) => p.round(20.4, 88.4 + d, 13, 1.5, 0.75, alpha(k, 0.35))); p.disc(36.6, 95, 5, pop); tick(p, 36.4, 95.2, 4.8, k, 1.3); p.rect(6, 99.6, 42.5, 10, blue); });
  tile(51.5, 80, 42.5, 29, cream, "MPS", () => { p.rect(69, 83.4, 16, 6, blue); p.round(64, 88, 26, 10.4, 2, k); p.rect(69, 94, 16, 9.6, "#fff"); p.rect(69, 94, 16, 1, pop); p.disc(86, 91, 1, "#7FD0A2"); });
  both(p, j, s);
};

const cursor: Draw = (p, j) => {
  const { g, k, p: pop } = j.c;
  ground(p, pop);
  p.shadow(4, 0.6, 2.2, 0.28, () => p.round(8, 25, 84, 38, 19, g)); p.serif("Open", 50, 52.4, 29, { color: pop, align: "center" });
  p.at(60, 59, () => {
    const tip = (c: CanvasRenderingContext2D) => { [[0, 0], [0, 38], [9, 29.6], [15.4, 44.4], [22.4, 41.4], [16, 27], [28, 26.6]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
    p.shadow(4, 1.4, 2.4, 0.42, () => p.line(tip, 5.4, "#fff")); p.shape(tip, k);
  }, -0.06);
  both(p, j, k);
};

/** Five live figures, one ring per app. */
const dials: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, x = 50, y = 61, from = -Math.PI / 2;
  ground(p, s);
  [[40, 0.8, g], [32.4, 0.62, pop], [24.8, 0.9, "#37B78A"], [17.2, 0.48, ACCENT], [9.6, 0.72, "#5F7BF5"]].forEach(([r, v, c]) => { p.line((q) => q.arc(x, y, r as number, 0, 7), 5.4, alpha(k, 0.08)); p.line((q) => q.arc(x, y, r as number, from, from + Math.PI * 2 * (v as number)), 5.4, c as string); });
  both(p, j, k);
};

/* --------------------------------------------------------------- workplace */

const badge: Draw = (p, j) => {
  const { g, k, s } = j.c;
  backdrop(p, g);
  p.line([[33, -4], [50, 29]], 5.4, s, "butt"); p.line([[67, -4], [50, 29]], 5.4, dark(s, 0.24), "butt");
  p.at(50, 28, () => {
    p.shadow(6, 1.4, 3, 0.36, () => p.round(-27, 4, 54, 78, 5, "#FDFBF6"));
    p.clip((c) => c.roundRect(-27, 4, 54, 78, 5), () => { p.rect(-27, 4, 54, 21, s); p.serif("HRM", -21, 20.4, 13, { color: PAPER }); p.mono("Staff", 21, 19.6, { color: PAPER, align: "right" }); });
    p.round(-6, 6.4, 12, 2.6, 1.3, alpha("#000000", 0.45)); p.round(-3, -4, 6, 11, 2, "#C9C6BE"); p.disc(0, -1, 1.4, "#8A877F");
    p.clip((c) => c.arc(0, 42, 13, 0, 7), () => { p.rect(-14, 28, 28, 28, g); p.disc(0, 39.6, 5.2, k); p.disc(0, 57, 11.6, k); });
    p.round(-14, 59.4, 28, 2.6, 1.3, k); p.round(-9, 64, 18, 1.6, 0.8, alpha(k, 0.35)); barcodeBars(p, -18, 69, 36, 8, k, 21);
  }, -0.055);
  both(p, j, k);
};

const calendar: Draw = (p, j) => {
  const { s, p: pop } = j.c;
  ground(p, p.linear(0, 0, 0, 125, light(s, 0.05), dark(s, 0.16)));
  p.serif("Leave", 5.4, 35, 28, { color: pop, italic: true });
  const X = (d: number) => 11 + d * 13, Y = (w: number) => 51 + w * 12.6;
  p.round(X(1) - 5.4, Y(2) - 5.4, 13 * 3 + 10.8, 10.8, 5.4, "#F2C230"); p.ring(X(5), Y(1), 5.4, 0.9, ACCENT);
  for (let d = 0; d < 31; d++) { const at = d + 2, w = Math.floor(at / 7), x = X(at % 7), away = w === 2 && at % 7 >= 1 && at % 7 <= 4; p.code(String(d + 1), x, Y(w) + 1.3, 3.7, { align: "center", color: away ? PLATE_INK : alpha(PAPER, at % 7 > 4 ? 0.42 : 0.9) }); }
  both(p, j, pop);
};

const barcode: Draw = (p, j) => {
  const { k, p: pop } = j.c;
  ground(p, PAPER);
  p.serif(j.e.title, 8, 31, p.fit(j.e.title, 84), { color: k }); barcodeBars(p, 8, 41.5, 84, 56.5, k, 7); p.code("8 901234 567890", 50, 105.4, 5.2, { align: "center", color: k });
  p.rect(0, 65, 100, 9, p.linear(0, 65, 0, 74, alpha(pop, 0), alpha(pop, 0.5), alpha(pop, 0))); p.rect(0, 69, 100, 1.1, pop);
  both(p, j, k);
};

const shelf: Draw = (p, j) => {
  const { g, k, s, p: pop } = j.c, next = seeded(5), tints = [g, PAPER, "#D9AC6E", g, "#C08F54", PAPER];
  ground(p, p.linear(0, 0, 0, 125, light(s, 0.06), dark(s, 0.22)));
  [45, 77, 109].forEach((y, r) => {
    let x = 7;
    for (let i = 0; x < 84; i++) {
      const w = 11 + next() * 9, h = 13 + next() * 11, c = tints[(i + r * 2) % 6]; if (x + w > 93) break;
      if (r === 1 && i === 2) { p.ctx.save(); p.ctx.setLineDash([1.6, 1.4]); p.frame(x + 0.5, y - 19, w - 1, 18.6, 1, 0.6, pop); p.ctx.restore(); p.disc(x + w / 2, y - 9.6, 1.8, pop); }
      else { p.shadow(2, 0.6, 0.6, 0.3, () => p.rect(x, y - h, w, h, c)); p.rect(x + w * 0.42, y - h, w * 0.16, h, alpha("#000000", 0.08)); p.rect(x + 1.8, y - 6.6, w * 0.4, 4.2, "#FDFBF6"); barcodeBars(p, x + 2.4, y - 6, w * 0.4 - 1.2, 3, k, i + r * 7 + 2, 0.3); }
      x += w + 1.6;
    }
    p.shadow(3, 0, 1.6, 0.4, () => p.rect(5, y, 90, 2, "#E9EEF0"));
  });
  both(p, j, PAPER);
};

const stripes: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, widths = [3, 6, 2, 9, 4], gaps = [5, 3, 7, 4], inks = [pop, s, k];
  ground(p, g);
  let x = -24;
  for (let i = 0; x < 104; i++) { const w = widths[i % 5], at = x; p.shape((c) => { c.moveTo(at, 0); c.lineTo(at, 40); c.bezierCurveTo(at, 62, at + 20, 62, at + 20, 84); c.lineTo(at + 20, 125); c.lineTo(at + 20 + w, 125); c.lineTo(at + 20 + w, 84); c.bezierCurveTo(at + 20 + w, 62, at + w, 62, at + w, 40); c.lineTo(at + w, 0); }, inks[i % 3]); x += w + gaps[i % 4]; }
  p.disc(50, 56, 20, PAPER); p.glyph(j.e.title[0], 50, 56, 24, 25, { italic: true, color: k });
  p.rect(0, 111, 100, 14, PAPER); foot(p, j, k); p.rect(0, 0, 100, 14, PAPER); corners(p, j, k);
};

/* --------------------------------------------------------------------- crm */

const funnel: Draw = (p, j) => {
  const { g, s } = j.c, stages: [string, number][] = [["Lead", 88], ["Opportunity", 74], ["Quotation", 60], ["Order", 46], ["Invoice", 32]], last = stages.length - 1;
  ground(p, p.linear(0, 0, 0, 125, light(s, 0.05), dark(s, 0.2)));
  stages.forEach(([t, w], i) => { const y = 16 + i * 16.2, c = blend(PAPER, g, i / last); p.shape([[50 - w / 2, y], [50 + w / 2, y], [50 + w / 2 - 6, y + 14], [50 - w / 2 + 6, y + 14]], c); p.sans(t, 50, y + 8.9, 5.2, { align: "center", color: on(c) }); });
  p.disc(50, 105.4, 6.4, PAPER); tick(p, 49.8, 105.6, 6.2, dark(g, 0.12), 1.5);
  both(p, j, PAPER);
};

/** A day in the field: the visits on the map, and where the seller is now. */
const visits: Draw = (p, j) => {
  const { g, k, p: road } = j.c;
  ground(p, "#E3DCCB");
  p.at(50, 62, () => {
    p.rect(-14, -48, 29, 24, "#C5D0B2"); p.rect(20, 14, 60, 20, "#C5D0B2"); p.shape((c) => { c.moveTo(-90, 20); c.bezierCurveTo(-50, 14, -44, 44, -8, 46); c.bezierCurveTo(20, 48, 30, 66, 40, 90); c.lineTo(-90, 90); }, "#BCD0DA");
    [[-46, 3], [-17, 5], [17.4, 3], [45, 5]].forEach(([x, w]) => p.rect(x, -90, w, 180, road)); [[-52, 3], [-22, 5], [10, 3], [36, 4]].forEach(([y, w]) => p.rect(-90, y, 180, w, road)); p.line([[-70, 66], [70, -58]], 4, road);
  }, -0.24);
  const way = (c: CanvasRenderingContext2D) => { c.moveTo(21, 95); c.bezierCurveTo(30, 82, 18, 70, 38, 66); c.bezierCurveTo(58, 62, 52, 84, 70, 76); c.bezierCurveTo(86, 68, 66, 58, 74, 47); };
  p.line(way, 4.2, PAPER); p.ctx.save(); p.ctx.setLineDash([0.1, 4.2]); p.line(way, 2.2, k); p.ctx.restore();
  p.shadow(3, 0.6, 1.4, 0.34, () => { drop(p, 38, 66, 15, g); drop(p, 74, 47, 21, g); }); p.disc(38, 53, 3, PAPER); p.disc(74, 28.8, 4.2, PAPER);
  p.disc(70, 76, 10, alpha(k, 0.12)); p.disc(70, 76, 4.4, PAPER); p.disc(70, 76, 3, k); p.disc(21, 95, 3.4, PAPER); p.disc(21, 95, 2, k);
  p.shadow(4, 0.4, 1.6, 0.28, () => p.round(36, 91, 52, 13.4, 6.7, PAPER)); p.disc(43.6, 97.7, 3.6, "#2A9D62"); tick(p, 43.4, 97.9, 3.6, "#fff", 0.9); p.sans("Checked in 10:24", 49.4, 99.4, 4.4, { color: k });
  p.rect(0, 0, 100, 13.6, PAPER); p.rect(0, 111.6, 100, 14, PAPER); both(p, j, k);
};

/** A business card becomes a lead: the app has found the name, the number and the address. */
const cardscan: Draw = (p, j) => {
  const { g, k, s } = j.c, mark = "#F2C230";
  ground(p, p.radial(50, 60, 8, 90, light(s, 0.12), s, dark(s, 0.4)));
  p.at(50, 61, () => {
    p.shadow(7, 1.4, 3.6, 0.5, () => p.round(-37, -23, 74, 46, 1.6, "#FDFBF6")); p.clip((c) => c.roundRect(-37, -23, 74, 46, 1.6), () => { p.disc(37, 23, 21, g); p.disc(37, 23, 11, "#FDFBF6"); });
    const next = p.measure("Your next ", 9, "serif"), name = next + p.measure("customer", 9, "serif", { italic: true });
    p.serif("Your next", -30, -9, 9, { color: k }); p.serif("customer", -30 + next, -9, 9, { color: k, italic: true });
    [["T", 5, 22], ["E", 14, 28]].forEach(([t, y, w]) => { p.sans(t as string, -30, y as number, 3.8, { color: g }); p.round(-25.2, (y as number) - 2.4, w as number, 2.2, 1.1, alpha(k, 0.55)); });
    [[-17.4, name + 4, 11.6], [0.2, 31, 6.8], [9.2, 37, 6.8]].forEach(([y, w, h]) => { p.round(-32.4, y, w, h, 1, alpha(mark, 0.3)); p.frame(-32.4, y, w, h, 1, 0.6, mark); });
  }, -0.07);
  [[7, 27, 1, 1], [93, 27, -1, 1], [7, 95, 1, -1], [93, 95, -1, -1]].forEach(([x, y, a, b]) => p.line([[x, y + 10 * b], [x, y], [x + 10 * a, y]], 1.7, PAPER));
  p.rect(7, 74, 86, 7, p.linear(0, 74, 0, 81, alpha(g, 0), alpha(g, 0.5), alpha(g, 0))); p.rect(7, 77, 86, 0.9, light(g, 0.25));
  both(p, j, PAPER);
};

const arches: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, arch = (w: number, h: number, c: Fill) => p.shape((x) => { const r = w / 2; x.moveTo(50 - r, 106); x.lineTo(50 - r, 106 - h + r); x.arc(50, 106 - h + r, r, Math.PI, 0); x.lineTo(50 + r, 106); }, c);
  ground(p, g); arch(76, 88, s); arch(57, 69, pop); arch(38, 50, k); arch(19, 31, "#FFE7AE");
  p.shape([[40.5, 106], [59.5, 106], [70, 125], [30, 125]], p.linear(0, 106, 0, 125, "#FFE7AE", alpha(g, 0))); p.rect(6, 105.8, 34.5, 0.35, k); p.rect(59.5, 105.8, 34.5, 0.35, k);
  corners(p, j, k); p.mono("Desaihomes", 6, 119, { color: k }); p.mono("CRM", 94, 119, { color: k, align: "right" });
};

const chat: Draw = (p, j) => {
  const { g, k, p: pop, s } = j.c, social = j.e.short === "Social App", bg = social ? PAPER : s;
  ground(p, bg);
  const say = (right: boolean, y: number, w: number, h: number, c: string, draw: (x: number, y: number) => void) => {
    const x = right ? 94 - w : 6;
    p.shadow(3, 0.3, 1.2, 0.2, () => p.shape((q) => q.roundRect(x, y, w, h, right ? [6, 6, 1.2, 6] : [6, 6, 6, 1.2]), c)); draw(x, y);
  };
  if (social) {
    say(false, 17, 62, 23, g, (x, y) => { p.serif("Love this!", x + 6, y + 15.4, 13, { color: k, italic: true }); });
    say(true, 45, 56, 20, k, (x, y) => lines(p, x + 6, y + 6, [44, 30], alpha(PAPER, 0.85), 5, 2.4));
    say(false, 70, 38, 17, g, (x, y) => [0, 1, 2].forEach((i) => p.disc(x + 11 + i * 8, y + 8.5, 2.3, alpha(k, 0.35 + i * 0.3))));
    p.shadow(3, 0.4, 1.2, 0.3, () => p.disc(70, 40, 8, pop)); p.shape((q) => { q.moveTo(70, 44.4); q.bezierCurveTo(62.4, 39.4, 66, 34.6, 70, 38); q.bezierCurveTo(74, 34.6, 77.6, 39.4, 70, 44.4); }, "#fff");
    p.serif("Comments", 5.4, 108.6, 18.6, { color: k });
  } else {
    say(false, 17, 66, 28, PAPER, (x, y) => { p.sans("Can we visit the", x + 6, y + 12, 6.4, { color: k }); p.sans("site on Friday?", x + 6, y + 20.4, 6.4, { color: k }); });
    say(true, 50, 62, 19, k, (x, y) => { p.sans("Yes, 10:30 works", x + 6, y + 11.6, 6, { color: PAPER }); });
    say(true, 74, 54, 19, pop, (x, y) => { p.sans("Follow-up", x + 6, y + 11.6, 6, { color: PAPER }); [0, 3.4].forEach((d) => p.line([[x + 39 + d, y + 10], [x + 40.8 + d, y + 12.2], [x + 44.4 + d, y + 7.2]], 0.9, PAPER)); });
    p.serif("Automatic", 5.4, 108.6, 18.6, { color: k, italic: true });
  }
  both(p, j, k);
};

const bars: Draw = (p, j) => {
  const { g, k, p: pop } = j.c;
  ground(p, k); p.serif("Reports", 5.4, 32, 23, { color: g });
  [15, 24, 20, 33, 29, 45, 60].forEach((h, i) => p.rect(6 + i * 12.8, 106 - h, 11.2, h, i === 6 ? pop : blend(k, g, 0.16 + i * 0.07)));
  p.rect(6, 106, 88, 0.4, g); p.line([[11.6, 84], [24.4, 76], [37.2, 79.6], [50, 66], [62.8, 70], [75.6, 54], [88.4, 40]], 0.9, "#D9A21B"); p.disc(88.4, 40, 2.2, "#D9A21B");
  both(p, j, g);
};

/* ---------------------------------------------------------------- consumer */

const cards: Draw = (p, j) => {
  const { g, k, p: pop } = j.c;
  ground(p, p.linear(0, 0, 100, 125, light(g, 0.16), g, dark(g, 0.3)));
  const card = (x: number, y: number, turn: number, c: string) => p.at(x, y, () => {
    const ink = on(c);
    p.shadow(6, 1.2, 3, 0.4, () => p.round(-35, -22, 70, 44, 4.4, p.linear(-35, -22, 35, 22, light(c, 0.1), dark(c, 0.06))));
    p.clip((q) => q.roundRect(-35, -22, 70, 44, 4.4), () => { p.disc(34, 24, 27, alpha(ink, 0.07)); p.disc(40, -16, 20, alpha(ink, 0.06)); });
    p.serif("Digibank", -29, -10.6, 9, { color: ink }); p.round(-29, -3.4, 11, 8.4, 1.6, "#D9BE72"); p.rect(-29, 0.5, 11, 0.4, "#9C8238"); p.rect(-23.7, -3.4, 0.4, 8.4, "#9C8238");
    [2.6, 4.8, 7].forEach((r) => p.ring(24, -13.4, r, 0.9, alpha(ink, 0.8), -0.75, 0.75));
    for (let i = 0; i < 16; i++) p.disc(-28.2 + i * 2.6 + Math.floor(i / 4) * 2.6, 13.4, 0.75, alpha(ink, 0.85));
  }, turn);
  card(46, 34, -0.24, pop); card(56, 61, 0.13, PAPER); card(46, 89, -0.08, k);
  both(p, j, PAPER);
};

const line: Draw = (p, j) => {
  const { k, p: pop } = j.c, curve = (c: CanvasRenderingContext2D) => { c.moveTo(0, 92); c.bezierCurveTo(14, 90, 18, 70, 31, 73); c.bezierCurveTo(44, 76, 46, 90, 58, 79); c.bezierCurveTo(69, 69, 72, 46, 84, 44); c.bezierCurveTo(91, 43, 95, 38, 100, 33); };
  ground(p, pop); p.serif("Balance", 5.4, 33, 24, { color: k, italic: true });
  [48, 64, 80, 96].forEach((y) => p.rect(0, y, 100, 0.25, alpha(k, 0.35)));
  p.shape((c) => { curve(c); c.lineTo(100, 125); c.lineTo(0, 125); }, k); p.line(curve, 1.6, k);
  p.rect(83.7, 44, 0.6, 67, alpha(pop, 0.5)); p.disc(84, 44, 4.6, pop); p.ring(84, 44, 4.6, 1.8, k);
  corners(p, j, k); foot(p, j, pop);
};

const wordmark: Draw = (p, j) => {
  const { g, p: pop } = j.c, size = Math.min(p.fit("Digi", 80), p.fit("bank", 80, { italic: true }));
  ground(p, g); p.serif("Digi", 5, 60, size, { color: pop }); p.serif("bank", 5, 60 + size * 0.8, size, { color: pop, italic: true });
  p.disc(87, 17.4, 6, PAPER); p.rect(6, 107, 88, 0.35, alpha(PAPER, 0.6)); p.mono(j.no, 6, 9, { color: PAPER });
  foot(p, j, PAPER);
};

const heart: Draw = (p, j) => {
  const { g, p: pop } = j.c;
  ground(p, g);
  halftoneDots(p, 34, 30, pop, (x, y) => { const u = (x - 50) / 34, v = (61 - y) / 34, inside = (u * u + v * v - 1) ** 3 - u * u * v * v * v < 0; return inside ? 1 - 0.3 * Math.max(0, 1 - Math.hypot(x - 35, y - 42) / 15) : 0.17; });
  both(p, j, j.c.k);
};

const posts: Draw = (p, j) => {
  const { k, p: pop, g } = j.c;
  ground(p, k);
  const print = (x: number, y: number, turn: number, draw: () => void) => p.at(x, y, () => { p.shadow(5, 1, 2.6, 0.45, () => p.rect(-24, -28, 48, 56, "#FDFBF6")); draw(); }, turn);
  print(36, 42, -0.18, () => landscape(p, -20.6, -24.6, 41.2, 41.2, "#9CC4E4", "#F2C230", "#5A7A8A", "#1A2226"));
  print(65, 60, 0.15, () => { p.rect(-20.6, -24.6, 41.2, 41.2, "#1E4D3A"); p.disc(0, -4, 15, "#F2C230"); p.disc(5.6, -8, 13, "#1E4D3A"); });
  print(41, 84, -0.05, () => { landscape(p, -20.6, -24.6, 41.2, 41.2, g, pop, "#8A4A44", k); p.shape((q) => { q.moveTo(-16, 25.4); q.bezierCurveTo(-21.6, 21.8, -19, 18.2, -16, 20.8); q.bezierCurveTo(-13, 18.2, -10.4, 21.8, -16, 25.4); }, pop); p.round(-8, 21, 22, 1.8, 0.9, alpha(k, 0.3)); });
  both(p, j, PAPER);
};

/* ----------------------------------------------------------------- toolkit */

const code: Draw = (p, j) => {
  const { g, k, p: blue, s: rose } = j.c, dim = "#6E7480", soft = "#C9CED8";
  ground(p, p.linear(0, 0, 0, 125, light(g, 0.04), dark(g, 0.3)));
  [ACCENT, "#F2C230", "#7FB08A"].forEach((c, i) => p.disc(8 + i * 5.4, 17.6, 1.5, c)); p.code("portfolio.dart", 94, 18.7, 2.9, { color: dim, align: "right" });
  const rows: [string, string][][] = [
    [["class ", rose], ["Portfolio", blue]], [["  extends ", rose], ["StatelessWidget", blue], [" {", soft]], [], [["  @override", dim]], [["  Widget ", blue], ["build", "#F2C230"], ["(context) {", soft]],
    [["    return ", rose], ["App", blue], ["(", soft]], [["      name: ", soft], ["'Nitha'", "#9CCBA6"], [",", soft]], [["      city: ", soft], ["'Dubai'", "#9CCBA6"], [",", soft]], [["    );", soft]], [["  }", soft]], [["}", soft]],
  ];
  rows.forEach((row, r) => { let x = 6.6; const y = 29 + r * 6.3; row.forEach(([t, c]) => { p.code(t, x, y, 4.35, { color: c }); x += p.measure(t, 4.35, "code"); }); if (r === 7) p.rect(x + 0.6, y - 3.8, 2.3, 5, rose); });
  p.serif("Flutter", 5.6, 112.6, 14.4, { color: k }); p.serif("& Dart", 5.8 + p.measure("Flutter ", 14.4, "serif"), 112.6, 14.4, { color: blue, italic: true });
  corners(p, j, k); p.mono(j.e.kind, 6, 119.6, { color: alpha(k, 0.6) });
};

const api: Draw = (p, j) => {
  const { g, p: blue } = j.c;
  ground(p, blue); p.glyph("{", 18, 60, 26, 76, { color: g }); p.glyph("}", 82, 60, 26, 76, { color: g });
  p.serif("200", 50, 60, 23, { color: g, align: "center" }); p.serif("OK", 50, 75.4, 15, { color: g, align: "center", italic: true }); p.disc(50, 38, 2.2, ACCENT);
  corners(p, j, g); p.mono("REST API", 6, 119, { color: g }); p.mono("Integration", 94, 119, { color: g, align: "right" });
};

const branches: Draw = (p, j) => {
  const { g, s } = j.c, main = g, X = [28, 50, 72];
  ground(p, s);
  p.line([[X[0], 14], [X[0], 111]], 4.4, main);
  p.line((c) => { c.moveTo(X[0], 27); c.bezierCurveTo(X[0], 39, X[1], 33, X[1], 45); c.lineTo(X[1], 77); c.bezierCurveTo(X[1], 91, X[0], 84, X[0], 97); }, 4.4, "#7E3F3A");
  p.line((c) => { c.moveTo(X[1], 47); c.bezierCurveTo(X[1], 59, X[2], 53, X[2], 65); c.lineTo(X[2], 98); }, 4.4, PAPER);
  [[0, 27], [0, 46], [0, 72], [0, 97], [1, 47], [1, 64], [1, 77], [2, 67], [2, 82], [2, 98]].forEach(([l, y]) => { p.disc(X[l], y, 5, [main, "#7E3F3A", PAPER][l]); p.disc(X[l], y, 2.3, s); });
  p.round(80, 94.4, 13, 7, 3.5, g); p.code("dev", 86.5, 99.1, 3.4, { color: PAPER, align: "center" }); p.round(7, 23.4, 14.6, 7, 3.5, g); p.code("main", 14.3, 28.1, 3.4, { color: PAPER, align: "center" });
  corners(p, j, g); p.mono("Git & GitHub", 6, 119, { color: g }); p.mono("Version control", 94, 119, { color: g, align: "right" });
};

const frames: Draw = (p, j) => {
  const { g } = j.c, blue = "#2F6BFF";
  ground(p, "#ECE7DC"); for (let y = 8; y < 125; y += 6) for (let x = 5; x < 100; x += 6) p.disc(x, y, 0.28, "#BDB6A7");
  p.shadow(5, 0.6, 2, 0.22, () => p.rect(18, 26, 64, 70, "#FDFBF6")); p.disc(50, 57, 21, "#D9A7A0"); p.clip((c) => c.rect(18, 26, 64, 70), () => p.rect(18, 74, 64, 22, g));
  p.glyph("Aa", 50, 57, 23, 20, { italic: true, color: g });
  p.line((c) => { c.moveTo(24, 86); c.bezierCurveTo(38, 66, 60, 104, 76, 80); }, 0.9, PAPER); [[24, 86], [76, 80]].forEach(([x, y]) => { p.rect(x - 1.4, y - 1.4, 2.8, 2.8, PAPER); });
  p.frame(18, 26, 64, 70, 0, 0.8, blue); [[18, 26], [82, 26], [18, 96], [82, 96]].forEach(([x, y]) => { p.rect(x - 1.8, y - 1.8, 3.6, 3.6, "#fff"); p.frame(x - 1.8, y - 1.8, 3.6, 3.6, 0, 0.7, blue); });
  p.round(41, 99, 18, 5.4, 1.2, blue); p.code("64 × 70", 50, 102.9, 3.1, { color: "#fff", align: "center" });
  p.shape([[74, 63], [74, 73], [76.8, 70.4], [80.6, 70.2]], ACCENT); p.round(78, 72.6, 15, 6.6, 1.6, ACCENT); p.sans("Nitha", 85.5, 77.2, 4, { color: "#fff", align: "center" });
  corners(p, j, g); p.mono("Figma", 6, 119, { color: g }); p.mono("UI/UX principles", 94, 119, { color: g, align: "right" });
};

/* -------------------------------------------------------------- full stack */

const markup: Draw = (p, j) => {
  const { g, k } = j.c, dim = alpha(k, 0.45), word = "#8E3B78", tagc = "#2B4FC2", text = "#1D7A58", plain = alpha(k, 0.82);
  ground(p, p.linear(0, 0, 0, 125, light(g, 0.3), g));
  [ACCENT, "#E9B949", "#6FAE86"].forEach((c, i) => p.disc(8 + i * 5.4, 17.6, 1.5, c)); p.code("portal.tsx", 94, 18.7, 2.9, { color: dim, align: "right" });
  const rows: [string, string][][] = [
    [["export function ", word], ["Portal", tagc], ["() {", plain]], [["  const ", word], ["{ staff } = ", plain], ["useStaff", tagc], ["()", plain]], [], [["  return ", word], ["(", plain]],
    [["    <", dim], ["Page ", tagc], ["title=", plain], ['"HRM"', text], [">", dim]], [["      <", dim], ["Table ", tagc], ["rows={staff}", plain], [" />", dim]], [["      <", dim], ["Export ", tagc], ["as=", plain], ['"pdf"', text], [" />", dim]], [["    </", dim], ["Page", tagc], [">", dim]], [["  )", plain]], [["}", plain]],
  ];
  rows.forEach((row, r) => { let x = 6.6; const y = 29 + r * 6.5; if (r === 5) p.rect(0, y - 4.6, 100, 6.5, alpha("#ffffff", 0.5)); row.forEach(([t, c]) => { p.code(t, x, y, 4.35, { color: c }); x += p.measure(t, 4.35, "code"); }); });
  p.serif("React", 5.6, 111.4, 13.4, { color: k }); p.serif("& TypeScript", 5.8 + p.measure("React ", 13.4, "serif"), 111.4, 13.4, { color: tagc, italic: true });
  corners(p, j, k); p.mono("Web portals", 6, 119.6, { color: alpha(k, 0.6) });
};

/** One API between the app, the portal and the data. */
const hub: Draw = (p, j) => {
  const { g, k, p: pop } = j.c, wire = (points: (c: CanvasRenderingContext2D) => void, c: string) => p.line(points, 2.6, c, "butt");
  ground(p, k); for (let y = 8; y < 125; y += 6) for (let x = 5; x < 100; x += 6) p.disc(x, y, 0.3, alpha(g, 0.16));
  wire((c) => { c.moveTo(24, 46); c.lineTo(24, 54); c.arcTo(24, 62, 32, 62, 8); c.lineTo(50, 62); }, g); wire((c) => { c.moveTo(75, 42); c.lineTo(75, 54); c.arcTo(75, 62, 67, 62, 8); c.lineTo(50, 62); }, g); wire((c) => { c.moveTo(50, 62); c.lineTo(50, 92); }, g);
  [[24, 53], [75, 50.6]].forEach(([x, y]) => { p.disc(x, y, 2.6, k); p.disc(x, y, 1.9, ACCENT); });
  p.round(14.6, 17, 18.8, 31, 3.4, PAPER); p.round(16.4, 20.4, 15.2, 24.2, 1.6, k); p.round(21, 18.1, 6, 1.1, 0.5, k); p.round(18.6, 23.4, 10.8, 7, 1.2, pop); [33, 36.4, 39.8].forEach((y) => p.round(18.6, y, 10.8, 1.8, 0.9, alpha(g, 0.5))); // the app
  p.round(55, 19, 40, 26, 2.4, PAPER); p.rect(57, 24, 36, 19, k); [58.4, 60.8, 63.2].forEach((x) => p.disc(x, 21.6, 0.7, alpha(k, 0.5))); p.rect(57, 24, 8.6, 19, alpha(g, 0.3)); p.round(68, 26.8, 22, 3, 1, pop); [32.4, 35.8, 39.2].forEach((y) => p.round(68, y, 22, 1.7, 0.8, alpha(g, 0.5))); // the portal
  p.shadow(7, 0, 2, 0.5, () => p.round(34, 49, 32, 26, 6, pop)); p.serif("API", 50, 68.6, 19, { color: k, align: "center" });
  [104, 98, 92].forEach((y, i) => { p.shape((c) => { c.ellipse(50, y, 17, 4, 0, 0, Math.PI); c.lineTo(33, y - 4.6); c.ellipse(50, y - 4.6, 17, 4, 0, Math.PI, 0, true); }, i % 2 ? g : PAPER); p.shape((c) => c.ellipse(50, y - 4.6, 17, 4, 0, 0, 7), i === 2 ? "#ffffff" : dark(g, 0.28)); }); // the data
  corners(p, j, PAPER); p.mono("Node.js & Express", 6, 119, { color: PAPER }); p.mono("Shared back end", 94, 119, { color: PAPER, align: "right" });
};

const database: Draw = (p, j) => {
  const { g, k, p: pop } = j.c, rx = 34, ry = 9.6, h = 19;
  backdrop(p, pop); p.ctx.save(); p.ctx.translate(52, 105); p.ctx.scale(1, 0.26); p.disc(0, 0, 44, p.radial(0, 0, 8, 44, "rgba(0,0,0,.4)", "rgba(0,0,0,0)")); p.ctx.restore();
  const drum = (x: number, y: number, side: string, top: string, name: string) => { p.shape((c) => { c.ellipse(x, y + h, rx, ry, 0, 0, Math.PI); c.lineTo(x - rx, y); c.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); }, p.linear(x - rx, 0, x + rx, 0, light(side, 0.1), side, dark(side, 0.22))); p.shape((c) => c.ellipse(x, y, rx, ry, 0, 0, 7), top); p.serif(name, x, y + h * 0.5 + ry + 1.4, 10.6, { color: on(side), align: "center" }); p.disc(x + rx - 6.4, y + h * 0.5 + 6.6, 1.2, ACCENT); };
  drum(50, 81, k, light(k, 0.16), "Redis"); drum(56, 56, PAPER, "#ffffff", "MongoDB"); drum(47, 31, "#2F4C8F", "#5673B8", "PostgreSQL"); p.shape((c) => c.ellipse(47, 31, rx * 0.62, ry * 0.62, 0, 0, 7), alpha(g, 0.4));
  corners(p, j, k); p.mono("Databases", 6, 119, { color: k }); p.mono("Prisma", 94, 119, { color: k, align: "right" });
};

/** Every push is built, tested and sent up. */
const cloud: Draw = (p, j) => {
  const { g, k, p: pop } = j.c, sky = "#7FB2E6", puff = (c: Fill, d = 0) => { [[29, 52, 13], [47, 41, 19], [68, 48, 15]].forEach(([x, y, r]) => p.disc(x, y + d, r, c)); p.round(16, 46 + d, 67, 19, 9.5, c); };
  ground(p, p.linear(0, 0, 0, 125, sky, light(sky, 0.45)));
  p.disc(76, 30, 12, pop); p.shadow(6, 0.8, 2.6, 0.22, () => p.round(16, 46, 67, 19, 9.5, "#fff")); puff("#fff");
  [[31, "Build", g], [50, "Test", g], [69, "Deploy", pop]].forEach(([x, t, c], i) => { const X = x as number, y0 = 106 - i * 4, y1 = [82, 76, 58][i]; p.line([[X, y0], [X, y1]], 5.6, i === 2 ? k : "#fff"); if (i < 2) { p.disc(X, y1, 5.4, "#fff"); tick(p, X - 0.2, y1 + 0.2, 5, "#2A9D62", 1.3); } else p.line([[X - 7, y1 + 6.4], [X, y1 - 0.8], [X + 7, y1 + 6.4]], 5.2, k); p.at(X + 1.3, y0 - 0.6, () => p.sans(t as string, 0, 0, 3.7, { color: i === 2 ? (c as string) : k }), -Math.PI / 2); });
  corners(p, j, k); p.mono("AWS", 6, 119, { color: k }); p.mono("CI/CD, GitHub Actions", 94, 119, { color: k, align: "right" });
};

/* ------------------------------------------------------------------- about */

const letter: Draw = (p, j) => {
  const { g, p: pop } = j.c, about = j.e.type === "signpost", ch = (about ? j.e.title : lastWord(j.e.title))[0], bg = about ? j.c.s : g;
  ground(p, bg); p.glyph(ch, 50, 61, 84, 88, { italic: true, color: about ? g : pop }); both(p, j, on(bg));
};

/** The round glasses of the first portfolio, `w` units wide around (0, 0). */
export const drawGlasses = (p: Pen, w: number, c: string) => {
  const k = w / 800, r = 153 * k, t = 27 * k;
  [-206.5, 206.5].forEach((x) => { p.ring(x * k, 0, r, t, c); p.line([[x * k + Math.sign(x) * 165 * k, 0], [Math.sign(x) * 381 * k, 0]], 39 * k, c); });
  p.line([[-46 * k, -24 * k], [0, -46 * k], [46 * k, -24 * k]], t, c);
};

const glasses: Draw = (p, j) => {
  const { g, k, s } = j.c;
  ground(p, g);
  p.at(50, 58, () => {
    [-24.3, 24.3].forEach((x) => p.clip((c) => c.arc(x, 0, 17.6, 0, 7), () => { p.rect(x - 18, -18, 36, 36, light(g, 0.34)); p.at(x, 0, () => { p.rect(-9, -30, 6, 60, alpha("#ffffff", 0.42)); p.rect(0.4, -30, 2, 60, alpha("#ffffff", 0.42)); }, 0.6); }));
    drawGlasses(p, 94, k);
  });
  p.serif("Hi, I am Nitha.", 50, 96, 11.6, { align: "center", color: s, italic: true }); both(p, j, k);
};

const tag: Draw = (p, j) => {
  ground(p, j.c.k); p.glyph("</>", 50, 60, 88, 60, { color: j.c.g });
  corners(p, j, PAPER); p.mono("Mobile", 6, 119, { color: PAPER }); p.mono("Web", 94, 119, { color: PAPER, align: "right" });
};

const portrait: Draw = (p, j) => {
  if (!j.portrait) return glasses(p, j); // the picture has not loaded: her glasses stand in
  p.ctx.imageSmoothingQuality = "high"; p.ctx.drawImage(j.portrait, 0, 0, 100, 125);
  p.rect(0, 78, 100, 47, p.linear(0, 78, 0, 125, "rgba(14,13,11,0)", "rgba(14,13,11,.78)"));
  p.serif("Nitha", 5.6, 105.6, 15.6, { color: PAPER }); p.serif("Parveen", 5.6 + p.measure("Nitha ", 15.6, "serif"), 105.6, 15.6, { color: PAPER, italic: true });
  corners(p, j, PAPER); foot(p, j, PAPER);
};

export const TEMPLATES: Record<Template, Draw> = {
  phone, browser, coin, approvals, flow, badge, calendar, funnel, visits, cardscan, apps, cursor, dials, cmyk, finder, pin,
  arches, chat, bars, barcode, shelf, stripes, cards, line, wordmark, heart, posts,
  code, api, branches, frames, markup, hub, database, cloud, portrait, glasses, letter, tag,
};
