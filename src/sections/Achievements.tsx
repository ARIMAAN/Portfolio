import { Gavel, Trophy, UsersRound } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { achievements } from "../data/profile";

const icons = [Trophy, Gavel, UsersRound];

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title">
      <Reveal delay={.1}>
        <SectionHeading id="achievements-title">Achievements</SectionHeading>
        <ul className="achievement-list">
          {achievements.map(({ title, detail }, index) => {
            const Icon = icons[index] ?? Trophy;
            return (
              <li key={title}>
                <span className="icon-tile"><Icon size={19} aria-hidden="true" /></span>
                <div><SectionHeading as="h3">{title}</SectionHeading><p>{detail}</p></div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
