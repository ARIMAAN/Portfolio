import { m, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import type { PointerEvent } from "react";
import { ScrambleText } from "../components/ScrambleText";
import { site } from "../data/site";
import portraitLarge from "../media/hero-cutout-645.webp";
import portraitSmall from "../media/hero-cutout-420.webp";

const roles = ["Software Engineer", "Cybersecurity Enthusiast", "Researcher"];
const [firstName, ...lastName] = site.name.split(" ");
const spring = { stiffness: 120, damping: 22, mass: .55 };

export function Hero() {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const backdropX = useTransform(x, (offset) => offset * -.42);
  const backdropY = useTransform(y, (offset) => offset * -.42);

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
          <p className="hero-description">I’m an M.Tech Computer Science student and software engineer interested in building practical applications, understanding system internals, and exploring cybersecurity. I enjoy working across software development, security research, and hands-on technical challenges.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contact">Contact me</a>
          </div>
          <a className="text-link hero-download" href={site.resume} download={site.resumeFileName}><Download size={16} aria-hidden="true" /> Download CV</a>
        </div>

        <div className="hero-visual" onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
          <m.div className="hero-backdrop" style={reducedMotion ? undefined : { x: backdropX, y: backdropY }} aria-hidden="true">
            <span className="hero-halo" />
            <span className="hero-orbit" />
            <span className="hero-sparkle">✦</span>
          </m.div>
          <m.div className="hero-portrait" style={reducedMotion ? undefined : { x, y }}>
            <img
              className="hero-image"
              src={portraitLarge}
              srcSet={`${portraitSmall} 420w, ${portraitLarge} 645w`}
              sizes="(max-width: 480px) 60vw, (max-width: 720px) 298px, (max-width: 1280px) 31vw, 372px"
              alt={`${site.name} in a black shirt with his arms crossed`}
              width="645"
              height="987"
              fetchPriority="high"
            />
          </m.div>
        </div>

        <a className="hero-scroll" href="#about"><span><ArrowDown size={15} aria-hidden="true" /></span> Scroll to explore</a>
      </div>
    </section>
  );
}
