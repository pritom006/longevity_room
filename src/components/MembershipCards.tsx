import { memberships } from "@/lib/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

/**
 * The three membership levels. On the home page each card leads to the
 * memberships page; on the memberships page it leads to an enquiry (and later
 * to the membership in Fresha). Longevity, the fullest level, sits on forest.
 */
export function MembershipCards({ page = false }: { page?: boolean }) {
  return (
    <ul className="grid gap-3 md:gap-4 lg:grid-cols-3 lg:gap-5">
      {memberships.map((m, i) => (
        <Reveal as="li" key={m.id} delay={i * 120} className="h-full">
          <div
            id={page ? m.id : undefined}
            className={`flex h-full min-h-[300px] scroll-mt-32 flex-col rounded-[24px] p-8 lg:min-h-[360px] lg:p-10 ${
              m.dark ? "bg-forest text-cream" : "sheet text-forest"
            }`}
          >
            <span className={`step-num text-[18px] ${m.dark ? "!text-infrared-glow" : ""}`}>0{i + 1}</span>
            <h3 className={`mt-8 font-display text-[clamp(40px,3.6vw,52px)] leading-none ${m.dark ? "text-cream" : "text-forest"}`}>
              {m.name}
            </h3>
            <p className={`mt-5 max-w-[300px] ${m.dark ? "text-cream/75" : "text-forest/70"}`}>{m.text}</p>
            {m.includes && m.includes.length > 0 && (
              <ul className={`mt-6 space-y-2 text-[15px] leading-6 ${m.dark ? "text-cream/80" : "text-forest/75"}`}>
                {m.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
              {m.price && <span className="text-[17px] font-medium tabular-nums">{m.price}</span>}
              <Button
                href={page ? `/contact?topic=Memberships` : `/memberships#${m.id}`}
                variant={m.dark ? "accent" : "line"}
                small
              >
                {page ? `Join ${m.name}` : `View ${m.name}`}
              </Button>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
