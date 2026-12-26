# Design

Direction chosen 23 Dec 2026, after the client called the dark build "very basic" and pointed to dohealth.co. dohealth.co is a reference for mood only: no layout or component is copied. The whole site is in this world since 24 Dec 2026.

## Scene
Someone on their phone in daylight, at home or on a break, deciding whether to try a sauna and plunge session or join a membership. Light page, dark photographs: the venue itself is dark and red-lit, so the photos carry the drama and the page around them stays bright and calm.

## Colour (Committed: the client's brand pack only, no red)
- `stone` #f3f3ee: page ground, a faintly green off-white (not cream).
- `paper` #fbfbf8: raised surfaces on stone.
- `forest` #2b372b: ink for headings and text on light; dark panels.
- `forest` buttons with `cream` #efe4d6 text on light grounds; `cream` buttons with forest text on photos and forest panels (9.9:1).
- `sage-deep` #5f6f5b (brand sage #8a9a86 darkened to 4.8:1 on stone): step numbers and hover colour.
- `sage` and `amber` #c49a5c only as small dots on forest panels. The client dislikes amber/brown in large areas.
- `.forest-glow`: the brand surface, forest with a soft lighter centre like the client's Instagram graphics. Used for the homepage intro panel, the Services hero (`PageHero tone="forest"`), the memberships steps, the dark cards and the footer.
- No red in the interface. The client said the infrared red "doesn't go" (24 Dec 2026) and asked to stick to the brand colours. Red appears only in the venue's own sauna photos.
- `cream`, `sage`: type and detail on dark photo panels. `amber` appears only as the aesthetics dot in the homepage treatment ring.

## Type
Belleza for display, sentence case, large (hero to 6rem). Figtree 400/500 for text and controls. Headings stay in sentence case. Short spaced-capital labels (`.eyebrow`, Belleza 13px, 0.28em tracking, sage-deep; `.eyebrow-light` on forest) sit above major section headings, as in the client's Instagram graphics and the reception-wall lettering (added 26 Dec 2026). Never put one over a photo's lit sign. Steps: `.h-display`, `.h-section`, `.h-card`, `.lead`, `.label`, `.meta`, `.eyebrow` in globals.css.

## Shape
- Photo panels: 28px radius, inset from the viewport edge. Cards: 16–24px. Controls: pills.
- Signature shapes: the arch (a doorway of the hall). Wide on the home and about pages; tall (`.door`) at the top of every inner page and beside the services list. The bowl-bottomed panel closes every page (`CtaBand`).
- Footer: a forest panel set into the stone page.
- Numbers (steps, levels, values) are Belleza in sage-deep (cream on forest panels), never boxed.
- Glass (backdrop blur) only where text sits on a photograph and must stay legible: the header pill, chips on photos.

## Motion
One authored moment: the arch photo opens out as it scrolls into view (scroll-driven clip-path). Buttons change colour on hover and dip slightly on press; nothing glows or lifts. Everything else is quiet: hero settle, carousel scroll-snap, accordion image crossfade, the treatment ring drawing in once.

## Photography
The client's own photos show in true colour. Stock stand-ins keep a green grade until replaced (src/lib/photos.ts). Photos are static imports so their URLs carry a content hash.
