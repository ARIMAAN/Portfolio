import { BriefcaseBusiness } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { experience } from "../data/profile";

export function Experience() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <Reveal>
        <SectionHeading id="experience-title" scramble>Experience</SectionHeading>
        <article className="experience-card">
          <div className="experience-meta">
            <span className="icon-tile"><BriefcaseBusiness size={20} aria-hidden="true" /></span>
            <span className="education-period">{experience.period}</span>
          </div>
          <SectionHeading as="h3">{experience.title}</SectionHeading>
          <p className="experience-company">{experience.company}</p>
          <p>{experience.description}</p>
          <ul className="tag-list" aria-label="Technologies">
            {experience.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </article>
      </Reveal>
    </section>
  );
}
