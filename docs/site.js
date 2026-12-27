(function () {
  var TEXT = {
    sv: { menu: 'Meny', country: 'Land', language: 'Språk', theme: 'Utseende', dark: 'Mörkt', light: 'Ljust', winter: 'Vinter', board: 'Avgångstavlan', space: 'Rymden', plain: 'Vanligt läge',
          home: 'Startsidan', now: 'Kampanjer just nu', all: 'Alla butiker', support: 'Stöd sidan', about: 'Om sidan', privacy: 'Integritet', rss: 'RSS-flöde', copied: 'Länk kopierad' },
    en: { menu: 'Menu', country: 'Country', language: 'Language', theme: 'Appearance', dark: 'Dark', light: 'Light', winter: 'Winter', board: 'Departure board', space: 'Space', plain: 'Normal look',
          home: 'Start page', now: 'Campaigns right now', all: 'All shops', support: 'Support the site', about: 'About', privacy: 'Privacy', rss: 'RSS feed', copied: 'Link copied' },
    da: { menu: 'Menu', country: 'Land', language: 'Sprog', theme: 'Udseende', dark: 'Mørkt', light: 'Lyst', winter: 'Vinter', board: 'Afgangstavlen', space: 'Rummet', plain: 'Almindelig visning',
          home: 'Forside', now: 'Kampagner lige nu', all: 'Alle butikker', support: 'Støt siden', about: 'Om siden', privacy: 'Privatliv', rss: 'RSS-feed', copied: 'Link kopieret' },
    nb: { menu: 'Meny', country: 'Land', language: 'Språk', theme: 'Utseende', dark: 'Mørkt', light: 'Lyst', winter: 'Vinter', board: 'Avgangstavlen', space: 'Rommet', plain: 'Vanlig visning',
          home: 'Forsiden', now: 'Kampanjer akkurat nå', all: 'Alle butikker', support: 'Støtt siden', about: 'Om siden', privacy: 'Personvern', rss: 'RSS-feed', copied: 'Lenke kopiert' }
  };
  var LANGUAGES = { sv: 'Svenska', en: 'English', da: 'Dansk', nb: 'Norsk' };
  var root = document.documentElement;
  var box = document.getElementById('menu');
  var btn = document.getElementById('menu-btn');
  var panel = null;

  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  var THEMES = ['dark', 'light', 'winter', 'board', 'space'];
  var EXTRA = ['winter', 'board', 'space'];
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function device() { return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function theme() {
    var t = root.getAttribute('data-theme');
    return THEMES.indexOf(t) !== -1 ? t : device();
  }
  function files(name) {
    if (document.querySelector('script[src="/' + name + '.js"]')) return;
    var css = document.createElement('link'), js = document.createElement('script');
    css.rel = 'stylesheet';
    css.href = '/' + name + '.css';
    js.src = '/' + name + '.js';
    document.head.appendChild(css);
    document.head.appendChild(js);
  }
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    save('sas-theme', t);
    if (EXTRA.indexOf(t) !== -1) files(t);
    buttons();
  }

  var FUN = {}, act = null, plain = null;
  window.sasFun = function (name, words, run) { FUN[name] = { words: words, run: run }; buttons(); };
  function buttons() {
    var box = document.getElementById('sas-fun'), t = theme();
    if (!box || !page) return;
    if (!plain) {
      act = document.createElement('button');
      act.className = 'act';
      act.addEventListener('click', function () { FUN[theme()].run(); });
      plain = document.createElement('button');
      plain.className = 'plain';
      plain.addEventListener('click', function () { setTheme(device()); btn.focus(); });
      act.type = plain.type = 'button';
    }
    if (EXTRA.indexOf(t) === -1) { box.textContent = ''; return; }
    if (FUN[t] && !calm) {
      act.textContent = FUN[t].words[page.lang()] || FUN[t].words.en;
      if (act.parentNode !== box) box.insertBefore(act, box.firstChild);
    } else if (act.parentNode) act.remove();
    plain.textContent = (TEXT[page.lang()] || TEXT.en).plain;
    if (plain.parentNode !== box) box.appendChild(plain);
  }

  function season() {
    var t = theme();
    if (EXTRA.indexOf(t) !== -1) { files(t); return; }
    var now = new Date(), month = now.getMonth(), own = document.referrer.indexOf(window.location.origin + '/') === 0;
    if (own || calm || !(month === 11 || (month === 0 && now.getDate() <= 6))) return;
    window.sasCalmSnow = true;
    if (document.readyState === 'complete') files('winter'); else window.addEventListener('load', function () { files('winter'); });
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
    var asked = (/[?&]l=(sv|da|nb|en)(&|$)/.exec(window.location.search) || [])[1];
    var wanted = asked || load('sas-lang') || (own ? '' : { da: 'da', nb: 'nb', nn: 'nb', no: 'nb', fi: 'en' }[browser] || 'sv');
    var current = available.indexOf(wanted) !== -1 ? wanted : own ? available[0] : 'en';
    var country = own || load('sas-country') || { da: 'DK', nb: 'NO', nn: 'NO', no: 'NO', fi: 'FI' }[browser] || 'SE';

    function apply() {
      document.querySelectorAll('#sv, #en, #da, #nb, [id$="-sv"], [id$="-en"], [id$="-da"], [id$="-nb"]').forEach(function (el) {
        var l = el.id.slice(-2), group = el.id.slice(0, -2);
        el.style.display = l === (document.getElementById(group + current) ? current : 'en') ? '' : 'none';
      });
      root.lang = current;
      var title = document.getElementById(current).getAttribute('data-title');
      if (title) document.title = title;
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
    buttons();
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
    panel.appendChild(group(x.theme, THEMES.map(function (t) { return [t, x[t]]; }), theme(), function (t) {
      setTheme(t);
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

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-share]');
    if (!b) return;
    var canonical = document.querySelector('link[rel="canonical"]');
    var first = document.querySelector('article');
    var url = (canonical ? canonical.href : window.location.href.split(/[?#]/)[0]) + (first && first.id !== page.lang() ? '?l=' + page.lang() : '');
    if (navigator.share) { navigator.share({ title: document.title, url: url }).catch(function () {}); return; }
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(url).then(function () {
      var text = b.textContent;
      b.textContent = (TEXT[page.lang()] || TEXT.en).copied;
      setTimeout(function () { b.textContent = text; }, 1800);
    }, function () {});
  });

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
