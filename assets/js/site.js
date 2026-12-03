/* Bhuvee — Events & Décor · progressive enhancements (vanilla JS, no dependencies) */
(function () {
  var q = function (s, el) { return (el || document).querySelector(s); };
  var qa = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* mobile menu */
  var menuBtn = q('.menu-btn'), nav = q('#nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    qa('a', nav).forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* portfolio filters */
  qa('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      qa('.filter').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var f = btn.getAttribute('data-filter');
      qa('.pf').forEach(function (card) { card.hidden = !(f === 'all' || card.getAttribute('data-cat') === f); });
    });
  });

  /* budget estimator: per-guest planning rates (CAD) x style level, split by typical category shares */
  var RATE = { wedding: 190, birthday: 75, corporate: 120 };
  var TIER = { essential: 0.75, signature: 1, luxe: 1.45 };
  var NOUN = { wedding: 'wedding', birthday: 'birthday party', corporate: 'corporate event' };
  var SPLIT = {
    wedding: [['Venue & catering', 44], ['Décor & florals', 16], ['Photo & video', 11], ['Attire & beauty', 9], ['Contingency', 8], ['Entertainment', 7], ['Stationery & favours', 5]],
    birthday: [['Venue & food', 45], ['Décor & balloons', 20], ['Entertainment', 12], ['Cake & desserts', 9], ['Photo & video', 7], ['Contingency', 4], ['Favours & invitations', 3]],
    corporate: [['Venue & catering', 46], ['Stage, AV & lighting', 18], ['Décor & branding', 12], ['Speakers & entertainment', 8], ['Photo & video', 6], ['Contingency', 6], ['Print & signage', 4]]
  };
  var money = function (v) { return '$' + Math.round(v).toLocaleString('en-CA'); };
  var r500 = function (v) { return Math.round(v / 500) * 500; };
  var esc = function (s) { return s.split('&').join('&amp;'); };
  var guests = q('#guests');
  var type = 'wedding', tier = 'signature';

  function renderPlanner() {
    if (!guests) return;
    var g = Number(guests.value);
    var min = Number(guests.min), max = Number(guests.max);
    q('#guests-out').textContent = g;
    guests.style.setProperty('--p', ((g - min) / (max - min) * 100).toFixed(1) + '%');
    var total = r500(g * RATE[type] * TIER[tier]);
    q('#est-total').textContent = money(total);
    q('#est-range').textContent = money(r500(total * 0.88)) + ' – ' + money(r500(total * 1.12));
    q('#chart-title').textContent = 'Where a ' + g + '-guest ' + NOUN[type] + ' budget goes';
    var split = SPLIT[type], top = split[0][1];
    q('#bars').innerHTML = split.map(function (row) {
      var name = row[0], pct = row[1], amt = money(total * pct / 100);
      return '<li class="bar" title="' + esc(name) + ': ' + amt + ' (' + pct + '%)"><span>' + esc(name) + '</span>' +
        '<span class="bar__val num">' + amt + '<em>' + pct + '%</em></span>' +
        '<span class="bar__track"><span class="bar__fill" style="--w:' + (pct / top * 100).toFixed(1) + '%"></span></span></li>';
    }).join('');
  }
  qa('[data-type]').forEach(function (b) {
    b.addEventListener('click', function () {
      type = b.getAttribute('data-type');
      qa('[data-type]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderPlanner();
    });
  });
  qa('[data-tier]').forEach(function (b) {
    b.addEventListener('click', function () {
      tier = b.getAttribute('data-tier');
      qa('[data-tier]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderPlanner();
    });
  });
  if (guests) guests.addEventListener('input', renderPlanner);

  /* enquiry form (static site: connect to Formspree, Netlify Forms or your CRM on launch) */
  var form = q('#enquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('is-sent');
      var done = q('.form__done', form);
      if (done && done.scrollIntoView) done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
})();
