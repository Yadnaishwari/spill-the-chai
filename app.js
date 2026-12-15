/* Spill the Chai : fills the page from content.js. Bhavi doesn't need to edit this file. */
(function () {
  var C = window.CONTENT;
  var oops = document.getElementById('oops');
  function warn() { if (oops) oops.hidden = false; }
  if (!C || typeof C !== 'object') { warn(); return; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function setAll(key, text) {
    document.querySelectorAll('[data-c="' + key + '"]').forEach(function (el) { el.textContent = text; });
  }

  var ICONS = {
    milk:   ['Milk', '#2747a8', '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z" fill="currentColor"/>'],
    gluten: ['Gluten', '#d0661a', '<path d="M12 21V8" stroke="currentColor" stroke-width="2"/><ellipse cx="9" cy="9" rx="2.2" ry="3.6" transform="rotate(-25 9 9)" fill="currentColor"/><ellipse cx="15" cy="9" rx="2.2" ry="3.6" transform="rotate(25 15 9)" fill="currentColor"/><ellipse cx="9" cy="15" rx="2.2" ry="3.6" transform="rotate(-25 9 15)" fill="currentColor"/><ellipse cx="15" cy="15" rx="2.2" ry="3.6" transform="rotate(25 15 15)" fill="currentColor"/><ellipse cx="12" cy="4.5" rx="2" ry="3" fill="currentColor"/>'],
    egg:    ['Egg', '#a87a00', '<path d="M12 3c3.5 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2.5-10 6-10z" fill="none" stroke="currentColor" stroke-width="2.2"/>'],
    nuts:   ['Nuts', '#7a4119', '<path d="M12 3c4 3 5 9 0 18C7 12 8 6 12 3z" fill="currentColor"/>'],
    soy:    ['Soy', '#5c6b1f', '<circle cx="8" cy="12" r="3.2" fill="currentColor"/><circle cx="16" cy="12" r="3.2" fill="currentColor"/><path d="M4 12c0-5 16-5 16 0s-16 5-16 0z" fill="none" stroke="currentColor" stroke-width="1.6"/>'],
    sesame: ['Sesame', '#8a6d3b', '<ellipse cx="8" cy="9" rx="2" ry="3.4" transform="rotate(-20 8 9)" fill="currentColor"/><ellipse cx="16" cy="9" rx="2" ry="3.4" transform="rotate(20 16 9)" fill="currentColor"/><ellipse cx="12" cy="16" rx="2" ry="3.4" fill="currentColor"/>'],
    vegan:  ['Vegan', '#2f7a3e', '<path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z" fill="currentColor"/><path d="M5 19l8-8" stroke="#fff" stroke-width="1.4"/>']
  };
  function icon(k) {
    var i = ICONS[k];
    return i ? '<svg viewBox="0 0 24 24" style="color:' + i[1] + '" role="img" aria-label="' + i[0] + '"><title>' + i[0] + '</title>' + i[2] + '</svg>' : '';
  }

  try {
    setAll('name', C.name || 'Spill the Chai');
    document.title = C.name || 'Spill the Chai';
    setAll('name-hi', C.nameHindi || '');
    if (C.heroImage) document.querySelectorAll('[data-c="hero-img"]').forEach(function (i) { i.src = String(C.heroImage); });
    setAll('serves', C.serves || '');
    setAll('tagline', C.tagline || '');
  } catch (e) { warn(); }

  // Instagram
  try {
    var ig = String(C.instagram || '').replace(/^@/, '');
    document.querySelectorAll('[data-c="ig-link"]').forEach(function (a) {
      a.href = 'https://www.instagram.com/' + encodeURIComponent(ig) + '/';
      a.target = '_blank'; a.rel = 'noopener';
    });
    document.querySelectorAll('[data-c2="ig-handle"]').forEach(function (a) { a.textContent = ig; });
  } catch (e) { warn(); }

  // Menu
  var used = {};
  var bad = false;
  function renderList(id, items, group) {
    var box = document.getElementById(id);
    if (!box) return;
    var html = '';
    (Array.isArray(items) ? items : []).forEach(function (m, n) {
      if (!m || !m.name) { bad = true; return; }
      var al = Array.isArray(m.allergens) ? m.allergens.filter(function (a) { return ICONS[a]; }) : [];
      al.forEach(function (a) { used[a] = 1; });
      if (m.vegan) used.vegan = 1;
      var marks = al.slice(); if (m.vegan) marks.push('vegan');
      var names = al.map(function (a) { return ICONS[a][0]; }).join(', ') || 'None listed';
      var iid = id + '-' + n;
      html += '<div class="item" data-g="' + group + '" data-vegan="' + (m.vegan ? 1 : 0) + '" data-nuts="' + (al.indexOf('nuts') > -1 ? 1 : 0) + '">' +
        '<button aria-expanded="false" aria-controls="' + iid + '"><span>' + esc(m.name) + '</span><span class="icons">' + marks.map(icon).join('') + '</span></button>' +
        '<div class="ing" id="' + iid + '"><b>Ingredients:</b> ' + esc(m.ingredients || '') +
        '<br><b>Allergens:</b> ' + esc(names) +
        (m.swaps ? '<br><b>Swaps:</b> ' + esc(m.swaps) : '') + '</div></div>';
    });
    box.innerHTML = html;
  }
  try {
    renderList('drinks', C.drinks, 'drinks');
    renderList('chakna', C.chakna, 'chakna');
    if (bad) warn();
    var order = ['milk', 'gluten', 'egg', 'nuts', 'soy', 'sesame', 'vegan'];
    document.getElementById('key').innerHTML = order.filter(function (k) { return used[k]; })
      .map(function (k) { return '<span>' + icon(k) + ICONS[k][0] + '</span>'; }).join('');
  } catch (e) { warn(); }

  document.getElementById('menu').addEventListener('click', function (e) {
    var b = e.target.closest('.item > button');
    if (b) {
      var open = b.parentNode.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
      return;
    }
    var f = e.target.closest('.chips button');
    if (!f) return;
    document.querySelectorAll('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === f); });
    var mode = f.getAttribute('data-f'), shown = 0;
    document.querySelectorAll('.mgroup').forEach(function (g) {
      var gname = g.getAttribute('data-g'), any = 0;
      g.querySelectorAll('.item').forEach(function (it) {
        var ok = mode === 'all' || mode === gname ||
          (mode === 'vegan' && it.getAttribute('data-vegan') === '1') ||
          (mode === 'nutfree' && it.getAttribute('data-nuts') === '0');
        if (mode === 'drinks' || mode === 'chakna') ok = mode === gname;
        it.hidden = !ok; if (ok) { any++; shown++; }
      });
      g.hidden = !any;
    });
    document.getElementById('empty').hidden = shown > 0;
  });

  // Find us
  try {
    var t = C.today || {};
    setAll('today-place', t.place || 'Check our Instagram');
    setAll('today-when', t.when || '');
    setAll('updated', t.updated ? 'Updated ' + t.updated : '');
    var q = t.address || t.place || '';
    document.querySelectorAll('[data-c="maps"]').forEach(function (a) {
      if (!q) { a.hidden = true; return; }
      a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
      a.target = '_blank'; a.rel = 'noopener';
    });
    document.getElementById('week').innerHTML = (Array.isArray(C.thisWeek) ? C.thisWeek : [])
      .filter(function (w) { return w && w.place; })
      .map(function (w) { return '<li><span>' + esc(w.day) + '</span><span>' + esc(w.place) + '</span></li>'; }).join('');
  } catch (e) { warn(); }

  // About
  try {
    var ab = Array.isArray(C.about) ? C.about : [C.about];
    document.getElementById('about-text').innerHTML = ab.filter(Boolean).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    if (C.owner) {
      document.getElementById('about-text').innerHTML += '<div class="sig"><span class="sig-name">' + esc(C.owner) + '</span>' +
        (C.ownerTitle ? '<span class="sig-title">' + esc(C.ownerTitle) + '</span>' : '') + '</div>';
      var fo = document.getElementById('foot-owner');
      if (fo) { fo.textContent = 'Owned and run by ' + C.owner; fo.hidden = false; }
    }
  } catch (e) { warn(); }
})();
