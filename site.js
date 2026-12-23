/* Via Tour Egypt — motion and small interactions (no dependency, works without JS) */
(function () {
    'use strict';
    var root = document.documentElement;

    /* photo lightbox */
    var shots = [].slice.call(document.querySelectorAll('[data-lb]'));
    if (shots.length) {
        var box = document.createElement('div');
        box.className = 'lightbox';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', 'Photo viewer');
        box.innerHTML = '<button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>' +
            '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&lsaquo;</button>' +
            '<img alt=""><figcaption></figcaption>' +
            '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&rsaquo;</button>';
        document.body.appendChild(box);
        var big = box.querySelector('img'), cap = box.querySelector('figcaption'), index = 0;
        var show = function (i) {
            index = (i + shots.length) % shots.length;
            var s = shots[index], alt = s.getAttribute('data-alt') || '';
            big.src = s.getAttribute('data-full'); big.alt = alt;
            cap.textContent = alt + '   ' + (index + 1) + ' / ' + shots.length;
        };
        var open = function (i) { show(i); box.classList.add('is-open'); root.style.overflow = 'hidden'; box.querySelector('.lb-close').focus(); };
        var close = function () { box.classList.remove('is-open'); root.style.overflow = ''; };
        shots.forEach(function (s, i) { s.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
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
    }

    /* tour page: estimated total + WhatsApp message with the date and persons */
    var book = document.getElementById('tourBook');
    if (!book) return;
    var dateEl = document.getElementById('bkDate');
    var peopleEl = document.getElementById('bkPeople');
    var totalEl = document.getElementById('bkTotal');
    var waEl = document.getElementById('bkWa');
    var radios = [].slice.call(book.querySelectorAll('input[name="bk-option"]'));
    var tiers = [].slice.call(book.querySelectorAll('.bk-option[data-tier]'));
    var tourName = book.getAttribute('data-tour') || '';
    var mode = book.getAttribute('data-mode') || 'flat';
    var single = parseInt(book.getAttribute('data-single'), 10) || 0;
    var multi = parseInt(book.getAttribute('data-multi'), 10) || single;

    function money(n) { return '$' + n.toLocaleString('en-US'); }
    function rowPrice(el, p1, p2, n) {
        if (!el) return;
        el.textContent = money(n >= 2 ? (p2 || p1) : p1);
    }
    function rate(n) {
        /* one traveller pays the single rate; two or more pay the per-person rate */
        if (mode === 'choice') {
            var r = radios.filter(function (x) { return x.checked; })[0] || radios[0];
            if (!r) return null;
            var p1 = parseInt(r.getAttribute('data-p1'), 10) || 0;
            var p2 = parseInt(r.getAttribute('data-p2'), 10) || p1;
            var name = r.parentNode.querySelector('.opt-name');
            return { unit: n >= 2 ? p2 : p1, label: name ? name.textContent.trim() : '' };
        }
        return { unit: n >= 2 ? multi : single, label: n >= 2 ? '2 travellers or more, per person' : 'Single traveller' };
    }

    function update() {
        var n = parseInt(peopleEl.value, 10) || 1;
        if (tiers.length) {
            tiers.forEach(function (row) {
                var isMulti = row.getAttribute('data-tier') === '2';
                row.hidden = isMulti && n < 2;
                if (isMulti === (n >= 2)) row.classList.add('is-on');
                else row.classList.remove('is-on');
            });
        }
        radios.forEach(function (r) {
            rowPrice(r.parentNode.querySelector('.opt-price'),
                parseInt(r.getAttribute('data-p1'), 10) || 0,
                parseInt(r.getAttribute('data-p2'), 10) || 0, n);
        });
        var c = rate(n);
        if (c && totalEl) totalEl.textContent = n > 10 ? 'Ask us' : money(c.unit * n);
        var lines = ['Hello Via Tour Egypt, I would like to book ' + tourName + '.'];
        if (dateEl.value) lines.push('Date: ' + dateEl.value);
        lines.push('People: ' + (n > 10 ? 'more than 10' : n));
        if (c && c.label) lines.push((mode === 'choice' ? 'Option: ' : 'Price: ') + c.label);
        if (c && n <= 10) lines.push('Estimated total: ' + money(c.unit * n));
        lines.push('Please confirm availability.');
        if (waEl) waEl.href = 'https://wa.me/201015252418?text=' + encodeURIComponent(lines.join('\n'));
    }
    [dateEl, peopleEl].forEach(function (el) { if (el) { el.addEventListener('change', update); el.addEventListener('input', update); } });
    radios.forEach(function (r) { r.addEventListener('change', update); });
    update();
}());
