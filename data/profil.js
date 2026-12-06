/* =========================================================
   TON PROFIL
   Chaque texte existe en deux langues : { fr: "...", en: "..." }.
   Un texte identique dans les deux langues peut rester une simple
   chaîne "...".
   ========================================================= */
window.PROFIL = {
  prenom: "Cyril",
  nom: "Soupramaniane",
  sousTitres: {
    fr: ["Data Engineer", "Analytics Engineer", "Data Analyst"],
    en: ["Data Engineer", "Analytics Engineer", "Data Analyst"]
  },
  accroche: {
    fr: "Data Engineer diplômé, avec deux ans d'alternance en entreprise : ETL/ELT, SQL, pipelines et qualité de données, jusqu'aux tableaux de bord pour la direction. À l'aise aussi bien sur la technique que sur la restitution métier.",
    en: "Graduate Data Engineer with two years of work-study experience in industry: ETL/ELT, SQL, pipelines and data quality, all the way to executive dashboards. Equally comfortable with the technical side and with presenting results to the business."
  },
  // Tes passions, affichées dans le carnet de bord
  passions: [
    { icone: "plane", label: { fr: "Voyages", en: "Travel" } },
    { icone: "manga", label: { fr: "Manga", en: "Manga" } },
    { icone: "ball", label: { fr: "Football", en: "Football" } },
    { icone: "india", label: { fr: "L'Inde et ses cultures", en: "India & its cultures" } }
  ],

  disponibilite: {
    fr: "Disponible immédiatement · CDI en Data Engineering · Île-de-France",
    en: "Available now · Full-time Data Engineering role · Paris area"
  },

  aPropos: {
    fr: [
      "Diplômé d'un Master Data Engineer (ENSITECH) après un BUT Informatique, j'ai passé deux ans en alternance chez Plasseraud IP à construire des flux de données qui tournent en production.",
      "Concrètement : une dizaine de jobs Talend sur des millions de lignes (PostgreSQL, Oracle, MSSQL, Snowflake), des intégrations d'API SOAP et REST, des contrôles de Data Quality qui ont réduit de 98 % les anomalies, et des tableaux de bord Power BI pour le comité de direction.",
      "Disponible immédiatement, je cherche un CDI pour contribuer à des projets data ambitieux et durables. En dehors du travail : voyages, manga, football et une vraie passion pour l'Inde."
    ],
    en: [
      "I hold a Master's in Data Engineering (ENSITECH) and a Bachelor's in Computer Science, and spent two years as a work-study Data Engineer at Plasseraud IP building data flows that run in production.",
      "In practice: around ten Talend jobs on millions of rows (PostgreSQL, Oracle, MSSQL, Snowflake), SOAP and REST API integrations, Data Quality checks that cut anomalies by 98%, and Power BI dashboards for the executive committee.",
      "Available now, I'm looking for a permanent role to contribute to ambitious, long-lasting data projects. Outside work: travel, manga, football and a real passion for India."
    ]
  },

  chiffres: [
    { valeur: "2 ans", label: { fr: "d'alternance Data Engineer", en: "as a work-study Data Engineer" } },
    { valeur: "−98 %", label: { fr: "d'anomalies sur des millions de lignes", en: "anomalies on millions of rows" } },
    { valeur: "10+", label: { fr: "dashboards Power BI pour la direction", en: "Power BI dashboards for leadership" } }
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
      stack: ["Power Platform", "SharePoint"] }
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
