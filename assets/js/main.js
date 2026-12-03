/* ==========================================================================
   Rathi Creation Mecheri — storefront interactions
   Vanilla JS only. Everything degrades to working links/forms without it.
   ========================================================================== */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------------------------------------------------------------
       Sticky header state
       ------------------------------------------------------------------ */
    var header = document.querySelector('[data-header]');
    if (header) {
        var setHeaderState = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 12);
        };
        setHeaderState();
        window.addEventListener('scroll', setHeaderState, { passive: true });
    }

    /* ---------------------------------------------------------------------
       Mobile drawer
       ------------------------------------------------------------------ */
    var drawer = document.querySelector('[data-drawer]');
    var overlay = document.querySelector('[data-menu-overlay]');
    var openMenuBtn = document.querySelector('[data-menu-open]');
    var closeMenuBtn = document.querySelector('[data-menu-close]');
    var lastMenuFocus = null;

    function focusableIn(container) {
        return Array.prototype.slice.call(container.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(function (el) {
            return el.offsetParent !== null;
        });
    }

    function openMenu() {
        if (!drawer || !overlay) return;
        lastMenuFocus = document.activeElement;
        overlay.hidden = false;
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        var focusables = focusableIn(drawer);
        if (focusables.length) {
            window.requestAnimationFrame(function () {
                focusables[0].focus({ preventScroll: true });
            });
        }
    }

    function closeMenu() {
        if (!drawer || !overlay) return;
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        overlay.hidden = true;
        if (lastMenuFocus && typeof lastMenuFocus.focus === 'function') {
            lastMenuFocus.focus();
        }
    }

    if (openMenuBtn) openMenuBtn.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    if (drawer) {
        drawer.addEventListener('click', function (event) {
            if (event.target.closest('a')) closeMenu();
        });
        drawer.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeMenu();
                return;
            }
            if (event.key !== 'Tab') return;
            var focusables = focusableIn(drawer);
            if (!focusables.length) return;
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    /* ---------------------------------------------------------------------
       Search dialog
       ------------------------------------------------------------------ */
    var searchDialog = document.querySelector('[data-search-dialog]');
    var searchOpeners = document.querySelectorAll('[data-search-open]');
    var searchClose = document.querySelector('[data-search-close]');
    var lastSearchFocus = null;

    function openSearch() {
        if (!searchDialog) return;
        lastSearchFocus = document.activeElement;
        if (typeof searchDialog.showModal === 'function') {
            searchDialog.showModal();
        } else {
            searchDialog.setAttribute('open', 'open');
        }
        var field = searchDialog.querySelector('input[name="q"]');
        if (field) {
            window.setTimeout(function () { field.focus(); }, 30);
        }
    }

    function closeSearch() {
        if (!searchDialog) return;
        if (typeof searchDialog.close === 'function') {
            searchDialog.close();
        } else {
            searchDialog.removeAttribute('open');
        }
        if (lastSearchFocus && typeof lastSearchFocus.focus === 'function') {
            lastSearchFocus.focus();
        }
    }

    Array.prototype.forEach.call(searchOpeners, function (btn) {
        btn.addEventListener('click', openSearch);
    });
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (searchDialog) {
        searchDialog.addEventListener('click', function (event) {
            if (event.target === searchDialog) closeSearch();
        });
        searchDialog.addEventListener('close', function () {
            if (lastSearchFocus && typeof lastSearchFocus.focus === 'function') {
                lastSearchFocus.focus();
            }
        });
    }

    /* ---------------------------------------------------------------------
       Auto-submit controls (sort select, cart quantity)
       ------------------------------------------------------------------ */
    Array.prototype.forEach.call(document.querySelectorAll('[data-auto-submit]'), function (control) {
        control.addEventListener('change', function () {
            if (control.form) control.form.submit();
        });
    });

    Array.prototype.forEach.call(document.querySelectorAll('form[data-cart-qty]'), function (form) {
        var timer = null;
        form.addEventListener('change', function () {
            if (timer) window.clearTimeout(timer);
            timer = window.setTimeout(function () {
                if (typeof form.requestSubmit === 'function') {
                    form.requestSubmit();
                } else {
                    form.submit();
                }
            }, 650);
        });
    });

    /* ---------------------------------------------------------------------
       Confirmation prompts + print
       ------------------------------------------------------------------ */
    Array.prototype.forEach.call(document.querySelectorAll('form[data-confirm]'), function (form) {
        form.addEventListener('submit', function (event) {
            var message = form.getAttribute('data-confirm') || 'Are you sure?';
            if (!window.confirm(message)) event.preventDefault();
        });
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (button) {
        button.addEventListener('click', function () { window.print(); });
    });

    /* ---------------------------------------------------------------------
       Flash dismiss
       ------------------------------------------------------------------ */
    Array.prototype.forEach.call(document.querySelectorAll('[data-flash-close]'), function (btn) {
        btn.addEventListener('click', function () {
            var flash = btn.closest('[data-flash]');
            if (flash) flash.remove();
        });
    });

    /* ---------------------------------------------------------------------
       Quantity steppers (product page + cart)
       ------------------------------------------------------------------ */
    Array.prototype.forEach.call(document.querySelectorAll('.qty-control'), function (control) {
        var input = control.querySelector('.qty-input');
        if (!input) return;
        var min = parseInt(input.getAttribute('min') || '1', 10);
        var max = parseInt(input.getAttribute('max') || '10', 10);

        Array.prototype.forEach.call(control.querySelectorAll('[data-qty-step]'), function (btn) {
            btn.addEventListener('click', function () {
                var step = parseInt(btn.getAttribute('data-qty-step') || '1', 10);
                var current = parseInt(input.value || '1', 10);
                if (isNaN(current)) current = min;
                var next = Math.max(min, Math.min(max, current + step));
                input.value = String(next);
                input.dispatchEvent(new Event('change', { bubbles: true }));
            });
        });

        input.addEventListener('change', function () {
            var value = parseInt(input.value || '1', 10);
            if (isNaN(value)) value = min;
            input.value = String(Math.max(min, Math.min(max, value)));
        });
    });

    /* ---------------------------------------------------------------------
       Product gallery
       ------------------------------------------------------------------ */
    var galleryMain = document.querySelector('[data-gallery-main]');
    var galleryThumbs = document.querySelectorAll('[data-gallery-thumb]');
    if (galleryMain && galleryThumbs.length) {
        Array.prototype.forEach.call(galleryThumbs, function (thumb) {
            thumb.addEventListener('click', function () {
                var src = thumb.getAttribute('data-src');
                var alt = thumb.getAttribute('data-alt') || '';
                if (!src) return;
                galleryMain.src = src;
                galleryMain.alt = alt;
                Array.prototype.forEach.call(galleryThumbs, function (item) {
                    item.classList.remove('is-active');
                    item.setAttribute('aria-pressed', 'false');
                });
                thumb.classList.add('is-active');
                thumb.setAttribute('aria-pressed', 'true');
            });
        });
    }

    /* ---------------------------------------------------------------------
       Variant price preview
       ------------------------------------------------------------------ */
    var variantRadios = document.querySelectorAll('input[name="variant_id"]');
    var priceAmount = document.querySelector('[data-price-amount]');
    var detailWrap = document.querySelector('[data-product-detail]');
    if (variantRadios.length && priceAmount && detailWrap) {
        var basePrice = parseFloat(detailWrap.getAttribute('data-base-price') || '0');
        var formatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
        var updatePrice = function () {
            var selected = document.querySelector('input[name="variant_id"]:checked');
            var additional = selected ? parseFloat(selected.getAttribute('data-additional') || '0') : 0;
            priceAmount.textContent = '₹' + formatter.format(basePrice + additional);
        };
        Array.prototype.forEach.call(variantRadios, function (radio) {
            radio.addEventListener('change', updatePrice);
        });
        updatePrice();
    }

    /* ---------------------------------------------------------------------
       Prevent accidental double submission on add-to-bag forms
       ------------------------------------------------------------------ */
    Array.prototype.forEach.call(document.querySelectorAll('form[data-submit-once]'), function (form) {
        form.addEventListener('submit', function () {
            var button = form.querySelector('button[type="submit"]');
            if (!button) return;
            window.setTimeout(function () {
                button.disabled = true;
                button.textContent = 'Adding…';
            }, 10);
        });
    });

    /* ---------------------------------------------------------------------
       Reveal on scroll
       ------------------------------------------------------------------ */
    var revealItems = document.querySelectorAll('.reveal');

    if (revealItems.length) {
        if (reduceMotion || !('IntersectionObserver' in window)) {
            Array.prototype.forEach.call(revealItems, function (el) { el.classList.add('is-visible'); });
        } else {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

            Array.prototype.forEach.call(revealItems, function (el) {
                observer.observe(el);
            });
        }
    }

    /* ---------------------------------------------------------------------
       Checkout error summary focus
       ------------------------------------------------------------------ */
    var errorSummary = document.querySelector('[data-error-summary]');
    if (errorSummary) {
        window.setTimeout(function () {
            errorSummary.focus({ preventScroll: false });
        }, 100);
    }
})();
