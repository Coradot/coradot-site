/* Marks the current page in the shared menu and runs the phone Menu button. */
(function () {
  var nav = document.getElementById('sc-nav'), btn = document.getElementById('sc-btn');
  if (!nav) return;
  var p = location.pathname.replace(/\/index\.html$/, '/'), h = location.hash;
  var cur = p === '/' ? (h === '#pricing' ? '/#pricing' : '/') : p.replace(/^\/guides\/.+/, '/guides.html');
  [].forEach.call(nav.querySelectorAll('a'), function (a) { a.classList.toggle('on', a.getAttribute('href') === cur); });
  if (btn) btn.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', o ? 'true' : 'false'); btn.textContent = o ? 'Close' : 'Menu';
  });
})();
