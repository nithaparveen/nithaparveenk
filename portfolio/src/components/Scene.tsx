"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { paintAtlas, preparePlates } from "@/plates/paint";

const load = () => import("@/scene/Globe");
const Globe = dynamic(load, { ssr: false });

/** Paints all the plates on one canvas, then hands it to the globe as its texture. */
export function Scene() {
  const [atlas, setAtlas] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    let live = true;
    const canvas = document.createElement("canvas");
    void load(); // three.js travels while the plates are being painted
    preparePlates()
      .then(() => paintAtlas(canvas, window.innerWidth < 768 ? 256 : 384))
      .then(() => { if (live) setAtlas(canvas); });
    return () => { live = false; };
  }, []);
  return <div className="scene" aria-hidden="true">{atlas && <Globe atlas={atlas} />}</div>;
}
