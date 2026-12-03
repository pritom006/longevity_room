import Link from "next/link";
import { memberships } from "@/lib/site";
import { Reveal } from "./Reveal";

/**
 * The three membership levels. On the home page each card links to the
 * memberships page; on the memberships page it leads to an enquiry.
 */
export function MembershipCards({ page = false }: { page?: boolean }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3 lg:gap-7">
      {memberships.map((m, i) => (
        <li key={m.id} id={page ? m.id : undefined}>
          <Reveal delay={i * 100} className="h-full">
            <article
              className={`card card-small card-hover flex h-full flex-col p-9 ${m.dark ? "bg-night" : "bg-forest"}`}
            >
              <h3 className="t-statement">{m.name}</h3>
              <p className="t-lead mt-4 text-cream/85">{m.text}</p>
              {page && <p className="mt-3 text-[15px] leading-6 text-sage">What is included and pricing: to be confirmed.</p>}
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                  <span className="text-[14px] leading-[22px] text-sage">Details to be confirmed</span>
                  <Link
                    href={page ? "/contact?topic=Memberships" : `/memberships#${m.id}`}
                    className="t-link card-cover shrink-0"
                    aria-label={page ? `Become a ${m.name} member` : `View the ${m.name} membership`}
                  >
                    {page ? "Become a member" : "View membership"}
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
