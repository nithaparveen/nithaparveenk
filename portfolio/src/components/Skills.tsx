import { COPY, DISCIPLINES, PROJECTS, SKILLS } from "@/content/site";
import { Plate, Split } from "./bits";

const two = (n: number) => `(${String(n).padStart(2, "0")})`;

export function Skills() {
  return (
    <section className="section night" id="skills" aria-labelledby="skills-title">
      <div className="skills-head grid12">
        <p className="label muted">{COPY.skills.label}</p>
        <Split className="title" id="skills-title" data-reveal="lines" text={COPY.skills.title} />
        <p className="lede" data-reveal="fade">{COPY.skills.lede}</p>
      </div>
      <div className="kinds" data-reveal="kinds">
        {DISCIPLINES.map((d) => (
          <article className="kind grid12" key={d.name}>
            <span className="kind-rule" data-rule />
            <span className="label muted">{two(PROJECTS.filter((p) => p.discipline === d.name).length)}</span>
            <h3 data-kind-name>{d.name}</h3>
            <div className="kind-strip">{[0, 1, 2].map((n) => <Plate key={n} entry={d.show} n={n} width={92} />)}</div>
            <p className="kind-text">{d.text}</p>
            <ul className="kind-services label muted">{d.services.map((s) => <li key={s}>{s}</li>)}</ul>
            <span className="kind-wash" />
          </article>
        ))}
      </div>
      <div className="toolkit grid12">
        <h3 className="label muted" style={{ letterSpacing: "0.08em" }}>{two(SKILLS.length)} {COPY.skills.listLabel}</h3>
        <ul data-reveal="fade">{SKILLS.map((s, i) => <li key={s}><span className="label muted" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{s}</li>)}</ul>
      </div>
    </section>
  );
}
