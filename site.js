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
    var tourName = book.getAttribute('data-tour') || '';
    var baseWa = book.getAttribute('data-wa') || '';

    function chosen() {
        var r = radios.filter(function (x) { return x.checked; })[0];
        if (!r) return null;
        return { label: r.parentNode.querySelector('span').textContent.trim(), p1: +r.getAttribute('data-p1'), p2: +r.getAttribute('data-p2') };
    }
    function money(n) { return '$' + n.toLocaleString('en-US'); }

    function update() {
        var n = parseInt(peopleEl.value, 10) || 1;
        var c = chosen();
        var unit = c ? (n >= 2 ? c.p2 : c.p1) : null;
        if (!unit) {
            var rows = [].slice.call(book.querySelectorAll('.bk-price'));
            unit = rows.length ? parseInt(rows[0].textContent.replace(/[^0-9]/g, ''), 10) : null;
        }
        if (unit && totalEl) totalEl.textContent = n > 10 ? 'Ask us' : money(unit * n);
        var lines = ['Hello Via Tour Egypt, I would like to book ' + tourName + '.'];
        if (dateEl.value) lines.push('Date: ' + dateEl.value);
        lines.push('People: ' + (n > 10 ? 'more than 10' : n));
        if (c) lines.push('Option: ' + c.label);
        if (unit && n <= 10) lines.push('Estimated total: ' + money(unit * n));
        lines.push('Please confirm availability.');
        if (waEl) waEl.href = 'https://wa.me/201015252418?text=' + encodeURIComponent(lines.join('\n'));
    }
    [dateEl, peopleEl].forEach(function (el) { if (el) { el.addEventListener('change', update); el.addEventListener('input', update); } });
    radios.forEach(function (r) { r.addEventListener('change', update); });
    update();
}());
