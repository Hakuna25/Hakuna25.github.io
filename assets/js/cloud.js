// A soft cloud that drifts after the mouse, behind the page content.
// Skipped on touch screens and when the visitor prefers reduced motion.
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas'), c = canvas.getContext('2d');
  canvas.className = 'cloud'; canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  // One blurry round puff per colour, drawn once and reused
  function sprite(rgb) {
    var s = document.createElement('canvas'), x = s.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    s.width = s.height = 128;
    [[0, 1], [0.45, 0.85], [0.7, 0.4], [1, 0]].forEach(function (p) { g.addColorStop(p[0], 'rgba(' + rgb + ',' + p[1] + ')'); });
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return s;
  }
  var themes = {
    light: { shade: sprite('176,208,246'), top: sprite('226,239,254'), a: 0.75 },
    dark: { shade: sprite('48,66,106'), top: sprite('84,106,156'), a: 0.6 }
  };
  // Offset, radius and how quickly each puff catches up: a flat base with a bumpy top
  var puffs = [[-62, 14, 34, 0.07], [-30, 10, 44, 0.1], [6, 8, 50, 0.13], [42, 12, 42, 0.09], [72, 17, 29, 0.06], [-26, -18, 36, 0.09], [16, -26, 42, 0.11], [48, -10, 32, 0.08]]
    .map(function (p, i) { return { dx: p[0], dy: p[1], r: p[2], k: p[3], x: 0, y: 0, i: i }; });
  var wisps = [], mouse = null, shown = 0, inside = false, running = false, last = { x: 0, y: 0 }, prev = 0;

  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  function draw(img, x, y, r, a) { c.globalAlpha = a; c.drawImage(img, x - r, y - r, r * 2, r * 2); }

  function frame(now) {
    var dt = Math.min((now - prev) / 16.7, 3) || 1; prev = now;
    var t = themes[document.documentElement.dataset.theme] || themes.light;
    c.clearRect(0, 0, canvas.width, canvas.height);
    shown += ((inside ? 1 : 0) - shown) * (1 - Math.pow(0.92, dt));

    wisps = wisps.filter(function (w) { return (w.life -= 0.014 * dt) > 0; });
    wisps.forEach(function (w) { w.x += w.vx * dt; w.y -= 0.15 * dt; draw(t.shade, w.x, w.y, w.r * (1.7 - w.life * 0.7), w.life * 0.35 * t.a); });

    puffs.forEach(function (p) {
      var ease = 1 - Math.pow(1 - p.k, dt);
      p.x += (mouse.x + p.dx - p.x) * ease;
      p.y += (mouse.y + p.dy + Math.sin(now / 900 + p.i * 1.3) * 3 - p.y) * ease;
      draw(t.shade, p.x, p.y + 7, p.r * 1.25, shown * t.a);
    });
    puffs.forEach(function (p) { draw(t.top, p.x - 2, p.y - 6, p.r, shown * t.a); });

    if (inside || shown > 0.01 || wisps.length) requestAnimationFrame(frame);
    else { running = false; c.clearRect(0, 0, canvas.width, canvas.height); }
  }

  addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (!running) puffs.forEach(function (p) { p.x = e.clientX + p.dx * 0.4; p.y = e.clientY + p.dy * 0.4; });
    mouse = { x: e.clientX, y: e.clientY }; inside = true;
    if (Math.hypot(mouse.x - last.x, mouse.y - last.y) > 38) {
      last = mouse;
      if (wisps.length < 30) wisps.push({ x: mouse.x + Math.random() * 30 - 15, y: mouse.y + 10 + Math.random() * 16 - 8, r: 20 + Math.random() * 18, vx: Math.random() * 0.4 - 0.2, life: 1 });
    }
    if (!running) { running = true; prev = performance.now(); requestAnimationFrame(frame); }
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { inside = false; });
  addEventListener('resize', resize); resize();
})();
