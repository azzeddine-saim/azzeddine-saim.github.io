// =====================================================================
//  MES PROJETS
//
//  Pour ajouter un projet :
//    1. Copier le MODÈLE ci-dessous.
//    2. Le coller dans la liste PROJETS, au-dessus du premier projet.
//    3. Enlever les // au début des lignes et changer les textes.
//       Garder les guillemets et les virgules.
//    4. Enregistrer, puis recharger la page.
//
//  MODÈLE :
//
//  {
//    titre: "Nom du projet",
//    description: "Ce que fait le projet, en une ou deux phrases.",
//    outils: "Python, Qt",
//    image: "images/mon-projet.png",
//    code: "https://github.com/mon-compte/projet",
//    demo: "",
//  },
//
//  image : une capture d'écran mise dans le dossier images
//  code  : le lien GitHub
//  demo  : le lien pour essayer le projet
//  Laisser "" quand il n'y a rien à mettre.
//
//  Pour traduire un texte, remplacer "..." par :
//    { fr: "...", ar: "...", en: "...", es: "..." }
//  Si une langue manque, le site affiche le français.
// =====================================================================

const PROJETS = [
  {
    titre: { fr: "Ce portfolio", ar: "هذا الموقع", en: "This portfolio", es: "Este portfolio" },
    description: {
      fr: "Un site personnel en quatre langues, avec un mode nuit et un logo animé relié à un réseau de points.",
      ar: "موقع شخصي بأربع لغات، مع وضع ليلي وشعار متحرك متصل بشبكة من النقاط.",
      en: "A personal website in four languages, with a dark mode and an animated logo linked to a network of points.",
      es: "Un sitio personal en cuatro idiomas, con modo nocturno y un logo animado conectado a una red de puntos.",
    },
    outils: "HTML, CSS, JavaScript",
    image: "",
    code: "https://github.com/azzeddine-saim/azzeddine-saim.github.io",
    demo: "",
  },
];
