"use client";
import { ArrowDown, Move } from "lucide-react";
import { useEffect, useRef } from "react";
import { BRAND, COPY, PER, PLATES } from "@/content/site";
import { THEME } from "@/content/theme";
import type { Mode } from "@/lib/mode";
import { useFitText } from "@/lib/useFitText";
import { drawPlate, preparePlates } from "@/plates/paint";
import { PORTRAIT, STEP, mod } from "@/scene/plane";
import { Rich, Split } from "./bits";

const cap = () => window.innerHeight * (window.innerWidth < 640 ? 0.19 : 0.34);

/** Without WebGL: a flat contact sheet around the portrait, tilted by CSS so that its far edge is a dome. */
function StandIn() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let live = true;
    preparePlates().then(() => {
      const el = ref.current, W = 150, GAP = 34, COLS = 11, ROWS = 5, H = W * 1.25;
      if (!live || !el) return;
      el.width = COLS * (W + GAP); el.height = ROWS * (H + GAP);
      const c = el.getContext("2d")!;
      c.fillStyle = THEME.globe.day; c.fillRect(0, 0, el.width, el.height);
      for (let r = 0; r < ROWS; r++) for (let q = -1; q < COLS; q++) {
        const id = mod(PORTRAIT + (q - 6) + STEP * (r - 3), PLATES), x = q * (W + GAP) + GAP / 2 + (r % 2 ? (W + GAP) / 2 : 0), y = r * (H + GAP) + GAP / 2;
        c.fillStyle = `${THEME.day.fg}33`; c.fillRect(x + 5, y + 7, W, H);
        drawPlate(c, Math.floor(id / PER), id % PER, x, y, W);
      }
    });
    return () => { live = false; };
  }, []);
  return <div className="standin" data-standin><canvas ref={ref} aria-hidden="true" /></div>;
}

export function Hero({ mode }: { mode: Mode }) {
  const name = useRef<HTMLSpanElement>(null);
  useFitText(name, cap);
  const [first, ...rest] = BRAND.split(" ");
  return (
    <section className="stage" id="top" aria-label="Introduction">
      <div className="layer under">
        <h1 className="name">
          <span className="name-mask">
            <span className="name-fit" ref={name} data-out="name">
              <span data-in="name">{first}<span className="name-space"> </span><br className="name-break" />{rest.join(" ")}</span>
            </span>
          </span>
        </h1>
        <div className="hero-row grid12">
          <p className="lede" data-out="fade"><span className="block" data-in="soft">{COPY.lede}</span></p>
          <ul className="label" data-out="fade">{COPY.counts.map((c) => <li key={c} data-in="soft">{c}</li>)}</ul>
        </div>
        <div className="approach" data-approach>
          <h2 className="label" data-approach-label>{COPY.approach.label}</h2>
          <Split as="p" className="statement" data-statement text={COPY.approach.statement} />
        </div>
        {(mode === "flat" || mode === "plain") && <StandIn />}
      </div>
      <div className="layer over">
        <div className="pills">
          {mode === "full" ? <span data-out="fade"><span className="pill label" data-in="soft"><Move aria-hidden="true" />{COPY.drag}</span></span> : <span />}
          <span data-out="fade"><span className="pill label" data-in="soft">{COPY.scroll}<ArrowDown aria-hidden="true" /></span></span>
        </div>
      </div>
    </section>
  );
}

/** With reduced motion the statement is an ordinary section under the hero. */
export const Approach = () => (
  <section className="section approach-plain">
    <h2 className="label">{COPY.approach.label}</h2>
    <p className="statement"><Rich text={COPY.approach.statement} /></p>
  </section>
);
