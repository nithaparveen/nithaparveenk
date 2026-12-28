"use client";
import { Check, Coffee, Copy } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BRAND, COFFEE, COPY, EMAIL, LINKS } from "@/content/site";
import { useFitText } from "@/lib/useFitText";
import { Clock, Split } from "./bits";

const cap = () => window.innerHeight * 0.3;
const never = () => () => {};
/** The year of the visit; the prerendered page carries the year of the build. */
const useYear = () => useSyncExternalStore(never, () => new Date().getFullYear(), () => new Date().getFullYear());

function CopyEmail() {
  const [copied, setCopied] = useState(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch { window.location.href = `mailto:${EMAIL}`; return; }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" className="cta" onClick={copy} aria-label={copied ? COPY.contact.copied : `Copy ${EMAIL}`}>
      <span aria-live="polite">{copied ? COPY.contact.copied : EMAIL}</span>
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
    </button>
  );
}

export function Finale() {
  const name = useRef<HTMLSpanElement>(null), { contact, footer } = COPY;
  useFitText(name, cap);
  return (
    <div className="finale night">
      <section className="contact grid12" id="contact" aria-labelledby="contact-title">
        <p className="label muted">{contact.label}</p>
        <Split id="contact-title" data-reveal="lines" text={contact.title} />
        <div className="contact-side">
          <p className="lede" data-reveal="fade">{contact.lede}</p>
          <div className="contact-ways" data-reveal="fade">
            <CopyEmail />
            <a className="coffee" href={COFFEE.href} target="_blank" rel="noreferrer">{COFFEE.label}<Coffee aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <footer className="footer" data-footer data-ui>
        <div className="footer-row label"><span suppressHydrationWarning>© {useYear()} {BRAND}</span><span className="muted footer-place">{footer.place}</span><span className="muted"><Clock /></span><span className="muted">{footer.colophon}</span></div>
        <div className="footer-main">
          <div className="footer-name" aria-hidden="true"><span className="name-mask"><span className="name-fit" ref={name}><span data-footer-name>{BRAND}</span></span></span></div>
          <nav className="footer-links label" aria-label="Elsewhere">
            {LINKS.map((l) => <a key={l.label} className="link" href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{l.label}</a>)}
            <a className="link" href="#top">{footer.top}</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
