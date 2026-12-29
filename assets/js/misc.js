// The playable piano and ukulele. Sound starts only when a key or string is pressed.
(function () {
  var ctx, semis = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function audio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AC) ctx = new AC();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function freq(n) {
    var midi = 12 * (+n.slice(-1) + 1) + semis[n[0]] + (n[1] === '#' ? 1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  function piano(f) {
    if (!audio()) return;
    var t = ctx.currentTime;
    [[1, 0.22, 1.6], [2, 0.08, 1], [3, 0.035, 0.6]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f * h[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(h[1], t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + h[2]);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + h[2]);
    });
  }
  // Plucked string: a burst of noise fed through a decaying loop
  function pluck(f) {
    if (!audio()) return;
    var rate = ctx.sampleRate, n = Math.round(rate / f), buf = ctx.createBuffer(1, rate * 1.5, rate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = i < n ? (Math.random() - 0.5) * 0.6 : 0.497 * (d[i - n] + d[i - n + 1]);
    var s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.start();
  }
  function flash(el, ms) {
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(el.timer); el.timer = setTimeout(function () { el.classList.remove('on'); }, ms);
  }
  // Press, drag across, or use Enter/Space
  function instrument(root, attr, play, ms) {
    if (!root) return;
    var last = null;
    function hit(el) { play(freq(el.getAttribute(attr))); flash(el, ms); }
    function under(e) { var el = document.elementFromPoint(e.clientX, e.clientY); el = el && el.closest('[' + attr + ']'); return el && root.contains(el) ? el : null; }
    root.addEventListener('pointerdown', function (e) { if (e.button) return; last = under(e); if (last) hit(last); });
    root.addEventListener('pointermove', function (e) { if (!e.buttons) return; var el = under(e); if (el && el !== last) hit(el); last = el; });
    root.addEventListener('click', function (e) { if (e.detail === 0) { var el = e.target.closest('[' + attr + ']'); if (el) hit(el); } });
  }
  instrument(document.querySelector('.keys'), 'data-note', piano, 180);
  instrument(document.querySelector('.strings'), 'data-string', pluck, 500);
})();
