/**
 * RN KOVO — components.js
 * Injects shared header and footer into every page.
 * ROOT is auto-detected so this works from any subdirectory depth.
 */

(function () {
  /* components.js is always at [ROOT]/assets/js/components.js
     — derive ROOT from the script's own URL so this works both
     on a web server (https://rnkovo.cz) and locally (file://). */
  const scriptSrc = (document.currentScript || {}).src || '';
  const ROOT = scriptSrc
    ? scriptSrc.replace(/\/assets\/js\/components\.js([?#].*)?$/, '')
    : (function () {
        /* fallback: count depth from pathname */
        const depth = (window.location.pathname.match(/\//g) || []).length - 1;
        return depth === 0 ? '.' : Array(depth).fill('..').join('/');
      })();

  const isEN = window.location.pathname.includes('/en/');

  /* ── ENGLISH HEADER ── */
  const headerEN = `
<header class="site-header" id="site-header">
  <div class="container header-inner">
    <a href="${ROOT}/en/index.html" class="site-logo">
      <img src="${ROOT}/foto-web/RNkovo-logo-300x178.png" alt="RN KOVO s.r.o." class="site-logo-img">
    </a>

    <nav class="nav-desktop" aria-label="Main navigation">
      <div class="nav-dropdown">
        <a href="${ROOT}/en/technologies/index.html" class="nav-dropdown-toggle">Technologies <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
        <div class="nav-dropdown-menu">
          <a href="${ROOT}/en/technologies/laser-cutting/index.html">Laser Cutting</a>
          <a href="${ROOT}/en/technologies/bending/index.html">Bending</a>
          <a href="${ROOT}/en/technologies/welding/index.html">TIG/MIG Welding</a>
          <a href="${ROOT}/en/technologies/rolling/index.html">Rolling</a>
          <a href="${ROOT}/en/technologies/shot-blasting/index.html">Shot Blasting</a>
          <a href="${ROOT}/en/technologies/tube-bending/index.html">Tube Bending</a>
        </div>
      </div>
      <a href="${ROOT}/en/services/index.html">Services</a>
      <a href="${ROOT}/en/industries/index.html">Industries</a>
      <a href="${ROOT}/en/references/index.html">References</a>
      <a href="${ROOT}/en/materials/index.html">Materials</a>
      <div class="nav-dropdown">
        <a href="${ROOT}/en/about/index.html" class="nav-dropdown-toggle">Company <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
        <div class="nav-dropdown-menu">
          <a href="${ROOT}/en/about/index.html">About Us</a>
          <a href="${ROOT}/en/careers/index.html">Careers</a>
        </div>
      </div>
      <a href="${ROOT}/en/contact/index.html">Contact</a>
    </nav>

    <div class="header-actions">
      <span class="header-lang" aria-label="Language">
        <a href="${ROOT}/index.html" class="lang-link">CS</a>
        <span class="lang-sep">/</span>
        <a href="${ROOT}/en/index.html" class="lang-link active">EN</a>
      </span>
      <a href="${ROOT}/en/quote/index.html" class="btn btn-primary header-cta">Request a Quote →</a>
      <button class="nav-hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<nav class="nav-mobile" id="nav-mobile" aria-label="Mobile navigation">
  <a href="${ROOT}/en/technologies/index.html">Technologies</a>
  <a href="${ROOT}/en/technologies/laser-cutting/index.html" class="nav-mobile-sub">↳ Laser Cutting</a>
  <a href="${ROOT}/en/technologies/bending/index.html" class="nav-mobile-sub">↳ Bending</a>
  <a href="${ROOT}/en/technologies/welding/index.html" class="nav-mobile-sub">↳ TIG/MIG Welding</a>
  <a href="${ROOT}/en/technologies/rolling/index.html" class="nav-mobile-sub">↳ Rolling</a>
  <a href="${ROOT}/en/technologies/shot-blasting/index.html" class="nav-mobile-sub">↳ Shot Blasting</a>
  <a href="${ROOT}/en/technologies/tube-bending/index.html" class="nav-mobile-sub">↳ Tube Bending</a>
  <a href="${ROOT}/en/services/index.html">Services</a>
  <a href="${ROOT}/en/materials/index.html">Materials</a>
  <a href="${ROOT}/en/industries/index.html">Industries</a>
  <a href="${ROOT}/en/references/index.html">References</a>
  <a href="${ROOT}/en/about/index.html">About Us</a>
  <a href="${ROOT}/en/careers/index.html">Careers</a>
  <a href="${ROOT}/en/contact/index.html">Contact</a>
  <a href="${ROOT}/en/quote/index.html" class="nav-mobile-cta">Request a Quote</a>
  <a href="${ROOT}/index.html" class="nav-mobile-lang">🌐 Česká verze</a>
</nav>`;

  /* ── ENGLISH FOOTER ── */
  const footerEN = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="footer-logo-text">RN <em>KOVO</em></span>
        <p>Custom sheet metal fabrication from single pieces to series production. Laser cutting, bending and welding under one roof. Letohrad, Czech Republic.</p>
      </div>
      <div class="footer-col">
        <h4>Technologies</h4>
        <ul>
          <li><a href="${ROOT}/en/technologies/laser-cutting/index.html">Laser Cutting</a></li>
          <li><a href="${ROOT}/en/technologies/bending/index.html">Bending</a></li>
          <li><a href="${ROOT}/en/technologies/welding/index.html">TIG/MIG Welding</a></li>
          <li><a href="${ROOT}/en/technologies/rolling/index.html">Rolling</a></li>
          <li><a href="${ROOT}/en/technologies/shot-blasting/index.html">Shot Blasting</a></li>
          <li><a href="${ROOT}/en/technologies/tube-bending/index.html">Tube Bending</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${ROOT}/en/about/index.html">About Us</a></li>
          <li><a href="${ROOT}/en/services/index.html">Services</a></li>
          <li><a href="${ROOT}/en/references/index.html">References</a></li>
          <li><a href="${ROOT}/en/industries/index.html">Industries</a></li>
          <li><a href="${ROOT}/en/materials/index.html">Materials</a></li>
          <li><a href="${ROOT}/en/careers/index.html">Careers</a></li>
          <li><a href="${ROOT}/en/quote/index.html">Request a Quote</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Taušlova 1053<br>561 51 Letohrad, CZ</span>
        </div>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12.37a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1.84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 9.91A16 16 0 0014.09 17.91l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 18.92z"/></svg>
          <a href="tel:+420724806344">+420 724 806 344</a>
        </div>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <a href="mailto:info@rnkovo.cz">info@rnkovo.cz</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 RN KOVO s.r.o. · VAT: CZ08593612</p>
      <nav class="footer-legal" aria-label="Legal pages">
        <a href="${ROOT}/cookies/index.html">Cookie Policy</a>
        <a href="${ROOT}/zasady-zpracovani-osobnich-udaju/index.html">Privacy Policy</a>
        <a href="${ROOT}/obchodni-podminky/index.html">Terms &amp; Conditions</a>
      </nav>
    </div>
  </div>
</footer>

<!-- Cookie banner -->
<div class="cookie-banner" id="cookie-banner">
  <div class="cookie-banner-inner">
    <p>This website uses only technically necessary cookies. We do not use tracking or advertising cookies.
       <a href="${ROOT}/cookies/index.html">More information</a></p>
    <div class="cookie-banner-btns">
      <button class="btn btn-primary btn-sm" id="cookie-accept">Got it</button>
    </div>
  </div>
</div>

<!-- Scroll to top -->
<button class="scroll-top" id="scroll-top" aria-label="Back to top">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>
</button>`;

  /* ── CZECH HEADER ── */
  const headerCS = `
<header class="site-header" id="site-header">
  <div class="container header-inner">
    <a href="${ROOT}/index.html" class="site-logo">
      <img src="${ROOT}/foto-web/RNkovo-logo-300x178.png" alt="RN KOVO s.r.o." class="site-logo-img">
    </a>

    <nav class="nav-desktop" aria-label="Hlavní navigace">
      <div class="nav-dropdown">
        <a href="${ROOT}/technologie/index.html" class="nav-dropdown-toggle">Technologie <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
        <div class="nav-dropdown-menu">
          <a href="${ROOT}/technologie/laserove-paleni/index.html">Laserové pálení</a>
          <a href="${ROOT}/technologie/ohranivani/index.html">Ohraňování</a>
          <a href="${ROOT}/technologie/svarovani/index.html">Svařování TIG/MIG</a>
          <a href="${ROOT}/technologie/zakruzovani/index.html">Zakružování</a>
          <a href="${ROOT}/technologie/tryskani/index.html">Tryskání balotinou</a>
          <a href="${ROOT}/technologie/ohybani-trubek/index.html">Ohýbání trubek</a>
        </div>
      </div>
      <a href="${ROOT}/sluzby/index.html">Služby</a>
      <a href="${ROOT}/odvetvi/index.html">Odvětví</a>
      <a href="${ROOT}/reference/index.html">Reference</a>
      <a href="${ROOT}/materialy/index.html">Materiály</a>
      <div class="nav-dropdown">
        <a href="${ROOT}/o-nas/index.html" class="nav-dropdown-toggle">Firma <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></a>
        <div class="nav-dropdown-menu">
          <a href="${ROOT}/o-nas/index.html">O nás</a>
          <a href="${ROOT}/kariera/index.html">Kariéra</a>
        </div>
      </div>
      <a href="${ROOT}/kontakt/index.html">Kontakt</a>
    </nav>

    <div class="header-actions">
      <span class="header-lang" aria-label="Jazyk">
        <a href="${ROOT}/index.html" class="lang-link active">CS</a>
        <span class="lang-sep">/</span>
        <a href="${ROOT}/en/index.html" class="lang-link">EN</a>
      </span>
      <a href="${ROOT}/poptavka/index.html" class="btn btn-primary header-cta">Poptat výrobu →</a>
      <button class="nav-hamburger" id="hamburger" aria-label="Otevřít menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<nav class="nav-mobile" id="nav-mobile" aria-label="Mobilní navigace">
  <a href="${ROOT}/technologie/index.html">Technologie</a>
  <a href="${ROOT}/technologie/laserove-paleni/index.html" class="nav-mobile-sub">↳ Laserové pálení</a>
  <a href="${ROOT}/technologie/ohranivani/index.html" class="nav-mobile-sub">↳ Ohraňování</a>
  <a href="${ROOT}/technologie/svarovani/index.html" class="nav-mobile-sub">↳ Svařování TIG/MIG</a>
  <a href="${ROOT}/technologie/zakruzovani/index.html" class="nav-mobile-sub">↳ Zakružování</a>
  <a href="${ROOT}/technologie/tryskani/index.html" class="nav-mobile-sub">↳ Tryskání balotinou</a>
  <a href="${ROOT}/technologie/ohybani-trubek/index.html" class="nav-mobile-sub">↳ Ohýbání trubek</a>
  <a href="${ROOT}/sluzby/index.html">Služby</a>
  <a href="${ROOT}/materialy/index.html">Materiály</a>
  <a href="${ROOT}/odvetvi/index.html">Odvětví</a>
  <a href="${ROOT}/reference/index.html">Reference</a>
  <a href="${ROOT}/o-nas/index.html">O nás</a>
  <a href="${ROOT}/kariera/index.html">Kariéra</a>
  <a href="${ROOT}/kontakt/index.html">Kontakt</a>
  <a href="${ROOT}/poptavka/index.html" class="nav-mobile-cta">Poptat výrobu</a>
  <a href="${ROOT}/en/index.html" class="nav-mobile-lang">🌐 English version</a>
</nav>`;

  /* ── CZECH FOOTER ── */
  const footerCS = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="footer-logo-text">RN <em>KOVO</em></span>
        <p>Zakázková výroba z plechu od kusu po sérii. Laserové pálení, ohraňování a svařování pod jednou střechou. Letohrad, Pardubický kraj.</p>
      </div>
      <div class="footer-col">
        <h4>Technologie</h4>
        <ul>
          <li><a href="${ROOT}/technologie/laserove-paleni/index.html">Laserové pálení</a></li>
          <li><a href="${ROOT}/technologie/ohranivani/index.html">Ohraňování</a></li>
          <li><a href="${ROOT}/technologie/svarovani/index.html">Svařování TIG/MIG</a></li>
          <li><a href="${ROOT}/technologie/zakruzovani/index.html">Zakružování</a></li>
          <li><a href="${ROOT}/technologie/tryskani/index.html">Tryskání balotinou</a></li>
          <li><a href="${ROOT}/technologie/ohybani-trubek/index.html">Ohýbání trubek</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Firma</h4>
        <ul>
          <li><a href="${ROOT}/o-nas/index.html">O nás</a></li>
          <li><a href="${ROOT}/sluzby/index.html">Služby</a></li>
          <li><a href="${ROOT}/reference/index.html">Reference</a></li>
          <li><a href="${ROOT}/odvetvi/index.html">Odvětví</a></li>
          <li><a href="${ROOT}/materialy/index.html">Materiály</a></li>
          <li><a href="${ROOT}/kariera/index.html">Kariéra</a></li>
          <li><a href="${ROOT}/poptavka/index.html">Poptávka</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Kontakt</h4>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Taušlova 1053<br>561 51 Letohrad</span>
        </div>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12.37a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1.84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 9.91A16 16 0 0014.09 17.91l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 18.92z"/></svg>
          <a href="tel:+420724806344">+420 724 806 344</a>
        </div>
        <div class="footer-contact-item">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <a href="mailto:info@rnkovo.cz">info@rnkovo.cz</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 RN KOVO s.r.o. · IČO: 08593612 · DIČ: CZ08593612</p>
      <nav class="footer-legal" aria-label="Právní stránky">
        <a href="${ROOT}/cookies/index.html">Zásady cookies</a>
        <a href="${ROOT}/zasady-zpracovani-osobnich-udaju/index.html">Ochrana osobních údajů</a>
        <a href="${ROOT}/obchodni-podminky/index.html">Obchodní podmínky</a>
      </nav>
    </div>
  </div>
</footer>

<!-- Cookie banner -->
<div class="cookie-banner" id="cookie-banner">
  <div class="cookie-banner-inner">
    <p>Tento web používá pouze technicky nezbytné cookies. Žádné sledovací ani reklamní cookies nepoužíváme.
       <a href="${ROOT}/cookies/index.html">Více informací</a></p>
    <div class="cookie-banner-btns">
      <button class="btn btn-primary btn-sm" id="cookie-accept">Rozumím</button>
    </div>
  </div>
</div>

<!-- Scroll to top -->
<button class="scroll-top" id="scroll-top" aria-label="Zpět na začátek">
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 15l-6-6-6 6"/></svg>
</button>`;

  /* ── INJECT ── */
  const headerHTML = isEN ? headerEN : headerCS;
  const footerHTML = isEN ? footerEN : footerCS;

  const headerEl = document.getElementById('header');
  const footerEl = document.getElementById('footer');
  if (headerEl) headerEl.outerHTML = headerHTML;
  if (footerEl) footerEl.outerHTML = footerHTML;

  /* Mark active nav link */
  setTimeout(() => {
    const links = document.querySelectorAll('.nav-desktop a, .nav-mobile a');
    links.forEach(link => {
      if (link.href && link.href !== window.location.href &&
          window.location.pathname.startsWith(new URL(link.href).pathname) &&
          new URL(link.href).pathname !== '/') {
        link.classList.add('active');
      }
    });
  }, 0);
})();
