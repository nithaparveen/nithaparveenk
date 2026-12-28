import { COPY, KINDS, PROJECTS, SKILLS, entryOf } from "@/content/site";
import { Plate, Split } from "./bits";

const two = (n: number) => String(n).padStart(2, "0");
/** How many skills come before a group: the numbers run on from one to the next. */
const before = (group: number) => SKILLS.slice(0, group).reduce((n, s) => n + s.items.length, 0);

export function Skills() {
  return (
    <section className="section night" id="skills" aria-labelledby="skills-title">
      <div className="skills-head grid12">
        <p className="label muted">{COPY.skills.label}</p>
        <Split className="title" id="skills-title" data-reveal="lines" text={COPY.skills.title} />
        <p className="lede" data-reveal="fade">{COPY.skills.lede}</p>
      </div>
      <div className="kinds" data-reveal="kinds">
        {KINDS.map((d) => (
          <article className="kind grid12" key={d.name}>
            <span className="kind-rule" data-rule />
            <span className="label muted">({two(PROJECTS.filter((p) => p.made.includes(d.name)).length)})</span>
            <h3 data-kind-name>{d.name}</h3>
            <div className="kind-strip">{d.plates.map(([title, n]) => <Plate key={title + n} entry={entryOf(title)} n={n} width={92} />)}</div>
            <p className="kind-text">{d.text}</p>
            <ul className="kind-services label muted">{d.services.map((s) => <li key={s}>{s}</li>)}</ul>
            <span className="kind-wash" />
          </article>
        ))}
      </div>
      <div className="toolkit grid12">
        <h3 className="label muted" style={{ letterSpacing: "0.08em" }}>({two(before(SKILLS.length))}) {COPY.skills.listLabel}</h3>
        <div className="tool-groups" data-reveal="fade">
          {SKILLS.map(({ group, items }, g) => (
            <div key={group}>
              <h4 className="label">{group}</h4>
              <ul>{items.map((s, i) => <li key={s}><span className="label muted" aria-hidden="true">{two(before(g) + i + 1)}</span>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
