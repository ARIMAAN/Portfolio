import { useLayoutEffect } from "react";
import { Navigation } from "../components/Navigation";
import { About } from "../sections/About";
import { Achievements } from "../sections/Achievements";
import { Certifications } from "../sections/Certifications";
import { Experience } from "../sections/Experience";
import { Footer } from "../sections/Footer";
import { Hero } from "../sections/Hero";
import { Practice } from "../sections/Practice";
import { Projects } from "../sections/Projects";
import { Research } from "../sections/Research";
import { Skills } from "../sections/Skills";
import { ThreeDPortfolio } from "../sections/ThreeDPortfolio";

export default function Portfolio() {
  useLayoutEffect(() => {
    // On a direct link, the browser may look for the fragment before React mounts the section.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ThreeDPortfolio />
        <div className="section credentials-section">
          <div className="shell credentials-grid">
            <Experience />
            <Achievements />
          </div>
        </div>
        <Certifications />
        <div className="ending-section">
          <div className="shell ending-grid">
            <Practice />
            <Research />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
