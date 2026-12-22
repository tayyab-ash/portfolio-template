import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ProjectFlow } from "../../data/projects";

/**
 * A flow written as text in projects.ts, drawn as numbered boxes joined by arrows:
 * a row on wide screens, a column on phones.
 */
export function ProjectFlowDiagram({ flow }: { flow: ProjectFlow }) {
  return (
    <figure className="border border-line bg-canvas">
      <div className="label-mono border-b border-line px-4 py-3 text-faint">
        <span aria-hidden="true" className="mr-3 text-accent">
          FLOW
        </span>
        <span className="text-muted">{flow.title}</span>
      </div>

      <ol className="flex flex-col items-stretch gap-0 p-5 sm:p-8 md:flex-row md:flex-wrap md:items-center md:gap-y-4">
        {flow.steps.map((step, i) => (
          <Fragment key={`${step.label}-${i}`}>
            {i > 0 && (
              <li aria-hidden="true" className="flex justify-center py-1.5 text-faint md:px-2 md:py-0">
                <ArrowDown size={14} strokeWidth={1.5} className="md:hidden" />
                <ArrowRight size={14} strokeWidth={1.5} className="hidden md:block" />
              </li>
            )}
            <li className="border border-line-strong bg-surface/60 px-3.5 py-2.5 md:max-w-[13rem]">
              <p className="label-mono text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-fg">{step.label}</p>
              {step.detail && <p className="mt-1 text-[0.8125rem] leading-snug text-muted">{step.detail}</p>}
            </li>
          </Fragment>
        ))}
      </ol>

      {flow.caption && (
        <figcaption className="border-t border-line px-4 py-3 text-[0.8125rem] text-faint">{flow.caption}</figcaption>
      )}
    </figure>
  );
}
