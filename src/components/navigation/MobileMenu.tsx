import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { navItems } from "../../lib/navigation";
import { profile } from "../../data/profile";
import { socialLinks } from "../../data/socials";
import { AvailabilityIndicator } from "../ui/AvailabilityIndicator";
import { ExternalLink } from "../ui/ExternalLink";

const MENU_ID = "mobile-navigation";

export function MobileMenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={MENU_ID}
      data-menu-toggle
      className="-mr-2.5 flex size-11 items-center justify-center text-fg md:hidden"
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      {open ? (
        <X size={20} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onClose();
      document.querySelector<HTMLButtonElement>("[data-menu-toggle]")?.focus();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const links = socialLinks.filter((s) => s.url);

  return (
    <div
      id={MENU_ID}
      className="absolute inset-x-0 top-full flex h-[calc(100dvh-3.5rem)] flex-col justify-between overflow-y-auto animate-menu-in border-t border-line bg-canvas px-5 pt-8 pb-10 sm:px-8 md:hidden"
    >
      <nav aria-label="Mobile">
        <ul className="border-t border-line">
          {navItems.map((item, i) => (
            <li key={item.to} className="border-b border-line">
              <NavLink
                ref={i === 0 ? firstLinkRef : undefined}
                to={item.to}
                end={item.to === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex min-h-16 items-baseline gap-4 py-4 transition-colors duration-200 ${isActive ? "text-fg" : "text-muted"}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span aria-hidden="true" className={`label-mono ${isActive ? "text-accent" : "text-faint"}`}>
                      {item.index}
                    </span>
                    <span className="heading text-3xl">{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-5">
        <AvailabilityIndicator />
        {links.length > 0 && (
          <ul className="flex gap-6">
            {links.map((s) => (
              <li key={s.id}>
                <ExternalLink href={s.url!} className="label-mono text-muted hover:text-fg">
                  {s.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
        <p className="label-mono text-faint">
          {profile.name} · {profile.location}
        </p>
      </div>
    </div>
  );
}
