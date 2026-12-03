# DESIGN SYSTEM — Rathi Creation Mecheri

**Version:** 1.0 · 30 November 2026
**Direction:** Luxury traditional Indian boutique — dark editorial maroon, antique gold, ivory breathing room.

---

## 1. Brand Assets

| Asset | Path | Rules |
|---|---|---|
| Official logo | `assets/images/brand/rathi-creation-logo.jpg` | Original 150×150 JPEG copied unchanged. Displayed at 44–52 px. Never recoloured, redrawn, stretched, or cropped. |
| Favicon | `assets/images/brand/favicon.png` | Proportional downscale of the original only. |
| Apple touch icon | `assets/images/brand/apple-touch-icon.png` | Proportional downscale of the original only. |

Logo lockup: emblem + "RATHI CREATION" in Playfair Display, wide tracking, with "MECHERI · TAMIL NADU" beneath in gold 8–9 px Inter.

---

## 2. Colour Tokens

| Token | Hex | Usage |
|---|---|---|
| `--maroon` | `#4A080D` | Primary brand, headings on light, active states |
| `--maroon-deep` | `#2B0508` | Hero overlays, footer, dark editorial sections |
| `--maroon-soft` | `#5A1118` | Hover tints, dark cards |
| `--gold` | `#C6A46A` | Buttons, rules, prices, icons |
| `--gold-light` | `#E4C995` | Text on dark, hover fills, ornament |
| `--gold-text` | `#8A6A2F` | Gold-toned text on light backgrounds (headline emphasis, text links) |
| `--ivory` | `#F7F1E8` | Main page canvas, alternate sections |
| `--warm-white` | `#FFFCF7` | Cards, header, forms |
| `--ink` | `#241A17` | Body copy on light |
| `--muted` | `#6B6158` | Secondary copy, captions (WCAG AA on ivory and warm white) |
| `--line` | `rgba(74,8,13,.14)` | Hairlines, card borders |
| `--gold-line` | `rgba(198,164,106,.4)` | Gold dividers, dark-section borders |
| `--error` | `#8E2A2A` | Validation messages |
| `--success` | `#4D6B53` | Confirmation accents (used sparingly) |

### Usage ratio
Roughly **55% ivory/warm white · 30% maroon/deep maroon · 10% photography neutrals · 5% gold**.
Gold never becomes a full-page background.

---

## 3. Typography

- **Display:** `Playfair Display`, weights 400/500/600, italic available.
- **Body/UI:** `Inter`, weights 300/400/500/600.
- Loaded from Google Fonts with `preconnect` and `display=swap`.

| Role | Size | Weight | Tracking | Line-height |
|---|---|---|---|---|
| Hero H1 | `clamp(3.2rem, 7.2vw, 6.4rem)` | 500 | -0.03em | 0.98 |
| Page H1 | `clamp(2.6rem, 5vw, 4.4rem)` | 500 | -0.02em | 1.02 |
| Section H2 | `clamp(2rem, 3.7vw, 3.4rem)` | 500 | -0.02em | 1.06 |
| Card title | `1.1–1.35rem` | 500 | -0.01em | 1.25 |
| Body | `0.95–1.02rem` | 400 | 0 | 1.8 |
| Eyebrow | `0.62rem` | 500 | 0.28em (uppercase) | 1.4 |
| Button | `0.66rem` | 500 | 0.18em (uppercase) | 1 |
| Caption / meta | `0.7rem` | 400 | 0.08em | 1.5 |

Italic Playfair is used for one emphasised word in a headline, not whole paragraphs.

---

## 4. Spacing & Layout

- Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 80, 112, 144` px.
- Section vertical padding: `clamp(64px, 9vw, 128px)`.
- Container: `max-width: 1240px`, horizontal padding `clamp(20px, 5vw, 48px)`.
- Wide container: `max-width: 1480px`.
- Editorial split: `1.05fr 0.95fr` desktop; stacks under 900 px.
- Grid gaps: 24–32 px desktop, 16–20 px mobile.
- Radii: 0 on images and primary cards; 2 px on inputs; 999 px on pills/icons only.
- Borders: 1 px hairline, never heavy shadows. Shadows only on sticky/floating layers.

### Breakpoints (mobile-first)
| Name | Min width |
|---|---|
| Small phone | 0 |
| Large phone | 480px |
| Tablet | 768px |
| Small laptop | 1024px |
| Desktop | 1280px |
| Wide | 1440px |

Navigation switches to the drawer below 1024 px. Product grids: 1 column < 480, 2 columns 480–767, 3 columns ≥ 768, 4 columns for new arrivals ≥ 1024.

---

## 5. Components

### Announcement bar
- 34 px tall, `--maroon-deep`, gold 9 px uppercase, diamond separators.
- Messages: Pan-India shipping · Open daily 9 AM–8 PM · Mecheri, Tamil Nadu.
- Extra items hidden below 640 px.

### Header
- Sticky, warm-white, 1 px bottom rule, backdrop blur.
- 88 px tall, reduces to 72 px on scroll.
- Emblem 48 px + two-line wordmark.
- Desktop nav: 11 px uppercase, gold underline on hover/current.
- Right: search icon, cart icon with maroon/gold count badge.
- Mobile: search + cart + 44 px menu button; drawer from the right.

### Mobile drawer
- Full-height, `--maroon-deep`, 90% width (max 420 px).
- Large Playfair links, numbered collection sublinks, contact details at the bottom.
- Close button, scroll lock, Escape to close, focus return.

### Buttons
| Variant | Fill | Text | Border |
|---|---|---|---|
| Primary | `--gold` | `--maroon-deep` | gold |
| Primary hover | `--maroon` | `--gold-light` | maroon |
| Outline light | transparent | `--ivory` | ivory 35% |
| Outline dark | transparent | `--maroon` | maroon 30% |
| Text link | none | maroon/gold | bottom rule on hover |

Height 48–52 px; 12 px min touch target padding; uppercase 10–11 px; optional Lucide-style 16 px arrow. Disabled: 45% opacity, no hover.

### Category card
- 4:5 portrait image, full-bleed within card, warm gradient overlay.
- Index number (`01`) top-left in a 42 px gold-outline circle.
- Bottom: category name in Playfair, item count, circular arrow.
- Hover: image scale 1.05, overlay deepens, arrow fills gold. No card lift.

### Product card
- Warm-white surface, 1 px line.
- 3:4 image; hover swaps to the detail crop (CSS opacity).
- Badges: "New" (maroon/gold), "Sale" (gold/maroon).
- Meta: category eyebrow, Playfair name, price (gold-deep), availability dot.
- Actions: "View product" text link + "Add to bag"/"Choose size" solid maroon button.
- Mobile: actions remain visible, never hover-only.
- Entire image and title clickable; no nested interactive elements.

### Forms
- Label above input, 10 px uppercase tracked.
- Input 50 px tall, warm-white, 1 px line, 2 px radius.
- Focus: gold border + soft gold inset ring.
- Error: maroon-red border + message with icon, `aria-describedby`.
- Two-column rows for city/district/state/PIN; single column on phones.
- Required indicator is a gold asterisk with screen-reader text.

### Order summary
- Desktop: sticky, 24 px offset from header.
- Warm-white panel, 1 px line, gold top rule.
- Item rows with 56×72 thumbs; subtotal, demo shipping, total.
- Total row separated by a double gold rule; amount in Playfair 1.6rem.
- On dark variant (cart), panel is `--maroon-deep` with ivory text and gold totals.

### Step indicator
- "Bag → Details → Confirmation" 10 px uppercase, gold active step, muted rest; thin connecting rule.

### Tables / order lines
- Mobile converts line items to stacked cards; no horizontal scroll.

---

## 6. Motion

- Standard easing: `cubic-bezier(.22,1,.36,1)`; durations 220–500 ms.
- Hover: image `scale(1.04)`, 700 ms; colours 250 ms.
- Page-load: hero copy fades up 500 ms after fonts settle (CSS only).
- Reveal-on-scroll: 20 px rise + fade, 650 ms, once, via IntersectionObserver; disabled for reduced motion and when JS is unavailable.
- Marquee: 30 s linear loop, pauses on hover, disabled under `prefers-reduced-motion`.
- No scroll hijacking, parallax, or cursor effects.

---

## 7. Accessibility Standards

- WCAG 2.1 AA contrast: maroon on ivory ≈ 10:1; ivory on maroon ≈ 11:1; secondary copy uses `--muted` `#6B6158` (≈ 5.4:1 on ivory, ≈ 5.9:1 on warm white).
- Decorative gold (`#C6A46A`) is reserved for rules, fills and icons. Gold-toned *text* on light surfaces uses `--gold-text` `#8A6A2F` (≈ 4.7:1 on ivory) instead.
- Skip-to-content link on every page.
- Visible `:focus-visible` gold outline (2 px offset).
- Landmarks: header/nav/main/footer; one H1 per page.
- All images have meaningful alt text; decorative art is `alt=""`.
- Cart quantity buttons have accessible names; drawer and search dialog manage focus and Escape.
- Form errors announced via `role="alert"` and linked with `aria-describedby`.
- Touch targets ≥ 44 × 44 px.
- `prefers-reduced-motion` respected.

---

## 8. Content Rules

- Never invent a founding year, award, review, rating, or customer testimonial.
- All nine products are labelled demo/sample; prices are demonstration values.
- No "live Instagram feed" claim — the gallery is a curated static selection linking to the account.
- No fake payment success. The checkout states clearly that COD is simulated, no money is collected, and the order is not stored as a real order.
- Business facts (address, phone, hours, social links) come only from the supplied brief.

---

## 9. Iconography

Lucide-style inline SVG, 1.5 px stroke, 18–22 px, currentColor. Icons used: search, shopping-bag, menu, x, arrow-right, arrow-up-right, chevron-down, minus, plus, trash-2, shield-check, truck, phone, map-pin, clock, instagram, youtube, whatsapp, check, lock, message-circle, play.

No icon font dependency; SVGs are inlined directly in the HTML for performance and accessibility,
with the same set mirrored in `assets/js/store.js` for markup the JavaScript renders.
