import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ComingSoon } from "@/components/ComingSoon";
import { CtaBand } from "@/components/CtaBand";
import { MembershipCards } from "@/components/MembershipCards";
import { Reveal } from "@/components/Reveal";
import { TreatmentRail } from "@/components/home/TreatmentRail";
import { TreatmentRing } from "@/components/home/TreatmentRing";
import { WhyAccordion } from "@/components/home/WhyAccordion";
import { photo } from "@/lib/photos";
import { services } from "@/lib/services";
import { site, hasAddress, directionsUrl, mapEmbedUrl } from "@/lib/site";

/* Light world (DESIGN.md): stone ground, the client's dark venue photos in rounded panels, forest and cream for action (brand pack). */

const pillars = [
  { name: "Wellness", text: "Restorative therapies for a calmer, healthier routine.", href: "/services#therapies", icon: "leaf" },
  { name: "Recovery", text: "Heat, cold and body therapies that ease and restore.", href: "/services#therapies", icon: "wave" },
  { name: "Longevity", text: "Assessments that show how your body is really doing.", href: "/services#assessments", icon: "pulse" },
  { name: "Aesthetics", text: "Nurse-led treatments for skin that ages gracefully.", href: "/services#aesthetics", icon: "spark" },
] as const;

const expertise = [
  {
    title: "Pharmacist founded",
    text: "Founded by a pharmacist and independent prescriber with over a decade of healthcare experience, bringing clinical knowledge to modern wellness.",
  },
  {
    title: "Nurse-led aesthetics",
    text: "Personalised aesthetic treatments delivered by an experienced nurse prescriber, with over 15 years of experience.",
  },
];

const count = (g: string) => services.filter((s) => s.group === g).length;
const legend = [
  { label: `${count("therapy")} therapies`, colour: "bg-cream" },
  { label: `${count("assessment")} assessments`, colour: "bg-sage" },
  { label: `${count("aesthetics")} aesthetics`, colour: "bg-amber" },
];

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const display = "font-display text-forest";

export default function HomePage() {
  return (
    <div className="light bg-stone text-forest/80">
      {/* Opening: the venue itself, one line, one action. */}
      <section className="p-2 md:p-3">
        <div className="panel flex min-h-[calc(100svh-16px)] flex-col justify-end md:min-h-[calc(100svh-24px)]">
          <div className="hero-photo absolute inset-0" aria-hidden="true">
            <div className="hero-drift absolute inset-0">
              <Image
                src={photo("hero")}
                alt=""
                fill
                priority
                placeholder="blur"
                sizes="100vw"
                className="object-cover object-[50%_65%]"
              />
            </div>
          </div>
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(12_15_12/0.88)_0%,rgb(12_15_12/0.35)_48%,rgb(12_15_12/0.1)_75%,rgb(12_15_12/0.3)_100%)]"
            aria-hidden="true"
          />

          <div className="wrap-in relative pt-32 pb-6 md:pb-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_430px] lg:items-end lg:gap-16">
              <h1
                className="enter font-display text-[clamp(52px,7.4vw,96px)] leading-[0.98] tracking-[-0.02em] text-white"
                style={d(100)}
              >
                For the life ahead.
              </h1>
              <div className="enter" style={d(280)}>
                <p className="text-[17px] leading-[27px] text-white/85 lg:text-[18px] lg:leading-[29px]">
                  A refined approach to ageing well. Restorative therapies, measurable health insight and clinical
                  expertise at {site.venue}.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href="/booking" variant="cream">
                    Book an experience
                  </Button>
                  <Button href="/memberships" variant="glass">
                    Explore memberships
                  </Button>
                </div>
              </div>
            </div>

            <ul className="enter mt-10 grid grid-cols-2 border-t border-white/20 lg:mt-14 lg:grid-cols-4" style={d(460)}>
              {pillars.map((p) => (
                <li key={p.name} className="border-white/20 pt-5 pr-4 pb-1 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                  <Link href={p.href} className="group flex gap-3">
                    <PillarIcon name={p.icon} />
                    <span>
                      <span className="block text-[16px] font-medium leading-6 text-white">{p.name}</span>
                      <span className="mt-0.5 hidden text-[14px] leading-[21px] text-white/65 transition-colors duration-200 group-hover:text-white/90 sm:block">
                        {p.text}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What we believe, and where: a forest panel like the brand's own graphics; the arch opens out as it arrives. */}
      <section aria-labelledby="intro-heading" className="px-2 md:px-3">
        <div className="forest-glow overflow-hidden rounded-[20px] pt-20 md:rounded-[28px] lg:pt-32">
          <Reveal className="wrap-in text-center">
            <span className="eyebrow eyebrow-light mb-6">Inside the room</span>
            <h2 id="intro-heading" className="mx-auto max-w-[13em] font-display text-[clamp(38px,5vw,72px)] leading-[1.04] text-cream">
              A more considered approach to health.
            </h2>
            <p className="lead mx-auto mt-6 max-w-[600px] !text-cream/75">
              Combining advanced wellness therapies, measurable health insights and clinical knowledge, we help you take a
              more intentional approach to how you feel, perform and age.
            </p>
          </Reveal>
          <div className="wrap-in mt-14 pb-12 md:pb-16 lg:mt-20 lg:pb-24">
            <div className="arch-open">
              <div className="panel arch aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/8]">
                <div className="arch-photo absolute inset-0">
                  <Image
                    src={photo("reception")}
                    alt="The Longevity Room reception, with the LR monogram on a dark green wall between two palms"
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1360px) 1300px, 100vw"
                    className="object-cover object-[50%_40%]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-pitch/70 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-6 flex justify-center px-4 md:bottom-9">
                  <a href="#find-us" className="chip text-center transition-colors duration-150 hover:bg-white/20">
                    <PinIcon />
                    Set within the historic surroundings of {site.venue}
                  </a>
                </div>
              </div>
            </div>

            {/* Where: the address and a map, top and bottom edges on one line. */}
            <div
              id="find-us"
              className="mt-12 grid scroll-mt-28 gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-stretch lg:gap-16"
            >
              <div className="flex flex-col items-start justify-between gap-8">
                <div>
                  <span className="eyebrow eyebrow-light mb-5">Find us</span>
                  <h3 className="font-display text-[clamp(30px,3vw,42px)] leading-[1.12] text-cream">{site.locationLabel}</h3>
                  {hasAddress && (
                    <address className="mt-4 text-cream/75 not-italic">
                      {site.address.street}
                      <br />
                      {site.address.locality} {site.address.postalCode}
                    </address>
                  )}
                </div>
                <a href={directionsUrl} className="pill pill-cream" target="_blank" rel="noopener">
                  Get directions
                </a>
              </div>
              <div className="map-frame relative aspect-[4/3] overflow-hidden rounded-[20px] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[380px] lg:rounded-[24px]">
                <iframe
                  src={mapEmbedUrl}
                  title={`Map showing The Longevity Room at ${site.locationLabel}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 size-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proactive, not reactive; everything under one roof. */}
      <section aria-label="Our approach" className="wrap grid gap-3 py-24 md:gap-4 lg:grid-cols-2 lg:gap-5 lg:py-36">
        <Reveal className="panel flex min-h-[460px] flex-col items-center justify-center px-6 py-14 text-center lg:min-h-[560px]">
          <Image src={photo("infrared-sauna")} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-pitch/60" aria-hidden="true" />
          <div className="relative">
            <h2 className="mx-auto max-w-[12em] font-display text-[clamp(30px,3vw,42px)] leading-[1.12] text-white">
              Health should be proactive, not reactive.
            </h2>
            <p className="mx-auto mt-4 max-w-[380px] text-white/75">
              A more intentional approach to the things that matter most.
            </p>
            <ul className="mx-auto mt-9 flex max-w-[420px] flex-wrap justify-center gap-2.5">
              {["How you feel", "How you perform", "How you age"].map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex min-h-[460px] flex-col items-center justify-center overflow-hidden rounded-[28px] forest-glow px-6 py-14 text-center lg:min-h-[560px]">
          <h2 className="mx-auto max-w-[14em] font-display text-[clamp(30px,3vw,42px)] leading-[1.12] text-cream">
            Ten treatments and assessments. <span className="text-cream/55">One private setting.</span>
          </h2>
          <div className="mt-8 w-full">
            <TreatmentRing groups={services.map((s) => s.group)} />
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px] text-cream/75">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2">
                <span className={`size-2.5 rounded-full ${l.colour}`} aria-hidden="true" />
                {l.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Every treatment, as a row to swipe through. */}
      <section aria-labelledby="treatments-heading" className="pb-24 lg:pb-36">
        <TreatmentRail services={services} />
        <div className="wrap mt-10">
          <Link href="/services" className="ink-link">
            Explore all services
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* Why us: one reason at a time, with its photograph. */}
      <section aria-labelledby="why-heading" className="wrap pb-24 lg:pb-36">
        <WhyAccordion />
      </section>

      {/* Who is behind it. */}
      <section aria-labelledby="expertise-heading" className="px-2 pb-24 md:px-3 lg:pb-36">
        <div className="panel min-h-[640px] lg:min-h-[720px]">
          <Image src={photo("contrast-therapy")} alt="" fill sizes="100vw" className="object-cover object-[50%_45%]" />
          <div
            className="absolute inset-0 bg-[linear-gradient(100deg,rgb(12_15_12/0.82)_0%,rgb(12_15_12/0.45)_45%,rgb(12_15_12/0.2)_100%)]"
            aria-hidden="true"
          />
          <div className="wrap-in relative grid min-h-[inherit] gap-10 py-12 md:py-16 lg:grid-cols-[1fr_440px] lg:content-center lg:items-stretch">
            {/* Heading top meets the first card's top; the button's foot meets the last card's foot. */}
            <Reveal className="flex flex-col items-start justify-between gap-8">
              {/* Pulled up 5px so the capitals, not their line box, meet the card's top edge. */}
              <div className="lg:-mt-[5px]">
                <span className="eyebrow eyebrow-light mb-6">Our expertise</span>
                <h2 id="expertise-heading" className="max-w-[9em] font-display text-[clamp(40px,5.2vw,76px)] leading-[1.02] text-white">
                  Science-led. Personally considered.
                </h2>
              </div>
              <Button href="/about" variant="glass">
                About The Longevity Room
              </Button>
            </Reveal>
            <ul className="grid gap-3">
              {expertise.map((e, i) => (
                <Reveal as="li" key={e.title} delay={i * 140} className="glass-card p-6 md:p-7">
                  <h3 className="font-display text-[24px] leading-8 text-white">{e.title}</h3>
                  <p className="mt-2 text-[16px] leading-[25px] text-white/75">{e.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Memberships. */}
      <section aria-labelledby="memberships-heading" className="wrap pb-24 lg:pb-36">
        <Reveal className="text-center">
          <span className="eyebrow mb-5">Memberships</span>
          <h2 id="memberships-heading" className={`${display} mx-auto max-w-[12em] text-[clamp(38px,5vw,72px)] leading-[1.04]`}>
            Make wellness a way of life.
          </h2>
          <p className="lead mx-auto mt-5 max-w-[520px]">
            A consistent approach to your health, not simply an occasional experience.
          </p>
        </Reveal>
        <div className="mt-12 lg:mt-16">
          <MembershipCards />
        </div>
      </section>

      <ComingSoon />
      <CtaBand />
    </div>
  );
}

/* Drawn icons: one 24px grid, 1.5 stroke, round caps. */
function PillarIcon({ name }: { name: (typeof pillars)[number]["icon"] }) {
  const paths = {
    leaf: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14zm0 0l7-7",
    wave: "M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0",
    pulse: "M3 12h4l2-5 4 10 2-5h6",
    spark: "M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z",
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0 text-cream">
      <path d={paths[name]} />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
