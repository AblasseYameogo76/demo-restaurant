// Faso Build, template v2 : lit SITE (js/config.js) et construit la page.
(function () {
  "use strict";
  const S = SITE;
  const $ = (id) => document.getElementById(id);
  const fcfa = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " FCFA";            // 2500 -> « 2 500 FCFA »
  const wa = (msg) => "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg); // lien WhatsApp avec message prêt
  const el = (tag, cls, txt) => {                                                         // crée un élément (texte sûr)
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  };
  const lien = (a, href) => { a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };
  const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); // « Grillades » -> « grillades »

  // 1. Couleurs et métadonnées
  const root = document.documentElement.style;
  if (S.couleur) root.setProperty("--accent", S.couleur);
  if (S.couleur_bouton) root.setProperty("--bouton", S.couleur_bouton);
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme && S.couleur) theme.content = S.couleur;
  document.title = S.nom + " : " + S.slogan;
  document.querySelector('meta[name="description"]').content = S.slogan + ". " + S.adresse + ". Commandez sur WhatsApp.";

  // 2. Textes (les libellés « Adresse », « Horaires »… sont déjà dans le HTML)
  $("brand").textContent = S.nom;
  $("nom").textContent = S.nom;
  $("slogan").textContent = S.slogan;
  $("hero-info").textContent = S.horaires;
  $("apropos-texte").textContent = S.apropos;
  $("adresse").textContent = S.adresse;
  $("horaires").textContent = S.horaires;
  $("demo").hidden = !S.demo;
  $("pied").textContent = "© " + new Date().getFullYear() + " " + S.nom + ". Site réalisé par Faso Build.";
  if (S.image_hero) $("accueil").style.setProperty("--hero", 'url("' + S.image_hero + '")'); // le CSS ajoute le dégradé

  // 3. Liens : WhatsApp, téléphone, carte
  const bonjour = wa("Bonjour " + S.nom + ", je voudrais passer une commande.");
  lien($("cta"), bonjour);
  lien($("wa-float"), bonjour);
  const n = S.whatsapp;
  $("appel").href = "tel:+" + n;
  $("appel").textContent = "+" + n.slice(0, 3) + " " + n.slice(3).replace(/(\d{2})(?=\d)/g, "$1 ");
  lien($("carte"), "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.carte || S.adresse));

  // 4. Menu : une pastille par catégorie, puis une grille de cartes (image, nom, prix, description, bouton)
  const liste = $("menu-liste");
  const cats = $("cats");
  S.menu.forEach((cat) => {
    const id = "cat-" + slug(cat.categorie);
    const puce = el("a", "", cat.categorie);
    puce.href = "#" + id;
    cats.appendChild(puce);
    const titre = el("h3", "", cat.categorie);
    titre.id = id;
    liste.appendChild(titre);
    const grille = el("div", "grille");
    cat.items.forEach((it) => {
      const carte = el("article", "carte");
      if (it.image) {                                   // l'image est facultative
        const img = el("img");
        img.src = it.image;
        img.alt = it.nom;
        img.width = 400; img.height = 300;              // réserve la place : pas de saut de mise en page
        img.loading = "lazy";
        carte.appendChild(img);
      }
      const corps = el("div", "corps");
      const tete = el("div", "tete");
      tete.appendChild(el("h4", "", it.nom));
      tete.appendChild(el("span", "prix", fcfa(it.prix)));
      corps.appendChild(tete);
      corps.appendChild(el("p", "", it.description || ""));
      const msg = "Bonjour, je voudrais commander : " + it.nom + " (" + fcfa(it.prix) + ").";
      corps.appendChild(lien(el("a", "mini", "Commander"), wa(msg)));
      carte.appendChild(corps);
      grille.appendChild(carte);
    });
    liste.appendChild(grille);
  });

  // Surligne la pastille de la catégorie visible à l'écran
  const puces = Array.from(cats.children);
  if (puces[0]) puces[0].classList.add("actif");
  if ("IntersectionObserver" in window && puces.length) {
    const vus = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) puces.forEach((a) => a.classList.toggle("actif", a.hash === "#" + e.target.id));
      });
    }, { rootMargin: "-130px 0px -65% 0px" });
    liste.querySelectorAll("h3").forEach((h) => vus.observe(h));
  }

  // 5. Galerie et avis : masqués s'ils sont vides
  const gal = S.galerie || [];
  gal.forEach((src) => {
    const img = el("img");
    img.src = src;
    img.alt = "Photo : " + S.nom;
    img.loading = "lazy";
    $("galerie-liste").appendChild(img);
  });
  $("galerie").hidden = !gal.length;

  const avis = S.avis || [];
  avis.forEach((a) => {
    const q = el("blockquote", "avis");
    q.appendChild(el("p", "", "« " + a.texte + " »"));
    q.appendChild(el("cite", "", a.nom));
    $("avis-liste").appendChild(q);
  });
  $("avis").hidden = !avis.length;
})();
