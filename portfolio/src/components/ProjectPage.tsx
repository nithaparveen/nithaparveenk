"use client";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { COPY, PER, PROJECTS, TOTAL, entryLabel, no } from "@/content/site";
import { gsap } from "@/motion/gsap";
import { scroller } from "@/motion/scroll";
import { centreOn } from "@/scene/plane";
import { S, type Found } from "@/scene/state";
import { Plate } from "./bits";

/** The project to open, the plate to show first and, when it comes from the globe, the cell to fly into. */
export type Opened = { entry: number; lead: number; cell: Found | null; keyboard: boolean };

const RISE = "[data-rise]";

const Lines = ({ items }: { items: string[] }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;

export function ProjectPage({ opened, onClosed }: { opened: Opened; onClosed: () => void }) {
  const page = useRef<HTMLDivElement>(null), back = useRef<HTMLButtonElement>(null), first = useRef<HTMLDivElement>(null);
  const [{ entry, lead }, show] = useState({ entry: opened.entry, lead: opened.lead });
  const opening = useRef<gsap.core.Timeline>(null), changed = useRef(false), closing = useRef(false);

  /** Where the first plate is on the screen: the flight lands there, and leaves from there. */
  const landing = () => {
    const r = first.current!.querySelector("canvas")!.getBoundingClientRect();
    S.openRect = { x: r.left, y: r.top, w: r.width, h: r.height };
  };

  useLayoutEffect(() => {
    const flight = opened.cell && !S.reduced, t = flight ? 0.76 : 0, root = document.documentElement;
    (opened.keyboard ? back : page).current!.focus({ preventScroll: true }); // a ring on "back" only for those who use the keyboard
    scroller.stop();
    const tl = gsap.timeline();
    if (flight) {
      landing();
      S.openCell = opened.cell;
      centreOn(opened.cell!);
      tl.fromTo(S, { open: 0 }, { open: 1, duration: 1, ease: "expo.inOut" }, 0);
    }
    tl.to(page.current, { opacity: 1, duration: 0.35, ease: "power2.out" }, t).add(() => { S.paused = true; root.classList.add("covered"); }, t + 0.35);
    if (!S.reduced) tl.fromTo(page.current!.querySelectorAll(RISE), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.07 }, t + 0.1);
    opening.current = tl;
    return () => { tl.kill(); root.classList.remove("covered"); S.paused = false; scroller.start(); };
  }, [opened]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    opening.current?.kill();
    document.documentElement.classList.remove("covered");
    S.paused = false;
    if (S.open > 0 && !changed.current) { landing(); gsap.to(S, { open: 0, duration: 0.9, ease: "expo.inOut", onComplete: () => { S.openCell = null; } }); }
    scroller.start();
    gsap.to(page.current, { opacity: 0, duration: 0.3, ease: "power2.in", onComplete: onClosed });
  }, [onClosed]);

  const go = useCallback((step: number) => {
    if (closing.current) return;
    opening.current?.progress(1);
    changed.current = true; // the plate that flew in is gone: no flight back
    S.open = 0; S.openCell = null;
    show(({ entry }) => ({ entry: (entry + step + PROJECTS.length) % PROJECTS.length, lead: 0 }));
  }, []);

  useLayoutEffect(() => {
    if (!changed.current) return;
    page.current!.scrollTop = 0;
    if (S.reduced) return;
    const t = gsap.from(page.current!.querySelectorAll(`[data-plate], ${RISE}`), { opacity: 0, y: 18, duration: 0.6, ease: "power3.out", stagger: 0.05 });
    return () => void t.revert();
  }, [entry]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [close, go]);

  const p = PROJECTS[entry], next = PROJECTS[(entry + 1) % PROJECTS.length];
  const others = Array.from({ length: PER }, (_, n) => n).filter((n) => n !== lead);
  return (
    <div className="page" role="dialog" aria-modal="true" aria-labelledby="page-title" data-ui data-lenis-prevent tabIndex={-1} ref={page}>
      <div className="page-bar label">
        <span><button type="button" ref={back} onClick={close}><ArrowLeft aria-hidden="true" />{COPY.project.back}</button></span>
        <span className="muted" aria-live="polite"><span className="page-no">No. </span>{no(entry)} / {TOTAL}<span className="sr-only">, {p.title}</span></span>
        <span><button type="button" onClick={() => go(1)}>{COPY.project.next}<ArrowRight aria-hidden="true" /></button></span>
      </div>
      <div key={entry}>
        <div className="page-first grid12">
          <div className="page-lead" ref={first} data-plate><Plate entry={entry} n={lead} width={960} exact /></div>
          <div className="page-text">
            <p className="label muted" data-rise>{p.discipline} · {p.kind} · {p.status}</p>
            <h2 id="page-title" data-rise>{p.title}</h2>
            <p className="lede" data-rise>{p.lede}</p>
            {p.text && <p className="page-more" data-rise>{p.text}</p>}
            <dl className="page-facts" data-rise>
              <dt className="label">Team</dt><dd>{p.team}<br /><span className="muted">{p.place}</span></dd>
              <dt className="label">Role</dt><dd>{p.role}</dd>
              <dt className="label">Scope</dt><dd><Lines items={p.scope} /></dd>
              {p.tech && <><dt className="label">Tech</dt><dd><Lines items={p.tech} /></dd></>}
              {p.scale && <><dt className="label">Scale</dt><dd>{p.scale}</dd></>}
              {p.link && <><dt className="label">Visit</dt><dd><a className="page-link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}<ArrowUpRight aria-hidden="true" /></a></dd></>}
            </dl>
            {p.highlights && (
              <div className="page-highlights" data-rise>
                <h3 className="label muted">{COPY.project.highlights}</h3>
                <dl className="page-facts">{p.highlights.map(([title, text]) => <Fragment key={title}><dt className="label">{title}</dt><dd>{text}</dd></Fragment>)}</dl>
              </div>
            )}
          </div>
        </div>
        <div className="page-plates grid12">
          {others.map((n) => (
            <figure key={n} data-plate>
              <Plate entry={entry} n={n} width={480} />
              <figcaption className="label muted">Plate {no(entry)}.{n + 1} — {p.plates[n].name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="page-note label muted">{COPY.project.note}</p>
        <button type="button" className="page-next" onClick={() => go(1)}><span className="label muted">Next — {entryLabel((entry + 1) % PROJECTS.length)}</span><span>{next.title}</span></button>
      </div>
    </div>
  );
}
