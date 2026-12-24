# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Adults around Doncaster and South Yorkshire who want to look after how they feel, perform and age: people booking a single recovery session (sauna, cold plunge), people wanting measurable health insight (body composition, VO₂ max, strength, HRV), and aesthetics clients. Most arrive on a phone from Instagram or Google, deciding whether the place is worth a visit.

## Product Purpose
Marketing and booking website for The Longevity Room, a private wellness and longevity clinic at Rossington Hall. Success: a visitor books an experience (via Fresha) or enquires about a membership.

## Positioning
A pharmacist-founded clinic with nurse-led aesthetics, combining recovery therapies, measurable health assessments and clinical knowledge in one private setting inside a historic hall. Health should be proactive, not reactive.

## Operating Context
Bookings, intake forms and memberships run in Fresha (the site links out; Fresha has no embed). Semble may be added later for medical appointments. Enquiries go through the site's contact form. Opening in December 2026.

## Capabilities and Constraints
- Next.js 15 site, self-hosted on a VPS (not Vercel) for production.
- Ten services: five therapies, four assessments, one aesthetics (src/lib/services.ts). Three memberships: Restore, Optimise, Longevity; prices and inclusions not yet confirmed.
- Coming soon: advanced blood testing, medical weight management, personalised health optimisation.
- Prices, durations, opening hours, email and phone not yet confirmed: keep hidden until supplied.

## Brand Commitments
- Name "The Longevity Room", LR monogram (src/components/Logo.tsx). Fonts: Belleza (display), Figtree (text).
- Client brand pack colours: forest #2b372b, night #121612, cream #efe4d6, sage #8a9a86, amber #c49a5c. The client dislikes the amber/brown and finds dense pages busy, but also finds the calm dark version "very basic": it must hold attention.
- Client's references: dohealth.co (primary), pliability.com, myhelios.com, getmaple.ca.

## Evidence on Hand
- Client venue photographs (public/photos, listed in its README): sauna cabins, sauna interiors, cold plunge tubs, body roller lounge, reception with logo. Other treatments still use stock stand-ins.
- No testimonials, team portraits, video or results data yet. Do not fabricate reviews, statistics or outcomes.

## Product Principles
- Show the real venue: the client's own photography leads.
- One clear action per screen: book an experience, or explore memberships.
- Clinical credibility without medical claims; every health statement needs the medical lead's review.
- Hold attention through varied, purposeful sections, not by adding more of them.
