/* ==========================================================================
   Catalogue produits — MAISON DZ
   Pour ajouter un produit : copie un bloc, change le "id" (unique, sans espace),
   la "category" ("tshirts" ou "pulls") et les infos.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "no-risk-no-risq",
    name: "Tee-shirt No Risk No Risq",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Message direct",
    description: "Prendre des risques, avancer, tenter. Parce que rien n'arrive sans mouvement.\n\n« No risk, no risq » joue sur deux idées : l'action et ce qui est écrit.\n\nUn message simple, direct, entre ambition et réalité.",
    image: "images/norisk-front-blanc.png",
    hoverImage: "images/norisk-back-blanc.png",
    gallery: [
      "images/norisk-front-blanc.png",
      "images/norisk-back-blanc.png",
      "images/norisk-front-noir.png",
      "images/norisk-back-noir.png"
    ]
  },
  {
    id: "mektoub",
    name: "Tee-shirt Mektoub",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Ce qui est écrit",
    description: "Un mot, une idée. « Mektoub », ce qui est écrit, ce qui arrive, ce qui devait être.\n\nEntre acceptation et confiance, un rappel discret que tout a son sens, même quand on ne le voit pas encore.",
    image: "images/mektoub-front-noir.png",
    hoverImage: "images/mektoub-back-noir.png",
    gallery: [
      "images/mektoub-front-noir.png",
      "images/mektoub-back-noir.png",
      "images/mektoub-front-blanc.png",
      "images/mektoub-back-blanc.png"
    ]
  },
  {
    id: "algerie-pays-du-soleil",
    name: "Tee-shirt Algérie Pays du Soleil",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "L'âme du Sahara",
    description: "Porter l'âme de l'Algérie, la chaleur du Sahara et la fierté de notre identité dans chaque fil.\n\nUn design unique, une qualité exceptionnelle, une pièce qui raconte notre histoire.",
    image: "images/soleil-front-noir.png",
    hoverImage: "images/soleil-back-noir.png",
    gallery: [
      "images/soleil-front-noir.png",
      "images/soleil-back-noir.png",
      "images/soleil-front-blanc.png",
      "images/soleil-back-blanc.png"
    ]
  },
  {
    id: "hayk",
    name: "Tee-shirt Hayk",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Héritage revisité",
    description: "Un mot chargé d'histoire, symbole de pudeur, d'élégance et d'identité.\n\nLe hayk, plus qu'un vêtement, une présence, une manière d'être.\n\nIci, une interprétation moderne, simple, sans en faire trop.",
    image: "images/hayk-front-blanc.png",
    hoverImage: "images/hayk-back-blanc.png",
    gallery: [
      "images/hayk-front-blanc.png",
      "images/hayk-back-blanc.png",
      "images/hayk-front-noir.png",
      "images/hayk-back-noir.png"
    ]
  },
  {
    id: "fiha-kheir",
    name: "Tee-shirt Fiha Kheir",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Patience & espoir",
    description: "Une phrase qu'on dit souvent, parfois avec conviction, parfois juste pour avancer.\n\n« Fiha kheir », c'est accepter sans tout comprendre.\n\nUn mélange de patience, de recul, et d'espoir, même discret.",
    image: "images/fiha-front-blanc.png",
    hoverImage: "images/fiha-back-blanc.png",
    gallery: [
      "images/fiha-front-blanc.png",
      "images/fiha-back-blanc.png",
      "images/fiha-front-noir.png",
      "images/fiha-back-noir.png"
    ]
  },
  {
    id: "nomade",
    name: "Tee-shirt Nomade",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Grand Sud algérien",
    description: "L'esprit du désert rencontre l'art de la céramique.\n\nLe t-shirt Nomade met en scène l'emblématique homme bleu du Sahara, enveloppé dans son chèche traditionnel à la calligraphie dorée, se dévoilant à travers une faïence bleue déstructurée.\n\nUne pièce artistique et mystérieuse qui rend un hommage puissant à la culture du Grand Sud algérien.",
    image: "images/nomade-front-blanc.png",
    hoverImage: "images/nomade-back-blanc.png",
    gallery: [
      "images/nomade-front-blanc.png",
      "images/nomade-back-blanc.png",
      "images/nomade-front-noir.png",
      "images/nomade-back-noir.png"
    ]
  },
  {
    id: "tapestry",
    name: "Tee-shirt Tapestry",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Patrimoine textile",
    description: "Réinventer la tradition avec une touche contemporaine.\n\nCe t-shirt arbore un visuel minimaliste représentant trois tapis de prière stylisés aux couleurs vibrantes, rendant hommage à l'art textile et au patrimoine algérien.\n\nFabriqué en coton lourd de qualité supérieure pour une coupe nette et un confort quotidien.",
    image: "images/tapestry-front-blanc.png",
    hoverImage: "images/tapestry-back-blanc.png",
    gallery: [
      "images/tapestry-front-blanc.png",
      "images/tapestry-back-blanc.png",
      "images/tapestry-front-noir.png",
      "images/tapestry-back-noir.png"
    ]
  },
  {
    id: "zellige",
    name: "Tee-shirt Zellige",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Héritage architectural",
    description: "Quand l'artisanat traditionnel rencontre le streetwear contemporain.\n\nLe t-shirt Zellige met à l'honneur l'héritage architectural algérien à travers une arche mauresque majestueuse imprimée au dos, composée d'un assemblage de faïences bleues et jaunes et rehaussée d'une touche d'agrumes méditerranéens.\n\nUne pièce forte, graphique et empreinte de fraîcheur.",
    image: "images/zellige-front-blanc.png",
    hoverImage: "images/zellige-back-blanc.png",
    gallery: [
      "images/zellige-front-blanc.png",
      "images/zellige-back-blanc.png",
      "images/zellige-front-noir.png",
      "images/zellige-back-noir.png"
    ]
  },
  {
    id: "trust-god",
    name: "Tee-shirt Trust God",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Confiance & lâcher prise",
    description: "Faire ce qu'il faut, puis laisser le reste.\n\n« Trust God », un rappel simple de confiance, de patience et de lâcher prise.\n\nUn message discret, porté avec intention.",
    image: "images/trust-god-front-blanc.png",
    hoverImage: "images/trust-god-back-blanc.png",
    gallery: [
      "images/trust-god-front-blanc.png",
      "images/trust-god-back-blanc.png",
      "images/trust-god-front-noir.png",
      "images/trust-god-back-noir.png"
    ]
  },
  {
    id: "sabr",
    name: "Tee-shirt Patience Brings Power Sabr",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "La patience est une force",
    description: "Une pièce pensée autour d'une idée simple : la patience n'est pas une faiblesse, c'est une force.\n\n« Patience brings power » s'associe à « Sabr », un mot chargé de sens, profondément ancré dans la culture.\n\nUn message discret, mais puissant. À porter sans en faire trop.",
    image: "images/sabr-front-blanc.png",
    hoverImage: "images/sabr-back-blanc.png",
    gallery: [
      "images/sabr-front-blanc.png",
      "images/sabr-back-blanc.png",
      "images/sabr-front-noir.png",
      "images/sabr-back-noir.png"
    ]
  },
  {
    id: "tawakul",
    name: "Tee-shirt Trust The Process Tawakul",
    category: "tshirts",
    price: 2900,
    oldPrice: 4200,
    colors: ["Blanc", "Noir"],
    sizes: ["S", "M", "L", "XL"],
    tagline: "Effort & foi",
    description: "Avancer sans tout contrôler. Faire les choses, puis lâcher prise.\n\n« Trust the process » s'associe à « Tawakul », une notion ancrée dans la confiance et la patience.\n\nUn équilibre entre effort et foi. Un message simple, porté avec intention.",
    image: "images/tawakul-front-blanc.png",
    hoverImage: "images/tawakul-back-blanc.png",
    gallery: [
      "images/tawakul-front-blanc.png",
      "images/tawakul-back-blanc.png",
      "images/tawakul-front-noir.png",
      "images/tawakul-back-noir.png"
    ]
  },
  {
    id: "pull-fiha-kheir",
    name: "Pull Fiha Kheir",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Patience & espoir",
    description: "Une phrase qu'on dit souvent, parfois avec conviction, parfois juste pour avancer.\n\n« Fiha kheir », c'est accepter sans tout comprendre.\n\nUn mélange de patience, de recul, et d'espoir, même discret.",
    image: "images/pull-fiha-front-noir.png",
    hoverImage: "images/pull-fiha-back-noir.png",
    gallery: [
      "images/pull-fiha-front-noir.png",
      "images/pull-fiha-back-noir.png",
      "images/pull-fiha-front-blanc.png",
      "images/pull-fiha-back-blanc.png"
    ]
  },
  {
    id: "pull-mektoub",
    name: "Pull Mektoub",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Ce qui est écrit",
    description: "Un mot, une idée. « Mektoub », ce qui est écrit, ce qui arrive, ce qui devait être.\n\nEntre acceptation et confiance, un rappel discret que tout a son sens, même quand on ne le voit pas encore.",
    image: "images/pull-mektoub-front-noir.png",
    hoverImage: "images/pull-mektoub-back-noir.png",
    gallery: [
      "images/pull-mektoub-front-noir.png",
      "images/pull-mektoub-back-noir.png",
      "images/pull-mektoub-front-blanc.png",
      "images/pull-mektoub-back-blanc.png"
    ]
  },
  {
    id: "pull-trust-god",
    name: "Pull Trust God",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Confiance & lâcher prise",
    description: "Faire ce qu'il faut, puis laisser le reste.\n\n« Trust God », un rappel simple de confiance, de patience et de lâcher prise.\n\nUn message discret, porté avec intention.",
    image: "images/pull-trust-god-front-noir.png",
    hoverImage: "images/pull-trust-god-back-noir.png",
    gallery: [
      "images/pull-trust-god-front-noir.png",
      "images/pull-trust-god-back-noir.png",
      "images/pull-trust-god-front-blanc.png",
      "images/pull-trust-god-back-blanc.png"
    ]
  },
  {
    id: "pull-algerie-pays-du-soleil",
    name: "Pull Algérie Pays du Soleil",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "L'âme du Sahara",
    description: "Porter l'âme de l'Algérie, la chaleur du Sahara et la fierté de notre identité dans chaque fil.\n\nUn design unique, une qualité exceptionnelle, une pièce qui raconte notre histoire.",
    image: "images/pull-soleil-front-noir.png",
    hoverImage: "images/pull-soleil-back-noir.png",
    gallery: [
      "images/pull-soleil-front-noir.png",
      "images/pull-soleil-back-noir.png",
      "images/pull-soleil-front-blanc.png",
      "images/pull-soleil-back-blanc.png"
    ]
  },
  {
    id: "pull-hayk",
    name: "Pull Hayk",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Héritage revisité",
    description: "Un mot chargé d'histoire, symbole de pudeur, d'élégance et d'identité.\n\nLe hayk, plus qu'un vêtement, une présence, une manière d'être.\n\nIci, une interprétation moderne, simple, sans en faire trop.",
    image: "images/pull-hayk-front-noir.png",
    hoverImage: "images/pull-hayk-back-noir.png",
    gallery: [
      "images/pull-hayk-front-noir.png",
      "images/pull-hayk-back-noir.png",
      "images/pull-hayk-front-blanc.png",
      "images/pull-hayk-back-blanc.png"
    ]
  },
  {
    id: "pull-sabr",
    name: "Pull Patience Brings Power Sabr",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "La patience est une force",
    description: "Une pièce pensée autour d'une idée simple : la patience n'est pas une faiblesse, c'est une force.\n\n« Patience brings power » s'associe à « Sabr », un mot chargé de sens, profondément ancré dans la culture.\n\nUn message discret, mais puissant. À porter sans en faire trop.",
    image: "images/pull-sabr-front-noir.png",
    hoverImage: "images/pull-sabr-back-noir.png",
    gallery: [
      "images/pull-sabr-front-noir.png",
      "images/pull-sabr-back-noir.png",
      "images/pull-sabr-front-blanc.png",
      "images/pull-sabr-back-blanc.png"
    ]
  },
  {
    id: "pull-no-risk-no-risq",
    name: "Pull No Risk No Risq",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Message direct",
    description: "Prendre des risques, avancer, tenter. Parce que rien n'arrive sans mouvement.\n\n« No risk, no risq » joue sur deux idées : l'action et ce qui est écrit.\n\nUn message simple, direct, entre ambition et réalité.",
    image: "images/pull-norisk-front-noir.png",
    hoverImage: "images/pull-norisk-back-noir.png",
    gallery: [
      "images/pull-norisk-front-noir.png",
      "images/pull-norisk-back-noir.png",
      "images/pull-norisk-front-blanc.png",
      "images/pull-norisk-back-blanc.png"
    ]
  },
  {
    id: "pull-tawakul",
    name: "Pull Trust The Process Tawakul",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Effort & foi",
    description: "Avancer sans tout contrôler. Faire les choses, puis lâcher prise.\n\n« Trust the process » s'associe à « Tawakul », une notion ancrée dans la confiance et la patience.\n\nUn équilibre entre effort et foi. Un message simple, porté avec intention.",
    image: "images/pull-tawakul-front-noir.png",
    hoverImage: "images/pull-tawakul-back-noir.png",
    gallery: [
      "images/pull-tawakul-front-noir.png",
      "images/pull-tawakul-back-noir.png",
      "images/pull-tawakul-front-blanc.png",
      "images/pull-tawakul-back-blanc.png"
    ]
  },
  {
    id: "pull-zellige",
    name: "Pull Zellige",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Héritage architectural",
    description: "Quand l'artisanat traditionnel rencontre le streetwear contemporain.\n\nLe pull Zellige met à l'honneur l'héritage architectural algérien à travers une arche mauresque majestueuse imprimée au dos, composée d'un assemblage de faïences bleues et jaunes et rehaussée d'une touche d'agrumes méditerranéens.\n\nUne pièce forte, graphique et empreinte de fraîcheur.",
    image: "images/pull-zellige-front-noir.png",
    hoverImage: "images/pull-zellige-back-noir.png",
    gallery: [
      "images/pull-zellige-front-noir.png",
      "images/pull-zellige-back-noir.png",
      "images/pull-zellige-front-blanc.png",
      "images/pull-zellige-back-blanc.png"
    ]
  },
  {
    id: "pull-nomade",
    name: "Pull Nomade",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Grand Sud algérien",
    description: "L'esprit du désert rencontre l'art de la céramique.\n\nLe pull Nomade met en scène l'emblématique homme bleu du Sahara, enveloppé dans son chèche traditionnel à la calligraphie dorée, se dévoilant à travers une faïence bleue déstructurée.\n\nUne pièce artistique et mystérieuse qui rend un hommage puissant à la culture du Grand Sud algérien.",
    image: "images/pull-nomade-front-noir.png",
    hoverImage: "images/pull-nomade-back-noir.png",
    gallery: [
      "images/pull-nomade-front-noir.png",
      "images/pull-nomade-back-noir.png",
      "images/pull-nomade-front-blanc.png",
      "images/pull-nomade-back-blanc.png"
    ]
  },
  {
    id: "pull-tapestry",
    name: "Pull Tapestry",
    category: "pulls",
    price: 3900,
    colors: ["Noir", "Blanc"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    tagline: "Patrimoine textile",
    description: "Réinventer la tradition avec une touche contemporaine.\n\nCe pull arbore un visuel minimaliste représentant trois tapis de prière stylisés aux couleurs vibrantes, rendant hommage à l'art textile et au patrimoine algérien.\n\nFabriqué en coton lourd de qualité supérieure pour une coupe nette et un confort quotidien.",
    image: "images/pull-tapestry-front-noir.png",
    hoverImage: "images/pull-tapestry-back-noir.png",
    gallery: [
      "images/pull-tapestry-front-noir.png",
      "images/pull-tapestry-back-noir.png",
      "images/pull-tapestry-front-blanc.png",
      "images/pull-tapestry-back-blanc.png"
    ]
  }
];

function getProduct(id){
  return PRODUCTS.find(p => p.id === id);
}

function formatDA(n){
  if (n == null) return "";
  return "DA " + n.toLocaleString("fr-FR") + ".00";
}
