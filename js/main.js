// Faso Build, template v1 : lit SITE (js/config.js) et construit la page.
(function () {
  "use strict";
  const S = SITE;
  const $ = (id) => document.getElementById(id);
  const fcfa = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " FCFA";
  const wa = (msg) => "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent((S.demo ? "[Démo Faso Build] " : "") + msg);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  };
  const lien = (a, href) => { a.href = href; a.target = "_blank"; a.rel = "noopener"; return a; };

  // Couleurs et métadonnées
  const root = document.documentElement.style;
  if (S.couleur) root.setProperty("--accent", S.couleur);
  if (S.couleur_bouton) root.setProperty("--bouton", S.couleur_bouton);
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme && S.couleur) theme.content = S.couleur;
  document.title = S.nom + " : " + S.slogan;
  document.querySelector('meta[name="description"]').content = S.slogan + ". " + S.adresse + ". Commandez sur WhatsApp.";

  // Textes
  $("brand").textContent = S.nom;
  $("nom").textContent = S.nom;
  $("slogan").textContent = S.slogan;
  $("apropos-texte").textContent = S.apropos;
  $("adresse").textContent = "Adresse : " + S.adresse;
  $("horaires").textContent = "Horaires : " + S.horaires;
  $("demo").hidden = !S.demo;
  $("pied").textContent = "© " + new Date().getFullYear() + " " + S.nom + ". Site réalisé par Faso Build.";
  if (S.image_hero) {
    $("accueil").style.backgroundImage = 'linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)),url("' + S.image_hero + '")';
  }

  // Liens : WhatsApp, téléphone, carte
  const bonjour = wa("Bonjour " + S.nom + ", je voudrais passer une commande.");
  lien($("cta"), bonjour);
  lien($("wa-float"), bonjour);
  const n = S.whatsapp;
  $("appel").href = "tel:+" + n;
  $("appel").textContent = "+" + n.slice(0, 3) + " " + n.slice(3).replace(/(\d{2})(?=\d)/g, "$1 ");
  lien($("carte"), "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.carte || S.adresse));

  // Menu : un bouton « Commander » par plat
  const liste = $("menu-liste");
  S.menu.forEach((cat) => {
    liste.appendChild(el("h3", "", cat.categorie));
    cat.items.forEach((it) => {
      const plat = el("div", "plat");
      const ligne = el("div", "ligne");
      ligne.appendChild(el("strong", "", it.nom));
      ligne.appendChild(el("span", "pts"));
      ligne.appendChild(el("span", "prix", fcfa(it.prix)));
      plat.appendChild(ligne);
      if (it.description) plat.appendChild(el("p", "", it.description));
      const msg = "Bonjour, je voudrais commander : " + it.nom + " (" + fcfa(it.prix) + ").";
      plat.appendChild(lien(el("a", "mini", "Commander"), wa(msg)));
      liste.appendChild(plat);
    });
  });

  // Galerie et avis : masqués s'ils sont vides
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
