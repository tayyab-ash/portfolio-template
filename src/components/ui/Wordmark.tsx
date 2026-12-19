import { Link } from "react-router";
import { profile } from "../../data/profile";

export function Wordmark({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className="group inline-flex min-h-11 items-center gap-2.5 font-mono text-[0.8125rem] font-medium tracking-[0.14em]"
      aria-label={`${profile.displayName} — home`}
    >
      <span aria-hidden="true" className="relative size-3 border border-fg">
        <span className="absolute -right-px -bottom-px size-1.5 bg-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
      </span>
      <span aria-hidden="true">
        {profile.wordmark.lead}
        <span className="text-accent">{profile.wordmark.trail}</span>
      </span>
    </Link>
  );
}
