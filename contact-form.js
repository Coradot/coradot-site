/* Contact form. Posts name, email, brokerage, agentCount, message, and website.
   website is the honeypot: a filled value is dropped.
   An email key is not configured, so none is sent.
   If the request fails, the browser opens a message to yvonne@coradot.com. */
(function () {
  var MSG = {
    name: 'Enter your name.',
    email: 'Enter a work email like name@brokerage.com.',
    brokerage: 'Enter your brokerage.',
    message: 'Enter a short message.'
  };
  function valid(name, value) {
    if (name === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return !!value;
  }
  function mailHref(data) {
    var lines = [
      'Name: ' + (data.name || ''),
      'Email: ' + (data.email || ''),
      'Brokerage: ' + (data.brokerage || ''),
      'Number of agents: ' + (data.agentCount || ''),
      'Message: ' + (data.message || '')
    ];
    return 'mailto:yvonne@coradot.com?subject=' + encodeURIComponent('Coradot message') + '&body=' + encodeURIComponent(lines.join('\n'));
  }
  document.querySelectorAll('.cd-contact').forEach(function (root) {
    var form = root.querySelector('form');
    var wrap = root.querySelector('.cd-form-wrap');
    var thanks = root.querySelector('.cd-thanks');
    var errEl = root.querySelector('.cd-error');
    var fallbackLink = root.querySelector('.cd-fallback');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      ['name', 'email', 'brokerage', 'message'].forEach(function (n) {
        var el = form.elements[n];
        var v = (el.value || '').trim();
        var ok = valid(n, v);
        var m = root.querySelector('[data-err="' + n + '"]');
        if (!m) {
          m = document.createElement('div');
          m.setAttribute('data-err', n);
          m.setAttribute('aria-live', 'polite');
          m.style.cssText = 'color:#B42318;font-size:13px;line-height:1.4';
          el.parentNode.appendChild(m);
          el.setAttribute('aria-describedby', (el.id || n) + '-err');
          m.id = (el.id || n) + '-err';
        }
        m.textContent = ok ? '' : MSG[n];
        el.setAttribute('aria-invalid', ok ? 'false' : 'true');
        el.style.borderColor = ok ? '#C6D2C8' : '#B42318';
        if (!ok && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      var website = (form.elements.website && form.elements.website.value) || '';
      if (website) { wrap.hidden = true; thanks.hidden = false; return; }
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending\u2026';
      errEl.hidden = true;
      var data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        brokerage: form.elements.brokerage.value.trim(),
        agentCount: (form.elements.agentCount && form.elements.agentCount.value) || '',
        message: form.elements.message.value.trim(),
        website: ''
      };
      function fallback() {
        var href = mailHref(data);
        if (fallbackLink) fallbackLink.href = href;
        errEl.hidden = false;
        window.location.href = href;
      }
      fetch('https://app.coradot.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) { fallback(); return; }
        wrap.hidden = true;
        thanks.hidden = false;
        if (window.gtag) gtag('event', 'generate_lead', { form: 'contact', method: 'api' });
      }).catch(function () {
        fallback();
      }).then(function () {
        btn.disabled = false;
        btn.textContent = label;
      });
    });
    var reset = root.querySelector('.cd-reset');
    if (reset) reset.addEventListener('click', function () {
      form.reset();
      thanks.hidden = true;
      wrap.hidden = false;
    });
  });
})();
