# Portfolio de Cyril Soupramaniane

Site statique (HTML, CSS, JavaScript, sans dépendance ni build), bilingue FR / EN, responsive, thème sombre / clair.

## Ajouter une certification

1. Ouvre `data/certifications.js`.
2. Copie l'exemple en commentaire, colle-le entre les crochets `[` `]` et remplis les champs.
3. (Facultatif) dépose l'image du badge dans `assets/badges/` et indique son chemin dans `badge`.
4. Enregistre et pousse sur GitHub : le site se met à jour tout seul en une minute environ.

```js
window.CERTIFICATIONS = [
  {
    nom: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    organisme: "Microsoft",
    date: "2026-11",
    statut: "obtenue",          // ou "en cours" (affiché « En préparation »)
    lien: "https://learn.microsoft.com/...",
    badge: "",
    competences: ["Power BI", "DAX"]
  },
];
```

## Modifier le reste

| Fichier | Contenu |
|---|---|
| `data/profil.js` | Nom, accroche, à propos, compétences, parcours, liens (LinkedIn, e-mail, CV) |
| `data/projets.js` | Projets affichés (`vedette: true` pour les mettre en avant) |
| `assets/style.css` | Couleurs et mise en page (variables en haut du fichier) |

Chaque texte s'écrit en deux langues : `{ fr: "...", en: "..." }`.

Pour ajouter ton CV : dépose le PDF dans `assets/` puis renseigne `liens.cv` dans `data/profil.js`. Le bouton « Télécharger mon CV » apparaît automatiquement.

## Voir le site en local

Ouvre simplement `index.html` dans ton navigateur.
