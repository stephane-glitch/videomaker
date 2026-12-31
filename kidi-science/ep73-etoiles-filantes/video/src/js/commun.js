/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 73 : pourquoi les étoiles filantes filent ?
// Les instants de coupe (communs à tous les décors) et les pièces propres à l'épisode.
const COUPE = {
  VOEU: cue("a-1", "Vite") - 0.3, // le nounours fait un vœu
  OU: cue("a-1", "Max") - 0.25, // « elle est tombée où ? » : il cherche aux jumelles
  TOIT: T("b"), // sur le toit : « ce n'était même pas une étoile »
  QUOI: lineStart("b-2") - 0.1,
  SOLEIL: cue("b-3", "vraie") - 0.45, // une vraie étoile : un soleil, énorme et très loin
  GRAIN: cue("b-3", "vu") - 0.95, // un grain de poussière
  CENT: cue("b-3", "passé") - 0.55, // à cent kilomètres au-dessus de la maison
  FENETRE: lineStart("b-4") - 0.1,
  VITESSE: T("c"), // il fonçait
  CARTE: cue("c-1", "Paris") - 0.45, // Paris, Marseille : dix secondes
  ALLUMETTE: lineStart("c-2") - 0.1, // l'idée de Zoé : il frotte, comme une allumette
  AIR: cue("c-3", "va") - 0.45, // l'air devant lui n'a pas le temps de s'écarter
  CHAUFFE: lineStart("c-4") - 0.1,
  POMPE: cue("c-5", "Prends") - 0.3, // la pompe à vélo
  LAHAUT: cue("c-5", "haut") - 0.45, // là-haut, en mille fois pire
  TRAIT: lineStart("c-6") - 0.1, // le trait de lumière, vu d'en bas
  EVAPORE: cue("c-7", "grain") - 0.55, // le grain s'évapore
  FINI: cue("c-7", "Tout") - 0.3, // tout est fini en une seconde
  DOU: T("d"), // « il venait d'où ? »
  COMETE: cue("d-2", "comète") - 0.5, // une comète
  ORBITE: cue("d-2", "tourne") - 0.45, // elle tourne autour du Soleil
  CAMION: lineStart("d-3") - 0.1, // comme un camion de sable qui fuit
  TERRE: cue("d-4", "chaque") - 0.45, // la Terre traverse la route de poussière
  PLUIE: cue("d-4", "Résultat") - 0.45, // la pluie d'étoiles filantes
  LISTE: lineStart("d-5") - 0.1, // la liste de vœux
  GROS: T("e"), // et si le caillou est plus gros ?
  BOLIDE: cue("e-2", "boule") - 0.6, // la boule de feu, la météorite
  SOUVENT: lineStart("e-3") - 0.1,
  POUSSIERE: cue("e-4", "poussière") - 0.5, // la poussière qui tombe sur la Terre
  ELEPHANTS: cue("e-4", "poids") - 0.5, // le poids de sept éléphants
  PARACHUTES: lineStart("e-5") - 0.1, // « on les verrait tomber ! »
  FINE: lineStart("e-6") - 0.1, // une poussière très fine, sur le toit
  PARIS: cue("e-6", "chercheurs") - 0.5, // les toits de Paris
  MONTOIT: lineStart("e-7") - 0.1, // sur mon toit ?
  FIN: T("z"),
};
// chaque coupe tombe juste avant une image paire (voir coupeNette)
for (const k in COUPE) COUPE[k] = coupeNette(COUPE[k]);
// ===== la palette =====
const CIEL = "#141b3d", // le ciel de nuit
  CIEL2 = "#1f2a5c",
  ETOILE = "#fff6c8",
  JAUNE = "#ffe14d",
  ROUGE = "#e0473a",
  ROCHE = "#8a7f78", // le grain de poussière
  ROCHE2 = "#6a605a",
  AIRC = "#8fd3ff", // l'air : bleu clair (comme dans toute la série)
  CHAUD = "#ff8a1f"; // la chaleur : orange
// ===== pièces de l'épisode =====
// un semis d'étoiles qui scintillent ; (x0, y0, x1, y1) = la zone, n = le nombre
function semis(x0, y0, x1, y1, n, o = {}) {
  for (let k = 0; k < n; k++) {
    const sx = x0 + rnd(k * 3 + (o.seed ?? 1)) * (x1 - x0),
      sy = y0 + rnd(k * 5 + (o.seed ?? 1) + 1) * (y1 - y0),
      r = (o.r ?? 9) * (0.5 + rnd(k * 7));
    P({
      layer: o.layer,
      into: o.into,
      pts: starPts(sx, sy, r, r * 0.38, 4, 0.4),
      fill: k % 7 === 0 ? "#bfd6ff" : ETOILE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      show: o.show,
      anim: (t) => ({ s: 0.75 + 0.35 * Math.sin(t * (1.2 + 1.5 * rnd(k)) + k) }),
    });
  }
}
// une étoile filante : une tête claire et sa traînée. De (x0, y0) à (x1, y1) entre t0 et t0 + dur.
// o : layer, into, len (longueur de la traînée), r (taille de la tête), reste (la traînée s'efface après : durée)
function filante(x0, y0, x1, y1, t0, dur, o = {}) {
  const len = o.len ?? 260,
    r = o.r ?? 18,
    ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI,
    b = { layer: o.layer, into: o.into, jmp: 0, stock: "none", lift: 0, rim: false, shade: 0 };
  return group(
    {
      pivot: [x0, y0],
      flow: true,
      show: (t) => t > t0 && t < t0 + dur + (o.reste ?? 0.25),
      anim: (t) => {
        const u = EASES.lin(lin(t, t0, t0 + dur));
        return {
          x: (x1 - x0) * u,
          y: (y1 - y0) * u,
          r: ang,
          a: 1 - lin(t, t0 + dur, t0 + dur + (o.reste ?? 0.25)),
        };
      },
    },
    () => {
      P({
        ...b,
        pts: [
          [x0 - len, y0],
          [x0, y0 - r * 0.42],
          [x0, y0 + r * 0.42],
        ],
        fill: o.col || "#fff3c0",
        alpha: 0.75,
        pivot: [x0, y0],
        flow: true,
        anim: (t) => ({ sx: 0.2 + 0.8 * lin(t, t0, t0 + dur * 0.35) }),
      });
      lueur(x0, y0, r * 3.2, r * 3.2, "#fff6c8", { layer: o.layer, into: o.into, a: 0.9 });
      P({ ...b, pts: starPts(x0, y0, r, r * 0.42, 4, 0.3), fill: "#fffdf0" });
    },
  );
}
// le grain de poussière : un petit caillou, avec un visage. (x, y) = son centre, r = son rayon.
// o : visage(t) → 0 content | 1 décidé | 2 il a chaud | 3 au revoir, anim, show, layer, into, fill, seed
function grain(x, y, r, o = {}) {
  const b = { layer: o.layer, into: o.into, jmp: 0 },
    c1 = o.fill || ROCHE;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: blob(x, y, r, r * 0.88, 9, o.seed ?? 4, 0.16),
      fill: c1,
      stock: "roche",
      lift: o.lift ?? 4,
      extra: (w, h) =>
        Array.from(
          { length: 7 },
          (_, k) =>
            `<circle cx="${f1(w * (0.15 + 0.7 * rnd(k * 3 + 1)))}" cy="${f1(h * (0.15 + 0.7 * rnd(k * 5 + 2)))}" r="${f1(r * (0.05 + 0.07 * rnd(k)))}" fill="${o.fill2 || ROCHE2}" opacity=".7"/>`,
        ).join("") +
        `<ellipse cx="${w * 0.34}" cy="${h * 0.26}" rx="${w * 0.2}" ry="${h * 0.1}" fill="#fff" opacity=".22"/>`,
    });
    if (o.yeux === false) return;
    const e = r * 0.2,
      FACES = [
        `<path d="M${x - r * 0.24} ${y + r * 0.26}q${r * 0.24} ${r * 0.2} ${r * 0.48} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`,
        `<path d="M${x - r * 0.52} ${y - r * 0.36}l${r * 0.34} ${r * 0.12}M${x + r * 0.52} ${y - r * 0.36}l${-r * 0.34} ${r * 0.12}" stroke="${INK}" stroke-width="${r * 0.08}" stroke-linecap="round"/><path d="M${x - r * 0.2} ${y + r * 0.34}h${r * 0.4}" stroke="${INK}" stroke-width="${r * 0.07}" stroke-linecap="round"/>`,
        `<ellipse cx="${x}" cy="${y + r * 0.34}" rx="${r * 0.14}" ry="${r * 0.18}" fill="#7a1f2a"/><path d="M${x + r * 0.62} ${y - r * 0.5}q${r * 0.1} ${r * 0.16} 0 ${r * 0.26}q${-r * 0.1} ${-r * 0.1} 0 ${-r * 0.26}Z" fill="#9fd8ff"/>`,
        `<path d="M${x - r * 0.26} ${y + r * 0.2}q${r * 0.26} ${r * 0.34} ${r * 0.52} 0Z" fill="#7a1f2a" stroke="${INK}" stroke-width="${r * 0.05}" stroke-linejoin="round"/>`,
      ];
    for (const d of [-1, 1]) {
      P({
        ...b,
        pts: oval(x + d * r * 0.3, y - r * 0.12, e, e * 1.08, 12),
        smooth: true,
        fill: "#fff",
        stock: "none",
        lift: 1,
      });
      P({
        ...b,
        pts: oval(
          x + d * r * 0.3 + (o.regard ?? 0.3) * e * 0.4,
          y - r * 0.12,
          e * 0.5,
          e * 0.5,
          10,
        ),
        smooth: true,
        fill: INK,
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
      });
    }
    FACES.forEach((f, k) =>
      P({
        ...b,
        pts: rect(x - r * 0.8, y - r * 0.6, r * 1.6, r * 1.2),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        show: (t) => (o.visage ? o.visage(t) : 0) === k,
        free: f,
      }),
    );
  });
}
// une molécule d'air : une petite boule à yeux. Elle est bleue ; quand on l'écrase, elle chauffe : orange, puis presque blanche.
// chaud(t) → 0 (froide) … 1 (brûlante). o : anim, show, layer, into
function molAir(x, y, r, o = {}) {
  const b = { layer: o.layer, into: o.into, jmp: 0 },
    chaud = o.chaud || (() => 0),
    niveau = (t) => {
      const c = chaud(t);
      return c < 0.3 ? 0 : c < 0.7 ? 1 : 2;
    };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    [AIRC, CHAUD, "#fff3b0"].forEach((c, k) =>
      P({
        ...b,
        pts: oval(x, y, r, r, 14),
        smooth: true,
        fill: c,
        stock: "sugar",
        lift: 3,
        show: (t) => niveau(t) === k,
        over: (w, h) =>
          `<circle cx="${w / 2 - r * 0.3}" cy="${h / 2 - r * 0.1}" r="${r * 0.18}" fill="#fff"/><circle cx="${w / 2 + r * 0.3}" cy="${h / 2 - r * 0.1}" r="${r * 0.18}" fill="#fff"/><circle cx="${w / 2 - r * 0.26}" cy="${h / 2 - r * 0.08}" r="${r * 0.09}" fill="${INK}"/><circle cx="${w / 2 + r * 0.34}" cy="${h / 2 - r * 0.08}" r="${r * 0.09}" fill="${INK}"/>` +
          (k
            ? `<ellipse cx="${w / 2}" cy="${h / 2 + r * 0.36}" rx="${r * 0.14}" ry="${r * 0.17}" fill="#7a1f2a"/>`
            : `<path d="M${w / 2 - r * 0.2} ${h / 2 + r * 0.3}q${r * 0.2} ${r * 0.16} ${r * 0.4} 0" stroke="${INK}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`),
      }),
    );
  });
}
// un avion de ligne vu de profil, tourné vers la droite ; (x, y) = son milieu, s = échelle. o : anim, show, layer, feux (vrai : feux qui clignotent)
function avion(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // l'aile du fond, la dérive
    P({
      ...b,
      pts: [q(10, -6), q(-30, -60), q(4, -60), q(60, -6)],
      fill: "#b9c2dc",
      stock: "sugar",
      lift: 2,
    });
    P({
      ...b,
      pts: [q(-150, -12), q(-190, -76), q(-150, -76), q(-104, -12)],
      fill: ROUGE,
      stock: "sugar",
      lift: 3,
    });
    // le fuselage, le nez, les hublots
    P({
      ...b,
      pts: [q(-160, -22), q(110, -24), q(160, -8), q(172, 6), q(150, 22), q(-120, 24), q(-168, 0)],
      smooth: true,
      fill: "#eef1fa",
      stock: "sugar",
      lift: 5,
      over: (w, h) =>
        Array.from(
          { length: 8 },
          (_, k) =>
            `<rect x="${f1(w * (0.2 + k * 0.075))}" y="${h * 0.34}" width="${9 * s}" height="${11 * s}" rx="${3 * s}" fill="#5a78b8"/>`,
        ).join("") +
        `<path d="M${w * 0.86} ${h * 0.3}q${w * 0.07} ${h * 0.04} ${w * 0.09} ${h * 0.2}h${-w * 0.1}Z" fill="#5a78b8"/>`,
    });
    // l'aile de devant, le réacteur
    P({
      ...b,
      pts: [q(-10, 6), q(-84, 76), q(-40, 76), q(56, 6)],
      fill: "#cfd6ea",
      stock: "sugar",
      lift: 6,
    });
    P({
      ...b,
      pts: rrect(x - 24 * s, y + 30 * s, 56 * s, 26 * s, 12 * s, 3),
      fill: "#8a94b0",
      stock: "sugar",
      lift: 7,
    });
    if (o.feux)
      lueur(...q(-170, -70), 44 * s, 44 * s, "#ff6a5a", {
        ...b,
        a: 0.95,
        flow: true,
        anim: (t) => ({ s: Math.sin(t * 8) > 0 ? 1 : 0.2 }),
      });
  });
}
// des traits de vitesse : n bandes fines qui filent vers la gauche à v px/s dans la zone (x0, y0, x1, y1). o : layer, fill, show, len
function traitsVitesse(x0, y0, x1, y1, n, v, o = {}) {
  const W = x1 - x0;
  for (let k = 0; k < n; k++) {
    const y = y0 + (y1 - y0) * rnd(k * 7 + 3),
      len = (o.len ?? 260) * (0.4 + rnd(k * 3)),
      vk = v * (0.6 + 0.8 * rnd(k * 5 + 1)),
      ph = W * rnd(k * 11 + 2);
    P({
      layer: o.layer,
      pts: [
        [x0, y],
        [x0 + len, y - 3],
        [x0 + len, y + 3],
      ],
      fill: o.fill || (k % 3 ? "#fff6c8" : "#bfd6ff"),
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.35 + 0.45 * rnd(k),
      flow: true,
      show: o.show,
      anim: (t) => ({ x: W - ((((t * vk + ph) % (W + len)) + (W + len)) % (W + len)) }),
    });
  }
}
// un croissant de lune : le disque (cx, cy, r) moins un disque décalé de (dx, dy), de rayon r2
function lunePts(cx, cy, r, dx, dy, r2) {
  const out = [],
    inn = [],
    N = 72;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU,
      x = cx + r * Math.cos(a),
      y = cy + r * Math.sin(a);
    if (Math.hypot(x - cx - dx, y - cy - dy) > r2) out.push([a, x, y]);
  }
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU,
      x = cx + dx + r2 * Math.cos(a),
      y = cy + dy + r2 * Math.sin(a);
    if (Math.hypot(x - cx, y - cy) < r) inn.push([a, x, y]);
  }
  // l'arc extérieur, dans l'ordre, en partant de la fin du trou
  const cut = out.findIndex((p, i) => i > 0 && p[0] - out[i - 1][0] > (TAU / N) * 1.5),
    arc = cut > 0 ? [...out.slice(cut), ...out.slice(0, cut)] : out,
    cutI = inn.findIndex((p, i) => i > 0 && p[0] - inn[i - 1][0] > (TAU / N) * 1.5),
    arcI = cutI > 0 ? [...inn.slice(cutI), ...inn.slice(0, cutI)] : inn;
  return [...arc.map((p) => [p[1], p[2]]), ...arcI.reverse().map((p) => [p[1], p[2]])];
}
// le Soleil : un disque jaune, deux couronnes de flammes qui tournent, un grand visage tranquille. o : layer, anim, show, yeux (faux : sans visage)
function soleil(x, y, r, o = {}) {
  const k0 = r / 400,
    b = { layer: o.layer, jmp: 0, res: o.res ?? 1 };
  return group(
    {
      pivot: [x, y],
      flow: true,
      show: o.show,
      anim: o.anim || ((t) => ({ s: 1 + 0.015 * Math.sin(t * 2.4) })),
    },
    () => {
      lueur(x, y, r * 2.4, r * 2.4, "#ffb84a", { layer: o.layer, a: 0.8 });
      for (const [k, c, r1, n] of [
        [0, "#ff8a1f", r * 1.28, 16],
        [1, "#ffb02e", r * 1.14, 14],
      ])
        P({
          ...b,
          pts: starPts(x, y, r1, r * 0.94, n, k),
          smooth: true,
          fill: c,
          stock: "sugar",
          lift: 3,
          pivot: [x, y],
          flow: true,
          anim: (t) => ({ r: (k ? -1 : 1) * t * 9, s: 1 + 0.03 * Math.sin(t * 5 + k * 2) }),
        });
      P({
        ...b,
        pts: oval(x, y, r, r, 40),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        extra: (w, h) =>
          Array.from(
            { length: 12 },
            (_, k) =>
              `<ellipse cx="${f1(w * (0.15 + 0.7 * rnd(k * 3)))}" cy="${f1(h * (0.15 + 0.7 * rnd(k * 5 + 1)))}" rx="${f1((30 + 50 * rnd(k)) * k0)}" ry="${f1((16 + 20 * rnd(k + 2)) * k0)}" fill="#ffb02e" opacity=".5"/>`,
          ).join(""),
        over:
          o.yeux === false
            ? undefined
            : (w, h) =>
                `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="${26 * k0}" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="${26 * k0}" fill="${INK}"/><circle cx="${w * 0.37}" cy="${h * 0.41}" r="${8 * k0}" fill="#fff"/><circle cx="${w * 0.65}" cy="${h * 0.41}" r="${8 * k0}" fill="#fff"/><path d="M${w * 0.38} ${h * 0.6}q${w * 0.12} ${h * 0.1} ${w * 0.24} 0" stroke="${INK}" stroke-width="${12 * k0}" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.24}" cy="${h * 0.54}" rx="${34 * k0}" ry="${20 * k0}" fill="#ff9a5a" opacity=".6"/><ellipse cx="${w * 0.76}" cy="${h * 0.54}" rx="${34 * k0}" ry="${20 * k0}" fill="#ff9a5a" opacity=".6"/>`,
      });
    },
  );
}
// le noyau d'une comète : une grosse boule de glace sale (blanc bleuté, des cailloux et de la poussière dedans), avec un visage.
// o : visage(t) → 0 elle dort | 1 réveillée | 2 elle a chaud, anim, show, layer, yeux (faux : sans visage), seed
function comete(x, y, r, o = {}) {
  const b = { layer: o.layer, into: o.into, jmp: 0, res: o.res };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: blob(x, y, r, r * 0.86, 13, o.seed ?? 7, 0.14),
      smooth: true,
      fill: "#dfeaf6",
      stock: "sugar",
      lift: o.lift ?? 5,
      extra: (w, h) =>
        // la saleté : des cailloux sombres, des taches de poussière
        Array.from(
          { length: 16 },
          (_, k) =>
            `<ellipse cx="${f1(w * (0.1 + 0.8 * rnd(k * 3 + 1)))}" cy="${f1(h * (0.1 + 0.8 * rnd(k * 5 + 2)))}" rx="${f1(r * (0.04 + 0.09 * rnd(k)))}" ry="${f1(r * (0.03 + 0.07 * rnd(k + 3)))}" fill="${k % 3 ? "#8a7f78" : "#5a504a"}" opacity="${k % 2 ? 0.75 : 0.5}"/>`,
        ).join("") +
        `<ellipse cx="${w * 0.32}" cy="${h * 0.24}" rx="${w * 0.2}" ry="${h * 0.09}" fill="#fff" opacity=".6"/><path d="M${w * 0.1} ${h * 0.7}q${w * 0.3} ${h * 0.2} ${w * 0.7} ${h * 0.05}" stroke="#b9cfe6" stroke-width="${r * 0.06}" fill="none" opacity=".7"/>`,
    });
    if (o.yeux === false) return;
    const FACES = [
      // elle dort
      `<path d="M${x - r * 0.42} ${y - r * 0.08}q${r * 0.13} ${r * 0.1} ${r * 0.26} 0M${x + r * 0.16} ${y - r * 0.08}q${r * 0.13} ${r * 0.1} ${r * 0.26} 0" stroke="${INK}" stroke-width="${r * 0.05}" fill="none" stroke-linecap="round"/><path d="M${x - r * 0.1} ${y + r * 0.26}h${r * 0.2}" stroke="${INK}" stroke-width="${r * 0.05}" stroke-linecap="round"/>`,
      // réveillée
      `<circle cx="${x - r * 0.28}" cy="${y - r * 0.1}" r="${r * 0.15}" fill="#fff"/><circle cx="${x + r * 0.28}" cy="${y - r * 0.1}" r="${r * 0.15}" fill="#fff"/><circle cx="${x - r * 0.24}" cy="${y - r * 0.08}" r="${r * 0.075}" fill="${INK}"/><circle cx="${x + r * 0.32}" cy="${y - r * 0.08}" r="${r * 0.075}" fill="${INK}"/><path d="M${x - r * 0.18} ${y + r * 0.24}q${r * 0.18} ${r * 0.16} ${r * 0.36} 0" stroke="${INK}" stroke-width="${r * 0.05}" fill="none" stroke-linecap="round"/>`,
      // elle a chaud
      `<circle cx="${x - r * 0.28}" cy="${y - r * 0.1}" r="${r * 0.16}" fill="#fff"/><circle cx="${x + r * 0.28}" cy="${y - r * 0.1}" r="${r * 0.16}" fill="#fff"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.1}" r="${r * 0.07}" fill="${INK}"/><circle cx="${x + r * 0.26}" cy="${y - r * 0.1}" r="${r * 0.07}" fill="${INK}"/><ellipse cx="${x}" cy="${y + r * 0.3}" rx="${r * 0.12}" ry="${r * 0.15}" fill="#7a1f2a"/>`,
    ];
    FACES.forEach((f, k) =>
      P({
        ...b,
        pts: rect(x - r * 0.8, y - r * 0.6, r * 1.6, r * 1.2),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        show: (t) => (o.visage ? o.visage(t) : 1) === k,
        free: f,
      }),
    );
  });
}
// les continents et les nuages d'une grande Terre vue de près : à mettre dans `extra` d'un grand disque bleu
const continents =
  (seed = 0) =>
  (w, h) =>
    [
      [0.3, 0.1, 0.16, 0.07, "#6fbf6a"],
      [0.52, 0.16, 0.12, 0.09, "#8cc56a"],
      [0.7, 0.24, 0.1, 0.06, "#6fbf6a"],
      [0.16, 0.3, 0.08, 0.1, "#8cc56a"],
      [0.42, 0.34, 0.14, 0.08, "#6fbf6a"],
      [0.84, 0.44, 0.08, 0.1, "#8cc56a"],
    ]
      .map(
        ([u, v, rx, ry, c], i) =>
          `<path d="${smoothD(blob(w * u, h * v, w * rx, h * ry, 12, i + 3 + seed, 0.3))}" fill="${c}"/>`,
      )
      .join("") +
    [
      [0.4, 0.05, 0.1],
      [0.62, 0.11, 0.08],
      [0.24, 0.2, 0.09],
      [0.58, 0.28, 0.1],
      [0.78, 0.34, 0.07],
    ]
      .map(
        ([u, v, rx], i) =>
          `<path d="${smoothD(blob(w * u, h * v, w * rx, h * rx * 0.3, 10, i + 11 + seed, 0.25))}" fill="#fff" opacity=".8"/>`,
      )
      .join("");
// une grande Terre vue en entier : la mer, cinq continents, des nuages, la fine couche d'air autour. o : layer, res, anim, seed
function grandeTerre(x, y, r, o = {}) {
  const b = { layer: o.layer, jmp: 0, res: o.res ?? 1 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: oval(x, y, r * 1.06, r * 1.06, 48),
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      alpha: 0.3,
    });
    P({
      ...b,
      pts: oval(x, y, r, r, 48),
      smooth: true,
      fill: "#3d8fd0",
      stock: "sugar",
      lift: 5,
      extra: (w, h) =>
        [
          [0.3, 0.3, 0.17, 0.2, "#6fbf6a"],
          [0.36, 0.68, 0.1, 0.17, "#8cc56a"],
          [0.62, 0.36, 0.2, 0.14, "#6fbf6a"],
          [0.6, 0.64, 0.09, 0.13, "#8cc56a"],
          [0.82, 0.72, 0.08, 0.06, "#6fbf6a"],
        ]
          .map(
            ([u, v, rx, ry, c], i) =>
              `<path d="${smoothD(blob(w * u, h * v, w * rx, h * ry, 12, i + 3 + (o.seed ?? 0), 0.3))}" fill="${c}"/>`,
          )
          .join("") +
        `<ellipse cx="${w / 2}" cy="${h * 0.03}" rx="${w * 0.22}" ry="${h * 0.06}" fill="#f4f6fa"/><ellipse cx="${w / 2}" cy="${h * 0.98}" rx="${w * 0.26}" ry="${h * 0.07}" fill="#f4f6fa"/>` +
        [
          [0.44, 0.2, 0.13],
          [0.2, 0.5, 0.1],
          [0.72, 0.52, 0.12],
          [0.5, 0.82, 0.14],
          [0.8, 0.26, 0.08],
        ]
          .map(
            ([u, v, rx], i) =>
              `<path d="${smoothD(blob(w * u, h * v, w * rx, h * rx * 0.32, 10, i + 11, 0.25))}" fill="#fff" opacity=".85"/>`,
          )
          .join("") +
        // l'ombre de la nuit, sur un côté
        `<path d="M${w * 0.62} 0A${w * 0.5} ${h * 0.5} 0 0 1 ${w * 0.62} ${h}A${w * 0.66} ${h * 0.5} 0 0 0 ${w * 0.62} 0Z" fill="#0d1130" opacity=".32"/>`,
    });
  });
}
