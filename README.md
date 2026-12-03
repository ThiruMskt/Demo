# Rathi Creation Mecheri — Demo Boutique Website

A premium, responsive storefront demonstration for **Rathi Creation**, a traditional clothing
boutique in Mecheri, Tamil Nadu. Built as a **static site**: plain **HTML**, custom **CSS** and
vanilla **JavaScript** — no PHP, no database, no framework and no build step.

> **Demo notice.** Products, prices, images and orders are sample data. Checkout is simulated:
> no payment is collected, no order reaches the boutique, and no customer data is sent to or
> stored on any server. Replace the sample catalogue and integrate a real checkout only after a
> separate, approved project phase.

---

## Quick start (XAMPP on Windows)

1. Place the folder at:
   `C:\xampp\htdocs\demo\Rathi_Creation_Mecheri`
2. Start **Apache** from the XAMPP control panel. **PHP and MySQL are not required.**
3. Open <http://localhost/demo/Rathi_Creation_Mecheri/>.
4. Run a full journey: Home → Shop → Product → Add to bag → Bag → Checkout → Place demo order.

Any static web server works (Apache, Nginx, `python -m http.server`). Opening `index.html`
directly from disk also works in modern browsers, though a local server is recommended.

### Requirements

- A modern browser (Chrome, Edge, Firefox, Safari)
- A static file server — no server-side language, no database

---

## How the storefront works

| Concern | Where it lives |
|---|---|
| Page markup | Static `.html` files (one per page, one per product) |
| Design system | `assets/css/style.css` |
| Header, drawer, search dialog, gallery, reveals | `assets/js/main.js` |
| Catalogue data (9 products, 3 categories, variants, prices) | `assets/js/catalog.js` |
| Bag, filters, checkout, orders, contact | `assets/js/store.js` |
| Bag contents | `localStorage` key `rathi_cart_v1` |
| Demo orders (last 5) | `localStorage` key `rathi_orders_v1` |

Key behaviours:

- **Prices are never taken from the page.** Every line in the bag is recalculated from
  `catalog.js` on each render, so edited catalogue prices always win.
- **Shipping:** flat **₹99** below **₹2,999**; free at or above **₹2,999**.
- **Quantity:** maximum **10** per bag line.
- **Shop filtering** (`q`, `category`, `sort`) reads the query string and filters the
  server-less grid in JavaScript; filter pills and the sort form are plain links, so the URL
  stays shareable.
- **Checkout** validates name, Indian mobile, optional email, address, city, district, state,
  PIN code and delivery notes, then stores a simulated order locally and clears the bag.
- **Contact** composes a WhatsApp message and opens it — nothing is emailed or stored.

Business details (address, phone, WhatsApp, hours, social links) are rendered in the HTML;
the phone/WhatsApp numbers used by JavaScript are in `assets/js/catalog.js` under `business`.

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Editorial home page |
| `shop.html` | Catalogue with `q`, `category`, `sort` query parameters |
| `product-<slug>.html` | Product detail, variants, gallery, add to bag (9 files) |
| `cart.html` | Bag, quantity updates, shipping progress |
| `checkout.html` | Validated demo checkout |
| `order-confirmation.html?order=...` | Locally stored demo order summary |
| `about.html` | Boutique story and demo disclosure |
| `contact.html` | Address, map, hours, socials, WhatsApp enquiry |
| `sitemap.xml`, `robots.txt` | Crawl rules |
| `.htaccess` | Directory listing off, security headers, compression, caching |

---

## Project structure

```
Rathi_Creation_Mecheri/
├── index.html, shop.html, cart.html, checkout.html,
│   order-confirmation.html, about.html, contact.html
├── product-*.html            one static page per demo product (9)
├── assets/
│   ├── css/style.css
│   ├── js/main.js            header, drawer, search, gallery, reveals
│   ├── js/catalog.js         catalogue data (generated from the demo seed)
│   ├── js/store.js           bag, filters, checkout, orders, contact
│   └── images/               brand, category, editorial, products, gallery, seo
├── database/                 original demo schema + seed (reference only — not used at runtime)
├── sitemap.xml, robots.txt, .htaccess
├── logo.jpg                  original supplied logo (untouched)
├── README.md
├── PROJECT_AUDIT.md
├── DESIGN_REFERENCE.md
├── DESIGN_SYSTEM.md
├── DATABASE_CHANGES.md
└── DEVELOPMENT_PROGRESS.md
```

---

## Features

### Storefront
- Maroon, antique-gold and ivory design system with Playfair Display + Inter.
- Editorial hero, category tiles, bridal feature, new arrivals, festive/everyday edits,
  story section, gallery, YouTube channel promo, map and contact CTA.
- Responsive from 320 px up; mobile drawer with its own search field, desktop search dialog,
  sticky header and WhatsApp button.
- Product cards swap to a detail crop on hover; reduced-motion preferences respected.
- Search, category filter and sorting over the full catalogue.
- Product galleries, variant selection with live price preview and quantity stepper.

### Bag and checkout
- Bag persists across pages and browser restarts; stale or unknown lines are dropped and
  prices are recalculated from the catalogue.
- Shipping threshold and free-shipping progress.
- Accessible error summary with inline messages and `aria-invalid` states.
- Demo order stored locally (last 5), with print support and explicit demo warnings.
- Unknown or expired order numbers show a clear "not found" state.

### Technical
- No server-side code: nothing is executed, stored or logged by the site.
- All internal links are relative, so the folder can be moved or hosted anywhere.
- SEO metadata, Open Graph/Twitter cards, `ClothingStore` JSON-LD, XML sitemap.
- Security headers, compression and caching via `.htaccess`.
- Header/drawer/search/dialog behaviour degrades to working links and forms.

---

## Demo limitations

- **Sample catalogue:** 9 products across Bridal, Festive and Casual. Prices, descriptions and
  variants are illustrative, not a live price list.
- **Stock photography:** licensed Unsplash images are placeholders. See
  `assets/images/CREDITS.md`. Replace with real boutique photography before launch.
- **Local-only orders:** demo orders live in this browser's `localStorage`; clearing site data
  or opening another browser loses them. No record exists anywhere else.
- **No payment gateway, no real COD**, no order fulfilment, no admin/CMS.
- **Logo:** the supplied original is 150 × 150 px, so it is displayed only at small sizes.
- **Site URL:** Open Graph images, JSON-LD, `sitemap.xml` and `robots.txt` currently point at
  the local demo URL (`http://localhost/demo/Rathi_Creation_Mecheri`). Update them together
  when a production domain exists.

---

## Security and privacy notes

- The site stores bag contents and demo orders **only in the browser**. Nothing is transmitted.
- The contact form never posts anywhere; it opens WhatsApp with the composed message.
- `.htaccess` disables directory listing and denies direct serving of `.sql`/`.md` files.
- No analytics, no cookies, no tracking scripts.
- If a live order flow is ever added, it must include a privacy policy, data-retention rules,
  server-side revalidation and payment-provider compliance.

---

## Testing performed

See `DEVELOPMENT_PROGRESS.md` for the full checklist. Highlights from the automated browser
run (Chrome via the DevTools protocol, 75 checks):

- Home, shop, product, bag, checkout, confirmation, about and contact all load with **zero
  JavaScript errors**.
- Search, category filter, sorting and the pill UI verified against expected counts.
- Full journey: variant + quantity → bag → checkout validation → demo order → confirmation →
  bag cleared.
- Empty submit produces 7 accessible field errors with `aria-invalid` states.
- Unknown order number shows the missing-order state; removing a bag line empties the bag.
- No horizontal overflow at 320 / 390 / 1440 px on every page.
- Mobile drawer opens, traps focus and closes on Escape.

---

## Before a production launch

1. Replace demo products, prices, variants and descriptions in `assets/js/catalog.js` (and the
   matching product pages) with approved catalogue data.
2. Replace stock imagery with the boutique's own photography; update credits.
3. Update the site URL in `sitemap.xml`, `robots.txt`, the JSON-LD block and the `og:url` /
   `og:image` tags of each page.
4. Add privacy, shipping/returns and terms pages.
5. Decide on a real order system (a server or a hosted commerce platform), then add payment,
   notifications and operational processes as a separate approved phase.
6. Re-run accessibility, cross-browser and real-device QA.
