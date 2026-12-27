(function () {
  var HAT = '<g class="w-hat"><path fill="#e63950" d="M8 17C16-6 40-12 62 6 50 2 46 6 52 17z"/><path fill="#c92a42" d="M34-2c10-2 20 1 28 8-8-2-12 0-11 6z" opacity=".6"/><rect x="3" y="12" width="54" height="11" rx="5.5" fill="#fff"/><circle cx="62" cy="8" r="7" fill="#fff"/></g>';
  var STORM = { sv: '\u2744 Snöstorm', en: '\u2744 Snowstorm', da: '\u2744 Snestorm', nb: '\u2744 Snøstorm' };
  var root = document.documentElement;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var svg = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };
  root.style.setProperty('--w-cap', svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 30"><path fill="#bfe0f8" d="M0.0 4.2C21.4 4.2 21.4 6.3 42.9 6.3C64.3 6.3 64.3 5.1 85.7 5.1C107.1 5.1 107.1 6.7 128.6 6.7C150.0 6.7 150.0 6.9 171.4 6.9C192.9 6.9 192.9 3.0 214.3 3.0C235.7 3.0 235.7 2.6 257.1 2.6C278.6 2.6 278.6 4.2 300.0 4.2L300 15.4C288.5 15.4 288.5 16.3 276.9 16.3C265.4 16.3 265.4 24.0 253.8 24.0C242.3 24.0 242.3 13.7 230.8 13.7C219.2 13.7 219.2 25.0 207.7 25.0C196.2 25.0 196.2 15.7 184.6 15.7C173.1 15.7 173.1 22.8 161.5 22.8C150.0 22.8 150.0 17.1 138.5 17.1C126.9 17.1 126.9 24.5 115.4 24.5C103.8 24.5 103.8 13.5 92.3 13.5C80.8 13.5 80.8 26.0 69.2 26.0C57.7 26.0 57.7 14.1 46.2 14.1C34.6 14.1 34.6 24.0 23.1 24.0C11.5 24.0 11.5 15.4 0.0 15.4Z"/><path fill="#fff" d="M0.0 4.2C21.4 4.2 21.4 6.3 42.9 6.3C64.3 6.3 64.3 5.1 85.7 5.1C107.1 5.1 107.1 6.7 128.6 6.7C150.0 6.7 150.0 6.9 171.4 6.9C192.9 6.9 192.9 3.0 214.3 3.0C235.7 3.0 235.7 2.6 257.1 2.6C278.6 2.6 278.6 4.2 300.0 4.2L300 11.9C288.5 11.9 288.5 12.8 276.9 12.8C265.4 12.8 265.4 20.5 253.8 20.5C242.3 20.5 242.3 10.2 230.8 10.2C219.2 10.2 219.2 21.5 207.7 21.5C196.2 21.5 196.2 12.2 184.6 12.2C173.1 12.2 173.1 19.3 161.5 19.3C150.0 19.3 150.0 13.6 138.5 13.6C126.9 13.6 126.9 21.0 115.4 21.0C103.8 21.0 103.8 10.0 92.3 10.0C80.8 10.0 80.8 22.5 69.2 22.5C57.7 22.5 57.7 10.6 46.2 10.6C34.6 10.6 34.6 20.5 23.1 20.5C11.5 20.5 11.5 11.9 0.0 11.9Z"/></svg>'));
  root.style.setProperty('--w-ice', svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 34"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#c9ecff" stop-opacity=".92"/><stop offset="1" stop-color="#8fd8ff" stop-opacity=".35"/></linearGradient></defs><path fill="url(#g)" d="M0 0h360v5c-5 0-6 2-8 2l-4 17-4-17c-6 0-8-2-14-1l-3 10-3-10-14 1-5 25-5-24c-9-3-14 0-20-1l-3 12-4-12c-8-2-13 1-20 0l-4 19-4-19-15-1-3 8-3-8c-9 0-12 3-19 2l-5 24-5-24c-7-1-10-3-17-2l-3 13-4-13-16 1-4 16-4-16c-8 0-11-3-19-2l-3 9-3-9c-9 0-12 2-18 2l-5 22-5-22c-7-1-11-2-17-1l-3 11-3-11C15 5 8 5 0 5z"/></svg>'));

  function sprite(kind, tint) {
    var c = document.createElement('canvas'); c.width = c.height = 48; var x = c.getContext('2d');
    x.translate(24, 24);
    if (kind) {
      x.strokeStyle = tint; x.lineWidth = 2.6; x.lineCap = 'round';
      for (var i = 0; i < 6; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -20); x.moveTo(0, -9); x.lineTo(-6, -15); x.moveTo(0, -9); x.lineTo(6, -15); x.moveTo(0, -15); x.lineTo(-4, -19); x.moveTo(0, -15); x.lineTo(4, -19); x.stroke(); }
    } else {
      var g = x.createRadialGradient(0, 0, 0, 0, 0, 22); g.addColorStop(0, tint); g.addColorStop(0.45, tint); g.addColorStop(1, tint === '#fff' ? 'rgba(255,255,255,0)' : 'rgba(143,180,220,0)');
      x.fillStyle = g; x.fillRect(-24, -24, 48, 48);
    }
    return c;
  }
  var codes = [], soft, star, sky, canvas, ctx, W, H, flakes, pile, frame = 0, last = 0, wind = 0, gust = 0, storm = 0, bits = [], running = false, wild = false, chosen = false, left = 0;

  function flake(any) {
    var z = Math.random(), big = Math.random() < 0.09;
    return { x: Math.random() * (W + 200) - 100, y: any ? Math.random() * H : -30, z: z, r: big ? 9 + Math.random() * 10 : 2 + z * 5.5, v: 26 + z * 62 + (big ? 10 : 0), a: Math.random() * 6.3, s: big, w: 0.6 + Math.random() };
  }
  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    var n = Math.min(wild && chosen ? 170 : wild ? 90 : 60, Math.round(W * H / (wild && chosen ? 6800 : wild ? 11000 : 16000))); flakes = []; while (n--) flakes.push(flake(true));
    pile = new Float32Array(Math.ceil(W / 8) + 2);
  }
  function draw(now) {
    if (!running) return;
    if (now - last < 30) { frame = requestAnimationFrame(draw); return; }
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    if (!wild || !chosen) { left -= dt; if (left <= 0) { if (wild) { rest(); return; } stop(); return; } }
    var fade = wild && chosen ? 1 : Math.min(1, left / 3);
    storm = Math.max(0, storm - dt); gust += ((storm ? 430 : 0) + wind - gust) * Math.min(1, dt * 2.4); wind *= Math.pow(0.12, dt);
    root.classList.toggle('w-shake', storm > 0.6 && !calm);
    ctx.clearRect(0, 0, W, H);
    var extra = storm ? 3 : 1;
    for (var k = 0; k < extra; k++) for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      if (!k) {
        f.a += dt * f.w; f.y += f.v * (storm ? 2.1 : 1) * dt; f.x += (Math.sin(f.a) * 16 + 8 + gust * (0.35 + f.z)) * dt;
        var col = Math.max(0, Math.min(pile.length - 1, (f.x / 8) | 0));
        if (f.y > H - pile[col] + 2) { if (wild && pile[col] < 34) { pile[col] += f.r * 0.16; if (col) pile[col - 1] += f.r * 0.07; if (col < pile.length - 1) pile[col + 1] += f.r * 0.07; } flakes[i] = f = flake(false); }
        if (f.x > W + 110) f.x = -90; if (f.x < -110) f.x = W + 90;
      }
      var y = f.y, x = f.x; if (k) { x = (x + k * 347) % (W + 60); y = (y + k * 211) % H; }
      ctx.globalAlpha = (f.s ? 0.55 : 0.3 + f.z * 0.45) * fade;
      if (f.s) { ctx.save(); ctx.translate(x, y); ctx.rotate(f.a * 0.5); ctx.drawImage(star, -f.r, -f.r, f.r * 2, f.r * 2); ctx.restore(); }
      else ctx.drawImage(soft, x - f.r, y - f.r, f.r * 2, f.r * 2);
    }
    ctx.globalAlpha = 1;
    for (var b = bits.length - 1; b >= 0; b--) {
      var p = bits[b]; p.t -= dt; if (p.t <= 0) { bits.splice(b, 1); continue; }
      p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = Math.min(1, p.t * 2.2); ctx.drawImage(soft, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
    if (wild) ground();
    for (var q = 0; q < codes.length; q++) { var b2 = codes[q].getBoundingClientRect(); if (b2.width) ctx.clearRect(b2.left, b2.top, b2.width, b2.height); }
    frame = requestAnimationFrame(draw);
  }
  function ground() {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (var c = 0; c < pile.length; c++) { if (c && c < pile.length - 1) pile[c] += ((pile[c - 1] + pile[c + 1]) / 2 - pile[c]) * 0.06; ctx.lineTo(c * 8, H - pile[c]); }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = 'rgba(246,251,255,.96)'; ctx.fill();
  }
  function rest() { halt(); root.classList.remove('w-shake'); ctx.clearRect(0, 0, W, H); ground(); }
  function blizzard() { storm = 6; left = Math.max(left, 25); go(); }
  function go() { if (running || document.hidden || !canvas) return; running = true; last = performance.now(); frame = requestAnimationFrame(draw); }
  function halt() { running = false; cancelAnimationFrame(frame); }
  function splash(e) {
    if (!running || !wild) return;
    for (var i = 0; i < 26; i++) { var a = Math.random() * 6.3, v = 60 + Math.random() * 260; bits.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130, r: 3 + Math.random() * 8, t: 0.7 + Math.random() * 0.6 }); }
  }
  function blow(e) { if (e.pointerType === 'mouse' && e.movementX) wind = Math.max(-260, Math.min(260, wind + e.movementX * 1.6)); }

  function start() {
    if (canvas || sky) return;
    codes = document.querySelectorAll('.qr');
    if (wild) { scene(); extras(); }
    if (calm) return;
    var theme = root.getAttribute('data-theme');
    var light = theme === 'light' || (theme !== 'dark' && !(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches));
    var tint = !wild && light ? '#8fb4dc' : '#fff';
    canvas = document.createElement('canvas'); canvas.className = 'w-snow'; canvas.setAttribute('aria-hidden', 'true'); ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) { canvas = null; return; }
    soft = sprite(0, tint); star = sprite(1, tint);
    document.body.appendChild(canvas); size(); go();
  }
  function extras() {
    if (new Date().getMonth() === 11) document.querySelectorAll('.sas-mark').forEach(function (m) { m.insertAdjacentHTML('beforeend', HAT); });
  }
  function scene() {
    sky = document.createElement('div'); sky.className = 'w-sky'; sky.setAttribute('aria-hidden', 'true');
    var trees = '', far = '', x;
    var spruce = function (x, h, c, s) { var w = h * 0.42, y = 300 - h, o = '<path fill="' + c + '" d="M' + x + ' ' + y; for (var i = 1; i <= 4; i++) o += 'L' + (x + w * i / 8) + ' ' + (y + h * i / 4.4) + 'L' + (x + w * i / 14) + ' ' + (y + h * i / 4.4 - h * 0.03); o += 'V300H' + (x - w * 0.28); for (i = 4; i >= 1; i--) o += 'L' + (x - w * i / 14) + ' ' + (y + h * i / 4.4 - h * 0.03) + 'L' + (x - w * i / 8) + ' ' + (y + h * i / 4.4); return o + 'Z"/>' + (s ? '<path fill="#e9f6ff" opacity=".85" d="M' + x + ' ' + y + 'l' + w * 0.13 + ' ' + h * 0.17 + 'q' + -w * 0.06 + ' ' + -h * 0.03 + ' ' + -w * 0.13 + ' ' + h * 0.02 + 't' + -w * 0.13 + ' ' + -h * 0.02 + 'z"/>' : ''); };
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (x = -10; x < 1610; x += 26 + rnd() * 26) far += spruce(x, 70 + rnd() * 70, '#123a63', false);
    for (x = 10; x < 1600; x += 58 + rnd() * 90) trees += spruce(x, 95 + rnd() * 120, '#0a2748', true);
    sky.innerHTML = '<div class="w-aurora"><i></i><i></i></div>' +
      '<svg class="w-plane" viewBox="0 0 190 40"><path d="M0 26 118 21" stroke="#fff" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" opacity=".7"/><g transform="translate(150 20) rotate(94) scale(.62) translate(-32 -31)"><path fill="#eaf7ff" d="M32 5C34.5 5 36 8 36 12L36 24L58 35L58 40L36 34L36 47L43 52L43 56L32 53L21 56L21 52L28 47L28 34L6 40L6 35L28 24L28 12C28 8 29.5 5 32 5Z"/></g></svg>' +
      '<svg class="w-land" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice"><path fill="#1c4d80" d="M0 170 180 70l90 60 160-110 190 140 130-70 170 90 200-130 180 120 120-60 180 90v120H0z"/><path fill="#dff1ff" opacity=".75" d="m180 70-52 29 30 4 22-10 26 14 22-6zM430 20l-62 43 36 5 26-14 34 18 22-14zM1120 50l-58 38 34 6 24-14 32 18 24-12z"/>' + far + '<path fill="#0d3157" d="M0 262q200-34 420-10t420-6 400 8 360-12v58H0z"/>' + trees + '<path fill="#e4f3ff" d="M0 284q220-22 460-6t430-6 390 6 320-8v30H0z"/></svg>';
    document.body.appendChild(sky);
  }
  function stop() { halt(); storm = 0; bits = []; root.classList.remove('w-shake'); [sky, canvas].forEach(function (el) { if (el) el.remove(); }); sky = canvas = null; document.querySelectorAll('.w-hat').forEach(function (h) { h.remove(); }); }
  window.addEventListener('resize', function () { if (canvas && (Math.abs(window.innerWidth - W) > 2 || Math.abs(window.innerHeight - H) > 160)) { size(); if (!running && wild) rest(); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else if (left > 0 || chosen) go(); });
  document.addEventListener('pointerdown', splash, { passive: true });
  document.addEventListener('pointermove', blow, { passive: true });
  function check() {
    var now = root.getAttribute('data-theme') === 'winter';
    var had = chosen;
    try { chosen = localStorage.getItem('sas-theme') === 'winter'; } catch (e) { chosen = false; }
    if (now === wild && (canvas || sky)) { if (chosen && canvas && !had) { size(); go(); } return; }
    stop(); wild = now; left = wild ? 40 : 14;
    if (wild || window.sasCalmSnow) { window.sasCalmSnow = false; start(); }
  }
  new MutationObserver(function () { check(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });
  if (window.sasFun) window.sasFun('winter', STORM, blizzard);
  check();
})();
