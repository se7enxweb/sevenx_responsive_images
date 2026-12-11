/*
 * 7x Responsive Images: content images open in a larger, responsive image view over the page.
 * The dialog is digg.one's lightbox (sevenx_diggclone, design digg_account, javascript/digg_lightbox.js), taken as is:
 * aria-modal, closes with the X, a click or tap outside the image, or Escape; the focus stays inside and goes back
 * to the image link; a click or tap on the image switches between "fit the screen" and full size (then it scrolls,
 * and phones can pinch-zoom as usual).
 *
 * What it opens (responsive_images.ini [LightboxSettings], written by the templates):
 *  - an element with data-exp-lightbox-scope (templates/responsive_images/scope_attributes.tpl) is a scope; its
 *    data-exp-lightbox-close, -label, -open and -exclude attributes carry the labels and the excluded selectors;
 *  - inside a scope, every <img data-exp-lightbox-src> (templates/responsive_images/img_attributes.tpl) that is not
 *    already inside a link and not excluded becomes a link to its larger version (keyboard reachable, works
 *    without this script's dialog too: the link then simply opens the image);
 *  - a link with data-exp-lightbox (made here, or written by a template) opens the dialog.
 * Look: stylesheets/exp_responsive_images.css (light and dark).
 */
(function () {
    'use strict';
    var overlay = null, lastFocus = null;

    function labels(link) {
        var scope = link.closest ? link.closest('[data-exp-lightbox-scope]') : null;
        return {
            close: (scope && scope.getAttribute('data-exp-lightbox-close')) || 'Close',
            dialog: (scope && scope.getAttribute('data-exp-lightbox-label')) || 'Image'
        };
    }

    function close() {
        if (!overlay) {
            return;
        }
        document.removeEventListener('keydown', onKey, true);
        overlay.parentNode.removeChild(overlay);
        overlay = null;
        document.documentElement.classList.remove('exp-lightbox-open');
        if (lastFocus && typeof lastFocus.focus === 'function') {
            lastFocus.focus();
        }
        lastFocus = null;
    }

    function onKey(event) {
        if (!overlay) {
            return;
        }
        if (event.key === 'Escape' || event.key === 'Esc') {
            event.preventDefault();
            close();
        } else if (event.key === 'Tab') {
            // one control inside: the focus stays on it
            event.preventDefault();
            overlay.querySelector('.exp-lightbox-close').focus();
        }
    }

    function open(link) {
        close();
        lastFocus = link;
        var img = link.querySelector('img');
        var text = labels(link);
        var label = link.getAttribute('data-exp-lightbox-caption') || (img && img.getAttribute('alt')) || '';

        overlay = document.createElement('div');
        overlay.className = 'exp-lightbox';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', label || text.dialog);

        var stage = document.createElement('div');
        stage.className = 'exp-lightbox-stage';
        var big = document.createElement('img');
        big.className = 'exp-lightbox-image';
        big.src = link.getAttribute('href');
        big.alt = label;
        stage.appendChild(big);

        var caption = document.createElement('p');
        caption.className = 'exp-lightbox-caption';
        caption.textContent = label;

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'exp-lightbox-close';
        button.setAttribute('aria-label', text.close);
        button.innerHTML = '<span aria-hidden="true">&times;</span>';

        overlay.appendChild(stage);
        if (label) {
            overlay.appendChild(caption);
        }
        overlay.appendChild(button);

        button.addEventListener('click', close);
        overlay.addEventListener('click', function (event) {
            if (event.target === big) {
                overlay.classList.toggle('is-zoomed');
                return;
            }
            if (event.target !== button && !button.contains(event.target)) {
                close();
            }
        });

        document.documentElement.classList.add('exp-lightbox-open');
        document.body.appendChild(overlay);
        document.addEventListener('keydown', onKey, true);
        button.focus();
    }

    function captionFor(img) {
        // the caption of an embedded image object (ezwebin embed/image: .attribute-caption), else the alt text
        var box = img.closest('.class-image, .content-view-embed, figure');
        var cap = box ? box.querySelector('.attribute-caption, figcaption') : null;
        var text = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
        return text || img.getAttribute('alt') || '';
    }

    function enhance(scope) {
        var exclude = scope.getAttribute('data-exp-lightbox-exclude') || '';
        var openLabel = scope.getAttribute('data-exp-lightbox-open') || '';
        var imgs = scope.querySelectorAll('img[data-exp-lightbox-src]');
        for (var i = 0; i < imgs.length; i++) {
            var img = imgs[i];
            if (img.closest('a') || (exclude && safeMatches(img, exclude))) {
                continue;
            }
            var link = document.createElement('a');
            link.href = img.getAttribute('data-exp-lightbox-src');
            link.className = 'exp-lightbox-link';
            link.setAttribute('data-exp-lightbox', '1');
            var caption = captionFor(img);
            if (caption) {
                link.setAttribute('data-exp-lightbox-caption', caption);
            }
            if (openLabel) {
                link.setAttribute('title', openLabel);
            }
            img.parentNode.insertBefore(link, img);
            link.appendChild(img);
        }
    }

    function safeMatches(el, selector) {
        try {
            return el.matches(selector);
        } catch (e) {
            return false;
        }
    }

    function init() {
        var scopes = document.querySelectorAll('[data-exp-lightbox-scope]');
        for (var i = 0; i < scopes.length; i++) {
            enhance(scopes[i]);
        }
    }

    document.addEventListener('click', function (event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }
        var link = event.target.closest ? event.target.closest('a[data-exp-lightbox]') : null;
        if (!link) {
            return;
        }
        event.preventDefault();
        open(link);
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
