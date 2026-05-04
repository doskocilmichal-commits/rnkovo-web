/**
 * RN KOVO — main.js
 * Mobile menu, cookie banner, scroll-to-top, form handling
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── MOBILE MENU ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('nav-mobile');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    /* Close when clicking a link */
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── COOKIE BANNER ── */
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');

  if (cookieBanner) {
    if (!localStorage.getItem('rnkovo-cookies-accepted')) {
      setTimeout(() => cookieBanner.classList.add('visible'), 1200);
    }
    if (cookieAccept) {
      cookieAccept.addEventListener('click', () => {
        localStorage.setItem('rnkovo-cookies-accepted', '1');
        cookieBanner.classList.remove('visible');
      });
    }
  }

  /* ── SCROLL TO TOP ── */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── STICKY HEADER SCROLL STATE ── */
  const siteHeader = document.getElementById('site-header');
  if (siteHeader) {
    const updateHeader = () => siteHeader.classList.toggle('scrolled', window.scrollY > 30);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ── FILE UPLOAD DRAG & DROP ── */
  const uploadAreas = document.querySelectorAll('.upload-area');
  uploadAreas.forEach(area => {
    const input = area.querySelector('input[type="file"]');
    const label = area.querySelector('.upload-filename');

    area.addEventListener('click', () => input && input.click());

    area.addEventListener('dragover', e => {
      e.preventDefault();
      area.style.borderColor = 'var(--primary)';
      area.style.background = 'var(--primary-light)';
    });

    area.addEventListener('dragleave', () => {
      area.style.borderColor = '';
      area.style.background = '';
    });

    area.addEventListener('drop', e => {
      e.preventDefault();
      area.style.borderColor = '';
      area.style.background = '';
      if (input && e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        if (label) label.textContent = e.dataTransfer.files[0].name;
      }
    });

    if (input) {
      input.addEventListener('change', () => {
        if (label && input.files.length) {
          label.textContent = input.files[0].name;
        }
      });
    }
  });

  /* ── RFQ FORM ── */
  const rfqForms = document.querySelectorAll('.rfq-form');
  rfqForms.forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const successEl = form.closest('section, .rfq-wrap')?.querySelector('.form-success');

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Odesílám…';
      }

      /* Simulate / real submit — replace URL with actual endpoint */
      try {
        await new Promise(r => setTimeout(r, 900)); /* placeholder */
        /*
        const data = new FormData(form);
        await fetch('/api/poptavka', { method: 'POST', body: data });
        */
        if (successEl) {
          form.style.display = 'none';
          successEl.classList.add('visible');
        } else {
          window.location.href = form.dataset.redirect || '/dekujeme/index.html';
        }
      } catch {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Odeslat poptávku';
        }
        alert('Odeslání se nezdařilo. Zkuste to prosím znovu nebo nás kontaktujte na info@rnkovo.cz');
      }
    });
  });

  /* ── REFERENCE FILTER ── */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        filterItems.forEach(item => {
          const show = filter === 'vse' || item.dataset.category?.includes(filter);
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
