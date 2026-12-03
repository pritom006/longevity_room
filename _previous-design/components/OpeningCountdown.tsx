"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** Days left until opening. Worked out in the browser so a cached page never shows a stale number, and hidden once the date has passed. */
export function OpeningCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const ms = new Date(`${site.openingDate}T00:00:00`).getTime() - Date.now();
    setDays(Math.ceil(ms / 86_400_000));
  }, []);

  if (days === null || days <= 0) return null;

  return (
    <p className="swap-in mt-8 flex items-baseline gap-3">
      <span className="font-serif text-6xl leading-none text-mist tabular-nums">{days}</span>
      <span className="text-glacier/75">{days === 1 ? "day until we open" : "days until we open"}</span>
    </p>
  );
}
