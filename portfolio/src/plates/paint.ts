/** Paints plates: one on any canvas, or all of them on the atlas the globe is textured with. */
import portraitFile from "@/assets/portrait.webp";
import { ACCENT, ENTRIES, PER, PLATES, entryLabel } from "@/content/site";
import { mono, sans, serif } from "@/fonts";
import { faces, Pen, setFonts, type Ctx } from "./kit";
import { TEMPLATES } from "./templates";

export const COLS = 8;
export const ROWS = Math.ceil(PLATES / COLS);

let portrait: HTMLImageElement | null = null;
let ready: Promise<void> | null = null;

/** Loads the four faces and the portrait, once. Plates are only painted after this. */
export function preparePlates() {
  ready ??= (async () => {
    setFonts({ serif: serif.style.fontFamily, sans: sans.style.fontFamily, mono: mono.style.fontFamily });
    const image = new Image();
    image.src = portraitFile.src;
    await Promise.all([
      ...faces().map((face) => document.fonts.load(face)),
      image.decode().then(() => void (portrait = image), () => {}), // without it the plate shows her glasses
    ]);
  })();
  return ready;
}

/** A 128 px tile of black or white pixels, 0 to 7 % alpha. */
let grain: HTMLCanvasElement | null = null;
function grainTile() {
  if (grain) return grain;
  grain = document.createElement("canvas");
  grain.width = grain.height = 128;
  const c = grain.getContext("2d")!, d = c.createImageData(128, 128);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() * 18; }
  c.putImageData(d, 0, 0);
  return grain;
}

/** Draws plate `n` (0..3) of an entry with its top left corner at (x, y), `width` device pixels wide. */
export function drawPlate(ctx: Ctx, entry: number, n: number, x: number, y: number, width: number) {
  const e = ENTRIES[entry], u = width / 100, height = 125 * u, hue = (c: string) => (c === "A" ? ACCENT : c);
  const { g, k, p, s } = e.colours;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, width, height); ctx.clip();
  ctx.save();
  ctx.translate(x, y); ctx.scale(u, u);
  TEMPLATES[e.plates[n].t](new Pen(ctx, u), { e, i: entry, n, spec: e.plates[n], c: { g: hue(g), k: hue(k), p: hue(p), s: hue(s) }, no: entryLabel(entry), portrait });
  const v = ctx.createRadialGradient(50, 62.5, 40, 50, 62.5, 92);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.13)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, 100, 125);
  ctx.restore();
  ctx.fillStyle = ctx.createPattern(grainTile(), "repeat")!;
  ctx.fillRect(x, y, width, height);
  ctx.restore();
}

/** Paints the whole atlas, eight plates at a time, letting the page breathe in between. */
export async function paintAtlas(canvas: HTMLCanvasElement, cell: number, onProgress?: (painted: number) => void) {
  canvas.width = COLS * cell; canvas.height = ROWS * cell * 1.25;
  const ctx = canvas.getContext("2d", { alpha: false })!;
  for (let id = 0; id < PLATES; id++) {
    drawPlate(ctx, Math.floor(id / PER), id % PER, (id % COLS) * cell, Math.floor(id / COLS) * cell * 1.25, cell);
    if (id % 8 === 7) { onProgress?.(id + 1); await new Promise((r) => setTimeout(r)); }
  }
}
