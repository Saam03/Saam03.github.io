/* =========================================================
   TON PROFIL
   Chaque texte existe en deux langues : { fr: "...", en: "..." }.
   Un texte identique dans les deux langues peut rester une simple
   chaîne "...".
   ========================================================= */
window.PROFIL = {
  prenom: "Cyril",
  nom: "Soupramaniane",
  titre: "Data Engineer",
  photo: "assets/img/portrait",

  intro: {
    fr: "Je viens de terminer mon Master Data Engineer à l'ENSITECH, après deux ans d'alternance chez Plasseraud IP. Là-bas, j'ai surtout travaillé sur des flux Talend, du SQL, de la qualité de données et des tableaux de bord Power BI. Je cherche maintenant un CDI en Île-de-France.",
    en: "I've just finished my Master's in Data Engineering at ENSITECH, after two years as a work-study Data Engineer at Plasseraud IP. There I mostly worked on Talend flows, SQL, data quality and Power BI dashboards. I'm now looking for a permanent role in the Paris area."
  },
  disponibilite: {
    fr: "Disponible tout de suite",
    en: "Available now"
  },

  aPropos: {
    fr: [
      "Ce qui me plaît dans la data, c'est le moment où des données en désordre deviennent fiables et que quelqu'un peut enfin s'en servir pour décider. Chez Plasseraud IP, j'ai par exemple mis en place des contrôles de qualité sur une base de brevets de plusieurs millions de lignes : le nombre d'anomalies a baissé de 98 %.",
      "En dehors du travail, j'aime voyager, notamment en Inde et au Japon. Je suis aussi fan de mangas et de foot."
    ],
    en: [
      "What I like about data is the moment when messy data becomes reliable and someone can finally use it to make a decision. At Plasseraud IP, for example, I set up quality checks on a patent database of several million rows, which cut anomalies by 98%.",
      "Outside work, I love travelling, especially in India and Japan. I'm also a big fan of manga and football."
    ]
  },

  // Tes passions (petites vignettes dans le carnet de bord)
  passions: [
    { icone: "plane", label: { fr: "Voyages", en: "Travel" } },
    { icone: "manga", label: { fr: "Manga", en: "Manga" } },
    { icone: "ball", label: { fr: "Football", en: "Football" } },
    { icone: "india", label: { fr: "L'Inde", en: "India" } }
  ],

  // Photos de la section « En dehors du travail » (sans extension : .webp et .jpg existent). prefere: true = grande case ; large: true = case large
  photos: [
    { src: "assets/img/kinkakuji", prefere: true,
      legende: { fr: "Kinkaku-ji, le Pavillon d'or, Kyoto", en: "Kinkaku-ji, the Golden Pavilion, Kyoto" } },
    { src: "assets/img/nijo-karamon",
      legende: { fr: "Porte Karamon, château de Nijō, Kyoto", en: "Karamon Gate, Nijō Castle, Kyoto" } },
    { src: "assets/img/thanjavur-temple",
      legende: { fr: "Temple de Brihadeeswarar, Thanjavur", en: "Brihadeeswarar Temple, Thanjavur" } },
    { src: "assets/img/gopuram-jour",
      legende: { fr: "Un gopuram en Inde du Sud", en: "A gopuram in South India" } },
    { src: "assets/img/camp-nou", large: true,
      legende: { fr: "Camp Nou, Barça – Newcastle en Ligue des champions", en: "Camp Nou, Barça vs Newcastle in the Champions League" } }
  ],

  chiffres: [
    { valeur: "2 ans", label: { fr: "d'alternance en Data Engineering", en: "work-study in Data Engineering" } },
    { valeur: "−98 %", label: { fr: "d'anomalies sur une base de brevets", en: "anomalies on a patent database" } },
    { valeur: "10+", label: { fr: "tableaux de bord Power BI livrés", en: "Power BI dashboards delivered" } }
  ],

  // Laisse une valeur vide ("") pour masquer le lien correspondant.
  liens: {
    github: "https://github.com/Saam03",
    linkedin: "https://www.linkedin.com/in/cyril-soupramaniane-6a173321b/",
    email: "soupramanianecyrilcontact@gmail.com",
    cv: "assets/CV-Cyril-Soupramaniane-Data-Engineer.pdf"
  },

  competences: [
    { groupe: "Data Engineering", icone: "pipeline",
      items: ["Talend", "ESB", "ETL / ELT", "Pipelines", "Data Quality", { fr: "APIs SOAP / REST", en: "SOAP / REST APIs" }, "Web scraping"] },
    { groupe: { fr: "Bases & Cloud", en: "Databases & Cloud" }, icone: "db",
      items: ["SQL Server (MSSQL)", "Oracle", "PostgreSQL", "Snowflake", "AWS", "MongoDB", "HBase", "Spark"] },
    { groupe: { fr: "Développement", en: "Development" }, icone: "code",
      items: ["Python", "R", "SQL", "Java", "Git / GitLab", "Docker", "HTML / CSS / JS"] },
    { groupe: { fr: "Analyse & BI", en: "Analytics & BI" }, icone: "chart",
      items: ["Power BI", "Tableau", "pandas", "Plotly", "scikit-learn", { fr: "ACP, K-means", en: "PCA, K-means" }] },
    { groupe: { fr: "Outils & méthodes", en: "Tools & practices" }, icone: "tools",
      items: ["Power Platform", "SharePoint", "Microsoft 365", "Agile", "CI/CD", "Asana", "Trello"] },
  ],

  // Langues, affichées en tampons de passeport
  langues: [
    { code: "FR", nom: { fr: "Français", en: "French" }, niveau: { fr: "Natif", en: "Native" } },
    { code: "TA", nom: { fr: "Tamoul", en: "Tamil" }, niveau: { fr: "Natif", en: "Native" } },
    { code: "EN", nom: { fr: "Anglais", en: "English" }, niveau: { fr: "Professionnel", en: "Professional" } },
    { code: "ES", nom: { fr: "Espagnol", en: "Spanish" }, niveau: { fr: "Professionnel", en: "Professional" } },
    { code: "JA", nom: { fr: "Japonais", en: "Japanese" }, niveau: { fr: "Notions", en: "Basic" } }
  ],

  /* Expériences et formation forment ton « itinéraire ».
     code  : 3 lettres affichées comme un code d'aéroport
     debut : "AAAA-MM", sert à trier les escales */
  experiences: [
    { periode: { fr: "Mars – juin 2026", en: "Mar – Jun 2026" },
      code: "GOT", debut: "2026-03",
      titre: { fr: "Consultant données (CDD temps partiel)", en: "Data Consultant (part-time)" },
      lieu: "Guild Open Tech · Paris (hybride)",
      points: {
        fr: ["Web scraping de données sur les athlètes olympiques (BeautifulSoup, Requests)",
             "Analyse et visualisation en Python et Plotly : classements, cartes, top médaillés par genre",
             "Analyse statistique de la qualité des vins en R (ACP, K-means, régression logistique ordinale)",
             "Dashboard Power BI e-commerce multi-pages : ventes, rentabilité clients, impact des promotions, Pareto",
             "Développement et déploiement d'un site communautaire (forum) avec authentification"],
        en: ["Web scraping of Olympic athlete data (BeautifulSoup, Requests)",
             "Analysis and visualisation with Python and Plotly: rankings, maps, top medallists by gender",
             "Statistical analysis of wine quality in R (PCA, K-means, ordinal logistic regression)",
             "Multi-page e-commerce Power BI dashboard: sales, customer profitability, promotion impact, Pareto",
             "Built and deployed a community website (forum) with authentication"]
      },
      stack: ["Python", "Plotly", "BeautifulSoup", "R", "Power BI", "Web"] },
    { periode: { fr: "Oct. 2024 – sept. 2026", en: "Oct 2024 – Sep 2026" },
      code: "PIP", debut: "2024-10",
      titre: { fr: "Alternant Data Engineer", en: "Data Engineer (work-study)" },
      lieu: "Plasseraud IP · Paris",
      points: {
        fr: ["Développement et optimisation d'une dizaine de jobs Talend intégrant PostgreSQL, Oracle et MSSQL sur plusieurs millions de lignes",
             "Réduction de 98 % des anomalies sur une base de données brevets grâce à des contrôles de Data Quality (Talend, Snowflake), en lien avec des prestataires externes",
             "Une dizaine de tableaux de bord Power BI pour le comité de direction et les chefs de service : KPIs RH, fidélisation, taux de charge, structuration du chiffre d'affaires",
             "Intégration de données via APIs : Kelio (SOAP), Lucca (REST), Office européen des brevets",
             "Pipeline ESB pour décentraliser le logiciel métier Alissia vers un outil de workflow et de facturation électronique"],
        en: ["Built and optimised around ten Talend jobs integrating PostgreSQL, Oracle and MSSQL data across several million rows",
             "Cut anomalies by 98% on a patent database with Data Quality checks (Talend, Snowflake), working with external vendors",
             "Around ten Power BI dashboards for the executive committee and department heads: HR, retention and workload KPIs, revenue structuring",
             "Data integration through APIs: Kelio (SOAP), Lucca (REST), European Patent Office",
             "ESB pipeline to decentralise the Alissia business software towards a workflow and e-invoicing tool"]
      },
      stack: ["Talend", "MSSQL", "Snowflake", "Power BI", "GitLab", "PostgreSQL", "Oracle", "SOAP / REST"] },
    { periode: { fr: "Avr.–juin 2023 & mars–juin 2024", en: "Apr–Jun 2023 & Mar–Jun 2024" },
      code: "VNF", debut: "2023-04",
      titre: { fr: "Stagiaire Développeur Outils Métiers", en: "Business Tools Developer (intern)" },
      lieu: "VNF – Voies Navigables de France · Paris",
      points: {
        fr: ["Application Power Platform de gestion des matricules de servomoteurs",
             "Site web de gestion des visites 5S (ateliers, visites périodiques, archivage)",
             "Structuration des données et digitalisation des processus opérationnels"],
        en: ["Power Platform app to manage actuator serial numbers",
             "Website to manage 5S inspections (workshops, periodic visits, archiving)",
             "Data structuring and digitalisation of operational processes"]
      },
      stack: ["Power Platform", "SharePoint"] },
    { periode: { fr: "Juil. 2022 – août 2024 (saisonnier)", en: "Jul 2022 – Aug 2024 (seasonal)" },
      code: "LTR", debut: "2022-07",
      titre: { fr: "Conseiller ventes (CDD)", en: "Sales Advisor (fixed-term)" },
      lieu: "Lagardère Travel Retail · Aéroport Paris-CDG",
      points: {
        fr: ["Accueil, conseil et vente auprès d'une clientèle internationale, en plusieurs langues",
             "Approvisionnement, mise en rayon, gestion des stocks et étiquetage",
             "Travail en équipe pour faire tourner plusieurs boutiques en même temps"],
        en: ["Welcoming, advising and selling to international customers, in several languages",
             "Restocking, shelving, stock management and labelling",
             "Teamwork to keep several shops running at the same time"]
      },
      stack: [{ fr: "Vente", en: "Sales" }, { fr: "Service client", en: "Customer service" }, { fr: "Gestion des stocks", en: "Stock management" }] }
  ],

  formation: [
    { periode: "2024 – 2026", code: "ENS", debut: "2024-09",
      titre: { fr: "Master Data Engineer (diplômé)", en: "Master's in Data Engineering (graduated)" },
      lieu: { fr: "ENSITECH · en alternance chez Plasseraud IP", en: "ENSITECH · work-study at Plasseraud IP" },
      texte: { fr: "Pipelines de données, modélisation et architecture, cloud AWS, machine learning, IA, Big Data (HBase, Spark), Snowflake, Docker.",
               en: "Data pipelines, data modelling and architecture, AWS cloud, machine learning, AI, Big Data (HBase, Spark), Snowflake, Docker." } },
    { periode: "2021 – 2024", code: "BUT", debut: "2021-09",
      titre: { fr: "BUT Informatique", en: "Bachelor's in Computer Science (BUT)" },
      lieu: { fr: "IUT de Villetaneuse", en: "IUT de Villetaneuse (Université Sorbonne Paris Nord)" },
      texte: { fr: "Développement d'applications (Java, Python, PHP), bases de données relationnelles et NoSQL, algorithmique, gestion de projet Agile, réseaux, développement web fullstack.",
               en: "Application development (Java, Python, PHP), relational and NoSQL databases, algorithms, Agile project management, networks, full-stack web development." } },
    { periode: "2018 – 2021", code: "BAC", debut: "2018-09",
      titre: { fr: "Baccalauréat, mention Bien", en: "French Baccalaureate, with honours" },
      lieu: "Lycée Bossuet Notre-Dame",
      texte: { fr: "Spécialités Mathématiques et Physique-Chimie.", en: "Majors in Mathematics and Physics-Chemistry." } }
  ]
};
