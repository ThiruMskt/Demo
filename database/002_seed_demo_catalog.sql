-- Rathi Creation Mecheri — demo catalogue seed
-- Phase 3 · 002 · Sample categories, products, galleries and variants.
-- Every product/price/image is DEMO DATA. Replace before a live launch.
-- Safe to re-run: INSERT IGNORE with explicit primary keys.

USE `rathi_creation_demo`;
SET NAMES utf8mb4;

INSERT IGNORE INTO `categories` (`id`, `name`, `slug`, `description`, `image`, `status`, `sort_order`) VALUES
(1, 'Bridal', 'bridal', 'Crafted for once-in-a-lifetime moments — rich silks, intricate zari and heirloom-inspired silhouettes.', 'assets/images/category/bridal.jpg', 1, 1),
(2, 'Festive', 'festive', 'Celebration-ready sarees, lehengas and ensembles in colours that glow under festive lights.', 'assets/images/category/festive.jpg', 1, 2),
(3, 'Casual', 'casual', 'Easy, elegant everyday pieces that carry a touch of tradition into modern life.', 'assets/images/category/casual.jpg', 1, 3);

INSERT IGNORE INTO `products`
(`id`, `category_id`, `name`, `slug`, `description`, `price`, `sale_price`, `main_image`, `status`, `featured`, `created_at`) VALUES
(1, 1, 'Meenakshi Bridal Lehenga', 'meenakshi-bridal-lehenga',
 'A richly embroidered bridal lehenga in deep scarlet, finished with antique gold zari, sequin florals and a soft net dupatta. Styled with traditional temple jewellery. This is a sample product created for the Rathi Creation demo store.',
 24999.00, 21999.00, 'assets/images/products/p01.jpg', 1, 1, '2026-11-29 10:00:00'),
(2, 1, 'Kalyani Bridal Saree', 'kalyani-bridal-saree',
 'A classic bridal drape in rose-red with a hand-finished gold border and an ornate pallu. Shown here with traditional bridal jewellery. Sample product for demonstration only.',
 12999.00, NULL, 'assets/images/products/p02.jpg', 1, 0, '2026-11-18 10:00:00'),
(3, 1, 'Aadhira Bridal Ensemble', 'aadhira-bridal-ensemble',
 'An heirloom-inspired bridal ensemble with dense floral embroidery, a structured silhouette and a statement dupatta. Sample product for demonstration only.',
 18500.00, 16999.00, 'assets/images/products/p03.jpg', 1, 1, '2026-11-20 10:00:00'),
(4, 2, 'Kanmani Festive Saree', 'kanmani-festive-saree',
 'A lustrous purple-gold saree with a fine zari border, chosen for receptions and festive evenings. Sample product for demonstration only.',
 7499.00, NULL, 'assets/images/products/p04.jpg', 1, 1, '2026-11-28 10:00:00'),
(5, 2, 'Thenmozhi Festive Saree', 'thenmozhi-festive-saree',
 'A soft rose saree with delicate gold detailing and a contrasting pallu, made for celebration. Sample product for demonstration only.',
 6899.00, 5999.00, 'assets/images/products/p05.jpg', 1, 0, '2026-11-15 10:00:00'),
(6, 2, 'Roja Silk Saree', 'roja-silk-saree',
 'A bold black and rose silk saree with a broad woven border — an easy festive statement. Sample product for demonstration only.',
 5999.00, NULL, 'assets/images/products/p06.jpg', 1, 1, '2026-11-10 10:00:00'),
(7, 3, 'Ilaya Kurta Set', 'ilaya-kurta-set',
 'A light green anarkali-style kurta set with fine embroidery and a flowing dupatta, cut for all-day comfort. Sample product for demonstration only.',
 3499.00, NULL, 'assets/images/products/p07.jpg', 1, 1, '2026-11-27 10:00:00'),
(8, 3, 'Vaani Everyday Saree', 'vaani-everyday-saree',
 'A striped everyday saree in earthy tones, lightweight and easy to drape. Sample product for demonstration only.',
 2899.00, NULL, 'assets/images/products/p08.jpg', 1, 0, '2026-11-08 10:00:00'),
(9, 3, 'Nila Co-ord Set', 'nila-coord-set',
 'A contemporary printed co-ord set with a relaxed fit and a traditional print story. Sample product for demonstration only.',
 3999.00, 3499.00, 'assets/images/products/p09.jpg', 1, 0, '2026-11-26 10:00:00');

INSERT IGNORE INTO `product_images` (`id`, `product_id`, `image_path`, `sort_order`) VALUES
(1, 1, 'assets/images/products/p01.jpg', 0),
(2, 1, 'assets/images/products/p01-detail.jpg', 1),
(3, 1, 'assets/images/products/p01-alt.jpg', 2),
(4, 2, 'assets/images/products/p02.jpg', 0),
(5, 2, 'assets/images/products/p02-detail.jpg', 1),
(6, 2, 'assets/images/products/p02-alt.jpg', 2),
(7, 3, 'assets/images/products/p03.jpg', 0),
(8, 3, 'assets/images/products/p03-detail.jpg', 1),
(9, 3, 'assets/images/products/p03-alt.jpg', 2),
(10, 4, 'assets/images/products/p04.jpg', 0),
(11, 4, 'assets/images/products/p04-detail.jpg', 1),
(12, 4, 'assets/images/products/p04-alt.jpg', 2),
(13, 5, 'assets/images/products/p05.jpg', 0),
(14, 5, 'assets/images/products/p05-detail.jpg', 1),
(15, 5, 'assets/images/products/p05-alt.jpg', 2),
(16, 6, 'assets/images/products/p06.jpg', 0),
(17, 6, 'assets/images/products/p06-detail.jpg', 1),
(18, 6, 'assets/images/products/p06-alt.jpg', 2),
(19, 7, 'assets/images/products/p07.jpg', 0),
(20, 7, 'assets/images/products/p07-detail.jpg', 1),
(21, 7, 'assets/images/products/p07-alt.jpg', 2),
(22, 8, 'assets/images/products/p08.jpg', 0),
(23, 8, 'assets/images/products/p08-detail.jpg', 1),
(24, 8, 'assets/images/products/p08-alt.jpg', 2),
(25, 9, 'assets/images/products/p09.jpg', 0),
(26, 9, 'assets/images/products/p09-detail.jpg', 1),
(27, 9, 'assets/images/products/p09-alt.jpg', 2);

INSERT IGNORE INTO `product_variants`
(`id`, `product_id`, `variant_name`, `variant_value`, `additional_price`, `status`, `sort_order`) VALUES
(1, 1, 'Size', 'S', 0.00, 1, 1),
(2, 1, 'Size', 'M', 0.00, 1, 2),
(3, 1, 'Size', 'L', 0.00, 1, 3),
(4, 1, 'Size', 'XL', 0.00, 1, 4),
(5, 2, 'Blouse', 'Unstitched', 0.00, 1, 1),
(6, 2, 'Blouse', 'Stitched', 499.00, 1, 2),
(7, 3, 'Size', 'S', 0.00, 1, 1),
(8, 3, 'Size', 'M', 0.00, 1, 2),
(9, 3, 'Size', 'L', 0.00, 1, 3),
(10, 4, 'Blouse', 'Unstitched', 0.00, 1, 1),
(11, 4, 'Blouse', 'Stitched', 499.00, 1, 2),
(12, 5, 'Blouse', 'Unstitched', 0.00, 1, 1),
(13, 5, 'Blouse', 'Stitched', 499.00, 1, 2),
(14, 6, 'Blouse', 'Unstitched', 0.00, 1, 1),
(15, 6, 'Blouse', 'Stitched', 499.00, 1, 2),
(16, 7, 'Size', 'S', 0.00, 1, 1),
(17, 7, 'Size', 'M', 0.00, 1, 2),
(18, 7, 'Size', 'L', 0.00, 1, 3),
(19, 7, 'Size', 'XL', 0.00, 1, 4),
(20, 8, 'Blouse', 'Unstitched', 0.00, 1, 1),
(21, 8, 'Blouse', 'Stitched', 499.00, 1, 2),
(22, 9, 'Size', 'S', 0.00, 1, 1),
(23, 9, 'Size', 'M', 0.00, 1, 2),
(24, 9, 'Size', 'L', 0.00, 1, 3),
(25, 9, 'Size', 'XL', 0.00, 1, 4);
