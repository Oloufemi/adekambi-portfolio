(() => {
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  const navLinks = nav ? nav.querySelectorAll('a') : [];
  const sections = document.querySelectorAll('main section[id]');
  const yearEl = document.getElementById('year');

  // Année dans le footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header : ombre au scroll
  const onScroll = () => {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu burger mobile
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    navLinks.forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Ouvrir le menu');
    }));
  }

  // Lien actif selon la section visible
  const linkBySection = new Map();
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) linkBySection.set(href.slice(1), a);
  });

  if ('IntersectionObserver' in window) {
    const activeObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = linkBySection.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    sections.forEach(s => activeObs.observe(s));

    // Apparition au scroll
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
  } else {
    // Fallback : tout visible
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }
})();
