import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { education } from "../../data/profile";
import { homePage } from "../../data/pages";
import { featuredProjects } from "../../data/projects";
import { byLevel, stackGroups, type StackItem } from "../../data/stack";
import { email } from "../../data/socials";
import { ButtonLink } from "../ui/ButtonLink";
import { Section, SectionHeader } from "../ui/Section";
import { Reveal } from "../motion/Reveal";
import { FeaturedProjectRow } from "../projects/FeaturedProjectRow";

const sectionY = "py-20 md:py-28";

function TextLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="label-mono group inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-200 hover:text-accent"
    >
      {children}
      <ArrowRight
        size={14}
        strokeWidth={1.5}
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function SelectedWork() {
  return (
    <Section labelledBy="selected-work-title" className={sectionY}>
      <Reveal>
        <SectionHeader
          index="01"
          label="Selected work"
          titleId="selected-work-title"
          title={homePage.selectedWork.title}
          aside={<span>{String(featuredProjects.length).padStart(2, "0")} entries</span>}
        />
      </Reveal>
      <ul className="border-t border-line">
        {featuredProjects.map((project, i) => (
          <FeaturedProjectRow key={project.slug} project={project} index={i} />
        ))}
      </ul>
      <div className="mt-8 flex justify-end">
        <TextLink to="/work">All project notes</TextLink>
      </div>
    </Section>
  );
}

export function Approach() {
  const { approach } = homePage;

  return (
    <Section labelledBy="approach-title" className={sectionY}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionHeader index="02" label="Approach" titleId="approach-title" title={approach.title}>
            <p>{approach.intro}</p>
          </SectionHeader>
        </Reveal>

        <ol className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-7 lg:mt-17">
          {approach.points.map((point, i) => (
            <Reveal
              as="li"
              key={point.title}
              delay={i * 0.06}
              className="bg-canvas p-6 transition-colors duration-300 hover:bg-surface sm:p-8"
            >
              <p aria-hidden="true" className="label-mono text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="heading mt-5 text-lg">{point.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{point.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function topItems(items: StackItem[], count: number) {
  return byLevel(items).slice(0, count);
}

export function TechnicalRange() {
  return (
    <Section labelledBy="range-title" className={sectionY}>
      <Reveal>
        <SectionHeader
          index="03"
          label="Technical range"
          titleId="range-title"
          title={homePage.technicalRange.title}
          aside={
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 bg-accent" /> primary tools
            </span>
          }
        />
      </Reveal>

      <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {stackGroups.map((group, i) => (
          <Reveal
            key={group.id}
            delay={(i % 3) * 0.06}
            className="border-r border-b border-line p-6 transition-colors duration-300 hover:bg-surface/60"
          >
            <h3 className="label-mono flex items-center justify-between text-muted">
              <span>{group.shortTitle}</span>
              <span aria-hidden="true" className="text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </h3>
            <ul className="mt-6 space-y-2">
              {topItems(group.items, 4).map((item) => (
                <li key={item.name} className="flex items-baseline gap-2.5 text-[0.9375rem]">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 shrink-0 -translate-y-0.5 ${item.level === "primary" ? "bg-accent" : "border border-line-strong"}`}
                  />
                  <span className={item.level === "primary" ? "text-fg" : "text-muted"}>{item.name}</span>
                  {item.level === "primary" && <span className="sr-only">(primary)</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <TextLink to="/stack">Full stack breakdown</TextLink>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section labelledBy="education-title" className={sectionY}>
      <Reveal>
        <SectionHeader index="04" label="Education" titleId="education-title" title={homePage.education.title} />
      </Reveal>
      <ol className="border-t border-line">
        {education.map((item, i) => (
          <Reveal
            as="li"
            key={item.credential}
            delay={i * 0.06}
            className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8"
          >
            <p className="label-mono text-faint md:col-span-3">{item.dates}</p>
            <div className="md:col-span-9">
              <h3 className="heading text-xl">
                {item.credential}
                {item.detail && <span className="text-muted"> · {item.detail}</span>}
              </h3>
              <p className="mt-2 text-muted">{item.org}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function ContactCta() {
  const { contactCta } = homePage;

  return (
    <Section labelledBy="cta-title" className={sectionY}>
      <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="label-mono text-faint">
            <span className="text-accent">§05</span>
            <span className="mx-2 text-line-strong">/</span>
            <span className="text-muted">Contact</span>
          </p>
          <h2 id="cta-title" className="display mt-8 text-4xl sm:text-5xl lg:text-6xl">
            {contactCta.title}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-muted">{contactCta.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact" icon={<ArrowRight size={16} strokeWidth={1.5} />}>
              Start a conversation
            </ButtonLink>
            {email && (
              <ButtonLink href={`mailto:${email}`} variant="secondary">
                {email}
              </ButtonLink>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
