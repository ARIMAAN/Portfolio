import { Cloud, CodeXml, ShieldCheck, Terminal, Wrench } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { skillCategories } from "../data/profile";

const categoryIcons = { security: ShieldCheck, tools: Wrench, programming: Terminal, cloud: Cloud, development: CodeXml };

export function Skills() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <Reveal className="section-heading">
          <SectionHeading id="skills-title" scramble>Skills</SectionHeading>
          <p>Technologies and techniques I use to build applications, study computer systems, and practice cybersecurity.</p>
        </Reveal>
        <div className="skill-grid">
          {skillCategories.map(({ id, name, levels }, index) => {
            const Icon = categoryIcons[id];
            return (
              <Reveal key={id} delay={index * .07}>
                <article className="skill-card">
                  <SectionHeading as="h3" icon={<span className="icon-tile"><Icon size={20} aria-hidden="true" /></span>}>{name}</SectionHeading>
                  {levels.map(({ name: level, skills }) => (
                    <div className="skill-level" key={level}>
                      <h4>{level}</h4>
                      <ul className="tag-list">
                        {skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    </div>
                  ))}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
