import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ServiceCard } from "@/components/ServiceCard";
import { services, getService, byGroup, type Service } from "@/lib/services";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Every service page is pre-rendered to static HTML at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/treatments/${s.slug}` });
}

/** Up to three other services to show at the foot of the page, with the label and heading for that row. */
function related(s: Service) {
  if (s.group === "assessment") {
    return { label: "Pairs well with", title: "Other assessments", items: byGroup("assessment").filter((x) => x.slug !== s.slug) };
  }
  const therapies = byGroup("therapy").filter((x) => x.slug !== s.slug).slice(0, 3);
  return s.group === "therapy"
    ? { label: "Pairs well with", title: "Other recovery therapies", items: therapies }
    : { label: "Also at Rossington Hall", title: "Recovery therapies", items: therapies };
}

export default async function TreatmentPage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const more = related(s);
  // Length and price appear once confirmed. With neither known, the band is left out
  // rather than showing a lone "Where" (the venue is already in the page intro).
  const known = [
    s.duration && { label: "Session length", value: s.duration },
    s.price && { label: "Price", value: s.price },
  ].filter((f): f is { label: string; value: string } => Boolean(f));
  const facts = known.length ? [...known, { label: "Where", value: site.venue }] : [];
  const cols = facts.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.name, path: `/treatments/${s.slug}` },
        ]}
        label={s.pillar}
        title={s.name}
        intro={s.summary}
        photo={{ caption: s.photo.caption, tone: s.photo.tone, src: `/photos/${s.slug}.jpg` }}
      >
        <Button href={`/booking?treatment=${s.slug}`}>Book {s.name}</Button>
      </PageHero>

      {facts.length > 0 && (
        <div className="wrap -mt-6 lg:-mt-10">
          <Reveal>
            <dl className={`card grid bg-forest ${cols}`}>
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="border-b border-[var(--line)] px-7 py-8 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0 lg:px-[60px] lg:py-14"
                >
                  <dt className="t-label">{f.label}</dt>
                  <dd className="t-h3 mt-5 font-display text-cream lg:mt-16">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      )}

      <section aria-labelledby="expect-heading" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-20">
          <div>
            <SectionHead label={s.group === "assessment" ? "Your assessment" : "Your session"} id="expect-heading" title="What to expect" />
            <ol className="mt-8 border-t border-[var(--line)] lg:mt-10">
              {s.steps.map((step, i) => (
                <li key={step}>
                  <Reveal delay={i * 120} duration={500} className="flex gap-6 border-b border-[var(--line)] py-6">
                    <span className="t-num mt-1.5 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <p className="t-lead">{step}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid content-start gap-6">
            <Reveal>
              <div className="card bg-forest p-8">
                <p className="t-label">How it feels</p>
                <h3 className="t-h3 mt-3">{s.feel.title}</h3>
                <p className="mt-3">{s.feel.text}</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-brand bg-cream p-7 text-forest">
                <p className="t-label !text-forest">Good to know</p>
                <p className="t-small mt-2.5">{s.goodToKnow}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label={more.label} id="related-heading" title={more.title} />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {more.items.map((r, i) => (
              <li key={r.slug}>
                <Reveal delay={i * 100} className="h-full">
                  <ServiceCard service={r} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-20">
          <SectionHead label="Questions" id="faq-heading" title={`${s.name} questions`} />
          <Faq faqs={s.faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
