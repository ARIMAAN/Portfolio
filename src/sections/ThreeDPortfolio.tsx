import { ArrowUpRight, Box, X } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { site } from "../data/site";
import island from "../media/signal-island.webp";

const islandDescription = "Signal Island, a low-poly landscape with a research station, paths, and an observatory surrounded by water";

export function ThreeDPortfolio() {
  const preview = useRef<HTMLDialogElement>(null);

  return (
    <section className="island-section" id="three-d" aria-labelledby="island-title">
      <div className="shell">
        <Reveal className="island-banner">
          <div className="island-copy">
            <p className="island-label"><Box size={16} aria-hidden="true" /> Signal Island</p>
            <SectionHeading id="island-title" scramble>3D portfolio</SectionHeading>
            <p>A walkable island where my work, research interests, and experiments become places to explore.</p>
            {site.threeDUrl ? (
              <a className="button button-primary" href={site.threeDUrl} target="_blank" rel="noopener noreferrer">Explore 3D portfolio <ArrowUpRight size={17} aria-hidden="true" /></a>
            ) : (
              <button className="button button-primary" type="button" aria-haspopup="dialog" onClick={() => preview.current?.showModal()}>Preview the island <ArrowUpRight size={17} aria-hidden="true" /></button>
            )}
          </div>
          <div className="island-image-frame">
            <img src={island} alt={islandDescription} width="1200" height="1000" loading="lazy" />
          </div>
        </Reveal>
      </div>
      {!site.threeDUrl && (
        <dialog className="island-dialog" ref={preview} aria-labelledby="island-preview-title">
          <div className="dialog-heading">
            <h2 id="island-preview-title">Signal Island preview</h2>
            <form method="dialog">
              <button className="icon-button" type="submit" aria-label="Close island preview"><X size={21} aria-hidden="true" /></button>
            </form>
          </div>
          <img src={island} alt={islandDescription} width="1200" height="1000" loading="lazy" />
        </dialog>
      )}
    </section>
  );
}
