import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ImageOff } from "lucide-react";
import { projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProjectEntry } from "../components/projects/ProjectEntry";
import { ProjectFlowDiagram } from "../components/projects/ProjectFlowDiagram";
import { ProjectMedia } from "../components/projects/ProjectMedia";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/motion/Reveal";
import NotFoundPage from "./NotFoundPage";

/** One project at /work/:slug: the full write-up, then its flows and gallery, then the next and previous projects. */
export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = index === -1 ? null : projects[index];

  usePageMeta(project ? { title: project.name, description: project.summary } : { title: "Not found", noIndex: true });

  if (!project) return <NotFoundPage />;

  const previous = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  const flows = project.flows ?? [];
  const gallery = project.gallery ?? [];

  return (
    <>
      <Section divider={false} className="pt-10 sm:pt-12">
        <nav aria-label="Breadcrumb" className="label-mono flex items-center gap-2 text-faint">
          <Link
            to="/work"
            className="group inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-200 hover:text-accent"
          >
            <ArrowLeft
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            All work
          </Link>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span aria-current="page" className="truncate">
            {project.name}
          </span>
        </nav>
      </Section>

      <Reveal immediate>
        <ProjectEntry project={project} index={index} headingLevel="h1" />
      </Reveal>

      {flows.length > 0 && (
        <Section labelledBy="flows-title" className="py-14 md:py-20">
          <h2 id="flows-title" className="label-mono text-faint">
            <span className="text-accent">Flows</span>
            <span className="mx-2 text-line-strong">/</span>
            How it works
          </h2>
          <div className="mt-8 space-y-6">
            {flows.map((flow) => (
              <Reveal key={flow.title}>
                <ProjectFlowDiagram flow={flow} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Jobs show the write-up only; projects get a gallery. */}
      {!project.job && (
        <Section labelledBy="gallery-title" className="py-14 md:py-20">
          <h2 id="gallery-title" className="label-mono text-faint">
            <span className="text-accent">Gallery</span>
            <span className="mx-2 text-line-strong">/</span>
            Screens and diagrams
          </h2>
          {gallery.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {gallery.map((media, i) => (
                <Reveal key={media.type === "image" ? media.src : `${media.diagram}-${i}`} delay={(i % 2) * 0.06}>
                  <ProjectMedia media={media} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex min-h-40 flex-col items-center justify-center gap-3 border border-dashed border-line-strong bg-surface/30 px-6 py-10 text-center">
              <ImageOff size={20} strokeWidth={1.5} aria-hidden="true" className="text-faint" />
              <p className="label-mono text-faint">Currently no images available</p>
            </div>
          )}
        </Section>
      )}

      <Section labelledBy="more-work" className="py-10">
        <h2 id="more-work" className="sr-only">
          More work
        </h2>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {[previous, next].map((other, i) =>
            other ? (
              <Link
                key={other.slug}
                to={`/work/${other.slug}`}
                className={`group flex flex-col gap-2 bg-canvas p-6 transition-colors duration-300 hover:bg-surface sm:p-8 ${
                  i === 1 ? "sm:items-end sm:text-right" : ""
                }`}
              >
                <span className="label-mono flex items-center gap-2 text-faint transition-colors duration-200 group-hover:text-accent">
                  {i === 0 && <ArrowLeft size={13} strokeWidth={1.5} aria-hidden="true" />}
                  {i === 0 ? "Previous" : "Next"}
                  {i === 1 && <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />}
                </span>
                <span className="heading text-xl">{other.name}</span>
              </Link>
            ) : (
              <div key={i === 0 ? "no-previous" : "no-next"} aria-hidden="true" className="hidden bg-canvas sm:block" />
            ),
          )}
        </div>
      </Section>
    </>
  );
}
