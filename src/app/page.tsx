import Link from "next/link";
import { Button } from "@/components/Button";
import { ComingSoon } from "@/components/ComingSoon";
import { CtaBand } from "@/components/CtaBand";
import { Marquee } from "@/components/Marquee";
import { MembershipCards } from "@/components/MembershipCards";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Reviews } from "@/components/Reviews";
import { SectionHead } from "@/components/SectionHead";
import { ServiceCard, ServiceCardWide } from "@/components/ServiceCard";
import { services } from "@/lib/services";
import { reviews, site } from "@/lib/site";

const pillars = [
  {
    name: "Wellness",
    text: "Restorative therapies designed to support relaxation, wellbeing and a healthier lifestyle.",
    href: "/services#therapies",
  },
  {
    name: "Longevity",
    text: "Advanced assessments providing meaningful insights into your health, physical function and fitness.",
    href: "/services#assessments",
  },
  {
    name: "Aesthetics",
    text: "A personalised approach to enhancing natural beauty, restoring confidence and ageing gracefully.",
    href: "/services#aesthetics",
  },
  {
    name: "Recovery",
    text: "Heat, cold and body therapies designed to support physical recovery, ease tension and restore balance.",
    href: "/services#therapies",
  },
];

const expertise = [
  {
    title: "Pharmacist founded",
    text: "Founded by a pharmacist and independent prescriber with over a decade of healthcare experience, bringing clinical knowledge to modern wellness.",
    photo: { caption: "founder portrait", tone: "warm" as const },
    link: { href: "/about", label: "About us" },
  },
  {
    title: "Nurse-led aesthetics",
    text: "Personalised aesthetic treatments delivered by an experienced nurse prescriber, with over 15 years of experience.",
    photo: { caption: "nurse prescriber portrait", tone: "cool" as const },
    link: { href: "/treatments/advanced-aesthetics", label: "Explore aesthetics" },
  },
];

const reasons = [
  { name: "Clinical expertise", text: "Professional healthcare knowledge at the foundation of our approach." },
  { name: "Advanced technology", text: "Carefully selected therapies and assessment technologies." },
  { name: "Measurable health", text: "Understand your body and track meaningful changes over time." },
  { name: "Long-term focus", text: "A philosophy centred on living well, performing well and ageing well." },
  { name: "An exceptional setting", text: "A private wellness experience within the historic surroundings of Rossington Hall." },
];

const num = (i: number) => String(i + 1).padStart(2, "0");
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function HomePage() {
  const grid = services.filter((s) => s.group !== "aesthetics");
  const aesthetics = services.filter((s) => s.group === "aesthetics");

  return (
    <>
      {/* Hero. The glow stands in for the full-width photo or video. */}
      <section className="relative overflow-hidden bg-pitch">
        <div className="hero-photo absolute inset-0" aria-hidden="true">
          <div className="photo-glow hero-glow" />
        </div>
        <div className="wrap relative pt-[calc(var(--header-h)+40px)] pb-6 lg:pt-[250px]">
          <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:items-end">
            <div>
              <p className="enter t-label">Private wellness &amp; longevity | {site.venue}</p>
              <h1 className="enter t-h1 mt-7 max-w-[8em] [text-wrap:wrap]" style={d(100)}>
                For the life ahead.
              </h1>
              <p className="enter t-h3 mt-8 font-display tracking-[0.06em] text-sage uppercase" style={d(200)}>
                A refined approach to ageing well.
              </p>
              <p className="enter t-lead mt-6 max-w-[520px]" style={d(300)}>
                Discover a premium wellness destination where modern science, restorative therapies and clinical
                expertise come together.
              </p>
              <div className="enter mt-9 flex flex-col gap-4 sm:flex-row" style={d(400)}>
                <Button href="/booking">Book an experience</Button>
                <Button href="/memberships" variant="secondary">
                  Explore memberships
                </Button>
              </div>
            </div>
            <div className="enter rounded-brand bg-cream p-7 text-forest shadow-[var(--shadow-large)]" style={d(1500)}>
              <p className="t-label !text-forest/80">Our belief</p>
              <p className="mt-3 font-display text-[20px] leading-[27px] tracking-[0.06em] uppercase">{site.belief}</p>
            </div>
          </div>
          <p className="photo-caption !static mt-14 lg:mt-24">
            Full-width photo or video: Rossington Hall and the treatment rooms, lit low
          </p>
        </div>
      </section>

      <Marquee />

      <section aria-labelledby="intro-heading" className="section bg-night">
        <div className="wrap">
          <Reveal className="mx-auto max-w-[860px] lg:text-center">
            <p className="t-label">{site.name}</p>
            <h2 id="intro-heading" className="t-h2 mt-5">
              A more considered approach to health.
            </h2>
            <p className="t-lead mt-7">At The Longevity Room, we believe health should be proactive, not reactive.</p>
            <p className="t-lead mt-4">
              Combining advanced wellness therapies, measurable health insights and clinical knowledge, we help you take
              a more intentional approach to how you feel, perform and age.
            </p>
            <p className="mt-8 border-t border-[var(--line)] pt-6 text-[15px] leading-6 text-sage">
              Set within the historic surroundings of Rossington Hall.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label="Our approach" id="pillars-heading" title="Four pillars. One purpose." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {pillars.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 120} duration={500} className="h-full">
                  <article className="card card-hover h-full bg-night p-8">
                    <p className="t-num">{num(i)}</p>
                    <h3 className="t-h3 mt-7">{p.name}</h3>
                    <p className="t-small mt-3">{p.text}</p>
                    <div className="mt-6 border-t border-[var(--line)] pt-5">
                      <Link href={p.href} className="t-link card-cover" aria-label={`Explore ${p.name.toLowerCase()}`}>
                        Explore
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="expertise-heading" className="section bg-night">
        <div className="wrap">
          <SectionHead label="Clinical expertise" id="expertise-heading" title="Science-led. Personally considered." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-7">
            {expertise.map((e, i) => (
              <Reveal key={e.title} delay={i * 100} className="h-full">
                <article className="card card-hover h-full bg-forest">
                  <Photo caption={e.photo.caption} tone={e.photo.tone} className="h-[220px] lg:h-[320px]" />
                  <div className="p-7 lg:p-9">
                    <h3 className="t-h3">{e.title}</h3>
                    <p className="mt-3">{e.text}</p>
                    <div className="mt-6 border-t border-[var(--line)] pt-5">
                      <Link href={e.link.href} className="t-link card-cover">
                        {e.link.label}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead
            label="Featured treatments &amp; assessments"
            id="featured-heading"
            title="Discover your wellness experience."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {grid.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 100} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              </li>
            ))}
            {aesthetics.map((s) => (
              <li key={s.slug} className="md:col-span-2 lg:col-span-3">
                <Reveal>
                  <ServiceCardWide service={s} />
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-8 lg:mt-12 lg:text-center">
            <Button href="/services" variant="secondary" className="w-full sm:w-auto">
              Explore all services
            </Button>
          </div>
        </div>
      </section>

      <ComingSoon />

      <section aria-labelledby="why-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label="Why The Longevity Room?" id="why-heading" title="Beyond conventional wellness." />
          <ol className="mt-10 grid sm:grid-cols-2 sm:gap-x-6 lg:mt-14 lg:grid-cols-5">
            {reasons.map((r, i) => (
              <li key={r.name}>
                <Reveal delay={i * 120} duration={500} className="h-full border-t border-[var(--line)] pt-9 pb-8 lg:pb-0">
                  <p className="t-num">{num(i)}</p>
                  <h3 className="t-h3 mt-6 lg:text-[21px] lg:leading-7">{r.name}</h3>
                  <p className="t-small mt-3">{r.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="memberships-heading" className="section bg-cream text-forest">
        <div className="wrap">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionHead label="Memberships" id="memberships-heading" title="Make wellness a way of life." onCream />
              <p className="t-lead mt-5 max-w-[580px] text-forest/85">
                A consistent approach to your health, not simply an occasional experience.
              </p>
            </div>
            <Button href="/memberships" variant="dark" className="hidden lg:inline-flex">
              Explore memberships
            </Button>
          </div>
          <div className="mt-10 lg:mt-14">
            <MembershipCards />
          </div>
          <Button href="/memberships" variant="dark" className="mt-7 w-full lg:hidden">
            Explore memberships
          </Button>
        </div>
      </section>

      <section aria-labelledby="reviews-heading" className="section bg-night">
        <div className="wrap">
          <Reviews reviews={reviews} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
