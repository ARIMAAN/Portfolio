import { ArrowLeft, Download } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { CertificationFilters, CertificationList, type CertificationFilter } from "../components/CertificationList";
import { SectionHeading } from "../components/SectionHeading";
import { certifications } from "../data/profile";
import { site } from "../data/site";
import monogram from "../media/monogram.svg";

export default function CertificationsPage() {
  const main = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<CertificationFilter>("all");
  const visibleCertificates = filter === "all" ? certifications : certifications.filter(
    ({ category, relatedCategories }) => category === filter || relatedCategories?.includes(filter),
  );
  const years = [...new Set(visibleCertificates.map(({ year }) => year))];

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = `Certifications | ${site.name}`;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header certifications-header">
        <div className="shell site-header-inner">
          <Link className="wordmark" href="/" aria-label={`${site.name} Home`}>
            <img src={monogram} width="46" height="32" alt="" />
          </Link>
          <Link className="button button-outline" href="/">
            <ArrowLeft size={17} aria-hidden="true" /> Back to portfolio
          </Link>
        </div>
      </header>
      <main className="section certifications-page" id="main-content" aria-labelledby="certifications-page-title" tabIndex={-1} ref={main}>
        <div className="shell">
          <div className="section-heading section-heading-row certification-intro">
            <div>
              <SectionHeading as="h1" id="certifications-page-title" scramble>Certifications</SectionHeading>
              <p>Professional learning &amp; credentials</p>
            </div>
            <a className="text-link" href={site.resume} download={site.resumeFileName}><Download size={16} aria-hidden="true" /> Download CV</a>
          </div>
          <CertificationFilters selected={filter} onSelect={setFilter} />
          <p className="sr-only" role="status">{visibleCertificates.length} certificates shown</p>
          <div className="certification-results" id="certification-results">
            {years.map((year) => (
              <section className="certification-year" aria-labelledby={`certifications-${year}`} key={year}>
                <h2 className="certification-year-heading" id={`certifications-${year}`}>{year}</h2>
                <CertificationList items={visibleCertificates.filter((certificate) => certificate.year === year)} />
              </section>
            ))}
            {years.length === 0 && <p className="certification-empty">No certificates in this category.</p>}
          </div>
        </div>
      </main>
    </>
  );
}
