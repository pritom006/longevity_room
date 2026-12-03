import { BookButton } from "./BookButton";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

/** Closing call to book. A card set in from the page edges, so it stands apart from the footer below it. */
export function BookingBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
      <Reveal>
        <div className="overflow-hidden rounded-[2rem] bg-fjord-deep text-mist">
          <div className="grid gap-8 px-6 py-12 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:px-14 md:py-16">
            <div>
              <p className="text-aspen-light">Opening {site.openingDateLabel}</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Book your first session</h2>
              <p className="mt-4 max-w-[52ch] text-glacier/80">
                Pick a treatment and a time, then answer a few health questions. Most people are done in about three
                minutes.
              </p>
            </div>
            <div>
              <BookButton variant="light">Book a session</BookButton>
            </div>
          </div>
          <div className="h-1" style={{ background: "linear-gradient(to left, var(--thermal))" }} aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
