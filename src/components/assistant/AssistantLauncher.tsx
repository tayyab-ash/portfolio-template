import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { SquareTerminal } from "lucide-react";
import { profile } from "../../data/profile";
import { askEnabled } from "../../lib/ask";
import { AssistantTerminal } from "./AssistantTerminal";

const PANEL_ID = "assistant-panel";
const EDGE = 12;

/**
 * Space taken at the bottom of the screen by the on-screen keyboard, and the height left above it.
 * Fixed elements stay behind the keyboard on most phones, so the panel lifts itself by this much.
 */
function useVisibleViewport(active: boolean) {
  const [box, setBox] = useState({ bottom: 0, height: 0 });

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!active || !viewport) return;
    const measure = () =>
      setBox({
        bottom: Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop),
        height: viewport.height,
      });
    measure();
    viewport.addEventListener("resize", measure);
    viewport.addEventListener("scroll", measure);
    return () => {
      viewport.removeEventListener("resize", measure);
      viewport.removeEventListener("scroll", measure);
    };
  }, [active]);

  return box;
}

/**
 * Phones only: a terminal button in the bottom corner that opens the AI Assistant as a panel.
 * On larger screens the same terminal lives in the home page hero instead.
 */
export function AssistantLauncher() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const viewport = useVisibleViewport(open);

  const close = () => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  };

  // Escape closes the panel, and the page behind it stays still while it is open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!askEnabled) return null;

  const maxHeight = viewport.height ? `${viewport.height - EDGE * 2}px` : `calc(100dvh - ${EDGE * 2}px)`;

  return (
    <div className="sm:hidden">
      {/* Stays mounted (faded out) while the panel is open, so focus can return to it on close. */}
      <m.button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={`Ask the AI Assistant about ${profile.displayName}`}
        tabIndex={open ? -1 : 0}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.9 : 1 }}
        transition={{ duration: 0.2 }}
        className={`fixed right-4 bottom-4 z-30 flex size-13 items-center justify-center border border-accent/40 bg-surface/85 text-accent shadow-[0_12px_30px_-12px_rgb(0_0_0/0.8)] backdrop-blur-md active:scale-95 ${
          open ? "pointer-events-none" : ""
        }`}
      >
        <SquareTerminal size={22} strokeWidth={1.5} aria-hidden="true" />
        <span aria-hidden="true" className="absolute -top-1 -right-1 flex size-2.5">
          <span className="absolute inset-0 animate-pulse-ring bg-accent" />
          <span className="relative size-2.5 bg-accent" />
        </span>
      </m.button>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-canvas/60"
            />
            <m.div
              id={PANEL_ID}
              role="dialog"
              aria-modal="true"
              aria-label="AI Assistant"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
              style={{ bottom: viewport.bottom + EDGE, maxHeight }}
              className="fixed inset-x-3 z-50 h-128"
            >
              <AssistantTerminal variant="panel" onClose={close} />
            </m.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
