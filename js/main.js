// Mobile nav toggle
document.querySelectorAll('[data-menu-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nav = document.querySelector('[data-main-nav]');
    nav.classList.toggle('open');
  });
});

// Close mobile nav when a link is clicked
document.querySelectorAll('[data-main-nav] a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('[data-main-nav]')?.classList.remove('open');
  });
});

// Lead form submission (Formspree). Replace FORM_ENDPOINT in each page's form action
// with your own Formspree endpoint: https://formspree.io/f/XXXXXXX
document.querySelectorAll('[data-lead-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const successEl = form.querySelector('.form-success');
    const errorEl = form.querySelector('.form-error');
    successEl.style.display = 'none';
    errorEl.style.display = 'none';

    const endpoint = form.getAttribute('action');
    const isPlaceholder = !endpoint || endpoint.includes('YOUR_FORM_ID');

    if (isPlaceholder) {
      errorEl.textContent = 'Formulario en configuración: falta conectar el endpoint de envío (Formspree u otro).';
      errorEl.style.display = 'block';
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        successEl.style.display = 'block';
      } else {
        errorEl.textContent = 'No pudimos enviar tu solicitud. Escríbenos por WhatsApp o email.';
        errorEl.style.display = 'block';
      }
    } catch (err) {
      errorEl.textContent = 'No pudimos enviar tu solicitud. Escríbenos por WhatsApp o email.';
      errorEl.style.display = 'block';
    }
  });
});

// Highlight active nav link based on current page
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPath) link.classList.add('active');
});

// Reveal-on-scroll for content sections
const revealTargets = document.querySelectorAll(
  '.section-head, .channel-card, .product-card, .post-card, .step, .split > div, .cta-banner, .lead-wrap > div, .lead-form, .immersive-content, .logos-strip'
);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.setProperty('--reveal-delay', `${(i % 4) * 0.08}s`);
});

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((el) => el.classList.add('in-view'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => io.observe(el));
}

// Staggered hero entrance animation
document
  .querySelectorAll('.hero-eyebrow, .hero h1, .hero p.lead, .hero-ctas, .hero-stats, .hero-media')
  .forEach((el, i) => {
    el.classList.add('hero-animate');
    el.style.setProperty('--hero-delay', `${i * 0.12}s`);
  });

// Header shadow feedback on scroll
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  window.addEventListener(
    'scroll',
    () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    },
    { passive: true }
  );
}
