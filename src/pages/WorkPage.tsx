import { useState, type MouseEvent } from "react";
import { categoryLabels, projects, type ProjectCategory } from "../data/projects";
import { experience } from "../data/profile";
import { workPage } from "../data/pages";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProjectEntry } from "../components/projects/ProjectEntry";
import { Section, SectionHeader } from "../components/ui/Section";
import { Reveal } from "../components/motion/Reveal";

/** Category filters appear once there are enough projects to make them useful. */
const FILTER_MIN_PROJECTS = 5;

type Filter = ProjectCategory | "all";

/** Scroll to a project smoothly, unless the visitor prefers reduced motion. */
function scrollToProject(event: MouseEvent<HTMLAnchorElement>, slug: string) {
  const target = document.getElementById(slug);
  if (!target) return;
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${slug}`);
}

export default function WorkPage() {
  usePageMeta(workPage.meta);

  const [filter, setFilter] = useState<Filter>("all");

  const categories = [...new Set(projects.map((p) => p.category))];
  const showFilters = projects.length >= FILTER_MIN_PROJECTS && categories.length > 1;
  const entries = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || project.category === filter);

  return (
    <>
      <Section divider={false} labelledBy="work-title" className="pt-16 pb-6 sm:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal immediate className="lg:col-span-8">
            <SectionHeader as="h1" index="01" label="Work" titleId="work-title" title={workPage.title}>
              <p>{workPage.intro}</p>
            </SectionHeader>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-4 lg:pt-[4.25rem]">
            <nav aria-label="Projects on this page" className="border-t border-line">
              <p className="label-mono py-3 text-faint">Contents</p>
              <ol>
                {projects.map((project, i) => (
                  <li key={project.slug} className="border-t border-dashed border-line">
                    <a
                      href={`#${project.slug}`}
                      onClick={(event) => scrollToProject(event, project.slug)}
                      className="group flex min-h-11 items-baseline gap-4 py-2.5 text-muted transition-colors duration-200 hover:text-fg"
                    >
                      <span className="label-mono text-faint transition-colors duration-200 group-hover:text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 transition-transform duration-200 group-hover:translate-x-1">
                        {project.name}
                      </span>
                      <span className={`label-mono hidden sm:inline ${project.kicker ? "text-accent" : "text-faint"}`}>
                        {project.kicker ?? categoryLabels[project.category]}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        </div>

        {showFilters && (
          <div role="group" aria-label="Filter by category" className="mt-4 mb-10 flex flex-wrap gap-2">
            {(["all", ...categories] as Filter[]).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className={`label-mono min-h-10 border px-3 transition-colors duration-200 ${
                  filter === value
                    ? "border-accent text-accent"
                    : "border-line-strong text-muted hover:border-fg hover:text-fg"
                }`}
              >
                {value === "all" ? "All" : categoryLabels[value]}
              </button>
            ))}
          </div>
        )}
      </Section>

      <Section labelledBy="experience-title" className="py-16 md:py-20">
        <h2 id="experience-title" className="label-mono text-faint">
          <span className="text-accent">§01.1</span>
          <span className="mx-2 text-line-strong">/</span>
          Experience
        </h2>
        <ol className="mt-8 border-t border-line">
          {experience.map((job, i) => (
            <Reveal
              as="li"
              key={job.org}
              delay={i * 0.06}
              className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8"
            >
              <p className="label-mono text-faint md:col-span-3">{job.dates}</p>
              <div className="md:col-span-9">
                <h3 className="heading text-xl">
                  {job.role}
                  <span className="text-muted"> · {job.org}</span>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{job.summary}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <div className="mt-10">
        {entries.map(({ project, index }) => (
          <ProjectEntry key={project.slug} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
