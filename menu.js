/* Phone navigation: under 640px the links fold into a Menu button; "Book a demo" stays visible.
   The booking URL itself is the one line in /site-config.js, read by /book.html. */
(function () {
  var nav = document.querySelector('.nav'), menu = nav && nav.querySelector('.menu');
  if (menu) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'menubtn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cd-menu'); btn.textContent = 'Menu';
    menu.id = 'cd-menu';
    nav.insertBefore(btn, menu);
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }
  document.querySelectorAll('a[href="/book.html"]').forEach(function (a) {
    if (a.querySelector('.sr')) return;
    var s = document.createElement('span');
    s.className = 'sr';
    s.textContent = ' (opens in a new tab)';
    a.appendChild(s);
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.gtag) return;
    var h = a.getAttribute('href') || '';
    var cta = a.getAttribute('data-cta') || '';
    if (h.indexOf('/book.html') !== -1 || cta === 'book_demo') gtag('event', 'book_demo');
    else if (/walkthrough/.test(h) || cta === 'watch_walkthrough') gtag('event', 'watch_walkthrough');
    else if (/^mailto:/.test(h) || cta === 'contact') gtag('event', 'contact');
  });
})();
