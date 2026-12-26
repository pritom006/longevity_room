import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { MembershipCards } from "@/components/MembershipCards";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Memberships",
  description:
    "Memberships at The Longevity Room, Rossington Hall: Restore, Optimise and Longevity. A consistent approach to your health, not simply an occasional experience.",
  path: "/memberships",
});

const steps = [
  { title: "Choose a membership", text: "Pick the level that suits how often you want to visit." },
  { title: "Book your sessions", text: "Reserve your treatments and assessments online." },
  { title: "Make it a ritual", text: "Return each week and track how you feel over time." },
];

export default function MembershipsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Memberships", path: "/memberships" }]}
        eyebrow="Memberships"
        title="Make wellness a way of life."
        intro="A consistent approach to your health, not simply an occasional experience."
        photo={{
          src: "/photos/reception.jpg",
          alt: "The Longevity Room reception, with the LR monogram on a dark green wall between two palms",
          position: "object-[50%_30%]",
        }}
      >
        <Button href="/contact?topic=Memberships" variant="accent">
          Become a member
        </Button>
      </PageHero>

      <section aria-labelledby="levels-heading" className="wrap py-24 lg:py-36">
        <SectionHead id="levels-heading" eyebrow="Membership levels" title="Three ways to make it part of your week" />
        <div className="mt-12 lg:mt-16">
          <MembershipCards page />
        </div>
      </section>

      {/* How it works: three steps on a forest panel. */}
      <section aria-labelledby="how-heading" className="wrap pb-24 lg:pb-36">
        <div className="rounded-[28px] forest-glow px-6 py-14 md:px-12 lg:px-16 lg:py-20">
          <span className="eyebrow eyebrow-light mb-5">How it works</span>
          <h2 id="how-heading" className="max-w-[12em] font-display text-[clamp(34px,4.2vw,60px)] leading-[1.06] text-cream">
            Recovery, as part of your week.
          </h2>
          <ol className="mt-12 grid gap-x-10 md:grid-cols-3 lg:mt-16">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="border-t border-cream/15 pt-6 pb-8 md:pb-0">
                <span className="font-display text-[18px] tabular-nums text-cream">0{i + 1}</span>
                <h3 className="mt-8 font-display text-[26px] leading-8 text-cream lg:mt-12">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-[25px] text-cream/70">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
