import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ServiceList } from "@/components/ServiceList";
import { BookButton } from "@/components/BookButton";
import { BookingBand } from "@/components/BookingBand";
import { Faq } from "@/components/Faq";
import { byCategory } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Private Medical Clinic",
  description:
    "Private doctor consultations, longevity health assessments and sauna and ice bath medical screening at The Longevity Room. Appointments within days.",
  path: "/medical",
});

const faqs = [
  { q: "Who are your clinicians?", a: "Our team is made up of registered doctors and clinicians. Full profiles are on the About page." },
  { q: "Is my information kept private?", a: "Yes. Your records are held securely in our clinical system and only shared with your consent." },
  { q: "Do you treat emergencies?", a: "No. If you need urgent help, call your local emergency number." },
];

export default function MedicalPage() {
  return (
    <>
      <PageHeader
        title="Private medical clinic"
        intro="See a doctor without a long wait, and with enough time to actually talk. Book a consultation, a full longevity assessment, or a short screening before you try the sauna and ice bath."
        crumbs={[{ name: "Medical", path: "/medical" }]}
      >
        <div className="mt-8">
          <BookButton>Book an appointment</BookButton>
        </div>
      </PageHeader>

      <section aria-labelledby="services" className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <h2 id="services" className="text-3xl text-fjord md:text-4xl">Services</h2>
        <div className="mt-10">
          <ServiceList items={byCategory("medical")} />
        </div>
        <p className="mt-8 text-slate">
          Looking for blood tests?{" "}
          <Link href="/blood-testing" className="text-fjord underline decoration-aspen underline-offset-4">
            Blood testing is coming soon
          </Link>
          .
        </p>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-3 md:px-8">
          <h2 className="text-3xl text-fjord md:text-4xl">What to expect</h2>
          <div className="space-y-4 text-lg text-slate md:col-span-2 md:max-w-[60ch]">
            <p>
              Most appointments are free within a few days, and you book them online like any other session.
              Consultations run long enough that you won’t feel rushed out of the door.
            </p>
            <p>
              Because the clinic shares a building with the sauna and ice baths, your doctor can give advice that fits
              how you actually use them.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-24 md:px-8">
        <Faq faqs={faqs} />
      </div>
      <BookingBand />
    </>
  );
}
