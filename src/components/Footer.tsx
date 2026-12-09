import Link from "next/link";
import { site, directionsUrl } from "@/lib/site";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";

const explore = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/memberships", label: "Memberships" },
  { href: "/booking", label: "Book an Experience" },
  { href: "/contact", label: "Contact" },
];
const treatments = [
  { href: "/treatments/infrared-sauna", label: "Infrared Sauna" },
  { href: "/treatments/cold-plunge", label: "Cold Plunge" },
  { href: "/treatments/contrast-therapy", label: "Contrast Therapy" },
  { href: "/services#assessments", label: "Assessments" },
  { href: "/treatments/advanced-aesthetics", label: "Advanced Aesthetics" },
];
const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const link = "transition-colors duration-150 hover:text-cream";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--line)] bg-night text-[15px] leading-6">
      <div className="wrap pt-16 pb-10 lg:pt-24">
        <Reveal>
          <p className="t-h2 font-display text-cream">{site.belief}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[1.5fr_1fr_1fr_0.85fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-[320px]">A private wellness and longevity destination at {site.venue}.</p>
            <p className="mt-1.5">{site.tagline}</p>
          </div>
          <FooterCol title="Explore" links={explore} />
          <FooterCol title="Treatments" links={treatments} />
          <div>
            <h2 className="t-label">Visit</h2>
            <ul className="mt-5 space-y-2">
              <li>
                <a href={directionsUrl} className={link} rel="noopener">
                  {site.locationLabel}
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
                  <a href={`tel:${site.phone}`} className={link}>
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

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--line)] pt-7 md:flex-row md:items-center md:justify-between lg:mt-20">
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
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="t-label">{title}</h2>
      <ul className="mt-5 space-y-2">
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
