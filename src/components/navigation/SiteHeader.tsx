import { useState } from "react";
import { NavLink } from "react-router";
import { navItems } from "../../lib/navigation";
import { getSocial } from "../../data/socials";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { AvailabilityIndicator } from "../ui/AvailabilityIndicator";
import { GithubIcon } from "../ui/BrandIcons";
import { ThemeSwitch } from "../ui/ThemeSwitch";
import { DevTodo } from "../ui/DevTodo";
import { ExternalLink } from "../ui/ExternalLink";
import { Wordmark } from "../ui/Wordmark";
import { MobileMenu, MobileMenuButton } from "./MobileMenu";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const open = menuOpen && !isDesktop;
  const github = getSocial("github");
  const blog = getSocial("blog");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-14 max-w-frame items-center justify-between gap-6 border-line px-5 sm:px-8 md:border-x lg:px-12">
        <Wordmark onNavigate={() => setMenuOpen(false)} />

        <nav aria-label="Primary" className="hidden h-full md:block">
          <ul className="flex h-full items-stretch gap-1">
            {navItems.map((item) => (
              <li key={item.to} className="flex">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `group label-mono relative flex items-center gap-2 px-3 transition-colors duration-200 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        aria-hidden="true"
                        className={`transition-colors duration-200 ${isActive ? "text-accent" : "text-faint group-hover:text-muted"}`}
                      >
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 -bottom-px h-px origin-left transition-transform duration-300 ease-(--ease-out-quart) ${
                          isActive ? "scale-x-100 bg-accent" : "scale-x-0 bg-line-strong group-hover:scale-x-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <AvailabilityIndicator className="hidden lg:flex" />
          {blog.url && (
            <ExternalLink
              href={blog.url}
              className="label-mono hidden text-muted transition-colors duration-200 hover:text-fg md:block"
            >
              {blog.label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          )}
          {github.url ? (
            <ExternalLink
              href={github.url}
              className="-mx-2.5 hidden size-11 items-center justify-center text-muted transition-colors duration-200 hover:text-fg md:flex"
              aria-label="GitHub profile"
            >
              <GithubIcon size={17} />
            </ExternalLink>
          ) : (
            <span className="hidden md:inline-flex">
              <DevTodo>GitHub URL</DevTodo>
            </span>
          )}
          <ThemeSwitch />
          <MobileMenuButton open={open} onToggle={() => setMenuOpen((v) => !v)} />
        </div>
      </div>

      {open && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
