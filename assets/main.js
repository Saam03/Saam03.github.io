{
  const P = window.PROFIL, PROJ = window.PROJETS || [], CERTS = window.CERTIFICATIONS || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Textes de l'interface ---------- */
  const UI = {
    fr: {
      "nav.about": "Carnet de bord", "nav.journey": "Itinéraire", "nav.skills": "Compétences", "nav.projects": "Projets",
      "nav.certs": "Certifications", "nav.contact": "Me contacter",
      "hero.hello": "Bonjour, je suis", "hero.projects": "Voir mes projets", "hero.cv": "Télécharger mon CV",
      "t.pass": "Carte d'embarquement", "t.passenger": "Passager", "t.from": "Données brutes", "t.to": "Décisions",
      "t.flight": "Vol", "t.gate": "Porte", "t.seat": "Siège", "t.board": "Embarquement", "t.now": "Immédiat", "t.admit": "Embarquement prioritaire",
      "s.exp": "2024 → 2026", "s.dq": "Anomalies", "s.before": "avant", "s.after": "après", "s.dash": "pour la direction",
      "about.passions": "Ce qui me plaît", "gal.title": "Mes voyages", "gal.fav": "Ma préférée", "gal.note": "Des photos prises pendant mes voyages perso, pour le plaisir.",
      "route.intro": "Ma carrière, exécutée comme un pipeline : chaque escale est une étape réussie.",
      "r.work": "Expérience", "r.edu": "Formation", "r.ok": "✓ succès", "r.q": "◷ en attente",
      "r.nextT": "Prochaine escale\u00a0: votre équipe", "r.nextP": "Diplômé et disponible immédiatement pour un CDI en Data Engineering.",
      "skills.intro": "Ce que j'emporte dans mon bagage cabine", "skills.lang": "Langues, tamponnées dans mon passeport",
      "f.all": "Tous", "f.engineering": "Data Engineering", "f.analyse": "Analyse & BI", "f.ia": "IA & Machine Learning", "f.dev": "Développement",
      "p.more": "Tous mes dépôts sur GitHub →", "p.code": "Voir le code", "p.demo": "Démo", "p.featured": "À la une", "p.chap": "Chap.",
      "cert.page": "Page des visas", "cert.ok": "Délivré", "cert.wip": "En préparation", "cert.verify": "Vérifier ↗", "cert.info": "Programme ↗",
      "cert.empty": "Les prochains visas arrivent bientôt…",
      "c.tbc": "À suivre…", "c.title": "Prochaine escale\u00a0: votre équipe\u00a0?",
      "b.title": "Départs", "b.dest": "Destination", "b.status": "Statut", "b.ok": "À l'heure", "b.go": "Embarque",
      "st.engineering": "DATA ENG", "st.analyse": "BI", "st.ia": "IA / ML", "st.dev": "DEV",
      "c.text": "Diplômé et disponible immédiatement, je recherche un poste de Data Engineer, Analytics Engineer ou Data Analyst. Une question, une opportunité ? Écrivez-moi, je réponds rapidement.",
      "c.mail": "M'écrire", "foot.top": "Retour au départ ↑",
      "title": "Data Engineer", "months": ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
    },
    en: {
      "nav.about": "Logbook", "nav.journey": "Journey", "nav.skills": "Skills", "nav.projects": "Projects",
      "nav.certs": "Certifications", "nav.contact": "Contact me",
      "hero.hello": "Hi, I'm", "hero.projects": "See my projects", "hero.cv": "Download my CV",
      "t.pass": "Boarding pass", "t.passenger": "Passenger", "t.from": "Raw data", "t.to": "Decisions",
      "t.flight": "Flight", "t.gate": "Gate", "t.seat": "Seat", "t.board": "Boarding", "t.now": "Now", "t.admit": "Priority boarding",
      "s.exp": "2024 → 2026", "s.dq": "Anomalies", "s.before": "before", "s.after": "after", "s.dash": "for leadership",
      "about.passions": "What I enjoy", "gal.title": "My travels", "gal.fav": "My favourite", "gal.note": "Photos from my personal trips, taken for fun.",
      "route.intro": "My career, run like a pipeline: every stopover is a successful step.",
      "r.work": "Experience", "r.edu": "Education", "r.ok": "✓ success", "r.q": "◷ queued",
      "r.nextT": "Next stop: your team", "r.nextP": "Graduated and available now for a full-time Data Engineering role.",
      "skills.intro": "What I pack in my carry-on", "skills.lang": "Languages, stamped in my passport",
      "f.all": "All", "f.engineering": "Data Engineering", "f.analyse": "Analytics & BI", "f.ia": "AI & Machine Learning", "f.dev": "Development",
      "p.more": "All my repositories on GitHub →", "p.code": "View code", "p.demo": "Live demo", "p.featured": "Featured", "p.chap": "Ch.",
      "cert.page": "Visa page", "cert.ok": "Granted", "cert.wip": "In preparation", "cert.verify": "Verify ↗", "cert.info": "Syllabus ↗",
      "cert.empty": "New visas coming soon…",
      "c.tbc": "To be continued…", "c.title": "Next stop: your team?",
      "b.title": "Departures", "b.dest": "Destination", "b.status": "Status", "b.ok": "On time", "b.go": "Boarding",
      "st.engineering": "DATA ENG", "st.analyse": "BI", "st.ia": "AI / ML", "st.dev": "DEV",
      "c.text": "Graduated and available now, I'm looking for a Data Engineer, Analytics Engineer or Data Analyst role. A question or an opportunity? Drop me a line, I reply quickly.",
      "c.mail": "Email me", "foot.top": "Back to departure ↑",
      "title": "Data Engineer", "months": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
  };

  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
  const themeBtn = document.getElementById("theme-btn");
  const syncTheme = () => themeBtn && themeBtn.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "dark"));
  syncTheme();
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; store.set("theme", next); syncTheme();
  });
  let lang = store.get("lang") || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
  const t = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? "") : v;
  const u = k => UI[lang][k] ?? UI.fr[k] ?? k;
  const svg = (d, cls = "") => `<svg viewBox="0 0 24 24"${cls ? ` class="${cls}"` : ""}>${d}</svg>`;

  const ICONS = {
    pipeline: '<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M6 9v4a3 3 0 0 0 3 3h6"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    plane: '<path d="M10.5 13.5 3 11l1.5-1.5 8 1L17 6c1.2-1.2 3-1.5 3.5-1S20.2 7.3 19 8.5L14.5 13l1 8L14 22.5 11.5 15 8 18.5V21l-1.5 1-1-3.5L2 17.5l1-1.5h2.5z"/>',
    manga: '<path d="M3 5h8v14H3zM13 5h8v14h-8z"/><path d="M5 9h4M5 12h4M15 9l4 4M19 9l-4 4"/><path d="M11 5c.5-1 1.5-1 2 0"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10z"/><path d="M12 7V3M16 10l4-1M14.5 14.5l2.5 3.5M9.5 14.5 7 18M8 10 4 9"/>',
    india: '<path d="M12 4c-2.2 2.6-2.2 6.4 0 10 2.2-3.6 2.2-7.4 0-10z"/><path d="M12 14c-1.4-3.6-4.2-5.4-8-5 .4 3.6 3.4 5.4 8 5zM12 14c1.4-3.6 4.2-5.4 8-5-.4 3.6-3.4 5.4-8 5z"/><path d="M3 17c3 0 3 2 6 2s3-2 6-2 3 2 6 2"/>'
  };
  const GH = svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>');
  const EXT = svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>');
  const IN = svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>');
  const MAIL = svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>');
  const DL = svg('<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>');
  const ORG_LOGO = {
    microsoft: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="9.5" height="9.5" fill="#f25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900"/></svg>',
    databricks: '<svg viewBox="0 0 24 24"><path fill="#ff3621" d="M12 2 2 7.6l10 5.6 10-5.6zM2 11.2v2.4l10 5.6 10-5.6v-2.4l-10 5.6zM2 15.2v2.4L12 23l10-5.4v-2.4L12 20.8z"/></svg>'
  };
  const fmtDate = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${u("months")[+m - 1]} ${y}` : y; };

  /* Code-barres décoratif (toujours le même) */
  (() => {
    let x = 0, seed = 7, out = "";
    while (x < 116) { seed = (seed * 9301 + 49297) % 233280; const w = 1 + (seed % 3); out += `<rect x="${x}" y="0" width="${w}" height="34"/>`; x += w + 2 + (seed % 3); }
    $("#barcode").innerHTML = out;
  })();

  function render() {
    document.documentElement.lang = lang;
    const full = `${P.prenom} ${P.nom}`;
    document.title = `${full} · ${u("title")}`;
    $$("[data-bind]").forEach(el => { const k = el.dataset.bind; if (k === "intro") { el.innerHTML = esc(t(P[k])).replace(/\*\*(.+?)\*\*/g, "<mark>$1</mark>"); return; } el.textContent = k === "nomComplet" ? full : t(P[k]); });
    $$("[data-i18n]").forEach(el => el.textContent = u(el.dataset.i18n));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $$('[data-link="github"]').forEach(a => a.href = P.liens.github);
    $("#t-name").textContent = `${P.nom.toUpperCase()} / ${P.prenom.toUpperCase()}`;
    if (P.liens.cv) { $("#cv-btn").href = t(P.liens.cv); $("#cv-btn").hidden = false; }

    /* Tableau des départs : un flux de données, comme un vol */
    const flights = [["DE101", "Talend → Snowflake", "ok"], ["DE204", "SQL Server → Power BI", "ok"], ["DE307", "API REST → Data Lake", "ok"], ["DE410", lang === "fr" ? "Cyril → votre équipe" : "Cyril → your team", "go"]];
    $("#board").innerHTML = flights.map(f => `<tr><td>${f[0]}</td><td>${esc(f[1])}</td><td class="${f[2] === "go" ? "b" : ""}">${esc(u(f[2] === "go" ? "b.go" : "b.ok"))}</td></tr>`).join("");

    /* Chiffres clés + mini-graphiques */
    const c = P.chiffres || [];
    const viz = [
      `<div class="viz-time"><b></b></div><small class="viz-cap"><span>2024</span><span>2025</span><span>2026</span></small>`,
      `<div class="viz-bars"><div><span>${esc(u("s.before"))}</span><b style="width:100%"></b></div><div><span>${esc(u("s.after"))}</span><b style="width:4%"></b></div></div>`,
      `<div class="viz">${[38, 55, 47, 70, 62, 84, 76, 100].map((h, i) => `<i class="${i === 7 ? "hl" : ""}" style="height:${h}%"></i>`).join("")}</div>`
    ];
    $("#stats").innerHTML = c.map((s, i) => `<li><strong>${esc(s.valeur)}</strong><span>${esc(t(s.label))}</span>${viz[i] || ""}</li>`).join("");

    /* Carnet de bord */
    $("#about").innerHTML = (t(P.aPropos) || []).map(p => `<p>${esc(p)}</p>`).join("");
    $("#passions").innerHTML = (P.passions || []).map(p => `<li>${svg(ICONS[p.icone] || ICONS.plane)}${esc(t(p.label))}</li>`).join("");

    $("#gallery").innerHTML = (P.photos || []).map(ph => `
      <figure class="reveal${ph.large ? " large" : ""}${ph.prefere ? " fav" : ""}">${ph.prefere ? `<span class="fav-tag">${esc(u("gal.fav"))}</span>` : ""}
        <picture><source srcset="${esc(ph.src)}.webp" type="image/webp"><img src="${esc(ph.src)}.jpg" alt="${esc(t(ph.legende))}" loading="lazy"></picture>
        <figcaption>${esc(t(ph.legende))}</figcaption>
      </figure>`).join("");

    /* Itinéraire = pipeline */
    const stops = [
      ...(P.formation || []).map(e => ({ ...e, kind: "edu" })),
      ...(P.experiences || []).map(e => ({ ...e, kind: "work" }))
    ].sort((a, b) => String(a.debut).localeCompare(String(b.debut)));
    const nStops = stops.length;
    stops.reverse();
    $("#route").innerHTML = '<span class="packet" aria-hidden="true"></span><span class="packet p2" aria-hidden="true"></span><span class="packet p3" aria-hidden="true"></span>' + `
      <li class="stop next reveal">
        <span class="stop-code">???</span>
        <div class="stop-card">
          <div class="stop-meta"><span>${String(nStops + 1).padStart(2, "0")}</span><span class="kind">CDI</span><span class="run q">${esc(u("r.q"))}</span></div>
          <h3>${esc(u("r.nextT"))}</h3>
          <p>${esc(u("r.nextP"))}</p>
        </div>
      </li>` +
      stops.map((e, i) => `
      <li class="stop ${e.kind} reveal">
        <span class="stop-code">${esc(e.code || "")}</span>
        <div class="stop-card">
          <div class="stop-meta"><span>${String(nStops - i).padStart(2, "0")}</span><span class="kind">${esc(u(e.kind === "work" ? "r.work" : "r.edu"))}</span><span>${esc(t(e.periode))}</span><span class="run">${esc(u("r.ok"))}</span></div>
          <h3>${esc(t(e.titre))}</h3>
          <div class="where">${esc(t(e.lieu))}</div>
          ${e.texte ? `<p>${esc(t(e.texte))}</p>` : ""}
          ${t(e.points)?.length ? `<ul class="points">${t(e.points).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${e.stack?.length ? `<ul class="tags">${e.stack.map(x => `<li>${esc(t(x))}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("");

    /* Compétences */
    $("#skills").innerHTML = P.competences.map(g => `
      <article class="tag-card reveal">
        <h3>${svg(ICONS[g.icone] || ICONS.code)}${esc(t(g.groupe))}</h3>
        <ul class="tags">${t(g.items).map(i => `<li>${esc(t(i))}</li>`).join("")}</ul>
      </article>`).join("");
    $("#langs").innerHTML = (P.langues || []).map(l => `<li class="stamp reveal"><b>${esc(l.code)}</b><span>${esc(t(l.nom))}</span><small>${esc(t(l.niveau))}</small></li>`).join("");

    /* Projets = cartes postales */
    const sorted = [...PROJ].sort((a, b) => (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0));
    $("#projects").innerHTML = sorted.map((p, i) => `
      <article class="postcard reveal" data-cat="${esc(p.categorie)}">
        <div class="pc-top">
          <div>
            <span class="pc-chap"><b>${esc(u("p.chap"))} ${String(i + 1).padStart(2, "0")}</b> · ${esc(p.annee || "")}</span>
            <h3>${esc(t(p.titre))}${p.vedette ? `<span class="feat">${esc(u("p.featured"))}</span>` : ""}</h3>
          </div>
          <span class="pc-stamp">${esc(u("st." + p.categorie))}<i>${esc(p.annee || "")}</i></span>
        </div>
        <p>${esc(t(p.resume))}</p>
        ${t(p.points)?.length ? `<ul class="points">${t(p.points).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <ul class="tags">${(p.stack || []).map(s => `<li>${esc(t(s))}</li>`).join("")}</ul>
        <div class="pc-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${GH}${esc(u("p.code"))}</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${EXT}${esc(u("p.demo"))}</a>` : ""}
        </div>
      </article>`).join("");
    applyFilter();

    /* Certifications = visas */
    const isOk = c => (c.statut || "obtenue").toLowerCase().startsWith("obt");
    const certs = [...CERTS].sort((a, b) => (isOk(b) - isOk(a)) || String(b.date || "").localeCompare(String(a.date || "")));
    $("#certs").innerHTML = certs.length ? certs.map(c => {
      const ok = isOk(c), logo = ORG_LOGO[String(c.organisme || "").toLowerCase()];
      const initials = esc(String(c.organisme || c.nom).split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase());
      return `
      <article class="visa ${ok ? "ok" : "wip"} reveal">
        <span class="v-status">${esc(u(ok ? "cert.ok" : "cert.wip"))}</span>
        <div class="v-top">
          <div class="v-logo">${c.badge ? `<img src="${esc(c.badge)}" alt="" loading="lazy">` : (logo || initials)}</div>
          <div><h3>${esc(t(c.nom))}</h3><div class="v-org">${esc(c.organisme)}${c.code ? ` · <b>${esc(c.code)}</b>` : ""}</div></div>
        </div>
        ${c.description ? `<p class="v-org">${esc(t(c.description))}</p>` : ""}
        ${c.competences?.length ? `<ul class="tags">${c.competences.map(s => `<li>${esc(t(s))}</li>`).join("")}</ul>` : ""}
        <div class="v-foot"><span>${esc(fmtDate(c.date))}</span>${c.lien ? `<a href="${esc(c.lien)}" target="_blank" rel="noopener">${esc(u(ok ? "cert.verify" : "cert.info"))}</a>` : ""}</div>
      </article>`;
    }).join("") : `<p class="empty">${esc(u("cert.empty"))}</p>`;

    /* Contact */
    const L = P.liens, cl = [];
    if (L.email) cl.push(`<a class="btn" href="mailto:${esc(L.email)}">${MAIL}${esc(u("c.mail"))}</a>`);
    if (L.linkedin) cl.push(`<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">${IN}LinkedIn</a>`);
    if (L.github) cl.push(`<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">${GH}GitHub</a>`);
    if (L.cv) cl.push(`<a class="btn" href="${esc(t(L.cv))}" download>${DL}CV</a>`);
    $("#contact-links").innerHTML = cl.join("");
    $("#c-mail").textContent = L.email || "";
    $("#year").textContent = new Date().getFullYear();
    observe();
  }

  /* ---------- Filtres projets ---------- */
  let filter = "tous";
  function applyFilter() {
    $$(".postcard").forEach(c => c.classList.toggle("hide", filter !== "tous" && c.dataset.cat !== filter));
    $$("[data-filter]").forEach(b => { const on = b.dataset.filter === filter; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
  }
  $$("[data-filter]").forEach(b => b.addEventListener("click", () => { filter = b.dataset.filter; applyFilter(); }));

  /* ---------- Apparition au défilement ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1, rootMargin: "0px 0px -30px 0px" }) : null;
  function observe() { $$(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in")); }

  /* ---------- Langue ---------- */
  $$(".lang button").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; store.set("lang", lang); render(); }));

  /* ---------- Menu mobile ---------- */
  const menu = $("#menu"), burger = $("#burger");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$("#menu a").forEach(a => a.addEventListener("click", closeMenu));
  addEventListener("keydown", e => e.key === "Escape" && closeMenu());

  /* ---------- Lien actif ---------- */
  if (io) {
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => so.observe(s));
  }

  const tick = () => { const d = new Date(); $("#clock").textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
  tick(); setInterval(tick, 30000);

  render();
}
