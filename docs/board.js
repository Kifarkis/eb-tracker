(function () {
  var WORDS = { sv: '\u2708 Ny avgång', en: '\u2708 Next departure', da: '\u2708 Ny afgang', nb: '\u2708 Ny avgang' };
  var WHAT = '.sas-card-name, .sas-points-main, .sas-points-main-everyday, .hero h1, .big strong';
  var LETTERS = 'ABCDEFGHIJKLMNOPRSTUVXYZÅÄÖ0123456789';
  var PLANE = '<svg viewBox="0 0 64 64" aria-hidden="true"><path transform="rotate(90 32 31)" fill="#ffd84a" d="M32 5C34.5 5 36 8 36 12L36 24L58 35L58 40L36 34L36 47L43 52L43 56L32 53L21 56L21 52L28 47L28 34L6 40L6 35L28 24L28 12C28 8 29.5 5 32 5Z"/></svg>';
  var root = document.documentElement, on = false, back = null, timer = 0, watch = null;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function flaps(el) {
    if (el.querySelector('.b-tiles') || !el.textContent.trim()) return;
    var text = document.createElement('span'), tiles = document.createElement('span'), n = 0;
    text.className = 'b-text';
    while (el.firstChild) text.appendChild(el.firstChild);
    tiles.className = 'b-tiles in';
    tiles.setAttribute('aria-hidden', 'true');
    text.textContent.trim().split(/\s+/).forEach(function (word) {
      var w = document.createElement('span');
      Array.from(word).forEach(function (letter) {
        var i = document.createElement('i');
        i.textContent = letter;
        i.style.setProperty('--n', n++);
        w.appendChild(i);
      });
      tiles.appendChild(w);
    });
    el.appendChild(text);
    el.appendChild(tiles);
  }
  function unflap(el) {
    var text = el.querySelector('.b-text'), tiles = el.querySelector('.b-tiles');
    if (!text) return;
    tiles.remove();
    while (text.firstChild) el.insertBefore(text.firstChild, text);
    text.remove();
  }
  function all(run) { document.querySelectorAll(WHAT).forEach(run); }

  function depart() {
    settle();
    var list = [], step = 0, most = 0;
    document.querySelectorAll('.b-tiles').forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight || !r.width) return;
      t.querySelectorAll('i').forEach(function (i, n) { list.push({ el: i, own: i.textContent, stop: 8 + n * 1.3 + Math.random() * 6 }); most = Math.max(most, 15 + n * 1.3); });
    });
    var plane = document.createElement('div');
    plane.className = 'b-plane';
    plane.innerHTML = PLANE;
    plane.addEventListener('animationend', function () { plane.remove(); });
    document.body.appendChild(plane);
    pending = list;
    timer = setInterval(function () {
      step++;
      list.forEach(function (x) {
        if (step >= x.stop) { if (x.own !== null) { x.el.textContent = x.own; x.own = null; } } else x.el.textContent = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      });
      if (step > most) settle();
    }, 55);
  }
  var pending = [];
  function settle() {
    clearInterval(timer);
    pending.forEach(function (x) { if (x.own !== null) x.el.textContent = x.own; });
    pending = [];
  }

  function check() {
    var now = root.getAttribute('data-theme') === 'board';
    if (now === on) return;
    on = now;
    settle();
    if (on) {
      back = document.createElement('div');
      back.className = 'b-back';
      document.body.appendChild(back);
      all(flaps);
      var grid = document.getElementById('shop-grid');
      if (grid) {
        watch = new MutationObserver(function (changes) {
          changes.forEach(function (c) { c.addedNodes.forEach(function (n) { if (n.querySelectorAll) n.querySelectorAll(WHAT).forEach(flaps); }); });
        });
        watch.observe(grid, { childList: true });
      }
    } else {
      if (watch) watch.disconnect();
      watch = null;
      back.remove();
      document.querySelectorAll('.b-plane').forEach(function (p) { p.remove(); });
      all(unflap);
    }
  }
  new MutationObserver(check).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.sasFun) window.sasFun('board', WORDS, depart);
  check();
})();
