/**
 * App screens drawn for the phone plates, one per project, from what each app does.
 * They are illustrations, not screenshots. A screen is 100 units wide and `h` high.
 */
import type { Screen } from "@/content/site";
import { alpha, blend, dark, light, on, PAPER, Pen, PLATE_INK, seeded, type Fill } from "./kit";

export type Tone = { g: string; k: string; p: string; s: string };
export type Draw = (p: Pen, h: number, c: Tone) => void;

/* ------------------------------------------------------------- small parts */

/** A line of text that does not need to be read. */
export const bar = (p: Pen, x: number, y: number, w: number, c: string, h = 2.2) => p.round(x, y, w, h, h / 2, c);
export const pill = (p: Pen, text: string, x: number, y: number, bg: string, fg: string, size = 3.3) => {
  const w = p.measure(text, size, "sans") + size * 1.9, h = size * 2.05;
  p.round(x, y, w, h, h / 2, bg);
  p.sans(text, x + w / 2, y + h * 0.67, size, { color: fg, align: "center" });
  return w;
};
export const tick = (p: Pen, x: number, y: number, s: number, c: string, w = s * 0.28) => p.line([[x - s * 0.5, y], [x - s * 0.12, y + s * 0.38], [x + s * 0.55, y - s * 0.42]], w, c);
const heart = (p: Pen, x: number, y: number, s: number, c: string) =>
  p.shape((k) => { k.moveTo(x, y + s * 0.9); k.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.1, x, y - s * 0.35); k.bezierCurveTo(x + s * 0.8, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9); }, c);
const bubble = (p: Pen, x: number, y: number, s: number, c: string) => { p.round(x - s, y - s * 0.8, s * 2, s * 1.4, s * 0.5, c); p.shape([[x - s * 0.5, y + s * 0.4], [x - s * 0.6, y + s * 1.1], [x + s * 0.2, y + s * 0.5]], c); };

/** The UAE dirham sign, `h` high, with its lower left corner at (x, y). */
const DIRHAM = "M342.14,140.96l2.7,2.54v-7.72c0-17-11.92-30.84-26.56-30.84h-23.41C278.49,36.7,222.69,0,139.68,0c-52.86,0-59.65,0-109.71,0,0,0,15.03,12.63,15.03,52.4v52.58h-27.68c-5.38,0-10.43-2.08-14.61-6.01l-2.7-2.54v7.72c0,17.01,11.92,30.84,26.56,30.84h18.44s0,29.99,0,29.99h-27.68c-5.38,0-10.43-2.07-14.61-6.01l-2.7-2.54v7.71c0,17,11.92,30.82,26.56,30.82h18.44s0,54.89,0,54.89c0,38.65-15.03,50.06-15.03,50.06h109.71c85.62,0,139.64-36.96,155.38-104.98h32.46c5.38,0,10.43,2.07,14.61,6l2.7,2.54v-7.71c0-17-11.92-30.83-26.56-30.83h-18.9c.32-4.88.49-9.87.49-15s-.18-10.11-.51-14.99h28.17c5.37,0,10.43,2.07,14.61,6.01ZM89.96,15.01h45.86c61.7,0,97.44,27.33,108.1,89.94l-153.96.02V15.01ZM136.21,284.93h-46.26v-89.98l153.87-.02c-9.97,56.66-42.07,88.38-107.61,90ZM247.34,149.96c0,5.13-.11,10.13-.34,14.99l-157.04.02v-29.99l157.05-.02c.22,4.84.33,9.83.33,15Z";
export const dirham = (p: Pen, x: number, y: number, h: number, color: Fill) => p.at(x, y - h, () => { p.ctx.fillStyle = color; p.ctx.fill(new Path2D(DIRHAM)); }, 0, h / 299.91);
/** A sum in dirhams, in the serif: from x to the right, or ending at x. */
export const sum = (p: Pen, text: string, x: number, y: number, size: number, color: string, align: "left" | "right" = "left") => {
  const sign = size * 0.9, at = align === "right" ? x - sign - p.measure(text, size, "serif") : x;
  dirham(p, at, y, size * 0.65, color); p.serif(text, at + sign, y, size, { color });
};
/** A telephone receiver around (x, y). */
const handset = (p: Pen, x: number, y: number, s: number, c: string) => p.at(x, y, () => {
  p.line((k) => k.arc(0, s * 0.62, s * 1.08, Math.PI * 1.13, Math.PI * 1.87), s * 0.52, c, "butt");
  [-1, 1].forEach((side) => p.at(side * s * 0.98, s * 0.3, () => p.round(-s * 0.36, -s * 0.34, s * 0.72, s * 0.76, s * 0.2, c), side * 0.34));
}, -2.36);
/** A spanner from (x, y) up, `len` long; `gap` is the colour behind it. */
export const wrench = (p: Pen, x: number, y: number, len: number, c: string, gap: string, turn = 0) => p.at(x, y, () => {
  const w = len * 0.16;
  p.round(-w / 2, -len * 0.86, w, len * 0.72, w * 0.3, c);
  p.disc(0, -len * 0.88, len * 0.17, c); p.round(-len * 0.072, -len * 1.06, len * 0.144, len * 0.17, len * 0.03, gap);
  p.disc(0, -len * 0.13, len * 0.13, c); p.disc(0, -len * 0.13, len * 0.055, gap);
}, turn);
/** An arrow around (x, y): up by default. */
export const arrow = (p: Pen, x: number, y: number, s: number, c: string, down = false, w = s * 0.24) => { const d = down ? -1 : 1; p.line([[x, y + s * 0.5 * d], [x, y - s * 0.5 * d]], w, c); p.line([[x - s * 0.36, y - s * 0.14 * d], [x, y - s * 0.5 * d], [x + s * 0.36, y - s * 0.14 * d]], w, c); };

/** Tab bar with four plain glyphs; the first is active. */
const tabs = (p: Pen, h: number, bg: string, fg: string, hot: string) => {
  p.rect(0, h - 24, 100, 24, bg);
  p.rect(0, h - 24, 100, 0.4, alpha(fg, 0.14));
  const y = h - 14, dim = alpha(fg, 0.42);
  p.shape([[14, y + 3.4], [14, y - 1], [18, y - 4.4], [22, y - 1], [22, y + 3.4]], hot);
  p.ring(39, y - 0.8, 3, 1.1, dim); p.line([[41.2, y + 1.4], [43.6, y + 3.8]], 1.1, dim);
  p.frame(57.5, y - 3.8, 7.4, 7.2, 1.6, 1.1, dim);
  p.ring(82, y - 2.2, 2, 1.1, dim); p.ring(82, y + 4.4, 4, 1.1, dim, Math.PI * 1.1, Math.PI * 1.9);
  p.round(36, h - 4.2, 28, 1.3, 0.7, alpha(fg, 0.7));
};

export const cartridge = (p: Pen, x: number, y: number, w: number, c: string) => {
  const h = w * 0.56;
  p.round(x + w * 0.3, y - h * 0.16, w * 0.4, h * 0.3, h * 0.1, "#2B2A28");
  p.round(x, y, w, h, h * 0.16, p.linear(x, y, x, y + h, "#3A3936", "#1B1A18"));
  p.round(x + w * 0.07, y + h * 0.5, w * 0.86, h * 0.3, h * 0.15, p.linear(x, y + h * 0.5, x, y + h * 0.8, light(c, 0.35), c, dark(c, 0.25)));
  p.round(x + w * 0.1, y + h * 0.16, w * 0.32, h * 0.2, h * 0.04, alpha(PAPER, 0.88));
  p.round(x + w * 0.78, y + h * 0.18, w * 0.12, h * 0.14, h * 0.03, c);
};

/* ----------------------------------------------------------------- screens */

const cash: Draw = (p, h, c) => {
  const ink = on(c.g), green = "#2A9D62", amber = "#DE9A22", grey = "#7C8783";
  p.rect(0, 0, 100, h, blend(c.g, "#ffffff", 0.92));
  p.sans("Today", 8, 26, 8, { color: c.k }); [73.5, 88].forEach((x) => p.disc(x, 23, 5.8, "#fff")); bubble(p, 73.5, 23.2, 2.5, c.k); handset(p, 88, 23, 2.5, c.k);
  p.clip((k) => k.roundRect(7, 35, 86, 54, 7), () => {
    p.rect(7, 35, 86, 54, c.g); p.disc(90, 40, 27, alpha(ink, 0.08)); p.disc(90, 40, 16, alpha(ink, 0.08));
    p.sans("Cash in hand", 14, 46.6, 4.3, { color: alpha(ink, 0.75) }); sum(p, "8,450", 14, 66.4, 21, ink);
    [["Collected", 0.82], ["Deposited", 0.55], ["Petty cash", 0.28]].forEach(([t, v], i) => { const x = 14 + i * 25; p.round(x, 74, 21, 2.2, 1.1, alpha(ink, 0.2)); p.round(x, 74, 21 * (v as number), 2.2, 1.1, c.p); p.sans(t as string, x, 82.6, 3.4, { color: alpha(ink, 0.85) }); });
  });
  p.sans("Requests", 8, 102.4, 5.2, { color: c.k }); p.sans("See all", 92, 102.4, 3.7, { color: grey, align: "right" });
  const list: [string, string, string, boolean, string][] = [["Collection", "Verified", green, true, "640"], ["Supplier payment", "2 of 3 approved", amber, false, "2,400"], ["Petty cash", "Waiting", grey, false, "85"], ["Cheque deposit", "Verified", green, true, "1,900"]];
  list.forEach(([t, status, col, into, value], i) => {
    const y = 108 + i * 22; p.round(7, y, 86, 19, 4.8, "#fff");
    p.round(11.6, y + 3.8, 11.4, 11.4, 3.4, blend(col, "#ffffff", 0.82)); arrow(p, 17.3, y + 9.5, 5.2, col, into, 1.2);
    p.sans(t, 28, y + 8.6, 4.7, { color: c.k }); p.disc(29, y + 13.2, 1, col); p.sans(status, 31.8, y + 14.4, 3.4, { color: grey }); sum(p, value, 88.6, y + 11.6, 6.2, c.k, "right");
  });
  tabs(p, h, "#fff", c.k, c.g);
};

const pipeline: Draw = (p, h, c) => {
  const bg = "#15120F", card = "#221E1A", paper = PAPER, hot = c.g, ink = on(hot);
  p.rect(0, 0, 100, h, bg);
  p.serif("Pipeline", 8, 29, 15, { color: paper }); p.disc(88, 24, 5.4, card); p.ring(87.4, 23.4, 1.9, 0.8, paper); p.line([[88.8, 24.8], [90.4, 26.4]], 0.8, paper);
  p.round(8, 37, 40.6, 46, 6, hot); p.line((k) => k.arc(28.3, 55.6, 11.6, 0, 7), 4, alpha(ink, 0.24)); p.line((k) => k.arc(28.3, 55.6, 11.6, -Math.PI / 2, Math.PI * 0.86), 4, ink);
  p.serif("68%", 28.3, 58.8, 9.6, { color: ink, align: "center" }); p.sans("Win rate", 28.3, 77.4, 4.3, { color: ink, align: "center" });
  p.round(51.4, 37, 40.6, 46, 6, card); [12, 18, 15, 26, 21].forEach((v, i) => p.round(57 + i * 6.2, 69 - v, 4.4, v, 1.2, i === 3 ? "#F2C230" : alpha(paper, 0.32))); p.sans("Open deals", 71.7, 77.4, 4.3, { color: paper, align: "center" });
  p.sans("Priority", 8, 95.6, 5.2, { color: paper });
  const rows: [string, string, string, number][] = [["Quotation", "#F2C230", "#9CC4E4", 28], ["Order", "#9CC4E4", "#F2B8B0", 22], ["Invoice", "#F2917F", "#F2C230", 26], ["Receipt", "#8FC7A2", "#B9A8E0", 20]];
  rows.forEach(([stage, col, av, w], i) => {
    const y = 100 + i * 24; p.round(8, y, 84, 21.4, 4.6, card); p.disc(19, y + 10.7, 5.6, av); p.disc(19, y + 9, 1.9, alpha(PLATE_INK, 0.8)); p.clip((k) => k.arc(19, y + 10.7, 5.6, 0, 7), () => p.disc(19, y + 16.8, 4.6, alpha(PLATE_INK, 0.8)));
    bar(p, 29, y + 6.4, w, alpha(paper, 0.86), 2.7); bar(p, 29, y + 12.4, w * 0.66, alpha(paper, 0.3));
    const wide = p.measure(stage, 3.2, "sans") + 6; p.round(88.4 - wide, y + 7.2, wide, 7, 3.5, alpha(col, 0.2)); p.sans(stage, 88.4 - wide / 2, y + 11.8, 3.2, { color: col, align: "center" });
  });
  p.shadow(4, 0, 1.6, 0.5, () => p.round(56, h - 40, 36, 12, 6, paper)); // the assistant
  p.shape((k) => { const x = 65, y = h - 34; k.moveTo(x, y - 3.4); k.quadraticCurveTo(x + 0.5, y - 0.5, x + 3.4, y); k.quadraticCurveTo(x + 0.5, y + 0.5, x, y + 3.4); k.quadraticCurveTo(x - 0.5, y + 0.5, x - 3.4, y); k.quadraticCurveTo(x - 0.5, y - 0.5, x, y - 3.4); }, hot); p.sans("Assistant", 71, h - 32.4, 4.1, { color: PLATE_INK });
  tabs(p, h, "#1A1713", paper, hot);
};

const shop: Draw = (p, h, c) => {
  const bg = "#FBF9F4", grey = "#8A8478";
  p.rect(0, 0, 100, h, bg);
  p.sans("Arizone", 7, 24.4, 8.4, { color: c.k });
  p.line([[79, 18], [81.4, 18], [84, 25], [91, 25], [92.6, 20], [82, 20]], 1.1, c.k); p.disc(85, 28, 1.1, c.k); p.disc(90, 28, 1.1, c.k);
  p.disc(92.4, 17, 3, c.p); p.sans("2", 92.4, 18.4, 3.8, { color: "#fff", align: "center" });
  p.round(7, 32, 86, 11, 5.5, "#EFEAE0"); p.ring(13.4, 37.2, 1.9, 0.8, grey); p.line([[14.8, 38.6], [16.2, 40]], 0.8, grey); p.sans("Find toner for your printer", 20, 38.9, 3.9, { color: grey });
  p.clip((k) => k.roundRect(7, 48, 86, 44, 5), () => {
    p.rect(7, 48, 86, 44, c.s); p.disc(80, 95, 34, light(c.s, 0.22)); p.disc(92, 52, 14, light(c.s, 0.12));
    p.serif("The right", 13, 62, 12.4, { color: "#fff" }); p.serif("toner, first time.", 13, 72, 10.4, { color: "#fff", italic: true });
    p.shadow(3, 0.4, 1.4, 0.3, () => cartridge(p, 63, 75.4, 24, c.p));
  });
  pill(p, "Shop now", 13, 78.6, "#fff", c.k, 3.5);
  p.round(7, 96, 41.5, 26, 4.6, c.g); cartridge(p, 12, 102.4, 11, c.p); p.sans("Toner finder", 12, 117, 4.3, { color: c.k });
  p.round(51.5, 96, 41.5, 26, 4.6, c.k); wrench(p, 58.6, 111, 12.6, "#fff", c.k, 0.6); p.sans("Technicians", 56.5, 117, 4.3, { color: "#fff" });
  p.sans("Popular", 7, 133, 5, { color: c.k }); p.sans("See all", 93, 133, 3.7, { color: grey, align: "right" });
  [["Cyan", c.s], ["Magenta", c.p]].forEach(([t, ink], i) => {
    const x = 7 + i * 44.5, y = 138;
    p.round(x, y, 41.5, 51, 4, "#fff"); p.frame(x, y, 41.5, 51, 4, 0.3, "#E3DDD1");
    p.round(x + 3, y + 3, 35.5, 27, 3, blend(ink, "#ffffff", 0.82)); cartridge(p, x + 9, y + 9.5, 23.5, ink); p.sans(t, x + 4, y + 37.6, 4.3, { color: c.k });
  });
  tabs(p, h, bg, c.k, c.p);
};

const attendance: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, "#EFF3EB");
  p.sans("Good morning", 8, 25, 7, { color: c.k }); bar(p, 8, 30, 32, alpha(c.k, 0.2)); p.disc(88, 24, 5.4, c.s); p.sans("N", 88, 25.9, 5.4, { color: "#fff", align: "center" });
  p.round(7, 40, 86, 80, 7, "#fff");
  p.ring(50, 78, 27, 6, "#E1E8DB"); p.ring(50, 78, 27, 6, c.s, -Math.PI / 2, Math.PI * 0.92);
  p.serif("09:00", 50, 81, 14, { color: c.k, align: "center" }); p.sans("Checked in", 50, 88, 3.8, { color: "#7B8A7C", align: "center" });
  [["Leave", "#F2C230"], ["Tasks", "#B9A8E0"], ["Team", c.g]].forEach(([label, col], i) => { const x = 7 + i * 29.6; p.round(x, 126, 26.8, 25, 5, "#fff"); p.disc(x + 7.4, 134, 3.4, col); p.sans(label, x + 4, 146, 4.2, { color: c.k }); });
  p.sans("This week", 8, 163, 4.8, { color: c.k });
  ["M", "T", "W", "T", "F"].forEach((d, i) => { const x = 14.5 + i * 17.7, now = i === 3; p.round(x - 6.6, 167.5, 13.2, 19, 6.6, now ? c.s : "#fff"); p.sans(d, x, 174.4, 3.8, { color: now ? "#fff" : "#7B8A7C", align: "center" }); if (i < 4) tick(p, x, 180.6, 3.1, now ? "#fff" : c.s, 0.8); });
  tabs(p, h, "#fff", c.k, c.s);
};

const reports: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, "#FBF7F0");
  p.serif("Reports", 8, 28, 14, { color: c.k }); pill(p, "Month", 74, 18.6, blend(c.g, "#ffffff", 0.3), c.k, 3.6);
  p.round(7, 36, 86, 66, 7, c.p);
  p.sans("Leads", 14, 47, 4.4, { color: light(c.p, 0.72) }); p.sans("Closed", 86, 47, 4.4, { color: light(c.p, 0.72), align: "right" });
  [16, 25, 20, 33, 28, 41].forEach((v, i) => { const x = 14.5 + i * 12.2; p.round(x, 95 - v, 8.4, v, 2.2, i === 5 ? "#fff" : light(c.p, 0.3)); });
  p.sans("Follow-ups", 8, 116, 5, { color: c.k }); p.sans("Auto", 92, 116, 3.8, { color: c.p, align: "right" });
  [["#D9A21B", "10:30"], ["#A9B8A0", "12:00"], ["#9CC4E4", "15:45"]].forEach(([av, t], i) => {
    const y = 121 + i * 21.6;
    p.round(7, y, 86, 18.6, 4.6, "#fff"); p.disc(17, y + 9.3, 5.2, av); bar(p, 26, y + 5.6, 28 - i * 4, alpha(c.k, 0.75), 2.6); p.sans(t, 26, y + 14, 3.5, { color: alpha(c.k, 0.5) });
    p.disc(84, y + 9.3, 5.6, "#2FA866"); bubble(p, 84, y + 9.3, 2.5, "#fff");
  });
  tabs(p, h, "#fff", c.k, c.p);
};

/** Bars that look like a barcode, the same every time. */
export const barcodeBars = (p: Pen, x: number, y: number, w: number, h: number, color: string, seed = 7, unit = w / 95) => {
  const next = seeded(seed);
  for (let at = x; at < x + w - unit;) { const b = unit * (1 + Math.floor(next() * 3)), gap = unit * (1 + Math.floor(next() * 2.4)); p.rect(at, y, Math.min(b, x + w - at), h, color); at += b + gap; }
};

const scan: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, p.linear(0, 0, 100, h, "#3C4A50", "#1A2226", "#11181B"));
  p.disc(20, 40, 46, alpha("#8FA6AE", 0.12)); p.disc(92, 120, 40, alpha("#8FA6AE", 0.08));
  p.line([[12, 21], [8.4, 24.6], [12, 28.2]], 1.1, "#fff"); p.sans("Scan barcode", 50, 26, 5, { color: "#fff", align: "center" });
  p.at(50, 80, () => { p.shadow(4, 0.4, 2, 0.45, () => p.round(-31, -23, 62, 46, 2.4, PAPER)); barcodeBars(p, -25, -16, 50, 25, PLATE_INK, 5); p.code("8 901234 567", 0, 16.4, 4.6, { align: "center", color: PLATE_INK }); }, -0.05);
  const q = [[10, 42, 1, 1], [90, 42, -1, 1], [10, 118, 1, -1], [90, 118, -1, -1]];
  q.forEach(([x, y, a, b]) => p.line([[x, y + 12 * b], [x, y], [x + 12 * a, y]], 1.8, "#fff"));
  p.rect(8, 79, 84, 6, p.linear(0, 79, 0, 85, alpha(c.p, 0), alpha(c.p, 0.4), alpha(c.p, 0))); p.rect(8, 81.4, 84, 1.1, c.p);
  p.round(0, 132, 100, h, 9, "#FBFCFC"); p.round(42, 136.4, 16, 1.5, 0.8, "#D4DBDD");
  p.round(8, 144, 22, 22, 4, blend(c.g, "#ffffff", 0.35)); p.shape([[12.5, 152], [19, 148.6], [25.5, 152], [25.5, 159.4], [19, 162.8], [12.5, 159.4]], c.s); p.line([[12.5, 152], [19, 155.4], [25.5, 152]], 0.7, "#fff"); p.line([[19, 155.4], [19, 162.8]], 0.7, "#fff");
  p.sans("Item found", 36, 152.6, 5.6, { color: c.k }); p.disc(37.6, 160, 1.6, "#2FA866"); p.sans("In stock", 41.4, 161.4, 4, { color: "#5C6B71" });
  p.round(8, 173, 84, 16, 8, c.k); p.sans("Update stock", 50, 182.8, 5, { color: "#fff", align: "center" });
  p.round(36, h - 4.2, 28, 1.3, 0.7, alpha(c.k, 0.7));
};

const balance: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, c.k); p.disc(88, 12, 52, alpha(c.g, 0.85));
  p.sans("Digibank", 8, 25.4, 6, { color: PAPER }); p.disc(88, 23.4, 5.2, c.p); p.sans("D", 88, 25.3, 5.2, { color: c.k, align: "center" });
  p.sans("Total balance", 8, 38.6, 4.2, { color: alpha(PAPER, 0.62) }); p.serif("12,480", 7, 60, 22, { color: PAPER }); p.serif(".50", 8 + p.measure("12,480", 22, "serif"), 60, 12, { color: alpha(PAPER, 0.62) });
  ["Send", "Request", "Cards", "More"].forEach((t, i) => {
    const x = 17 + i * 22, y = 77; p.disc(x, y, 7.2, i ? alpha(PAPER, 0.12) : c.p); const ink = i ? PAPER : c.k;
    if (i === 0) p.line([[x - 2.4, y + 2.4], [x + 2.4, y - 2.4], [x - 1.4, y - 2.4]], 1.1, ink); else if (i === 1) p.line([[x + 2.4, y - 2.4], [x - 2.4, y + 2.4], [x + 1.4, y + 2.4]], 1.1, ink);
    else if (i === 2) { p.frame(x - 3.4, y - 2.4, 6.8, 4.8, 1, 1, ink); p.rect(x - 3.4, y - 1, 6.8, 0.9, ink); } else [-2.4, 0, 2.4].forEach((d) => p.disc(x + d, y, 0.8, ink));
    p.sans(t, x, y + 13, 3.5, { color: alpha(PAPER, 0.8), align: "center" });
  });
  p.round(0, 99, 100, h, 9, "#FBF9F4"); p.sans("Transactions", 8, 113, 5.2, { color: c.k });
  const list: [string, string, string, boolean][] = [["Salary", "S", "#BFD8C6", true], ["Groceries", "G", "#F4DD93", false], ["Transfer", "T", "#C9D3D6", false], ["Electricity", "E", "#F2B8B0", false]];
  list.forEach(([t, ch, col, plus], i) => { const y = 119 + i * 17.4; p.round(8, y, 12, 12, 3.6, col); p.sans(ch, 14, y + 8, 5.4, { color: c.k, align: "center" }); p.sans(t, 26, y + 5.8, 4.5, { color: c.k }); bar(p, 26, y + 8.6, 16, "#DDD6C8"); bar(p, plus ? 72 : 76, y + 4.6, plus ? 20 : 16, plus ? "#2F8F5B" : alpha(c.k, 0.75), 2.8); });
  tabs(p, h, "#FBF9F4", c.k, c.g);
};

/** A small landscape: the picture people post. */
export const landscape = (p: Pen, x: number, y: number, w: number, h: number, sky: string, sun: string, hill: string, near: string) => p.clip((k) => k.rect(x, y, w, h), () => {
  p.rect(x, y, w, h, p.linear(x, y, x, y + h, light(sky, 0.1), blend(sky, sun, 0.35))); p.disc(x + w * 0.66, y + h * 0.42, w * 0.17, sun);
  p.shape((k) => { k.moveTo(x, y + h * 0.72); k.bezierCurveTo(x + w * 0.25, y + h * 0.44, x + w * 0.45, y + h * 0.56, x + w * 0.62, y + h * 0.7); k.bezierCurveTo(x + w * 0.8, y + h * 0.82, x + w * 0.9, y + h * 0.6, x + w, y + h * 0.64); k.lineTo(x + w, y + h); k.lineTo(x, y + h); }, hill);
  p.shape((k) => { k.moveTo(x, y + h * 0.92); k.bezierCurveTo(x + w * 0.3, y + h * 0.74, x + w * 0.6, y + h * 0.94, x + w, y + h * 0.8); k.lineTo(x + w, y + h); k.lineTo(x, y + h); }, near);
});

const feed: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, "#FFFBF9");
  p.serif("Feed", 8, 27, 14, { color: c.k, italic: true }); bubble(p, 88, 22.6, 4, c.k);
  ["#9CC4E4", c.g, "#F2C230", "#A9B8A0", "#B9A8E0"].forEach((col, i) => { const x = 16 + i * 19.6; p.ring(x, 44, 7.8, 1.1, i < 3 ? c.p : "#E5D8D3"); p.disc(x, 44, 6, col); p.disc(x, 42.4, 2, alpha(c.k, 0.75)); p.clip((k) => k.arc(x, 44, 6, 0, 7), () => p.disc(x, 50.4, 4.6, alpha(c.k, 0.75))); });
  p.disc(14, 65, 5, "#9CC4E4"); bar(p, 22, 61.4, 24, alpha(c.k, 0.85), 2.7); bar(p, 22, 66.4, 15, alpha(c.k, 0.25));
  landscape(p, 0, 75, 100, 82, c.g, c.p, "#8A4A44", c.k);
  heart(p, 12.6, 167.4, 4.6, c.p); p.frame(25, 163, 9.6, 7.4, 2.6, 1.1, c.k); p.shape([[27, 169.6], [27, 173.4], [31, 170.2]], c.k); p.line([[43, 170.6], [51, 163.4], [47.6, 172.6], [46, 168.8], [43, 170.6]], 1, c.k);
  p.sans("Liked by your friends", 8, 181.6, 4.2, { color: c.k }); bar(p, 8, 185.4, 56, alpha(c.k, 0.22));
  tabs(p, h, "#FFFBF9", c.k, c.p);
};

export const SCREENS: Record<Screen, Draw> = { cash, attendance, pipeline, shop, reports, scan, balance, feed };

/** A phone `w` units wide with its top left corner at (0, 0). Returns its height. */
export const PHONE_RATIO = 2.06;
export function drawPhone(p: Pen, w: number, screen: Screen, c: Tone, shade = 0.42) {
  const h = w * PHONE_RATIO, edge = w * 0.034, inner = w - edge * 2, k = inner / 100;
  p.round(-w * 0.012, h * 0.2, w * 0.03, h * 0.055, w * 0.01, "#050505"); p.round(-w * 0.012, h * 0.275, w * 0.03, h * 0.055, w * 0.01, "#050505"); p.round(w * 0.982, h * 0.23, w * 0.03, h * 0.09, w * 0.01, "#050505");
  p.shadow(w * 0.13, w * 0.02, w * 0.07, shade, () => p.round(0, 0, w, h, w * 0.152, "#0A0A0A"));
  p.frame(w * 0.006, w * 0.006, w * 0.988, h - w * 0.012, w * 0.146, w * 0.007, "#4A4844");
  p.clip((x) => x.roundRect(edge, edge, inner, h - edge * 2, w * 0.12), () => p.at(edge, edge, () => {
    const s = new Pen(p.ctx, p.u * k), tall = (h - edge * 2) / k; // a pen measured in screen units
    SCREENS[screen](s, tall, c);
    const dim = ["pipeline", "scan", "balance"].includes(screen) ? "#ffffff" : PLATE_INK;
    s.round(35, 4.4, 30, 7.4, 3.7, "#000"); s.sans("9:41", 18, 10, 4.4, { color: dim, align: "center" }); s.frame(77.6, 6.2, 8.4, 4.4, 1.3, 0.6, dim); s.round(78.6, 7.2, 5, 2.4, 0.6, dim);
  }, 0, k));
  return h;
}
