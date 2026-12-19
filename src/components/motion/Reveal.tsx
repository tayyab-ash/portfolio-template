import type { ReactNode } from "react";
import * as m from "motion/react-m";

const easeOut = [0.25, 1, 0.5, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view (above-the-fold content). */
  immediate?: boolean;
  as?: "div" | "li" | "article";
}

/**
 * Short fade-and-rise. Under reduced motion, MotionConfig drops the transform
 * and the content simply fades in.
 */
export function Reveal({ children, className, delay = 0, immediate = false, as = "div" }: RevealProps) {
  const Component = m[as];
  const target = { opacity: 1, y: 0 };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 14 }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration: 0.5, delay, ease: easeOut }}
    >
      {children}
    </Component>
  );
}
