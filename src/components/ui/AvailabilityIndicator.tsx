import { profile } from "../../data/profile";

const dotColor = {
  available: "bg-accent",
  limited: "bg-amber-300",
  unavailable: "bg-faint",
} as const;

export function AvailabilityIndicator({ className = "" }: { className?: string }) {
  const { status, label } = profile.availability;

  return (
    <p className={`label-mono flex items-center gap-2.5 text-muted ${className}`}>
      <span className="relative flex size-1.5" aria-hidden="true">
        {status !== "unavailable" && (
          <span className={`absolute inset-0 rounded-full ${dotColor[status]} animate-pulse-ring`} />
        )}
        <span className={`relative size-1.5 rounded-full ${dotColor[status]}`} />
      </span>
      <span>{label}</span>
    </p>
  );
}
