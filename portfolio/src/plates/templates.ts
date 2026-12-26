/** The poster templates. One idea per plate, drawn in a 100 x 125 space. */
import { ACCENT, type Entry, type Plate, type Template } from "@/content/site";
import { alpha, blend, dark, light, on, PAPER, PLATE_INK, seeded, type Fill, type Pen } from "./kit";
import { barcodeBars, drawPhone, landscape, type Tone } from "./screens";

export type Job = { e: Entry; i: number; n: number; spec: Plate; c: Tone; no: string; portrait: CanvasImageSource | null };
type Draw = (p: Pen, j: Job) => void;

const ground = (p: Pen, fill: Fill) => p.rect(0, 0, 100, 125, fill);
const backdrop = (p: Pen, c: string) => ground(p, p.linear(0, 0, 0, 125, light(c, 0.12), c, dark(c, 0.1)));
const corners = (p: Pen, j: Job, color: string) => { p.mono(j.no, 6, 9, { color }); p.mono(j.e.years, 94, 9, { color, align: "right" }); };
const foot = (p: Pen, j: Job, color: string) => { p.mono(j.e.short, 6, 119, { color }); p.mono(j.e.kind, 94, 119, { color, align: "right" }); };
const both = (p: Pen, j: Job, color: string) => { corners(p, j, color); foot(p, j, color); };
/** Grey bars that stand for lines of text. */
const lines = (p: Pen, x: number, y: number, widths: number[], color: string, step = 3.4, h = 1.3) => widths.forEach((w, i) => p.round(x, y + i * step, w, h, h / 2, color));
/** A ground light enough to carry ink. */
const pale = (c: string) => on(c) === PLATE_INK;
const lerp = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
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
  const { g, s } = j.c, ink = on(g), { stage = "front", screen = "shop" } = j.spec;
  backdrop(p, g);
  if (stage === "close") { p.disc(50, 96, 58, pale(g) ? blend(g, s, 0.32) : light(g, 0.1)); p.at(17.5, 20, () => drawPhone(p, 65, screen, j.c)); corners(p, j, ink); }
  else if (stage === "tilt") { p.disc(52, 70, 46, pale(g) ? light(g, 0.32) : light(g, 0.14)); p.at(51, 68, () => p.at(-26, -53.6, () => drawPhone(p, 52, screen, j.c)), 0.16); corners(p, j, ink); }
  else { p.round(12, 34, 76, 91, 38, pale(g) ? light(g, 0.3) : light(g, 0.14)); p.at(28.2, 16.5, () => drawPhone(p, 43.6, screen, j.c)); both(p, j, ink); }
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

const receipt: Draw = (p, j) => {
  backdrop(p, "#F2C230");
  p.at(50, 62, () => {
    const w = 50, h = 88, x = -w / 2, y = -h / 2;
    p.shadow(6, 1.4, 3, 0.36, () => p.shape((c) => { c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y + h); for (let i = 10; i >= 0; i--) { c.lineTo(x + (i * w) / 10, y + h); if (i) c.lineTo(x + ((i - 0.5) * w) / 10, y + h + 2.6); } }, "#FDFBF6"));
    p.serif("UPCtoner", 0, y + 13, 10.4, { align: "center" }); p.mono("Order received", 0, y + 18, { align: "center", color: "#8A8478", size: 1.9 });
    const dash = (at: number) => { for (let i = 0; i < 15; i++) p.rect(x + 5 + i * 2.75, at, 1.5, 0.35, "#B9B2A3"); };
    dash(y + 22.5);
    [["Cyan toner", "#22A7DF"], ["Magenta toner", "#E4397C"], ["Yellow toner", "#EDBB1E"], ["Black toner", PLATE_INK]].forEach(([t, c], i) => { const at = y + 30 + i * 6.6; p.disc(x + 6.4, at - 1.1, 1.5, c); p.sans(t, x + 10, at, 3.4, { color: "#2A2723" }); p.sans("1", x + w - 5, at, 3.4, { color: "#2A2723", align: "right" }); });
    dash(y + 54); p.serif("Paid", x + 5, y + 65, 12, { italic: true }); p.round(x + w - 21, y + 60.4, 16, 2, 1, PLATE_INK);
    barcodeBars(p, x + 5, y + 71, w - 10, 11, PLATE_INK, 11);
  }, -0.07);
  p.shadow(3, 0.4, 1.2, 0.3, () => p.disc(78, 95, 11, j.c.p)); p.line([[73, 95], [76.6, 98.8], [83.4, 90.8]], 2.2, "#fff");
  corners(p, j, PLATE_INK);
};

const halftone: Draw = (p, j) => {
  ground(p, j.c.s);
  halftoneDots(p, 26, 28, j.c.k, (x, y) => Math.max(1 - Math.hypot(x - 58, y - 46) / 50, 0.8 * (1 - Math.hypot(x - 28, y - 92) / 40)));
  p.rect(0, 101, 100, 24, j.c.k); p.serif(j.e.short, 6, 113.4, 13.4, { color: PAPER, italic: true }); p.mono(j.e.kind, 6, 119.6, { color: alpha(PAPER, 0.7) });
  p.mono(j.no, 94, 119.6, { color: alpha(PAPER, 0.7), align: "right" });
};

const upright: Draw = (p, j) => {
  const size = p.fit(j.e.title, 107);
  ground(p, j.c.k);
  p.at(50 + size * 0.34, 116, () => p.serif(j.e.title, 0, 0, size, { color: j.c.g }), -Math.PI / 2);
  p.disc(88, 14, 6, j.c.p); p.mono(j.no, 6, 9, { color: j.c.s });
  p.at(94, 119, () => { p.mono(j.e.kind, 0, 0, { color: j.c.s }); }, -Math.PI / 2);
};

const rings: Draw = (p, j) => {
  const { g, p: pop, s } = j.c;
  ground(p, g);
  [[1, pop], [0.8, g], [0.6, s], [0.42, g], [0.24, pop], [0.09, on(pop)]].forEach(([r, c]) => p.disc(50, 104, 76 * (r as number), c as string));
  p.rect(0, 104, 100, 21, g); p.rect(6, 104, 88, 0.35, on(g));
  both(p, j, on(g));
};

const box: Draw = (p, j) => {
  const { s, p: pop } = j.c, T = [50, 30], R = [84, 47], B = [50, 64], L = [16, 47], h = 38, down = (q: number[], d = h) => [q[0], q[1] + d];
  backdrop(p, s);
  p.at(0, 0, () => { p.ctx.save(); p.ctx.translate(53, 104); p.ctx.scale(1, 0.3); p.disc(0, 0, 44, p.radial(0, 0, 6, 44, "rgba(0,0,0,.42)", "rgba(0,0,0,0)")); p.ctx.restore(); });
  p.shape([L, B, down(B), down(L)], p.linear(16, 47, 50, 102, "#CF9F62", "#BE8C50")); p.shape([B, R, down(R), down(B)], p.linear(50, 60, 84, 90, "#A87740", "#93652F")); p.shape([T, R, B, L], p.linear(16, 47, 84, 47, "#E3B97E", "#D9AC6E"));
  const a = lerp(T, L, 0.4), b = lerp(T, L, 0.6), c = lerp(R, B, 0.6), d = lerp(R, B, 0.4);
  p.shape([a, b, c, d], alpha("#F6E9CF", 0.72)); p.shape([d, c, down(c, 13), down(d, 13)], alpha("#F6E9CF", 0.55));
  p.ctx.save(); p.ctx.transform(1, 0.5, 0, 1, L[0], L[1]); // the label follows the left side
  p.round(5, 9, 24, 19, 1, "#FDFBF6"); p.serif("Arizone", 7, 15.6, 6.4); p.rect(7, 17.6, 20, 0.3, PLATE_INK); barcodeBars(p, 7, 19.6, 20, 6, PLATE_INK, 3); p.ctx.restore();
  p.ctx.save(); p.ctx.transform(1, -0.5, 0, 1, B[0], B[1]);
  [20.6, 26.6].forEach((x) => { p.line([[x, 31], [x, 24.4]], 1.1, pop, "butt"); p.shape([[x - 2, 25], [x, 21.6], [x + 2, 25]], pop); }); p.ctx.restore();
  both(p, j, PLATE_INK);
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

const clock: Draw = (p, j) => {
  const { k, s } = j.c, x = 50, y = 62;
  ground(p, PAPER);
  p.shadow(6, 1, 3, 0.32, () => p.disc(x, y, 43, k)); p.disc(x, y, 39.6, "#FDFBF6");
  p.shape((c) => { c.moveTo(x, y); c.arc(x, y, 35, Math.PI, Math.PI * 1.5); }, alpha(s, 0.16));
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r = i % 5 ? 36.4 : 33; p.line([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * 38, y + Math.sin(a) * 38]], i % 5 ? 0.5 : 1.3, k, "butt"); }
  p.line([[x + 5, y], [x - 21, y]], 3.4, k); p.line([[x, y + 7], [x, y - 31]], 2.2, k); p.line([[x - 4.6, y + 8], [x + 17, y - 29.4]], 0.7, ACCENT); p.disc(x, y, 2.6, ACCENT);
  both(p, j, PLATE_INK);
};

const kanban: Draw = (p, j) => {
  const { g, k, p: pop } = j.c, col = dark(g, 0.1), white = "#FBF9FF";
  ground(p, g);
  const stacks: [string, [number, string, number][]][] = [["To do", [[19, white, 0], [26, white, 1], [15, white, 0]]], ["Doing", [[27, k, 1]]], ["Done", [[15, white, 0], [22, white, 0], [18, k, 1], [15, white, 0]]]];
  stacks.forEach(([label, cards], i) => {
    const x = 6 + i * 30; p.round(x, 16, 28, 94, 3, col); p.mono(label, x + 3, 22.4, { color: k }); let y = 26;
    cards.forEach(([h, c, dot]) => { p.round(x + 2.4, y, 23.2, h, 2, c); lines(p, x + 5, y + 4, h > 20 ? [15, 11, 13] : [14, 9], alpha(on(c), 0.42), 3.2); if (dot) p.disc(x + 21.4, y + h - 4, 2.1, pop); y += h + 2.6; });
  });
  p.at(51, 77, () => { p.shadow(6, 1.4, 3.4, 0.4, () => p.round(-14.5, -13, 29, 26, 2.6, pop)); lines(p, -10.5, -8, [17, 12, 15], alpha(PLATE_INK, 0.55), 3.6, 1.5); p.disc(9, 7.6, 2.6, k); }, -0.13);
  p.shape([[60, 84], [60, 95.6], [63, 92.8], [65.2, 97.6], [67.4, 96.6], [65.2, 92], [69.2, 91.6]], PLATE_INK); // the hand that moves it
  both(p, j, k);
};

const timeline: Draw = (p, j) => {
  const { g, k, p: pop } = j.c;
  ground(p, k);
  for (let i = 0; i < 7; i++) p.rect(6 + (i * 88) / 6, 18, 0.25, 90, alpha(PAPER, 0.18));
  const rows: [number, number, string][] = [[6, 34, g], [20, 30, PAPER], [35, 22, g], [30, 46, pop], [50, 26, g], [58, 36, PAPER], [70, 24, g]];
  rows.forEach(([x, w, c], i) => { p.round(x, 23 + i * 12.2, w, 8.6, 4.3, c); p.disc(x + 4.3, 27.3 + i * 12.2, 2.3, k); });
  p.rect(63.4, 16, 0.7, 92, ACCENT); p.disc(63.75, 16, 2.2, ACCENT);
  both(p, j, PAPER);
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

const trio: Draw = (p, j) => {
  const { g, k } = j.c;
  ground(p, g);
  p.serif("Omnisell", 6, 40, p.fit("Omnisell", 88), { color: k }); p.rect(6, 45.6, 88, 0.35, k);
  p.serif("M&G", 6, 76.6, 37, { color: PAPER }); p.mono("Three apps,", 94, 57, { color: k, align: "right" }); p.mono("one suite", 94, 60.6, { color: k, align: "right" }); p.rect(6, 81, 88, 0.35, k);
  p.serif("Fasttrack", 6, 104.6, p.fit("Fasttrack", 88, { italic: true }), { color: k, italic: true });
  corners(p, j, k); p.mono(j.e.short, 6, 119, { color: k }); p.mono("Lead management", 94, 119, { color: k, align: "right" });
};

const funnel: Draw = (p, j) => {
  const { g, s } = j.c;
  ground(p, p.linear(0, 0, 0, 125, light(s, 0.05), dark(s, 0.2)));
  [["New", 88], ["Assigned", 68], ["Follow-up", 48], ["Won", 28]].forEach(([t, w], i) => { const y = 18 + i * 19.4, c = blend(PAPER, g, i / 3), W = w as number; p.shape((x) => { x.moveTo(50 - W / 2, y); x.lineTo(50 + W / 2, y); x.lineTo(50 + W / 2 - 8.6, y + 16.4); x.lineTo(50 - W / 2 + 8.6, y + 16.4); }, c); p.sans(t as string, 50, y + 10.4, 5.4, { align: "center", color: PLATE_INK }); });
  p.disc(50, 103.4, 7, PAPER); p.line([[46.8, 103.6], [49.2, 106.2], [53.6, 100.8]], 1.5, dark(g, 0.12));
  both(p, j, PAPER);
};

const alerts: Draw = (p, j) => {
  const { g, k } = j.c;
  ground(p, k); p.disc(50, 34, 34, blend(k, g, 0.16));
  p.shape((c) => { c.moveTo(33, 46); c.quadraticCurveTo(37, 41, 37, 32); c.bezierCurveTo(37, 14, 63, 14, 63, 32); c.quadraticCurveTo(63, 41, 67, 46); c.closePath(); }, g); p.round(32, 44.4, 36, 4, 2, g); p.disc(50, 51.6, 3.6, g); p.disc(50, 17.4, 2.6, g);
  p.disc(65, 24, 7.6, PAPER); p.serif("3", 65, 27.6, 10.6, { align: "center", color: PLATE_INK });
  [3, 2, 1, 0].forEach((i) => { const w = 86 - i * 9, y = 87 - i * 8.4, c = blend(PAPER, k, i * 0.22); p.shadow(4, 0, 1.4, 0.36, () => p.round(50 - w / 2, y, w, 21, 5, c)); });
  p.round(12, 91.4, 12.4, 12.4, 3.4, g); p.serif("M", 18.2, 100.6, 8.4, { align: "center", color: PAPER }); p.sans("New lead assigned", 28.4, 96.8, 4.8, { color: PLATE_INK }); lines(p, 28.4, 99.8, [40], alpha(PLATE_INK, 0.28), 3, 1.7); p.sans("now", 88, 96.6, 3.4, { color: "#8A8478", align: "right" });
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

const venn: Draw = (p, j) => {
  const { g, s } = j.c;
  ground(p, PAPER);
  p.mode("multiply", () => { p.disc(50, 43, 27, "#F2B8B0"); p.disc(35, 69, 27, s); p.disc(65, 69, 27, "#F2C230"); });
  p.disc(50, 60, 6.4, g); p.line([[47, 60.2], [49.3, 62.6], [53.4, 57.6]], 1.4, "#fff");
  p.serif("Companies", 50, 36, 9.4, { align: "center" }); p.serif("Students", 27, 78, 9.4, { align: "center", italic: true }); p.serif("Admins", 73.6, 78, 9.4, { align: "center" });
  both(p, j, PLATE_INK);
};

const pass: Draw = (p, j) => {
  const { g, k, s } = j.c;
  backdrop(p, s);
  p.at(50, 61, () => {
    const outline = (c: CanvasRenderingContext2D) => { c.moveTo(-42, -25); c.lineTo(16, -25); c.arc(19, -25, 3, Math.PI, 0, true); c.lineTo(42, -25); c.lineTo(42, 25); c.lineTo(22, 25); c.arc(19, 25, 3, 0, Math.PI, true); c.lineTo(-42, 25); c.closePath(); };
    p.shadow(7, 1.2, 3.2, 0.36, () => p.shape(outline, "#FDFBF6"));
    p.rect(-42, -25, 5, 50, g); for (let i = 0; i < 12; i++) p.rect(18.8, -20 + i * 3.5, 0.5, 1.8, "#B9B2A3");
    p.mono("Student pass", -32, -16.6, { color: g }); p.serif("Placement", -32.6, -0.6, 13.4, { color: k }); p.serif("Assistance", -32.6, 10.4, 13.4, { color: k, italic: true }); p.mono("Job postings", -32, 19, { color: "#8A8478", size: 2 });
    p.serif(j.no.replace("No. ", ""), 30.6, 2.6, 17, { color: g, align: "center" }); barcodeBars(p, 23.6, 8.6, 14, 10, k, 9, 0.32);
  }, -0.14);
  p.at(72, 92, () => { p.ctx.globalAlpha = 0.9; p.frame(-17, -6.6, 34, 13.2, 2, 1.2, ACCENT); p.sans("APPLIED", 0, 2.5, 7, { color: ACCENT, align: "center", ls: 0.04 }); }, 0.12);
  both(p, j, k);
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
  corners(p, j, PAPER); p.mono("Flutter", 6, 119, { color: PAPER }); p.mono("Dart", 94, 119, { color: PAPER, align: "right" });
};

const portrait: Draw = (p, j) => {
  if (!j.portrait) return glasses(p, j); // the picture has not loaded: her glasses stand in
  p.ctx.imageSmoothingQuality = "high"; p.ctx.drawImage(j.portrait, 0, 0, 100, 125);
  p.rect(0, 78, 100, 47, p.linear(0, 78, 0, 125, "rgba(14,13,11,0)", "rgba(14,13,11,.78)"));
  p.serif("Nitha", 5.6, 105.6, 15.6, { color: PAPER }); p.serif("Parveen", 5.6 + p.measure("Nitha ", 15.6, "serif"), 105.6, 15.6, { color: PAPER, italic: true });
  corners(p, j, PAPER); foot(p, j, PAPER);
};

export const TEMPLATES: Record<Template, Draw> = {
  phone, cmyk, receipt, halftone, upright, rings, box, badge, calendar, clock, trio, funnel, alerts, kanban, letter, timeline, arches, chat, bars, barcode,
  shelf, stripes, cards, line, wordmark, venn, pass, heart, posts, code, api, branches, frames, portrait, glasses, tag,
};
