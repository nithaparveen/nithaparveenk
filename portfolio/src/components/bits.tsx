"use client";
/** Small shared pieces: rich text, plates in the page, the glasses mark, the clock. */
import { Fragment, useEffect, useRef, type HTMLAttributes } from "react";
import { CITY, ENTRIES, TIMEZONE, entryLabel } from "@/content/site";
import { drawPlate, preparePlates } from "@/plates/paint";

/** Sets *phrases between asterisks* in italics, and starts a new line at every line break. */
export const Rich = ({ text }: { text: string }) =>
  text.split(/(\*[^*]+\*|\n)/).map((part, i) => (part === "\n" ? <br key={i} /> : part.startsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : <Fragment key={i}>{part}</Fragment>));

/** Copy that the motion layer splits into lines or words. After that its insides are no longer React's: a new text gets a new element. */
export function Split({ as: Tag = "h2", text, ...rest }: { as?: "h2" | "p"; text: string } & HTMLAttributes<HTMLElement>) {
  return <Tag key={text} {...rest}><Rich text={text} /></Tag>;
}

/** One plate, painted when it comes near the screen. `width` is in CSS pixels, or in canvas pixels when `exact`. */
export function Plate({ entry, n = 0, width, exact = false, label }: { entry: number; n?: number; width: number; exact?: boolean; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const near = new IntersectionObserver((seen) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      near.disconnect();
      preparePlates().then(() => {
        const ctx = live && el.getContext("2d", { alpha: false });
        if (!ctx) return;
        const px = Math.round(exact ? width : width * Math.min(2, window.devicePixelRatio));
        el.width = px; el.height = px * 1.25;
        drawPlate(ctx, entry, n, 0, 0, px);
      });
    }, { rootMargin: "500px" });
    near.observe(el);
    return () => { live = false; near.disconnect(); };
  }, [entry, n, width, exact]);
  return <canvas ref={ref} width={4} height={5} role="img" aria-label={label ?? `${ENTRIES[entry].title}, plate ${n + 1}: ${ENTRIES[entry].plates[n].name}`} />;
}

/** "03 / 10", from "No. 03" */
export const position = (entry: number, total: number) => `${entryLabel(entry)} / ${total}`;

/** The round glasses of the first portfolio. */
export const Glasses = () => (
  <svg viewBox="0 228 800 344" fill="none" stroke="currentColor" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="193.5" cy="400" r="153" /><circle cx="606.5" cy="400" r="153" />
    <path d="M354 376l46-22 46 22" />
    <path d="M20 400h12M768 400h12" strokeWidth="40" />
  </svg>
);

/** The time where Nitha works, written straight to the DOM once a second. */
export function Clock() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { timeZone: TIMEZONE, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
    const tick = () => { if (ref.current) ref.current.textContent = format.format(new Date()); };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return <>{CITY} <span ref={ref}>00:00:00</span></>;
}
