import { Mail } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";

export function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-card">
        <div>
          <SectionHeading id="contact-title" scramble>Let’s connect.</SectionHeading>
          <p>Open to software engineering opportunities, research collaborations, and conversations about security.</p>
        </div>
        {site.email && <a className="button button-light" href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /> Mail me</a>}
      </Reveal>
    </section>
  );
}
