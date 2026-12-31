/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 75 : pourquoi on éternue ?
// Les instants de coupe (communs à tous les décors) et les pièces propres à l'épisode.
const AT1 = lineEnd("a-1") + 0.75; // le premier éternuement (le « tchoum »)
const COUPE = {
  MENAGE: T("b"), // « ton nez a fait le ménage »
  NEZ: lineStart("b-3") - 0.1, // quand tu respires : dans le nez
  POILS: cue("b-3", "Les") - 0.3, // les poils de l'entrée arrêtent les plus gros
  PAROI: lineStart("b-5") - 0.1, // ils tombent sur la paroi
  SONNENT: cue("b-5", "Un") - 0.3, // un grain les chatouille, ils sonnent
  OU: lineStart("b-6") - 0.1, // ils sonnent où ?
  POSTE: cue("b-7", "dans") - 0.3, // le poste de commande
  BRIQUE: lineStart("b-8") - 0.1, // comme pour la brique
  REFLEXE: lineStart("b-9") - 0.1, // c'est un réflexe
  QUOI: T("c"), // et le poste de commande, il fait quoi ?
  TROIS: cue("c-2", "Trois") - 0.3, // trois : tu inspires
  TETE: lineStart("c-3") - 0.1, // la drôle de tête
  DEUX: lineStart("c-4") - 0.1, // deux : tout se ferme
  GORGE: cue("c-4", "Ta") - 0.3, // la gorge, comme une porte
  PAUPIERES: cue("c-4", "Tes") - 0.3, // les yeux aussi
  MUSCLES: cue("c-4", "Et") - 0.3, // les muscles serrent les poumons
  PRESSION: cue("c-4", "L'air") - 0.3, // la pression monte
  SODA: lineStart("c-5") - 0.1, // comme une bouteille de soda
  UN: cue("c-6", "Et") - 0.3, // un : la porte s'ouvre
  JAILLIT: cue("c-6", "L'air") - 0.3, // l'air jaillit et emporte le grain
  DEHORS: cue("c-6", "emporte") - 0.3, // vu de dehors
  OUVERTS: lineStart("c-7") - 0.1, // et si je garde les yeux ouverts ?
  LEGENDE: lineStart("c-8") - 0.1, // non, c'est une légende
  FILS: cue("c-8", "Tes") - 0.3, // leurs fils sont branchés sur le même poste
  COURSE: T("d"), // plus vite qu'une voiture de course ?
  CHERCHEURS: cue("d-2", "Puis") - 0.3, // des chercheurs ont filmé
  RESULTAT: cue("d-2", "Résultat") - 0.3, // entre 15 et 50 km/h
  VELO: lineStart("d-3") - 0.1, // la vitesse d'un vélo
  NUAGE: cue("d-4", "Un") - 0.3, // un nuage de milliers de gouttelettes
  CLASSE: cue("d-4", "Et", 2) - 0.3, // il flotte jusqu'à sept ou huit mètres
  COUDE: lineStart("d-5") - 0.1, // dans son coude
  MAIN: cue("d-6", "mais") - 0.3, // ta main touche tout
  SOLEIL: T("e"), // quand je sors au soleil
  QUATRE: lineStart("e-2") - 0.1, // une personne sur quatre
  DEUXFILS: cue("e-2", "On", 1) - 0.3, // le fil des yeux et le fil du nez
  NUIT: lineStart("e-3") - 0.1, // et la nuit ?
  REPOS: lineStart("e-4") - 0.1, // le réflexe est au repos
  REVEIL: cue("e-4", "Si", 1) - 0.3, // tu te réveilles d'abord
  ANIMAUX: lineStart("e-5") - 0.1, // et les animaux ?
  LYCAONS: cue("e-6", "En") - 0.3, // les lycaons
  RASSEMBLE: cue("e-6", "Avant") - 0.3, // avant la chasse, ils se rassemblent
  VOTE: cue("e-6", "Plus") - 0.3, // plus il y a d'éternuements…
  FIN: T("z"), // je propose un vote
  TRICHE: lineStart("z-2") - 0.1, // c'est de la triche
  POIVRE: lineStart("z-3") - 0.1, // c'est le poivre
};
// chaque coupe tombe juste avant une image paire (voir coupeNette)
for (const k in COUPE) COUPE[k] = coupeNette(COUPE[k]);
// ===== la palette =====
const PEAU = "#f4b6a6", // l'intérieur du nez
  PEAU2 = "#e58f86",
  DEDANS = "#3a2f4a", // l'intérieur du corps
  POIVRE = "#3b2a22",
  POLLEN = "#f2c230",
  AIR = "#bfe6ff",
  NERF = "#ffd84a",
  ROUGE = "#e0473a",
  BRUN = "#b9814a",
  SOUPE = "#f08a3c";
// ===== pièces de l'épisode =====
// un grain de poivre : une bille sombre et cabossée, avec un visage. o : visage(t), anim, show, lift, layer
const grainPoivre = (x, y, r, o = {}) => bille(x, y, r, POIVRE, o);
// un grain de pollen : une boule jaune à piquants, avec deux yeux. o : anim, show, lift, layer
function pollen(x, y, r, o = {}) {
  return P({
    layer: o.layer,
    pts: starPts(x, y, r, r * 0.78, 12, 0.1),
    smooth: false,
    fill: POLLEN,
    stock: "sugar",
    lift: o.lift ?? 3,
    jmp: 0,
    pivot: [x, y],
    flow: true,
    show: o.show,
    anim: o.anim,
    over: (w, h) =>
      `<circle cx="${w / 2 - r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.15}" fill="#fff"/><circle cx="${w / 2 + r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.15}" fill="#fff"/><circle cx="${w / 2 - r * 0.21}" cy="${h / 2 - r * 0.04}" r="${r * 0.075}" fill="${INK}"/><circle cx="${w / 2 + r * 0.27}" cy="${h / 2 - r * 0.04}" r="${r * 0.075}" fill="${INK}"/>`,
  });
}
// une poussière : un petit flocon gris. o : anim, show, lift, layer
function poussiere(x, y, r, o = {}) {
  return P({
    layer: o.layer,
    pts: blob(x, y, r, r * 0.8, 9, o.seed ?? 3, 0.22),
    smooth: true,
    fill: o.fill || "#a59c94",
    stock: "coton",
    lift: o.lift ?? 2,
    jmp: 0,
    pivot: [x, y],
    flow: true,
    show: o.show,
    anim: o.anim,
  });
}
