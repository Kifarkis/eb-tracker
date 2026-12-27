(function () {
  var OFF = { sv: 'Stäng av tyngdkraften', en: 'Turn gravity off', da: 'Sluk tyngdekraften', nb: 'Slå av tyngdekraften' };
  var ON = { sv: 'Slå på tyngdkraften', en: 'Turn gravity on', da: 'Tænd tyngdekraften', nb: 'Slå på tyngdekraften' };
  var WHAT = '.sas-card, .box';
  var root = document.documentElement, on = false, sky = null, seen = null, grid = null, zero = 0, drift = 0, landing = 0;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function scene() {
    var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var stars = ['', '', ''];
    for (var i = 0; i < 150; i++) stars[i % 3] += '<circle cx="' + Math.round(rnd() * 1600) + '" cy="' + Math.round(rnd() * 1000) + '" r="' + (0.7 + rnd() * rnd() * 2.4).toFixed(1) + '" fill="' + ['#fff', '#cfd8ff', '#ffe9c9'][i % 5 % 3] + '"/>';
    sky = document.createElement('div');
    sky.className = 's-sky';
    sky.setAttribute('aria-hidden', 'true');
    sky.innerHTML = '<svg class="s-stars" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><g>' + stars.join('</g><g>') + '</g></svg>' +
      '<svg class="s-planet" viewBox="0 0 460 360"><defs><clipPath id="s-c"><circle cx="230" cy="180" r="118"/></clipPath></defs>' +
      '<g transform="rotate(-16 230 180)"><path d="M20 180a210 44 0 0 1 420 0" fill="none" stroke="#f2d3a4" stroke-width="13" opacity=".75"/>' +
      '<circle cx="230" cy="180" r="118" fill="#e58a5c"/><g clip-path="url(#s-c)"><path fill="#cf6f49" d="M90 120q140 34 280 0v26q-140 34-280 0zM90 196q140 34 280 0v34q-140 34-280 0z"/><path fill="#f3a877" d="M90 84q140 30 280 0v16q-140 30-280 0z"/><circle cx="296" cy="180" r="150" fill="none" stroke="#2a1140" stroke-width="110" opacity=".28"/></g>' +
      '<path d="M20 180a210 44 0 0 0 420 0" fill="none" stroke="#f2d3a4" stroke-width="13"/><path d="M44 184a186 32 0 0 0 372 0" fill="none" stroke="#b98a63" stroke-width="4"/></g></svg>' +
      '<svg class="s-moon" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="#d9d6ee"/><circle cx="28" cy="30" r="8" fill="#b9b4d8"/><circle cx="52" cy="48" r="11" fill="#b9b4d8"/><circle cx="34" cy="58" r="5" fill="#b9b4d8"/></svg>' +
      '<svg class="s-rocket" viewBox="0 0 120 70"><path fill="#ffb347" d="M26 27 2 35l24 8z"/><path fill="#ffe08a" d="M27 30 13 35l14 5z"/><path fill="#7b5cff" d="M34 22 24 6h18l18 16zM34 48 24 64h18l18-16z"/><path fill="#f5f2ff" d="M26 20h48c20 0 34 10 42 15-8 5-22 15-42 15H26z"/><circle cx="76" cy="35" r="7" fill="#3a2a8c"/></svg>';
    document.body.appendChild(sky);
  }

  function look(list) { list.forEach(function (el, i) { el.style.setProperty('--s', i % 6); seen.observe(el); }); }
  function push() {
    var far = Math.min(16, window.innerWidth / 40);
    document.querySelectorAll('.s-near').forEach(function (el) {
      el.style.transform = 'translate(' + Math.round((Math.random() * 2 - 1) * far) + 'px, ' + Math.round((Math.random() * 2 - 1) * 26) + 'px) rotate(' + ((Math.random() * 2 - 1) * 6).toFixed(1) + 'deg)';
    });
  }
  function still() { document.querySelectorAll('.sas-card, .box').forEach(function (el) { el.style.transform = ''; }); }
  function land() {
    clearTimeout(zero); clearInterval(drift); clearTimeout(landing);
    if (!root.classList.contains('s-zero')) return;
    zero = 0;
    root.classList.remove('s-zero');
    root.classList.add('s-land');
    still();
    landing = setTimeout(function () { root.classList.remove('s-land'); }, 900);
    window.sasFun('space', OFF, gravity);
  }
  function gravity() {
    if (root.classList.contains('s-zero')) { land(); return; }
    clearTimeout(landing);
    root.classList.remove('s-land');
    root.classList.add('s-zero');
    push();
    drift = setInterval(push, 3600);
    zero = setTimeout(land, 25000);
    window.sasFun('space', ON, gravity);
  }

  function check() {
    var now = root.getAttribute('data-theme') === 'space';
    if (now === on) return;
    on = now;
    if (on) {
      scene();
      if (calm || !window.IntersectionObserver) return;
      seen = new IntersectionObserver(function (list) { list.forEach(function (x) { x.target.classList.toggle('s-near', x.isIntersecting); if (!x.isIntersecting) x.target.style.transform = ''; }); }, { rootMargin: '60px' });
      look(document.querySelectorAll(WHAT));
      var cards = document.getElementById('shop-grid');
      if (cards) {
        grid = new MutationObserver(function (changes) { changes.forEach(function (c) { look([].filter.call(c.addedNodes, function (n) { return n.classList && n.classList.contains('sas-card'); })); }); });
        grid.observe(cards, { childList: true });
      }
    } else {
      land();
      clearTimeout(landing);
      root.classList.remove('s-land');
      sky.remove();
      if (seen) seen.disconnect();
      if (grid) grid.disconnect();
      seen = grid = null;
      document.querySelectorAll('.s-near').forEach(function (el) { el.classList.remove('s-near'); });
    }
  }
  new MutationObserver(check).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.sasFun) window.sasFun('space', OFF, gravity);
  check();
})();
