import { useEffect, useState } from "react";

function format(timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

/** "HH:MM" in the given IANA time zone, refreshed every 30 seconds. */
export function useLocalTime(timeZone: string): string {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = window.setInterval(() => setTime(format(timeZone)), 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
