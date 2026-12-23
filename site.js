/* Via Tour Egypt — motion: sticky header, scroll reveal, counters, photo lightbox */
(function () {
    'use strict';
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = document.documentElement;

    /* sticky header shadow */
    var nav = document.getElementById('siteNav');
    if (nav) {
        var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* scroll reveal — fadeInUp, staggered */
    var items = [].slice.call(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || reduce) {
        items.forEach(function (el) { el.classList.add('is-in'); });
    } else {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
        items.forEach(function (el) { io.observe(el); });
    }
    window.VIAreveal = function (el) {
        if (el && !el.classList.contains('is-in')) el.classList.add('is-in');
    };

    /* counters */
    function runCounter(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var prefix = el.getAttribute('data-prefix') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduce) { el.textContent = prefix + target.toLocaleString('en-US') + suffix; return; }
        var start = performance.now(), dur = 1200;
        function tick(now) {
            var p = Math.min((now - start) / dur, 1);
            el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US') + suffix;
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }
    var counters = [].slice.call(document.querySelectorAll('[data-count]'));
    if (counters.length) {
        if ('IntersectionObserver' in window) {
            var co = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
                });
            }, { threshold: 0.4 });
            counters.forEach(function (el) { co.observe(el); });
        } else {
            counters.forEach(runCounter);
        }
    }

    /* photo lightbox */
    var shots = [].slice.call(document.querySelectorAll('[data-lb]'));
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
        var alt = shot.getAttribute('data-alt') || '';
        big.src = shot.getAttribute('data-full');
        big.alt = alt;
        cap.textContent = alt + '  ' + (index + 1) + ' / ' + shots.length;
    }
    function open(i) {
        show(i);
        box.classList.add('is-open');
        root.style.overflow = 'hidden';
        box.querySelector('.lb-close').focus();
    }
    function close() {
        box.classList.remove('is-open');
        root.style.overflow = '';
    }
    shots.forEach(function (shot, i) {
        shot.addEventListener('click', function (e) { e.preventDefault(); open(i); });
    });
    box.querySelector('.lb-close').addEventListener('click', close);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') show(index - 1);
        else if (e.key === 'ArrowRight') show(index + 1);
    });
    if (/^#photo-?\d+$/.test(location.hash)) {
        open(Math.max(0, parseInt(location.hash.replace('#photo-', '').replace('#photo', '1'), 10) - 1));
    }
}());
