(function () {
  var TEXT = {
    sv: { menu: 'Meny', country: 'Land', language: 'Språk', theme: 'Utseende', dark: 'Mörkt', light: 'Ljust', winter: 'Vinter',
          home: 'Startsidan', now: 'Kampanjer just nu', all: 'Alla butiker', support: 'Stöd sidan', about: 'Om sidan', privacy: 'Integritet', rss: 'RSS-flöde' },
    en: { menu: 'Menu', country: 'Country', language: 'Language', theme: 'Appearance', dark: 'Dark', light: 'Light', winter: 'Winter',
          home: 'Start page', now: 'Campaigns right now', all: 'All shops', support: 'Support the site', about: 'About', privacy: 'Privacy', rss: 'RSS feed' },
    da: { menu: 'Menu', country: 'Land', language: 'Sprog', theme: 'Udseende', dark: 'Mørkt', light: 'Lyst', winter: 'Vinter',
          home: 'Forside', now: 'Kampagner lige nu', all: 'Alle butikker', support: 'Støt siden', about: 'Om siden', privacy: 'Privatliv', rss: 'RSS-feed' },
    nb: { menu: 'Meny', country: 'Land', language: 'Språk', theme: 'Utseende', dark: 'Mørkt', light: 'Lyst', winter: 'Vinter',
          home: 'Forsiden', now: 'Kampanjer akkurat nå', all: 'Alle butikker', support: 'Støtt siden', about: 'Om siden', privacy: 'Personvern', rss: 'RSS-feed' }
  };
  var LANGUAGES = { sv: 'Svenska', en: 'English', da: 'Dansk', nb: 'Norsk' };
  var root = document.documentElement;
  var box = document.getElementById('menu');
  var btn = document.getElementById('menu-btn');
  var panel = null;

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  function theme() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light' || t === 'winter') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function snow() {
    if (document.querySelector('script[src="/winter.js"]')) return;
    var css = document.createElement('link'), js = document.createElement('script');
    css.rel = 'stylesheet';
    css.href = '/winter.css';
    js.src = '/winter.js';
    document.head.appendChild(css);
    document.head.appendChild(js);
  }
  function season() {
    if (theme() === 'winter') { snow(); return; }
    var now = new Date(), month = now.getMonth(), own = document.referrer.indexOf(window.location.origin + '/') === 0;
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (own || calm || !(month === 11 || (month === 0 && now.getDate() <= 6))) return;
    window.sasCalmSnow = true;
    if (document.readyState === 'complete') snow(); else window.addEventListener('load', snow);
  }

  function textPage() {
    var countries = [
      { code: 'SE', local_lang: 'sv', name: 'Sverige', languages: ['sv', 'en'] },
      { code: 'DK', local_lang: 'da', name: 'Danmark', languages: ['da', 'en'] },
      { code: 'NO', local_lang: 'nb', name: 'Norge', languages: ['nb', 'en'] },
      { code: 'FI', local_lang: 'en', name: 'Suomi', languages: ['en'] }
    ];
    var available = ['sv', 'da', 'nb', 'en'].filter(function (l) { return document.getElementById(l); });
    var browser = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
    var own = root.getAttribute('data-country');
    var wanted = load('sas-lang') || { da: 'da', nb: 'nb', nn: 'nb', no: 'nb', fi: 'en' }[browser] || 'sv';
    var current = available.indexOf(wanted) !== -1 ? wanted : (available.indexOf('en') !== -1 ? 'en' : available[0]);
    var country = own || load('sas-country') || { da: 'DK', nb: 'NO', nn: 'NO', no: 'NO', fi: 'FI' }[browser] || 'SE';

    function apply() {
      document.querySelectorAll('#sv, #en, #da, #nb, [id$="-sv"], [id$="-en"], [id$="-da"], [id$="-nb"]').forEach(function (el) {
        var l = el.id.slice(-2), group = el.id.slice(0, -2);
        el.style.display = l === (document.getElementById(group + current) ? current : 'en') ? '' : 'none';
      });
      root.lang = current;
    }
    apply();
    return {
      text: true,
      countries: function () { return countries; },
      country: function () { return country; },
      languages: function () { return available; },
      lang: function () { return current; },
      feed: function () {
        return '/feed-' + (countries.some(function (c) { return c.code === country; }) ? country : 'SE').toLowerCase() + '.xml';
      },
      setCountry: function (code) {
        var c = countries.filter(function (x) { return x.code === code; })[0];
        var l = c.languages.indexOf(current) !== -1 ? current : c.local_lang;
        save('sas-country', code);
        save('sas-lang', l);
        var same = own && document.querySelector('link[rel="alternate"][hreflang$="-' + code + '"]');
        window.location.href = same ? same.getAttribute('href').replace(/^https:\/\/[^/]+/, '') : '/?c=' + code + '&l=' + l;
      },
      setLang: function (l) { current = l; save('sas-lang', l); apply(); label(); }
    };
  }

  function label() {
    document.getElementById('menu-country').textContent = page.country();
    btn.setAttribute('aria-label', (TEXT[page.lang()] || TEXT.en).menu + ' (' + page.country() + ')');
  }

  var STYLE = '.sas-menu-panel{position:absolute;right:0;top:calc(100% + 8px);z-index:60;box-sizing:border-box;width:300px;max-width:calc(100vw - 28px);max-height:calc(100vh - 90px);overflow-y:auto;padding:14px;background:var(--surface);color:var(--text);border:.5px solid var(--border-strong);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.28);font-size:14px;line-height:1.4;text-align:left}' +
    '.sas-menu-head{margin:0 0 8px;font-size:12px;color:var(--text-muted)}' +
    '.sas-menu-row{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}' +
    '.sas-menu-opt{font:inherit;padding:8px 13px;border:.5px solid var(--border-strong);border-radius:999px;background:none;color:var(--text);cursor:pointer}' +
    '.sas-menu-opt[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--bg)}' +
    '.sas-menu-links{margin:0 -4px;padding-top:6px;border-top:.5px solid var(--border)}' +
    '.sas-menu-links a{display:block;padding:10px 8px;border-radius:8px;color:var(--text);text-decoration:none}' +
    '.sas-menu-links a:hover{background:var(--bg);text-decoration:none}' +
    '.sas-menu-links a[aria-current]{color:var(--text-muted)}';

  function group(title, options, current, pick) {
    var wrap = document.createElement('div');
    var head = document.createElement('div');
    var row = document.createElement('div');
    head.className = 'sas-menu-head';
    head.textContent = title;
    row.className = 'sas-menu-row';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', title);
    options.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sas-menu-opt';
      b.dataset.value = o[0];
      b.textContent = o[1];
      b.setAttribute('aria-pressed', o[0] === current ? 'true' : 'false');
      b.addEventListener('click', function () { pick(o[0]); });
      row.appendChild(b);
    });
    wrap.appendChild(head);
    wrap.appendChild(row);
    return wrap;
  }

  function fill() {
    var x = TEXT[page.lang()] || TEXT.en;
    panel.innerHTML = '';
    panel.appendChild(group(x.country, page.countries().map(function (c) { return [c.code, c.name]; }), page.country(),
      function (code) { close(true); if (code !== page.country() || page.text) page.setCountry(code); label(); }));
    if (page.languages().length > 1) {
      panel.appendChild(group(x.language, page.languages().map(function (l) { return [l, LANGUAGES[l] || l]; }), page.lang(),
        function (l) { close(true); if (l !== page.lang()) page.setLang(l); label(); }));
    }
    panel.appendChild(group(x.theme, [['dark', x.dark], ['light', x.light], ['winter', x.winter]], theme(), function (t) {
      root.setAttribute('data-theme', t);
      save('sas-theme', t);
      if (t === 'winter') snow();
      fill();
      panel.querySelector('[data-value="' + t + '"]').focus();
    }));
    var links = document.createElement('div');
    var here = window.location.pathname, cc = page.country();
    var names = { SE: 'kampanjer', DK: 'kampagner', NO: 'kampanjer', FI: 'campaigns' };
    var all = '/' + (names[cc] ? cc : 'SE').toLowerCase() + '/';
    links.className = 'sas-menu-links';
    [['/', page.text ? x.home : ''], [all + (names[cc] || names.SE) + '.html', x.now], [all, x.all], ['/stod.html', x.support], ['/about.html', x.about], ['/privacy.html', x.privacy], ['/' + page.feed().replace(/^\//, ''), x.rss]].forEach(function (l) {
      if (!l[1]) return;
      var a = document.createElement('a');
      a.href = l[0];
      a.textContent = l[1];
      if (l[0] === here) a.setAttribute('aria-current', 'page');
      links.appendChild(a);
    });
    panel.appendChild(links);
  }

  function open() {
    if (!panel) {
      var style = document.createElement('style');
      style.textContent = STYLE;
      document.head.appendChild(style);
      panel = document.createElement('div');
      panel.className = 'sas-menu-panel';
      panel.id = 'menu-panel';
      box.appendChild(panel);
    }
    fill();
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }
  function close(focus) {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focus) btn.focus();
  }

  var page = window.sasMenu || textPage();
  page.label = label;
  label();
  season();
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  btn.addEventListener('click', function () { if (panel && !panel.hidden) close(); else open(); });
  document.addEventListener('click', function (e) {
    if (!panel || panel.hidden || box.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
})();
