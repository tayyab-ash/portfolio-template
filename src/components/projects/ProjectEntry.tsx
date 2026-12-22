import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, type Project } from "../../data/projects";
import { Crosshair } from "../ui/Crosshair";
import { DevTodo } from "../ui/DevTodo";
import { ExternalLink } from "../ui/ExternalLink";
import { Tag } from "../ui/Tag";
import { ProjectMedia } from "./ProjectMedia";

function DetailRow({ index, label, children }: { index: string; label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[9rem_1fr] md:gap-8">
      <dt className="label-mono text-faint">
        <span aria-hidden="true" className="mr-2 text-muted">
          {index}
        </span>
        {label}
      </dt>
      <dd className="leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="font-mono text-faint">
            —
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { live, source } = project.links;
  const repositories = project.repositories ?? [];
  const linkClass =
    "group/link label-mono inline-flex min-h-11 items-center gap-2 text-fg transition-colors duration-200 hover:text-accent";
  const arrow = (
    <ArrowUpRight
      size={14}
      strokeWidth={1.5}
      aria-hidden="true"
      className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    />
  );

  if (!live && !source && repositories.length === 0) {
    return project.linkNote ? (
      <p className="label-mono text-faint">{project.linkNote}</p>
    ) : (
      <DevTodo>live / source links</DevTodo>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <ul className="flex flex-wrap gap-x-6">
        {live && (
          <li>
            <ExternalLink href={live} className={linkClass}>
              Live {arrow}
            </ExternalLink>
          </li>
        )}
        {source && (
          <li>
            <ExternalLink href={source} className={linkClass}>
              Source {arrow}
            </ExternalLink>
          </li>
        )}
        {repositories.map((repo) => (
          <li key={repo.href}>
            <ExternalLink href={repo.href} className={linkClass}>
              {repo.label} {arrow}
            </ExternalLink>
          </li>
        ))}
      </ul>
      {project.linkNote && <p className="label-mono text-faint">{project.linkNote}</p>}
    </div>
  );
}

interface ProjectEntryProps {
  project: Project;
  index: number;
  /** "h1" on the project's own page, "h2" inside a list. */
  headingLevel?: "h1" | "h2";
}

export function ProjectEntry({ project, index, headingLevel = "h2" }: ProjectEntryProps) {
  const Heading = headingLevel;
  const number = String(index + 1).padStart(2, "0");
  const titleId = `${project.slug}-title`;

  return (
    <article id={project.slug} aria-labelledby={titleId} className="group relative border-t border-line">
      <Crosshair className="top-0 left-0 hidden xl:block" />
      <Crosshair className="top-0 left-full hidden xl:block" />

      <div className="grid gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <header className="self-start lg:sticky lg:top-24 lg:col-span-4">
          <p
            aria-hidden="true"
            className="font-mono text-6xl leading-none font-light tracking-tighter text-line-strong transition-colors duration-300 group-hover:text-accent/70 lg:text-7xl"
          >
            {number}
          </p>
          {project.kicker && <p className="label-mono mt-6 text-accent">{project.kicker}</p>}
          <Heading id={titleId} className={`heading text-3xl sm:text-[2.1rem] ${project.kicker ? "mt-3" : "mt-6"}`}>
            {project.name}
          </Heading>

          <dl className="label-mono mt-6 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2.5">
            <dt className="text-faint">Type</dt>
            <dd className="text-muted">{categoryLabels[project.category]}</dd>
            {project.year && (
              <>
                <dt className="text-faint">Year</dt>
                <dd className="text-muted">{project.year}</dd>
              </>
            )}
          </dl>

          <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-start gap-3">
            <ProjectLinks project={project} />
            {project.draft && <DevTodo>draft copy — verify in src/data/projects.ts</DevTodo>}
          </div>
        </header>

        <div className="lg:col-span-8">
          <p className="max-w-2xl text-xl leading-relaxed text-fg sm:text-[1.375rem]">{project.summary}</p>

          <dl className="mt-10 border-t border-line">
            <DetailRow index="A" label="Problem">
              {project.problem}
            </DetailRow>
            <DetailRow index="B" label="Role">
              {project.role ? <p className="mb-4 text-fg">{project.role}</p> : <DevTodo>role</DevTodo>}
              <div className={project.role ? "" : "mt-3"}>
                <BulletList items={project.contributions} />
              </div>
            </DetailRow>
            <DetailRow index="C" label="Challenges">
              <BulletList items={project.challenges} />
            </DetailRow>
            {project.outcome && (
              <DetailRow index="D" label="Outcome">
                <span className="text-fg">{project.outcome}</span>
              </DetailRow>
            )}
          </dl>

          {project.media && (
            <div className="mt-10">
              <ProjectMedia media={project.media} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
