import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { CertificationList } from "../components/CertificationList";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { certifications } from "../data/profile";

const featuredCertifications = certifications.slice(0, 4);

export function Certifications() {
  return (
    <section className="section certifications-section" id="certifications" aria-labelledby="certifications-title">
      <div className="shell">
        <div className="section-heading">
          <SectionHeading id="certifications-title" scramble>Certifications</SectionHeading>
        </div>
        <Reveal><CertificationList items={featuredCertifications} /></Reveal>
        {certifications.length > featuredCertifications.length && (
          <Link href="/certifications" className="button button-outline certification-more">
            More certificates <ArrowRight size={17} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
