"use client";
import { ArrowUpRight } from "lucide-react";
import { COPY, PROJECTS, no } from "@/content/site";
import type { Mode } from "@/lib/mode";
import { focusOn } from "@/scene/plane";
import { Split } from "./bits";

/** The list drives the globe: a hovered or focused row brings its plates to the apex and dims the others. */
export function Index({ mode, onOpen }: { mode: Mode; onOpen: (entry: number) => void }) {
  const point = (entry: number) => { if (mode === "full") focusOn(entry); };
  const leave = () => point(-1);
  return (
    <section className="section night grid12" id="index" aria-labelledby="index-title">
      <div className="index-body">
        <p className="label muted">{COPY.index.label}</p>
        <Split className="title" id="index-title" data-reveal="lines" text={COPY.index.title} />
        <div className="row-head label muted" aria-hidden="true"><span>No.</span><span>Project</span><span className="row-kind">Field</span><span>Status</span><span className="row-arrow" /></div>
        <div className="rows" data-reveal="rows" onMouseLeave={leave} onBlur={leave}>
          {PROJECTS.map((p, i) => (
            <button type="button" key={p.title} className="row" onMouseEnter={() => point(i)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && point(i)} onClick={() => onOpen(i)} aria-label={`Open ${p.title}, ${p.discipline}, ${p.status}`}>
              <span className="label muted">{no(i)}</span>
              <span className="row-title"><span>{p.title}</span></span>
              <span className="label muted row-kind">{p.discipline}</span>
              <span className="label muted">{p.status}</span>
              <span className="row-arrow"><ArrowUpRight aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
