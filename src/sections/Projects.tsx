import { ArrowUpRight, Github } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard";
import type { Project } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import catalog from "../data/projects.json";
import { site } from "../data/site";

const projects: Project[] = catalog;
const featuredProjects = projects.filter(({ published }) => published !== false);

export function Projects() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <Reveal className="section-heading">
          <SectionHeading id="projects-title" scramble>Featured projects</SectionHeading>
        </Reveal>
        <div className="project-grid project-grid--featured">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index, 3) * .075}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <a className="button button-outline projects-more" href={`${site.github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          <Github size={17} aria-hidden="true" /> More projects on GitHub <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
