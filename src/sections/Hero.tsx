import { m, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import type { PointerEvent } from "react";
import { ScrambleText } from "../components/ScrambleText";
import { site } from "../data/site";
import portraitLarge from "../media/hero-portrait-1080.webp";
import portraitSmall from "../media/hero-portrait-600.webp";

const roles = ["Software Engineer", "Cybersecurity Enthusiast", "Researcher"];
const [firstName, ...lastName] = site.name.split(" ");
const spring = { stiffness: 120, damping: 22, mass: .55 };

export function Hero() {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function movePortrait(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - .5) * 20);
    y.set(((event.clientY - bounds.top) / bounds.height - .5) * 14);
  }

  function resetPortrait() {
    x.set(0);
    y.set(0);
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <ul className="hero-roles" aria-label="Areas of work">
            {roles.map((role) => <li key={role}>{role}</li>)}
          </ul>
          <h1 className="hero-title" id="hero-title">
            <ScrambleText text={firstName} className="hero-name-line" duration={620} />{" "}
            <ScrambleText text={lastName.join(" ")} className="hero-name-line hero-surname" duration={780} />
          </h1>
          <p className="hero-description">I build secure, scalable software and explore how systems work, from web applications to digital forensics.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contact">Contact me</a>
          </div>
          <a className="text-link hero-download" href={site.resume} download="Bhavan_Arimaan_T_CV.pdf"><Download size={16} aria-hidden="true" /> Download CV</a>
        </div>

        <div className="hero-visual" onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
          <m.div className="hero-portrait" style={reducedMotion ? undefined : { x, y }}>
            <img
              className="hero-image"
              src={portraitLarge}
              srcSet={`${portraitSmall} 600w, ${portraitLarge} 1080w`}
              sizes="(max-width: 720px) 92vw, (max-width: 1220px) 47vw, 570px"
              alt={`${site.name} in a black shirt, framed by a purple halo`}
              width="1080"
              height="1153"
              fetchPriority="high"
            />
          </m.div>
          <span className="hero-sparkle" aria-hidden="true">✦</span>
        </div>

        <a className="hero-scroll" href="#about"><span><ArrowDown size={15} aria-hidden="true" /></span> Scroll to explore</a>
      </div>
    </section>
  );
}
