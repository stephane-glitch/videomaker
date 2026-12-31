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
// le souffle d'un éternuement : des bouffées blanches et des gouttelettes qui partent de (x, y) à l'instant t0.
// dir = angle du jet en degrés (0 = vers la droite, 180 = vers la gauche). o : n, portee, dur, layer, gouttes, s
function souffle(t0, x, y, dir, o = {}) {
  const n = o.n ?? 6,
    D = o.portee ?? 520,
    dur = o.dur ?? 0.8,
    k0 = o.s ?? 1,
    a0 = (dir * Math.PI) / 180;
  for (let k = 0; k < n; k++) {
    const a = a0 + (rnd(k * 3 + 1) - 0.5) * 0.7,
      d = D * (0.5 + 0.6 * rnd(k * 5 + 2)),
      r = (34 + 30 * rnd(k * 7)) * k0;
    P({
      layer: o.layer,
      pts: blob(x, y, r, r * 0.8, 10, k + 2, 0.14),
      smooth: true,
      fill: k % 2 ? "#ffffff" : "#e4f1fb",
      stock: "coton",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 + k * 0.015 && t < t0 + dur,
      anim: (t) => {
        const u = EASES.out(lin(t, t0, t0 + dur));
        return {
          x: d * Math.cos(a) * u,
          y: d * Math.sin(a) * u - 30 * u,
          s: 0.3 + 1.3 * u,
          a: 1 - u * u,
        };
      },
    });
  }
  for (let k = 0; k < (o.gouttes ?? 10); k++) {
    const a = a0 + (rnd(k * 11 + 4) - 0.5) * 0.9,
      d = D * (0.9 + 0.8 * rnd(k * 13 + 5));
    P({
      layer: o.layer,
      pts: oval(x, y, 7 * k0, 5 * k0, 8),
      smooth: true,
      fill: "#d7ecfa",
      stock: "none",
      lift: 1,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 && t < t0 + dur * 0.9,
      anim: (t) => {
        const u = EASES.out(lin(t, t0, t0 + dur * 0.9));
        return { x: d * Math.cos(a) * u, y: d * Math.sin(a) * u + 90 * u * u, a: 1 - u * u * u };
      },
    });
  }
}
// un grand chiffre du compte à rebours, fixe à l'écran. o : tin, tout, fill
function chiffre(n, o = {}) {
  return P({
    layer: "hud",
    pts: oval(1700, 190, 130, 130, 26),
    smooth: true,
    fill: o.fill || ROUGE,
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: o.tin,
    tout: o.tout,
    from: [0, -140, 20],
    snd: "pop-gros",
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="170" fill="#fff6e0">${n}</text>`,
  });
}
// les bâtons d'un vote, fixes à l'écran : un bâton par instant de `temps`. o : x, y, tout
function batons(temps, o = {}) {
  const x = o.x ?? 150,
    y = o.y ?? 110;
  P({
    layer: "hud",
    pts: rrect(x - 40, y - 30, 120 + temps.length * 46, 170, 22, 3),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: temps[0] - 0.3,
    tout: o.tout,
    from: [-90, 0, -5],
    extra: dots("p-grid", 0.4),
  });
  temps.forEach((t0, k) =>
    P({
      layer: "hud",
      pts: rrect(x + 20 + k * 46, y, 20, 110, 9, 2),
      fill: k % 2 ? "#2f6f8f" : "#d9486e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      res: 1,
      rot: (k % 2 ? 4 : -5) + (k === 4 ? 60 : 0),
      // o.compte : à cet instant, on recompte les bâtons (ils sautent l'un après l'autre)
      flow: o.compte !== undefined,
      anim:
        o.compte !== undefined
          ? (t) => ({ y: -34 * Math.max(0, wob(t, o.compte + k * 0.2, 4, 8)) })
          : undefined,
      tin: t0,
      tout: o.tout,
      from: [0, -60, 20],
      snd: "pop",
    }),
  );
}
// le message qui court le long d'un trajet (une ligne brisée), de t0 à t1 : l'étincelle de l'épisode 72. o : r
function signal(trajet, t0, t1, o = {}) {
  return etincelle((t) => {
    if (t < t0 || t > t1) return null;
    const p = along(trajet, lin(t, t0, t1));
    return [p[0], p[1], 1];
  }, o);
}
