/**
 * App screens drawn for the phone plates, one per project, from what each app does.
 * They are illustrations, not screenshots. A screen is 100 units wide and `h` high.
 */
import { ACCENT, type Screen } from "@/content/site";
import { alpha, blend, dark, light, PAPER, Pen, PLATE_INK, seeded } from "./kit";

export type Tone = { g: string; k: string; p: string; s: string };
type Draw = (p: Pen, h: number, c: Tone) => void;

/* ------------------------------------------------------------- small parts */

/** A line of text that does not need to be read. */
const bar = (p: Pen, x: number, y: number, w: number, c: string, h = 2.2) => p.round(x, y, w, h, h / 2, c);
const pill = (p: Pen, text: string, x: number, y: number, bg: string, fg: string, size = 3.3) => {
  const w = p.measure(text, size, "sans") + size * 1.9, h = size * 2.05;
  p.round(x, y, w, h, h / 2, bg);
  p.sans(text, x + w / 2, y + h * 0.67, size, { color: fg, align: "center" });
  return w;
};
const tick = (p: Pen, x: number, y: number, s: number, c: string, w = s * 0.28) => p.line([[x - s * 0.5, y], [x - s * 0.12, y + s * 0.38], [x + s * 0.55, y - s * 0.42]], w, c);
const heart = (p: Pen, x: number, y: number, s: number, c: string) =>
  p.shape((k) => { k.moveTo(x, y + s * 0.9); k.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.1, x, y - s * 0.35); k.bezierCurveTo(x + s * 0.8, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9); }, c);
const bubble = (p: Pen, x: number, y: number, s: number, c: string) => { p.round(x - s, y - s * 0.8, s * 2, s * 1.4, s * 0.5, c); p.shape([[x - s * 0.5, y + s * 0.4], [x - s * 0.6, y + s * 1.1], [x + s * 0.2, y + s * 0.5]], c); };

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

const cartridge = (p: Pen, x: number, y: number, w: number, c: string) => {
  const h = w * 0.56;
  p.round(x + w * 0.3, y - h * 0.16, w * 0.4, h * 0.3, h * 0.1, "#2B2A28");
  p.round(x, y, w, h, h * 0.16, p.linear(x, y, x, y + h, "#3A3936", "#1B1A18"));
  p.round(x + w * 0.07, y + h * 0.5, w * 0.86, h * 0.3, h * 0.15, p.linear(x, y + h * 0.5, x, y + h * 0.8, light(c, 0.35), c, dark(c, 0.25)));
  p.round(x + w * 0.1, y + h * 0.16, w * 0.32, h * 0.2, h * 0.04, alpha(PAPER, 0.88));
  p.round(x + w * 0.78, y + h * 0.18, w * 0.12, h * 0.14, h * 0.03, c);
};

/* ----------------------------------------------------------------- screens */

const shop: Draw = (p, h, c) => {
  const bg = "#FBF9F4", cmyk = [c.s, c.p, "#F2C230", c.k];
  p.rect(0, 0, 100, h, bg);
  p.sans("UPCtoner", 7, 24, 8, { color: c.k });
  p.line([[79, 18], [81.4, 18], [84, 25], [91, 25], [92.6, 20], [82, 20]], 1.1, c.k); p.disc(85, 28, 1.1, c.k); p.disc(90, 28, 1.1, c.k);
  p.disc(92.4, 17, 3, c.p); p.sans("2", 92.4, 18.4, 3.8, { color: "#fff", align: "center" });
  p.round(7, 32, 86, 11, 5.5, "#EFEAE0"); p.ring(13.4, 37.2, 1.9, 0.8, "#8A8478"); p.line([[14.8, 38.6], [16.2, 40]], 0.8, "#8A8478"); p.sans("Search toner and ink", 20, 38.9, 3.9, { color: "#8A8478" });
  p.clip((k) => k.roundRect(7, 48, 86, 46, 5), () => {
    p.rect(7, 48, 86, 46, c.s); p.disc(80, 96, 34, light(c.s, 0.22)); p.disc(92, 52, 14, light(c.s, 0.12));
    p.serif("Fresh", 13, 63, 13, { color: "#fff" }); p.serif("ink, fast.", 13, 74, 13, { color: "#fff", italic: true });
    p.shadow(3, 0.4, 1.4, 0.3, () => cartridge(p, 58, 66, 32, c.p));
  });
  pill(p, "Shop now", 13, 80, "#fff", c.k, 3.5);
  p.sans("Popular", 7, 107, 5, { color: c.k }); p.sans("See all", 93, 107, 3.7, { color: "#8A8478", align: "right" });
  cmyk.forEach((ink, i) => {
    const x = 7 + (i % 2) * 44.5, y = 113 + Math.floor(i / 2) * 55;
    p.round(x, y, 41.5, 51, 4, "#fff"); p.frame(x, y, 41.5, 51, 4, 0.3, "#E3DDD1");
    p.round(x + 3, y + 3, 35.5, 27, 3, blend(ink, "#ffffff", 0.82)); cartridge(p, x + 9, y + 9.5, 23.5, ink);
    p.sans(["Cyan", "Magenta", "Yellow", "Black"][i], x + 4, y + 37.6, 4.3, { color: c.k }); bar(p, x + 4, y + 42.4, 15, "#D8D1C3");
    p.disc(x + 34.5, y + 43.4, 4, c.k); p.line([[x + 32.7, y + 43.4], [x + 36.3, y + 43.4]], 0.8, "#fff"); p.line([[x + 34.5, y + 41.6], [x + 34.5, y + 45.2]], 0.8, "#fff");
  });
  tabs(p, h, bg, c.k, c.p);
};

const product: Draw = (p, h, c) => {
  const ink = PLATE_INK;
  p.rect(0, 0, 100, h, "#FBF9F4");
  p.clip((k) => k.roundRect(0, 0, 100, 122, [0, 0, 12, 12]), () => {
    p.rect(0, 0, 100, 122, c.s); p.disc(50, 74, 41, c.p); p.disc(50, 74, 28, light(c.p, 0.14));
    p.shadow(4, 0.5, 2.4, 0.35, () => { // headphones
      p.ring(50, 74, 25, 6, ink, Math.PI * 1.02, Math.PI * 1.98);
      p.round(18.5, 68, 13.5, 29, 6, ink); p.round(68, 68, 13.5, 29, 6, ink);
    });
    p.round(28, 71, 5.5, 23, 2.6, "#4B4842"); p.round(66.5, 71, 5.5, 23, 2.6, "#4B4842"); p.ring(50, 74, 25.6, 0.9, "#6A665D", Math.PI * 1.15, Math.PI * 1.5);
  });
  p.line([[13, 21], [9, 24.6], [13, 28.2]], 1.2, ink); heart(p, 90, 24.4, 3.6, ink);
  p.sans("Arizone", 50, 26.2, 5, { color: ink, align: "center" });
  [0, 1, 2, 3].forEach((i) => p.round(43 + i * 4.2 + (i ? 3 : 0), 114, i ? 2.4 : 5.4, 2.4, 1.2, i ? alpha(ink, 0.25) : ink));
  p.serif("Headphones", 8, 138, 12, { color: ink }); bar(p, 8, 144, 52, "#D8D1C3"); bar(p, 8, 148.6, 38, "#D8D1C3");
  [c.p, ink, c.g].forEach((s, i) => { p.disc(12 + i * 11.5, 161, 4.2, s); if (!i) p.ring(12, 161, 5.7, 0.8, ink); });
  p.frame(63, 155.4, 29, 11, 5.5, 0.6, "#CFC8B9"); p.sans("–", 69, 162.8, 5, { align: "center" }); p.sans("1", 77.5, 162.7, 4.6, { align: "center" }); p.sans("+", 86, 162.8, 5, { align: "center" });
  p.round(8, 175, 84, 17, 8.5, ink); p.sans("Add to cart", 50, 185.2, 5.2, { color: "#fff", align: "center" });
  p.round(36, h - 4.2, 28, 1.3, 0.7, alpha(ink, 0.7));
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

const leads: Draw = (p, h, c) => {
  const bg = "#15120F", card = "#221E1A", paper = PAPER, hot = c.g;
  p.rect(0, 0, 100, h, bg);
  p.serif("Leads", 8, 29, 15, { color: paper }); p.disc(88, 24, 5.4, card); p.ring(87.4, 23.4, 1.9, 0.8, paper); p.line([[88.8, 24.8], [90.4, 26.4]], 0.8, paper);
  let x = 8; [["New", hot, "#15120F"], ["Follow-up", card, paper], ["Won", card, paper]].forEach(([t, b, f]) => { x += pill(p, t, x, 37, b, f, 3.7) + 2.6; });
  const rows: [string, string, string, string][] = [["O", "New", hot, "#F2B8B0"], ["M", "Follow-up", "#F2C230", "#9CC4E4"], ["F", "Won", "#8FC7A2", "#F2C230"], ["M", "New", hot, "#B9A8E0"], ["O", "Follow-up", "#F2C230", "#A9B8A0"], ["F", "Won", "#8FC7A2", "#F2B8B0"]];
  rows.forEach(([ch, status, col, av], i) => {
    const y = 78 + i * 25.4;
    p.round(8, y, 84, 22.4, 4.5, card); p.disc(19, y + 11.2, 5.8, av); p.sans(ch, 19, y + 13.2, 5.6, { color: PLATE_INK, align: "center" });
    bar(p, 29, y + 6.8, 26 - (i % 3) * 4, alpha(paper, 0.86), 2.7); bar(p, 29, y + 12.8, 18 + (i % 2) * 7, alpha(paper, 0.3));
    const w = p.measure(status, 3, "sans") + 5.6; p.round(88.6 - w, y + 7.9, w, 6.6, 3.3, alpha(col, 0.2)); p.sans(status, 88.6 - w / 2, y + 12.3, 3, { color: col, align: "center" });
  });
  p.shadow(5, 0, 2, 0.5, () => p.round(5, 50.5, 90, 21, 5.5, paper)); // the notification
  p.round(10, 55.4, 11.4, 11.4, 3.2, hot); p.line((k) => { k.moveTo(13, 63); k.quadraticCurveTo(14, 57.2, 15.7, 57.2); k.quadraticCurveTo(17.4, 57.2, 18.4, 63); k.closePath(); }, 0.9, "#fff"); p.disc(15.7, 64.6, 0.8, "#fff");
  p.sans("New lead assigned", 26, 60.6, 4.4, { color: PLATE_INK }); bar(p, 26, 63.6, 38, alpha(PLATE_INK, 0.25)); p.sans("now", 90, 60.4, 3.3, { color: "#8A8478", align: "right" });
  tabs(p, h, "#1A1713", paper, hot);
};

const tasks: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, "#F6F3FC");
  p.sans("Today", 8, 26, 9, { color: c.k }); p.round(72, 18, 20, 10.4, 5.2, blend(c.g, "#ffffff", 0.45)); p.sans("Team", 82, 24.7, 3.8, { color: c.k, align: "center" });
  p.clip((k) => k.roundRect(7, 35, 86, 46, 7), () => {
    p.rect(7, 35, 86, 46, c.k); p.disc(88, 38, 22, blend(c.k, c.g, 0.28)); p.sans("Sprint", 14, 48, 4.4, { color: c.g }); p.serif("6 of 9 done", 14, 61, 11.5, { color: "#fff" });
    p.round(14, 69, 72, 4, 2, alpha("#ffffff", 0.18)); p.round(14, 69, 48, 4, 2, c.p);
  });
  const list: [string, boolean][] = [["Design review", true], ["API integration", true], ["Fix login bug", false], ["Attendance report", false], ["Release build", false]];
  list.forEach(([t, done], i) => {
    const y = 88 + i * 20.6;
    p.round(7, y, 86, 17.6, 4.6, "#fff");
    if (done) { p.round(12.4, y + 5, 7.6, 7.6, 2.4, c.k); tick(p, 16.1, y + 8.9, 4, "#fff", 1); } else p.frame(12.8, y + 5.4, 6.8, 6.8, 2.2, 0.8, alpha(c.k, 0.4));
    p.sans(t, 25.5, y + 10.4, 4.7, { color: alpha(c.k, done ? 0.42 : 1) }); if (done) p.line([[25.5, y + 9], [25.5 + p.measure(t, 4.7, "sans"), y + 9]], 0.5, alpha(c.k, 0.42));
    p.disc(86, y + 8.8, 2, [c.g, c.p, ACCENT, c.g, c.p][i]);
  });
  tabs(p, h, "#fff", c.k, c.k);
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

const jobs: Draw = (p, h, c) => {
  p.rect(0, 0, 100, h, "#F4F6FD");
  p.sans("Placements", 8, 26, 8, { color: c.k }); p.disc(88, 23, 5.4, c.s);
  p.round(7, 34, 86, 13, 6.5, "#E2E7F8"); p.round(35.4, 35.4, 29.4, 10.2, 5.1, c.g);
  ["Companies", "Students", "Admins"].forEach((t, i) => p.sans(t, 21.4 + i * 28.6, 42, 3.8, { color: i === 1 ? "#fff" : alpha(c.k, 0.55), align: "center" }));
  const list: [string, string, string, boolean][] = [["Flutter developer", "F", c.s, false], ["UI designer", "U", "#F2B8B0", true], ["QA tester", "Q", "#F2C230", false]];
  list.forEach(([t, ch, col, applied], i) => {
    const y = 54 + i * 42;
    p.round(7, y, 86, 38.6, 6, "#fff"); p.round(12, y + 5, 12.6, 12.6, 3.6, col); p.sans(ch, 18.3, y + 13.6, 6.2, { color: c.k, align: "center" });
    p.sans(t, 29, y + 10.4, 5, { color: c.k }); bar(p, 29, y + 13.8, 26, "#D3DAEC"); bar(p, 12, y + 22, 40, "#E4E8F4"); bar(p, 12, y + 27, 31, "#E4E8F4");
    const w = applied ? 27 : 20; p.round(88 - w, y + 23.6, w, 10, 5, applied ? blend(c.g, "#ffffff", 0.86) : c.g); p.sans(applied ? "Applied" : "Apply", 88 - w / 2 + (applied ? 2.8 : 0), y + 30, 4, { color: applied ? c.g : "#fff", align: "center" }); if (applied) tick(p, 66.6, y + 28.8, 3, c.g, 0.8);
  });
  tabs(p, h, "#fff", c.k, c.g);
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

export const SCREENS: Record<Screen, Draw> = { shop, product, attendance, leads, tasks, reports, scan, balance, jobs, feed };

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
    const dim = ["leads", "scan", "balance"].includes(screen) ? "#ffffff" : PLATE_INK;
    s.round(35, 4.4, 30, 7.4, 3.7, "#000"); s.sans("9:41", 18, 10, 4.4, { color: dim, align: "center" }); s.frame(77.6, 6.2, 8.4, 4.4, 1.3, 0.6, dim); s.round(78.6, 7.2, 5, 2.4, 0.6, dim);
  }, 0, k));
  return h;
}
