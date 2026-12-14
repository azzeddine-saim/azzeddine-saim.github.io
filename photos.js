// =====================================================================
//  PHOTOS
//  L'ordre de cette liste est l'ordre sur le site.
//  Les premières photos se voient tout de suite, les autres après un clic sur « Voir plus ».
//  largeur et hauteur : la taille du fichier, pour que la photo garde sa forme.
//  alt : la description lue aux personnes qui ne voient pas la photo.
// =====================================================================

const PHOTOS_VISIBLES = 4;

const PHOTOS = [
  {
    image: "images/photo-dinext-radio.jpg", largeur: 800, hauteur: 1000, titre: "DiNext'26, Radio Oujda",
    alt: { fr: "Affiche de DiNext'26 en direct sur Radio Oujda", ar: "ملصق DiNext'26 مباشرة على إذاعة وجدة", en: "Poster for DiNext'26 live on Radio Oujda", es: "Cartel de DiNext'26 en directo en Radio Oujda" },
  },
  {
    image: "images/photo-ntics-tribune.jpg", largeur: 800, hauteur: 1066, titre: "NTICS'25",
    alt: { fr: "À la tribune de la conférence", ar: "على منصة المؤتمر", en: "At the conference lectern", es: "En el atril del congreso" },
  },
  {
    image: "images/photo-meet-equipe.jpg", largeur: 1280, hauteur: 960, titre: "Meet the Lead",
    alt: { fr: "Six personnes devant l'affiche du forum", ar: "ستة أشخاص أمام ملصق المنتدى", en: "Six people in front of the forum banner", es: "Seis personas delante del cartel del foro" },
  },
  {
    image: "images/photo-inesit-salle.jpg", largeur: 1280, hauteur: 852, titre: "INESIT 2026",
    alt: { fr: "Les participants réunis dans l'amphithéâtre", ar: "المشاركون مجتمعون في المدرج", en: "Participants gathered in the lecture hall", es: "Los participantes reunidos en el anfiteatro" },
  },
  {
    image: "images/photo-meet-hackathon.jpg", largeur: 1280, hauteur: 960, titre: "Meet the Lead",
    alt: { fr: "Un groupe devant l'affiche du hackathon", ar: "مجموعة أمام ملصق الهاكاثون", en: "A group in front of the hackathon banner", es: "Un grupo delante del cartel del hackathon" },
  },
  {
    image: "images/photo-inesit-fisto.jpg", largeur: 800, hauteur: 1066, titre: "INESIT 2026",
    alt: { fr: "Trois personnes devant les panneaux du FISTO Club", ar: "ثلاثة أشخاص أمام لوحات نادي FISTO", en: "Three people in front of the FISTO Club panels", es: "Tres personas delante de los paneles del FISTO Club" },
  },
  {
    image: "images/photo-ntics-scene.jpg", largeur: 1280, hauteur: 960, titre: "NTICS'25",
    alt: { fr: "Un groupe sur la scène de la conférence", ar: "مجموعة على منصة المؤتمر", en: "A group on the conference stage", es: "Un grupo en el escenario del congreso" },
  },
  {
    image: "images/photo-meet-selfie.jpg", largeur: 1280, hauteur: 960, titre: "Meet the Lead",
    alt: { fr: "Deux personnes en costume pendant le forum", ar: "شخصان ببدلة خلال المنتدى", en: "Two people in suits during the forum", es: "Dos personas con traje durante el foro" },
  },
  {
    image: "images/photo-ntics-trio.jpg", largeur: 800, hauteur: 1066, titre: "NTICS'25",
    alt: { fr: "Trois personnes sur la scène", ar: "ثلاثة أشخاص على المنصة", en: "Three people on stage", es: "Tres personas en el escenario" },
  },
  {
    image: "images/photo-inesit-groupe.jpg", largeur: 1280, hauteur: 852, titre: "INESIT 2026",
    alt: { fr: "Photo de groupe dans l'amphithéâtre", ar: "صورة جماعية في المدرج", en: "Group photo in the lecture hall", es: "Foto de grupo en el anfiteatro" },
  },
  {
    image: "images/photo-ntics-groupe.jpg", largeur: 1280, hauteur: 960, titre: "NTICS'25",
    alt: { fr: "Photo de groupe de la conférence", ar: "صورة جماعية للمؤتمر", en: "Conference group photo", es: "Foto de grupo del congreso" },
  },
  {
    image: "images/photo-meet-can.jpg", largeur: 480, hauteur: 720, titre: "Meet the Lead",
    alt: { fr: "Trois personnes devant un écran de la CAN 2025", ar: "ثلاثة أشخاص أمام شاشة كأس إفريقيا 2025", en: "Three people in front of an AFCON 2025 screen", es: "Tres personas delante de una pantalla de la Copa África 2025" },
  },
  {
    image: "images/photo-inesit-groupe-2.jpg", largeur: 1280, hauteur: 852, titre: "INESIT 2026",
    alt: { fr: "Toute la salle, vue de loin", ar: "القاعة كلها من بعيد", en: "The whole hall from a distance", es: "Toda la sala vista de lejos" },
  },
];
