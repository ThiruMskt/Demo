# DATABASE CHANGES — Rathi Creation Mecheri

> **Superseded (1 December 2026).** The site was converted to static HTML and no longer uses a
> database. The catalogue now lives in `assets/js/catalog.js`; the SQL files below are kept
> only as a reference for a possible future server-side build and are not executed anywhere.

**Database:** `rathi_creation_demo`
**Engine / charset:** InnoDB · `utf8mb4` / `utf8mb4_unicode_ci`
**Applied:** 30 November 2026
**Status:** Demo catalogue only. No customer, order or payment data is written to MySQL.

---

## 1. Migration files

| File | Purpose | Applied? |
|---|---|---|
| `database/001_create_catalog.sql` | Creates the database and four catalogue tables | **Yes** |
| `database/002_seed_demo_catalog.sql` | Seeds 3 categories, 9 products, 27 images, 25 variants | **Yes** |
| `database/003_future_orders_schema.sql` | Reference schema for a future live order system | **No — intentionally not applied** |

Both applied files are idempotent:

- `001` uses `CREATE DATABASE IF NOT EXISTS` and `CREATE TABLE IF NOT EXISTS`.
- `002` uses `INSERT IGNORE` with explicit primary keys.

Re-running them does not duplicate rows. They never drop or truncate existing data.

### Re-apply from the command line

```bat
C:\xampp\mysql\bin\mysql.exe -u root rathi_creation_demo < database\001_create_catalog.sql
C:\xampp\mysql\bin\mysql.exe -u root rathi_creation_demo < database\002_seed_demo_catalog.sql
```

Or import both files through phpMyAdmin.

---

## 2. Schema

### `categories`

| Column | Type | Notes |
|---|---|---|
| `id` | INT UNSIGNED, PK, AI | |
| `name` | VARCHAR(100) | Bridal / Festive / Casual |
| `slug` | VARCHAR(120), UNIQUE | `bridal`, `festive`, `casual` |
| `description` | TEXT NULL | Used in shop hero and meta description |
| `image` | VARCHAR(255) NULL | Relative path under `assets/` |
| `status` | TINYINT(1), default 1 | 1 = visible |
| `sort_order` | INT, default 0 | Ascending display order |
| `created_at`, `updated_at` | TIMESTAMP | Auto-maintained |

### `products`

| Column | Type | Notes |
|---|---|---|
| `id` | INT UNSIGNED, PK, AI | |
| `category_id` | INT UNSIGNED, FK → `categories.id` | `ON UPDATE CASCADE`, `ON DELETE RESTRICT` |
| `name` | VARCHAR(160) | Demo product name |
| `slug` | VARCHAR(180), UNIQUE | Used by `product.php?slug=…` |
| `description` | TEXT NULL | Demo copy; marked as sample data |
| `price` | DECIMAL(10,2) | Regular sample price |
| `sale_price` | DECIMAL(10,2) NULL | Used only when > 0 and below `price` |
| `main_image` | VARCHAR(255) | Relative path |
| `status` | TINYINT(1), default 1 | 1 = visible |
| `featured` | TINYINT(1), default 0 | Sort hint |
| `created_at`, `updated_at` | TIMESTAMP | Also used for “newest” sort |

Indexes: `(category_id, status)`, `(featured, status)`, `(created_at)`.

### `product_images`

| Column | Type | Notes |
|---|---|---|
| `id` | INT UNSIGNED, PK, AI | |
| `product_id` | INT UNSIGNED, FK → `products.id` | `ON DELETE CASCADE` |
| `image_path` | VARCHAR(255) | Relative path |
| `sort_order` | INT, default 0 | Unique per product (`product_id`, `sort_order`) |
| `created_at` | TIMESTAMP | |

### `product_variants`

| Column | Type | Notes |
|---|---|---|
| `id` | INT UNSIGNED, PK, AI | |
| `product_id` | INT UNSIGNED, FK → `products.id` | `ON DELETE CASCADE` |
| `variant_name` | VARCHAR(50) | e.g. `Size`, `Blouse` |
| `variant_value` | VARCHAR(80) | e.g. `M`, `Stitched` |
| `additional_price` | DECIMAL(10,2), default 0 | Added to the effective product price |
| `status` | TINYINT(1), default 1 | 1 = selectable |
| `sort_order` | INT, default 0 | |
| `created_at` | TIMESTAMP | |

Unique key: `(product_id, variant_name, variant_value)`.

> The storefront cart supports **one selected variant per product**. The current seed has one
> variant group per product, which matches that design.

---

## 3. Seed contents

| Table | Rows |
|---|---|
| `categories` | 3 |
| `products` | 9 |
| `product_images` | 27 (3 per product) |
| `product_variants` | 25 |

Product slugs:

`meenakshi-bridal-lehenga`, `kalyani-bridal-saree`, `aadhira-bridal-ensemble`,
`kanmani-festive-saree`, `thenmozhi-festive-saree`, `roja-silk-saree`,
`ilaya-kurta-set`, `vaani-everyday-saree`, `nila-coord-set`.

Demo prices (₹): 24,999 → 21,999 · 12,999 · 18,500 → 16,999 · 7,499 · 6,899 → 5,999 ·
5,999 · 3,499 · 2,899 · 3,999 → 3,499.

All seed rows are sample data. They must be replaced with the boutique's real catalogue
before launch.

---

## 4. Not applied: future orders schema

`database/003_future_orders_schema.sql` sketches `orders` and `order_items` tables for a
future live build. It is deliberately **not applied** and **not used** by any page, because
the demo brief excludes real order storage and payment processing.

Do not apply it until a real checkout, payment method, privacy policy and data-retention
process are approved.

---

## 5. Runtime data location

| Data | Stored where | Lifetime |
|---|---|---|
| Cart | `$_SESSION['cart']` | Browser session |
| Demo orders | `$_SESSION['demo_orders']` (last 5) | Browser session |
| Checkout token | `$_SESSION['checkout_token']` | One successful submission |
| CSRF token | `$_SESSION['csrf_token']` | Session |

No names, phone numbers or addresses are written to MySQL, log files or email by this demo.

---

## 6. Change log

| Date | Change |
|---|---|
| 30 Nov 2026 | Created `rathi_creation_demo` and catalogue tables (`001`). |
| 30 Nov 2026 | Seeded demo categories, products, images and variants (`002`). |
| 30 Nov 2026 | Verified row counts: 3 / 9 / 27 / 25. |
| 30 Nov 2026 | No schema changes were required during storefront integration. |
