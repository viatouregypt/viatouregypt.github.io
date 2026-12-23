/* Via Tour Egypt — tour filters and sorting over the cards already on the page */
(function () {
    'use strict';
    var grid = document.getElementById('tourGrid');
    if (!grid) return;

    var cards = [].slice.call(grid.querySelectorAll('.tour-card'));
    var panel = document.getElementById('filters');
    var toggle = document.getElementById('filterToggle');
    var search = document.getElementById('fSearch');
    var dest = document.getElementById('fDest');
    var type = document.getElementById('fType');
    var dur = document.getElementById('fDur');
    var price = document.getElementById('fPrice');
    var priceOut = document.getElementById('fPriceOut');
    var sort = document.getElementById('fSort');
    var count = document.getElementById('resultCount');
    var chips = document.getElementById('chips');
    var reset = document.getElementById('fReset');
    var empty = document.getElementById('emptyState');
    var MAX = price ? parseInt(price.max, 10) : 1500;

    function openPanel(open) {
        if (!panel) return;
        panel.classList.toggle('is-open', open);
        if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (toggle) {
        toggle.addEventListener('click', function () { openPanel(!panel.classList.contains('is-open')); });
        if (window.matchMedia('(max-width: 991px)').matches) openPanel(false);
    }

    function data(c, key) { return c.getAttribute('data-' + key) || ''; }

    function state() {
        return {
            q: (search.value || '').trim().toLowerCase(),
            dest: dest.value,
            type: type.value,
            dur: dur.value,
            price: parseInt(price.value, 10),
            sort: sort.value
        };
    }

    function matches(c, s) {
        if (s.dest && data(c, 'dests').split('|').indexOf(s.dest) === -1) return false;
        if (s.type && data(c, 'type') !== s.type) return false;
        if (s.dur && data(c, 'bucket') !== s.dur) return false;
        if (s.price < MAX && parseInt(data(c, 'price'), 10) > s.price) return false;
        if (s.q && data(c, 'search').indexOf(s.q) === -1) return false;
        return true;
    }

    function cmp(s) {
        return function (a, b) {
            if (s.sort === 'price-asc') return parseInt(data(a, 'price'), 10) - parseInt(data(b, 'price'), 10);
            if (s.sort === 'price-desc') return parseInt(data(b, 'price'), 10) - parseInt(data(a, 'price'), 10);
            if (s.sort === 'name-asc') return data(a, 'title').localeCompare(data(b, 'title'));
            return parseInt(data(a, 'num'), 10) - parseInt(data(b, 'num'), 10);
        };
    }

    function chip(label, clear) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.textContent = label;
        b.addEventListener('click', function () { clear(); apply(); });
        chips.appendChild(b);
    }

    function syncUrl(s) {
        var q = [];
        if (s.q) q.push('q=' + encodeURIComponent(search.value.trim()));
        if (s.dest) q.push('dest=' + encodeURIComponent(s.dest));
        if (s.type) q.push('type=' + encodeURIComponent(s.type));
        if (s.dur) q.push('dur=' + encodeURIComponent(s.dur));
        if (s.price < MAX) q.push('price=' + s.price);
        if (s.sort !== 'recommended') q.push('sort=' + encodeURIComponent(s.sort));
        try {
            history.replaceState(null, '', location.pathname + (q.length ? '?' + q.join('&') : ''));
        } catch (e) {}
    }

    function apply() {
        var s = state();
        var shown = 0;
        cards.forEach(function (c) {
            var ok = matches(c, s);
            c.hidden = !ok;
            if (ok) shown++;
        });
        cards.slice().sort(cmp(s)).forEach(function (c) { grid.appendChild(c); });

        count.innerHTML = 'Showing <strong>' + shown + '</strong> of ' + cards.length + ' tours';
        empty.hidden = shown !== 0;
        priceOut.textContent = s.price >= MAX ? 'Any' : 'Up to $' + s.price;

        chips.innerHTML = '';
        if (s.q) chip('Search: ' + search.value.trim(), function () { search.value = ''; });
        if (s.dest) chip(dest.options[dest.selectedIndex].text, function () { dest.value = ''; });
        if (s.type) chip(type.options[type.selectedIndex].text, function () { type.value = ''; });
        if (s.dur) chip(dur.options[dur.selectedIndex].text, function () { dur.value = ''; });
        if (s.price < MAX) chip('Up to $' + s.price, function () { price.value = MAX; });

        syncUrl(s);
    }

    [search, dest, type, dur, price, sort].forEach(function (el) {
        el.addEventListener(el === search || el === price ? 'input' : 'change', apply);
    });
    if (reset) {
        reset.addEventListener('click', function () {
            search.value = ''; dest.value = ''; type.value = ''; dur.value = ''; price.value = MAX; sort.value = 'recommended';
            apply();
        });
    }

    (function fromUrl() {
        var p = new URLSearchParams(location.search);
        if (p.get('q')) search.value = p.get('q');
        ['dest', 'type', 'dur'].forEach(function (k) {
            var el = k === 'dest' ? dest : (k === 'type' ? type : dur);
            var v = p.get(k);
            if (v && el.querySelector('option[value="' + v.replace(/"/g, '') + '"]')) el.value = v;
        });
        var pr = parseInt(p.get('price'), 10);
        if (!isNaN(pr) && pr > 0) price.value = Math.min(pr, MAX);
        if (p.get('sort')) sort.value = p.get('sort');
    }());

    apply();
}());
