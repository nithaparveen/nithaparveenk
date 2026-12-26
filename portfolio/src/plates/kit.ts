/** A small drawing kit for the plates. Everything is measured in plate units: a plate is 100 x 125. */

export type Ctx = CanvasRenderingContext2D;
export type Fill = string | CanvasGradient | CanvasPattern;
type Align = "left" | "center" | "right";

export const PLATE_INK = "#11100E";
export const PAPER = "#F3EFE6";

/* ----------------------------------------------------------------- colour */

type RGB = [number, number, number];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const hex = (c: RGB) => "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
export const blend = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return hex([0, 1, 2].map((i) => x[i] + (y[i] - x[i]) * t) as RGB); };
export const dark = (c: string, t: number) => blend(c, "#000000", t);
export const light = (c: string, t: number) => blend(c, "#ffffff", t);
export const alpha = (c: string, a: number) => `rgba(${rgb(c).join(",")},${a})`;
export const luma = (c: string) => { const [r, g, b] = rgb(c); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
/** Ink on a light colour, paper on a dark one. */
export const on = (c: string) => (luma(c) > 0.5 ? PLATE_INK : PAPER);

/* ------------------------------------------------------------------ fonts */

const fonts = { serif: "Georgia, serif", sans: "system-ui, sans-serif", mono: "monospace" };
export const setFonts = (f: typeof fonts) => void Object.assign(fonts, f);
/** The four faces the plates are set in; load them before painting. */
export const faces = () => [`400 40px ${fonts.serif}`, `italic 400 40px ${fonts.serif}`, `500 20px ${fonts.sans}`, `500 20px ${fonts.mono}`];

type TextStyle = { color?: Fill; align?: Align; italic?: boolean; weight?: number; ls?: number };

/** Draws in plate units on any canvas; `u` is the size of one unit in device pixels. */
export class Pen {
  constructor(public ctx: Ctx, public u: number) {}

  /* ---------------------------------------------------------------- shapes */
  rect(x: number, y: number, w: number, h: number, fill: Fill) { this.ctx.fillStyle = fill; this.ctx.fillRect(x, y, w, h); }
  round(x: number, y: number, w: number, h: number, r: number, fill: Fill) { this.ctx.beginPath(); this.ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); this.ctx.fillStyle = fill; this.ctx.fill(); }
  frame(x: number, y: number, w: number, h: number, r: number, width: number, stroke: Fill) { this.ctx.beginPath(); this.ctx.roundRect(x, y, w, h, r); this.ctx.lineWidth = width; this.ctx.strokeStyle = stroke; this.ctx.stroke(); }
  disc(x: number, y: number, r: number, fill: Fill) { this.ctx.beginPath(); this.ctx.arc(x, y, r, 0, Math.PI * 2); this.ctx.fillStyle = fill; this.ctx.fill(); }
  ring(x: number, y: number, r: number, width: number, stroke: Fill, from = 0, to = Math.PI * 2) { this.ctx.beginPath(); this.ctx.arc(x, y, r, from, to); this.ctx.lineWidth = width; this.ctx.strokeStyle = stroke; this.ctx.stroke(); }
  /** An open path through points, or any path drawn by a function. */
  line(points: number[][] | ((c: Ctx) => void), width: number, stroke: Fill, cap: CanvasLineCap = "round") {
    const c = this.ctx;
    c.beginPath();
    if (typeof points === "function") points(c); else points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.lineWidth = width; c.strokeStyle = stroke; c.lineCap = cap; c.lineJoin = "round"; c.stroke();
  }
  shape(path: number[][] | ((c: Ctx) => void), fill: Fill) {
    const c = this.ctx;
    c.beginPath();
    if (typeof path === "function") path(c); else { path.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }
    c.fillStyle = fill; c.fill();
  }

  /* ------------------------------------------------------------- gradients */
  linear(x0: number, y0: number, x1: number, y1: number, ...stops: string[]) { const g = this.ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }
  radial(x: number, y: number, r0: number, r1: number, ...stops: string[]) { const g = this.ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; }

  /* ----------------------------------------------------------------- state */
  /** Runs `draw` with the state saved, optionally moved, turned and scaled. */
  at(x: number, y: number, draw: () => void, turn = 0, scale = 1) { const c = this.ctx; c.save(); c.translate(x, y); if (turn) c.rotate(turn); if (scale !== 1) c.scale(scale, scale); draw(); c.restore(); }
  clip(path: (c: Ctx) => void, draw: () => void) { const c = this.ctx; c.save(); c.beginPath(); path(c); c.clip(); draw(); c.restore(); }
  /** Canvas shadows ignore the transform, so they are given in units and converted here. */
  shadow(blur: number, dx: number, dy: number, a: number, draw: () => void) {
    const c = this.ctx;
    c.save();
    c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur * this.u; c.shadowOffsetX = dx * this.u; c.shadowOffsetY = dy * this.u;
    draw();
    c.restore();
  }
  mode(op: GlobalCompositeOperation, draw: () => void) { const c = this.ctx; c.save(); c.globalCompositeOperation = op; draw(); c.restore(); }

  /* ------------------------------------------------------------------ type */
  private set(family: string, size: number, { italic, weight = 400, ls = 0 }: TextStyle) {
    const c = this.ctx, px = size * this.u;
    c.font = `${italic ? "italic " : ""}${weight} ${px}px ${family}`;
    const native = "letterSpacing" in c;
    if (native) c.letterSpacing = `${ls * px}px`;
    return { px, gap: native ? 0 : ls * px };
  }
  private width(text: string, family: string, size: number, style: TextStyle) {
    const c = this.ctx;
    c.save();
    const { gap } = this.set(family, size, style), w = (c.measureText(text).width + gap * text.length) / this.u;
    c.restore();
    return w;
  }
  private write(text: string, x: number, y: number, family: string, size: number, style: TextStyle) {
    const c = this.ctx, { color = PLATE_INK, align = "left" } = style;
    c.save();
    // set type at its real pixel size: tiny font sizes under a scale are rounded by some browsers
    c.translate(x, y); c.scale(1 / this.u, 1 / this.u);
    const { px, gap } = this.set(family, size, style);
    c.fillStyle = color; c.textBaseline = "alphabetic";
    if (!gap) { c.textAlign = align; c.fillText(text, align === "right" ? (style.ls ?? 0) * px : 0, 0); }
    else {
      // no canvas letter-spacing here: place the letters one by one, keeping the kerning
      c.textAlign = "left";
      const total = c.measureText(text).width + gap * (text.length - 1), start = align === "right" ? -total : align === "center" ? -total / 2 : 0;
      [...text].forEach((ch, i, all) => c.fillText(ch, start + c.measureText(all.slice(0, i + 1).join("")).width - c.measureText(ch).width + gap * i, 0));
    }
    c.restore();
  }
  serif(text: string, x: number, y: number, size: number, style: TextStyle = {}) { this.write(text, x, y, fonts.serif, size, { ls: -0.02, ...style }); }
  sans(text: string, x: number, y: number, size: number, style: TextStyle = {}) { this.write(text, x, y, fonts.sans, size, { weight: 500, ls: -0.01, ...style }); }
  mono(text: string, x: number, y: number, style: TextStyle & { size?: number } = {}) { this.write(text.toUpperCase(), x, y, fonts.mono, style.size ?? 2.3, { weight: 500, ls: 0.08, ...style }); }
  code(text: string, x: number, y: number, size: number, style: TextStyle = {}) { this.write(text, x, y, fonts.mono, size, { weight: 500, ls: 0, ...style }); }
  /** The serif size that gives `text` this width. */
  fit(text: string, width: number, style: TextStyle = {}) { return (10 * width) / this.width(text, fonts.serif, 10, { ls: -0.02, ...style }); }
  /** Sets `text` so that its ink, not its metrics, fills a box around (cx, cy). */
  glyph(text: string, cx: number, cy: number, w: number, h: number, style: TextStyle = {}) {
    const c = this.ctx;
    c.save();
    this.set(fonts.serif, 40, { ls: -0.02, ...style });
    const m = c.measureText(text), iw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, ih = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    c.restore();
    const k = Math.min((w * this.u) / iw, (h * this.u) / ih) / this.u; // plate units per measured pixel
    this.serif(text, cx - (iw / 2 - m.actualBoundingBoxLeft) * k, cy + (ih / 2 - m.actualBoundingBoxDescent) * k, 40 * this.u * k, { ...style, align: "left" });
  }
  measure(text: string, size: number, face: "serif" | "sans" | "code", style: TextStyle = {}) { const f = face === "code" ? fonts.mono : fonts[face]; return this.width(text, f, size, { weight: face === "serif" ? 400 : 500, ls: face === "serif" ? -0.02 : face === "sans" ? -0.01 : 0, ...style }); }
}

/** Deterministic pseudo-random numbers, so a plate is the same on the globe and on its page. */
export const seeded = (seed: number) => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
