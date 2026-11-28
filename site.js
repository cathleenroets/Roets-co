(() => {
  'use strict';

  const BUSINESS = {
    name: 'Roets & Co',
    phone: '082 399 9939',
    phoneLink: '+27823999939',
    whatsapp: '27823999939',
    email: 'hannes.roets@gmail.com',
    address: '168 Hornesnek Road, Plot 82, Strydfontein, South Africa',
    hours: 'Monday–Thursday: 08:30–17:00 | Friday: 08:30–13:00'
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const currentPage = document.body.dataset.page || 'index';
  const scriptUrl = document.currentScript ? document.currentScript.src : window.location.href;
  const assetBase = new URL('./assets/', scriptUrl).href;
  const pages = [
    ['index', 'Home'],
    ['services', 'Services'],
    ['about', 'About Us'],
    ['resources', 'Resources'],
    ['contact', 'Contact']
  ];

  // Shared navigation
  const header = $('#site-header');
  if (header) {
    header.innerHTML = `
      <nav class="navbar" id="site-nav" aria-label="Main navigation">
        <a class="brand" href="index.html" aria-label="Roets and Co home">
          <img src="${assetBase}roets-co-logo.webp" alt="Roets and Co Accounting Services logo">
          <span class="brand-copy"><span class="brand-name">ROETS <span>&amp; CO</span></span><span class="brand-tagline">Accounting Services</span></span>
        </a>
        <div class="nav-actions">
          <a class="nav-phone" href="tel:${BUSINESS.phoneLink}"><i class="fa-solid fa-phone" aria-hidden="true"></i>${BUSINESS.phone}</a>
          <a class="nav-cta" href="contact.html">Let's talk <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="nav-drawer">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div class="menu-overlay" id="menu-overlay" aria-hidden="true"></div>
      <aside class="nav-drawer" id="nav-drawer" aria-label="Website navigation" inert>
        <div class="drawer-top">
          <div><span class="drawer-brand">ROETS <span>&amp; CO</span></span><span class="drawer-tagline">ACCOUNTING SERVICES</span></div>
          <button class="drawer-close" id="menu-close" type="button" aria-label="Close navigation menu"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
        <p class="drawer-label">EXPLORE THE WEBSITE</p>
        <ul class="nav-links">
          ${pages.map(([slug, label]) => `<li ><a href="${slug}.html" ${slug === currentPage ? 'aria-current="page"' : ''}><span>${label}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a></li>`).join('')}
        </ul>
        <div class="drawer-bottom"><small>HAVE A QUESTION?</small><a href="https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Good day, I would like to enquire about your services.')}" target="_blank" rel="noopener noreferrer">Chat to us on WhatsApp <i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a></div>
      </aside>`;
  }

  // Shared footer
  const footer = $('#site-footer');
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="footer-brand-lockup" href="index.html"><img src="${assetBase}roets-co-logo.webp" alt=""><strong>ROETS <span>&amp; CO</span></strong></a>
            <p>Accounting services and practical business support with a personal approach.</p>
            <a class="text-link" href="contact.html">Get in touch <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="footer-column"><h2>Explore</h2><a href="services.html">Our services</a><a href="about.html">About us</a><a href="resources.html">Resources &amp; tools</a><a href="contact.html">Contact</a></div>
          <div class="footer-column"><h2>Contact</h2><a href="tel:${BUSINESS.phoneLink}">${BUSINESS.phone}</a><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a><p>${BUSINESS.address}</p><p>${BUSINESS.hours}</p></div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${BUSINESS.name}. All rights reserved.</span><span>Professional accounting. Personal service.</span></div>
      </footer>`;
  }

  // Persistent WhatsApp shortcut for quick client enquiries
  const whatsappShortcut = document.createElement('a');
  whatsappShortcut.className = 'whatsapp-fab';
  whatsappShortcut.href = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Good day, I would like to enquire about your services.')}`;
  whatsappShortcut.target = '_blank';
  whatsappShortcut.rel = 'noopener noreferrer';
  whatsappShortcut.setAttribute('aria-label', 'WhatsApp Roets and Co');
  whatsappShortcut.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>WhatsApp us</span>';
  document.body.append(whatsappShortcut);

  // Accessible navigation drawer
  const toggle = $('#menu-toggle');
  const drawer = $('#nav-drawer');
  const overlay = $('#menu-overlay');
  const closeButton = $('#menu-close');

  function openMenu() {
    if (!drawer || drawer.classList.contains('is-open')) return;
    drawer.classList.add('is-open');
    overlay.classList.add('is-visible');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    drawer.inert = false;
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    closeButton.focus();
  }
  function closeMenu(restoreFocus = true) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-visible');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    drawer.inert = true;
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    if (restoreFocus) toggle.focus();
  }
  toggle?.addEventListener('click', () => drawer.classList.contains('is-open') ? closeMenu() : openMenu());
  closeButton?.addEventListener('click', () => closeMenu());
  overlay?.addEventListener('click', () => closeMenu());
  $$('.nav-links a').forEach(link => link.addEventListener('click', () => closeMenu(false)));
  document.addEventListener('keydown', event => {
    if (!drawer?.classList.contains('is-open')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeMenu(); }
    if (event.key === 'Tab') {
      const focusable = [closeButton, ...$$('.nav-links a', drawer), ...$$('.drawer-bottom a', drawer)];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Scroll progress and compact navigation
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  let scrollPending = false;
  window.addEventListener('scroll', () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${maxScroll > 0 ? window.scrollY / maxScroll * 100 : 0}%`;
      $('#site-nav')?.classList.toggle('is-compact', window.scrollY > 35);
      scrollPending = false;
    });
  }, { passive: true });

  // Scroll reveal with reduced-motion support
  const revealItems = $$('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${(index % 3) * 75}ms`);
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // VAT calculator
  const vatInput = $('#vat-amount');
  if (vatInput) {
    let mode = 'add';
    const formatRand = value => 'R ' + value.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const calculate = () => {
      const input = Math.max(0, Number.parseFloat(vatInput.value) || 0);
      const excluding = mode === 'add' ? input : input / 1.15;
      const vat = excluding * .15;
      $('#vat-ex').textContent = formatRand(excluding);
      $('#vat-value').textContent = formatRand(vat);
      $('#vat-inc').textContent = formatRand(excluding + vat);
    };
    vatInput.addEventListener('input', calculate);
    $$('[data-vat-mode]').forEach(button => button.addEventListener('click', () => {
      mode = button.dataset.vatMode;
      $$('[data-vat-mode]').forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      calculate();
    }));
    calculate();
  }

  // Document checklist
  const checklistButtons = $$('[data-checklist]');
  if (checklistButtons.length) {
    let active = 'individual';
    const updateProgress = () => {
      const list = $('#checklist-' + active);
      const boxes = $$('input[type="checkbox"]', list);
      const done = boxes.filter(box => box.checked).length;
      boxes.forEach(box => box.closest('label')?.classList.toggle('is-done', box.checked));
      $('#check-progress').textContent = `${done} of ${boxes.length} completed`;
      $('#check-progress-bar').style.width = `${boxes.length ? done / boxes.length * 100 : 0}%`;
    };
    checklistButtons.forEach(button => button.addEventListener('click', () => {
      active = button.dataset.checklist;
      checklistButtons.forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      $('#checklist-individual').hidden = active !== 'individual';
      $('#checklist-business').hidden = active !== 'business';
      updateProgress();
    }));
    $$('.document-checklist input').forEach(box => box.addEventListener('change', updateProgress));
    updateProgress();
  }

  // Contact form: mailto hand-off, not a server-side submission
  const form = $('#contact-form');
  if (form) {
    const fields = {
      name: value => value.trim() ? '' : 'Please enter your name.',
      email: value => /^\S+@\S+\.\S+$/.test(value) ? '' : 'Please enter a valid email address.',
      message: value => value.trim().length >= 10 ? '' : 'Please provide a little more detail (at least 10 characters).'
    };
    const validate = id => {
      const input = $('#' + id);
      const field = input.closest('.form-field');
      const error = fields[id](input.value);
      field.classList.toggle('has-error', Boolean(error));
      $('#' + id + '-error').textContent = error;
      input.setAttribute('aria-invalid', String(Boolean(error)));
      return !error;
    };
    Object.keys(fields).forEach(id => $('#' + id).addEventListener('blur', () => validate(id)));
    form.addEventListener('submit', event => {
      event.preventDefault();
      const valid = Object.keys(fields).map(validate).every(Boolean);
      if (!valid) {
        $('.form-field.has-error input, .form-field.has-error textarea')?.focus();
        return;
      }
      const name = $('#name').value.trim();
      const email = $('#email').value.trim();
      const phone = $('#phone').value.trim();
      const service = $('#service').value || 'Not specified';
      const message = $('#message').value.trim();
      const body = [`Name: ${name}`, `Email: ${email}`, `Contact number: ${phone || 'Not provided'}`, `Service: ${service}`, '', message].join('\n');
      const subject = encodeURIComponent(`Website enquiry: ${service}`);
      const status = $('#form-status');
      status.textContent = 'Your email application should open with the enquiry prepared. Please send the email to complete your enquiry.';
      window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    });

    // Preselect service when arriving from a service card
    const requestedService = new URLSearchParams(window.location.search).get('service');
    if (requestedService) {
      const select = $('#service');
      const match = [...select.options].find(option => option.text.toLowerCase() === requestedService.toLowerCase());
      if (match) select.value = match.value;
    }
  }
})();
