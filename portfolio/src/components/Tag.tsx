"use client";
import { useEffect, useRef, useState } from "react";
import { ENTRIES, entryMeta, no } from "@/content/site";
import { gsap } from "@/motion/gsap";
import { S, on } from "@/scene/state";

/** Follows the pointer over the globe and names the plate under it. */
export function Tag() {
  const ref = useRef<HTMLDivElement>(null), [entry, setEntry] = useState(0);
  useEffect(() => {
    const el = ref.current!, at = { x: 0, y: 0 };
    let shown = false;
    const off = on("hover", (next) => {
      if (next >= 0) setEntry(next);
      if (next >= 0 && !shown) { at.x = S.mouse.x; at.y = S.mouse.y; } // arrive where the pointer is, not from the last place
      shown = next >= 0;
      gsap.to(el, { opacity: shown ? 1 : 0, duration: 0.25, ease: "power2.out", overwrite: true });
    });
    const follow = (_: number, ms: number) => {
      const k = 1 - 0.75 ** (ms / (1000 / 60)); // a quarter of the way each frame at 60 fps
      at.x += (S.mouse.x - at.x) * k; at.y += (S.mouse.y - at.y) * k;
      const x = Math.min(at.x + 18, window.innerWidth - el.offsetWidth - 10), y = Math.min(at.y + 20, window.innerHeight - el.offsetHeight - 10);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    gsap.ticker.add(follow);
    return () => { off(); gsap.ticker.remove(follow); };
  }, []);
  const e = ENTRIES[entry];
  return <div className="tag label" ref={ref} aria-hidden="true"><i /><span>{e.type === "project" ? `${no(entry)} — ${e.title}` : e.label}</span><span>{entryMeta(e)}</span></div>;
}
