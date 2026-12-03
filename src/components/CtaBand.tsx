import { Button } from "./Button";
import { Reveal } from "./Reveal";

/** The closing panel on every page: "Your health. Your future." */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-night px-5 pb-10 md:px-10">
      <Reveal>
        <div className="card relative overflow-hidden bg-forest">
          <div
            aria-hidden="true"
            className="photo-glow cta-glow"
          />
          <div className="relative grid items-center gap-10 px-6 py-14 md:px-12 lg:grid-cols-[1fr_auto] lg:gap-16 lg:px-20 lg:py-24">
            <h2 id="cta-heading" className="t-page">
              <span className="block">Your health.</span>
              <span className="block">Your future.</span>
            </h2>
            <div>
              <p className="t-lead">Make time for yourself today, for the life ahead.</p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <Button href="/booking">Book an experience</Button>
                <Button href="/memberships" variant="secondary">
                  Become a member
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
