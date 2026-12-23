/* Via Tour Egypt — motion: nav, scroll reveal, counters, photo lightbox */
(function () {
    'use strict';
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- sticky nav shadow + current link */
    var nav = document.getElementById('siteNav');
    if (nav) {
        var onScroll = function () {
            nav.classList.toggle('is-stuck', window.scrollY > 8);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        var here = location.pathname.split('/').pop() || 'index.html';
        Array.prototype.forEach.call(nav.querySelectorAll('[data-nav]'), function (a) {
            var key = a.getAttribute('data-nav');
            if ((key === 'tours' && here === 'tours.html') || (key === 'home' && here === 'index.html')) {
                a.classList.add('is-current');
                a.setAttribute('aria-current', 'page');
            }
        });
    }

    /* ---- scroll reveal */
    var observer = null;
    if ('IntersectionObserver' in window && !reduce) {
        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }

    function watch(el) {
        if (!el.classList.contains('reveal')) el.classList.add('reveal');
        if (observer) observer.observe(el);
        else el.classList.add('is-in');
    }
    window.VIAreveal = watch;

    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
        if (observer) observer.observe(el);
        else el.classList.add('is-in');
    });

    /* stagger the cards already in the page */
    Array.prototype.forEach.call(document.querySelectorAll('[data-tour-grid]'), function (grid) {
        Array.prototype.forEach.call(grid.querySelectorAll('.reveal'), function (el, i) {
            el.style.transitionDelay = Math.min(i, 6) * 45 + 'ms';
        });
    });

    /* ---- animated counters */
    function runCounter(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var prefix = el.getAttribute('data-prefix') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduce) { el.textContent = prefix + target.toLocaleString('en-US') + suffix; return; }
        var start = performance.now();
        var dur = 1200;
        function tick(now) {
            var p = Math.min((now - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = prefix + Math.round(target * eased).toLocaleString('en-US') + suffix;
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
        if ('IntersectionObserver' in window) {
            var co = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
                });
            }, { threshold: 0.4 });
            Array.prototype.forEach.call(counters, function (el) { co.observe(el); });
        } else {
            Array.prototype.forEach.call(counters, runCounter);
        }
    }

    /* ---- photo lightbox */
    var shots = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
    if (!shots.length) return;

    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML = '<button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>' +
        '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&lsaquo;</button>' +
        '<img alt="">' +
        '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&rsaquo;</button>' +
        '<figcaption></figcaption>';
    document.body.appendChild(box);

    var big = box.querySelector('img');
    var cap = box.querySelector('figcaption');
    var index = 0;

    function show(i) {
        index = (i + shots.length) % shots.length;
        var shot = shots[index];
        var full = shot.getAttribute('data-full');
        var alt = shot.getAttribute('data-alt') || (shot.querySelector('img') ? shot.querySelector('img').alt : '');
        big.src = full;
        big.alt = alt;
        cap.textContent = alt + '  ' + (index + 1) + ' / ' + shots.length;
    }
    function open(i) {
        show(i);
        box.classList.add('is-open');
        document.documentElement.style.overflow = 'hidden';
        box.querySelector('.lb-close').focus();
    }
    function close() {
        box.classList.remove('is-open');
        document.documentElement.style.overflow = '';
    }

    shots.forEach(function (shot, i) {
        shot.addEventListener('click', function (e) {
            e.preventDefault();
            open(i);
        });
        shot.style.cursor = 'zoom-in';
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    if (/^#photo-?\d+$/.test(location.hash)) {
        open(Math.max(0, parseInt(location.hash.replace('#photo-', '').replace('#photo', '1'), 10) - 1));
    }

    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(index - 1);
        else if (e.key === 'ArrowRight') show(index + 1);
    });
}());
