interface CrosshairProps {
  className?: string;
}

/** 11px registration mark. Position it with `className`; it centres on its own origin. */
export function Crosshair({ className = "" }: CrosshairProps) {
  return (
    <svg
      viewBox="0 0 11 11"
      width="11"
      height="11"
      aria-hidden="true"
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-faint ${className}`}
    >
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
