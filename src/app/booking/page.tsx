import { BookingPanel } from "@/components/BookingPanel";
import { PageHero } from "@/components/PageHero";
import { services, type Group } from "@/lib/services";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book an Experience",
  description:
    "Book a treatment or assessment at The Longevity Room, Rossington Hall. Choose a service, pick a time and answer a few health questions.",
  path: "/booking",
});

/** Enquiry form topic for a booking request, by kind of service. */
const topics: Record<Group, string> = { therapy: "Treatments", assessment: "Assessments", aesthetics: "Aesthetics" };

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book an experience", path: "/booking" }]}
        eyebrow="Bookings"
        title="Book an experience"
        intro="Choose a treatment or assessment, pick a time and answer a few health questions."
      />
      <section aria-label="Booking steps" className="wrap pt-12 pb-24 lg:pt-16 lg:pb-36">
        <div className="enter" style={{ ["--d" as string]: "300ms" }}>
          <BookingPanel
            options={services.map((s) => ({ slug: s.slug, name: s.name, topic: topics[s.group], clinikoUrl: s.clinikoUrl }))}
            clinikoUrl={site.clinikoBookingUrl}
          />
        </div>
      </section>
    </>
  );
}
