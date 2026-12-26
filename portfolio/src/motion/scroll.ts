import type Lenis from "lenis";

let lenis: Lenis | null = null;
export const setLenis = (next: Lenis | null) => { lenis = next; };

/** The page's scroll, smooth or not: without Lenis (reduced motion) it falls back to the browser. */
export const scroller = {
  stop: () => lenis?.stop(),
  start: () => lenis?.start(),
  to: (target: string) => (lenis ? lenis.scrollTo(target) : document.querySelector(target)?.scrollIntoView()),
};
