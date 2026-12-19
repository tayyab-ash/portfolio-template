import { Outlet, ScrollRestoration, useLocation } from "react-router";
import * as m from "motion/react-m";
import { TechnicalBackground } from "../background/TechnicalBackground";
import { SiteHeader } from "../navigation/SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { AssistantLauncher } from "../assistant/AssistantLauncher";

export function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <a
        href="#main"
        className="label-mono sr-only z-50 bg-accent px-4 py-3 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <TechnicalBackground />
      <SiteHeader />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-frame flex-col border-line md:border-x">
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {/* A quick fade between routes. Keyed by path so each page enters on its own. */}
          <m.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            <Outlet />
          </m.div>
        </main>
        <SiteFooter />
      </div>

      <AssistantLauncher />
      <ScrollRestoration />
    </>
  );
}
