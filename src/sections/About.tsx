import { GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { education } from "../data/profile";

export function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell about-layout">
        <Reveal className="about-copy">
          <SectionHeading id="about-title" scramble>About me</SectionHeading>
          <p>I’m pursuing an M.Tech in Computer Science and Engineering at Shiv Nadar University Chennai. At Novac Technology Solutions, I worked on .NET applications and backend APIs. I practice cybersecurity through labs and CTFs, and I’m interested in how software behaves at the system level.</p>
          <p className="location"><MapPin size={17} aria-hidden="true" /> Chennai, India</p>
        </Reveal>
        <Reveal className="education-card" delay={.08}>
          <SectionHeading as="h3" scramble icon={<span className="icon-tile"><GraduationCap size={21} aria-hidden="true" /></span>}>Education</SectionHeading>
          <ul className="education-list">
            {education.map(({ degree, school, period, grade }) => (
              <li key={school}>
                <div>
                  <p className="education-degree">{degree}</p>
                  <p>{school}</p>
                  {grade && <p className="education-grade">CGPA {grade}</p>}
                </div>
                <span className="education-period">{period}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
