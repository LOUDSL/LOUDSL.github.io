/* ══════════════════════════
   PRODUCTS PAGE
   Lists the shop's products live from Booqable:
   - categories and products: the public catalogue API on partyloud.at
   - prices: the shop's item API (the same one the booking widgets use)
   A ?category=<slug> in the URL pre-selects a category. Each card opens
   Booqable's own product popup through a hidden booqable-product widget,
   the same way the landing page's packages do; booqable.js is loaded once
   the cards (and their widgets) are on the page.
   ══════════════════════════ */
(function () {
  var CATALOG = 'https://partyloud.at/api/boomerang';
  var SHOP = 'https://izaak-ryan.booqableshop.com/api/3/items';
  var BOOQABLE_JS = 'https://a7e742e8-5031-409c-aeeb-15cd338c66c7.assets.booqable.com/v2/booqable.js';
  var HIDE = ['weihnachtsfeier'];   // seasonal collection, not a product category

  var filtersEl = document.getElementById('products-filters');
  var grid = document.getElementById('products-grid');
  if (!filtersEl || !grid) return;

  function t(key, fallback) {
    var lang = (typeof currentLang !== 'undefined' && currentLang) || 'de';
    return (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) || fallback;
  }
  function getJSON(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function allItems(filter) {
    var out = [];
    function page(n) {
      return getJSON(CATALOG + '/items?page%5Bsize%5D=100&page%5Bnumber%5D=' + n + (filter || ''))
        .then(function (d) {
          out = out.concat(d.data || []);
          return (d.data || []).length === 100 ? page(n + 1) : out;
        });
    }
    return page(1);
  }
  function isListed(x) {
    return (x.type === 'product_groups' || x.type === 'bundles') && x.attributes.show_in_store && !x.attributes.archived;
  }
  function prices(slugs) {
    var chunks = [];
    for (var i = 0; i < slugs.length; i += 40) chunks.push(slugs.slice(i, i + 40));
    return Promise.all(chunks.map(function (ids) {
      return fetch(SHOP, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ids }) })
        .then(function (r) { return r.ok ? r.json() : { data: [] }; })
        .catch(function () { return { data: [] }; });
    })).then(function (rs) {
      var map = {};
      rs.forEach(function (r) {
        (r.data || []).forEach(function (x) { map[x.attributes.slug] = x.attributes.price_each_in_cents; });
      });
      return map;
    });
  }
  function euro(cents) {
    var v = cents / 100;
    return '€' + (v % 1 ? v.toFixed(2).replace('.', ',') : String(v));
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var state = { category: new URLSearchParams(location.search).get('category') || '' };

  // transparent copies of the product photos (white backgrounds removed),
  // made by tools/cutout.py; products without one use Booqable's photo
  var cutouts = fetch('assets/products/manifest.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });

  Promise.all([getJSON(CATALOG + '/collections'), allItems(''), cutouts])
    .then(function (res) {
      var local = res[2] || {};
      var cols = (res[0].data || []).filter(function (c) {
        return !c.attributes.system && c.attributes.item_count > 0 && HIDE.indexOf(c.attributes.slug) < 0;
      }).sort(function (a, b) { return a.attributes.position - b.attributes.position; });

      var items = res[1].filter(isListed);
      var bySlug = {};
      items.forEach(function (x) { bySlug[x.attributes.slug] = { item: x, cats: [] }; });

      return Promise.all(cols.map(function (c) {
        return allItems('&filter%5Bcollection_id%5D=' + c.id).then(function (list) {
          list.filter(isListed).forEach(function (x) {
            if (bySlug[x.attributes.slug]) bySlug[x.attributes.slug].cats.push(c.attributes.slug);
          });
        });
      })).then(function () {
        return prices(Object.keys(bySlug)).then(function (priceMap) {
          render(cols, items.map(function (x) { return bySlug[x.attributes.slug]; }), priceMap, local);
        });
      });
    })
    .catch(function () {
      grid.innerHTML = '';
      grid.appendChild(el('p', 'products-status', t('products.error', 'Die Produkte konnten nicht geladen werden.')));
    });

  function render(cols, entries, priceMap, local) {
    if (!cols.some(function (c) { return c.attributes.slug === state.category; })) state.category = '';

    // category chips
    filtersEl.innerHTML = '';
    var chips = [{ slug: '', name: t('products.all', 'Alle'), i18n: 'products.all' }].concat(cols.map(function (c) {
      return { slug: c.attributes.slug, name: c.attributes.name };
    }));
    chips.forEach(function (c) {
      var b = el('button', 'products-chip', c.name);
      b.type = 'button';
      b.dataset.category = c.slug;
      if (c.i18n) b.setAttribute('data-i18n', c.i18n);
      b.addEventListener('click', function () { select(c.slug); });
      filtersEl.appendChild(b);
    });

    // cards, each with a hidden Booqable widget that opens the product popup
    grid.innerHTML = '';
    entries.forEach(function (e, i) {
      var a = e.item.attributes;
      var card = el('div', 'product-tile');
      card.dataset.cats = ' ' + e.cats.join(' ') + ' ';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      card.setAttribute('aria-label', a.name);

      var box = el('div', 'product-tile-img');
      if (local[a.slug] || a.photo_url) {
        var img = el('img');
        img.src = local[a.slug] ? 'assets/products/' + local[a.slug] : a.photo_url;
        img.alt = a.name;
        img.loading = 'lazy';
        box.appendChild(img);
      }
      card.appendChild(box);
      card.appendChild(el('div', 'product-tile-name', a.name));
      if (priceMap[a.slug] != null) {
        var pr = el('div', 'product-tile-price');
        var from = el('span', 'product-tile-from', t('products.from', 'ab'));
        from.setAttribute('data-i18n', 'products.from');
        pr.appendChild(from);
        pr.appendChild(document.createTextNode(' ' + euro(priceMap[a.slug])));
        card.appendChild(pr);
      }

      var bq = el('div', 'booqable-product');
      bq.id = 'bq-p' + i;
      bq.dataset.id = a.slug;
      bq.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:120px;height:44px;';
      card.appendChild(bq);

      function open() {
        var btn = bq.querySelector('button, a');
        if (btn) btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
        else window.open('https://partyloud.at/products/' + a.slug, '_blank', 'noopener');
      }
      card.addEventListener('click', function (ev) { if (!bq.contains(ev.target)) open(); });
      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); }
      });
      grid.appendChild(card);
    });
    var empty = el('p', 'products-status products-empty', t('products.empty', 'Keine Produkte.'));
    empty.setAttribute('data-i18n', 'products.empty');
    grid.appendChild(empty);

    apply();

    // on phones the chips scroll sideways: bring the pre-selected one into view
    var active = filtersEl.querySelector('.products-chip.is-active');
    if (active && filtersEl.scrollWidth > filtersEl.clientWidth) {
      filtersEl.scrollLeft = active.offsetLeft - (filtersEl.clientWidth - active.offsetWidth) / 2;
    }

    // Booqable renders the widgets once its script runs
    var s = document.createElement('script');
    s.src = BOOQABLE_JS;
    document.body.appendChild(s);
  }

  function select(slug) {
    state.category = slug;
    var url = new URL(location.href);
    if (slug) url.searchParams.set('category', slug); else url.searchParams.delete('category');
    history.replaceState(null, '', url);
    apply();
  }
  function apply() {
    var shown = 0;
    filtersEl.querySelectorAll('.products-chip').forEach(function (b) {
      var on = b.dataset.category === state.category;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    grid.querySelectorAll('.product-tile').forEach(function (c) {
      var on = !state.category || c.dataset.cats.indexOf(' ' + state.category + ' ') >= 0;
      c.hidden = !on;
      if (on) shown++;
    });
    var empty = grid.querySelector('.products-empty');
    if (empty) empty.hidden = shown > 0;
  }
})();
