# DEVELOPMENT PROGRESS — Rathi Creation Mecheri

**Last updated:** 1 December 2026
**Scope:** Premium responsive demo storefront — static HTML, CSS and vanilla JavaScript, simulated COD checkout.

Status key: **Done** · **Done with demo substitute** · **Not in scope** · **Pending**

> **Architecture update (1 December 2026).** At the client's request the storefront was converted
> from PHP/MySQL to a fully **static HTML** build. Every `.php` file and the `includes/` layer
> were removed, and the runtime database was dropped. Behaviour that used to be server-side
> (bag, search/filter/sort, checkout, demo orders, contact) now runs in `assets/js/store.js`
> with `localStorage`. Phases 1–8 below record the original build and remain valid as design
> and audit history; the conversion itself is logged in **Static conversion** below.

---

## Static conversion — 1 December 2026

| Item | Status | Notes |
|---|---|---|
| Pages → `.html` | Done | 16 static pages: home, shop, 9 product pages, bag, checkout, confirmation, about, contact. |
| PHP removed | Done | All `.php` files and `includes/` deleted; only `database/*.sql` remains as a reference (not used at runtime). |
| Catalogue data | Done | `assets/js/catalog.js` — 3 categories, 9 products, 27 images, 25 variants, shipping rules, business numbers. |
| Bag in the browser | Done | `localStorage` key `rathi_cart_v1`; every line is rebuilt and repriced from the catalogue on render, so page prices can never be tampered with. |
| Shop search / filter / sort | Done | Client-side over `q`, `category`, `sort`; filter pills and the sort control stay shareable links. |
| Checkout + demo orders | Done | Same validation rules as before (7 error cases); orders stored locally in `rathi_orders_v1`, last 5 kept; bag cleared on success. |
| Contact | Done | Composes the WhatsApp message in the browser and opens it — still nothing emailed or stored. |
| Sitemap / robots | Done | Static `sitemap.xml` (16 URLs); `robots.txt` updated to point at it. |
| UTF-8 fix | Done | Catalogue export now written directly by PHP — piping through PowerShell had double-encoded the text (`ΓÇö` instead of `—`). |
| Browser QA | **Pass — 75 checks** | Full journey, empty-submit errors, unknown order number, line removal, drawer focus/Escape, overflow at 320/390/1440 on all 8 page types, **zero JavaScript errors**. |

### What changed for the better

- No server, no database and no PHP runtime to maintain or harden.
- The site can be hosted on any static host (or opened from disk).
- Cart and demo orders survive a page refresh in the same browser.

### What is now client-side only

- Bag contents and demo orders exist **only in that browser's storage** — clearing site data
  loses them, and they are never visible to anyone else.
- There is no server-side revalidation of prices; instead prices are always recalculated from
  `catalog.js`, which is the single source of truth.

---

## Phase 1 — Audit and constraints

| Item | Status | Notes |
|---|---|---|
| Workspace audit | Done | Only `logo.jpg` existed. Recorded in `PROJECT_AUDIT.md`. |
| Environment audit | Done | XAMPP Apache 2.4, PHP 8.0.30, MySQL running. |
| Content-gap register | Done | Real photography, product data, video ID and domain unavailable — documented, not invented. |
| Demo-scope decisions | Done | Sample catalogue, session-only orders, simulated COD, no admin. |

## Phase 2 — Design direction

| Item | Status | Notes |
|---|---|---|
| Reference research | Done | `DESIGN_REFERENCE.md`. |
| Design system / tokens | Done | `DESIGN_SYSTEM.md` — maroon, antique gold, ivory; Playfair Display + Inter. |
| Responsive rules | Done | Mobile-first breakpoints at 480 / 520 / 768 / 900 / 1024 / 1240 px. |
| Accessibility rules | Done | Skip link, focus styles, labelled controls, reduced-motion support, no horizontal overflow. |

## Phase 3 — Brand and imagery

| Item | Status | Notes |
|---|---|---|
| Original logo preserved | Done | `logo.jpg` untouched; byte-identical copy at `assets/images/brand/rathi-creation-logo.jpg`. |
| Favicons | Done | Resized only from the original logo (`favicon.png`, `apple-touch-icon.png`). |
| Editorial / product imagery | Done with demo substitute | Licensed Unsplash stock imagery, cropped locally. Sources in `assets/images/CREDITS.md`. |
| Hero image | Done with demo substitute | Landscape 2400 × 1350 detail crop of a red bridal lehenga. Responsive focal point plus a stronger mobile scrim keep the headline and copy readable over the embroidery. |
| Real boutique photography | Pending | Not supplied. Replace stock files before launch. |

## Phase 4 — Database

| Item | Status | Notes |
|---|---|---|
| Catalogue schema | Done | `database/001_create_catalog.sql`. |
| Demo seed | Done | `database/002_seed_demo_catalog.sql`. |
| Seed verification | Done | Counts confirmed: 3 categories / 9 products / 27 images / 25 variants. |
| Future order schema | Not in scope | `003_future_orders_schema.sql` exists for reference only; **not applied**. |
| Customer/order persistence | Not in scope | Demo orders live in the PHP session for at most 5 orders. |

## Phase 5 — Application

| Item | Status | Notes |
|---|---|---|
| Bootstrap / config / DB layer | Done | Secure session, security headers, PDO with native prepares, generic 500 page. |
| Catalogue functions | Done | Prepared statements; search, category filter, sort, pagination. |
| Session cart | Done | Server-side rebuild from DB on each request; prices and variants never trusted from the browser. |
| CSRF protection | Done | All cart and checkout POSTs. |
| Home page | Done | Hero, categories, bridal feature, new arrivals, edits, story, gallery, YouTube channel promo, visit/map, CTA. |
| Shop page | Done | Server-side search, category filter, sort, pagination, empty state. |
| Product page | Done | Gallery, variant selector, quantity, dynamic price preview, add to bag, related pieces, 404 state. |
| Cart page | Done | Quantity update, remove, clear, shipping progress, summary. |
| Checkout page | Done | Validation, error summary, one-time token, demo COD, agreement checkbox. |
| Order confirmation | Done | Session order lookup, print action, clear demo-only messaging. |
| About page | Done | Story, values, collections, demo disclosure. |
| Contact page | Done | Address, phone, hours, map, socials, WhatsApp enquiry composer (no fake email form). |
| Footer / header / search drawer | Done | Responsive navigation, search dialog, cart count, flash messages. |
| Empty/error states | Done | Empty cart, no search results, missing product, missing demo order, generic 500 page. |

## Phase 6 — Front end

| Item | Status | Notes |
|---|---|---|
| `assets/css/style.css` | Done | Full custom design system (~87 KB), no framework. |
| `assets/js/main.js` | Done | Drawer, search dialog, gallery, quantity steppers, price preview, auto-submit, confirm prompts, print, reveal animations. |
| Progressive enhancement | Done | Forms, cart and checkout work without JavaScript; footer navigation keeps every page reachable. The mobile drawer and search dialog are JS enhancements. |

## Phase 7 — SEO, legal and files

| Item | Status | Notes |
|---|---|---|
| Page metadata | Done | Titles, descriptions, canonical, Open Graph, Twitter cards, robots directives. |
| Structured data | Done | `ClothingStore` / LocalBusiness JSON-LD with real business details. Product schema deliberately omitted for demo data. |
| `sitemap.php` | Done | Static pages, categories and demo products. |
| `robots.txt` | Done | Transactional pages disallowed. Sitemap points to the local demo URL — update on launch. |
| `.htaccess` | Done | Directory listing off, source folders blocked, security headers, compression/caching. |
| Documentation | Done | `README.md`, `PROJECT_AUDIT.md`, `DESIGN_REFERENCE.md`, `DESIGN_SYSTEM.md`, `DATABASE_CHANGES.md`, this file, image credits. |

## Phase 8 — Quality assurance

### Automated / HTTP checks completed

| Check | Result |
|---|---|
| `php -l` on every PHP file | Pass — no syntax errors |
| Home, shop, product, cart, checkout, about, contact, sitemap, robots | HTTP 200 (checkout correctly redirects when bag is empty) |
| Search: `saree` / `silk` / no-match | 5 / 1 / 0 results; no PHP errors |
| Category filter, sort, pagination | Working |
| Missing product slug | HTTP 404 with friendly page |
| Add to bag (with variant) | 303 → cart, item and totals correct |
| Add without required variant | Rejected with message, bag unchanged |
| Quantity update (1 → 3) | Subtotal recalculated from DB (₹10,497) |
| Remove / clear bag | Working |
| Invalid CSRF | Rejected, session-expired message shown |
| Invalid checkout fields | Error summary, inline errors, `has-error`, `aria-invalid`, old values retained |
| Valid checkout | 303 → confirmation, order number generated, bag cleared |
| Checkout token reuse | Second submission rejected (bag already cleared; token consumed) |
| Confirmation page | Order number, items, totals, customer details, demo warning |
| Contact enquiry | 303 → `wa.me` with URL-encoded message |
| Contact honeypot | Populated hidden field is ignored, no redirect |
| Asset references | All `asset()` and inline image paths resolve |
| Browser rendering | Headless Chromium at 1920, 1440, 1024, 768, 430, 390, 360 and 320 px; no horizontal overflow (`scrollWidth` = viewport) |
| Image paths | Fixed database paths being prefixed twice (`assets/assets/…`) via `image_asset()` |
| Checkout error styling | `field has-error` wrappers and `aria-invalid` confirmed in-browser |
| Text encoding | Repaired mojibake in checkout, footer and SEO templates (`—`, `·`, `–`) |
| Contrast | Muted text darkened to `#6B6158`; gold text on light uses `#8A6A2F` |
| Keyboard: mobile drawer | Opens, moves focus into the drawer, traps Tab, closes on Esc, returns focus to the trigger, restores body scroll |
| Keyboard: search dialog | Desktop dialog opens as modal, focuses the field, closes on Esc, returns focus to the trigger |
| Mobile search | Drawer search form submits to `shop.php?q=…`; result count and active filter confirmed |
| Reveal animation | All 17 home reveal items become visible after scroll; reduced-motion shows everything instantly |
| Console | No JavaScript exceptions or console errors during the interaction run |

### Browser QA notes

- Add-to-bag now returns to the bag, matching the documented journey (previously it returned to the originating page).
- The floating WhatsApp button is hidden on checkout and confirmation so it cannot cover the primary action.
- The contact map includes an “Open in Google Maps” fallback link; Google’s embed may be blank in headless browsers but resolves in normal browsing.
- Checked at 320 / 360 / 390 px with the DevTools protocol (Chrome headless clamps `--window-size` to 500 px).
- Mobile drawer: `visibility` now flips immediately on open (the previous delayed transition prevented focus from moving into the panel).
- Mobile has its own search field inside the drawer, since the header search icon is desktop-only.
- At 320 px the four category pills live in a horizontally scrollable row; the page itself never scrolls sideways.
- Hero image replaced with a bright landscape lehenga detail crop; the mobile scrim and copy shadow were strengthened so the text keeps contrast over the embroidery at 320–430 px.

### Pending before production

- Manual cross-browser and real-device visual QA (automated Chromium checks at 320–1440 px are complete).
- Replace all sample photography, products and prices.
- Supply the YouTube video ID if an inline embed is wanted.
- Set the production domain in `SITE_URL` and update `robots.txt`.
- Legal pages (privacy, shipping/returns, terms) and a cookie notice if analytics are added.
- Real checkout, payment and order storage only after a separate approved phase.

---

## Known limitations

1. **Demo catalogue.** All products, prices, variants and photos are samples.
2. **Session-only orders.** Refreshing, clearing cookies or changing browser loses demo orders.
3. **No payment gateway.** COD is labelled demo; no charge is possible.
4. **No admin/CMS.** Catalogue is managed in SQL.
5. **Logo resolution.** The only supplied logo is 150 × 150 px, so it is used at small sizes only.
6. **Stock.** Availability is a product-level status; no stock quantities are invented.
7. **Stock imagery.** Unsplash photographs are placeholders, not the boutique's products.
