import { Button } from "@/components/Button";
import { ComingSoon } from "@/components/ComingSoon";
import { CtaBand } from "@/components/CtaBand";
import { Marquee } from "@/components/Marquee";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ServiceCard, ServiceCardPlain, ServiceCardWide } from "@/components/ServiceCard";
import { byGroup } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Heat, cold and body therapies, health and fitness assessments, and nurse-led aesthetics at The Longevity Room, Rossington Hall, Doncaster.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        label="Services"
        title="Discover your wellness experience."
        intro="Heat, cold and body therapies, health and fitness assessments, and nurse-led aesthetics, all at Rossington Hall."
        photo={{ caption: "treatment room", src: "/photos/contrast-therapy.jpg" }}
      >
        <Button href="/booking">Book an experience</Button>
      </PageHero>

      <Marquee />

      <section id="therapies" aria-labelledby="therapies-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label="Recovery and wellness" id="therapies-heading" title="Heat, cold and body therapies" />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {byGroup("therapy").map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="assessments" aria-labelledby="assessments-heading" className="section bg-night">
        <div className="wrap">
          <SectionHead label="Assessments" id="assessments-heading" title="Understand your body" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {byGroup("assessment").map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={i * 100} className="h-full">
                  <ServiceCardPlain service={s} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="aesthetics" aria-labelledby="aesthetics-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label="Aesthetics" id="aesthetics-heading" title="Nurse-led aesthetics" />
          <div className="mt-10 lg:mt-14">
            {byGroup("aesthetics").map((s) => (
              <Reveal key={s.slug}>
                <ServiceCardWide service={s} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[640px]">
            Personalised aesthetic treatments delivered by an experienced nurse prescriber, with over 15 years of
            experience.
          </p>
        </div>
      </section>

      <ComingSoon />
      <CtaBand />
    </>
  );
}
