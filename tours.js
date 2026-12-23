/* Via Tour Egypt — tours data, listing cards, filters and sorting */
(function () {
    'use strict';

    var TOURS = [{"num": 1, "slug": "pyramids-giza-saqqara-memphis", "title": "Pyramids of Giza, Saqqara & Memphis", "dest": "Giza, Saqqara and Memphis", "badge": "Giza", "dests": ["Giza"], "dur": "Full day", "bucket": "full", "bucket_label": "Full day", "type": "Day tour", "price": 75, "img": "photos/t1a.jpg", "alt": "The Great Pyramid of Giza with riders on horseback in the foreground", "sub": "The pyramids of Giza, the Step Pyramid at Saqqara and the old capital of Memphis in one day.", "kicker": "Giza, Saqqara and Memphis · Full day"}, {"num": 2, "slug": "egyptian-museum-citadel-old-cairo", "title": "Egyptian Museum, Citadel & Old Cairo", "dest": "Cairo", "badge": "Cairo", "dests": ["Cairo"], "dur": "Full day", "bucket": "full", "bucket_label": "Full day", "type": "Day tour", "price": 65, "img": "photos/t2a.jpg", "alt": "The Egyptian Museum on Tahrir Square in Cairo", "sub": "The Egyptian Museum, the Citadel of Saladin with the Muhammad Ali Mosque, and the churches of Old Cairo.", "kicker": "Cairo · Full day"}, {"num": 3, "slug": "alexandria-day-tour", "title": "Alexandria Tour", "dest": "Alexandria", "badge": "Alexandria", "dests": ["Alexandria"], "dur": "Full day", "bucket": "full", "bucket_label": "Full day", "type": "Day tour", "price": 140, "img": "photos/t3a.jpg", "alt": "The Citadel of Qaitbay standing on the harbour wall in Alexandria", "sub": "A day on the Mediterranean: the Citadel of Qaitbay, Roman ruins, the catacombs and the library.", "kicker": "Alexandria · Full day"}, {"num": 4, "slug": "nile-dinner-cruise-cairo", "title": "Nile Dinner Cruise", "dest": "Cairo", "badge": "Cairo", "dests": ["Cairo"], "dur": "About 2 hours sailing", "bucket": "short", "bucket_label": "Up to 3 hours", "type": "Cruise", "price": 55, "img": "photos/t4a.jpg", "alt": "A Nile dinner cruise boat lit up on the river at night in Cairo", "sub": "Two hours on the Nile on a 5-star cruise boat, with dinner, a belly dancer, a folklore show and Western music. Our chef’s menu comes with a selection of Egyptian favourites, made with the freshest ingredients.", "kicker": "Cairo · About 2 hours sailing"}, {"num": 5, "slug": "quad-bike-giza-pyramids", "title": "Quad Bike Tour at Giza Pyramids", "dest": "Giza", "badge": "Giza", "dests": ["Giza"], "dur": "One hour riding", "bucket": "short", "bucket_label": "Up to 3 hours", "type": "Adventure", "price": 55, "img": "photos/t5giza.jpg", "alt": "The pyramids of Giza rising from the desert plateau", "sub": "If you are an adventurer and want a different way to see the Pyramids, this one-hour quad biking excursion is for you. Conquer the desert on a 4-wheel motorbike, explore the Pyramids of Giza and feel the sand and the sun. We do our very best to make it a remarkable trip.", "kicker": "Giza · One hour riding"}, {"num": 6, "slug": "camel-horse-riding-pyramids", "title": "Safari Trip: Camel or Horse Riding at the Pyramids", "dest": "Giza", "badge": "Giza", "dests": ["Giza"], "dur": "2 hours riding", "bucket": "short", "bucket_label": "Up to 3 hours", "type": "Adventure", "price": 45, "img": "photos/t6a.jpg", "alt": "A camel and rider in front of the pyramids of Giza", "sub": "A camel or horse ride in the Pyramids area, at sunrise or sunset. You meet your camel or horse near the Pyramids and ride for two hours around the Pyramids area and the Great Sphinx.", "kicker": "Giza · 2 hours riding"}, {"num": 7, "slug": "pyramids-giza-grand-egyptian-museum", "title": "Pyramids of Giza & the Grand Egyptian Museum", "dest": "Giza", "badge": "Giza", "dests": ["Giza"], "dur": "Full day", "bucket": "full", "bucket_label": "Full day", "type": "Day tour", "price": 85, "img": "photos/t7a.jpg", "alt": "The Great Sphinx with the pyramids of Giza behind it", "sub": "The Giza plateau in the morning and the Grand Egyptian Museum in the afternoon, from the Sphinx and the pyramids to Tutankhamun’s galleries in the new museum at Giza.", "kicker": "Giza · Full day"}, {"num": 8, "slug": "luxor-by-train-from-cairo", "title": "Luxor by Overnight Train from Cairo", "dest": "Luxor, from Cairo", "badge": "Luxor", "dests": ["Luxor"], "dur": "2 days, overnight trains", "bucket": "two", "bucket_label": "2 days", "type": "Multi-day", "price": 550, "img": "photos/t8c.jpg", "alt": "Columns of the Karnak temple complex", "sub": "Two days: the overnight train from Cairo, a full day in Luxor, then the overnight train back. The top sights of the West and East Banks, and the magic of the Pharaonic civilization.", "kicker": "Luxor, from Cairo · 2 days, overnight trains"}, {"num": 9, "slug": "hot-air-balloon-luxor", "title": "Hot Air Balloon Day Tour", "dest": "Luxor", "badge": "Luxor", "dests": ["Luxor"], "dur": "One hour in the air", "bucket": "short", "bucket_label": "Up to 3 hours", "type": "Adventure", "price": 100, "img": "photos/t9a.jpg", "alt": "Hot air balloons over the West Bank of Luxor at sunrise", "sub": "One of the best things to do in Luxor. Fly for an hour over one of the biggest open museums in the world and watch the sun rise over Luxor from a vantage point nothing on the ground can match.", "kicker": "Luxor · One hour in the air"}, {"num": 10, "slug": "fayoum-oasis-day-tour", "title": "Day Tour to El Fayoum Oasis", "dest": "Fayoum", "badge": "Fayoum", "dests": ["Fayoum"], "dur": "About 12 hours", "bucket": "full", "bucket_label": "Full day", "type": "Day tour", "price": 160, "img": "photos/t10a.jpg", "alt": "Waterfalls at Wadi El Rayan in the Fayoum oasis", "sub": "A private guided day trip from Cairo to the major sights of El Fayoum, with the desert and the lakes.", "kicker": "Fayoum · About 12 hours"}, {"num": 11, "slug": "bahariya-oasis-white-desert", "title": "Bahariya Oasis and the White Desert", "dest": "Western Desert", "badge": "Western Desert", "dests": ["Western Desert"], "dur": "2 days, 1 night", "bucket": "two", "bucket_label": "2 days", "type": "Multi-day", "price": 750, "img": "photos/t11a.jpg", "alt": "A mushroom-shaped chalk rock in the White Desert", "sub": "Two days from Cairo to Bahariya Oasis and the White Desert, with the Black Desert, Crystal Mountain and a night camping among the wind-carved rocks.", "kicker": "Western Desert · 2 days, 1 night"}, {"num": 12, "slug": "nile-cruise-luxor-aswan", "title": "4 Nights, 5 Days Nile Cruise: Luxor to Aswan", "dest": "Luxor and Aswan", "badge": "Luxor & Aswan", "dests": ["Luxor", "Aswan"], "dur": "5 days, 4 nights", "bucket": "five", "bucket_label": "5 days", "type": "Cruise", "price": 1500, "img": "photos/t12a.jpg", "alt": "A Nile cruise ship on the river between Luxor and Aswan", "sub": "Five days on the Nile from Luxor to Aswan, with the temples of the West and East Banks, Edfu, Kom Ombo and Philae, and four nights on board on a full board basis.", "kicker": "Luxor and Aswan · 5 days, 4 nights"}, {"num": 13, "slug": "ain-sokhna-red-sea-day", "title": "Red Sea Day at Ain Sokhna", "dest": "Ain Sokhna, Red Sea", "badge": "Red Sea", "dests": ["Red Sea"], "dur": "Day tour", "bucket": "full", "bucket_label": "Full day", "type": "Beach", "price": 140, "img": "photos/t13a.jpg", "alt": "The beach on the Gulf of Suez at Ain Sokhna", "sub": "A day away from the city on the beach at Ain Sokhna. Swim and enjoy a sunny day, with a day use at the hotel included.", "kicker": "Ain Sokhna, Red Sea · Day tour"}, {"num": 14, "slug": "st-catherine-mount-sinai", "title": "Overnight to St. Catherine and Mount Sinai", "dest": "Sinai", "badge": "Sinai", "dests": ["Sinai"], "dur": "2 days, 1 night", "bucket": "two", "bucket_label": "2 days", "type": "Multi-day", "price": 350, "img": "photos/t14a.jpg", "alt": "Saint Catherine's Monastery below the Sinai mountains", "sub": "Drive from Cairo at 7 am to St. Catherine, arriving in the afternoon. Wake early to climb the mountain in the dark and see the sunrise from the top, then descend to one of Christianity’s oldest monasteries, built around the site of the Burning Bush.", "kicker": "Sinai · 2 days, 1 night"}];

    var PRICE_BANDS = {
        under100: function (p) { return p < 100; },
        '100-200': function (p) { return p >= 100 && p < 200; },
        '200-500': function (p) { return p >= 200 && p < 500; },
        '500plus': function (p) { return p >= 500; }
    };

    function money(n) { return '$' + n.toLocaleString('en-US'); }

    function card(t) {
        var href = t.slug + '.html';
        return '<article class="tour-card reveal">' +
            '<a class="tour-card-media" href="' + href + '" tabindex="-1" aria-hidden="true">' +
                '<img src="' + t.img + '" alt="' + t.alt + '" loading="lazy" width="1000" height="625">' +
                '<span class="tour-badge">' + (t.badge || t.dest) + '</span>' +
                '<span class="tour-dur">' + t.bucket_label + '</span>' +
            '</a>' +
            '<div class="tour-card-body">' +
                '<p class="via-meta">' + t.type + ' &middot; ' + t.dur + '</p>' +
                '<h3><a href="' + href + '">' + t.title + '</a></h3>' +
                '<p class="tour-card-blurb">' + t.sub + '</p>' +
                '<div class="tour-card-foot">' +
                    '<p class="tour-card-price"><span>From</span><strong>' + money(t.price) + '</strong><span>per person</span></p>' +
                    '<span class="tour-card-go">View tour <span aria-hidden="true">&rarr;</span></span>' +
                '</div>' +
            '</div>' +
        '</article>';
    }

    function paint(container, list) {
        container.innerHTML = list.map(card).join('');
        Array.prototype.forEach.call(container.querySelectorAll('.tour-card'), function (el, i) {
            if (window.VIAreveal) window.VIAreveal(el);
            el.style.transitionDelay = Math.min(i, 6) * 45 + 'ms';
        });
    }

    /* static grids (home page + related tours) */
    Array.prototype.forEach.call(document.querySelectorAll('[data-tour-grid][data-slugs]'), function (grid) {
        var nums = grid.getAttribute('data-slugs').split(',').map(function (n) { return parseInt(n, 10); });
        var list = nums.map(function (n) {
            return TOURS.filter(function (t) { return t.num === n; })[0];
        }).filter(Boolean);
        paint(grid, list);
    });

    /* listing page */
    var grid = document.getElementById('tourGrid');
    if (!grid) { window.VIA_TOURS = TOURS; return; }

    var filters = document.getElementById('filters');
    var toggle = document.getElementById('filterToggle');
    var search = document.getElementById('fSearch');
    var dest = document.getElementById('fDest');
    var type = document.getElementById('fType');
    var dur = document.getElementById('fDur');
    var price = document.getElementById('fPrice');
    var sort = document.getElementById('fSort');
    var count = document.getElementById('resultCount');
    var chips = document.getElementById('chips');
    var reset = document.getElementById('fReset');
    var empty = document.getElementById('emptyState');

    if (toggle && filters) {
        toggle.addEventListener('click', function () {
            filters.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', filters.classList.contains('is-open') ? 'true' : 'false');
        });
        if (window.matchMedia('(max-width: 759px)').matches) {
            filters.classList.remove('is-open');
        } else {
            filters.classList.add('is-open');
        }
    }

    function state() {
        return {
            q: (search.value || '').trim().toLowerCase(),
            dest: dest.value,
            type: type.value,
            dur: dur.value,
            price: price.value,
            sort: sort.value
        };
    }

    function match(t, s) {
        if (s.dest && t.dests.indexOf(s.dest) === -1) return false;
        if (s.type && t.type !== s.type) return false;
        if (s.dur && t.bucket !== s.dur) return false;
        if (s.price && !PRICE_BANDS[s.price](t.price)) return false;
        if (s.q) {
            var hay = (t.title + ' ' + t.sub + ' ' + t.dest + ' ' + t.dur + ' ' + t.kicker + ' ' + t.type).toLowerCase();
            if (hay.indexOf(s.q) === -1) return false;
        }
        return true;
    }

    function sorted(list, s) {
        var copy = list.slice();
        if (s.sort === 'price-asc') copy.sort(function (a, b) { return a.price - b.price; });
        else if (s.sort === 'price-desc') copy.sort(function (a, b) { return b.price - a.price; });
        else if (s.sort === 'name-asc') copy.sort(function (a, b) { return a.title.localeCompare(b.title); });
        else copy.sort(function (a, b) { return a.num - b.num; });
        return copy;
    }

    function labels(s) {
        var out = [];
        if (s.q) out.push({ k: 'q', text: 'Search: ' + search.value.trim() });
        if (s.dest) out.push({ k: 'dest', text: dest.options[dest.selectedIndex].text });
        if (s.type) out.push({ k: 'type', text: type.options[type.selectedIndex].text });
        if (s.dur) out.push({ k: 'dur', text: dur.options[dur.selectedIndex].text });
        if (s.price) out.push({ k: 'price', text: price.options[price.selectedIndex].text });
        return out;
    }

    function syncUrl(s) {
        var q = [];
        if (s.q) q.push('q=' + encodeURIComponent(search.value.trim()));
        if (s.dest) q.push('dest=' + encodeURIComponent(s.dest));
        if (s.type) q.push('type=' + encodeURIComponent(s.type));
        if (s.dur) q.push('dur=' + encodeURIComponent(s.dur));
        if (s.price) q.push('price=' + encodeURIComponent(s.price));
        if (s.sort && s.sort !== 'recommended') q.push('sort=' + encodeURIComponent(s.sort));
        var url = location.pathname + (q.length ? '?' + q.join('&') : '');
        history.replaceState(null, '', url);
    }

    function render() {
        var s = state();
        var list = sorted(TOURS.filter(function (t) { return match(t, s); }), s);

        grid.classList.add('is-fading');
        window.setTimeout(function () {
            paint(grid, list);
            grid.classList.remove('is-fading');
        }, 90);

        count.innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + TOURS.length + ' tours';
        if (empty) empty.hidden = list.length !== 0;

        chips.innerHTML = '';
        labels(s).forEach(function (l) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip';
            b.textContent = l.text;
            b.addEventListener('click', function () {
                if (l.k === 'q') search.value = '';
                else if (l.k === 'dest') dest.value = '';
                else if (l.k === 'type') type.value = '';
                else if (l.k === 'dur') dur.value = '';
                else if (l.k === 'price') price.value = '';
                render();
            });
            chips.appendChild(b);
        });

        syncUrl(s);
    }

    [search, dest, type, dur, price, sort].forEach(function (el) {
        el.addEventListener(el === search ? 'input' : 'change', render);
    });
    if (reset) {
        reset.addEventListener('click', function () {
            search.value = ''; dest.value = ''; type.value = ''; dur.value = ''; price.value = ''; sort.value = 'recommended';
            render();
        });
    }

    /* read filters from the URL so tour pages can link to a destination */
    (function fromUrl() {
        var p = new URLSearchParams(location.search);
        if (p.get('q')) search.value = p.get('q');
        if (p.get('dest') && dest.querySelector('option[value="' + p.get('dest') + '"]')) dest.value = p.get('dest');
        if (p.get('type') && type.querySelector('option[value="' + p.get('type') + '"]')) type.value = p.get('type');
        if (p.get('dur') && dur.querySelector('option[value="' + p.get('dur') + '"]')) dur.value = p.get('dur');
        if (p.get('price') && price.querySelector('option[value="' + p.get('price') + '"]')) price.value = p.get('price');
        if (p.get('sort')) sort.value = p.get('sort');
    }());

    render();
    window.VIA_TOURS = TOURS;
}());
