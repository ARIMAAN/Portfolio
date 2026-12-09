import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { researchInterests } from "../data/profile";

export function Research() {
  return (
    <section className="research-section" id="research" aria-labelledby="research-title">
      <Reveal>
        <SectionHeading id="research-title" scramble>Research interests</SectionHeading>
        <p>I’m interested in what reverse engineering and program analysis can reveal about compiled software and its security. These are topics I’d like to explore during my M.Tech.</p>
        <ul className="tag-list">
          {researchInterests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
