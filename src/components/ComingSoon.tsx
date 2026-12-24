import { comingSoon } from "@/lib/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

/** Forthcoming pharmacist-led clinical services. Shown on the home and services pages. */
export function ComingSoon() {
  return (
    <section aria-labelledby="soon-heading" className="wrap pb-24 lg:pb-36">
      <div className="sheet rounded-[28px] px-6 py-12 md:px-12 md:py-16 lg:px-16">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="soon-heading" className="max-w-[12em] font-display text-[clamp(32px,3.6vw,52px)] leading-[1.08] text-forest">
              The next chapter in your health.{" "}
              <span className="ml-1 inline-flex translate-y-[-0.35em] items-center rounded-full bg-infrared/10 px-3 py-1 align-middle font-sans text-[13px] font-medium leading-5 text-infrared">
                Coming soon
              </span>
            </h2>
            <p className="mt-4 max-w-[560px] text-forest/70">
              Our forthcoming pharmacist-led clinical services will bring a more personalised and measurable approach to
              long-term health.
            </p>
          </div>
          <Button href="/contact?topic=Clinical%20services" variant="ink" className="self-start lg:self-auto">
            Register your interest
          </Button>
        </Reveal>
        <ul className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14">
          {comingSoon.map((c) => (
            <li key={c.name} className="border-t border-forest/15 pt-6">
              <h3 className="font-display text-[24px] leading-8 text-forest">{c.name}</h3>
              <p className="mt-2 text-[16px] leading-[25px] text-forest/70">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
