import { useMediaQuery } from "./useMediaQuery";

export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** Parallax runs only on larger screens and when the user hasn't asked for less motion. */
export function useParallaxEnabled(): boolean {
  const reduced = useReducedMotion();
  const largeScreen = useMediaQuery("(min-width: 768px)");
  return largeScreen && !reduced;
}
