(() => {
  const P = window.PROFIL, PROJ = window.PROJETS || [], CERTS = window.CERTIFICATIONS || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Textes de l'interface ---------- */
  const UI = {
    fr: {
      "nav.about": "À propos", "nav.skills": "Compétences", "nav.projects": "Projets", "nav.certs": "Certifications",
      "nav.journey": "Parcours", "nav.contact": "Me contacter",
      "hero.hello": "Bonjour, je suis", "hero.projects": "Voir mes projets", "hero.cv": "Télécharger mon CV",
      "f.all": "Tous", "f.engineering": "Data Engineering", "f.analyse": "Analyse & BI", "f.ia": "IA & Machine Learning", "f.dev": "Développement",
      "p.more": "Tous mes dépôts sur GitHub →", "p.code": "Code", "p.demo": "Démo", "p.featured": "À la une",
      "cert.ok": "Obtenue", "cert.wip": "En préparation", "cert.verify": "Vérifier ↗", "cert.info": "Programme ↗",
      "j.exp": "Expérience professionnelle", "j.edu": "Formation",
      "cert.emptyT": "Certifications en préparation", "cert.emptyP": "Mes prochaines certifications apparaîtront ici dès leur obtention.",
      "c.title": "Travaillons ensemble",
      "c.text": "Diplômé et disponible immédiatement, je recherche un poste de Data Engineer, Analytics Engineer ou Data Analyst. Une question, une opportunité ? Écrivez-moi, je réponds rapidement.",
      "c.mail": "M'écrire", "foot.made": "Conçu et développé avec soin", "foot.top": "Haut de page ↑",
      "title": "Data Engineer", "months": ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
    },
    en: {
      "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects", "nav.certs": "Certifications",
      "nav.journey": "Journey", "nav.contact": "Contact me",
      "hero.hello": "Hi, I'm", "hero.projects": "See my projects", "hero.cv": "Download my CV",
      "f.all": "All", "f.engineering": "Data Engineering", "f.analyse": "Analytics & BI", "f.ia": "AI & Machine Learning", "f.dev": "Development",
      "p.more": "All my repositories on GitHub →", "p.code": "Code", "p.demo": "Live demo", "p.featured": "Featured",
      "cert.ok": "Earned", "cert.wip": "In preparation", "cert.verify": "Verify ↗", "cert.info": "Syllabus ↗",
      "j.exp": "Work experience", "j.edu": "Education",
      "cert.emptyT": "Certifications in progress", "cert.emptyP": "My upcoming certifications will appear here as soon as I earn them.",
      "c.title": "Let's work together",
      "c.text": "Graduated and available now, I'm looking for a Data Engineer, Analytics Engineer or Data Analyst role. A question or an opportunity? Drop me a line, I reply quickly.",
      "c.mail": "Email me", "foot.made": "Designed and built with care", "foot.top": "Back to top ↑",
      "title": "Data Engineer", "months": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
  };

  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
  let lang = store.get("lang") || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
  const t = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? "") : v;
  const u = k => UI[lang][k] ?? UI.fr[k] ?? k;

  const ICONS = {
    pipeline: '<path d="M4 6h6v4H4zM14 14h6v4h-6zM7 10v4a2 2 0 0 0 2 2h5"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
  };
  const GH = '<svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>';
  const EXT = '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  const IN = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>';
  const MAIL = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24"><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>';

  const CODE = {
    fr: `<span class="k">from</span> moi <span class="k">import</span> curiosite, rigueur

<span class="k">def</span> <span class="f">pipeline</span>(brut):
    data = <span class="f">extraire</span>(brut)    <span class="c"># API, SQL</span>
    data = <span class="f">nettoyer</span>(data)    <span class="c"># qualité</span>
    <span class="k">return</span> <span class="f">valoriser</span>(data) <span class="c"># BI</span>

<span class="f">pipeline</span>(<span class="s">"votre équipe"</span>)  <span class="c"># ✓ prêt</span>`,
    en: `<span class="k">from</span> me <span class="k">import</span> curiosity, rigour

<span class="k">def</span> <span class="f">pipeline</span>(raw):
    data = <span class="f">extract</span>(raw)      <span class="c"># APIs, SQL</span>
    data = <span class="f">clean</span>(data)      <span class="c"># quality</span>
    <span class="k">return</span> <span class="f">deliver</span>(data)  <span class="c"># BI</span>

<span class="f">pipeline</span>(<span class="s">"your team"</span>)  <span class="c"># ✓ ready</span>`
  };
  const ORG_LOGO = {
    microsoft: '<svg viewBox="0 0 24 24" class="org-svg"><rect x="2" y="2" width="9.5" height="9.5" fill="#f25022"/><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00"/><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef"/><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900"/></svg>',
    databricks: '<svg viewBox="0 0 24 24" class="org-svg"><path fill="#ff3621" d="M12 2 2 7.6l10 5.6 10-5.6zM2 11.2v2.4l10 5.6 10-5.6v-2.4l-10 5.6z"/><path fill="#ff3621" d="M2 17.2v2.4L12 25l10-5.4v-2.4L12 22.8z" transform="translate(0 -2)"/></svg>'
  };
  const fmtDate = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${u("months")[+m - 1]} ${y}` : y; };

  function render() {
    document.documentElement.lang = lang;
    const full = `${P.prenom} ${P.nom}`;
    document.title = `${full} · ${u("title")}`;
    $$("[data-bind]").forEach(el => {
      const k = el.dataset.bind;
      el.textContent = k === "nomComplet" ? full : t(P[k]);
    });
    $$("[data-i18n]").forEach(el => el.textContent = u(el.dataset.i18n));
    $$('[data-filter="engineering"]').forEach(el => el.textContent = u("f.engineering"));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $$('[data-link="github"]').forEach(a => a.href = P.liens.github);

    const cv = $("#cv-btn");
    if (P.liens.cv) { cv.href = P.liens.cv; cv.hidden = false; }

    $("#code").innerHTML = CODE[lang];
    $("#stats").innerHTML = (P.chiffres || []).map(c => `<li><strong>${esc(c.valeur)}</strong><span>${esc(t(c.label))}</span></li>`).join("");
    $("#about").innerHTML = (t(P.aPropos) || []).map(p => `<p>${esc(p)}</p>`).join("");

    $("#skills").innerHTML = P.competences.map(g => `
      <article class="card reveal">
        <div class="skill-ic"><svg viewBox="0 0 24 24">${ICONS[g.icone] || ICONS.code}</svg></div>
        <h3>${esc(t(g.groupe))}</h3>
        <ul class="tags">${t(g.items).map(i => `<li>${esc(t(i))}</li>`).join("")}</ul>
      </article>`).join("");

    const sorted = [...PROJ].sort((a, b) => (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0));
    $("#projects").innerHTML = sorted.map(p => `
      <article class="card project reveal${p.vedette ? " featured" : ""}" data-cat="${esc(p.categorie)}">
        <div class="meta"><span class="badge-cat">${esc(u("f." + p.categorie))}</span>
          <span>${p.vedette ? `<span class="star">${STAR}${esc(u("p.featured"))}</span> · ` : ""}${esc(p.annee || "")}</span></div>
        <h3>${esc(t(p.titre))}</h3>
        <p>${esc(t(p.resume))}</p>
        ${t(p.points)?.length ? `<ul class="points">${t(p.points).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <ul class="tags">${(p.stack || []).map(s => `<li>${esc(t(s))}</li>`).join("")}</ul>
        <div class="links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${GH}${esc(u("p.code"))}</a>` : ""}
          ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${EXT}${esc(u("p.demo"))}</a>` : ""}
        </div>
      </article>`).join("");
    applyFilter();

    const isOk = c => (c.statut || "obtenue").toLowerCase().startsWith("obt");
    const certs = [...CERTS].sort((a, b) => (isOk(b) - isOk(a)) || String(b.date || "").localeCompare(String(a.date || "")));
    $("#certs").innerHTML = certs.length ? certs.map(c => {
      const ok = isOk(c), logo = ORG_LOGO[String(c.organisme || "").toLowerCase()];
      const initials = esc(String(c.organisme || c.nom).split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase());
      return `
      <article class="card cert reveal">
        <div class="cert-top">
          <div class="cert-logo${logo && !c.badge ? " org" : ""}">${c.badge ? `<img src="${esc(c.badge)}" alt="" loading="lazy">` : (logo || initials)}</div>
          <div><h3>${esc(t(c.nom))}</h3><div class="org">${esc(c.organisme)}${c.code ? ` · <span class="code">${esc(c.code)}</span>` : ""}</div></div>
        </div>
        <span class="status ${ok ? "ok" : "wip"}">${ok ? "✓ " + esc(u("cert.ok")) : "◷ " + esc(u("cert.wip"))}</span>
        ${c.description ? `<p class="org">${esc(t(c.description))}</p>` : ""}
        ${c.competences?.length ? `<ul class="tags">${c.competences.map(s => `<li>${esc(t(s))}</li>`).join("")}</ul>` : ""}
        <div class="foot"><span>${esc(fmtDate(c.date))}</span>${c.lien ? `<a href="${esc(c.lien)}" target="_blank" rel="noopener">${esc(u(ok ? "cert.verify" : "cert.info"))}</a>` : ""}</div>
      </article>`;
    }).join("") : `<div class="empty reveal"><strong>${esc(u("cert.emptyT"))}</strong>${esc(u("cert.emptyP"))}</div>`;

    const exp = (P.experiences || []).map(e => `
      <li class="reveal"><div class="card">
        <span class="when">${esc(t(e.periode))}</span>
        <h3>${esc(t(e.titre))}</h3>
        <div class="where">${esc(t(e.lieu))}</div>
        ${t(e.points)?.length ? `<ul class="points">${t(e.points).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${e.stack?.length ? `<ul class="tags">${e.stack.map(x => `<li>${esc(t(x))}</li>`).join("")}</ul>` : ""}
      </div></li>`).join("");
    const edu = (P.formation || []).map(e => `
      <article class="card edu reveal">
        <span class="when">${esc(t(e.periode))}</span>
        <h3>${esc(t(e.titre))}</h3>
        <div class="where">${esc(t(e.lieu))}</div>
        <p>${esc(t(e.texte))}</p>
      </article>`).join("");
    $("#journey").innerHTML = `
      ${exp ? `<h3 class="sub reveal">${esc(u("j.exp"))}</h3><ol class="timeline">${exp}</ol>` : ""}
      ${edu ? `<h3 class="sub reveal">${esc(u("j.edu"))}</h3><div class="edu-grid">${edu}</div>` : ""}`;

    const L = P.liens, cl = [];
    if (L.email) cl.push(`<a class="btn" href="mailto:${esc(L.email)}">${MAIL}${esc(u("c.mail"))}</a>`);
    if (L.linkedin) cl.push(`<a class="btn ${L.email ? "btn-ghost" : ""}" href="${esc(L.linkedin)}" target="_blank" rel="noopener">${IN}LinkedIn</a>`);
    if (L.github) cl.push(`<a class="btn ${cl.length ? "btn-ghost" : ""}" href="${esc(L.github)}" target="_blank" rel="noopener">${GH}GitHub</a>`);
    if (L.cv) cl.push(`<a class="btn btn-ghost" href="${esc(L.cv)}" download>${esc(u("hero.cv"))}</a>`);
    $("#contact-links").innerHTML = cl.join("");

    $("#year").textContent = new Date().getFullYear();
    observe(); spotlight(); startTyping();
  }

  /* ---------- Filtres projets ---------- */
  let filter = "tous";
  function applyFilter() {
    $$(".project").forEach(c => c.classList.toggle("hide", filter !== "tous" && c.dataset.cat !== filter));
    $$("[data-filter]").forEach(b => { const on = b.dataset.filter === filter; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
  }
  $$("[data-filter]").forEach(b => b.addEventListener("click", () => { filter = b.dataset.filter; applyFilter(); }));

  /* ---------- Effet machine à écrire ---------- */
  let typeTimer;
  function startTyping() {
    clearTimeout(typeTimer);
    const words = t(P.sousTitres) || [], el = $("#typed");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !words.length) { el.textContent = words[0] || ""; return; }
    let w = 0, i = 0, del = false;
    const tick = () => {
      const word = words[w];
      el.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; typeTimer = setTimeout(tick, 1800); return; }
      if (del && i === 0) { del = false; w = (w + 1) % words.length; }
      i += del ? -1 : 1;
      typeTimer = setTimeout(tick, del ? 40 : 85);
    };
    tick();
  }

  /* ---------- Apparition au défilement ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" }) : null;
  function observe() { $$(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in")); }

  /* ---------- Halo qui suit la souris ---------- */
  function spotlight() {
    $$(".card").forEach(c => c.onpointermove = e => { const r = c.getBoundingClientRect(); c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px"); });
  }
  addEventListener("pointermove", e => { document.body.style.setProperty("--mx", e.clientX + "px"); document.body.style.setProperty("--my", e.clientY + "px"); }, { passive: true });

  /* ---------- Thème ---------- */
  const root = document.documentElement;
  root.dataset.theme = store.get("theme") || "dark";
  $("#theme").addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("theme", root.dataset.theme); });

  /* ---------- Langue ---------- */
  $$(".lang button").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; store.set("lang", lang); render(); }));

  /* ---------- Menu mobile ---------- */
  const menu = $("#menu"), burger = $("#burger");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  $$("#menu a").forEach(a => a.addEventListener("click", closeMenu));
  addEventListener("keydown", e => e.key === "Escape" && closeMenu());

  /* ---------- Nav active + ombre ---------- */
  const nav = $(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
  if (io) {
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => so.observe(s));
  }

  render();
})();
