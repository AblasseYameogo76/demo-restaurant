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
  image_hero: "",                      // facultatif, ex : "img/hero.webp"
  galerie: [],                         // facultatif, ex : ["img/1.webp", "img/2.webp"]
  menu: [
    { categorie: "Plats", items: [
      { nom: "Riz gras au poulet", prix: 2500, description: "Riz parfumé à la tomate, poulet mijoté" },
      { nom: "Tô sauce gombo", prix: 1500, description: "Pâte de mil, sauce gombo et viande" },
      { nom: "Riz sauce arachide", prix: 2000, description: "Riz blanc, sauce d'arachide et bœuf" }
    ]},
    { categorie: "Grillades", items: [
      { nom: "Poulet braisé", prix: 3500, description: "Demi-poulet mariné, oignons et piment" },
      { nom: "Brochettes de bœuf", prix: 1500, description: "3 brochettes, oignons et moutarde" },
      { nom: "Poisson braisé et attiéké", prix: 4000, description: "Poisson entier grillé, attiéké, tomates" }
    ]}
  ],
  avis: [  // démo : avis fictifs. Pour un vrai client, uniquement de vrais avis.
    { nom: "Awa K.", texte: "Service rapide et poulet braisé délicieux." },
    { nom: "Ibrahim S.", texte: "Commande sur WhatsApp en 2 minutes, livrée chaude." }
  ]
};
