// Raccourci pour trouver un élément de la page
const $ = (selecteur) => document.querySelector(selecteur);

// Le navigateur garde les choix du visiteur (langue et mode) pour sa prochaine visite
function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
function garder(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch (e) {} }


// ===== 1. LANGUES =====
let langue = "fr";

// Au départ, on copie les textes français de la page pour pouvoir y revenir
TEXTES.fr.titre = document.title;
document.querySelectorAll("[data-t]").forEach((el) => { TEXTES.fr[el.dataset.t] = el.textContent; });
document.querySelectorAll("[data-t-label]").forEach((el) => { TEXTES.fr[el.dataset.tLabel] = el.getAttribute("aria-label"); });

// Donne un texte dans la langue choisie, ou en français s'il manque
const texte = (cle) => TEXTES[langue][cle] || TEXTES.fr[cle];

function changerLangue(nouvelle) {
  langue = TEXTES[nouvelle] ? nouvelle : "fr";
  document.documentElement.lang = langue;
  document.documentElement.dir = langue === "ar" ? "rtl" : "ltr"; // l'arabe s'écrit de droite à gauche
  document.title = texte("titre");
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = texte(el.dataset.t); });
  document.querySelectorAll("[data-t-label]").forEach((el) => { el.setAttribute("aria-label", texte(el.dataset.tLabel)); });
  $("#langue").value = langue;
  $("#resultat").textContent = "";
  changerMenu(false);
  afficherProjets();
  afficherPhotos();
}

$("#langue").addEventListener("change", (e) => {
  changerLangue(e.target.value);
  garder("langue", langue);
  preparer(); // le logo change de côté en arabe : on replace le réseau
});


// ===== 2. MODE NUIT =====
let couleurPoints;

function changerMode(mode) {
  document.documentElement.dataset.mode = mode;
  $("#mode").setAttribute("aria-pressed", mode === "nuit");
  couleurPoints = getComputedStyle(document.documentElement).getPropertyValue("--points");
}

$("#mode").addEventListener("click", () => {
  const mode = document.documentElement.dataset.mode === "nuit" ? "jour" : "nuit";
  changerMode(mode);
  garder("mode", mode);
  dessiner();
});


// ===== 3. MENU SUR TÉLÉPHONE =====
const boutonMenu = $(".menu-bouton");
const liens = $(".menu-liens");

function changerMenu(ouvert) {
  liens.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", ouvert);
  boutonMenu.textContent = texte(ouvert ? "menu.fermer" : "menu.ouvrir");
}

boutonMenu.addEventListener("click", () => changerMenu(!liens.classList.contains("ouvert")));
liens.addEventListener("click", () => changerMenu(false)); // on ferme après avoir choisi un lien


// ===== 4. PROJETS (la liste est dans projets.js) =====
// Un texte peut être simple ("...") ou traduit ({ fr: "...", ar: "..." })
const traduire = (t) => (typeof t === "string" ? t : t[langue] || t.fr);

function creer(balise, contenu, classe) {
  const el = document.createElement(balise);
  if (contenu) el.textContent = contenu;
  if (classe) el.className = classe;
  return el;
}

function afficherProjets() {
  const liste = $("#liste-projets");
  liste.replaceChildren();

  PROJETS.forEach((projet) => {
    const carte = creer("article", "", "projet");

    if (projet.image) {
      const image = creer("img");
      image.src = projet.image;
      image.alt = "";
      carte.append(image);
    }

    carte.append(
      creer("h3", traduire(projet.titre)),
      creer("p", traduire(projet.description)),
      creer("p", traduire(projet.outils), "projet-outils")
    );

    const boutons = creer("p", "", "projet-liens");
    [["code", "projet.code"], ["demo", "projet.demo"]].forEach(([champ, cle]) => {
      if (!projet[champ]) return;
      const lien = creer("a", texte(cle));
      lien.href = projet[champ];
      lien.target = "_blank";
      lien.rel = "noopener";
      boutons.append(lien);
    });
    if (boutons.children.length) carte.append(boutons);

    liste.append(carte);
  });
}


// ===== 5. PHOTOS (la liste est dans photos.js) =====
const boutonPlus = $("#plus-photos");
const grandePhoto = $("#grande-photo");
let toutesLesPhotos = false;

function afficherPhotos() {
  const liste = $("#liste-photos");
  liste.replaceChildren();

  PHOTOS.slice(0, toutesLesPhotos ? PHOTOS.length : PHOTOS_VISIBLES).forEach((photo, numero) => {
    const image = creer("img");
    image.loading = "lazy"; // chargée seulement quand on s'en approche
    image.width = photo.largeur;
    image.height = photo.hauteur;
    image.alt = traduire(photo.alt);
    image.src = photo.image;

    const bouton = creer("button");
    bouton.type = "button";
    bouton.append(image);
    bouton.addEventListener("click", () => agrandir(numero));

    const element = creer("li");
    element.style.setProperty("--forme", photo.largeur / photo.hauteur); // utilisé dans style.css
    element.append(bouton, creer("span", photo.titre));
    liste.append(element);
  });

  boutonPlus.textContent = texte(toutesLesPhotos ? "photos.moins" : "photos.plus");
  boutonPlus.setAttribute("aria-expanded", toutesLesPhotos);
}

boutonPlus.addEventListener("click", () => {
  toutesLesPhotos = !toutesLesPhotos;
  afficherPhotos();
  if (!toutesLesPhotos) $("#photos").scrollIntoView();
});

// --- La photo en grand : on passe de l'une à l'autre sans la fermer ---
let photoOuverte = 0; // sa place dans PHOTOS

function agrandir(numero) {
  montrerPhoto(numero);
  grandePhoto.showModal(); // la touche Échap la ferme aussi
}

function montrerPhoto(numero) {
  const total = PHOTOS.length;
  photoOuverte = (numero + total) % total; // après la dernière on revient à la première, et l'inverse
  const photo = PHOTOS[photoOuverte];
  const image = grandePhoto.querySelector("img");
  image.src = photo.image;
  image.alt = traduire(photo.alt);
  $("#photo-titre").textContent = photo.titre;
  $("#photo-numero").textContent = `${photoOuverte + 1} / ${total}`;
  $("#photo-avant").setAttribute("aria-label", texte("photos.avant"));
  $("#photo-apres").setAttribute("aria-label", texte("photos.apres"));

  // On charge les deux voisines d'avance, pour qu'elles s'affichent tout de suite
  [photoOuverte + 1, photoOuverte - 1 + total].forEach((n) => (new Image().src = PHOTOS[n % total].image));
}

// sens : 1 = vers la droite de l'écran, -1 = vers la gauche. En arabe, la suite est à gauche.
function allerVers(sens) {
  montrerPhoto(photoOuverte + (document.documentElement.dir === "rtl" ? -sens : sens));
}

$("#photo-avant").addEventListener("click", () => montrerPhoto(photoOuverte - 1));
$("#photo-apres").addEventListener("click", () => montrerPhoto(photoOuverte + 1));

grandePhoto.addEventListener("click", (e) => {
  if (!e.target.closest("img, .fleche")) grandePhoto.close(); // clic à côté, ou sur « Fermer »
});
grandePhoto.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") allerVers(1);
  if (e.key === "ArrowLeft") allerVers(-1);
});

// Au téléphone : glisser le doigt vers la gauche amène la photo qui est à droite
let doigt = null;
grandePhoto.addEventListener("touchstart", (e) => {
  doigt = e.touches.length === 1 ? e.touches[0] : null; // deux doigts : c'est un zoom
}, { passive: true });
grandePhoto.addEventListener("touchend", (e) => {
  if (!doigt) return;
  const x = e.changedTouches[0].clientX - doigt.clientX;
  const y = e.changedTouches[0].clientY - doigt.clientY;
  doigt = null;
  if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) allerVers(x < 0 ? 1 : -1);
});


// ===== 6. FORMULAIRE DE CONTACT =====
// Le site n'a pas de serveur : c'est FormSubmit (gratuit) qui transforme le formulaire en email.
// Au premier message, FormSubmit envoie un email de confirmation à cette adresse. Il faut l'accepter.
const ENVOI = "https://formsubmit.co/ajax/saim.azzeddine.fr@gmail.com";

$("#formulaire").addEventListener("submit", async (e) => {
  e.preventDefault(); // on reste sur la page
  const formulaire = e.target;
  const bouton = formulaire.querySelector("button");
  const resultat = $("#resultat");
  const donnees = Object.fromEntries(new FormData(formulaire));

  bouton.disabled = true;
  resultat.textContent = texte("contact.envoi");

  try {
    const reponse = await fetch(ENVOI, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...donnees,
        _subject: `Portfolio : message de ${donnees.nom}`, // l'objet de l'email
        _template: "table",
      }),
    });
    const retour = await reponse.json();
    if (!reponse.ok || String(retour.success) !== "true") throw new Error(retour.message);

    resultat.textContent = texte("contact.ok");
    formulaire.reset();
  } catch (erreur) {
    console.warn("Formulaire :", erreur.message);
    resultat.textContent = texte("contact.erreur");
  }
  bouton.disabled = false;
});


// ===== 7. LOGO ANIMÉ ET RÉSEAU DE POINTS =====
// Des centaines de grains flottent, se rassemblent et forment le logo. Le logo se remplit,
// puis le réseau de points s'accroche à ses coins.
const accueil = $("#accueil");
const canvas = $("#reseau");
const logo = $("#logo");
const dessinLogo = logo.querySelector("svg");
const dessin = canvas.getContext("2d");
const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DISTANCE = 150;       // distance maximum pour relier deux points

let points = [];            // les points qui bougent
let coins = [];             // les coins du logo, fixes
let souris = null;          // la position de la souris
let largeur, hauteur;
let debut = 0;              // le moment où l'animation du logo a commencé
let placeLogo;              // la position et la taille du logo dans l'accueil

function preparer() {
  const cadre = canvas.getBoundingClientRect();
  const densite = window.devicePixelRatio || 1; // pour rester net sur les écrans de téléphone
  largeur = cadre.width;
  hauteur = cadre.height;
  canvas.width = largeur * densite;
  canvas.height = hauteur * densite;
  dessin.setTransform(densite, 0, 0, densite, 0, 0);

  const nombre = Math.max(40, Math.round((largeur * hauteur) / 10000));
  points = Array.from({ length: nombre }, () => ({
    x: Math.random() * largeur,
    y: Math.random() * hauteur,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
  }));

  // Position du logo dans le dessin (799 = sa largeur dans le SVG)
  const boite = dessinLogo.getBoundingClientRect();
  placeLogo = { x: boite.left - cadre.left, y: boite.top - cadre.top, echelle: boite.width / 799 };
  coins = [[159, 1], [0, 253], [540, 3], [242, 53], [797, 2], [799, 199], [763, 276], [727, 326], [2, 326]].map(placer);
}

// Passe des coordonnées du logo (SVG) aux coordonnées de l'accueil
function placer([x, y]) {
  return { x: placeLogo.x + x * placeLogo.echelle, y: placeLogo.y + y * placeLogo.echelle };
}

// Le réseau est fort près du logo et presque invisible derrière le texte
function force(x, y) {
  if (largeur <= 980) return Math.max(0.12, 1 - (y / hauteur) * 2);             // téléphone : logo en haut
  const position = document.documentElement.dir === "rtl" ? 1 - x / largeur : x / largeur;
  return Math.max(0, (position - 0.42) / 0.58);                                  // ordinateur : logo sur le côté
}

function ligne(a, b, opacite) {
  dessin.strokeStyle = `rgba(${couleurPoints}, ${opacite})`;
  dessin.beginPath();
  dessin.moveTo(a.x, a.y);
  dessin.lineTo(b.x, b.y);
  dessin.stroke();
}

// Relie un point fixe (coin du logo ou souris) à tous les points proches
function accrocher(fixe, rayon, opacite) {
  points.forEach((p) => {
    const d = Math.hypot(p.x - fixe.x, p.y - fixe.y);
    if (d < rayon) ligne(fixe, p, (1 - d / rayon) * opacite * Math.max(0.2, force(p.x, p.y)));
  });
}

function dessiner() {
  dessin.clearRect(0, 0, largeur, hauteur);

  points.forEach((a, i) => {
    const f = force(a.x, a.y);
    dessin.fillStyle = `rgba(${couleurPoints}, ${0.8 * f})`;
    dessin.beginPath();
    dessin.arc(a.x, a.y, 2.5, 0, Math.PI * 2);
    dessin.fill();

    for (let j = i + 1; j < points.length; j++) {
      const d = Math.hypot(a.x - points[j].x, a.y - points[j].y);
      if (d < DISTANCE) ligne(a, points[j], (1 - d / DISTANCE) * 0.5 * f);
    }
  });

  // L'animation du logo, selon le temps passé depuis le début
  const temps = sansAnimation ? Infinity : performance.now() - debut;
  if (temps < 5200) dessinerGrains(temps);
  dessinLogo.style.opacity = progression(temps, 3700, 900);
  coins.forEach((coin) => accrocher(coin, 190 * progression(temps, 4000, 900), 0.75));
  if (souris) accrocher(souris, 170, 0.6);
}

function animer() {
  // On ne calcule rien quand l'accueil n'est plus visible
  if (window.scrollY < hauteur) {
    points.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > largeur) p.vx *= -1; // rebondir sur les bords
      if (p.y < 0 || p.y > hauteur) p.vy *= -1;
    });
    dessiner();
  }
  requestAnimationFrame(animer);
}

// ----- Les grains qui forment le logo -----
let grains = [];            // x, y = position finale dans le logo ; departX, departY = position de départ
let voisins = [];           // les paires de grains à relier

// Va de 0 à 1 : commence à "depart" et dure "duree" (en millisecondes)
const progression = (temps, depart, duree) => Math.min(1, Math.max(0, (temps - depart) / duree));

function preparerGrains() {
  const ECART = 19;         // distance entre deux grains
  grains = [];
  voisins = [];

  dessinLogo.querySelectorAll("polygon").forEach((polygone, lettre) => {
    const sommets = polygone.getAttribute("points").split(" ").map((p) => p.split(",").map(Number));
    const forme = new Path2D(`M${sommets.join("L")}Z`);

    // Des grains sur le contour de la lettre
    sommets.forEach(([x, y], i) => {
      const [x2, y2] = sommets[(i + 1) % sommets.length];
      const n = Math.max(1, Math.round(Math.hypot(x2 - x, y2 - y) / ECART));
      for (let k = 0; k < n; k++) grains.push({ lettre, x: x + ((x2 - x) * k) / n, y: y + ((y2 - y) * k) / n });
    });

    // Des grains à l'intérieur de la lettre
    dessin.save();
    dessin.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = 10; y < 326; y += ECART) {
      for (let x = 5 + (y % 2) * 8; x < 799; x += ECART) {
        if (dessin.isPointInPath(forme, x, y)) grains.push({ lettre, x: x + Math.random() * 5, y: y + Math.random() * 5 });
      }
    }
    dessin.restore();
  });

  grains.forEach((g, i) => {
    g.departX = Math.random() * largeur;
    g.departY = Math.random() * hauteur;
    g.phase = Math.random() * Math.PI * 2;                              // pour ne pas flotter tous ensemble
    g.retard = 500 + (g.x / 799) * 900 + Math.random() * 500;           // le A se forme avant le dernier Z
    g.courbe = (Math.random() - 0.5) * 160;                             // le trajet n'est pas une ligne droite
    for (let j = i + 1; j < grains.length; j++) {
      const h = grains[j];
      if (g.lettre === h.lettre && Math.hypot(g.x - h.x, g.y - h.y) < 25) voisins.push([g, h]);
    }
  });
}

function dessinerGrains(temps) {
  const visible = progression(temps, 0, 600) * (1 - progression(temps, 4200, 900));

  grains.forEach((g) => {
    const p = progression(temps, g.retard, 2000);
    const s = p * p * p * (p * (p * 6 - 15) + 10);                      // départ et arrivée en douceur
    const but = placer([g.x, g.y]);
    const arc = Math.sin(s * Math.PI) * g.courbe;
    g.arrivee = s;
    g.ecranX = (g.departX + Math.cos(g.phase + temps / 900) * 14) * (1 - s) + but.x * s + arc / 2;
    g.ecranY = (g.departY + Math.sin(g.phase + temps / 800) * 14) * (1 - s) + but.y * s + arc;
  });

  voisins.forEach(([g, h]) => {
    const d = Math.hypot(g.ecranX - h.ecranX, g.ecranY - h.ecranY);
    const opacite = Math.max(0, 1 - d / 60) * Math.min(g.arrivee, h.arrivee) * 0.6 * visible;
    if (opacite > 0.02) ligne({ x: g.ecranX, y: g.ecranY }, { x: h.ecranX, y: h.ecranY }, opacite);
  });

  const rayon = largeur <= 980 ? 1.4 : 1.9;
  grains.forEach((g) => {
    dessin.fillStyle = `rgba(${couleurPoints}, ${(0.35 + 0.6 * g.arrivee) * visible})`;
    dessin.beginPath();
    dessin.arc(g.ecranX, g.ecranY, rayon, 0, Math.PI * 2);
    dessin.fill();
  });
}

function lancerLogo() {
  preparerGrains();
  debut = performance.now();
}
logo.addEventListener("click", lancerLogo); // cliquer sur le logo rejoue l'animation

accueil.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const cadre = canvas.getBoundingClientRect();
  souris = { x: e.clientX - cadre.left, y: e.clientY - cadre.top };
});
accueil.addEventListener("pointerleave", () => { souris = null; });


// ===== DÉMARRAGE =====
changerMode(document.documentElement.dataset.mode || "jour");
changerLangue(lire("langue") || "fr");
preparer();
lancerLogo();
new ResizeObserver(() => { preparer(); dessiner(); }).observe(accueil); // à chaque changement de taille
if (!sansAnimation) animer();
