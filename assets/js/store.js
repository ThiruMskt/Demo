/* ==========================================================================
   Rathi Creation Mecheri — static storefront logic
   No PHP, no server. The bag lives in localStorage and prices are always
   recalculated from the catalogue in catalog.js.
   ========================================================================== */
(function () {
    'use strict';

    var CAT = window.RATHI_CATALOG || { categories: [], products: [], business: {} };
    var SHIPPING_FLAT = typeof CAT.shippingFlat === 'number' ? CAT.shippingFlat : 99;
    var FREE_SHIPPING = typeof CAT.freeShippingThreshold === 'number' ? CAT.freeShippingThreshold : 2999;
    var MAX_QTY = typeof CAT.maxQty === 'number' ? CAT.maxQty : 10;
    var WHATSAPP = (CAT.business && CAT.business.whatsapp) || '916384114455';

    var CART_KEY = 'rathi_cart_v1';
    var ORDERS_KEY = 'rathi_orders_v1';

    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function money(amount) {
        return '₹' + Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 0 });
    }

    /* ---------------------------------------------------------------------
       Inline icon set (mirrors the PHP icon() helper)
       ------------------------------------------------------------------ */
    var ICONS = {
        'minus': '<path d="M5 12h14"/>',
        'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
        'trash': '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
        'alert': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
        'check': '<path d="M20 6 9 17l-5-5"/>',
        'close': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'sparkle': '<path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z"/>'
    };

    function icon(name, size) {
        var body = ICONS[name] || ICONS.sparkle;
        size = size || 16;
        return '<svg class="icon" width="' + size + '" height="' + size +
            '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"' +
            ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
            body + '</svg>';
    }

    /* ---------------------------------------------------------------------
       Catalogue helpers
       ------------------------------------------------------------------ */
    var productsById = {};
    (CAT.products || []).forEach(function (product) {
        productsById[product.id] = product;
    });

    function effectivePrice(product) {
        var sale = product.salePrice;
        if (sale != null && sale > 0 && sale < product.price) return sale;
        return product.price;
    }

    /* ---------------------------------------------------------------------
       Bag storage
       ------------------------------------------------------------------ */
    function readRaw() {
        try {
            var raw = window.localStorage.getItem(CART_KEY);
            var parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    }

    function writeRaw(rows) {
        try {
            window.localStorage.setItem(CART_KEY, JSON.stringify(rows));
        } catch (err) { /* private mode: bag simply will not persist */ }
    }

    function cartItems() {
        var raw = readRaw();
        var items = [];
        var dirty = false;

        raw.forEach(function (row) {
            var productId = Number(row && row.productId) || 0;
            var variantId = Number(row && row.variantId) || 0;
            var qty = Number(row && row.qty) || 1;
            qty = Math.max(1, Math.min(MAX_QTY, qty));

            var product = productsById[productId];
            if (!product) { dirty = true; return; }

            var variant = null;
            if (product.variants && product.variants.length) {
                product.variants.some(function (candidate) {
                    if (candidate.id === variantId) { variant = candidate; return true; }
                    return false;
                });
                if (!variant) { dirty = true; return; }
            } else {
                variantId = 0;
            }

            var unitPrice = effectivePrice(product) + (variant ? variant.additional : 0);
            items.push({
                productId: productId,
                variantId: variantId,
                qty: qty,
                key: productId + ':' + variantId,
                product: product,
                variant: variant,
                variantLabel: variant ? variant.name + ': ' + variant.value : '',
                unitPrice: unitPrice,
                lineTotal: unitPrice * qty
            });
        });

        if (dirty) {
            writeRaw(items.map(function (item) {
                return { productId: item.productId, variantId: item.variantId, qty: item.qty };
            }));
        }

        return items;
    }

    function cartTotals() {
        var items = cartItems();
        var subtotal = items.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
        var count = items.reduce(function (sum, item) { return sum + item.qty; }, 0);
        var shipping = items.length ? (subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FLAT) : 0;

        return {
            items: items,
            count: count,
            subtotal: subtotal,
            shipping: shipping,
            total: subtotal + shipping,
            empty: items.length === 0,
            remaining: Math.max(0, FREE_SHIPPING - subtotal),
            progress: items.length ? Math.min(100, (subtotal / FREE_SHIPPING) * 100) : 0
        };
    }

    function saveItems(items) {
        writeRaw(items.map(function (item) {
            return { productId: item.productId, variantId: item.variantId, qty: item.qty };
        }));
    }

    function addToCart(productId, variantId, qty) {
        var product = productsById[productId];
        if (!product) return { ok: false, message: 'That piece is no longer available.' };

        var selectedVariant = null;
        if (product.variants && product.variants.length) {
            if (!variantId) {
                var label = (product.variants[0] && product.variants[0].name) || 'option';
                return { ok: false, message: 'Please choose a ' + label.toLowerCase() + ' first.' };
            }
            product.variants.some(function (candidate) {
                if (candidate.id === variantId) { selectedVariant = candidate; return true; }
                return false;
            });
            if (!selectedVariant) return { ok: false, message: 'The selected option is unavailable.' };
        } else {
            variantId = 0;
        }

        var rows = readRaw();
        var key = productId + ':' + variantId;
        var existing = null;
        rows.forEach(function (row) {
            if (Number(row.productId) === productId && Number(row.variantId || 0) === variantId) existing = row;
        });

        if (existing) {
            var current = Number(existing.qty) || 1;
            var next = Math.min(MAX_QTY, current + qty);
            existing.qty = next;
            writeRaw(rows);
            return {
                ok: true,
                message: next === current
                    ? 'You already have the maximum quantity in your bag.'
                    : 'Added to your bag.'
            };
        }

        rows.push({ productId: productId, variantId: variantId, qty: qty });
        writeRaw(rows);
        return { ok: true, message: 'Added to your bag.' };
    }

    function updateBagBadges() {
        var total = cartTotals();
        $$('[data-cart-count]').forEach(function (el) {
            el.textContent = String(total.count);
        });
        var bagLink = $('.bag-link');
        if (bagLink) {
            bagLink.setAttribute('aria-label', 'Shopping bag, ' + total.count + ' item' + (total.count === 1 ? '' : 's'));
        }
    }

    /* ---------------------------------------------------------------------
       Shared summary rendering (cart + checkout)
       ------------------------------------------------------------------ */
    function renderSummary(root, totals) {
        if (!root) return;

        var itemsWrap = $('[data-summary-items]', root);
        if (itemsWrap) {
            itemsWrap.innerHTML = totals.items.map(function (item) {
                return '<div class="summary-item">' +
                    '<img src="' + esc(item.product.mainImage) + '" alt="" width="44" height="58" loading="lazy" decoding="async">' +
                    '<div class="summary-item-info">' +
                    '<strong>' + esc(item.product.name) + '</strong>' +
                    '<span>' + esc(item.variantLabel || item.product.category) + ' · Qty ' + item.qty + '</span>' +
                    '</div>' +
                    '<span class="summary-item-price">' + money(item.lineTotal) + '</span>' +
                    '</div>';
            }).join('');
        }

        var count = $('[data-summary-count]', root);
        if (count) {
            count.textContent = totals.count + ' ' + (totals.count === 1 ? 'piece' : 'pieces') + ' · Demo order';
        }

        var rows = $$('.summary-row', root);
        if (rows[0]) rows[0].lastElementChild.textContent = money(totals.subtotal);
        if (rows[1]) rows[1].lastElementChild.textContent = totals.shipping > 0 ? money(totals.shipping) : 'Free';
        if (rows[2]) rows[2].lastElementChild.textContent = money(totals.total);

        var note = $('[data-summary-note]', root);
        if (note) {
            note.textContent = totals.remaining > 0
                ? 'Add ' + money(totals.remaining) + ' more for free shipping.'
                : 'Free shipping applied to this demo order.';
        }

        var meter = $('[data-summary-meter]', root);
        if (meter) meter.style.width = Math.round(totals.progress * 10) / 10 + '%';

        var mobileTotal = $('[data-mobile-total]', root);
        if (mobileTotal) mobileTotal.textContent = money(totals.total);
    }

    /* ---------------------------------------------------------------------
       Product page — add to bag
       ------------------------------------------------------------------ */
    function initAddToBag() {
        $$('form[data-add-form]').forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();

                var productInput = form.querySelector('[name="product_id"]');
                var qtyInput = form.querySelector('[name="qty"]');
                var selected = form.querySelector('input[name="variant_id"]:checked');

                var productId = Number(productInput && productInput.value) || 0;
                var qty = Math.max(1, Math.min(MAX_QTY, Number(qtyInput && qtyInput.value) || 1));
                var variantId = selected ? Number(selected.value) : 0;

                var result = addToCart(productId, variantId, qty);
                updateBagBadges();

                if (!result.ok) {
                    var status = $('[data-add-status]', form.parentNode) || $('[data-add-status]');
                    if (status) {
                        status.hidden = false;
                        status.className = 'error-summary';
                        status.innerHTML = '<strong>' + icon('alert', 16) + ' ' + esc(result.message) + '</strong>';
                    }
                    return;
                }

                var button = form.querySelector('button[type="submit"]');
                if (button) {
                    button.disabled = true;
                    button.textContent = 'Added to bag';
                }
                window.setTimeout(function () {
                    window.location.href = 'cart.html?added=1';
                }, 450);
            });
        });
    }

    /* ---------------------------------------------------------------------
       Shop page — search, category filter and sort
       ------------------------------------------------------------------ */
    function initShop() {
        var grid = $('[data-shop-grid]');
        if (!grid) return;

        var params = new URLSearchParams(window.location.search);
        var query = (params.get('q') || '').trim().toLowerCase();
        var category = params.get('category') || '';
        var sort = params.get('sort') || 'newest';

        var cards = $$('.product-card', grid);

        cards.forEach(function (card, index) {
            var link = card.querySelector('.product-name a');
            var href = link ? (link.getAttribute('href') || '') : '';
            var slug = href.replace(/^product-/, '').replace(/\.html$/, '');
            var product = null;
            (CAT.products || []).some(function (candidate) {
                if (candidate.slug === slug) { product = candidate; return true; }
                return false;
            });
            card._product = product;
            card._index = index;
            card.dataset.category = product ? product.categorySlug : '';
            card.dataset.price = product ? effectivePrice(product) : 0;
            card.dataset.featured = product && product.featured ? '1' : '0';
            card.dataset.search = product
                ? (product.name + ' ' + product.category + ' ' + product.description).toLowerCase()
                : '';
        });

        function matches(card) {
            if (category && card.dataset.category !== category) return false;
            if (query && card.dataset.search.indexOf(query) === -1) return false;
            return true;
        }

        function sortCards(list) {
            var sorted = list.slice();
            if (sort === 'price-asc') {
                sorted.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
            } else if (sort === 'price-desc') {
                sorted.sort(function (a, b) { return b.dataset.price - a.dataset.price; });
            } else if (sort === 'name') {
                sorted.sort(function (a, b) {
                    var an = a._product ? a._product.name : '';
                    var bn = b._product ? b._product.name : '';
                    return an.localeCompare(bn);
                });
            } else if (sort === 'featured') {
                sorted.sort(function (a, b) {
                    var diff = Number(b.dataset.featured) - Number(a.dataset.featured);
                    return diff !== 0 ? diff : a._index - b._index;
                });
            } else {
                sorted.sort(function (a, b) { return a._index - b._index; });
            }
            return sorted;
        }

        var shown = [];
        cards.forEach(function (card) { card.hidden = !matches(card); if (!card.hidden) shown.push(card); });

        sortCards(cards).forEach(function (card) { grid.appendChild(card); });

        var countEl = $('[data-shop-count]');
        if (countEl) {
            var total = shown.length;
            var catName = '';
            if (category) {
                (CAT.categories || []).some(function (candidate) {
                    if (candidate.slug === category) { catName = candidate.name; return true; }
                    return false;
                });
            }
            countEl.innerHTML = 'Showing <strong>' + total + '</strong> of <strong>' + cards.length +
                '</strong> sample ' + (cards.length === 1 ? 'piece' : 'pieces') +
                (catName ? ' in ' + esc(catName) : '');
        }

        var empty = $('[data-shop-empty]');
        if (empty) empty.hidden = shown.length > 0;

        var searchRow = $('[data-shop-search]');
        if (searchRow) {
            if (query) {
                searchRow.hidden = false;
                searchRow.innerHTML = 'Search: “' + esc(params.get('q') || '') + '” ' +
                    '<a href="shop.html' + (category ? '?category=' + encodeURIComponent(category) : '') + '">Clear</a>';
            } else {
                searchRow.hidden = true;
            }
        }

        var searchInput = $('#shop-search');
        if (searchInput && params.get('q')) searchInput.value = params.get('q');

        $$('.pill').forEach(function (pill) {
            var pillCategory = pill.dataset.category || '';
            pill.classList.toggle('is-active', pillCategory === category);
        });

        var sortSelect = $('#sort');
        if (sortSelect) sortSelect.value = sort;

        if (category || query) {
            var hero = $('.page-hero');
            if (hero) {
                var eyebrow = $('[data-shop-eyebrow]', hero);
                var title = $('[data-shop-title]', hero);
                var desc = $('[data-shop-desc]', hero);
                var cat = null;
                (CAT.categories || []).some(function (candidate) {
                    if (candidate.slug === category) { cat = candidate; return true; }
                    return false;
                });

                if (cat) {
                    if (eyebrow) eyebrow.textContent = 'The ' + cat.name + ' edit';
                    if (title) title.innerHTML = esc(cat.name);
                    if (desc) desc.textContent = cat.description;
                    document.title = cat.name + ' Collection | Rathi Creation Mecheri';

                    var crumb = $('[data-shop-breadcrumb]', hero);
                    if (crumb && !crumb.querySelector('[data-shop-crumb]')) {
                        var sep = document.createElement('span');
                        sep.className = 'sep';
                        sep.textContent = '/';
                        var label = document.createElement('span');
                        label.setAttribute('data-shop-crumb', '');
                        label.setAttribute('aria-current', 'page');
                        label.textContent = cat.name;
                        crumb.appendChild(sep);
                        crumb.appendChild(label);
                    }
                } else if (query) {
                    if (eyebrow) eyebrow.textContent = 'Search results';
                    if (title) title.innerHTML = 'Search: <em>' + esc(params.get('q') || '') + '</em>';
                    if (desc) desc.textContent = 'Showing sample pieces that match your search in the demo collection.';
                    document.title = 'Search: ' + (params.get('q') || '') + ' | Rathi Creation Mecheri';
                }
            }
        }
    }

    /* ---------------------------------------------------------------------
       Bag page
       ------------------------------------------------------------------ */
    function cartItemMarkup(item) {
        var id = 'qty-' + item.key.replace(':', '-');
        return '<article class="cart-item">' +
            '<a class="cart-item-media" href="product-' + esc(item.product.slug) + '.html" aria-label="View ' + esc(item.product.name) + '">' +
            '<img src="' + esc(item.product.mainImage) + '" alt="' + esc(item.product.name) + ' — sample piece" width="180" height="240" loading="lazy" decoding="async">' +
            '</a>' +
            '<div class="cart-item-body">' +
            '<p class="cart-item-kicker">' + esc(item.product.category) + ' · Sample piece</p>' +
            '<h2 class="cart-item-name"><a href="product-' + esc(item.product.slug) + '.html">' + esc(item.product.name) + '</a></h2>' +
            (item.variantLabel ? '<p class="cart-item-variant">' + esc(item.variantLabel) + '</p>' : '') +
            '<p class="cart-item-unit">' + money(item.unitPrice) + ' · Demo price</p>' +
            '<div class="cart-item-controls">' +
            '<div class="cart-qty-form">' +
            '<div class="qty-control">' +
            '<button class="qty-btn" type="button" data-qty-step="-1" aria-label="Decrease quantity of ' + esc(item.product.name) + '">' + icon('minus', 14) + '</button>' +
            '<label class="sr-only" for="' + id + '">Quantity for ' + esc(item.product.name) + '</label>' +
            '<input class="qty-input" id="' + id + '" type="number" value="' + item.qty + '" min="1" max="' + MAX_QTY + '" inputmode="numeric">' +
            '<button class="qty-btn" type="button" data-qty-step="1" aria-label="Increase quantity of ' + esc(item.product.name) + '">' + icon('plus', 14) + '</button>' +
            '</div>' +
            '<button class="cart-update-link" type="button" data-cart-update>Update</button>' +
            '</div>' +
            '<button class="cart-remove" type="button" data-cart-remove="' + esc(item.key) + '">' + icon('trash', 13) + ' Remove</button>' +
            '</div>' +
            '</div>' +
            '<div class="cart-item-total"><span class="sr-only">Line total</span>' + money(item.lineTotal) + '</div>' +
            '</article>';
    }

    function showFlash(message, linkHref, linkLabel) {
        var stack = $('[data-flash-stack]');
        if (!stack) return;
        stack.hidden = false;
        stack.innerHTML = '<div class="flash flash--success" role="status" data-flash>' +
            '<span class="flash-icon">' + icon('check', 18) + '</span>' +
            '<p>' + esc(message) +
            (linkHref ? ' <a href="' + esc(linkHref) + '">' + esc(linkLabel || 'View') + '</a>' : '') +
            '</p>' +
            '<button type="button" class="flash-close" data-flash-close aria-label="Dismiss message">' + icon('close', 16) + '</button>' +
            '</div>';
        var close = $('[data-flash-close]', stack);
        if (close) {
            close.addEventListener('click', function () {
                var flash = close.closest('[data-flash]');
                if (flash) flash.remove();
                stack.hidden = true;
            });
        }
    }

    function initCart() {
        var layout = $('[data-cart-layout]');
        var itemsWrap = $('[data-cart-items]');
        if (!layout || !itemsWrap) return;

        var emptyBlock = $('[data-cart-empty]');

        function render() {
            var totals = cartTotals();

            if (totals.empty) {
                itemsWrap.innerHTML = '';
                layout.hidden = true;
                if (emptyBlock) emptyBlock.hidden = false;
                return;
            }

            if (emptyBlock) emptyBlock.hidden = true;
            layout.hidden = false;
            itemsWrap.innerHTML = totals.items.map(cartItemMarkup).join('');
            renderSummary(layout, totals);
        }

        itemsWrap.addEventListener('click', function (event) {
            var stepBtn = event.target.closest('[data-qty-step]');
            if (stepBtn) {
                var control = stepBtn.closest('.qty-control');
                var input = control ? control.querySelector('.qty-input') : null;
                if (input) {
                    var step = Number(stepBtn.getAttribute('data-qty-step')) || 1;
                    var current = Number(input.value) || 1;
                    var next = Math.max(1, Math.min(MAX_QTY, current + step));
                    input.value = String(next);
                    var row = stepBtn.closest('.cart-item');
                    var keyBtn = row ? row.querySelector('[data-cart-remove]') : null;
                    var key = keyBtn ? keyBtn.getAttribute('data-cart-remove') : null;
                    if (key) setQty(key, next);
                }
                return;
            }

            var removeBtn = event.target.closest('[data-cart-remove]');
            if (removeBtn) {
                if (!window.confirm('Remove this piece from your bag?')) return;
                removeItem(removeBtn.getAttribute('data-cart-remove'));
                return;
            }

            var updateBtn = event.target.closest('[data-cart-update]');
            if (updateBtn) {
                var itemRow = updateBtn.closest('.cart-item');
                var qtyInput = itemRow ? itemRow.querySelector('.qty-input') : null;
                var keyInput = itemRow ? itemRow.querySelector('[data-cart-remove]') : null;
                if (qtyInput && keyInput) setQty(keyInput.getAttribute('data-cart-remove'), Number(qtyInput.value) || 1);
            }
        });

        itemsWrap.addEventListener('change', function (event) {
            if (!event.target.classList.contains('qty-input')) return;
            var row = event.target.closest('.cart-item');
            var keyBtn = row ? row.querySelector('[data-cart-remove]') : null;
            if (keyBtn) setQty(keyBtn.getAttribute('data-cart-remove'), Number(event.target.value) || 1);
        });

        var clearForm = $('[data-clear-bag]');
        if (clearForm) {
            clearForm.addEventListener('submit', function (event) {
                event.preventDefault();
                if (!window.confirm('Clear every item from your bag?')) return;
                saveItems([]);
                updateBagBadges();
                render();
            });
        }

        function setQty(key, qty) {
            var rows = readRaw();
            var found = false;
            rows.forEach(function (row) {
                if (Number(row.productId) + ':' + Number(row.variantId || 0) === key) {
                    row.qty = Math.max(1, Math.min(MAX_QTY, qty));
                    found = true;
                }
            });
            if (found) writeRaw(rows);
            updateBagBadges();
            render();
        }

        function removeItem(key) {
            var rows = readRaw().filter(function (row) {
                return Number(row.productId) + ':' + Number(row.variantId || 0) !== key;
            });
            writeRaw(rows);
            updateBagBadges();
            render();
        }

        render();

        if (new URLSearchParams(window.location.search).get('added') === '1') {
            showFlash('Added to your bag.', 'shop.html', 'Continue shopping');
        }
    }

    /* ---------------------------------------------------------------------
       Checkout
       ------------------------------------------------------------------ */
    var STATE_NAMES = [
        'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
        'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
        'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
        'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
        'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
        'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh',
        'Lakshadweep', 'Puducherry'
    ];

    function normaliseMobile(raw) {
        var digits = String(raw || '').replace(/\D+/g, '');
        if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
        else if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
        return digits;
    }

    function fieldOf(form, name) {
        var input = form.querySelector('[name="' + name + '"]');
        return input ? input.closest('.field') : null;
    }

    function clearFieldError(form, name) {
        var field = fieldOf(form, name);
        if (!field) {
            if (name === 'agree_demo') {
                var alt = $('[data-agree-error]');
                if (alt) alt.hidden = true;
                var box = form.querySelector('[name="agree_demo"]');
                if (box) {
                    box.setAttribute('aria-invalid', 'false');
                    box.removeAttribute('aria-describedby');
                }
            }
            return;
        }
        field.classList.remove('has-error');
        var input = field.querySelector('input, textarea, select');
        if (input) input.setAttribute('aria-invalid', 'false');
        var existing = field.querySelector('.field-error');
        if (existing) existing.remove();
    }

    function setFieldError(form, name, message) {
        var field = fieldOf(form, name);
        if (!field) {
            if (name === 'agree_demo') {
                var alt = $('[data-agree-error]');
                if (alt) {
                    alt.hidden = false;
                    alt.innerHTML = icon('alert', 12) + esc(message);
                }
                var box = form.querySelector('[name="agree_demo"]');
                if (box) {
                    box.setAttribute('aria-invalid', 'true');
                    box.setAttribute('aria-describedby', 'err-agree_demo');
                }
            }
            return;
        }
        field.classList.add('has-error');
        var input = field.querySelector('input, textarea, select');
        if (input) {
            input.setAttribute('aria-invalid', 'true');
            input.setAttribute('aria-describedby', 'err-' + name);
        }
        var span = document.createElement('span');
        span.className = 'field-error';
        span.id = 'err-' + name;
        span.innerHTML = icon('alert', 12) + esc(message);
        field.appendChild(span);
    }

    function initCheckout() {
        var form = $('[data-checkout-form]');
        if (!form) return;

        var summary = $('.checkout-summary');
        var totals = cartTotals();

        if (totals.empty) {
            window.location.replace('cart.html');
            return;
        }

        renderSummary(summary, totals);

        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var data = {
                full_name: (form.querySelector('[name="full_name"]').value || '').trim(),
                mobile: normaliseMobile(form.querySelector('[name="mobile"]').value),
                email: (form.querySelector('[name="email"]').value || '').trim(),
                address: (form.querySelector('[name="address"]').value || '').trim(),
                city: (form.querySelector('[name="city"]').value || '').trim(),
                district: (form.querySelector('[name="district"]').value || '').trim(),
                state: (form.querySelector('[name="state"]').value || '').trim(),
                pincode: (form.querySelector('[name="pincode"]').value || '').replace(/\s+/g, ''),
                delivery_instructions: (form.querySelector('[name="delivery_instructions"]').value || '').trim()
            };

            var errors = [];
            function fail(name, message) { errors.push({ name: name, message: message }); }

            ['full_name', 'mobile', 'email', 'address', 'city', 'district', 'state', 'pincode', 'delivery_instructions', 'agree_demo']
                .forEach(function (name) { clearFieldError(form, name); });

            if (data.full_name.length < 2 || data.full_name.length > 80) {
                fail('full_name', 'Please enter your full name (2–80 characters).');
            }
            if (!/^[6-9][0-9]{9}$/.test(data.mobile)) {
                fail('mobile', 'Enter a valid 10-digit Indian mobile number.');
            }
            if (data.email !== '' && (data.email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) {
                fail('email', 'Please enter a valid email address, or leave this blank.');
            }
            if (data.address.length < 5 || data.address.length > 250) {
                fail('address', 'Please enter your full delivery address (5–250 characters).');
            }
            if (data.city.length < 2 || data.city.length > 80) fail('city', 'Please enter your city or town.');
            if (data.district.length < 2 || data.district.length > 80) fail('district', 'Please enter your district.');
            if (data.state.length < 2 || data.state.length > 80) fail('state', 'Please select your state.');
            if (!/^[1-9][0-9]{5}$/.test(data.pincode)) fail('pincode', 'Enter a valid 6-digit Indian PIN code.');
            if (data.delivery_instructions.length > 300) {
                fail('delivery_instructions', 'Delivery instructions must be 300 characters or fewer.');
            }

            var agree = form.querySelector('[name="agree_demo"]');
            if (!agree || !agree.checked) {
                fail('agree_demo', 'Please confirm that you understand this is a demo order.');
            }

            var summaryBox = $('[data-checkout-errors]');
            if (errors.length) {
                errors.forEach(function (error) { setFieldError(form, error.name, error.message); });

                if (summaryBox) {
                    summaryBox.hidden = false;
                    summaryBox.innerHTML = '<strong id="error-summary-title">' + icon('alert', 16) +
                        ' Please check these details</strong><ul>' +
                        errors.map(function (error) {
                            return '<li><a href="#field-' + error.name.replace(/_/g, '-') + '">' + esc(error.message) + '</a></li>';
                        }).join('') + '</ul>';
                    summaryBox.focus({ preventScroll: false });
                }

                var firstError = errors[0];
                var target = form.querySelector('[name="' + firstError.name + '"]');
                if (target) target.focus();
                return;
            }

            if (summaryBox) summaryBox.hidden = true;

            var order = buildOrder(data, totals);
            saveOrder(order);
            saveItems([]);
            updateBagBadges();

            window.location.href = 'order-confirmation.html?order=' + encodeURIComponent(order.orderNumber);
        });
    }

    function buildOrder(customer, totals) {
        var now = new Date();
        var stamp = now.getFullYear().toString() +
            String(now.getMonth() + 1).padStart(2, '0') +
            String(now.getDate()).padStart(2, '0');
        var serial = String(Math.floor(Math.random() * 1000000)).padStart(6, '0');

        return {
            orderNumber: 'RC-' + stamp + '-' + serial,
            createdAt: now.toISOString(),
            paymentMethod: 'Cash on Delivery (demo)',
            paymentStatus: 'Not processed — demo only',
            orderStatus: 'Simulated',
            customer: customer,
            items: totals.items.map(function (item) {
                return {
                    name: item.product.name,
                    image: item.product.mainImage,
                    url: 'product-' + item.product.slug + '.html',
                    variantLabel: item.variantLabel,
                    qty: item.qty,
                    subtotal: item.lineTotal
                };
            }),
            subtotal: totals.subtotal,
            shipping: totals.shipping,
            total: totals.total
        };
    }

    function saveOrder(order) {
        var orders = [];
        try {
            orders = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || '[]');
            if (!Array.isArray(orders)) orders = [];
        } catch (err) {
            orders = [];
        }
        orders.push(order);
        while (orders.length > 5) orders.shift();
        try {
            window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        } catch (err) { /* ignore */ }
    }

    function findOrder(number) {
        var orders = [];
        try {
            orders = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || '[]');
        } catch (err) {
            return null;
        }
        if (!Array.isArray(orders)) return null;
        var match = null;
        orders.some(function (order) {
            if (order && order.orderNumber === number) { match = order; return true; }
            return false;
        });
        return match;
    }

    /* ---------------------------------------------------------------------
       Order confirmation
       ------------------------------------------------------------------ */
    function formatDate(iso) {
        var date = new Date(iso);
        if (isNaN(date.getTime())) return '';
        return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) +
            ', ' + date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    }

    function initConfirmation() {
        var found = $('[data-order-found]');
        var missing = $('[data-order-missing]');
        if (!found && !missing) return;

        var number = new URLSearchParams(window.location.search).get('order');
        var order = number ? findOrder(number) : null;

        if (!order) {
            if (found) found.hidden = true;
            if (missing) missing.hidden = false;
            document.title = 'Demo order not found | Rathi Creation Mecheri';
            return;
        }

        if (missing) missing.hidden = true;
        if (found) found.hidden = false;
        document.title = 'Demo Order ' + order.orderNumber + ' | Rathi Creation Mecheri';

        var customer = order.customer || {};

        setText('[data-order-number]', order.orderNumber);
        setText('[data-order-date]', formatDate(order.createdAt));
        setText('[data-order-name]', customer.full_name || 'there');
        setText('[data-order-mobile]', customer.mobile || '');
        setText('[data-order-email]', customer.email || '');
        setText('[data-order-status]', order.orderStatus || 'Simulated');
        setText('[data-order-payment]', order.paymentMethod || 'Cash on Delivery (demo)');
        setText('[data-order-subtotal]', money(order.subtotal));
        setText('[data-order-shipping]', order.shipping > 0 ? money(order.shipping) : 'Free');
        setText('[data-order-total]', money(order.total));

        var address = [customer.address, customer.city + ', ' + customer.district,
            customer.state + ' — ' + customer.pincode].filter(Boolean).join('<br>');
        var addressEl = $('[data-order-address]');
        if (addressEl) addressEl.innerHTML = address;

        toggle('[data-order-email-row]', !!customer.email);
        toggle('[data-order-notes-row]', !!customer.delivery_instructions);
        setText('[data-order-notes]', customer.delivery_instructions || '');

        var itemsWrap = $('[data-order-items]');
        if (itemsWrap) {
            itemsWrap.innerHTML = (order.items || []).map(function (line) {
                return '<div class="order-line">' +
                    '<img src="' + esc(line.image) + '" alt="" width="54" height="70" loading="lazy" decoding="async">' +
                    '<div class="order-line-info">' +
                    '<strong>' + esc(line.name) + '</strong>' +
                    '<span>' + esc(line.variantLabel || 'Standard') + ' · Qty ' + line.qty + '</span>' +
                    '</div>' +
                    '<span class="order-line-price">' + money(line.subtotal) + '</span>' +
                    '</div>';
            }).join('');
        }

        var whatsapp = $('[data-order-whatsapp]');
        if (whatsapp) {
            whatsapp.href = 'https://wa.me/' + WHATSAPP + '?text=' +
                encodeURIComponent('Hello Rathi Creation, I have a question about demo order ' + order.orderNumber + '.');
        }

        function setText(selector, value) {
            $$(selector).forEach(function (el) { el.textContent = value; });
        }
        function toggle(selector, show) {
            var el = $(selector);
            if (el) el.hidden = !show;
        }
    }

    /* ---------------------------------------------------------------------
       Contact — compose a WhatsApp message (no server)
       ------------------------------------------------------------------ */
    function initContact() {
        var form = $('[data-contact-form]');
        if (!form) return;

        var errorBox = $('[data-contact-error]');
        var status = $('[data-contact-status]');

        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var honeypot = form.querySelector('[name="website"]');
            if (honeypot && honeypot.value) return; // silent for bots

            var name = (form.querySelector('[name="name"]').value || '').trim();
            var occasion = (form.querySelector('[name="occasion"]').value || '').trim();
            var message = (form.querySelector('[name="message"]').value || '').trim();

            if (!message) {
                if (errorBox) {
                    errorBox.hidden = false;
                    errorBox.innerHTML = '<strong>' + icon('alert', 15) + ' Message not sent</strong>' +
                        '<ul><li>Please write a short message before continuing.</li></ul>';
                }
                form.querySelector('[name="message"]').focus();
                return;
            }

            if (errorBox) errorBox.hidden = true;

            var parts = ['Hello Rathi Creation,'];
            if (name) parts.push('My name is ' + name + '.');
            if (occasion) parts.push('I am enquiring about the ' + occasion + ' collection.');
            parts.push(message);
            parts.push('(Sent from the Rathi Creation website.)');

            var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(parts.join(' '));
            window.open(url, '_blank', 'noopener');

            if (status) status.hidden = false;
        });
    }

    /* ---------------------------------------------------------------------
       Boot
       ------------------------------------------------------------------ */
    updateBagBadges();
    initAddToBag();
    initShop();
    initCart();
    initCheckout();
    initConfirmation();
    initContact();
})();
