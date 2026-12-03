import Link from "next/link";
import type { Service } from "@/lib/services";

/** Row-based treatment list: name, detail, summary, duration. Each row links to its own page. */
export function ServiceList({ items, tone = "light" }: { items: Service[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ul className={`border-t ${dark ? "border-glacier/20" : "border-frost"}`}>
      {items.map((s) => (
        <li key={s.slug} className={`border-b ${dark ? "border-glacier/20" : "border-frost"}`}>
          <Link
            href={`/treatments/${s.slug}`}
            className={`group grid gap-2 py-7 md:grid-cols-[1.1fr_1.4fr_auto] md:items-baseline md:gap-10 ${dark ? "hover:bg-white/[0.03]" : "hover:bg-white/60"} -mx-4 px-4 transition-colors`}
          >
            <span className="flex items-baseline gap-4">
              <span className={`font-serif text-2xl md:text-3xl ${dark ? "text-mist" : "text-fjord"} group-hover:underline decoration-aspen decoration-1 underline-offset-[6px]`}>
                {s.name}
              </span>
              <span className={`text-sm ${dark ? "text-aspen-light" : "text-aspen-deep"} whitespace-nowrap`}>{s.detail}</span>
            </span>
            <span className={dark ? "text-glacier/75" : "text-slate"}>{s.summary}</span>
            <span className={`text-sm ${dark ? "text-glacier/60" : "text-slate"} whitespace-nowrap`}>
              {s.duration}
              {s.price ? `, ${s.price}` : ""}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="ml-3 hidden -translate-x-1 opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:inline-block"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
