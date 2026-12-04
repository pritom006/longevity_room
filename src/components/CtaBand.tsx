import Image from "next/image";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

/** The closing panel on every page: "Your health. Your future." */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-night px-2 pb-2 md:px-3 md:pb-3">
      <div className="frame">
        <div className="graded graded-lift absolute inset-0" aria-hidden="true">
          <Image src="/photos/ridge.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="frame-shade frame-shade-deep" aria-hidden="true" />
        <Reveal className="relative px-6 py-24 text-center md:px-12 lg:py-44">
          <h2 id="cta-heading" className="t-page">
            Your health. Your future.
          </h2>
          <p className="t-lead mx-auto mt-6 max-w-[460px] text-cream/85">
            Make time for yourself today, for the life ahead.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/booking">Book an experience</Button>
            <Button href="/memberships" variant="secondary">
              Become a member
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
