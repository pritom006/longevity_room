# The Longevity Room: website

A marketing website for The Longevity Room, a sauna and ice bath recovery centre with a private medical clinic. Built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**. Every page is pre-rendered to static HTML, which makes it fast and easy for Google to crawl.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages are static)
npm start          # serve the production build
```

Node 18.18 or newer is required. Node 20+ is recommended.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, wellness and medical overview, how a visit works, FAQ, booking CTA |
| `/wellness` | Sauna, ice bath and contrast therapy overview |
| `/medical` | Private clinic services |
| `/treatments/[slug]` | One page per treatment (6 total), generated from `src/lib/services.ts` |
| `/blood-testing` | "Coming soon" page (phase 2) |
| `/about` | Mission, principles and team (placeholder team) |
| `/booking` | Embeds Cliniko automatically once a booking URL is set. Until then it shows "booking opens soon" |
| `/contact` | Enquiry form (opens the visitor's email app for now), address and opening hours |
| `/privacy` | Placeholder privacy policy |

## Where to change things

| What | File |
|---|---|
| Business name, address, phone, email, hours, socials, opening date | `src/lib/site.ts` |
| Treatments, copy, prices, durations, FAQs | `src/lib/services.ts` (adding an entry creates a new page and sitemap entry automatically) |
| **Brand colours** | `src/app/globals.css`, in the `@theme` block (change the hex values and the whole site updates) |
| **Brand fonts** | Put the `.woff2` files in `src/fonts/` and update `localFont()` in `src/app/layout.tsx` |
| Logo | `src/components/Logo.tsx` (wordmark) and `src/app/icon.svg` (favicon) |
| Social share image | `src/app/opengraph-image.tsx` |

Empty fields in `site.ts` (address, phone and so on) are hidden from the page **and** from the structured data, so Google never sees placeholder information. Search the code for `TODO` to find everything still waiting on the client.

## Environment variables (set these in hosting, e.g. Vercel)

```
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com       # the final domain; also switches on Google indexing
NEXT_PUBLIC_CLINIKO_BOOKING_URL=https://xxx.cliniko.com/bookings   # turns on the embedded booking
NEXT_PUBLIC_GOOGLE_VERIFICATION=xxxxxxxx              # Search Console verification code
RESEND_API_KEY=re_xxxxxxxx                            # enquiry form: sends each enquiry by email
CONTACT_TO_EMAIL=hello@yourdomain.com                 # enquiry form: the inbox that receives enquiries
CONTACT_FROM_EMAIL="The Longevity Room <enquiries@yourdomain.com>"  # enquiry form: sender on a domain verified in Resend
```

- **Indexing**: until `NEXT_PUBLIC_SITE_URL` is set, every page carries `noindex`, so the temporary Vercel address is never indexed by Google.
- **Booking**: with no Cliniko link the booking page turns step 2 into a booking request that goes through the enquiry form. A service can also carry its own `clinikoUrl` in `src/lib/services.ts`, so choosing it opens that appointment type's calendar.
- **Enquiry form**: posts to `/api/contact`. Without the three Resend variables it opens the visitor's email app if `site.email` is set, and otherwise says online enquiries are not switched on yet.
- **Analytics**: Vercel Web Analytics (no cookies) is included; switch it on for the project in the Vercel dashboard.
- **Empty details stay hidden**: email, phone, opening hours, Instagram, prices, session lengths and membership prices only appear once filled in.

## SEO already built in

- Unique title, meta description and **canonical URL** on every page (`src/lib/seo.ts`)
- Open Graph and Twitter cards, plus an auto-generated 1200×630 share image
- **Structured data (JSON-LD)**: `MedicalClinic` + `HealthAndBeautyBusiness`, `WebSite`, `Service` / `MedicalProcedure`, `BreadcrumbList` and `FAQPage`
- `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest`, all generated automatically
- One `<h1>` per page, a logical heading order, semantic HTML, breadcrumbs and descriptive internal links
- Static generation, self-hosted fonts (no Google Fonts request, no layout shift) and about 106 kB of first-load JavaScript, for strong Core Web Vitals
- Accessibility: skip link, visible keyboard focus, `prefers-reduced-motion` respected, AA colour contrast
- Security headers in `next.config.ts`

## Launch checklist for ranking on Google

The code gives Google everything it needs technically. Where the site actually ranks depends mostly on the steps below, which happen outside the code. No one can guarantee a #1 position.

1. **Fill in `src/lib/site.ts`** with the real address, phone, opening hours, Google Maps link and socials. Use exactly the same name, address and phone everywhere online.
2. **Deploy** (Vercel is the simplest for Next.js) on the final domain over HTTPS, and set `NEXT_PUBLIC_SITE_URL`.
3. **Google Search Console**: add the domain, verify it, submit `https://yourdomain/sitemap.xml`, then request indexing for the home page and key pages.
4. **Google Business Profile**: create and verify it as soon as possible. For searches like "sauna near me" or "ice bath [city]", the map pack is where most clicks go. Add photos, hours, services and the booking link.
5. **Reviews**: ask every early customer for a Google review. Review count and quality are major local ranking factors.
6. **Local keywords**: once the city is known, add it to the titles and descriptions in `services.ts` and `site.ts` (e.g. "Ice Bath & Cold Plunge in Manchester").
7. **Real photography**: replace the gradient placeholders with optimised photos (`next/image`) that have descriptive alt text.
8. **Citations and backlinks**: list the clinic in local directories, health directories, Cliniko's directory and local press, and partner with gyms and sports clubs.
9. **Content**: a blog or "learn" section (like the Physician's Choice reference) answering real questions such as "how long should you stay in an ice bath" builds long-term organic traffic. This is easy to add as `/learn/[slug]`.
10. **Analytics**: add Google Analytics 4 or Vercel Analytics, and watch Search Console every week.

## Not included yet (by agreement)

Live Cliniko booking, intake forms and payments (the embed is ready and only needs the URL), a contact form backend, memberships or subscriptions, the blood testing catalogue, a patient dashboard and booking assistants.

## Content note

The treatment copy is starter content, written to avoid medical claims. The clinic's medical lead should review all health statements before launch, so they meet local advertising rules for health services.
