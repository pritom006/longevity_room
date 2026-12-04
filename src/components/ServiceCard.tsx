import Link from "next/link";
import { kindOf, type Service } from "@/lib/services";
import { Photo } from "./Photo";

function Body({ service: s }: { service: Service }) {
  return (
    <>
      <p className="t-label">{s.pillar}</p>
      <h3 className="t-h3 mt-3">{s.name}</h3>
      <p className="mt-2">{s.summary}</p>
      <div className="mt-6 border-t border-[var(--line)] pt-5">
        <Link href={`/treatments/${s.slug}`} className="t-link card-cover">
          Discover {kindOf(s)}
        </Link>
      </div>
    </>
  );
}

/** Card with a photo on top. Used for therapies everywhere, and for assessments on the home page. */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card card-hover h-full bg-night">
      <Photo
        caption={service.photo.caption}
        tone={service.photo.tone}
        src={`/photos/${service.slug}.jpg`}
        className="h-[240px]"
        sizes="(min-width: 1024px) 30vw, 100vw"
      />
      <div className="p-7">
        <Body service={service} />
      </div>
    </article>
  );
}

/** Text-only card, used for the assessments on the services page. */
export function ServiceCardPlain({ service }: { service: Service }) {
  return (
    <article className="card card-hover h-full bg-forest p-7">
      <Body service={service} />
    </article>
  );
}

/** Full-width card with the photo on the left. Used for Advanced Aesthetics. */
export function ServiceCardWide({ service }: { service: Service }) {
  return (
    <article className="card card-hover grid bg-night sm:grid-cols-[220px_1fr]">
      <Photo
        caption={service.photo.caption}
        tone={service.photo.tone}
        src={`/photos/${service.slug}.jpg`}
        className="h-[160px] sm:h-full sm:min-h-[220px]"
        sizes="220px"
      />
      <div className="p-7">
        <Body service={service} />
      </div>
    </article>
  );
}
