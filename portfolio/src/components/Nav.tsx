import { BRAND, PROJECTS, ROLE, ROLE_SHORT } from "@/content/site";
import { Clock, Glasses } from "./bits";

export function Nav() {
  return (
    <>
      <div className="veil" aria-hidden="true" />
      <header className="nav">
        <a href="#top" className="nav-home" aria-label={`${BRAND}, back to the top`} data-in="nav">
          <Glasses />
          <span className="nav-slot">
            <span className="nav-role label" data-role><span className="nav-wide">{ROLE}</span><span className="nav-narrow">{ROLE_SHORT}</span></span>
            <span className="nav-name" data-name>{BRAND}</span>
          </span>
        </a>
        <nav className="contents" aria-label="Main">
          <a className="link label nav-wide" href="#work" data-in="nav">Work</a>
          <a className="link label" href="#index" data-in="nav">Index ({PROJECTS.length})</a>
          <a className="link label nav-wide" href="#skills" data-in="nav">Skills</a>
          <a className="link label nav-wide" href="#experience" data-in="nav">Experience</a>
          <a className="link label" href="#contact" data-in="nav">Contact</a>
        </nav>
        <span className="label nav-clock nav-wide" data-in="nav"><i /><span><Clock /></span></span>
      </header>
    </>
  );
}
