/** The endless plane of plates, before it is wrapped on the globe. No three.js here: the page uses it too. */
import { ENTRIES, PER, PLATES } from "@/content/site";
import { S, type Cell, type Found } from "./state";

export const PX = 1.22, PY = 1.47; // pitch of the plates, plane units (a plate is 1 x 1.25)

export const mod = (n: number, m: number) => ((n % m) + m) % m;
const shift = (J: number) => mod(J, 2) * 0.5 * PX; // odd rows are shifted half a pitch

/** How near the closest copy of a plate is, when each row starts `step` plates after the one below it. */
const spread = (step: number) => {
  let near = PLATES * PX;
  for (let J = 1; J * PY < near; J++) for (const from of [0, 1]) {
    const x = mod(-step * J, PLATES) * PX + shift(from + J) - shift(from);
    near = Math.min(near, Math.hypot(x, J * PY), Math.hypot(x - PLATES * PX, J * PY));
  }
  return near;
};
/**
 * Plate id = (I + STEP J) mod PLATES. The step that keeps the copies of a plate farthest apart, whatever the number of projects.
 * Only odd steps: with an even one the key screens of the projects would stand in columns.
 */
export const STEP = Array.from({ length: PLATES >> 1 }, (_, i) => i).filter((i) => i > PER + 1 && i % 2).reduce((a, b) => (spread(b) > spread(a) + 1e-9 ? b : a));

/** The portrait: the first plate of the last entry. */
export const PORTRAIT = (ENTRIES.length - 1) * PER;
/** Where the plane starts: the portrait in the front row of the first screen, one plate right of the middle. */
export const START = { x: mod(PORTRAIT + 2 * STEP - 1, PLATES) * PX, y: 0 };

/** The plate nearest to a point of the endless plane. */
export function nearest(X: number, Y: number): Found {
  const J = Math.round(Y / PY), I = Math.round((X - shift(J)) / PX);
  return { I, J, id: mod(I + STEP * J, PLATES) };
}
/** The plate at a point of the endless plane, or null between plates. */
export function cellAt(X: number, Y: number): Found | null {
  const cell = nearest(X, Y);
  return Math.abs(X - shift(cell.J) - cell.I * PX) > 0.5 || Math.abs(Y - cell.J * PY) > 0.625 ? null : cell;
}
/** Slides the plane so that a plate sits exactly on the apex (the flight into a plate starts with this). */
export function centreOn(cell: Cell) {
  S.userT.x = cell.I * PX + shift(cell.J) - S.scroll.x; S.userT.y = cell.J * PY - S.scroll.y;
  S.fling.x = S.fling.y = 0; S.follow = 7;
}
/** Lights the plates of an entry and slides the plane so that one of them sits on the apex; -1 lights them all again. */
export function focusOn(entry: number) {
  S.focus = entry;
  if (entry < 0) return;
  const want = entry * PER + 1, cx = S.user.x + S.scroll.x, cy = S.user.y + S.scroll.y, Jc = Math.round(cy / PY);
  let best = { X: cx, Y: cy }, bd = Infinity;
  for (let J = Jc - PLATES / 2; J <= Jc + PLATES / 2; J++) {
    const bx = shift(J), base = mod(want - STEP * J, PLATES);
    const I = base + PLATES * Math.round(((cx - bx) / PX - base) / PLATES);
    const X = I * PX + bx, Y = J * PY, dist = Math.hypot(X - cx, Y - cy);
    if (dist < bd) { bd = dist; best = { X, Y }; }
  }
  S.userT.x = best.X - S.scroll.x; S.userT.y = best.Y - S.scroll.y;
  S.fling.x = S.fling.y = 0; S.follow = 4.5;
}
