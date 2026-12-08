import { ArrowUp, ArrowUpRight, CodeXml, Github, Linkedin, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";
import monogram from "../media/monogram.svg";
import { Contact } from "./Contact";

const portfolioLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Practice", href: "#practice" },
  { label: "Research", href: "#research" },
];

const profiles = [
  { label: "GitHub", href: site.github, Icon: Github },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "LeetCode", href: site.leetcode, Icon: CodeXml },
  { label: "TryHackMe", href: site.tryHackMe, Icon: ShieldCheck },
].filter(({ href }) => href);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <Contact />
        <Reveal className="footer-main">
          <div className="footer-identity">
            <a className="footer-brand" href="#home">
              <span className="footer-mark"><img src={monogram} width="38" height="26" alt="" /></span>
              {site.name}
            </a>
            <p>Software engineering, cybersecurity, and systems research.</p>
          </div>
          <nav aria-labelledby="footer-explore-title">
            <SectionHeading id="footer-explore-title" className="footer-heading">Explore</SectionHeading>
            <ul className="footer-links">
              {portfolioLinks.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
              {site.threeDUrl && <li><a href={site.threeDUrl} target="_blank" rel="noopener noreferrer">3D portfolio <ArrowUpRight size={14} aria-hidden="true" /></a></li>}
            </ul>
          </nav>
          <nav aria-labelledby="footer-profiles-title">
            <SectionHeading id="footer-profiles-title" className="footer-heading">Profiles</SectionHeading>
            <ul className="footer-profiles">
              {profiles.map(({ label, href, Icon }) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer"><Icon size={16} aria-hidden="true" />{label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </nav>
        </Reveal>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a className="back-to-top" href="#home">Back to top <span><ArrowUp size={16} aria-hidden="true" /></span></a>
        </div>
      </div>
    </footer>
  );
}
