import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { ACCENT, META, SITE } from "@/content/site";
import { mono, sans, serif } from "@/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: META.title,
  description: META.description,
  openGraph: { title: META.title, description: META.description, type: "website" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#E6E0D3" };

/** Before the first paint: is motion welcome, and is there WebGL 2? The stylesheet lays the page out from these. If the scripts never arrive, the page shows itself. */
const BOOT = `(function(d){var g=false;try{var c=document.createElement('canvas').getContext('webgl2');g=!!c;if(c){var x=c.getExtension('WEBGL_lose_context');x&&x.loseContext()}}catch(e){}d.classList.add('js');d.dataset.motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full';d.dataset.gl=g?'on':'off';setTimeout(function(){d.classList.add('ready')},7000)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} style={{ "--accent": ACCENT } as CSSProperties} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
