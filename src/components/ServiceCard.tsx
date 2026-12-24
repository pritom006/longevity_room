import Image from "next/image";
import Link from "next/link";
import { grade, photo } from "@/lib/photos";
import type { Service } from "@/lib/services";

/** A treatment as a tall photograph with its name and summary under it. The whole card is the link. */
export function ServiceCard({ service: s, eager = false }: { service: Service; eager?: boolean }) {
  return (
    <Link href={`/treatments/${s.slug}`} className="rail-card group block h-full">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-pitch">
        <div className={`rail-photo absolute inset-0 ${grade(s.slug)}`}>
          <Image
            src={photo(s.slug)}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
            loading={eager ? "eager" : "lazy"}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pitch/60 to-transparent" />
        <span className="chip absolute bottom-4 left-4">{s.pillar}</span>
      </div>
      <h3 className="h-card mt-5 transition-colors duration-200 group-hover:text-sage-deep">{s.name}</h3>
      <p className="mt-2 pr-4 text-[16px] leading-[25px] text-forest/70">{s.summary}</p>
    </Link>
  );
}
