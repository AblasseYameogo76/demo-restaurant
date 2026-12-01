// ===== FASO BUILD : seul fichier à modifier pour chaque client =====
const SITE = {
  demo: true,                          // true = bandeau « projet de démonstration » (false chez un vrai client)
  nom: "Le Baobab Doré",
  slogan: "Cuisine burkinabè et grillades",
  couleur: "#14532d",                  // couleur principale (foncée, le texte dessus est blanc)
  couleur_bouton: "#f5b301",           // couleur des boutons (claire, le texte dessus est foncé)
  whatsapp: "22676604963",             // format international, sans + ni espaces (numéro fictif)
  adresse: "Ouagadougou (adresse fictive)",
  carte: "Ouagadougou, Burkina Faso",  // texte cherché sur Google Maps
  horaires: "Tous les jours, de 11h à 23h",
  apropos: "Le Baobab Doré sert une cuisine burkinabè généreuse, préparée chaque jour avec des produits frais. Sur place ou à emporter, commandez en un message sur WhatsApp.",
  image_hero: "img/hero.svg",                      // facultatif, ex : "img/hero.webp"
  galerie: [],                         // facultatif, ex : ["img/1.webp", "img/2.webp"]
  // Chaque plat accepte image: "img/plat.webp" (photo au format 4/3 conseillée)
  menu: [
    { categorie: "Plats", items: [
      { nom: "Riz gras au poulet", prix: 2500, description: "Riz parfumé à la tomate, poulet mijoté", image: "img/riz-gras.svg" },
      { nom: "Tô sauce gombo", prix: 1500, description: "Pâte de mil, sauce gombo et viande", image: "img/to-sauce-gombo.svg" },
      { nom: "Riz sauce arachide", prix: 2000, description: "Riz blanc, sauce d'arachide et bœuf", image: "img/riz-arachide.svg" }
    ]},
    { categorie: "Grillades", items: [
      { nom: "Poulet braisé", prix: 3500, description: "Demi-poulet mariné, oignons et piment", image: "img/poulet-braise.svg" },
      { nom: "Brochettes de bœuf", prix: 1500, description: "3 brochettes, oignons et moutarde", image: "img/brochettes.svg" },
      { nom: "Poisson braisé et attiéké", prix: 4000, description: "Poisson entier grillé, attiéké, tomates", image: "img/poisson-attieke.svg" }
    ]}
  ],
  avis: [  // démo : avis fictifs. Pour un vrai client, uniquement de vrais avis.
    { nom: "Awa K.", texte: "Service rapide et poulet braisé délicieux." },
    { nom: "Ibrahim S.", texte: "Commande sur WhatsApp en 2 minutes, livrée chaude." }
  ]
};
