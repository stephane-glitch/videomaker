/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 72 : comment marchent nos neurones ?
// Les instants de coupe (communs à tous les décors) et les pièces propres à l'épisode.
const lineStart = (id) => SCHED.lines[id].start;
const COUPE = {
  BRIQUE: cue("a-1", "marché") - 0.35, // gros plan sur la brique
  QUESTION: cue("a-1", "Max") - 0.25, // retour au nounours : la question
  PLANCHE: T("b"), // la planche du corps : le neurone, de l'orteil au dos
  CABLE: cue("b-2", "Comme") - 0.25, // l'idée de Zoé : un câble électrique
  COURANT: cue("b-3", "message") - 0.45, // le neurone de près : un petit courant électrique
  PASCABLE: cue("b-3", "Mais") - 0.3, // … mais pas comme dans un câble
  DOMINOS: cue("b-3", "avance") - 0.45, // la rangée de dominos
  RELEVE: cue("b-5", "neurone") - 0.55, // dans le fil : les dominos se relèvent seuls
  VITE: T("c"), // « ça va vite ? »
  COURSE: cue("c-2", "dépend") - 0.45, // la course : le promeneur et la formule 1
  LENT: lineStart("c-3") - 0.1, // le lent, de près
  MYELINE: cue("c-4", "rapides") - 0.45, // la gaine de myéline
  CHOC: cue("c-6", "ailleurs") - 0.35, // la planche : le choc d'abord, la douleur après
  RALENTI: lineStart("c-7") - 0.12, // la chambre, au ralenti
  BOUT: T("d"), // le bout du fil : deux neurones
  VIDE: cue("d-2", "Entre") - 0.3, // le vide entre les deux
  CLES: cue("d-4", "traversent") - 0.3, // les messagers : des clés dans des serrures
  REPART: cue("d-4", "courant") - 0.5, // et le courant repart
  VOYAGE: lineStart("d-5") - 0.12, // un train, un bateau, un train
  RACCOURCI: T("e"), // la chambre : le pied levé
  MOELLE: cue("e-3", "message") - 0.45, // la planche : le réflexe
  DOS: lineStart("e-4") - 0.1, // le cerveau vexé
  AUTRE: cue("e-5", "pense") - 0.5, // l'autre jambe
  CERVEAU: T("r"), // le cerveau : « et quand c'est moi qui décide ? »
  REGLE: cue("r-2", "teste") - 0.55, // le bureau : la règle
  DOIGTS: cue("r-3", "glissé") - 0.5, // les doigts sur la règle, de près
  TRAJET: cue("r-4", "temps") - 0.3, // la planche : des yeux au cerveau, du cerveau aux doigts
  DORT: lineStart("r-5") - 0.1, // « il dort, mon cerveau ! »
  FORET: cue("f-1", "haut") - 0.4, // la forêt de neurones
  COMPTE: cue("f-3", "comptais") - 0.6, // compter un neurone par seconde
  RELIE: cue("f-3", "chacun") - 0.45, // chacun est relié à des milliers d'autres
  PRE: cue("h-2", "comme") - 0.45, // le sentier dans l'herbe
  POESIE: lineStart("h-3") - 0.1,
  REPOUSSE: cue("h-4", "passes") - 0.5,
  TABLES: lineStart("h-5") - 0.1,
  FIN: T("z"), // retour dans la chambre
};
// ===== la palette de l'épisode =====
const NUIT = "#33254a", // l'intérieur du corps : un violet sombre
  NUIT2 = "#48335f",
  NUIT3 = "#5f4478",
  NEUR = "#f3c3a2", // le neurone : pêche
  NEUR2 = "#e79d86",
  NEUR3 = "#c96f6a",
  RECV = "#a9d8c9", // le neurone d'en face : vert d'eau
  RECV2 = "#7fbfae",
  JAUNE = "#ffe14d", // le signal : jaune (l'électricité, dans toute la série)
  JAUNE2 = "#fff6b8",
  MYEL = "#fbefc9", // la gaine de myéline : couleur beurre
  ROUGE = "#e0473a";

// ===== pièces de l'épisode =====
// l'étincelle : le signal qui court. pos(t) → [x, y, échelle] ou null (cachée). o : r, layer, yeux, col, into
function etincelle(pos, o = {}) {
  const r = o.r ?? 34,
    b = { layer: o.layer, jmp: 0, snd: false, into: o.into };
  return group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const p = pos(t);
        return p ? { x: p[0], y: p[1], s: p[2] ?? 1 } : { o: 0 };
      },
    },
    () => {
      lueur(0, 0, r * 3.4, r * 3.4, o.halo || "#fff09a", { ...b, a: 0.85 });
      P({
        ...b,
        pts: starPts(0, 0, r * 1.5, r * 0.62, 8),
        fill: o.col || JAUNE,
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ r: t * 140, s: 1 + 0.12 * Math.sin(t * 23) }),
      });
      P({
        ...b,
        pts: oval(0, 0, r * 0.72, r * 0.72, 16),
        smooth: true,
        fill: o.coeur || "#fffbe0",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        over: o.yeux
          ? (w, h) =>
              `<circle cx="${w / 2 - r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><circle cx="${w / 2 + r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><path d="M${w / 2 - r * 0.2} ${h / 2 + r * 0.2}q${r * 0.2} ${r * 0.18} ${r * 0.4} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`
          : undefined,
      });
    },
  );
}
// un fil (nerf, axone) : bande de largeur w le long de quelques points de passage
const fil = (pts, w, fill, o = {}) =>
  P({
    jmp: 0,
    stock: "none",
    lift: 2,
    shade: 0,
    ...o,
    pts: strip(o.brut ? pts : curve(pts, 8), w, o.w1 ?? w),
    fill,
  });
// position à la fraction u (0 → 1) d'un trajet lissé
const chemin = (pts, n = 10) => {
  const cl = curve(pts, n);
  return (u) => along(cl, u);
};
// un point d'interrogation (ou autre signe) en papier, qui sursaute en arrivant
function signe(x, y, ch, o = {}) {
  const r = o.r ?? 52;
  return P({
    layer: o.layer,
    pts: oval(x, y, r, r, 18),
    smooth: true,
    fill: o.fill || "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, 40, -14],
    to: o.to || [0, -50, 10],
    snd: o.snd ?? "pop",
    show: o.show,
    flow: true,
    anim:
      o.anim || ((t) => ({ r: 7 * Math.sin(t * 3 + x), y: -6 * Math.abs(Math.sin(t * 2.2 + x)) })),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + r * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${r * 1.25}" fill="${o.ink || ROUGE}">${ch}</text>`,
  });
}
// une carte de texte (papier quadrillé), en coordonnées du décor ; pas une étiquette : elle fait partie de l'image
function carte(x, y, text, o = {}) {
  const fs = o.fs ?? 52,
    w = o.w ?? text.length * fs * 0.56 + 70,
    h = o.h ?? fs * 1.7;
  return P({
    layer: o.layer,
    into: o.into,
    pts: rect(x - w / 2, y - h / 2, w, h, x + y, 3),
    fill: o.fill || "#fbf6e6",
    stock: "sugar",
    lift: o.lift ?? 7,
    jmp: 0,
    rot: o.rot ?? -2,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, -50, 8],
    to: o.to,
    snd: o.snd ?? "pop",
    show: o.show,
    flow: o.anim ? true : undefined,
    anim: o.anim,
    res: o.res,
    extra: o.plain ? undefined : dots("p-grid", 0.45),
    over: (W, H) =>
      `<text x="${W / 2}" y="${H / 2 + fs * 0.35}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${o.ink || INK}">${text}</text>`,
  });
}
// une brique de jeu de construction vue de côté ; (x, y) = milieu de sa base, w = largeur, n = nombre de plots
function brique(x, y, w, col, o = {}) {
  const h = o.h ?? w * 0.42,
    n = o.n ?? 3,
    b = { layer: o.layer, jmp: o.jmp ?? 0, rot: o.rot, pivot: [x, y], show: o.show, anim: o.anim };
  const pw = (w / n) * 0.52,
    ph = h * 0.26;
  for (let k = 0; k < n; k++)
    P({
      ...b,
      pts: rrect(x - w / 2 + (w / n) * (k + 0.5) - pw / 2, y - h - ph + 2, pw, ph + 4, 4, 2),
      fill: col,
      stock: "sugar",
      lift: o.lift ?? 3,
      flow: !!o.anim,
    });
  return P({
    ...b,
    pts: rrect(x - w / 2, y - h, w, h, 6, 3),
    fill: col,
    stock: "sugar",
    lift: o.lift ?? 3,
    flow: !!o.anim,
    extra: (W, H) =>
      `<rect y="${H * 0.72}" width="${W}" height="${H * 0.28}" fill="#000" opacity=".12"/><rect x="${W * 0.06}" y="${H * 0.12}" width="${W * 0.5}" height="${H * 0.12}" rx="4" fill="#fff" opacity=".28"/>` +
      (o.over ? o.over(W, H) : ""),
  });
}
// de petites étoiles de douleur qui jaillissent d'un point à l'instant t0
function aie(x, y, t0, o = {}) {
  const n = o.n ?? 6,
    R = o.R ?? 150;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k - (n - 1) / 2) * (o.ecart ?? 0.5),
      d = R * (0.7 + 0.5 * rnd(k + x));
    P({
      layer: o.layer,
      pts: starPts(x, y, o.r ?? 26, (o.r ?? 26) * 0.42, 4, k),
      fill: k % 2 ? "#ffd84a" : ROUGE,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + (o.dur ?? 0.9),
      anim: (t) => {
        const u = lin(t, t0, t0 + (o.dur ?? 0.9)),
          e = EASES.out(u);
        return {
          x: Math.cos(a) * d * e,
          y: Math.sin(a) * d * e + 70 * u * u,
          r: 200 * u,
          s: 1 - 0.5 * u * u,
        };
      },
    });
  }
}
