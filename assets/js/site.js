(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  // Light/dark switch. Follows the system until the visitor picks one.
  var root = document.documentElement, toggle = document.querySelector('.theme-toggle');
  var setTheme = function (t) {
    root.classList.add('is-switching');
    root.dataset.theme = t;
    document.querySelector('meta[name="theme-color"]').content = t === 'dark' ? '#10151f' : '#ffffff';
    toggle.setAttribute('aria-pressed', t === 'dark');
    setTimeout(function () { root.classList.remove('is-switching'); }, 400);
  };
  toggle.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  toggle.addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var saved; try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light');
  });

  // Mark the section being read in the top bar
  var links = all('.topbar nav a').filter(function (a) { return a.hash && document.getElementById(a.hash.slice(1)); });
  if (links.length) {
    var queued = false;
    var mark = function () {
      queued = false;
      var current = null, atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      links.forEach(function (a) {
        if (document.getElementById(a.hash.slice(1)).getBoundingClientRect().top < 140) current = a;
      });
      if (atEnd) current = links[links.length - 1];
      links.forEach(function (a) { a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  // Ease content in as it is first scrolled to; anything already on screen is left alone
  if (!reduce) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        reveal.unobserve(e.target);
        e.target.classList.add('is-in');
        setTimeout(function () { e.target.classList.remove('reveal', 'is-in'); }, 800);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    all('main h2, .paper, .school, .dated > div, .photo').forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); reveal.observe(el); }
    });
  }

  // Play videos only while they are visible
  all('video').forEach(function (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; return; }
    new IntersectionObserver(function (e) {
      if (e[e.length - 1].isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    }).observe(v);
  });

  // Misc page: click a photo to enlarge it
  var box = document.querySelector('.lightbox');
  if (box && box.showModal) {
    all('.photo button').forEach(function (b) {
      b.addEventListener('click', function () {
        var from = b.querySelector('img'), to = box.querySelector('img');
        to.src = from.src; to.alt = from.alt; box.showModal();
      });
    });
    box.addEventListener('click', function () { box.close(); });
  }
})();
