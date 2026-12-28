import { Fragment } from "react";
import { BRAND, COPY, ENTRIES, EXPERIENCE, TOOLS, entryOf } from "@/content/site";
import { Plate, Split } from "./bits";

const ABOUT = ENTRIES.length - 1; // the entry of the atlas that holds the portrait

export function Experience() {
  const { experience, about } = COPY;
  return (
    <section className="section night xp" id="experience" aria-labelledby="xp-title">
      <div className="grid12">
        <div className="xp-list">
          <p className="label muted">{experience.label}</p>
          <Split className="title" id="xp-title" data-reveal="lines" text={experience.title} />
          <div className="jobs">
            {EXPERIENCE.map((job) => (
              <article className="job" key={job.team} data-reveal="fade">
                <time className="label muted">{job.from} —<br /> {job.to}</time>
                <Plate entry={entryOf(job.show)} width={84} />
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-team label"><span>{job.team}</span><span className="muted">{job.place}</span></p>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="about" id="about" aria-label={`About ${BRAND}`}>
          <p className="label muted">{about.label}</p>
          <div data-reveal="fade"><Plate entry={ABOUT} width={300} label={`Illustrated portrait of ${BRAND}`} /></div>
          <Split as="p" className="quote" data-reveal="lines" text={about.quote} />
          <p className="muted" data-reveal="fade">{about.text}</p>
        </aside>
      </div>
      <div className="tools">
        <p className="tools-line" data-tools>
          {[0, 1].map((copy) => <span key={copy} className="contents" aria-hidden={copy > 0}>{TOOLS.map((t) => <Fragment key={t}><span>{t}</span><i aria-hidden="true">/</i></Fragment>)}</span>)}
        </p>
      </div>
    </section>
  );
}
