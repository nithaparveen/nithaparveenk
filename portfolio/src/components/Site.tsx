"use client";
// @refresh reset -- while developing, an edit of the content starts the page afresh: the globe is painted and the type is split only once
import { useCallback, useEffect, useRef, useState } from "react";
import { COPY, ENTRIES, PER, PLATES } from "@/content/site";
import { useMode, type Mode } from "@/lib/mode";
import { scroller } from "@/motion/scroll";
import { usePageMotion } from "@/motion/usePageMotion";
import { on, type Found } from "@/scene/state";
import { Experience } from "./Experience";
import { Finale } from "./Finale";
import { Approach, Hero } from "./Hero";
import { Index } from "./Index";
import { Nav } from "./Nav";
import { ProjectPage, type Opened } from "./ProjectPage";
import { Scene } from "./Scene";
import { Skills } from "./Skills";
import { Tag } from "./Tag";
import { FlatWork, Work } from "./Work";

function Page({ mode }: { mode: Mode }) {
  const [opened, setOpened] = useState<Opened | null>(null), before = useRef<HTMLElement | null>(null);
  const moving = mode === "full" || mode === "flat", globe = mode === "full" || mode === "still";
  usePageMotion(mode);

  const show = useCallback((next: Omit<Opened, "keyboard">) => {
    before.current = document.activeElement as HTMLElement | null; // focus comes back here when the page closes
    setOpened({ ...next, keyboard: !!before.current?.matches(":focus-visible") });
  }, []);
  const open = useCallback((entry: number) => show({ entry, lead: 0, cell: null }), [show]);
  /** A plate of a project opens its page; the plates of the toolkit and the portrait lead to their section. */
  const pick = useCallback((cell: Found) => {
    const entry = Math.floor(cell.id / PER), e = ENTRIES[entry];
    if (e.type === "signpost") scroller.to(e.href);
    else show({ entry, lead: cell.id % PER, cell });
  }, [show]);
  const closed = useCallback(() => setOpened(null), []);
  useEffect(() => on("pick", pick), [pick]);
  useEffect(() => { if (!opened) before.current?.focus({ preventScroll: true }); }, [opened]);

  return (
    <>
      <div inert={!!opened}>
        <Nav />
        <main>
          <Hero mode={mode} />
          {!moving && <Approach />}
          {mode === "full" ? <Work onPick={pick} /> : <FlatWork onOpen={open} />}
          <Index mode={mode} onOpen={open} />
          <Skills />
          <Experience />
        </main>
        <Finale />
      </div>
      {globe && <Scene />}
      {mode === "full" && <Tag />}
      {moving && <div className="loader label" aria-hidden="true" data-loader><p>{COPY.loader[0]} <span data-count>00</span> / {PLATES} {COPY.loader[1]}</p></div>}
      {opened && <ProjectPage opened={opened} onClosed={closed} />}
    </>
  );
}

/** Four builds of one page: with motion or without, with WebGL or without. */
export function Site() {
  const mode = useMode();
  return <Page key={mode} mode={mode} />;
}
