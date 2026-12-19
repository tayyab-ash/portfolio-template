import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, type Project } from "../../data/projects";
import { Reveal } from "../motion/Reveal";

interface FeaturedProjectRowProps {
  project: Project;
  index: number;
}

export function FeaturedProjectRow({ project, index }: FeaturedProjectRowProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal as="li" delay={index * 0.06} className="border-b border-line">
      <Link
        to={`/work#${project.slug}`}
        aria-label={`${project.name}: read project notes`}
        className="group -mx-5 grid gap-x-8 gap-y-4 px-5 py-8 transition-colors duration-300 hover:bg-surface/70 sm:-mx-8 sm:px-8 md:grid-cols-12 md:py-10 lg:-mx-12 lg:px-12"
      >
        <div className="flex items-center justify-between md:col-span-1 md:block">
          <span className="label-mono text-faint transition-colors duration-200 group-hover:text-accent">{number}</span>
          <ArrowUpRight
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-faint transition-colors duration-200 group-hover:text-accent md:hidden"
          />
        </div>

        <div className="md:col-span-5">
          <h3 className="heading text-2xl transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
            {project.name}
          </h3>
          <p className="label-mono mt-3 text-faint">
            <span className={project.kicker ? "text-accent" : undefined}>
              {project.kicker ?? categoryLabels[project.category]}
            </span>
            {project.year && <> · {project.year}</>}
          </p>
        </div>

        <div className="md:col-span-5">
          <p className="leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-4 font-mono text-xs text-faint">{project.stack.join("  /  ")}</p>
        </div>

        <div className="hidden justify-end md:col-span-1 md:flex">
          <ArrowUpRight
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
            className="text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>
      </Link>
    </Reveal>
  );
}
