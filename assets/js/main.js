(() => {
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('menu');
  const navLinks = nav ? nav.querySelectorAll('a') : [];
  const sections = document.querySelectorAll('main section[id]');
  const yearEl = document.getElementById('year');
  const langButtons = document.querySelectorAll('.lang-btn');
  const htmlEl = document.documentElement;
  const metaDescription = document.querySelector('meta[name="description"]');
  const metaOgTitle = document.querySelector('meta[property="og:title"]');
  const metaOgDescription = document.querySelector('meta[property="og:description"]');

  let currentLang = 'fr';

  const translations = {
    fr: {
      navHome: 'Accueil',
      navAbout: 'À propos',
      navProjects: 'Projets',
      navContact: 'Contact',
      navDownloadCv: 'Télécharger le CV',
      langToggleLabel: 'Choix de la langue',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
      heroBadge: '<span class="pulse" aria-hidden="true"></span>Disponible ASAP',
      heroEyebrow: 'Développeur Fullstack JavaScript',
      heroLead: "8 ans à construire des interfaces et APIs pour la banque, l'assurance et l'énergie. Angular · Node.js · GraphQL. Prêt pour vos projets à fort impact.",
      ctaSeeProjects: 'Voir mes projets',
      ctaContactMe: 'Me contacter',
      heroDownloadCv: '↓ Télécharger le CV',
      statYearsLabel: "ans d'expérience",
      statClientsLabel: 'clients grands comptes',
      statWatchLabel: 'veille continue',
      scrollHintLabel: 'Aller à la section À propos',
      portraitAlt: "Portrait d'Oloufemi Romaric ADEKAMBI",
      aboutTitle: 'À propos',
      aboutSubtitle: "Un développeur à l'aise des deux côtés de la stack, obsédé par la qualité du code et l'expérience utilisateur.",
      aboutBioP1: "Cela fait <strong>8 ans</strong> que je m'épanouis en tant que développeur Fullstack JavaScript sur des projets variés dans la <strong>banque</strong>, l'<strong>assurance</strong> et l'<strong>énergie</strong>. De la refonte d'applications legacy à la mise en place d'architectures micro-frontend à l'échelle nationale, je mets mon expertise Angular et Node.js au service d'équipes produit exigeantes.",
      aboutBioP2: "Aujourd'hui je souhaite apporter cette expertise sur de nouveaux projets à fort impact : produits visibles, utilisateurs nombreux, équipes qui challengent.",
      eduTitle: 'Parcours académique',
      eduItem1: '<strong>ISTIC — Université de Rennes 1</strong><br/>Master Génie Logiciel · parcours en alternance',
      eduItem2: '<strong>UFR — Université de Rouen</strong><br/>Master Génie Logiciel',
      eduItem3: '<strong>Faculté des Sciences et Techniques de Fès</strong><br/>Licence Génie Informatique',
      skillsTitle: 'Compétences techniques',
      skillLangages: 'Langages',
      skillFrontResponsive: 'Front & Responsive',
      skillFrameworks: 'Frameworks',
      skillLibs: 'Librairies',
      skillQuality: 'Qualité',
      skillIndustrialisation: 'Industrialisation',
      qualityTag1: 'Tests unitaires',
      qualityTag3: 'Revues de code (MR/PR)',
      projectsTitle: 'Projets & missions',
      projectsSubtitle: "Quatre missions qui résument les 8 dernières années — de la gestion d'incidents nationaux à la refonte d'assurance crédit.",
      period1: "Mai 2022 → aujourd'hui",
      project1Title: 'PLASMA — Gestion du patrimoine national',
      project1Role: 'Lead Dev front-end Angular',
      project1Desc: "Outil national permettant aux collaborateurs RTE de déclarer et suivre des incidents, et d'accéder à toutes les informations sur le patrimoine matériel (équipements, sites). Mise en place de <strong>6 micro-frontends</strong> et <strong>3 librairies</strong> partagées.",
      period2: 'Fév 2021 → Juin 2022',
      project2Title: "QIRIN — Refonte de l'assurance crédit",
      project2Role: 'Développeur Senior Fullstack',
      project2Desc: "Refonte complète de l'application legacy <em>IRP</em> de traitement des demandes d'assurance crédit. Développement de composants front, d'endpoints GraphQL et déploiement AWS en autonomie.",
      period3: 'Août 2019 → Jan 2021',
      project3Title: 'Purple Rave & FCW — Signature et contact bancaires',
      project3Role: 'Senior développeur front-end Angular',
      project3Desc: "<strong>Purple Rave</strong> : module de signature à distance d'actes de vente bancaires. <strong>FCW</strong> : formulaire de contact web mutualisé pour toutes les Caisses d'Épargne et Banques Populaires, qui s'adapte aux spécificités de chaque banque.",
      period4: 'Sept 2016 → Juillet 2018',
      project4Title: 'HUB & Cartes Bancaires — CENET',
      project4Role: 'Développeur Fullstack',
      project4Desc: 'Évolution du module de gestion des cartes bancaires sur <em>CENET</em>, application de gestion des comptes bancaires pour les clients entreprises (CA > 2,5 M€). Développement front Angular et APIs Node.js / Express / MySQL.',
      contactTitle: 'Travaillons ensemble',
      contactSubtitle: 'Une question, une mission, un café virtuel ? La réponse arrive vite.',
      labelPhone: 'Téléphone',
      labelLocation: 'Localisation',
      contactCta: '<strong>Disponible ASAP</strong> — ouvert au CDI, à la mission freelance ou au portage.',
      contactCtaBtn: 'Démarrer une conversation',
      footerText: 'Fait à la main avec HTML, CSS et un peu de JavaScript.',
      pageTitle: 'Oloufemi Romaric ADEKAMBI — Développeur Fullstack Angular · Node.js',
      metaDescription: "Portfolio d'Oloufemi Romaric ADEKAMBI, développeur Fullstack JavaScript (Angular, Node.js) avec 8 ans d'expérience sur des projets banque, assurance et énergie. Disponible ASAP.",
      ogTitle: 'Oloufemi Romaric ADEKAMBI — Développeur Fullstack',
      ogDescription: "8 ans d'expérience Angular / Node.js. Disponible ASAP pour vos projets à fort impact."
    },
    en: {
      navHome: 'Home',
      navAbout: 'About',
      navProjects: 'Projects',
      navContact: 'Contact',
      navDownloadCv: 'Download resume',
      langToggleLabel: 'Language choice',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      heroBadge: '<span class="pulse" aria-hidden="true"></span>Available ASAP',
      heroEyebrow: 'Fullstack JavaScript Developer',
      heroLead: '8 years building interfaces and APIs for banking, insurance and energy. Angular · Node.js · GraphQL. Ready for your high-impact projects.',
      ctaSeeProjects: 'See my projects',
      ctaContactMe: 'Get in touch',
      heroDownloadCv: '↓ Download resume',
      statYearsLabel: 'years of experience',
      statClientsLabel: 'major accounts',
      statWatchLabel: 'continuous learning',
      scrollHintLabel: 'Go to the About section',
      portraitAlt: 'Portrait of Oloufemi Romaric ADEKAMBI',
      aboutTitle: 'About',
      aboutSubtitle: 'A developer at ease on both sides of the stack, obsessed with code quality and user experience.',
      aboutBioP1: "For <strong>8 years</strong> I've thrived as a Fullstack JavaScript developer on varied projects in <strong>banking</strong>, <strong>insurance</strong> and <strong>energy</strong>. From rebuilding legacy applications to rolling out nationwide micro-frontend architectures, I put my Angular and Node.js expertise to work for demanding product teams.",
      aboutBioP2: 'Today I want to bring that expertise to new high-impact projects: visible products, large user bases, teams that push each other further.',
      eduTitle: 'Academic background',
      eduItem1: "<strong>ISTIC — Université de Rennes 1</strong><br/>Master's in Software Engineering · work-study program",
      eduItem2: "<strong>UFR — Université de Rouen</strong><br/>Master's in Software Engineering",
      eduItem3: "<strong>Faculté des Sciences et Techniques de Fès</strong><br/>Bachelor's in Computer Science",
      skillsTitle: 'Technical skills',
      skillLangages: 'Languages',
      skillFrontResponsive: 'Front & Responsive',
      skillFrameworks: 'Frameworks',
      skillLibs: 'Libraries',
      skillQuality: 'Quality',
      skillIndustrialisation: 'Build & Deployment',
      qualityTag1: 'Unit tests',
      qualityTag3: 'Code reviews (MR/PR)',
      projectsTitle: 'Projects & missions',
      projectsSubtitle: 'Four missions that sum up the last 8 years — from managing national-scale incidents to rebuilding a credit insurance platform.',
      period1: 'May 2022 → present',
      project1Title: 'PLASMA — National asset management',
      project1Role: 'Lead Front-end Developer (Angular)',
      project1Desc: 'National tool that lets RTE staff report and track incidents, and access all information on physical assets (equipment, sites). Rolled out <strong>6 micro-frontends</strong> and <strong>3 shared libraries</strong>.',
      period2: 'Feb 2021 → Jun 2022',
      project2Title: 'QIRIN — Credit insurance platform rebuild',
      project2Role: 'Senior Fullstack Developer',
      project2Desc: 'Full rebuild of the legacy <em>IRP</em> application handling credit insurance applications. Built front-end components and GraphQL endpoints, and handled AWS deployment independently.',
      period3: 'Aug 2019 → Jan 2021',
      project3Title: 'Purple Rave & FCW — Banking e-signature and contact forms',
      project3Role: 'Senior Front-end Developer (Angular)',
      project3Desc: "<strong>Purple Rave</strong>: remote e-signature module for bank sale deeds. <strong>FCW</strong>: shared web contact form used by all Caisses d'Épargne and Banques Populaires branches, adapting to each bank's specifics.",
      period4: 'Sep 2016 → Jul 2018',
      project4Title: 'HUB & Bank Cards — CENET',
      project4Role: 'Fullstack Developer',
      project4Desc: 'Evolved the bank card management module on <em>CENET</em>, an account management application for corporate clients (revenue > €2.5M). Built Angular front-end and Node.js / Express / MySQL APIs.',
      contactTitle: "Let's work together",
      contactSubtitle: "A question, a mission, a virtual coffee? You'll hear back fast.",
      labelPhone: 'Phone',
      labelLocation: 'Location',
      contactCta: '<strong>Available ASAP</strong> — open to permanent roles, freelance missions or contracting.',
      contactCtaBtn: 'Start a conversation',
      footerText: 'Handcrafted with HTML, CSS and a bit of JavaScript.',
      pageTitle: 'Oloufemi Romaric ADEKAMBI — Fullstack Angular · Node.js Developer',
      metaDescription: 'Portfolio of Oloufemi Romaric ADEKAMBI, Fullstack JavaScript developer (Angular, Node.js) with 8 years of experience on banking, insurance and energy projects. Available ASAP.',
      ogTitle: 'Oloufemi Romaric ADEKAMBI — Fullstack Developer',
      ogDescription: '8 years of Angular / Node.js experience. Available ASAP for your high-impact projects.'
    }
  };

  // Année dans le footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header : ombre au scroll
  const onScroll = () => {
    if (window.scrollY > 10) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Langue (FR par défaut, EN selon la langue du navigateur, choix mémorisé) ---
  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.fr;
    currentLang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    if (dict.pageTitle) document.title = dict.pageTitle;
    if (metaDescription && dict.metaDescription) metaDescription.setAttribute('content', dict.metaDescription);
    if (metaOgTitle && dict.ogTitle) metaOgTitle.setAttribute('content', dict.ogTitle);
    if (metaOgDescription && dict.ogDescription) metaOgDescription.setAttribute('content', dict.ogDescription);

    htmlEl.setAttribute('lang', lang);

    if (burger) {
      const open = nav ? nav.classList.contains('open') : false;
      burger.setAttribute('aria-label', open ? dict.menuCloseLabel : dict.menuOpenLabel);
    }

    langButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-option') === lang));
    });
  };

  const detectDefaultLang = () => {
    const stored = localStorage.getItem('lang');
    if (stored === 'fr' || stored === 'en') return stored;
    const browserLang = navigator.language || (navigator.languages && navigator.languages[0]) || 'fr';
    return browserLang.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  };

  applyLanguage(detectDefaultLang());

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-option');
      if (lang === currentLang) return;
      applyLanguage(lang);
      localStorage.setItem('lang', lang);
    });
  });

  // Menu burger mobile
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      const dict = translations[currentLang] || translations.fr;
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? dict.menuCloseLabel : dict.menuOpenLabel);
    });
    navLinks.forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      const dict = translations[currentLang] || translations.fr;
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', dict.menuOpenLabel);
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
