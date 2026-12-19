import { profile, site } from "../data/profile";
import { Crosshair } from "../components/ui/Crosshair";

const now = profile.hero.meta.find((field) => field.key === "NOW")?.value;

/**
 * 1200×630 share card. Open /og.html on the dev server and export #og-card.
 * Copy comes from profile data so the card stays aligned with the site.
 */
export function OgCard() {
  const { text, emphasis } = profile.hero.headline;
  const emphasisAt = text.indexOf(emphasis);

  return (
    <article id="og-card" className="relative h-[630px] w-[1200px] overflow-hidden bg-canvas text-fg">
      <div aria-hidden="true" className="tech-grid absolute inset-0" />

      <div aria-hidden="true" className="absolute top-12 right-24 bottom-12 left-24 border border-line-strong">
        <Crosshair className="top-0 left-0" />
        <Crosshair className="top-0 left-full" />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />
      </div>

      <div className="absolute top-12 right-24 bottom-12 left-24 flex flex-col px-10 pt-9">
        <header className="flex items-center justify-between">
          <p className="font-mono text-[13px] tracking-[0.16em] text-muted uppercase">{site.domain}</p>
          <p className="font-mono text-[13px] tracking-[0.16em] text-faint uppercase">Sheet 00 — Index</p>
        </header>

        <p className="mt-16 flex items-center gap-3.5 font-mono text-[13px] tracking-[0.16em] text-muted uppercase">
          <span aria-hidden="true" className="h-[1.5px] w-7 bg-accent" />
          {profile.hero.eyebrow}
        </p>

        {/* The headline wraps on its own; the emphasis gets the accent underline. */}
        <h1 className="display mt-7 text-[72px]">
          {emphasisAt === -1 ? (
            text
          ) : (
            <>
              {text.slice(0, emphasisAt)}
              <span className="relative inline-block whitespace-nowrap">
                {emphasis}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                  className="absolute top-[104%] left-0 h-[0.16em] w-full overflow-visible"
                >
                  <path
                    d="M0 2H100"
                    className="stroke-accent"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    fill="none"
                  />
                </svg>
              </span>
              {text.slice(emphasisAt + emphasis.length)}
            </>
          )}
        </h1>

        <footer className="mt-auto -mx-10 flex items-end justify-between border-t border-line px-10 py-7">
          <p className="text-[22px] leading-none font-medium tracking-[-0.02em]">{profile.name}</p>
          <div className="flex flex-col items-end gap-2.5">
            <p className="font-mono text-[13px] leading-none tracking-[0.14em] text-muted uppercase">
              {profile.location}
            </p>
            {now && <p className="font-mono text-[13px] leading-none tracking-[0.14em] text-faint uppercase">{now}</p>}
          </div>
        </footer>
      </div>
    </article>
  );
}
