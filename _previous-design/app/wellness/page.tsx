import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";
import { BookButton } from "@/components/BookButton";
import { BookingBand } from "@/components/BookingBand";
import { Faq } from "@/components/Faq";
import { byCategory } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sauna, Ice Bath & Contrast Therapy",
  description:
    "Wellness and recovery at The Longevity Room: traditional sauna at 80–90°C, filtered ice baths at 3–6°C and guided contrast therapy sessions. Book online.",
  path: "/wellness",
});

const faqs = [
  { q: "Are sessions private or shared?", a: "Shared, but we cap numbers so it never gets crowded. Groups will be able to book the space privately." },
  { q: "What’s included?", a: "Towels, robe, slippers, showers, shower products and drinking water." },
  { q: "Can I just turn up?", a: "We recommend booking ahead so we can keep numbers low. Walk-ins are welcome when space allows." },
];

export default function WellnessPage() {
  return (
    <>
      <PageHeader
        title="Wellness and recovery"
        intro="Use the sauna or the ice bath on its own, or go back and forth between them in a contrast therapy session."
        crumbs={[{ name: "Wellness", path: "/wellness" }]}
      >
        <div className="mt-8">
          <BookButton>Book a wellness session</BookButton>
        </div>
      </PageHeader>

      <section aria-labelledby="treatments" className="bg-fjord-deep">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <h2 id="treatments" className="text-3xl text-mist md:text-4xl">Treatments</h2>
          <div className="mt-10">
            <ServiceList items={byCategory("wellness")} tone="dark" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-3 md:px-8">
        <h2 className="text-3xl text-fjord md:text-4xl">The space</h2>
        <p className="text-slate md:col-span-2 md:max-w-[62ch] md:text-lg">
          {/* TODO: replace with the client’s description and photography of the facility. */}
          A Finnish-style sauna, filtered plunge pools, showers and a lounge to sit in between rounds. We clean
          after every session, and the plunge water runs through a filter around the clock.
        </p>
      </section>

      <div className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
        <Faq faqs={faqs} />
      </div>
      <BookingBand />
    </>
  );
}
