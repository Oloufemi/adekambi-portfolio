# Portfolio — Oloufemi Romaric ADEKAMBI

Site portfolio personnel, statique (HTML / CSS / JS), sans dépendance de build.

## Lancer en local

Double-cliquer sur `index.html` ouvre directement le site dans le navigateur.

Pour un rendu plus fidèle (notamment les polices Google Fonts et les liens relatifs), servir le dossier via un petit serveur local :

```bash
python3 -m http.server 8080
```

Puis ouvrir http://localhost:8080.

## Structure

```
ADEKAMBI-portfolio/
├── index.html                  # page unique (sections ancrées)
├── assets/
│   ├── css/style.css           # styles + variables de couleur
│   ├── js/main.js              # menu mobile, scroll doux, apparitions
│   └── img/profile.png         # photo de profil
├── CV-Oloufemi-ADEKAMBI.pdf    # CV téléchargeable
└── README.md
```

## Éditer le contenu

Tout le contenu est en français dans `index.html`, bien délimité par des commentaires `<!-- SECTION -->` (NAV, HERO, À PROPOS, PROJETS, CONTACT, FOOTER). Pour modifier un projet, chercher le bloc `<article class="project-card">` correspondant.

## Changer la palette

Les couleurs sont centralisées en haut de `assets/css/style.css`, dans le bloc `:root` :

```css
--bg: #fef9f1;      /* fond crème */
--ink: #0f1035;     /* texte principal */
--accent: #3730a3;  /* indigo électrique */
--lime: #d4ff3a;    /* lime énergie */
--peach: #ff9b7a;   /* pêche chaude */
```

Les changer ici propage partout.

## Remplacer les visuels de projets

Les illustrations des 4 projets sont des SVG inline dans `index.html` (facilement remplaçables par une vraie image : remplacer le bloc `<div class="project-visual">...</div>` par `<div class="project-visual"><img src="assets/img/plasma.png" alt="…"></div>`).

## Déployer

**GitHub Pages** : pousser ce dossier sur une branche `main`, activer Pages dans Settings → Pages, choisir `main` / `root`.

**Netlify** : glisser-déposer le dossier sur https://app.netlify.com/drop.

**Vercel** : `vercel` depuis le dossier (CLI), ou importer le repo GitHub.

Aucune étape de build n'est nécessaire.

## Accessibilité

- Contrastes testés en WCAG AA.
- Navigation clavier opérationnelle (Tab / Entrée).
- `prefers-reduced-motion` respecté : les animations sont coupées pour les utilisateurs qui le demandent.
- Toutes les images ont un `alt`.
