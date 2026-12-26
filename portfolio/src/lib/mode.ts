import { useSyncExternalStore } from "react";

/** full: motion and WebGL. flat: motion, no WebGL. still: reduced motion. plain: reduced motion, no WebGL. */
export type Mode = "full" | "flat" | "still" | "plain";

const QUERY = "(prefers-reduced-motion: reduce)";
const root = () => document.documentElement.dataset;
const read = (): Mode => {
  const gl = root().gl !== "off";
  return matchMedia(QUERY).matches ? (gl ? "still" : "plain") : gl ? "full" : "flat";
};
const subscribe = (changed: () => void) => {
  const media = matchMedia(QUERY);
  const update = () => { root().motion = media.matches ? "reduced" : "full"; changed(); };
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
};
/** The page is prerendered as "full"; the inline script in the layout has already styled it for the real mode. */
export const useMode = () => useSyncExternalStore(subscribe, read, () => "full" as Mode);
