# DESIGN REFERENCE — Rathi Creation Mecheri

**Research date:** 30 November 2026
**Goal:** A luxury traditional Indian boutique experience — editorial, warm, tactile, and unmistakably rooted in Tamil Nadu.

---

## 1. References Reviewed

### Awwwards — Fashion category
`https://www.awwwards.com/websites/fashion/`

Observations from the current fashion showcase (e.g. Cartier *Into the Wild*, Thebe Magugu, Deadly Ponies, Almada Label, coi, VPLOSS):

- Full-bleed campaign imagery is treated as the primary interface, not decoration.
- Typography is oversized, often serif or high-contrast, with only 2–3 sizes doing all the work.
- Navigation is deliberately quiet so the imagery and collection story lead.
- Generous negative space; sections are separated by rhythm and tone rather than by heavy borders or cards.
- Motion is restrained: image scale, opacity, slow reveals, marquee text.
- Product grids keep chrome minimal — image, short name, price, one action.

### Land-book — Ecommerce / Product page collections
`https://land-book.com/design/ecommerce`

Observations:

- Editorial homepages use a repeating "story block" rhythm: image + short copy + one CTA.
- Luxury ecommerce prioritises photography aspect ratio consistency (mostly 4:5 or 3:4 portraits).
- Filtering is usually a restrained horizontal row or a single quiet panel, not a dense sidebar.
- Mobile product cards commonly use two columns with a large image and compact metadata.
- Sticky order summaries on checkout are a standard, effective pattern.

### Almada Label (Shopify luxury fashion)
`https://almadalabel.com/`

Observations:

- White/neutral canvas; logo small and centred; navigation extremely sparse.
- Homepage is effectively a stack of campaign images, each with a single text link.
- Announcement bar carries service information in a very small typeface.
- No decorative card borders; the photography itself creates the grid.

### Shopify fashion store patterns (general review)
- Cart summary uses a sticky panel with a clear total and single primary CTA.
- Product pages pair a large portrait gallery with a narrow details column.
- Free-shipping thresholds are communicated with a thin progress bar.
- Trust information is kept factual and short; no invented review scores.

### Unsplash editorial photography library
`https://unsplash.com/` — used to source temporary, licensed demo imagery. Photographer credits are recorded in `assets/images/CREDITS.md`. These images are placeholders, not Rathi Creation campaign photography.

---

## 2. What We Will Borrow (Patterns, Not Layouts)

| Pattern | Application for Rathi Creation |
|---|---|
| Campaign image as hero interface | Full-bleed bridal portrait with a deep-maroon directional overlay and oversized Playfair headline. |
| Editorial story rhythm | Alternating image/text sections for the Bridal, Festive and Everyday edits. |
| Oversized serif + tiny letterspaced sans | Playfair Display headlines; Inter eyebrows/buttons at 10–11 px with wide tracking. |
| Warm neutral canvas | Ivory `#F7F1E8` and warm white `#FFFCF7` sections instead of a fully dark site. |
| Quiet navigation | Compact header, collections dropdown, mobile drawer; no mega-menu clutter. |
| Minimal product chrome | Portrait 3:4 images, small category label, serif product name, gold price, two clear actions. |
| Sticky checkout summary | Ivory summary panel with maroon total block on desktop; summary moves above the form on mobile. |
| Restrained motion | 300–600 ms ease transitions, image scale on hover, reveal-on-scroll, no parallax gimmicks. |
| Editorial portfolio strip | Six square images in a curated Instagram-style gallery, linking to the real account. |

## 3. What We Will Avoid

- Generic dark-admin colour schemes, neon gradients, glassmorphism dashboards.
- Reproducing any reference site's layout, copy, or assets.
- Fake live Instagram feeds, fake reviews, fake awards, invented founding dates.
- Dense promotional badges, countdown timers, "50% OFF" urgency patterns.
- Autoplaying video or heavy JavaScript animation libraries.
- Product cards with more than two actions.

## 4. Brand Translation

Rathi Creation's identity already exists in the supplied emblem: a dark maroon field, an antique-gold knot/floral motif, and a traditional ornamental frame. The website palette is derived directly from it:

- Deep maroon becomes the hero/editorial backdrop.
- Antique gold becomes the action colour and fine rule work.
- Ivory and warm white become the breathing room between dark moments.
- The logo's floral symmetry informs a small recurring diamond ornament used as a section divider.

The visual story is **"a Mecheri boutique with an editorial eye"** — not a palace pastiche, and not a western minimal clone. Tamil lettering, temple jewellery, silk, and craft detail are allowed to lead through photography; the interface stays disciplined.

## 5. Key Design Decisions

1. **Hero is a full-bleed landscape photograph**, left-weighted copy, no carousel. One strong image is more premium than three rotating ones.
2. **Three category portals** (Bridal / Festive / Casual) are tall 4:5 image cards with numbers and a single arrow link.
3. **Bridal gets a dark, immersive split section**; festive and everyday share a lighter two-up editorial section. This avoids a monotonous stack of identical rows.
4. **Typography contrast is the main luxury cue** — large Playfair, tiny wide-tracked Inter, no third font.
5. **Gold is used as a line and accent**, never as a large flat background. Large gold areas are reserved for primary buttons and the logo.
6. **The demo nature of the store is stated once, clearly, at the point of transaction** (cart/checkout/confirmation and footer) rather than plastered across the brand story.
7. **Shop filters are server-rendered**, so search, category and sorting work without JavaScript and remain shareable URLs.
