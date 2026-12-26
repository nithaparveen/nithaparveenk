"use client";
import { ArrowUpRight, Move } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { COPY, ENTRIES, PER, PROJECTS, entryLabel, entryMeta, no } from "@/content/site";
import { gsap } from "@/motion/gsap";
import { on, type Found } from "@/scene/state";
import { Plate, Split, position } from "./bits";

/** The wall: the scene is behind it; the card names the plate at the centre of the screen. */
export function Work({ onPick }: { onPick: (cell: Found) => void }) {
  const [cell, setCell] = useState<Found | null>(null), title = useRef<HTMLSpanElement>(null);
  useEffect(() => on("centre", setCell), []);
  const entry = cell ? Math.floor(cell.id / PER) : 0, e = ENTRIES[entry];
  useEffect(() => { const t = gsap.fromTo(title.current, { yPercent: 105 }, { yPercent: 0, duration: 0.7, ease: "expo.out" }); return () => void t.progress(1).kill(); }, [entry]);
  return (
    <section className="stage" id="work" aria-labelledby="work-title">
      <div className="layer over">
        <div className="work-box">
          <h2 className="pill label" id="work-title">{COPY.work.label}</h2>
          <div className="work-foot">
            <div className="caption" data-ui aria-live="polite">
              <p className="caption-top label"><span>{e.type === "project" ? position(entry, PROJECTS.length) : entryLabel(entry)}</span><span>{entryMeta(e)}</span></p>
              <p className="caption-title"><span ref={title}>{e.title}</span></p>
              <button type="button" className="textbtn label" disabled={!cell} onClick={() => cell && onPick(cell)}>{e.type === "project" ? COPY.work.open : e.action}<ArrowUpRight aria-hidden="true" /></button>
            </div>
            <span className="pill label"><Move aria-hidden="true" /><span className="with-mouse">{COPY.work.hint}</span><span className="with-touch">{COPY.work.hintTouch}</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The same work as a plain grid: without WebGL, and with reduced motion. */
export function FlatWork({ onOpen }: { onOpen: (entry: number) => void }) {
  return (
    <section className="section flat" id="work" aria-labelledby="work-title">
      <p className="label">{COPY.work.label}</p>
      <Split className="title" id="work-title" data-reveal="lines" text={COPY.work.flatTitle} />
      <div className="flat-grid">
        {PROJECTS.map((p, i) => (
          <button type="button" key={p.title} className="flat-card" onClick={() => onOpen(i)} aria-label={`Open ${p.title}, ${p.discipline}, ${p.years}`}>
            <Plate entry={i} width={270} />
            <span className="label"><span className="muted">{no(i)}</span><b>{p.short}</b><span className="muted">{p.years}</span></span>
          </button>
        ))}
      </div>
    </section>
  );
}
