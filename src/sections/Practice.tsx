import { ArrowUpRight, BookOpen } from "lucide-react";
import { IssuerLogo } from "../components/IssuerLogo";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";

const tryHackMeStats = [
  { label: "Global Rank", value: "Top 2%" },
  { label: "Rooms", value: "190+" },
  { label: "Day Streak", value: "300+" },
];

export function Practice() {
  return (
    <section className="practice-section" id="practice" aria-labelledby="practice-title">
      <SectionHeading id="practice-title" scramble>Hands-on practice</SectionHeading>
      <p>I work through practical security labs and take part in capture-the-flag competitions.</p>
      <Reveal className="practice-card">
        <div className="practice-header">
          <div className="practice-identity">
            <IssuerLogo brand="tryhackme" />
            <h3>TryHackMe</h3>
          </div>
          <a className="button button-outline" href={site.tryHackMe} target="_blank" rel="noopener noreferrer" aria-label="View my TryHackMe profile">
            View profile <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <dl className="practice-stats">
          {tryHackMeStats.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal className="practice-card">
        <div className="practice-identity">
          <span className="icon-tile"><BookOpen size={21} aria-hidden="true" /></span>
          <div>
            <h3>
              <a className="practice-academy-link" href={site.portSwiggerAcademy} target="_blank" rel="noopener noreferrer">
                <span>PortSwigger Web Security Academy</span> <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </h3>
            <p>Web security labs · In progress</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
