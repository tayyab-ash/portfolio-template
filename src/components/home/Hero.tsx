import { useRef } from "react";
import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { profile } from "../../data/profile";
import { useParallaxEnabled } from "../../hooks/useReducedMotion";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../motion/Reveal";
import { AssistantTerminal } from "../assistant/AssistantTerminal";

function Headline() {
  const { text, emphasis } = profile.hero.headline;
  const at = text.indexOf(emphasis);

  if (at === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, at)}
      <span className="relative inline-block whitespace-nowrap">
        {emphasis}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          className="absolute top-[102%] left-0 h-[0.2em] w-full overflow-visible"
        >
          <path d="M0 2H100" className="stroke-accent" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      </span>
      {text.slice(at + emphasis.length)}
    </>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const parallax = useParallaxEnabled();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The diagram lags behind the page; the annotation layer drifts the other way.
  const diagramY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const labelsY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const { hero } = profile;

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative">
      <m.div
        aria-hidden="true"
        style={{ y: parallax ? labelsY : 0 }}
        className="label-mono pointer-events-none absolute inset-0 hidden text-[0.625rem] text-faint xl:block"
      >
        <span className="absolute top-6 left-12">X 0000 · Y 0000</span>
        <span className="absolute top-6 right-12">{profile.coordinates}</span>
        <span className="absolute top-1/2 right-5 translate-x-1/2 rotate-90">Sheet 00 — Index</span>
      </m.div>

      <div className="grid gap-14 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:pt-28 lg:pb-24">
        <div className="lg:col-span-7">
          <Reveal immediate>
            <p className="label-mono flex items-center gap-3 text-muted">
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal immediate delay={0.06}>
            <h1 id="hero-title" className="display mt-8 text-[2.65rem] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
              <Headline />
            </h1>
          </Reveal>

          <Reveal immediate delay={0.12}>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{hero.intro}</p>
          </Reveal>

          <Reveal immediate delay={0.18} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={hero.primaryCta.to} icon={<ArrowRight size={16} strokeWidth={1.5} />}>
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink to={hero.secondaryCta.to} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </Reveal>
        </div>

        <m.div style={{ y: parallax ? diagramY : 0 }} className="hidden sm:block lg:col-span-5 lg:-mr-2">
          <Reveal immediate delay={0.25} className="mx-auto max-w-lg lg:mr-0 lg:ml-auto lg:max-w-120">
            <AssistantTerminal />
          </Reveal>
        </m.div>
      </div>

      <Reveal immediate delay={0.3}>
        <dl className="grid border-t border-line lg:grid-cols-[1fr_1.5fr_1fr] lg:divide-x lg:divide-line">
          {hero.meta.map((field) => (
            <div
              key={field.key}
              className="flex items-baseline gap-4 border-b border-line px-5 py-4 last:border-b-0 sm:px-8 lg:border-b-0 lg:first:pl-12"
            >
              <dt className="label-mono w-12 shrink-0 text-faint">
                <span className="sr-only">{field.label}</span>
                <span aria-hidden="true">{field.key}</span>
              </dt>
              <dd className="text-[0.9375rem] text-fg">{field.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
