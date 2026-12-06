{
  const P = window.PROFIL, PROJ = window.PROJETS || [], CERTS = window.CERTIFICATIONS || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const UI = {
    fr: {
      "nav.about": "À propos", "nav.exp": "Expérience", "nav.projects": "Projets", "nav.skills": "Compétences",
      "nav.certs": "Certifications", "nav.contact": "Contact", "edu": "Formation",
      "p.note": "Une sélection de projets personnels et d'école. Le code est sur GitHub.", "p.code": "Voir le code",
      "cert.ok": "Obtenue", "cert.wip": "En préparation", "cert.link": "Détails", "cert.empty": "Aucune pour l'instant.",
      "away": "En dehors du travail", "c.title": "Me contacter",
      "c.text": "Le plus simple, c'est par e-mail ou sur LinkedIn. Je réponds rapidement.",
      "mail": "M'écrire", "cv": "Mon CV (PDF)", "top": "Haut de page ↑", "langs": "Langues",
      "months": ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
    },
    en: {
      "nav.about": "About", "nav.exp": "Experience", "nav.projects": "Projects", "nav.skills": "Skills",
      "nav.certs": "Certifications", "nav.contact": "Contact", "edu": "Education",
      "p.note": "A selection of personal and school projects. The code is on GitHub.", "p.code": "View code",
      "cert.ok": "Earned", "cert.wip": "In preparation", "cert.link": "Details", "cert.empty": "None yet.",
      "away": "Outside work", "c.title": "Get in touch",
      "c.text": "Email or LinkedIn is the easiest way to reach me. I reply quickly.",
      "mail": "Email me", "cv": "My CV (PDF)", "top": "Back to top ↑", "langs": "Languages",
      "months": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
  };

  const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };
  let lang = store.get("lang") || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
  const t = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.fr ?? "") : v;
  const u = k => UI[lang][k] ?? UI.fr[k] ?? k;
  const fmtDate = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${u("months")[+m - 1]} ${y}` : y; };
  const ico = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const I = {
    mail: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    in: ico('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'),
    gh: ico('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
    dl: ico('<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>')
  };

  function links() {
    const L = P.liens, out = [];
    if (L.email) out.push(`<a class="btn primary" href="mailto:${esc(L.email)}">${I.mail}${esc(u("mail"))}</a>`);
    if (L.linkedin) out.push(`<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">${I.in}LinkedIn</a>`);
    if (L.github) out.push(`<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">${I.gh}GitHub</a>`);
    if (L.cv) out.push(`<a class="btn" href="${esc(L.cv)}" download>${I.dl}${esc(u("cv"))}</a>`);
    return out.join("");
  }

  function render() {
    document.documentElement.lang = lang;
    const full = `${P.prenom} ${P.nom}`;
    document.title = `${full} · ${P.titre}`;
    $$("[data-bind]").forEach(el => { const k = el.dataset.bind; el.textContent = k === "nomComplet" ? full : t(P[k]); });
    $$("[data-i18n]").forEach(el => el.textContent = u(el.dataset.i18n));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));

    $("#hero-links").innerHTML = links();
    $("#figures").innerHTML = (P.chiffres || []).map(c => `<li><strong>${esc(c.valeur)}</strong><span>${esc(t(c.label))}</span></li>`).join("");
    $("#about").innerHTML = (t(P.aPropos) || []).map(p => `<p>${esc(p)}</p>`).join("");

    $("#jobs").innerHTML = (P.experiences || []).map(e => `
      <div class="item">
        <p class="when">${esc(t(e.periode))}</p>
        <div>
          <h3>${esc(t(e.titre))}</h3>
          <p class="where">${esc(t(e.lieu))}</p>
          ${t(e.points)?.length ? `<ul>${t(e.points).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${e.stack?.length ? `<p class="tech">${e.stack.map(x => esc(t(x))).join(" · ")}</p>` : ""}
        </div>
      </div>`).join("");
    $("#edu").innerHTML = (P.formation || []).map(e => `
      <div class="item">
        <p class="when">${esc(t(e.periode))}</p>
        <div><h3>${esc(t(e.titre))}</h3><p class="where">${esc(t(e.lieu))}</p><p>${esc(t(e.texte))}</p></div>
      </div>`).join("");

    const sorted = [...PROJ].sort((a, b) => (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0));
    $("#projects").innerHTML = sorted.map(p => `
      <article class="project">
        <p class="meta">${esc(p.annee || "")}</p>
        <h3>${esc(t(p.titre))}</h3>
        <p>${esc(t(p.resume))}</p>
        <p class="tech">${(p.stack || []).map(s => esc(t(s))).join(" · ")}</p>
        ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${esc(u("p.code"))} ↗</a>` : ""}
      </article>`).join("");

    const rows = P.competences.map(g => `<dt>${esc(t(g.groupe))}</dt><dd>${t(g.items).map(i => esc(t(i))).join(", ")}</dd>`);
    if (P.langues?.length) rows.push(`<dt>${esc(u("langs"))}</dt><dd>${P.langues.map(l => `${esc(t(l.nom))} (${esc(t(l.niveau).toLowerCase())})`).join(", ")}</dd>`);
    $("#skills").innerHTML = rows.join("");

    const isOk = c => (c.statut || "obtenue").toLowerCase().startsWith("obt");
    const certs = [...CERTS].sort((a, b) => (isOk(b) - isOk(a)) || String(b.date || "").localeCompare(String(a.date || "")));
    $("#certs").innerHTML = certs.length ? certs.map(c => {
      const ok = isOk(c);
      return `<li class="cert">
        <h3>${esc(t(c.nom))}</h3>
        <span class="badge ${ok ? "ok" : "wip"}">${esc(u(ok ? "cert.ok" : "cert.wip"))}${ok && c.date ? ` · ${esc(fmtDate(c.date))}` : ""}</span>
        <p class="org">${esc(c.organisme)}${c.code ? ` · ${esc(c.code)}` : ""}${c.lien ? ` · <a href="${esc(c.lien)}" target="_blank" rel="noopener">${esc(u("cert.link"))}</a>` : ""}</p>
      </li>`;
    }).join("") : `<li class="note">${esc(u("cert.empty"))}</li>`;

    $("#gallery").innerHTML = (P.photos || []).map(ph => `
      <figure class="${ph.large ? "large" : ""}">
        <picture><source srcset="${esc(ph.src)}.webp" type="image/webp"><img src="${esc(ph.src)}.jpg" alt="${esc(t(ph.legende))}" loading="lazy"></picture>
        <figcaption>${esc(t(ph.legende))}</figcaption>
      </figure>`).join("");

    $("#contact-links").innerHTML = links() + (P.liens.email ? `<span class="mail">${esc(P.liens.email)}</span>` : "");
    $("#year").textContent = new Date().getFullYear();
  }

  $$(".lang button").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang !== lang) { lang = b.dataset.lang; store.set("lang", lang); render(); } }));
  const menu = $("#menu"), burger = $("#burger");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
  $$("#menu a").forEach(a => a.addEventListener("click", closeMenu));
  addEventListener("keydown", e => e.key === "Escape" && closeMenu());
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => so.observe(s));
  }
  render();
}
