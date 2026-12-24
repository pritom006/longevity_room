# Design

Direction chosen 23 Dec 2026, after the client called the dark build "very basic" and pointed to dohealth.co. dohealth.co is a reference for mood only: no layout or component is copied. The whole site is in this world since 24 Dec 2026.

## Scene
Someone on their phone in daylight, at home or on a break, deciding whether to try a sauna and plunge session or join a membership. Light page, dark photographs: the venue itself is dark and red-lit, so the photos carry the drama and the page around them stays bright and calm.

## Colour (Committed: one accent, from the venue)
- `stone` #f3f3ee: page ground, a faintly green off-white (not cream).
- `paper` #fbfbf8: raised surfaces on stone.
- `forest` #2b372b: ink for headings and text on light; dark panels.
- `infrared` #b5121b: the sauna glow sampled from the client's photos. Primary buttons, active states, data highlights. White text on it is 6.9:1.
- `cream`, `sage`: kept for type and detail on dark photo panels. `amber` stays out of the homepage.

## Type
Belleza for display, sentence case, large (hero to 6rem). Figtree 400/500 for text and controls. No uppercase tracked labels and no eyebrows above headings. Steps: `.h-display`, `.h-section`, `.h-card`, `.lead`, `.label`, `.meta` in globals.css. The only capitals are the logo wordmark, which matches the lettering on the reception wall.

## Shape
- Photo panels: 28px radius, inset from the viewport edge. Cards: 16–24px. Controls: pills.
- Signature shapes: the arch (a doorway of the hall). Wide on the home and about pages; tall (`.door`) at the top of every inner page and beside the services list. The bowl-bottomed panel closes every page (`CtaBand`).
- Footer: a forest panel set into the stone page.
- Numbers (steps, levels, values) are Belleza in infrared, never boxed.
- Glass (backdrop blur) only where text sits on a photograph and must stay legible: the header pill, chips on photos.

## Motion
One authored moment: the arch photo opens out as it scrolls into view (scroll-driven clip-path). Buttons change colour on hover and dip slightly on press; nothing glows or lifts. Everything else is quiet: hero settle, carousel scroll-snap, accordion image crossfade, the treatment ring drawing in once.

## Photography
The client's own photos show in true colour. Stock stand-ins keep a green grade until replaced (src/lib/photos.ts). Photos are static imports so their URLs carry a content hash.
