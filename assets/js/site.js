(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  // Homepage: show the top bar once the profile has scrolled away
  var bar = document.querySelector('.topbar.on-scroll'), profile = document.querySelector('.profile');
  if (bar && profile) {
    new IntersectionObserver(function (e) {
      bar.classList.toggle('is-hidden', e[e.length - 1].isIntersecting);
    }).observe(profile);
  }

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
