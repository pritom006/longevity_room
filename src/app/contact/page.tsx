import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { photo } from "@/lib/photos";
import { site, hasAddress, directionsUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact The Longevity Room at Rossington Hall, Doncaster about a treatment, a membership or a group visit. Send an enquiry and we will reply as soon as we can.",
  path: "/contact",
});

const value = "mt-2 text-[18px] leading-7 text-forest";

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions about a treatment, a membership or a group visit? Send us a message and we will reply as soon as we can."
      />
      <section className="wrap grid gap-3 pt-12 pb-24 md:gap-4 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-5 lg:pt-16 lg:pb-36">
        <div className="enter sheet rounded-[28px] p-6 md:p-12" style={{ ["--d" as string]: "300ms" }}>
          <h2 className="h-card">Send an enquiry</h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        <div className="enter grid content-start gap-3 md:gap-4" style={{ ["--d" as string]: "400ms" }}>
          {/* Where: the reception photograph, with the address over it. */}
          <div className="panel flex min-h-[380px] flex-col justify-end p-7">
            <Image src={photo("reception")} alt="" fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-[50%_35%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-pitch/90 via-pitch/40 to-transparent" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-[14px] font-medium leading-5 text-white/70">Address</h2>
              <address className="mt-2 font-display text-[26px] leading-8 text-white not-italic">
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
              <a href={directionsUrl} className="pill pill-glass pill-sm mt-6" rel="noopener">
                Get directions
              </a>
            </div>
          </div>

          {site.openingHours.length > 0 && (
            <div className="sheet p-7">
              <h2 className="label">Opening hours</h2>
              <dl className="mt-3 space-y-1 tabular-nums text-forest/80">
                {site.openingHours.map((h) => (
                  <div key={h.days.join()} className="flex justify-between gap-6">
                    <dt>{h.days.length > 1 ? `${h.days[0]} to ${h.days[h.days.length - 1]}` : h.days[0]}</dt>
                    <dd>
                      {h.opens} to {h.closes}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {(site.phone || site.email) && (
            <div className="sheet p-7">
              <h2 className="label">Call or email</h2>
              <p className={value}>
                {site.phone && (
                  <a href={`tel:${site.phone}`} className="block tabular-nums transition-colors duration-150 hover:text-sage-deep">
                    {site.phone}
                  </a>
                )}
                {site.email && (
                  <a href={`mailto:${site.email}`} className="block transition-colors duration-150 hover:text-sage-deep">
                    {site.email}
                  </a>
                )}
              </p>
            </div>
          )}

          {site.social.instagram && (
            <a href={site.social.instagram} rel="noopener" className="sheet group flex items-center justify-between gap-4 p-7">
              <span>
                <span className="label block">Instagram</span>
                <span className="mt-1 block text-[18px] leading-7 text-forest transition-colors duration-150 group-hover:text-sage-deep">
                  @thelongevityroom_
                </span>
              </span>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="text-forest/60">
                <path d="M4 12L12 4M5 4h7v7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </section>
    </>
  );
}
