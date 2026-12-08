import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "../data/site";
import monogram from "../media/monogram.svg";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "three-d", label: "3D Portfolio" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "practice", label: "Practice" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    // Fragment links can focus these sections without adding them to the tab order.
    for (const target of targets) {
      if (target) target.tabIndex = -1;
    }
    let frame = 0;

    function measureActiveSection() {
      frame = 0;
      const anchorLine = (header.current?.offsetHeight ?? 0) + 36;
      // Tied positions occur where several sections sit side by side.
      const current = targets.reduce<{ id: string; top: number }>((closest, target) => {
        const top = target?.getBoundingClientRect().top ?? Infinity;
        return target && top <= anchorLine && top > closest.top ? { id: target.id, top } : closest;
      }, { id: "home", top: -Infinity });

      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const linkedSection = targets.find((target) => target && `#${target.id}` === window.location.hash);
      const linkedTop = linkedSection?.getBoundingClientRect().top ?? Infinity;
      if (linkedSection && (Math.abs(linkedTop - anchorLine) < 36 || (atBottom && linkedTop > 0 && linkedTop < window.innerHeight * .65))) {
        setActiveSection(linkedSection.id);
      } else {
        setActiveSection(atBottom ? "contact" : current.id);
      }
    }

    function scheduleMeasurement() {
      if (!frame) frame = window.requestAnimationFrame(measureActiveSection);
    }

    measureActiveSection();
    window.addEventListener("scroll", scheduleMeasurement, { passive: true });
    window.addEventListener("resize", scheduleMeasurement);
    window.addEventListener("hashchange", scheduleMeasurement);
    return () => {
      window.removeEventListener("scroll", scheduleMeasurement);
      window.removeEventListener("resize", scheduleMeasurement);
      window.removeEventListener("hashchange", scheduleMeasurement);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    }

    function handleOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsidePress);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsidePress);
    };
  }, [menuOpen]);

  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(event) => {
        if (menuOpen && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className="shell site-header-inner">
        <a className="wordmark" href="#home" aria-label={`${site.name} Home`} onClick={() => setMenuOpen(false)}>
          <img src={monogram} width="46" height="32" alt="" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={menuOpen} aria-label="Main navigation">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="button button-primary mobile-download" href={site.resume} download="Bhavan_Arimaan_T_CV.pdf">
            Download CV <Download size={16} aria-hidden="true" />
          </a>
        </nav>
        <a className="button button-primary header-download" href={site.resume} download="Bhavan_Arimaan_T_CV.pdf">
          Download CV <Download size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
