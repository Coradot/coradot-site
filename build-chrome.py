"""Puts the one shared header and footer on every page. Run from this folder: python build-chrome.py"""
import re, glob
HEADER = '''<div class="sc-header" role="banner"><div class="sc-in">
  <a class="sc-brand" href="/"><span class="sc-mark">C</span><span>Coradot</span></a>
  <nav class="sc-nav" id="sc-nav" aria-label="Primary"><a href="/">Home</a><a href="/product.html">Product</a><a href="/#pricing">Pricing</a><a href="/about.html">About</a><a href="/guides.html">Guides</a><a href="/contact.html">Contact</a></nav>
  <div class="sc-act"><a class="sc-ghost" href="https://app.coradot.com/signin" onclick="window.coradotTrack&&coradotTrack('login_click',{location:'header'})">Sign in</a><a class="sc-cta" href="/#demo">Request access</a><button type="button" class="sc-btn" id="sc-btn" aria-expanded="false" aria-controls="sc-nav">Menu</button></div>
</div></div>'''
FOOTER = '''<div class="sc-footer" role="contentinfo"><div class="sc-fin">
  <div><strong>Coradot</strong> · Supervised real estate transaction management</div>
  <nav class="sc-fnav" aria-label="Footer"><a href="/product.html">Product</a><a href="/#pricing">Pricing</a><a href="/about.html">About</a><a href="/guides.html">Guides</a><a href="/contact.html">Contact</a><a href="https://app.coradot.com/legal#privacy">Privacy</a><a href="https://app.coradot.com/legal#terms">Terms</a><a href="https://www.linkedin.com/company/coradot">LinkedIn</a><a href="mailto:hello@coradot.com?subject=Form%20publishers">For form publishers</a></nav>
  <a class="sc-fmail" href="tel:+17032783347">703-278-3347</a>
  <a class="sc-fmail" href="mailto:hello@coradot.com">hello@coradot.com</a>
</div></div>'''
files = ['index.html','about.html','product.html','contact.html','guides.html'] + sorted(glob.glob('guides/*.html'))
for f in files:
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<header\b.*?</header>', '@@H@@', s, count=1, flags=re.S) if '<header' in s else s
    if '@@H@@' not in s:   # guide articles: old nav sits in a wrap div right after <body>
        s = re.sub(r'<body>\s*<div class="wrap">\s*<nav class="nav">.*?</nav>\s*</div>', '<body>\n@@H@@', s, count=1, flags=re.S)
    s = re.sub(r'<!-- site-chrome:header -->.*?<!-- /site-chrome:header -->', '@@H@@', s, flags=re.S)
    s = re.sub(r'<footer\b.*?</footer>', '@@F@@', s, count=1, flags=re.S)
    s = re.sub(r'<!-- site-chrome:footer -->.*?<!-- /site-chrome:footer -->', '@@F@@', s, flags=re.S)
    assert '@@H@@' in s and '@@F@@' in s, f
    s = s.replace('@@H@@', '<!-- site-chrome:header -->'+HEADER+'<!-- /site-chrome:header -->').replace('@@F@@', '<!-- site-chrome:footer -->'+FOOTER+'<!-- /site-chrome:footer -->')
    s = s.replace('<script src="/menu.js"></script>', '').replace('<script src="/menu.js" defer></script>', '')
    if 'site-chrome.css' not in s: s = s.replace('</head>', '<link rel="stylesheet" href="/site-chrome.css">\n</head>', 1)
    if 'site-chrome.js' not in s: s = s.replace('</body>', '<script src="/site-chrome.js" defer></script>\n</body>', 1)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f)
