import Lenis from "lenis";
import { useLayoutEffect } from "react";
import type { Mode } from "@/lib/mode";
import { PLATES } from "@/content/site";
import { THEME } from "@/content/theme";
import { START } from "@/scene/plane";
import { S, measure, on, updateProgress } from "@/scene/state";
import { ScrollTrigger, SplitText, gsap } from "./gsap";
import { setLenis } from "./scroll";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const FADES = (["bg", "fg", "muted", "accent"] as const).map((name) => ({ name: `--${name}`, day: rgb(THEME.day[name]), night: rgb(THEME.night[name]) }));

/** Day to night: only the four root colours change. */
function themePainter() {
  const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
  let last = -1;
  const paint = () => {
    const t = Math.round(S.theme * 256) / 256;
    if (t === last) return;
    last = t;
    for (const { name, day, night } of FADES) root.style.setProperty(name, `rgb(${day.map((d, i) => Math.round(d + (night[i] - d) * t)).join(" ")})`);
    root.style.setProperty("--night", String(t));
    meta?.setAttribute("content", t > 0.5 ? THEME.night.bg : THEME.day.bg);
  };
  const clear = () => { for (const name of [...FADES.map((f) => f.name), "--night"]) root.style.removeProperty(name); };
  return { paint, clear };
}

/** The type arrives while the globe rises and is dealt its plates. The globe waits for its own first frames. */
function intro(withGlobe: boolean) {
  const root = document.documentElement, count = document.querySelector("[data-count]"), t0 = performance.now();
  let globeReady = !withGlobe, begun = false;
  const n = { v: 0 };
  gsap.to(n, { v: PLATES, duration: 0.6, ease: "power1.in", onUpdate: () => { if (count) count.textContent = String(Math.round(n.v)).padStart(2, "0"); } });
  const globe = () => { gsap.to(S, { intro: 1, duration: 1.9, ease: "power3.out" }); gsap.to(S, { deal: 1, duration: 1.3, ease: "power1.out" }); };
  const begin = () => {
    if (begun) return;
    begun = true;
    if (globeReady) globe();
    root.classList.add("ready");
    gsap.timeline()
      .fromTo("[data-loader]", { display: "grid", opacity: 1, y: 0 }, { opacity: 0, y: -12, duration: 0.35, ease: "power2.in" }, 0)
      .set("[data-loader]", { display: "none" })
      .from('[data-in="name"]', { yPercent: 112, duration: 1.3, ease: "power4.out" }, 0.2)
      .from('[data-in="nav"]', { opacity: 0, y: -10, duration: 0.7, ease: "power3.out", stagger: 0.06 }, 0.8)
      .from('[data-in="soft"]', { opacity: 0, y: 14, duration: 0.7, ease: "power3.out", stagger: 0.07 }, 0.95);
  };
  gsap.delayedCall(0.6, () => { if (globeReady) begin(); });
  gsap.delayedCall(1, begin);
  return on("ready", () => {
    if (globeReady) return;
    globeReady = true;
    if (begun) globe();
    else if (performance.now() - t0 > 600) begin();
  });
}

/** The pinned hero: the name leaves, the statement lights up word by word. The timeline is one unit long. */
function hero() {
  const words = SplitText.create("[data-statement]", { type: "words", tag: "span", aria: "none" }).words;
  gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#top", start: "top top", end: "bottom bottom", scrub: true } })
    .to('[data-out="name"]', { yPercent: -116, duration: 0.2, ease: "power2.in" }, 0.02)
    .to('[data-out="fade"]', { opacity: 0, y: -12, duration: 0.12, stagger: 0.015 }, 0.02)
    .to("[data-approach]", { opacity: 1, duration: 0.05 }, 0.19)
    .from("[data-approach-label]", { y: 14, duration: 0.05, ease: "power2.out" }, 0.19)
    .fromTo(words, { opacity: 0.13 }, { opacity: 1, duration: 0.09, stagger: { amount: 0.54 } }, 0.24)
    .set({}, {}, 1);
}

/** Past a third of the first screen the role in the bar gives way to the name. */
function nav() {
  gsap.set("[data-name]", { y: 0, yPercent: 110 });
  const swap = gsap.timeline({ paused: true, defaults: { duration: 0.7, ease: "expo.out" } })
    .to("[data-role]", { yPercent: -110 }, 0)
    .to("[data-name]", { yPercent: 0 }, 0);
  ScrollTrigger.create({ start: () => window.innerHeight * 0.3, onEnter: () => swap.play(), onLeaveBack: () => swap.reverse() });
}

/** Everything that arrives once, as it comes into view. */
function reveals() {
  const each = (kind: string, fn: (el: HTMLElement) => void) => gsap.utils.toArray<HTMLElement>(`[data-reveal="${kind}"]`).forEach(fn);
  const at = (trigger: HTMLElement, start: string, onEnter?: () => void) => ({ trigger, start, once: true, onEnter });

  each("lines", (el) => {
    let seen = false; // a line break that moves on resize must not play the entrance again
    SplitText.create(el, {
      type: "lines", mask: "lines", linesClass: "line", tag: "span", autoSplit: true, aria: "none",
      onSplit: ({ lines }) => (seen ? undefined : gsap.from(lines, { yPercent: 110, duration: 0.95, ease: "expo.out", stagger: 0.09, scrollTrigger: at(el, "top 90%", () => { seen = true; }) })),
    });
  });
  each("fade", (el) => void gsap.from(el, { opacity: 0, y: 26, duration: 0.9, ease: "power3.out", scrollTrigger: at(el, "top 92%") }));
  each("rows", (el) => void gsap.timeline({ scrollTrigger: at(el, "top 92%") })
    .from(el, { opacity: 0, duration: 0.6, ease: "power3.out" }, 0)
    .from(el.children, { y: 26, duration: 0.8, ease: "power3.out", stagger: 0.03 }, 0));
  each("kinds", (el) => void gsap.timeline({ scrollTrigger: at(el, "top 88%") })
    .from(el.querySelectorAll("[data-rule]"), { scaleX: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }, 0)
    .from(el.querySelectorAll("[data-kind-name]"), { yPercent: 50, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.1 }, 0));

  gsap.fromTo("[data-tools]", { xPercent: 1 }, { xPercent: -16, ease: "none", scrollTrigger: { trigger: "[data-tools]", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.fromTo("[data-footer-name]", { yPercent: 70 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: true } });
}

/** Smooth scroll, the intro and every scroll-driven change. With reduced motion it only resets the shared state. */
export function usePageMotion(mode: Mode) {
  useLayoutEffect(() => {
    const still = mode === "still" || mode === "plain", root = document.documentElement;
    const arrived = still || window.scrollY > 40 || root.classList.contains("ready"); // reloaded half way down: no intro
    Object.assign(S, { reduced: still, theme: 0, focus: -1, open: 0, openCell: null, paused: false, user: { ...START }, userT: { ...START }, fling: { x: 0, y: 0 }, intro: arrived ? 1 : 0, deal: arrived ? 1 : 0 });
    Object.assign(S.p, { hero: 0, toWall: 0, work: 0, toIndex: 0, index: 0, set: 0, rise: 0 });
    if (arrived) root.classList.add("ready");
    if (still) return;

    const lenis = new Lenis({ lerp: 0.11, anchors: true }), theme = themePainter();
    setLenis(lenis);
    const tick = (seconds: number) => { lenis.raf(seconds * 1000); ScrollTrigger.update(); updateProgress(); theme.paint(); };
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(tick);

    let off = () => {};
    const context = gsap.context(() => { hero(); nav(); reveals(); if (!arrived) off = intro(mode === "full"); });

    // the page grows when the fonts arrive, a line wraps or the window changes: measure it again
    let timer: ReturnType<typeof setTimeout>;
    const grown = new ResizeObserver(() => { measure(); clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 160); });
    measure();
    grown.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      grown.disconnect();
      clearTimeout(timer);
      off();
      context.revert();
      gsap.ticker.remove(tick);
      theme.clear();
      setLenis(null);
      lenis.destroy();
    };
  }, [mode]);
}
