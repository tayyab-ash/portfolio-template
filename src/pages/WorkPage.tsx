import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { categoryLabels, projects, type ProjectCategory } from "../data/projects";
import { experience } from "../data/profile";
import { workPage } from "../data/pages";
import { usePageMeta } from "../hooks/usePageMeta";
import { FeaturedProjectRow } from "../components/projects/FeaturedProjectRow";
import { Section, SectionHeader } from "../components/ui/Section";
import { Reveal } from "../components/motion/Reveal";

/** Category filters appear once there are enough projects to make them useful. */
const FILTER_MIN_PROJECTS = 5;

type Filter = ProjectCategory | "all";

/** The project index. Each project has its own page at /work/:slug. */
export default function WorkPage() {
  usePageMeta(workPage.meta);
  const { hash } = useLocation();
  const navigate = useNavigate();

  // Older links pointed at /work#slug. Send them to the project's own page.
  useEffect(() => {
    const slug = hash.slice(1);
    if (slug && projects.some((p) => p.slug === slug)) navigate(`/work/${slug}`, { replace: true });
  }, [hash, navigate]);

  const [filter, setFilter] = useState<Filter>("all");

  const categories = [...new Set(projects.map((p) => p.category))];
  const showFilters = projects.length >= FILTER_MIN_PROJECTS && categories.length > 1;
  const entries = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || project.category === filter);

  return (
    <>
      <Section divider={false} labelledBy="work-title" className="pt-16 pb-6 sm:pt-20 lg:pt-24">
        <Reveal immediate className="max-w-3xl">
          <SectionHeader as="h1" index="01" label="Work" titleId="work-title" title={workPage.title}>
            <p>{workPage.intro}</p>
          </SectionHeader>
        </Reveal>

        {showFilters && (
          <div role="group" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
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

      <Section divider={false} labelledBy="projects-title" className="pb-16 md:pb-20">
        <h2 id="projects-title" className="label-mono flex items-center justify-between pb-3 text-faint">
          <span>
            <span className="text-accent">§01.1</span>
            <span className="mx-2 text-line-strong">/</span>
            Projects
          </span>
          <span>{String(entries.length).padStart(2, "0")} entries</span>
        </h2>
        <ul className="border-t border-line">
          {entries.map(({ project, index }) => (
            <FeaturedProjectRow key={project.slug} project={project} index={index} />
          ))}
        </ul>
      </Section>

      <Section labelledBy="experience-title" className="py-16 md:py-20">
        <h2 id="experience-title" className="label-mono text-faint">
          <span className="text-accent">§01.2</span>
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
    </>
  );
}
