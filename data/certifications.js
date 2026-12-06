/* =========================================================
   TES CERTIFICATIONS
   ---------------------------------------------------------
   Pour en ajouter une : copie un bloc { ... }, colle-le dans
   la liste et change les valeurs. N'oublie pas la virgule
   entre deux blocs. Elles s'affichent de la plus récente
   à la plus ancienne.

   Champs :
     nom        (obligatoire) Nom de la certification
                (garde le nom officiel, en général en anglais)
     organisme  (obligatoire) Ex. "Microsoft", "AWS", "Google"
     date       "AAAA-MM" : date d'obtention (ou date visée)
     statut     "obtenue" ou "en cours" (en préparation)
     code       Code de l'examen, ex. "DP-700" (facultatif)
     lien       URL de vérification (Credly, Microsoft Learn…) ou ""
     badge      Chemin d'une image dans assets/badges/ ou "" (facultatif)
     competences  Liste de mots-clés (facultatif)
     description  Facultatif : { fr: "...", en: "..." }

   Exemple à copier :

   {
     nom: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
     organisme: "Microsoft",
     date: "2026-11",
     statut: "obtenue",
     lien: "https://learn.microsoft.com/...",
     badge: "",
     competences: ["Power BI", "DAX", "Modélisation"]
   },
   ========================================================= */

window.CERTIFICATIONS = [

  // ← Ajoute tes nouvelles certifications ici.
  //   Quand tu en obtiens une : passe statut à "obtenue", mets la date
  //   et colle le lien de vérification (Credly / Microsoft Learn).

  {
    nom: "Microsoft Certified: Fabric Data Engineer Associate",
    organisme: "Microsoft",
    code: "DP-700",
    date: "",
    statut: "en cours",
    lien: "https://learn.microsoft.com/credentials/certifications/fabric-data-engineer-associate/",
    badge: "",
    competences: ["Microsoft Fabric", "Lakehouse", "Spark", "Pipelines"]
  },
  {
    nom: "Microsoft Certified: Azure Databricks Data Engineer Associate",
    organisme: "Microsoft",
    code: "DP-750",
    date: "",
    statut: "en cours",
    lien: "https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-750",
    badge: "",
    competences: ["Azure Databricks", "Delta Lake", "PySpark"]
  },
  {
    nom: "Databricks Certified Data Engineer Associate",
    organisme: "Databricks",
    code: "",
    date: "",
    statut: "en cours",
    lien: "https://www.databricks.com/learn/certification/data-engineer-associate",
    badge: "",
    competences: ["Databricks Lakehouse", "Delta Lake", "Spark SQL", "ETL"]
  }

];
