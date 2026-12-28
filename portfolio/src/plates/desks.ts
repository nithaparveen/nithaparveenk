/**
 * Web apps drawn for the browser plates, one per portal, from what each of them does.
 * They are illustrations, not screenshots. A page is 100 units wide and `h` high.
 */
import { ACCENT, type Desk } from "@/content/site";
import { alpha, blend, light, on, PAPER, Pen, PLATE_INK, type Fill } from "./kit";
import { arrow, bar, sum, type Draw, type Tone } from "./screens";

const GREY = "#7C827E";

/** The menu on the left: a name and the parts of the portal, one of them open. */
const menu = (p: Pen, h: number, w: number, bg: string, name: string, parts: string[], open: number) => {
  p.rect(0, 0, w, h, bg); p.serif(name, 3.4, 8.8, Math.min(6.4, p.fit(name, w - 6.8)), { color: PAPER });
  const size = Math.min(2.5, ...parts.map((t) => (w - 10) / p.measure(t, 1, "sans"))); // the longest word stays inside its bar
  parts.forEach((t, i) => {
    const y = 16.4 + i * 6, hot = i === open;
    if (hot) p.round(1.8, y - 3.7, w - 3.6, 5.6, 1.5, alpha(PAPER, 0.18));
    p.round(3.6, y - 1.8, 1.8, 1.8, 0.5, alpha(PAPER, hot ? 1 : 0.5)); p.sans(t, 7, y, size, { color: alpha(PAPER, hot ? 1 : 0.66) });
  });
};
const chip = (p: Pen, text: string, x: number, y: number, col: string) => { const w = p.measure(text, 2.1, "sans") + 3; p.round(x, y - 2.6, w, 3.8, 1.9, blend(col, "#ffffff", 0.82)); p.sans(text, x + w / 2, y, 2.1, { color: blend(col, "#000000", 0.25), align: "center" }); };
/** A person: head and shoulders in a disc. */
export const face = (p: Pen, x: number, y: number, r: number, bg: string, ink: string) => { p.disc(x, y, r, bg); p.disc(x, y - r * 0.26, r * 0.34, ink); p.clip((c) => c.arc(x, y, r, 0, 7), () => p.disc(x, y + r * 1.02, r * 0.76, ink)); };

/** The HR portal: the day's attendance. */
const people: Draw = (p, h, c) => {
  const x0 = 25;
  p.rect(0, 0, 100, h, "#F3F6F0"); menu(p, h, 21, c.s, "HRM", ["Dashboard", "Attendance", "Leave", "Payroll", "Documents", "Vehicles", "Assets", "Reports"], 1);
  p.serif("Attendance", x0, 10.4, 7.6, { color: c.k });
  [["Present", "96", c.s], ["On leave", "8", "#D9A21B"], ["Late", "3", ACCENT]].forEach(([t, v, col], i) => {
    const x = x0 + i * 15.4; p.round(x, 14.6, 14, 14.4, 1.8, "#fff"); p.disc(x + 2.9, 18.6, 0.9, col); p.sans(t, x + 4.6, 19.4, 2.2, { color: GREY }); p.serif(v, x + 2.2, 27, 7.4, { color: c.k });
  });
  p.round(x0, 31.6, 71, h, 1.8, "#fff");
  [["Name", 3], ["In", 23.4], ["Status", 34]].forEach(([t, x]) => p.sans(t as string, x0 + (x as number), 36, 2.1, { color: GREY }));
  const rows: [string, number, string, string, string][] = [["#F2C230", 12, "08:52", "Present", c.s], ["#9CC4E4", 9, "08:58", "Present", c.s], ["#F2B8B0", 13, "09:20", "Late", ACCENT], ["#B9A8E0", 10, "—", "On leave", "#D9A21B"], ["#A9B8A0", 12, "08:47", "Present", c.s], ["#F2994A", 8, "09:00", "Present", c.s]];
  rows.forEach(([av, w, time, status, col], i) => {
    const y = 41.6 + i * 6.2; p.rect(x0, y - 3.4, 71, 0.2, "#E2E8DE"); face(p, x0 + 4.4, y, 2, av, alpha(PLATE_INK, 0.8)); bar(p, x0 + 7.8, y - 0.7, w, alpha(c.k, 0.6), 1.5); p.code(time, x0 + 23.4, y + 0.8, 2.3, { color: c.k }); chip(p, status, x0 + 34, y + 0.9, col);
  });
};

/** The launcher: one door to five apps. */
const launcher: Draw = (p, h, c) => {
  const blue = "#2F44E0", cream = "#FCF4DE";
  p.rect(0, 0, 100, h, p.linear(0, 0, 100, h, "#DDE2FA", "#F6F7FE", "#EEF1FD"));
  [["#D0574A", -0.4], ["#F7D23E", 1.7], [blue, 3.8]].forEach(([col, a]) => p.line((k) => k.arc(8, 8.4, 2.5, a as number, (a as number) + 1.4), 1.3, col as string)); p.sans("UPC Workspace", 13, 9.6, 3.7, { color: c.k }); face(p, 91, 8.4, 3.2, c.p, c.k);
  p.sans("Five apps,", 6, 24.6, 9, { color: c.k }); p.sans("one front door", 6, 34.2, 9, { color: blue });
  const icon = (x: number, y: number, bg: Fill) => p.round(x, y, 9.6, 9.6, 2.4, bg);
  p.shadow(3, 0, 1, 0.2, () => p.round(6, 39.6, 88, 16.4, 3.4, c.k)); icon(9.6, 43, "#fff"); [[-2.5, "#7FA2F0"], [2.5, "#7FA2F0"], [0, blue]].forEach(([d, col]) => { const x = 14.4 + (d as number), y = d ? 47 : 47.6; p.disc(x, y - 0.9, 1.1, col as string); p.round(x - 1.7, y + 0.6, 3.4, 2.7, 1.4, col as string); });
  p.sans("HRM", 23, 47.4, 4.6, { color: "#fff" }); bar(p, 23, 50, 33, alpha("#ffffff", 0.36), 1.4); p.round(72, 43.8, 18, 8, 4, c.p); p.sans("Open", 81, 49, 3.2, { color: c.k, align: "center" });
  const tiles: [string, string, (x: number, y: number) => void, (x: number, y: number) => void][] = [
    ["Cashflow", cream, (x, y) => { [3.4, 5.4, 4.4].forEach((v, i) => p.round(x + 1.9 + i * 2.1, y + 7.6 - v, 1.5, v, 0.5, ["#37B78A", blue, c.p][i])); }, (x, y) => { [4, 7, 5.4, 9, 7.6, 11].forEach((v, i) => p.round(x + i * 2.6, y + 11 - v, 1.8, v, 0.5, i === 5 ? blue : alpha(blue, 0.3))); }],
    ["Profit Tracker", "#fff", (x, y) => { p.line([[x + 1.9, y + 7], [x + 4, y + 4.8], [x + 5.4, y + 5.8], [x + 7.8, y + 2.7]], 0.9, "#37B78A"); }, (x, y) => { p.line([[x, y + 9.6], [x + 4, y + 7], [x + 7, y + 8], [x + 11, y + 3], [x + 15, y + 1]], 0.9, "#37B78A"); }],
    ["QuoteFlow", "#fff", (x, y) => { p.round(x + 2.4, y + 1.8, 4.8, 6, 0.8, alpha(blue, 0.2)); [0, 1.4, 2.8].forEach((d) => p.rect(x + 3.3, y + 3.1 + d, 3, 0.5, blue)); }, (x, y) => { [0, 4, 8].forEach((d, i) => { p.round(x, y + d, 15, 2.8, 1.4, alpha(blue, 0.14)); p.round(x, y + d, [12, 8, 5][i], 2.8, 1.4, i ? alpha(blue, 0.45) : blue); }); }],
    ["MPS", cream, (x, y) => { p.round(x + 1.9, y + 3.6, 5.8, 3.2, 0.7, c.k); p.rect(x + 2.9, y + 1.9, 3.8, 1.7, "#9CB2F2"); p.rect(x + 2.9, y + 5.6, 3.8, 2.4, "#fff"); p.rect(x + 2.9, y + 5.6, 3.8, 0.4, c.p); }, (x, y) => { for (let i = 0; i < 12; i++) p.disc(x + 1.4 + (i % 4) * 4, y + 1.6 + Math.floor(i / 4) * 3.9, 1.2, i === 9 ? c.p : "#37B78A"); }],
  ];
  tiles.forEach(([name, bg, draw, widget], i) => {
    const x = 6 + (i % 2) * 45, y = 59 + Math.floor(i / 2) * 21.6; p.shadow(3, 0, 1, 0.12, () => p.round(x, y, 43, 19.6, 3.4, bg)); icon(x + 3.4, y + 2.8, bg === "#fff" ? "#EDF0FD" : "#fff"); draw(x + 3.4, y + 2.8); widget(x + 23.6, y + 2.4);
    p.sans(name, x + 3.6, y + 16.8, 3.6, { color: c.k }); p.line([[x + 34.6, y + 15.7], [x + 38.8, y + 15.7]], 0.55, blue); p.line([[x + 37.3, y + 14.2], [x + 38.8, y + 15.7], [x + 37.3, y + 17.2]], 0.55, blue);
  });
};

/** The cash flow dashboard: what is due, what came in, and the cheques to come. */
const payables: Draw = (p, h, c) => {
  const x0 = 24, inn = "#2A9D75", out = c.p;
  p.rect(0, 0, 100, h, "#F5F8F6"); menu(p, h, 20, c.k, "Arizone CMS", ["Overview", "Payables", "Cheques", "Loans", "Collections", "Suppliers", "Reports"], 1);
  p.serif("Payables", x0, 10.4, 7.6, { color: c.k });
  [["Going out", "14,200", out], ["Coming in", "18,650", inn]].forEach(([t, v, col], i) => {
    const x = x0 + i * 24; p.round(x, 14.6, 22.4, 15, 1.8, "#fff"); p.round(x + 2, 17, 4, 4, 1.2, blend(col, "#ffffff", 0.8)); arrow(p, x + 4, 19, 2.2, col, i === 1, 0.6); p.sans(t, x + 7.4, 19.9, 2.4, { color: GREY }); sum(p, v, x + 2.2, 27.4, 6, c.k);
  });
  p.round(x0, 32, 46.4, 19, 1.8, "#fff"); [[6, 9], [9, 7], [5, 11], [11, 8], [7, 12], [10, 13]].forEach(([a, b], i) => { const x = x0 + 3 + i * 7.2; p.round(x, 48.6 - a, 2.4, a, 0.6, out); p.round(x + 2.8, 48.6 - b, 2.4, b, 0.6, inn); });
  p.round(x0, 53.4, 72, h, 1.8, "#fff");
  const rows: [number, string, string][] = [[13, "Approved", inn], [10, "Scheduled", "#3C6FD1"], [14, "Due", out], [11, "Approved", inn]];
  rows.forEach(([w, status, col], i) => { const y = 57.6 + i * 6; if (i) p.rect(x0, y - 3.2, 72, 0.2, "#E1E9E5"); p.round(x0 + 2.4, y - 1.8, 3.6, 3.6, 1, light(c.g, 0.4)); bar(p, x0 + 8, y - 0.7, w, alpha(c.k, 0.6), 1.5); chip(p, status, x0 + 26, y + 0.9, col); });
};

const DESKS: Record<Desk, [title: string, draw: Draw]> = { people: ["Admin portal", people], launcher: ["www.upcworkspace.com", launcher], payables: ["Web dashboard", payables] };

/** A browser window `w` by `h` with its top left corner at (0, 0). */
export function drawWindow(p: Pen, w: number, h: number, desk: Desk, c: Tone) {
  const k = w / 100, top = 5.4, [title, draw] = DESKS[desk];
  const s = new Pen(p.ctx, p.u * k); // a pen measured in page units
  p.shadow(w * 0.085, w * 0.012, w * 0.045, on(c.g) === PLATE_INK ? 0.34 : 0.46, () => p.round(0, 0, w, h, w * 0.022, "#fff"));
  p.clip((x) => x.roundRect(0, 0, w, h, w * 0.022), () => p.at(0, 0, () => {
    s.rect(0, 0, 100, top, "#E8E4DA"); ["#D0574A", "#E9B949", "#6FAE86"].forEach((col, i) => s.disc(3.2 + i * 2.7, top / 2, 0.85, col));
    s.round(29, 1.05, 42, 3.3, 1.65, "#F8F6F0"); s.sans(title, 50, 3.45, 2.1, { color: "#6E695E", align: "center" });
    s.at(0, top, () => draw(s, h / k - top, c));
  }, 0, k));
}
