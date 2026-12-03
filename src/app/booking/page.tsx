import { BookingPanel } from "@/components/BookingPanel";
import { PageHero } from "@/components/PageHero";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book an Experience",
  description:
    "Book a treatment or assessment at The Longevity Room, Rossington Hall. Choose a service, pick a time and answer a few health questions.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book an experience", path: "/booking" }]}
        label="Booking"
        title="Book an experience"
        intro="Choose a treatment or assessment, pick a time and answer a few health questions."
      />
      <section aria-label="Booking steps" className="wrap pb-20 lg:pb-32">
        <div className="enter" style={{ ["--d" as string]: "300ms" }}>
          <BookingPanel options={services.map((s) => ({ slug: s.slug, name: s.name }))} clinikoUrl={site.clinikoBookingUrl} />
        </div>
      </section>
    </>
  );
}
