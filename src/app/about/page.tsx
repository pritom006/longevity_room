import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { photo } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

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
  },
  {
    title: "Nurse-led aesthetics",
    text: "Personalised aesthetic treatments delivered by an experienced nurse prescriber, with over 15 years of experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        title="To help you feel better, for longer."
        intro="A private recovery and performance space at Rossington Hall, with infrared sauna, cold plunge and lymphatic therapy under one roof, so recovery becomes part of your week."
        photo={{
          src: "/photos/hero.jpg",
          alt: "Two infrared sauna cabins glowing red in a dark room, with garden windows behind",
          position: "object-[38%_60%]",
        }}
      />

      {/* Values: four numbered lines, no boxes. */}
      <section aria-labelledby="values-heading" className="wrap py-24 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <SectionHead id="values-heading" title="What we stand for" />
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 120} className="border-t border-forest/12 pt-6 pb-10">
                <span className="step-num text-[18px]">0{i + 1}</span>
                <h3 className="h-card mt-6">{v.title}</h3>
                <p className="mt-2 text-forest/70">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Who is behind it. */}
      <section aria-labelledby="expertise-heading" className="wrap pb-24 lg:pb-36">
        <div className="grid gap-3 md:gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-5">
          <div className="panel min-h-[420px] lg:min-h-[640px]">
            <Image
              src={photo("infrared-sauna")}
              alt="An infrared sauna cabin at The Longevity Room, its cedar walls lit red"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-3 md:gap-4 lg:gap-5">
            <div className="flex flex-1 flex-col justify-center rounded-[28px] bg-forest p-8 lg:p-12">
              <h2 id="expertise-heading" className="max-w-[9em] font-display text-[clamp(34px,3.8vw,56px)] leading-[1.04] text-cream">
                Science-led. Personally considered.
              </h2>
            </div>
            {expertise.map((e, i) => (
              <Reveal key={e.title} delay={i * 120} className="sheet rounded-[28px] p-8 lg:p-10">
                <h3 className="h-card">{e.title}</h3>
                <p className="mt-3 text-forest/70">{e.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The setting: the arch, wide, as on the home page. */}
      <section aria-labelledby="setting-heading" className="pb-24 lg:pb-36">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-end lg:gap-20">
          <SectionHead id="setting-heading" title="An exceptional setting" />
          <p className="lead">A private wellness experience within the historic surroundings of Rossington Hall.</p>
        </div>
        <div className="mx-auto mt-12 max-w-[1360px] px-2 md:px-8 lg:mt-16">
          <div className="arch-open">
            <div className="panel arch aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/8]">
              <div className="arch-photo absolute inset-0">
                <Image
                  src={photo("reception")}
                  alt="The Longevity Room reception, with tall windows onto the grounds of Rossington Hall"
                  fill
                  sizes="(min-width: 1360px) 1300px, 100vw"
                  className="object-cover object-[50%_40%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
