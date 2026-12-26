/**
 * Central business details for The Longevity Room.
 *
 * Anything still unknown is left empty on purpose. Empty values never reach
 * structured data, and the page shows the "to be added" wording from the
 * design until they are filled in.
 */
/**
 * The site's public address. NEXT_PUBLIC_SITE_URL is the final domain; without
 * it, Vercel's production address is used (available at build time on Vercel).
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/**
 * Search engines may index the site only once the final domain is set, so the
 * temporary Vercel address never competes with it in Google.
 */
export const indexable = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const site = {
  name: "The Longevity Room",
  shortName: "Longevity Room",
  // Set NEXT_PUBLIC_SITE_URL in hosting to the final domain. Until then the
  // site uses its Vercel address and asks search engines not to index it.
  url: siteUrl(),
  tagline: "For the life ahead.",
  belief: "Recover well. Perform better. Live well.",
  description:
    "The Longevity Room is a private wellness and longevity destination at Rossington Hall, Doncaster. Infrared sauna, cold plunge, body therapies, health and fitness assessments and nurse-led aesthetics.",
  /** Shown wherever the design names the venue. */
  venue: "Rossington Hall",
  locationLabel: "Rossington Hall, Doncaster",

  // TODO: confirm with the client.
  email: "",
  phone: "",
  address: {
    street: "Rossington Hall, Great North Road",
    locality: "Rossington", // city / suburb
    region: "",
    postalCode: "DN11 0HR",
    country: "GB", // ISO code, e.g. "GB"
  },
  geo: { latitude: "", longitude: "" },
  googleMapsUrl: "",
  /** e.g. [{ days: ["Monday","Tuesday"], opens: "07:00", closes: "20:00" }] */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  social: {
    instagram: "https://www.instagram.com/thelongevityroom_/",
    facebook: "",
    tiktok: "",
  },

  /**
   * Cliniko online booking URL. When set (via env or here), the booking page
   * shows the Cliniko calendar inside the "Pick a time" panel.
   */
  clinikoBookingUrl: process.env.NEXT_PUBLIC_CLINIKO_BOOKING_URL ?? "",
} as const;

export const hasAddress = Boolean(site.address.street && site.address.locality);

const mapQuery = encodeURIComponent(
  hasAddress ? `${site.address.street}, ${site.address.locality} ${site.address.postalCode}` : site.locationLabel,
);

/** Directions link: the confirmed Google Maps link, or a search for the venue until then. */
export const directionsUrl = site.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

/** Embedded Google map of the venue (no API key needed). */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/memberships", label: "Memberships" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Membership levels. Fill in `price` (e.g. "£95 a month") and `includes` once
 * the client confirms them; both stay hidden while empty.
 */
export const memberships: {
  id: string;
  name: string;
  text: string;
  dark: boolean;
  price?: string;
  includes?: string[];
}[] = [
  { id: "restore", name: "Restore", text: "Recover, recharge and restore balance.", dark: false },
  { id: "optimise", name: "Optimise", text: "Enhance your recovery routine and better understand your body.", dark: false },
  {
    id: "longevity",
    name: "Longevity",
    text: "Our most comprehensive approach to wellness, performance and healthy ageing.",
    dark: true,
  },
];

/** Forthcoming pharmacist-led clinical services. */
export const comingSoon = [
  {
    name: "Advanced blood testing",
    text: "Explore key biomarkers, including ApoB, HbA1c, metabolic health and nutritional status.",
  },
  {
    name: "Medical weight management",
    text: "A clinically guided approach to sustainable weight management, metabolic health and physical function.",
  },
  {
    name: "Personalised health optimisation",
    text: "Individual consultations informed by your health history, biomarkers and personal goals.",
  },
] as const;

/**
 * Genuine client reviews, added after launch. While this is empty the home
 * page shows the three placeholder slots from the design.
 */
export const reviews: { quote: string; name: string }[] = [];
