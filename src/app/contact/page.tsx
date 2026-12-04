import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { site, hasAddress } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact The Longevity Room at Rossington Hall, Doncaster about a treatment, a membership or a group visit. Send an enquiry and we will reply as soon as we can.",
  path: "/contact",
});

const info = "card bg-night p-7";
const value = "mt-2 text-[20px] leading-8 text-cream/85";

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        label="Contact"
        title="Get in touch"
        intro="Questions about a treatment, a membership or a group visit? Send us a message and we will reply as soon as we can."
      />
      <section className="wrap grid gap-5 pb-20 lg:grid-cols-[1fr_minmax(0,400px)] lg:gap-10 lg:pb-32">
        <div className="enter card bg-forest p-6 md:p-12" style={{ ["--d" as string]: "300ms" }}>
          <h2 className="t-h3">Send an enquiry</h2>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>

        <div className="enter grid content-start gap-5" style={{ ["--d" as string]: "400ms" }}>
          <div className={info}>
            <h2 className="t-label">Address</h2>
            <address className={`${value} not-italic`}>
              {hasAddress ? (
                <>
                  {site.address.street}
                  <br />
                  {site.address.locality} {site.address.postalCode}
                </>
              ) : (
                site.locationLabel
              )}
            </address>
            {site.googleMapsUrl && (
              <a href={site.googleMapsUrl} className="t-link mt-3" rel="noopener">
                Get directions
              </a>
            )}
          </div>

          <div className={info}>
            <h2 className="t-label">Opening hours</h2>
            {site.openingHours.length ? (
              <dl className="mt-2 space-y-1 text-cream/85">
                {site.openingHours.map((h) => (
                  <div key={h.days.join()} className="flex justify-between gap-6">
                    <dt>{h.days.length > 1 ? `${h.days[0]} to ${h.days[h.days.length - 1]}` : h.days[0]}</dt>
                    <dd>
                      {h.opens} to {h.closes}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className={value}>To be confirmed</p>
            )}
          </div>

          <div className={info}>
            <h2 className="t-label">Call or email</h2>
            {site.phone || site.email ? (
              <p className={value}>
                {site.phone && (
                  <a href={`tel:${site.phone}`} className="block transition-colors duration-150 hover:text-cream">
                    {site.phone}
                  </a>
                )}
                {site.email && (
                  <a href={`mailto:${site.email}`} className="block transition-colors duration-150 hover:text-cream">
                    {site.email}
                  </a>
                )}
              </p>
            ) : (
              <p className={value}>Phone and email to be added</p>
            )}
          </div>

          <Photo caption="map of Rossington Hall" prefix="" tone="cool" className="card h-[200px]" />
        </div>
      </section>
    </>
  );
}
