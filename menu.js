/* Phone navigation: under 640px the links fold into a Menu button; "Request a demo" stays visible. */
(function () {
  var nav = document.querySelector('.nav'), menu = nav && nav.querySelector('.menu');
  if (!menu) return;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'menubtn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cd-menu'); btn.textContent = 'Menu';
  menu.id = 'cd-menu';
  nav.insertBefore(btn, menu);
  btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
})();
