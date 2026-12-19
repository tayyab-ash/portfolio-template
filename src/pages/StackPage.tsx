import { byLevel, principles, proficiency, stackGroups, type Proficiency } from "../data/stack";
import { stackPage } from "../data/pages";
import { usePageMeta } from "../hooks/usePageMeta";
import { Section, SectionHeader } from "../components/ui/Section";
import { Reveal } from "../components/motion/Reveal";

const levelStyles: Record<Proficiency, string> = {
  primary: "border-accent/60 text-accent",
  working: "border-line-strong text-muted",
  familiar: "border-dashed border-line-strong text-faint",
};

function LevelMark({ level }: { level: Proficiency }) {
  return (
    <span
      className={`inline-flex w-[5.5rem] shrink-0 justify-center border py-0.5 font-mono text-[0.625rem] tracking-[0.12em] uppercase ${levelStyles[level]}`}
    >
      {proficiency[level].label}
    </span>
  );
}

export default function StackPage() {
  usePageMeta(stackPage.meta);

  const levels = Object.keys(proficiency) as Proficiency[];

  return (
    <>
      <Section divider={false} labelledBy="stack-title" className="pt-16 pb-20 sm:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal immediate className="lg:col-span-7">
            <SectionHeader as="h1" index="02" label="Stack" titleId="stack-title" title={stackPage.title}>
              <p>{stackPage.intro}</p>
            </SectionHeader>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-5 lg:pt-[4.25rem]">
            <p id="legend-label" className="label-mono border-t border-line py-3 text-faint">
              Legend
            </p>
            <dl aria-labelledby="legend-label">
              {levels.map((level) => (
                <div key={level} className="flex items-start gap-4 border-t border-dashed border-line py-3.5">
                  <dt>
                    <LevelMark level={level} />
                  </dt>
                  <dd className="text-[0.9375rem] leading-snug text-muted">{proficiency[level].description}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      {stackGroups.map((group, gi) => (
        <Section key={group.id} labelledBy={`stack-${group.id}`} className="py-14 md:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p aria-hidden="true" className="label-mono text-faint">
                02.{gi + 1}
              </p>
              <h2 id={`stack-${group.id}`} className="heading mt-3 text-2xl sm:text-3xl">
                {group.title}
              </h2>
              <p className="mt-3 max-w-sm leading-relaxed text-muted">{group.summary}</p>
            </div>

            <ul className="border-t border-line lg:col-span-8">
              {byLevel(group.items).map((item) => (
                <li
                  key={item.name}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-4 transition-colors duration-200 hover:bg-surface/60 sm:grid-cols-[minmax(0,15rem)_1fr_auto] sm:px-3"
                >
                  <span className={item.level === "primary" ? "text-fg" : "text-fg/90"}>{item.name}</span>
                  <span className="col-span-2 row-start-2 font-mono text-xs text-faint sm:col-span-1 sm:row-start-auto">
                    {item.note}
                  </span>
                  <span className="col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto">
                    <LevelMark level={item.level} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section labelledBy="principles-title" className="py-20 md:py-28">
        <Reveal>
          <SectionHeader index="03" label="Principles" titleId="principles-title" title={stackPage.principlesTitle} />
        </Reveal>

        <ol className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, i) => (
            <li key={principle.title} className="bg-canvas p-6 sm:p-8">
              <p aria-hidden="true" className="label-mono text-accent">
                P{String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="heading mt-5 text-lg">{principle.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{principle.body}</p>
            </li>
          ))}
          <li aria-hidden="true" className="hidden bg-canvas lg:block">
            <div className="flex h-full items-end p-8">
              <p className="label-mono text-faint">End of list · rev {__BUILD_DATE__}</p>
            </div>
          </li>
        </ol>
      </Section>
    </>
  );
}
