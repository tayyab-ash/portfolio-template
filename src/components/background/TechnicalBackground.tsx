import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useParallaxEnabled } from "../../hooks/useReducedMotion";

const MAJOR = 96;
const MINOR = 24;

/**
 * Fixed drafting-sheet background: grid + dot intersections, a ruler on the
 * left edge, and faint reference lines. Layers drift at different rates as
 * the page scrolls; the wrap-around keeps the oversize layers seamless.
 */
export function TechnicalBackground() {
  const parallax = useParallaxEnabled();
  const { scrollY } = useScroll();

  const gridY = useTransform(scrollY, (v) => -((v * 0.06) % MAJOR));
  const rulerY = useTransform(scrollY, (v) => -((v * 0.18) % MAJOR));

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <m.div
        className="tech-grid absolute inset-x-0 top-0 will-change-transform"
        style={{
          height: `calc(100% + ${MAJOR}px)`,
          y: parallax ? gridY : 0,
          maskImage: "linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.75) 55%, rgb(0 0 0 / 0.4) 100%)",
        }}
      />

      {/* Left-edge ruler, outside the content frame on wide screens. */}
      <m.div
        className="ruler-ticks absolute top-0 left-0 hidden w-4 border-r border-line/70 2xl:block"
        style={{
          height: `calc(100% + ${MAJOR}px)`,
          y: parallax ? rulerY : 0,
          backgroundSize: `10px ${MAJOR}px, 5px ${MINOR}px`,
        }}
      />
    </div>
  );
}
