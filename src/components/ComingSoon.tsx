import { comingSoon } from "@/lib/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Forthcoming pharmacist-led clinical services. Shown on the home and services pages. */
export function ComingSoon() {
  return (
    <section aria-labelledby="soon-heading" className="section bg-night">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-20">
        <div>
          <SectionHead label="Coming soon" id="soon-heading" title="The next chapter in your health." className="max-w-[560px]" />
          <p className="t-lead mt-6 max-w-[540px]">
            Our forthcoming pharmacist-led clinical services will bring a more personalised and measurable approach to
            long-term health.
          </p>
          <Button href="/contact?topic=Clinical%20services" variant="secondary" className="mt-8 w-full sm:w-auto">
            Register your interest
          </Button>
        </div>
        <ul className="grid gap-5">
          {comingSoon.map((item, i) => (
            <li key={item.name}>
              <Reveal delay={i * 100}>
                <div className="card bg-forest p-8">
                  <h3 className="t-h3">{item.name}</h3>
                  <p className="mt-2">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
