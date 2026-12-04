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
        label="Memberships"
        title="Make wellness a way of life."
        intro="A consistent approach to your health, not simply an occasional experience."
        photo={{ caption: "members in the lounge", src: "/photos/water.jpg" }}
      >
        <Button href="/contact?topic=Memberships">Become a member</Button>
      </PageHero>

      <section aria-labelledby="levels-heading" className="section bg-cream text-forest">
        <div className="wrap">
          <SectionHead label="Three memberships" id="levels-heading" title="Choose your level" onCream />
          <div className="mt-10 lg:mt-14">
            <MembershipCards page />
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="section bg-night">
        <div className="wrap">
          <SectionHead label="How it works" id="how-heading" title="Recovery, as part of your week" />
          <ol className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-7">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 120} duration={500} className="h-full">
                  <div className="card h-full bg-forest p-8">
                    <p className="t-num">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="t-h3 mt-7">{s.title}</h3>
                    <p className="mt-3">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
