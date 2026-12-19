import type { ComponentType } from "react";
import type { DiagramId, ProjectMedia as Media } from "../../data/projects";
import { SamlSsoDiagram } from "./diagrams/SamlSsoDiagram";

const diagrams: Record<DiagramId, ComponentType> = {
  "saml-sso": SamlSsoDiagram,
};

export function ProjectMedia({ media }: { media: Media }) {
  const Diagram = media.type === "diagram" ? diagrams[media.diagram] : null;

  return (
    <figure className="border border-line bg-canvas">
      <div className={media.type === "diagram" ? "p-5 sm:p-8" : ""}>
        {media.type === "image" ? (
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        ) : (
          Diagram && <Diagram />
        )}
      </div>
      {media.caption && (
        <figcaption className="label-mono flex gap-3 border-t border-line px-4 py-3 text-faint">
          <span aria-hidden="true">{media.type === "diagram" ? "FIG" : "IMG"}</span>
          <span className="normal-case tracking-normal">{media.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
