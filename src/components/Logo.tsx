import Link from "next/link";

/** The LR monogram from the brand pack, drawn in the current text colour. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 49 55" fill="none" stroke="currentColor" strokeWidth="3.4" aria-hidden="true" className={className}>
      <path d="M3 1v34.5a8.5 8.5 0 0 0 8.5 8.5H27" />
      <path d="M12 11h15a10 10 0 0 1 0 20h-6.5L46 53" />
    </svg>
  );
}

/** tone: cream on dark (footer), forest on light (the header pill). */
export function Logo({ tone = "cream", compact = false }: { tone?: "cream" | "forest"; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 ${tone === "forest" ? "text-forest" : "text-cream"}`}
      aria-label="The Longevity Room, home"
    >
      <Mark className={compact ? "h-[24px] w-auto" : "h-[26px] w-auto md:h-[30px]"} />
      <span
        className={`whitespace-nowrap font-display uppercase leading-none tracking-[0.14em] ${compact ? "text-[13px] md:text-[14px]" : "text-[14px] md:text-[17px]"}`}
      >
        The Longevity Room
      </span>
    </Link>
  );
}
