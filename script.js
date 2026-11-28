(() => {
  'use strict';
  // ====== SETTINGS: put the firm's real email here ======
  const CONTACT_EMAIL = 'info@roetsandco.co.za'; // TODO: replace with the real address
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const R = n => 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0/g, ' ');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Drawer menu ----
  const burger = $('#burger'), drawer = $('#drawer'), scrim = $('#scrim');
  $$('#drawer li').forEach((li, i) => li.style.setProperty('--i', i));
  let lastFocus;
  function toggleMenu(open) {
    burger.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
    document.body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.inert = !open;
    if (open) { lastFocus = document.activeElement; setTimeout(() => $('a', drawer).focus(), 350); }
    else if (lastFocus) burger.focus();
  }
  burger.addEventListener('click', () => toggleMenu(!drawer.classList.contains('open')));
  scrim.addEventListener('click', () => toggleMenu(false));
  $$('a', drawer).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') toggleMenu(false);
    if (e.key === 'Tab') { // keep focus inside the menu
      const f = [burger, ...$$('a', drawer)], first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---- Scroll: header, progress, back to top ----
  const top = $('#top'), bar = $('#progress'), toTop = $('#to-top');
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    top.classList.toggle('small', y > 40);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    toTop.classList.toggle('show', y > 500);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // ---- Reveal on scroll + active menu link ----
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  const links = $$('#drawer a:not(.btn)');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  // ---- Hero: rotating word + ledger count-up ----
  const words = ['trust', 'understand', 'rely on', 'plan with'], rot = $('#rotator');
  let wi = 0;
  if (!reduce) setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => { rot.textContent = words[wi = (wi + 1) % words.length]; rot.classList.remove('out'); }, 350);
  }, 2800);
  const ledger = $('.ledger');
  setTimeout(() => ledger.classList.add('go'), 300);
  $$('[data-n]', ledger).forEach(el => {
    const t = +el.dataset.n, d = 1400, s = performance.now() + 300;
    const fmt = v => (v < 0 ? '- ' : '') + R(Math.abs(Math.round(v)));
    const step = now => {
      const p = Math.min(Math.max((now - s) / d, 0), 1);
      el.textContent = fmt(t * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    reduce ? el.textContent = fmt(t) : requestAnimationFrame(step);
  });

  // ---- Service cards ----
  $$('.more').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true', d = b.nextElementSibling;
    b.setAttribute('aria-expanded', open); d.classList.toggle('open', open);
  }));

  // ---- VAT calculator (15%) ----
  const amt = $('#vat-amount'); let mode = 'add';
  function calcVat() {
    const v = parseFloat(amt.value) || 0;
    const ex = mode === 'add' ? v : v / 1.15, vat = ex * .15;
    $('#v-ex').textContent = R(ex); $('#v-vat').textContent = R(vat); $('#v-in').textContent = R(ex + vat);
  }
  amt.addEventListener('input', calcVat);
  $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    $$('[data-mode]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    calcVat();
  }));

  // ---- Documents checklist ----
  let current = 'ind';
  function updateCheck() {
    const items = $$('input', $('#list-' + current));
    items.forEach(i => i.closest('label').classList.toggle('done', i.checked));
    $('#check-text').textContent = items.filter(i => i.checked).length + ' of ' + items.length + ' ready';
  }
  $$('[data-list]').forEach(b => b.addEventListener('click', () => {
    current = b.dataset.list;
    $$('[data-list]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    $('#list-ind').hidden = current !== 'ind'; $('#list-biz').hidden = current !== 'biz';
    updateCheck();
  }));
  $$('.check input').forEach(i => i.addEventListener('change', updateCheck));

  // ---- Contact form (opens the visitor's email app with the message filled in) ----
  const form = $('#form');
  const rules = { name: v => v.trim() ? '' : 'Please enter your name.', email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Please enter a valid email address.', msg: v => v.trim().length > 9 ? '' : 'Please write a short message (at least 10 characters).' };
  const check = id => { const el = $('#' + id), msg = rules[id](el.value), f = el.closest('.field'); f.classList.toggle('bad', !!msg); $('.err', f).textContent = msg; return !msg; };
  Object.keys(rules).forEach(id => $('#' + id).addEventListener('blur', () => check(id)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) { $('.bad input, .bad textarea', form).focus(); return; }
    const btn = $('button', form); btn.classList.add('loading'); $('span', btn).textContent = 'Preparing...';
    const body = `Name: ${$('#name').value}\nEmail: ${$('#email').value}\nTopic: ${$('#topic').value}\n\n${$('#msg').value}`;
    setTimeout(() => {
      location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Website enquiry: ' + $('#topic').value)}&body=${encodeURIComponent(body)}`;
      btn.classList.remove('loading'); $('span', btn).textContent = 'Send message';
      $('#ok').hidden = false; form.reset();
    }, 600);
  });

  $('#yr').textContent = new Date().getFullYear();
})();
