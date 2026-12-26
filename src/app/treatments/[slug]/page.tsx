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
import { ownPhoto } from "@/lib/photos";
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

/** Up to three other services to show at the foot of the page, with the heading for that row. */
function related(s: Service) {
  if (s.group === "assessment") {
    return { title: "Other assessments", items: byGroup("assessment").filter((x) => x.slug !== s.slug) };
  }
  const therapies = byGroup("therapy").filter((x) => x.slug !== s.slug).slice(0, 3);
  return { title: s.group === "therapy" ? "Pairs well with" : "Also at Rossington Hall", items: therapies };
}

export default async function TreatmentPage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const more = related(s);
  // Length and price appear once confirmed. With neither known, the strip is left out
  // rather than showing a lone "Where" (the venue is already in the page intro).
  const known = [
    s.duration && { label: "Session length", value: s.duration },
    s.price && { label: "Price", value: s.price },
  ].filter((f): f is { label: string; value: string } => Boolean(f));
  const facts = known.length ? [...known, { label: "Where", value: site.venue }] : [];

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.name, path: `/treatments/${s.slug}` },
        ]}
        eyebrow={s.pillar}
        title={s.name}
        intro={s.summary}
        photo={{
          src: `/photos/${s.slug}.jpg`,
          alt: ownPhoto(s.slug) ? `${s.name} at The Longevity Room` : "",
        }}
      >
        <Button href={`/booking?treatment=${s.slug}`} variant="accent">
          Book {s.name}
        </Button>
        <Button href="/services" variant="line">
          All services
        </Button>
      </PageHero>

      {facts.length > 0 && (
        <div className="wrap mt-16 lg:mt-20">
          <dl className="sheet grid divide-y divide-forest/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {facts.map((f) => (
              <div key={f.label} className="px-7 py-7 lg:px-10 lg:py-9">
                <dt className="meta">{f.label}</dt>
                <dd className="mt-3 font-display text-[26px] leading-8 text-forest tabular-nums">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <section aria-labelledby="expect-heading" className="wrap py-24 lg:py-36">
        <SectionHead id="expect-heading" title="What to expect" />
        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-20">
          <div>
            <ol className="border-t border-forest/12">
              {s.steps.map((step, i) => (
                <Reveal as="li" key={step} delay={i * 100} className="flex gap-6 border-b border-forest/12 py-6 lg:gap-10 lg:py-8">
                  <span className="step-num mt-1 w-8 shrink-0 text-[20px]">0{i + 1}</span>
                  <p className="lead !text-forest/80">{step}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="grid content-start gap-3 lg:gap-4">
            <Reveal className="rounded-[24px] forest-glow p-8 lg:p-10">
              <p className="text-[14px] font-medium leading-5 text-cream/65">How it feels</p>
              <h3 className="mt-6 font-display text-[30px] leading-[1.15] text-cream">{s.feel.title}</h3>
              <p className="mt-3 text-cream/75">{s.feel.text}</p>
            </Reveal>
            <Reveal delay={100} className="sheet p-7 lg:p-8">
              <p className="label">Good to know</p>
              <p className="mt-2.5 text-[16px] leading-[26px] text-forest/72">{s.goodToKnow}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-heading" className="wrap pb-24 lg:pb-36">
        <SectionHead id="related-heading" title={more.title} />
        <ul className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {more.items.map((r, i) => (
            <Reveal as="li" key={r.slug} delay={i * 100}>
              <ServiceCard service={r} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="faq-heading" className="wrap pb-24 lg:pb-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <SectionHead id="faq-heading" title={`${s.name} questions`} />
          <Faq faqs={s.faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
