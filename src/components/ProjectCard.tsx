import { Activity, ArrowUpRight, Boxes, Code2, ExternalLink, FileText, LayoutDashboard, Network, Play, ShieldCheck, Clapperboard } from "lucide-react";
import { useState } from "react";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  published?: boolean;
  image?: string;
  imageAlt?: string;
  artwork?: string;
  links?: { label: string; url: string; type?: string }[];
}

const artworkIcons: Record<string, typeof Activity | undefined> = {
  shield: ShieldCheck,
  play: Play,
  blog: Boxes,
  signal: Activity,
  dashboard: LayoutDashboard,
  network: Network,
  frames: Clapperboard,
};
const linkIcons: Record<string, typeof ExternalLink | undefined> = {
  source: Code2,
  live: ArrowUpRight,
  docs: FileText,
};

export function ProjectCard({ project }: { project: Project }) {
  const [failedImage, setFailedImage] = useState<string>();
  const artwork = project.artwork && Object.hasOwn(artworkIcons, project.artwork) ? project.artwork : "signal";
  const ArtworkIcon = artworkIcons[artwork] ?? Activity;
  const imageUrl = project.image && `${import.meta.env.BASE_URL}project-images/${encodeURIComponent(project.image)}`;
  const image = imageUrl && imageUrl !== failedImage ? (
    <img
      className="project-image"
      src={imageUrl}
      alt={project.imageAlt ?? ""}
      loading="lazy"
      decoding="async"
      onError={() => setFailedImage(imageUrl)}
    />
  ) : null;

  return (
    <article className="project-card" data-project-category={project.category}>
      <div className={`project-art project-art--${artwork}`}>
        {image ?? (
          <div className="art-scene" aria-hidden="true">
            <span className="art-panel art-panel-left" />
            <span className="art-panel art-panel-right" />
            <span className="art-center"><ArtworkIcon size={48} strokeWidth={1.4} /></span>
          </div>
        )}
      </div>
      <div className="project-card-body">
        <p className="project-category">{project.category}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {!!project.links?.length && (
          <div className="project-links">
            {project.links.map(({ label, url, type }) => {
              const Icon = (type && Object.hasOwn(linkIcons, type) && linkIcons[type]) || ExternalLink;
              return (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} for ${project.title}`}>
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
