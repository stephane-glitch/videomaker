/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 74 : que fait la cigarette à notre corps ?
// Les instants de coupe (communs à tous les décors) et les pièces propres à l'épisode.
const COUPE = {
  BANC2: T("b"), // « c'est un monsieur qui fume une cigarette »
  OU: lineStart("b-2") - 0.1, // « elle va où, la fumée ? » : on s'approche de son visage
  POUMONS: cue("b-3", "Dans") - 0.3, // dans ses poumons : la fumée descend
  ARBRE: cue("b-3", "comme") - 0.4, // comme un arbre à l'envers
  SACS: cue("b-3", "Tout") - 0.3, // tout au bout : les petits sacs
  AIRGRIS: lineStart("b-4") - 0.1, // l'idée de Zoé : juste de l'air gris
  PRODUITS: cue("b-5", "Dans") - 0.3, // plus de sept mille produits
  GOUDRON: cue("b-5", "Dont") - 0.3, // dont un qui colle
  ROUTE: lineStart("b-6") - 0.1, // comme sur la route ?
  DEPOSE: lineStart("b-7") - 0.1, // il s'en dépose un peu à chaque bouffée
  ROSE: cue("b-7", "Des") - 0.3, // des poumons, c'est rose
  ANNEES: cue("b-7", "Après") - 0.3, // après des années : gris, avec des taches noires
  MENAGE: T("c"), // personne ne fait le ménage ?
  CILS: cue("c-2", "Tes") - 0.3, // les cils
  BATTENT: cue("c-2", "qui") - 0.3, // ils battent plusieurs fois par seconde
  TAPIS: cue("c-2", "Ils", 2) - 0.3, // comme un tapis roulant
  BALAIS: lineStart("c-3") - 0.1, // des balais dans les poumons !
  ENDORT: cue("c-4", "Mais") - 0.3, // la fumée les endort
  SORTENT: lineStart("c-5") - 0.1, // comment elles sortent ?
  TOUX: cue("c-6", "De") - 0.2, // de force : en toussant
  MATIN: cue("c-6", "La") - 0.3, // la toux du matin
  REVEIL: cue("c-6", "Pendant") - 0.3, // pendant la nuit, les cils se sont un peu réveillés
  GAZ: T("d"), // à part le goudron ?
  INVISIBLE: cue("d-2", "Un") - 0.2, // un gaz invisible
  CAMIONS: cue("d-2", "Dans") - 0.4, // les globules rouges sont de petits camions
  SIEGES: cue("d-2", "Ils") - 0.3, // des sièges réservés à l'oxygène
  MUSCLE: cue("d-2", "celui") - 0.3, // celui que tes muscles attendent
  VOLE: lineStart("d-3") - 0.1, // et le gaz ? Il vole les sièges
  FORT: cue("d-4", "Il", 1) - 0.25, // deux cents fois plus fort
  RESULTAT: cue("d-4", "Résultat") - 0.3, // des camions pleins, moins d'oxygène à livrer
  ESCALIER: lineStart("d-5") - 0.1, // essoufflés dans les escaliers
  CONTINUE: T("e"), // pourquoi il continue ?
  NICOTINE: cue("e-2", "À") - 0.2, // la nicotine monte au cerveau en dix secondes
  CLES: cue("e-2", "Tu") - 0.3, // les clés et les serrures
  FAUSSE: lineStart("e-4") - 0.1, // une fausse clé
  HABITUE: cue("e-4", "Le", 3) - 0.3, // le cerveau s'y habitue : des serrures en plus
  MANQUE: cue("e-4", "Et", 1) - 0.3, // quand elle manque, il réclame
  DONC: lineStart("e-5") - 0.1, // c'est son cerveau qui en redemande
  ARRETE: T("f"), // et s'il arrête ?
  JOURS: cue("f-2", "En") - 0.3, // en quelques jours : le gaz a quitté son sang
  MOIS: cue("f-2", "En", 1) - 0.3, // en quelques mois : les cils balaient à nouveau
  ROSES: lineStart("f-3") - 0.1, // ses poumons redeviennent roses ?
  SOUFFLE: cue("f-4", "Mais") - 0.3, // le souffle revient
  FIN: T("z"), // mes petits balais
  COURSE: lineStart("z-3") - 0.1, // je les garde
  CHICHE: lineStart("z-5") - 0.1, // dans les escaliers : chiche ?
};
// chaque coupe tombe juste avant une image paire (voir coupeNette)
for (const k in COUPE) COUPE[k] = coupeNette(COUPE[k]);
// ===== la palette =====
const ROSE = "#f2a6a8", // un poumon en bonne santé
  ROSE2 = "#e58a90",
  GRISP = "#9a9494", // un poumon de fumeur
  GOUD = "#2a2422", // le goudron
  FUMEE = "#b9b4c0",
  FUMEE2 = "#8f8a98",
  OXY = "#8fd3ff", // l'oxygène (bleu clair, comme l'air dans toute la série)
  COGAZ = "#b8a8d8", // le monoxyde de carbone : mauve pâle
  SANG = "#d9423a",
  SANG2 = "#b8322c",
  NICO = "#a8d84a", // la nicotine : vert acide
  JAUNE = "#ffe14d",
  ROUGE = "#e0473a",
  CORPS = "#3a2f4a"; // l'intérieur du corps
// ===== pièces de l'épisode =====
// une bouffée de fumée : quelques nuages gris collés. (x, y) = son centre, r = sa taille. o : fill, anim, show, layer, into, alpha, seed, n
function bouffee(x, y, r, o = {}) {
  const n = o.n ?? 4,
    sd = o.seed ?? 1;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * TAU + sd,
        d = k ? r * 0.5 : 0;
      P({
        layer: o.layer,
        into: o.into,
        pts: blob(
          x + d * Math.cos(a),
          y + d * 0.7 * Math.sin(a),
          r * (k ? 0.62 : 0.8) * (0.8 + 0.4 * rnd(k + sd)),
          r * (k ? 0.5 : 0.66) * (0.8 + 0.4 * rnd(k * 3 + sd)),
          o.np ?? 12,
          k + sd * 3,
          0.12,
        ),
        smooth: true,
        fill: k % 2 ? o.fill2 || FUMEE2 : o.fill || FUMEE,
        stock: "coton",
        lift: o.lift ?? 2,
        jmp: 0,
        alpha: o.alpha ?? 0.88,
        pivot: [x + d * Math.cos(a), y + d * 0.7 * Math.sin(a)],
        flow: true,
        anim: (t) => ({
          s: 1 + 0.07 * Math.sin(t * 2.3 + k * 1.7 + sd),
          r: 6 * Math.sin(t * 1.1 + k),
        }),
      });
    }
  });
}
// une petite bille à visage (une molécule). col = sa couleur ; o : visage(t) → 0 sourire | 1 bouche ronde | 2 mécontente | 3 endormie,
//     masque (vrai : un loup de voleur sur les yeux), anim, show, layer, into, lift
function bille(x, y, r, col, o = {}) {
  const b = { layer: o.layer, into: o.into, jmp: 0 },
    yeux = (w, h) =>
      (o.masque
        ? `<rect x="${w / 2 - r * 0.62}" y="${h / 2 - r * 0.34}" width="${r * 1.24}" height="${r * 0.44}" rx="${r * 0.2}" fill="#3a3044"/>`
        : "") +
      `<circle cx="${w / 2 - r * 0.3}" cy="${h / 2 - r * 0.12}" r="${r * 0.17}" fill="#fff"/><circle cx="${w / 2 + r * 0.3}" cy="${h / 2 - r * 0.12}" r="${r * 0.17}" fill="#fff"/><circle cx="${w / 2 - r * 0.27}" cy="${h / 2 - r * 0.1}" r="${r * 0.085}" fill="${INK}"/><circle cx="${w / 2 + r * 0.33}" cy="${h / 2 - r * 0.1}" r="${r * 0.085}" fill="${INK}"/>`,
    BOUCHES = [
      (w, h) =>
        `<path d="M${w / 2 - r * 0.22} ${h / 2 + r * 0.3}q${r * 0.22} ${r * 0.18} ${r * 0.44} 0" stroke="${INK}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`,
      (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2 + r * 0.36}" rx="${r * 0.13}" ry="${r * 0.16}" fill="#7a1f2a"/>`,
      (w, h) =>
        `<path d="M${w / 2 - r * 0.22} ${h / 2 + r * 0.42}q${r * 0.22} ${-r * 0.18} ${r * 0.44} 0" stroke="${INK}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`,
      (w, h) =>
        `<path d="M${w / 2 - r * 0.16} ${h / 2 + r * 0.36}h${r * 0.32}" stroke="${INK}" stroke-width="${r * 0.08}" stroke-linecap="round"/>`,
    ],
    dort = (w, h) =>
      `<path d="M${w / 2 - r * 0.44} ${h / 2 - r * 0.1}q${r * 0.14} ${r * 0.1} ${r * 0.28} 0M${w / 2 + r * 0.16} ${h / 2 - r * 0.1}q${r * 0.14} ${r * 0.1} ${r * 0.28} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const faces = o.visage ? [0, 1, 2, 3] : [0];
    for (const k of faces)
      P({
        ...b,
        pts: oval(x, y, r, r, 16),
        smooth: true,
        fill: col,
        stock: "sugar",
        lift: o.lift ?? 3,
        show: o.visage ? (t) => o.visage(t) === k : undefined,
        over: (w, h) => (k === 3 ? dort(w, h) : yeux(w, h)) + BOUCHES[k](w, h),
      });
  });
}
// le monsieur : le savant de la bibliothèque, en veste bleue, sans lunettes, avec une moustache
const monsieur = (x, y, o = {}) =>
  savant(x, y, {
    blouse: "#4a6a8a",
    tie: "#e0a23a",
    hair: "#4a3a2c",
    lunettes: false,
    moustache: true,
    pants: "#5a4a3a",
    ...o,
  });
// une page de calendrier, fixe à l'écran : un bandeau rouge et un texte. o : tin, tout, rot, fs, w
function pageCal(x, y, texte, o = {}) {
  const w = o.w ?? 420,
    h = o.h ?? 250;
  return P({
    layer: "hud",
    pts: rrect(x - w / 2, y - h / 2, w, h, 18, 4),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [-80, 0, -8],
    rot: o.rot ?? -4,
    snd: o.snd ?? "pop",
    over: (W, H) =>
      `<rect width="${W}" height="${H * 0.26}" fill="${ROUGE}"/><circle cx="${W * 0.25}" cy="${H * 0.06}" r="10" fill="#8a2a22"/><circle cx="${W * 0.75}" cy="${H * 0.06}" r="10" fill="#8a2a22"/>` +
      `<text x="${W / 2}" y="${H * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${o.fs ?? 64}" fill="${INK}">${texte}</text>`,
  });
}
// un petit dragon vert, assis, vu de face ; (x, y) = là où il est assis, s = échelle (≈ 300 px de haut). o : anim, show, layer, into
function dragon(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n),
    V = "#5fb36a",
    V2 = "#3f8f52";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue, les ailes
    P({
      ...b,
      pts: strip(curve([q(60, -30), q(150, -10), q(190, -70), q(170, -120)], 8), 30 * s, 6 * s),
      fill: V2,
      stock: "sugar",
      lift: 2,
    });
    for (const d of [-1, 1])
      P({
        ...b,
        pts: [
          q(d * 60, -170),
          q(d * 150, -250),
          q(d * 170, -170),
          q(d * 130, -150),
          q(d * 150, -110),
          q(d * 70, -110),
        ],
        fill: "#8fd69a",
        stock: "sugar",
        lift: 2,
        pivot: q(d * 60, -150),
        flow: true,
        anim: (t) => ({ r: d * 8 * Math.sin(t * 3) }),
      });
    // le corps, le ventre, les pattes
    P({ ...b, pts: O(0, -100, 92, 104), smooth: true, fill: V, stock: "sugar", lift: 4 });
    P({
      ...b,
      pts: O(0, -84, 56, 72),
      smooth: true,
      fill: "#e8e6a0",
      stock: "sugar",
      lift: 2,
      over: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.3}h${w * 0.72}M${w * 0.1} ${h * 0.52}h${w * 0.8}M${w * 0.16} ${h * 0.74}h${w * 0.68}" stroke="#c9c670" stroke-width="${4 * s}"/>`,
    });
    for (const d of [-1, 1])
      P({ ...b, pts: O(d * 56, -8, 40, 22), smooth: true, fill: V2, stock: "sugar", lift: 4 });
    // la tête : le museau, les naseaux, les yeux, les cornes
    group({ pivot: q(0, -200), flow: true, anim: (t) => ({ r: 4 * Math.sin(t * 1.7) }) }, () => {
      for (const d of [-1, 1])
        P({
          ...b,
          pts: [q(d * 40, -290), q(d * 62, -350), q(d * 20, -306)],
          fill: "#f4e7b0",
          stock: "sugar",
          lift: 2,
        });
      P({ ...b, pts: O(0, -250, 84, 70), smooth: true, fill: V, stock: "sugar", lift: 5 });
      P({
        ...b,
        pts: O(0, -216, 66, 44),
        smooth: true,
        fill: "#7fca88",
        stock: "sugar",
        lift: 3,
        over: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.36}" rx="${7 * s}" ry="${5 * s}" fill="${INK}"/><ellipse cx="${w * 0.64}" cy="${h * 0.36}" rx="${7 * s}" ry="${5 * s}" fill="${INK}"/><path d="M${w * 0.3} ${h * 0.68}q${w * 0.2} ${h * 0.2} ${w * 0.4} 0" stroke="${INK}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>`,
      });
      for (const d of [-1, 1]) {
        P({
          ...b,
          pts: O(d * 34, -276, 20, 22),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 2,
        });
        P({
          ...b,
          pts: O(d * 34 + 4, -272, 9, 10, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          shade: 0,
        });
      }
    });
  });
}
