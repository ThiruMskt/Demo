# PROJECT AUDIT — Rathi Creation Mecheri

**Audit date:** 30 November 2026
**Scope:** Customer-facing demo boutique website (home → product → cart → demo COD checkout → confirmation)

> **Update (1 December 2026).** The build was subsequently converted from PHP/MySQL to static
> HTML + JavaScript at the client's request. Sections below describing PHP application code and
> a MySQL catalogue describe the original build; the current site has neither. See
> `DEVELOPMENT_PROGRESS.md` → *Static conversion*.

---

## 1. Existing Workspace

The project folder contained exactly one file before this build:

| Path | Type | Details |
|---|---|---|
| `logo.jpg` | Image | 150 × 150 px, 6.96 KB, JPEG. Original Rathi Creation emblem: dark maroon field with antique-gold ornamental motif. |

There was **no existing**:

- PHP application code
- database connection or schema
- CSS / JavaScript
- routing or `.htaccess`
- product, category, order, or customer data
- admin/CMS code
- build tooling or framework

## 2. Environment Audit (read-only checks)

| Item | Finding |
|---|---|
| Web server | XAMPP Apache 2.4 — running |
| PHP | XAMPP PHP 8.0.30 (CLI verified) |
| PHP extensions | `pdo_mysql`, `mysqli`, `mbstring`, `gd`, `fileinfo`, `openssl` available |
| MySQL | XAMPP MySQL service — running |
| Existing databases | Several unrelated local databases; **no Rathi Creation database existed** |
| Node / React / Laravel | Not used. Project is plain PHP, as required. |

## 3. Reusable Assets

1. **`logo.jpg` — official brand logo.** Preserved in place, copied byte-for-byte to `assets/images/brand/rathi-creation-logo.jpg`. It will be displayed at 44–56 px and used for favicons. No redraw, recolour, crop, or stretch.
2. **XAMPP runtime** — can serve the site at `http://localhost/demo/Rathi_Creation_Mecheri/`.
3. Empty project structure — no risk of overwriting client work.

## 4. What Will Be Created

- PHP multi-page storefront with reusable includes.
- MySQL demo catalogue (categories, products, images, variants) using prepared statements.
- Session cart, server-side price recalculation and validation.
- CSRF-protected cart and checkout actions.
- Demo-only COD checkout; order simulated in the session, never persisted as a real order.
- Premium responsive front end: maroon/gold/ivory design system, editorial homepage, shop, product, cart, checkout, confirmation, about, contact.
- SEO metadata, LocalBusiness structured data, sitemap, robots.txt.
- Project documentation.

## 5. Blockers, Constraints and Decisions

| Item | Status | Resolution |
|---|---|---|
| Real boutique photography | **Blocked / unavailable** | Clearly credited Unsplash stock photos are used as temporary demo imagery. They are local copies and easy to replace. Real photos should replace `assets/images/products/*` and `assets/images/editorial/*` before launch. |
| Logo resolution | Limitation | Original is 150 × 150 px. It is displayed at its native small size only (header/footer/favicon); it is not upscaled or altered. A vector/high-resolution original is needed for print/large-format use. |
| YouTube content | Limitation | The channel URL is supplied, but no individual video ID is available. A channel promo section links to the channel; no fake video embed is created. |
| Domain name | Unknown | SEO URLs use the configurable `SITE_URL`. Local default: `http://localhost/demo/Rathi_Creation_Mecheri`. Set the real domain in `includes/config.php` at launch. |
| Real product data | **Blocked / not supplied** | Nine clearly marked sample products, sample prices and demo images are seeded. No claim is made that these are real catalogue items. |
| Payment gateway | Out of scope | COD is shown as a **demo** payment method. No gateway, no payment processing, no card fields. |
| Customer/order storage | Out of scope by demo brief | Checkout validates data but stores the simulated order **only in the PHP session**. No customer data is written to a database. Database schema is prepared for a future live build. |
| Admin dashboard | Not in scope | Not built. Catalogue tables are structured so an admin can be added later. |

## 6. Security Baseline for This Build

- PDO prepared statements for every query.
- All output escaped with `htmlspecialchars`.
- CSRF token on all state-changing forms.
- POST-only cart mutations; method checks.
- Server-side price, variant and quantity validation.
- Session cookie flags: `HttpOnly`, `SameSite=Lax`, `Secure` when HTTPS.
- Generic customer-facing error messages; database errors logged only.
- No credentials in JavaScript.

## 7. Folder Structure Planned

```
Rathi_Creation_Mecheri/
├── index.php, shop.php, product.php, cart.php, checkout.php,
│   order-confirmation.php, about.php, contact.php, cart-action.php
├── includes/  (config, db, functions, seo, header, footer, product card)
├── assets/    (css, js, images, logo copies, favicons)
├── database/  (phase-named SQL migrations + demo seed)
├── docs/      (audit, design, database notes)
├── PROJECT_AUDIT.md, DESIGN_REFERENCE.md, DESIGN_SYSTEM.md,
│   DEVELOPMENT_PROGRESS.md, DATABASE_CHANGES.md, README.md
├── sitemap.php, robots.txt, .htaccess
└── logo.jpg   (original, preserved)
```

## 8. Conclusion

The workspace is effectively a greenfield build with one essential brand asset. There are no technical blockers to implementation. Content blockers (real photography, real products, YouTube video selection, production domain) are documented and handled with clearly labelled demo substitutes rather than invented business facts.
