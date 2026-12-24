import Link from "next/link";
import { site, directionsUrl, hasAddress } from "@/lib/site";
import { Logo } from "./Logo";

const explore = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/memberships", label: "Memberships" },
  { href: "/booking", label: "Book an experience" },
  { href: "/contact", label: "Contact" },
];
const treatments = [
  { href: "/treatments/infrared-sauna", label: "Infrared sauna" },
  { href: "/treatments/cold-plunge", label: "Cold plunge" },
  { href: "/treatments/contrast-therapy", label: "Contrast therapy" },
  { href: "/services#assessments", label: "Assessments" },
  { href: "/treatments/advanced-aesthetics", label: "Advanced aesthetics" },
];
const legal = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/cookies", label: "Cookie policy" },
  { href: "/terms", label: "Terms and conditions" },
];

const link = "transition-colors duration-150 hover:text-cream";

/** The footer is a forest panel set into the stone page, like the room itself: dark, quiet, lit by one line. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-2 pb-2 md:px-3 md:pb-3">
      <div className="rounded-[20px] bg-forest text-[15px] leading-6 text-cream/70 md:rounded-[28px]">
        <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-8 md:px-[clamp(40px,8.33vw,120px)] lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-[13em] font-display text-[clamp(36px,4.4vw,64px)] leading-[1.04] text-cream">{site.belief}</p>
            <Link href="/booking" className="pill pill-accent self-start lg:self-auto">
              Book an experience
            </Link>
          </div>

          <div className="mt-16 grid gap-10 border-t border-cream/12 pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-6 max-w-[300px]">A private wellness and longevity destination at {site.venue}.</p>
            </div>
            <FooterCol title="Explore" links={explore} />
            <FooterCol title="Treatments" links={treatments} />
            <div>
              <h2 className="font-sans text-[14px] font-medium leading-5 text-cream">Visit</h2>
              <ul className="mt-5 space-y-2.5">
                <li>
                  <a href={directionsUrl} className={link} rel="noopener">
                    {hasAddress ? (
                      <>
                        {site.address.street}
                        <br />
                        {site.address.locality} {site.address.postalCode}
                      </>
                    ) : (
                      site.locationLabel
                    )}
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className={link}>
                      {site.email}
                    </a>
                  </li>
                )}
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone}`} className={`${link} tabular-nums`}>
                      {site.phone}
                    </a>
                  </li>
                )}
                {site.social.instagram && (
                  <li>
                    <a href={site.social.instagram} className={link} rel="noopener">
                      Instagram
                    </a>
                  </li>
                )}
                <li>
                  <Link href="/contact" className={link}>
                    Send an enquiry
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-cream/12 pt-7 text-[14px] leading-5 text-cream/55 md:flex-row md:items-center md:justify-between lg:mt-20">
            <p>
              © {year} {site.name}
            </p>
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-[14px] font-medium leading-5 text-cream">{title}</h2>
      <ul className="mt-5 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={link}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
