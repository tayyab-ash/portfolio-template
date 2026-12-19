import { Link } from "react-router";
import { profile, site } from "../../data/profile";
import { email, socialLinks } from "../../data/socials";
import { navItems } from "../../lib/navigation";
import { useLocalTime } from "../../hooks/useLocalTime";
import { Crosshair } from "../ui/Crosshair";
import { DevTodo } from "../ui/DevTodo";
import { ExternalLink } from "../ui/ExternalLink";

export function SiteFooter() {
  const time = useLocalTime(profile.timeZone);
  const links = socialLinks.filter((s) => s.url);
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line">
      <Crosshair className="top-0 left-0 hidden xl:block" />
      <Crosshair className="top-0 left-full hidden xl:block" />

      <div className="grid gap-10 px-5 py-12 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <p className="heading text-xl">{profile.name}</p>
          <p className="mt-2 text-muted">
            {profile.role}, {profile.location}
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label-mono mb-4 text-faint">Index</p>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted transition-colors duration-200 hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="label-mono mb-4 text-faint">Elsewhere</p>
          <ul className="space-y-2">
            {email ? (
              <li>
                <a href={`mailto:${email}`} className="text-muted transition-colors duration-200 hover:text-fg">
                  {email}
                </a>
              </li>
            ) : (
              <li>
                <DevTodo>email in src/data/socials.ts</DevTodo>
              </li>
            )}
            {links.map((s) => (
              <li key={s.id}>
                <ExternalLink href={s.url!} className="text-muted transition-colors duration-200 hover:text-fg">
                  {s.label}
                </ExternalLink>
              </li>
            ))}
            {links.length < socialLinks.length && (
              <li>
                <DevTodo>social URLs in src/data/socials.ts</DevTodo>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="label-mono flex flex-col gap-2 border-t border-dashed border-line px-5 py-5 text-faint sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          © {year} {profile.displayName} · {site.domain}
        </p>
        <p className="flex gap-5">
          <span>
            {profile.timeZoneLabel} <time className="text-muted tabular-nums">{time}</time>
          </span>
          {site.templateUrl ? (
            <ExternalLink
              href={site.templateUrl}
              title="Built from portfolio-template"
              className="transition-colors duration-200 hover:text-accent"
            >
              Rev {__BUILD_DATE__}
            </ExternalLink>
          ) : (
            <span>Rev {__BUILD_DATE__}</span>
          )}
        </p>
      </div>
    </footer>
  );
}
