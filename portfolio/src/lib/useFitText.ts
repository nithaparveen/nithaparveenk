import { useLayoutEffect, type RefObject } from "react";

/**
 * Fits one line of type to the exact width of its parent, whatever the words are, up to `max()` pixels.
 * The element is an inline-block with white-space: nowrap; the size is also given to the parent as --fit.
 */
export function useFitText(ref: RefObject<HTMLElement | null>, max: () => number) {
  useLayoutEffect(() => {
    const el = ref.current, parent = el?.parentElement;
    if (!el || !parent) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const natural = el.getBoundingClientRect().width; // width of the line at 100px
      if (!natural) return;
      const size = `${Math.max(12, Math.min(max(), (100 * parent.clientWidth) / natural))}px`;
      el.style.fontSize = size;
      parent.style.setProperty("--fit", size);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => { observer.disconnect(); window.removeEventListener("resize", fit); };
  }, [ref, max]);
}
