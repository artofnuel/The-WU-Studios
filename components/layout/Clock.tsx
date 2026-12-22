"use client";

import { useEffect, useState } from "react";

/**
 * Live studio clock ("STUDIO 14:22"). Rendered on the client only so the
 * prerendered shell never bakes in a stale time (Cache Components rule).
 */
export function Clock({
  timeZone = "Africa/Lagos",
  className,
  suffix,
}: {
  timeZone?: string;
  className?: string;
  /** Optional trailing label, e.g. "WAT" */
  suffix?: string;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let formatter: Intl.DateTimeFormat;
    try {
      formatter = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone,
      });
    } catch {
      formatter = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    }
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <span className={className}>
      <span className="tabular-nums" suppressHydrationWarning>
        {time ?? "--:--"}
      </span>
      {suffix ? <span className="ml-1.5 opacity-60">{suffix}</span> : null}
    </span>
  );
}
