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
          <p>I’m an M.Tech CSE student at Shiv Nadar University Chennai with a background in software development and a focus on cybersecurity. I enjoy building practical tools and understanding what makes complex software secure and reliable.</p>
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
