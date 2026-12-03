import Link from "next/link";
import { services } from "@/lib/services";

/** The sliding treatment band. The list is rendered twice so the loop never shows a gap. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {services.map((s) => (
        <li key={s.slug} className="flex items-center">
          <Link
            href={`/treatments/${s.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className="px-6 py-[22px] font-display text-[17px] leading-7 tracking-[0.06em] whitespace-nowrap text-cream uppercase transition-colors duration-150 hover:text-amber md:px-10 md:text-[20px]"
          >
            {s.name}
          </Link>
          <span className="size-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <nav aria-label="Treatments and assessments" className="band">
      <div className="band-track">
        {row(false)}
        {row(true)}
      </div>
    </nav>
  );
}
