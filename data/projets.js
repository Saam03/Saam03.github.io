/* =========================================================
   TES PROJETS
   categorie : "engineering" | "analyse" | "ia" | "dev"
   vedette   : true pour l'afficher en grand en haut
   Textes : { fr: "...", en: "..." }
   ========================================================= */
window.PROJETS = [
  {
    titre: { fr: "Mes offres d'emploi", en: "Daily job-offer pipeline" },
    categorie: "engineering", vedette: true, annee: "2026",
    resume: {
      fr: "Pipeline automatisé qui collecte chaque matin les offres Data (Paris, Royaume-Uni, Suisse, Luxembourg, Inde, Japon) depuis Google Jobs, Adzuna et 33 sites carrières (Greenhouse, Lever, SmartRecruiters), puis les classe selon leur correspondance avec un CV.",
      en: "Automated pipeline that collects Data job offers every morning (Paris, UK, Switzerland, Luxembourg, India, Japan) from Google Jobs, Adzuna and 33 career sites (Greenhouse, Lever, SmartRecruiters), then ranks them by how well they match a CV."
    },
    points: {
      fr: ["Collecte multi-sources en Node.js, normalisation et dédoublonnage",
           "Orchestration quotidienne avec GitHub Actions et publication sur GitHub Pages",
           "Score de correspondance CV ↔ offre basé sur l'extraction de compétences"],
      en: ["Multi-source ingestion in Node.js, normalisation and de-duplication",
           "Daily orchestration with GitHub Actions, published on GitHub Pages",
           "CV ↔ offer matching score based on skill extraction"]
    },
    stack: ["Node.js", "REST APIs", "GitHub Actions", "GitHub Pages"],
    github: "https://github.com/Saam03/mes-offres-emploi", demo: ""
  },
  {
    titre: { fr: "Jeux Olympiques : scraping & dataviz", en: "Olympic Games: scraping & dataviz" },
    categorie: "engineering", vedette: true, annee: "2025",
    resume: {
      fr: "Projet Data Consultant (ENSITECH) : extraction complète des statistiques olympiques (athlètes, nations, sports), nettoyage puis visualisations interactives : classements, cartes, top médaillés par genre.",
      en: "Data Consultant project (ENSITECH): end-to-end extraction of Olympic statistics (athletes, nations, sports), cleaning, then interactive visuals: rankings, maps, top medallists by gender."
    },
    points: {
      fr: ["Scraping avec requests et BeautifulSoup, export en JSON structuré", "Nettoyage et transformation avec pandas", "Graphiques interactifs avec Plotly"],
      en: ["Scraping with requests and BeautifulSoup, structured JSON export", "Cleaning and transformation with pandas", "Interactive charts with Plotly"]
    },
    stack: ["Python", "BeautifulSoup", "pandas", "Plotly"],
    github: "https://github.com/Saam03/DataVizAthlete", demo: ""
  },
  {
    titre: { fr: "Analyse de trafic urbain avec PySpark", en: "Urban traffic analysis with PySpark" },
    categorie: "engineering", annee: "2026",
    resume: {
      fr: "Mini-projet Big Data de bout en bout façon « NYC Taxi » : nettoyage de logs de trajets, enrichissement (vitesse moyenne) et agrégats pour l'équipe BI.",
      en: "End-to-end Big Data mini-project in the style of “NYC Taxi”: cleaning trip logs, enrichment (average speed) and aggregates for the BI team."
    },
    points: {
      fr: ["Gestion des dates et des prix aberrants", "Revenu par heure, zones les plus fréquentées", "Export de données propres"],
      en: ["Handling dates and outlier fares", "Revenue per hour, busiest zones", "Clean data export"]
    },
    stack: ["PySpark", "Spark SQL", "Python"],
    github: "https://github.com/Saam03/Projets/tree/main/Python/PySpark", demo: ""
  },
  {
    titre: { fr: "Dashboards Power BI", en: "Power BI dashboards" },
    categorie: "analyse", annee: "2025",
    resume: {
      fr: "Quatre tableaux de bord conçus de A à Z, dont QuickShop, un dashboard e-commerce multi-pages : suivi des ventes, rentabilité clients, impact des promotions et analyse de Pareto. Aussi CryptoWatch, TaskFlow et GlobeTrotter.",
      en: "Four dashboards built from scratch, including QuickShop, a multi-page e-commerce dashboard: sales tracking, customer profitability, promotion impact and Pareto analysis. Plus CryptoWatch, TaskFlow and GlobeTrotter."
    },
    points: {
      fr: ["Préparation des données avec Power Query et mesures DAX", "Storytelling et ergonomie des rapports"],
      en: ["Data preparation with Power Query and DAX measures", "Report storytelling and usability"]
    },
    stack: ["Power BI", "DAX", "Power Query"],
    github: "https://github.com/Saam03/Projets/tree/main/PowerBI", demo: ""
  },
  {
    titre: { fr: "Indicateurs socio-économiques", en: "Socio-economic indicators" },
    categorie: "ia", annee: "2025",
    resume: {
      fr: "Analyse complète d'un jeu de données pays : tests d'hypothèses (PIB, chômage, espérance de vie) puis modèles prédictifs.",
      en: "Full analysis of a country dataset: hypothesis testing (GDP, unemployment, life expectancy) followed by predictive models."
    },
    points: {
      fr: ["Exploration et visualisation statistique", "Modélisation avec scikit-learn et XGBoost"],
      en: ["Statistical exploration and visualisation", "Modelling with scikit-learn and XGBoost"]
    },
    stack: ["Python", "pandas", "Seaborn", "scikit-learn", "XGBoost"],
    github: "https://github.com/Saam03/Projets/tree/main/Python/Visualisation", demo: ""
  },
  {
    titre: { fr: "LLM : de la tokenisation à la génération", en: "LLMs: from tokenisation to generation" },
    categorie: "ia", annee: "2026",
    resume: {
      fr: "Série de notebooks pour comprendre et implémenter les briques d'un grand modèle de langage : tokenisation, architecture, entraînement et génération.",
      en: "A series of notebooks to understand and implement the building blocks of a large language model: tokenisation, architecture, training and generation."
    },
    points: {
      fr: ["Implémentation en PyTorch", "Exercices guidés et autonomes"],
      en: ["Implementation in PyTorch", "Guided and independent exercises"]
    },
    stack: ["Python", "PyTorch", "NLP"],
    github: "https://github.com/Saam03/Projets/tree/main/Python/LLM", demo: ""
  },
  {
    titre: { fr: "Text mining par catégories", en: "Text mining by category" },
    categorie: "ia", annee: "2025",
    resume: {
      fr: "Analyse d'un corpus de textes : distribution des catégories, prétraitement et mots les plus représentatifs de chaque thème.",
      en: "Analysis of a text corpus: category distribution, preprocessing and the most representative words for each theme."
    },
    points: {
      fr: ["Nettoyage et stopwords avec NLTK", "Vectorisation avec scikit-learn"],
      en: ["Cleaning and stopwords with NLTK", "Vectorisation with scikit-learn"]
    },
    stack: ["Python", "NLTK", "scikit-learn", "Seaborn"],
    github: "https://github.com/Saam03/Projets/tree/main/Python/TextMining", demo: ""
  },
  {
    titre: { fr: "Qualité des vins (R)", en: "Wine quality analysis (R)" },
    categorie: "analyse", annee: "2024",
    resume: {
      fr: "Projet en équipe de trois : analyse statistique des vins rouges et blancs pour expliquer leur note de qualité, rapport rédigé avec Quarto.",
      en: "Team project (3 people): statistical analysis of red and white wines to explain their quality score, report written with Quarto."
    },
    points: {
      fr: ["ACP et clustering K-means", "Régression logistique ordinale pour prédire la note", "Rapport reproductible Quarto"],
      en: ["PCA and K-means clustering", "Ordinal logistic regression to predict the score", "Reproducible Quarto report"]
    },
    stack: ["R", "Quarto", { fr: "ACP", en: "PCA" }, "K-means"],
    github: "https://github.com/Saam03/Projets/tree/main/R", demo: ""
  },
  {
    titre: { fr: "Tests & qualité logicielle Java", en: "Java testing & software quality" },
    categorie: "dev", annee: "2023",
    resume: {
      fr: "Application Spring Boot (base de données + service web) développée en binôme, avec des tests d'intégration et de non-régression à chaque nouveau composant.",
      en: "Spring Boot application (database + web service) built in pairs, with integration and regression tests for every new component."
    },
    points: {
      fr: ["Tests unitaires avec Mockito", "Tests d'intégration Spring Boot", "Build Gradle"],
      en: ["Unit tests with Mockito", "Spring Boot integration tests", "Gradle build"]
    },
    stack: ["Java", "Spring Boot", "Mockito", "Gradle"],
    github: "https://github.com/Saam03/java", demo: ""
  },
  {
    titre: { fr: "Site web Eloquencia", en: "Eloquencia website" },
    categorie: "dev", annee: "2023",
    resume: {
      fr: "Site du concours d'éloquence : accueil, présentation de l'équipe, galerie photo et page du concours avec animations.",
      en: "Website for a public-speaking contest: home page, team, photo gallery and an animated contest page."
    },
    points: {
      fr: ["Intégration HTML / CSS responsive", "Animations JavaScript"],
      en: ["Responsive HTML / CSS", "JavaScript animations"]
    },
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Saam03/Projets/tree/main/site", demo: ""
  }
];
