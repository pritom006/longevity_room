import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The Longevity Room is a private recovery and performance space at Rossington Hall, Doncaster. Pharmacist founded, with nurse-led aesthetics. Our mission: to help you feel better, for longer.",
  path: "/about",
});

const values = [
  { title: "Ritual, not quick fix", text: "Heat, cold and rest, repeated. Small habits that add up over years." },
  { title: "Quietly expert", text: "Grounded in the evidence, explained simply and never oversold." },
  { title: "Room to switch off", text: "Low light, no rush, and time that is only yours." },
  { title: "In it for the long run", text: "Built for how you want to feel next year, not just tomorrow." },
];

const expertise = [
  {
    title: "Pharmacist founded",
    text: "Founded by a pharmacist and independent prescriber with over a decade of healthcare experience, bringing clinical knowledge to modern wellness.",
    photo: { caption: "founder portrait", tone: "warm" as const },
  },
  {
    title: "Nurse-led aesthetics",
    text: "Personalised aesthetic treatments delivered by an experienced nurse prescriber, with over 15 years of experience.",
    photo: { caption: "nurse prescriber portrait", tone: "cool" as const },
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        label="Our mission"
        title="To help you feel better, for longer."
        intro="A private recovery and performance space at Rossington Hall, with infrared sauna, cold plunge and lymphatic therapy under one roof, so recovery becomes part of your week."
        photo={{ caption: "Rossington Hall" }}
      />

      <section aria-labelledby="belief-heading" className="section bg-cream text-forest">
        <Reveal className="wrap">
          <p id="belief-heading" className="t-label !text-forest/75">
            Our belief
          </p>
          <p className="t-page mt-6 max-w-[14em] font-display tracking-[0.06em] uppercase">{site.belief}</p>
        </Reveal>
      </section>

      <section aria-labelledby="values-heading" className="section bg-forest">
        <div className="wrap">
          <SectionHead label="Our values" id="values-heading" title="What we stand for" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 120} duration={500} className="h-full">
                  <div className="card h-full bg-night p-8">
                    <p className="t-num">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="t-h3 mt-7">{v.title}</h3>
                    <p className="t-small mt-3">{v.text}</p>
                  </div>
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
                <article className="card h-full bg-forest">
                  <Photo caption={e.photo.caption} tone={e.photo.tone} className="h-[220px] lg:h-[300px]" />
                  <div className="p-7 lg:p-9">
                    <h3 className="t-h3">{e.title}</h3>
                    <p className="mt-3">{e.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="setting-heading" className="section bg-forest">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-20">
          <Reveal>
            <Photo caption="Rossington Hall grounds" className="card h-[280px] lg:h-[440px]" />
          </Reveal>
          <Reveal delay={100}>
            <SectionHead label="The setting" id="setting-heading" title="An exceptional setting" />
            <p className="t-lead mt-6 max-w-[560px]">
              A private wellness experience within the historic surroundings of Rossington Hall.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="bg-night pt-10">
        <CtaBand />
      </div>
    </>
  );
}
