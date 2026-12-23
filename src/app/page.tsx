import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ServiceIndex } from "@/components/ServiceIndex";
import { services } from "@/lib/services";
import { memberships, site } from "@/lib/site";

const pillars = [
  { name: "Wellness", text: "Restorative therapies for a calmer, healthier routine.", href: "/services#therapies" },
  { name: "Recovery", text: "Heat, cold and body therapies that ease and restore.", href: "/services#therapies" },
  { name: "Longevity", text: "Assessments that show how your body is really doing.", href: "/services#assessments" },
  { name: "Aesthetics", text: "Nurse-led treatments for skin that ages gracefully.", href: "/services#aesthetics" },
];

const expertise = [
  {
    title: "Pharmacist founded",
    text: "Founded by a pharmacist and independent prescriber with over a decade of healthcare experience.",
  },
  {
    title: "Nurse-led aesthetics",
    text: "Aesthetic treatments delivered by a nurse prescriber with more than 15 years of experience.",
  },
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function HomePage() {
  return (
    <>
      {/* Opening: one photograph, one line, one action. */}
      <section className="bg-night p-2 md:p-3">
        <div className="frame flex min-h-[calc(100svh-16px)] flex-col justify-end md:min-h-[calc(100svh-24px)]">
          <div className="hero-photo absolute inset-0" aria-hidden="true">
            <div className="hero-drift absolute inset-0">
              <Image src="/photos/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_65%]" />
            </div>
          </div>
          <div className="frame-shade" aria-hidden="true" />

          <div className="relative px-5 pt-[calc(var(--header-h)+48px)] pb-6 md:px-[clamp(32px,7.5vw,108px)] md:pb-9">
            <div className="grid gap-9 lg:grid-cols-[1fr_450px] lg:items-end lg:gap-16">
              <div>
                <p className="enter t-label !text-cream/80">Private wellness &amp; longevity at {site.venue}</p>
                <h1 className="enter t-h1 mt-5 lg:mt-7" style={d(120)}>
                  <span className="block">For the</span>
                  <span className="block">life ahead.</span>
                </h1>
              </div>
              <div className="enter lg:pb-3" style={d(320)}>
                <p className="t-lead text-cream/90">
                  Restorative therapies, measurable health insight and clinical expertise, brought together in one
                  private setting.
                </p>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                  <Button href="/booking">Book an experience</Button>
                  <Button href="/memberships" variant="secondary">
                    Memberships
                  </Button>
                </div>
              </div>
            </div>

            <ul
              className="enter mt-10 grid grid-cols-2 border-t border-cream/25 lg:mt-14 lg:grid-cols-4"
              style={d(520)}
            >
              {pillars.map((p) => (
                <li key={p.name} className="border-cream/25 pt-5 pr-5 pb-2 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                  <Link href={p.href} className="group block">
                    <span className="font-display text-[22px] leading-7 text-cream">{p.name}</span>
                    <span className="mt-1 hidden text-[15px] leading-[22px] text-cream/70 transition-colors duration-200 group-hover:text-cream sm:block">
                      {p.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we believe. */}
      <section aria-labelledby="intro-heading" className="bg-cream text-forest">
        <div className="wrap py-24 lg:py-44">
          <Reveal className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
            <h2 id="intro-heading" className="t-page !text-forest">
              Health should be proactive, not reactive.
            </h2>
            <div className="lg:pt-4">
              <p className="t-lead text-forest/85">
                Combining advanced wellness therapies, measurable health insights and clinical knowledge, we help you
                take a more intentional approach to how you feel, perform and age.
              </p>
              <p className="mt-6 text-forest/70">Set within the historic surroundings of Rossington Hall, Doncaster.</p>
              <Link href="/about" className="t-link mt-9 !text-forest">
                About The Longevity Room
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Everything on offer, as one list. */}
      <section aria-labelledby="services-heading" className="section bg-night">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="services-heading" className="t-h2 max-w-[13em]">
              Therapies, assessments and aesthetics.
            </h2>
            <Link href="/services" className="t-link self-start lg:mb-3 lg:self-auto">
              See all services
            </Link>
          </Reveal>
          <div className="mt-14 lg:mt-20">
            <ServiceIndex services={services} />
          </div>
        </div>
      </section>

      {/* Who is behind it. */}
      <section aria-labelledby="expertise-heading" className="bg-night px-2 md:px-3">
        <div className="frame">
          <div className="graded absolute inset-0" aria-hidden="true">
            <Image src="/photos/valley.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="frame-shade frame-shade-deep" aria-hidden="true" />
          <div className="relative px-5 pt-40 pb-10 md:px-[clamp(32px,7.5vw,108px)] lg:pt-72 lg:pb-16">
            <Reveal>
              <h2 id="expertise-heading" className="t-page max-w-[11em]">
                Science-led. Personally considered.
              </h2>
            </Reveal>
            <dl className="mt-12 grid gap-x-16 border-t border-cream/25 md:grid-cols-2 lg:mt-20 lg:max-w-[900px]">
              {expertise.map((e) => (
                <div key={e.title} className="pt-6 pb-4">
                  <dt className="font-display text-[24px] leading-8 text-cream">{e.title}</dt>
                  <dd className="mt-2 text-cream/75">{e.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Memberships. */}
      <section aria-labelledby="memberships-heading" className="bg-night px-2 pt-2 md:px-3 md:pt-3">
        <div className="rounded-[6px] bg-cream text-forest">
          <div className="wrap py-24 lg:py-40">
            <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 id="memberships-heading" className="t-h2 !text-forest">
                  Make wellness a way of life.
                </h2>
                <p className="t-lead mt-4 max-w-[520px] text-forest/80">
                  A consistent approach to your health, not simply an occasional experience.
                </p>
              </div>
              <Button href="/memberships" variant="dark" className="self-start lg:self-auto">
                Explore memberships
              </Button>
            </Reveal>
            <ul className="mt-14 grid border-t border-forest/20 lg:mt-20 lg:grid-cols-3">
              {memberships.map((m) => (
                <li
                  key={m.id}
                  className="border-b border-forest/20 py-8 lg:border-b-0 lg:border-l lg:px-9 lg:py-10 lg:first:border-l-0 lg:first:pl-0"
                >
                  <Link href={`/memberships#${m.id}`} className="group block">
                    <h3 className="t-page !text-forest">{m.name}</h3>
                    <p className="mt-5 max-w-[320px] text-forest/80">{m.text}</p>
                    <span className="t-link mt-8 !text-forest group-hover:bg-[length:100%_1px]">View membership</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="h-2 bg-night md:h-3" />
      <CtaBand />
    </>
  );
}
