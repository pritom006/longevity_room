/**
 * Central business details for The Longevity Room.
 *
 * Anything still unknown is left empty on purpose. Empty values never reach
 * structured data, and the page shows the "to be added" wording from the
 * design until they are filled in.
 */
export const site = {
  name: "The Longevity Room",
  shortName: "Longevity Room",
  // TODO: replace with the live domain (also set NEXT_PUBLIC_SITE_URL in hosting).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thelongevityroom.com",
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
    street: "",
    locality: "", // city / suburb
    region: "",
    postalCode: "",
    country: "", // ISO code, e.g. "GB"
  },
  geo: { latitude: "", longitude: "" },
  googleMapsUrl: "",
  /** e.g. [{ days: ["Monday","Tuesday"], opens: "07:00", closes: "20:00" }] */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  social: {
    instagram: "",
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

export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/memberships", label: "Memberships" },
  { href: "/contact", label: "Contact" },
] as const;

export const memberships = [
  { id: "restore", name: "Restore", text: "Recover, recharge and restore balance.", dark: false },
  { id: "optimise", name: "Optimise", text: "Enhance your recovery routine and better understand your body.", dark: false },
  {
    id: "longevity",
    name: "Longevity",
    text: "Our most comprehensive approach to wellness, performance and healthy ageing.",
    dark: true,
  },
] as const;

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
