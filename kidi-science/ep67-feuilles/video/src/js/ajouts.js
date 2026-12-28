/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 67, refonte du 28/12/2026 : les décors ajoutés
// (la loupe, les jours qui raccourcissent, l'expérience du filtre à café, le sucre coincé,
//  l'été venteux, l'eau du chêne, le déménagement, le jeune chêne, le mélèze)
const cielP = (fill, x0 = -500, w = 2920) =>
  P({ pts: rect(x0, -600, w, 2300), fill, stock: "coton", lift: 0, pad: 0, jmp: 0, res: 0.5 });
// un texte dessiné sur un papier (carte, panneau)
const texte = (w, h, txt, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${txt}</text>`;
// une pastille ronde avec un signe (« ? », « ! »)
const pastilleSigne = (x, y, r, signe, o = {}) =>
  P({
    pts: oval(x, y, r, r, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) => texte(w, h, signe, r * 1.4, o.ink || INK),
  });
// contour d'une feuille de chêne (lobes arrondis), la tige en (x, y), la pointe vers le haut
function chenePts(x, y, s = 1) {
  const pts = [],
    n = 30,
    hw = (u) =>
      46 *
      s *
      Math.sin(Math.PI * Math.min(1, u * 1.04)) ** 0.8 *
      (0.7 + 0.3 * Math.cos(u * Math.PI * 9));
  for (let i = 0; i <= n; i++) pts.push([x + hw(i / n), y - (i / n) * 160 * s]);
  for (let i = n - 1; i >= 1; i--) pts.push([x - hw(i / n), y - (i / n) * 160 * s]);
  return pts;
}
// le soleil à frimousse ; (x, y) = centre, r = rayon du disque
function soleilF(x, y, r, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    group({ pivot: [x, y], anim: (t) => ({ r: t * 16 }) }, () => {
      P({
        layer: o.layer,
        pts: starPts(x, y, r * 1.65, r * 1.08, 12),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    });
    P({
      layer: o.layer,
      pts: oval(x, y, r, r, 24),
      smooth: true,
      fill: "#ffb52e",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      over: (w, h) => frimousse(w, h, r / 70),
    });
  });
}
// ===== Décor Q : la loupe sur la feuille verte =====
{
  const S = set("Q", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    Q0 = C.LOUPE1,
    Q1 = C.LOUPE2,
    tUsine = cue("b-2", "usine"),
    tVerteQ = cue("b-2", "verte"),
    tEte = cue("b-4", "l'été"),
    tVoit = cue("b-4", "voit"),
    tJamaisQ = cue("b-4", "jamais"),
    NX = 1420,
    NY = 960,
    K = 2.2,
    SH = [NX - 56 * K, NY - 118 * K], // l'épaule gauche
    PA = [SH[0] - 85 * K, SH[1] + 30 * K], // la patte, bras à 70°
    LX = PA[0] - 230,
    LY = PA[1] - 250, // le centre de la loupe
    un = (t) => t < C.CHLORO1 + 0.5;
  cielP("#cfe6f0");
  lueur(300, 200, 900, 600, "#fff0b8", { a: 0.6 });
  cloud(1500, 150, 200, { drift: 10, wrap: 2400 });
  P({
    pts: band(-500, 2420, 780, 1700, 9, 14, 120),
    fill: "#8fae5a",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // la branche et sa grande feuille verte
  P({
    pts: strip(
      [
        [-300, 20],
        [400, 110],
        [900, 150],
      ],
      70,
      30,
    ),
    smooth: true,
    fill: "#7a4f24",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  feuille(800, 500, {
    s: 4.8,
    rot: 172,
    lift: 5,
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.3) }),
  });
  souris(330, 900, { s: 1, bras: (t, d) => (d > 0 && t > tVerteQ && un(t) ? 140 : 14) });
  // le nounours tient la loupe
  const bras = (t, d) =>
    d < 0
      ? un(t)
        ? kf(t, [
            [Q0, 40],
            [Q0 + 0.5, 70],
            [tVerteQ, 70],
            [tVerteQ + 0.2, 76],
          ])
        : 70 + 8 * Math.sin((t - Q1) * 4.2) * (1 - E(t, tJamaisQ - 0.2, tJamaisQ + 0.1))
      : un(t)
        ? kf(t, [
            [tVerteQ - 0.1, 14],
            [tVerteQ + 0.15, 150],
          ])
        : kf(t, [
            [tJamaisQ - 0.1, 14],
            [tJamaisQ + 0.2, 130],
          ]);
  nounours(NX, NY, {
    s: K,
    bras,
    peur: (t) => !un(t) && t > tJamaisQ - 0.2,
    anim: (t) => ({ y: -20 * wob(t, tVerteQ, 4, 6) }),
  });
  group({ pivot: SH, flow: true, anim: (t) => ({ r: bras(t, -1) - 70 }) }, () => {
    // le manche
    P({
      pts: strip(
        [
          [PA[0] + 26, PA[1] + 30],
          [LX + 128, LY + 138],
        ],
        40,
        30,
      ),
      fill: "#a8552a",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
    // le verre : on y voit l'intérieur de la feuille, en grand
    P({
      pts: oval(LX, LY, 178, 178, 40),
      smooth: true,
      fill: "#a9dd8c",
      stock: "coton",
      lift: 0,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.16} ${h * 0.4}Q${w * 0.3} ${h * 0.14} ${w * 0.56} ${h * 0.1}" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none" opacity=".6"/>`,
    });
    // un grain jaune qui se montre… et que le vert recache aussitôt
    grain(LX + 10, LY + 22, 36, {
      fill: JAUNE,
      lift: 1,
      show: (t) => !un(t),
      anim: (t) => ({
        y: -74 * E(t, tVoit - 0.5, tVoit - 0.25) * (1 - E(t, tVoit + 0.25, tVoit + 0.45)),
      }),
    });
    [
      [-84, -40],
      [10, 30],
      [92, -30],
      [-50, 80],
      [70, 86],
      [4, -96],
    ].forEach(([dx, dy], i) =>
      grain(LX + dx, LY + dy, 40, {
        casque: "#3f7fb0",
        lift: 2,
        anim: (t) => ({
          y: -8 * Math.abs(Math.sin(t * 3 + i)) - 26 * wob(t, tVerteQ + i * 0.04, 4, 6),
          x:
            i === 1
              ? 30 * E(t, tVoit + 0.2, tVoit + 0.4) * (1 - E(t, tVoit + 0.6, tVoit + 0.8))
              : 0,
        }),
      }),
    );
    P({
      pts: anneau(LX, LY, 186, 34),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  });
  sfx(tVerteQ, "chime", 0.3);
  sfx(tVoit - 0.4, "pop", 0.26);
  pastilleSigne(NX + 250, NY - 640, 66, "?", { tin: tJamaisQ - 0.1 });
  S.cam = camKeys([
    [Q0 - 0.2, { x: 1000, y: 560, z: 1.05 }],
    [tUsine, { x: 1000, y: 556, z: 1.1 }, "lin"],
    [tVerteQ + 0.1, { x: LX + 60, y: LY + 20, z: 1.7 }, "io"],
    [C.CHLORO1 + 0.3, { x: LX, y: LY, z: 2.1 }, "in"],
    [Q1 - 0.1, { x: LX, y: LY + 10, z: 2.2 }, "hold"],
    [tVoit, { x: LX, y: LY + 10, z: 2.1 }, "lin"],
    [tJamaisQ - 0.2, { x: LX + 10, y: LY + 10, z: 2.0 }, "lin"],
    [tJamaisQ + 0.3, { x: 1120, y: 580, z: 1.2 }, "io"],
    [C.JOURS1 + 0.3, { x: 1130, y: 580, z: 1.24 }, "lin"],
  ]);
}
// ===== Décor D : en automne, les jours raccourcissent =====
{
  const S = set(
    "D",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    D0 = C.JOURS1,
    tAut = cue("c-1", "automne"),
    tJours = cue("c-1", "jours"),
    tMoins = cue("c-1", "Moins"),
    nuit = (t) => E(t, tJours - 0.1, tMoins + 0.5),
    aut = (t) => E(t, tAut - 0.1, tAut + 0.4);
  cielP("#bfe3f5");
  // la course du soleil : haute et longue en été, basse et courte en automne
  const arc = (k) => ({ cx: lerp(900, 760, k), rx: lerp(800, 560, k), ry: lerp(740, 400, k) }),
    arcD = (k) => {
      const a = arc(k);
      return `M${a.cx - a.rx} 880A${a.rx} ${a.ry} 0 0 1 ${a.cx + a.rx} 880`;
    };
  for (const k of [0, 1])
    P({
      pts: rect(60, 100, 1700, 800),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => (t >= tAut ? 1 : 0) === k,
      free: `<path d="${arcD(k)}" stroke="#fff" stroke-width="12" stroke-dasharray="4 34" stroke-linecap="round" fill="none"/>`,
    });
  soleilF(0, 0, 80, {
    anim: (t) => {
      const a = arc(aut(t)),
        u = lerp(0.14, 0.9, lin(t, D0 - 0.2, C.FANE1 + 0.5));
      return { x: a.cx - a.rx * Math.cos(Math.PI * u), y: 880 - a.ry * Math.sin(Math.PI * u) };
    },
  });
  // la nuit qui gagne : un grand papier bleu nuit qui glisse depuis la droite
  group({ flow: true, anim: (t) => ({ x: lerp(900, 240, nuit(t)) }) }, () => {
    P({
      pts: rect(900, -600, 2400, 1700, 3, 8),
      fill: "#2c3a66",
      stock: "coton",
      lift: 3,
      jmp: 0,
      res: 0.5,
      extra: (w, h) =>
        Array.from(
          { length: 26 },
          (_, i) =>
            `<circle cx="${f1(rnd(i * 3 + 1) * 900 + 40)}" cy="${f1(380 + rnd(i * 7 + 2) * 800)}" r="${4 + (i % 3) * 2}" fill="#fff6d0"/>`,
        ).join(""),
    });
    P({
      pts: oval(1160, 200, 80, 80, 22),
      smooth: true,
      fill: "#fff6d0",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w, h) => `<circle cx="${w * 0.72}" cy="${h * 0.36}" r="${w * 0.42}" fill="#2c3a66"/>`,
    });
  });
  // la colline, la maison, l'arbre
  P({
    pts: band(-500, 2420, 760, 1700, 5, 40, 220),
    fill: "#8fbf5e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-500, 2420, 760, 1700, 5, 40, 220),
    fill: "#c9b46a",
    stock: "roche",
    lift: 0,
    jmp: 0,
    res: 0.6,
    flow: true,
    show: (t) => t > tAut - 0.1,
    anim: (t) => ({ a: aut(t) }),
  });
  maison(1300, 860, { s: 0.9 });
  P({ pts: rect(520, 560, 60, 300), fill: "#7a4f24", stock: "kraft", lift: 4, jmp: 0 });
  [
    [-120, -40, 150],
    [0, -170, 170],
    [130, -50, 150],
  ].forEach(([dx, dy, r], i) => {
    for (const k of [0, 1])
      P({
        pts: blob(550 + dx, 560 + dy, r, r * 0.86, 13, i * 3, 0.14),
        smooth: true,
        fill: k ? AUTOMNE[i] : VERT,
        stock: "coton",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [550, 860],
        show: (t) => (t >= tAut + i * 0.1 ? 1 : 0) === k,
        anim: (t) => ({
          r: 1.5 * Math.sin(t * 1.4 + i),
          s: 1 + 0.12 * wob(t, tAut + i * 0.1, 4, 6),
        }),
      });
  });
  sfx(tAut, "pop", 0.26);
  // le calendrier, fixe à l'écran
  for (const [k, mois, coul] of [
    [0, "JUILLET", "#e4572e"],
    [1, "OCTOBRE", "#c9762c"],
  ])
    P({
      layer: "hud",
      pts: rect(80, 60, 330, 250, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      rot: -4,
      flow: true,
      pivot: [245, 60],
      show: (t) => (t >= tAut - 0.15 ? 1 : 0) === k,
      anim: (t) => ({ r: k ? 14 * wob(t, tAut - 0.15, 4, 6) : 0 }),
      over: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="70" fill="${coul}"/><circle cx="${w * 0.25}" cy="35" r="12" fill="#fbf8f0"/><circle cx="${w * 0.75}" cy="35" r="12" fill="#fbf8f0"/>${texte(w, h, mois, 56, INK, 40)}`,
    });
  sfx(tAut - 0.15, "whoosh", 0.2);
  // la barre « jour / nuit », fixe à l'écran
  const hudOn = { layer: "hud", tin: D0 + 0.5, from: [0, 160, 0], snd: false, jmp: 0 };
  P({ ...hudOn, pts: rrect(560, 930, 800, 80, 30, 4), fill: "#2c3a66", stock: "sugar", lift: 7 });
  P({
    ...hudOn,
    pts: rrect(560, 930, 800, 80, 30, 4),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 1,
    pivot: [560, 970],
    flow: true,
    anim: (t) => ({ sx: 0.66 - 0.3 * nuit(t) }),
  });
  for (const [x, txt] of [
    [450, "JOUR"],
    [1470, "NUIT"],
  ])
    P({
      ...hudOn,
      pts: rect(x - 90, 940, 180, 60, 3, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      over: (w, h) => texte(w, h, txt, 42),
    });
  sfx(tJours, "tic", 0.26);
  S.cam = camKeys([
    [D0 - 0.1, { x: 900, y: 520, z: 1.16 }],
    [tAut, { x: 920, y: 524, z: 1.08 }, "lin"],
    [tJours + 0.3, { x: 1000, y: 530, z: 1.0 }, "io"],
    [C.FANE1 + 0.3, { x: 1010, y: 526, z: 1.04 }, "lin"],
  ]);
}
// ===== Décor X : la cuisine, l'expérience du filtre à café =====
{
  const S = set(
    "X",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    X0 = C.EXPE1,
    tMal = cue("x-1", "mal"),
    X2 = cue("x-2", "Alors") - 0.25,
    tEcrase = cue("x-2", "Écrase"),
    tFeuille = cue("x-2", "feuille"),
    tVerre = cue("x-2", "verre"),
    tAlcool = cue("x-2", "d'alcool"),
    tPharma = cue("x-2", "pharmacie"),
    tAdulte = cue("x-2", "adulte"),
    X3 = cue("x-3", "Et"),
    tTrempe = cue("x-4", "Trempe"),
    tFiltre = cue("x-4", "filtre"),
    tGrimpe = cue("x-4", "grimpe"),
    tEmporte = cue("x-4", "emporte"),
    tHeure = cue("x-4", "heure"),
    X5 = cue("x-5", "Une") - 0.2,
    tVerte5 = cue("x-5", "verte"),
    tJaune5 = cue("x-5", "jaune"),
    tElle = cue("x-5", "Elle"),
    TY = 820, // le dessus de la table
    GX = 820, // le verre
    NX = 1430,
    tVerse = tAlcool + 0.25; // l'alcool coule
  // le mur, une étagère, un torchon
  P({
    pts: rect(-500, -600, 2920, 1500),
    fill: "#f6e3c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".12"/>`,
  });
  lueur(400, 200, 900, 600, "#fff6d8", { a: 0.6 });
  P({ pts: rect(60, 250, 520, 30, 2, 2), fill: "#b0763a", stock: "kraft", lift: 4, jmp: 0 });
  [
    [130, "#e4572e", 120],
    [260, "#3a9d6e", 160],
    [400, "#5a6ab0", 110],
  ].forEach(([x, c, h], i) =>
    P({
      pts: rrect(x, 250 - h, 90, h, 16, 3),
      fill: c,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w) => `<rect x="0" y="0" width="${w}" height="22" fill="#fbf8f0" opacity=".8"/>`,
    }),
  );
  // le nounours, derrière la table
  nounours(NX, 950, {
    s: 2.1,
    bras: (t, d) =>
      t < X2
        ? 30
        : t < X5
          ? d > 0
            ? kf(t, [
                [X3 - 0.1, 14],
                [X3 + 0.15, 130],
                [tTrempe, 130],
                [tTrempe + 0.3, 14],
              ])
            : 14
          : kf(t, [
              [tJaune5 - 0.1, 30],
              [tJaune5 + 0.15, 150],
            ]),
    peur: (t) => t > tVerte5 - 0.2,
    anim: (t) => ({
      r: 3 * Math.sin(t * 9) * E(t, tMal - 0.2, tMal) * (1 - E(t, X2 - 0.3, X2)),
      y: -24 * wob(t, tJaune5, 4, 6) - 18 * wob(t, tElle, 4, 6),
    }),
  });
  pastilleSigne(NX + 250, 330, 70, "?", { tin: tMal - 0.1, tout: X2 + 0.2 });
  // la table
  P({
    pts: rect(-500, TY, 2920, 900),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 5,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w) => `<rect x="0" y="0" width="${w}" height="26" fill="#e3ad6c"/>`,
  });
  souris(1130, TY + 6, {
    s: 1,
    bras: (t, d) => (d < 0 && t > tJaune5 ? 140 : d > 0 && t > tFiltre && t < tGrimpe ? 120 : 14),
    peur: (t) => t > tVerte5,
    anim: (t) => ({
      y:
        -12 *
        Math.abs(Math.sin(t * 4)) *
        E(t, tTrempe, tTrempe + 0.3) *
        (1 - E(t, tHeure, tHeure + 0.3)),
    }),
  });
  // ----- le verre -----
  P({
    pts: [
      [GX - 150, 430],
      [GX + 150, 430],
      [GX + 136, TY],
      [GX - 136, TY],
    ],
    fill: "#eaf6fb",
    alpha: 0.6,
    stock: "none",
    lift: 0,
    jmp: 0,
    tin: X2 + 0.2,
    from: [0, -500, 0],
    snd: "tic",
  });
  // la feuille bien verte : elle tombe dans le verre, la cuillère l'écrase
  const ecr = (t) => E(t, tFeuille, tVerre + 0.2);
  feuille(GX - 10, 690, {
    s: 1.5,
    rot: 24,
    lift: 2,
    pivot: [GX, TY - 6],
    show: (t) => t > tEcrase - 0.5,
    anim: (t) => ({
      y: -700 * (1 - E(t, tEcrase - 0.5, tEcrase)) ** 2,
      sy: 1 - 0.7 * ecr(t),
      sx: 1 + 0.5 * ecr(t),
      r: -24 * ecr(t),
    }),
  });
  group(
    {
      pivot: [GX + 30, 640],
      flow: true,
      show: (t) => t > tEcrase + 0.1 && t < tAlcool - 0.1,
      anim: (t) => ({
        y:
          -600 * (1 - E(t, tEcrase + 0.1, tEcrase + 0.4)) +
          120 * ecr(t) -
          70 * Math.abs(Math.sin((t - tFeuille) * 8)) * E(t, tFeuille, tFeuille + 0.2) -
          700 * E(t, tAlcool - 0.5, tAlcool - 0.1),
        r: 8 + 3 * Math.sin(t * 16),
      }),
    },
    () => {
      P({
        pts: rrect(GX + 18, 200, 24, 400, 10, 3),
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(GX + 30, 630, 46, 60, 16),
        smooth: true,
        fill: "#dfe2e8",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    },
  );
  for (let k = 0; k < 4; k++) sfx(tFeuille + 0.15 + k * 0.39, "tic", 0.2);
  // l'alcool : il devient vert en prenant les couleurs de la feuille
  P({
    pts: rect(GX - 138, 690, 276, 130),
    fill: "#7dbb55",
    alpha: 0.92,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [GX, TY],
    flow: true,
    show: (t) => t > tVerse,
    anim: (t) => ({ sy: E(t, tVerse, tVerse + 1.2) }),
  });
  // la bande de filtre à café, pendue à un crayon
  P({
    pts: rect(GX - 34, 440, 68, 350, 2, 2),
    fill: "#fbf8f0",
    stock: "coton",
    lift: 2,
    jmp: 0,
    tin: tFiltre - 0.5,
    from: [0, -460, 0],
    snd: "tic",
    pivot: [GX, 440],
    anim: (t) => ({ r: 5 * wob(t, tFiltre - 0.2, 3, 3) }),
  });
  // le papier mouillé : l'alcool grimpe
  const monte = (t) =>
    0.2 * E(t, tFiltre - 0.1, tGrimpe - 0.2) + 0.8 * E(t, tGrimpe - 0.2, tHeure + 1.5);
  P({
    pts: rect(GX - 34, 440, 68, 350),
    fill: "#9fc7dd",
    alpha: 0.4,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [GX, 790],
    flow: true,
    show: (t) => t > tFiltre - 0.1,
    anim: (t) => ({ sy: lerp(0.2, 0.94, monte(t)) }),
  });
  // les couleurs : le jaune était caché derrière le vert ; il grimpe plus haut
  const sep = (t) => E(t, tEmporte - 0.3, tHeure + 1.7);
  for (const [fill, yFin] of [
    [JAUNE, 486],
    [VERT, 590],
  ])
    P({
      pts: rrect(GX - 34, 0, 68, 46, 12, 3),
      fill,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tGrimpe - 0.2,
      anim: (t) => ({ y: lerp(700, yFin, sep(t)), a: E(t, tGrimpe - 0.2, tGrimpe + 0.3) }),
    });
  // le devant du verre : le liquide par-dessus la bande, le contour, le crayon
  P({
    pts: rect(GX - 138, 690, 276, 130),
    fill: "#7dbb55",
    alpha: 0.5,
    stock: "none",
    lift: 0,
    jmp: 0,
    show: (t) => t > tFiltre - 0.2,
  });
  P({
    pts: rect(GX - 170, 410, 340, 430),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    tin: X2 + 0.2,
    from: [0, -500, 0],
    snd: false,
    free: `<path d="M${GX - 150} 430L${GX - 136} ${TY}H${GX + 136}L${GX + 150} 430" stroke="#8fbcd0" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${GX - 112} 470L${GX - 104} 760" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>`,
  });
  P({
    pts: rrect(GX - 220, 416, 440, 28, 10, 3),
    fill: "#f2c230",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    tin: tFiltre - 0.5,
    from: [0, -460, 0],
    snd: false,
    extra: (w, h) =>
      `<rect x="${w - 50}" y="0" width="50" height="${h}" fill="#f0a8c0"/><path d="M0 0L-30 ${h / 2}L0 ${h}Z" fill="#e8cf9a"/>`,
  });
  // ----- le flacon d'alcool, tenu par une main d'adulte -----
  const BX = 560,
    verse = (t) => E(t, tAlcool - 0.15, tAlcool + 0.25) * (1 - E(t, tVerse + 1.2, tVerse + 1.6)),
    part = (t) => E(t, tAdulte + 1.0, tAdulte + 1.5);
  group(
    {
      pivot: [BX, 700],
      flow: true,
      show: (t) => t > tAlcool - 1,
      anim: (t) => ({
        x: -900 * (1 - E(t, tAlcool - 1, tAlcool - 0.5)) - 13 * verse(t) - 1100 * part(t),
        y: -354 * verse(t),
        r: 105 * verse(t),
      }),
    },
    () => {
      // la manche et la main
      P({
        pts: rect(BX - 960, 650, 900, 110, 2, 2),
        fill: "#3f6fb0",
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(BX - 72, 560, 144, 262, 26, 4),
        fill: "#8a5a2c",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({ pts: rect(BX - 30, 500, 60, 70), fill: "#8a5a2c", stock: "sugar", lift: 3, jmp: 0 });
      P({
        pts: rrect(BX - 38, 478, 76, 34, 8, 3),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rect(BX - 60, 610, 120, 130, 2, 2),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w / 2 - 12} 14h24v22h22v24h-22v22h-24v-22h-22v-24h22Z" fill="#3a9d6e"/>${texte(w, h, "ALCOOL", 22, INK, 44)}`,
      });
      P({
        pts: oval(BX - 70, 700, 62, 78, 16),
        smooth: true,
        fill: "#e8b890",
        stock: "coton",
        lift: 4,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.4} ${h * 0.3}h${w * 0.5}M${w * 0.44} ${h * 0.5}h${w * 0.5}M${w * 0.4} ${h * 0.7}h${w * 0.5}" stroke="#000" stroke-opacity=".16" stroke-width="5" stroke-linecap="round"/>`,
      });
    },
  );
  P({
    pts: rect(GX - 78, 400, 16, 300),
    fill: "#dff3fb",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tVerse && t < tVerse + 1.2,
    anim: (t) => ({ sx: 1 + 0.3 * Math.sin(t * 30) }),
  });
  sfx(tVerse, "bulles", 0.3);
  label(1130, 110, "AVEC UN ADULTE", { tin: tAdulte - 0.3, tout: X3 + 0.2 });
  // ----- une heure plus tard : l'horloge, fixe à l'écran -----
  const hOn = {
    layer: "hud",
    tin: tHeure - 0.3,
    tout: tVerte5 - 0.3,
    from: [200, -100, 20],
    jmp: 0,
  };
  P({
    ...hOn,
    pts: oval(1580, 260, 150, 150, 30),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 7,
    snd: "pop",
  });
  P({
    ...hOn,
    snd: false,
    pts: oval(1580, 260, 122, 122, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 1,
    over: (w, h) =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * TAU;
        return `<circle cx="${f1(w / 2 + Math.cos(a) * w * 0.4)}" cy="${f1(h / 2 + Math.sin(a) * h * 0.4)}" r="${i % 3 ? 5 : 9}" fill="${INK}"/>`;
      }).join(""),
  });
  P({
    ...hOn,
    snd: false,
    pts: rrect(1572, 160, 16, 108, 8, 2),
    fill: INK,
    stock: "none",
    lift: 0,
    pivot: [1580, 260],
    flow: true,
    anim: (t) => ({ r: 360 * lin(t, tHeure, tHeure + 1.7) }),
  });
  P({
    ...hOn,
    snd: false,
    pts: rrect(1573, 200, 14, 66, 7, 2),
    fill: "#e4572e",
    stock: "none",
    lift: 0,
    pivot: [1580, 260],
    rot: 60,
    flow: true,
    anim: (t) => ({ r: 30 * lin(t, tHeure, tHeure + 1.7) }),
  });
  for (let k = 0; k < 5; k++) sfx(tHeure + k * 0.34, "tic", 0.22);
  // le résultat : deux flèches
  for (const [y, tp, c] of [
    [612, tVerte5, VERT],
    [508, tJaune5, JAUNE],
  ])
    P({
      pts: arrowPts(GX + 200, y, 130, 180, 34),
      fill: c,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tp - 0.1,
      from: [120, 0, 0],
      snd: "pop",
      anim: (t) => ({ x: 10 * Math.sin(t * 6) }),
    });
  eclat(GX, 508, tJaune5, { n: 8, r: 90 });
  sfx(tJaune5, "chime", 0.34);
  S.cam = camKeys([
    [X0 - 0.2, { x: 1280, y: 560, z: 1.5 }],
    [X2 - 0.3, { x: 1270, y: 560, z: 1.56 }, "lin"],
    [X2 + 0.3, { x: 1100, y: 560, z: 1.1 }, "io"],
    [tEcrase - 0.3, { x: 1090, y: 560, z: 1.14 }, "lin"],
    [tEcrase + 0.2, { x: GX + 40, y: 580, z: 1.7 }, "io"],
    [tAlcool - 0.7, { x: GX + 50, y: 580, z: 1.76 }, "lin"],
    [tAlcool - 0.2, { x: GX - 60, y: 500, z: 1.3 }, "io"],
    [tAdulte - 0.4, { x: GX - 50, y: 500, z: 1.34 }, "lin"],
    [tAdulte + 0.1, { x: 1040, y: 540, z: 1.05 }, "io"],
    [X3 - 0.1, { x: 1050, y: 540, z: 1.08 }, "lin"],
    [X3 + 0.3, { x: 1300, y: 560, z: 1.5 }, "io"],
    [tTrempe - 0.32, { x: 1300, y: 560, z: 1.54 }, "lin"],
    [tTrempe - 0.3, { x: GX + 20, y: 600, z: 1.7 }, "hold"],
    [tGrimpe - 0.2, { x: GX + 20, y: 596, z: 1.76 }, "lin"],
    [tGrimpe + 0.3, { x: GX, y: 620, z: 2.3 }, "io"],
    [tHeure - 0.4, { x: GX, y: 610, z: 2.36 }, "lin"],
    [tHeure + 0.1, { x: 1080, y: 520, z: 1.3 }, "io"],
    [X5 - 0.12, { x: 1090, y: 520, z: 1.34 }, "lin"],
    [X5 - 0.1, { x: GX + 60, y: 570, z: 2.5 }, "hold"],
    [tElle - 0.2, { x: GX + 60, y: 550, z: 2.6 }, "lin"],
    [tElle + 0.3, { x: 1140, y: 570, z: 1.3 }, "io"],
    [C.ROUGE1 + 0.3, { x: 1150, y: 570, z: 1.34 }, "lin"],
  ]);
}
// ===== Décor K : la feuille rouge, le sucre coincé, la crème solaire =====
{
  const S = set("K", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    K0 = C.SUCRE1,
    tSucreK = cue("r-2", "sucre"),
    tCoince = cue("r-2", "coincé"),
    tRougeK = cue("r-2", "rouge"),
    tProtege = cue("r-2", "protège"),
    tSoleilK = cue("r-2", "soleil"),
    tCreme = cue("r-2", "crème"),
    CX = 1000,
    CY = 520,
    rougit = (t) => E(t, tCoince + 0.3, tRougeK);
  cielP("#d6ebf2");
  lueur(300, 160, 900, 600, "#fff0b8", { a: 0.6 });
  // la tige et sa barrière fermée
  P({
    pts: strip(
      [
        [CX, CY + 330],
        [CX + 10, CY + 700],
        [CX - 20, CY + 1100],
      ],
      70,
      90,
    ),
    smooth: true,
    fill: "#7a4f24",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  for (const k of [0, 1])
    P({
      pts: erablePts(CX, CY, 4.4),
      fill: k ? ROUGE : ORANGE,
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [CX, CY + 400],
      show: (t) => !k || t > tCoince + 0.3,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.3), a: k ? rougit(t) : 1 }),
      extra: (w, h) =>
        `<path d="M${w / 2} ${h}V${h * 0.1}M${w / 2} ${h * 0.6}L${w * 0.14} ${h * 0.3}M${w / 2} ${h * 0.6}L${w * 0.86} ${h * 0.3}" stroke="#000" stroke-opacity=".14" stroke-width="12" fill="none"/>`,
    });
  P({
    pts: rect(CX - 130, CY + 330, 260, 60, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tSucreK - 0.2,
    from: [-300, 0, -20],
    snd: "tic",
    anim: (t) => ({ r: 3 * wob(t, tCoince, 5, 8) }),
    extra: (w, h) =>
      [0, 1, 2, 3]
        .map((i) => `<rect x="${i * 70 + 10}" y="0" width="36" height="${h}" fill="#d9342b"/>`)
        .join(""),
  });
  // les morceaux de sucre : ils veulent descendre, la tige est fermée ; ils deviennent rouges
  const CUBES = [
    [-250, -40],
    [-130, -210],
    [120, -220],
    [250, -50],
    [0, -300],
  ];
  CUBES.forEach(([dx, dy], i) => {
    const t0 = tSucreK - 0.1 + i * 0.07,
      tr = tCoince + 0.35 + i * 0.12, // il devient rouge
      va = (t) => E(t, t0 + 0.2, tCoince - 0.1) * (1 - E(t, tr, tr + 0.7)),
      pos = (t) => ({
        x: lerp(CX + dx, CX - 80 + i * 40, va(t)),
        y: lerp(CY + dy, CY + 250 - (i % 2) * 50, va(t)) - 26 * wob(t, tCoince + i * 0.05, 5, 8),
      });
    P({
      pts: rrect(-40, -40, 80, 80, 14, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < tr,
      anim: (t) => ({ ...pos(t), s: E(t, t0, t0 + 0.15), r: 8 * Math.sin(t * 5 + i) }),
      over: (w, h) => frimousse(w, h, 1.2, { bouche: "o" }),
    });
    grain(0, 0, 44, {
      fill: "#e0452e",
      show: (t) => t >= tr,
      anim: (t) => ({ ...pos(t), s: 1 + 0.3 * wob(t, tr, 5, 7), r: 5 * Math.sin(t * 3 + i) }),
    });
    sfx(tr, "pop", 0.24);
  });
  sfx(tCoince, "boing", 0.3);
  // le visage de la feuille, puis ses lunettes de soleil
  P({
    pts: rect(CX - 150, CY - 60, 300, 220),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    show: (t) => t > tRougeK - 0.2,
    over: (w, h) => frimousse(w, h, 3),
  });
  P({
    pts: rect(CX - 170, CY - 30, 340, 110),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    tin: tCreme - 0.1,
    from: [0, -200, 0],
    snd: "pop",
    free: `<rect x="${CX - 150}" y="${CY - 10}" width="130" height="80" rx="30" fill="${INK}"/><rect x="${CX + 20}" y="${CY - 10}" width="130" height="80" rx="30" fill="${INK}"/><path d="M${CX - 20} ${CY + 14}h40" stroke="${INK}" stroke-width="12"/><path d="M${CX - 130} ${CY + 10}l40 0M${CX + 40} ${CY + 10}l40 0" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`,
  });
  // le soleil et ses rayons, qui s'arrêtent sur la feuille
  soleilF(250, 130, 110, {
    show: (t) => t > tProtege - 0.6,
    anim: (t) => ({
      x: -500 * (1 - E(t, tProtege - 0.6, tProtege - 0.1)),
      y: -300 * (1 - E(t, tProtege - 0.6, tProtege - 0.1)),
    }),
  });
  for (let i = 0; i < 4; i++) {
    const a = 16 + i * 13,
      ca = Math.cos((a * Math.PI) / 180),
      sa = Math.sin((a * Math.PI) / 180);
    P({
      pts: arrowPts(250 + ca * 190, 130 + sa * 190, 230, a, 30),
      fill: "#ffe27a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tSoleilK - 0.3,
      anim: (t) => {
        const u = modulo((t - tSoleilK) * 1.3 + i * 0.27, 1);
        return { x: ca * 150 * u, y: sa * 150 * u, a: Math.sin(Math.PI * u) };
      },
    });
  }
  sfx(tSoleilK - 0.3, "chime", 0.24);
  // le tube de crème solaire
  group(
    {
      pivot: [1620, 800],
      flow: true,
      show: (t) => t > tCreme - 0.3,
      anim: (t) => ({
        y: 500 * (1 - E(t, tCreme - 0.3, tCreme)),
        r: -14 + 6 * wob(t, tCreme, 4, 6),
      }),
    },
    () => {
      P({
        pts: rrect(1560, 560, 120, 50, 10, 3),
        fill: "#3f7fb0",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [1530, 610],
          [1710, 610],
          [1690, 960],
          [1550, 960],
        ],
        fill: "#ffb52e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h * 0.3}" r="42" fill="#fff6d0"/><g>${texte(w, h, "CRÈME", 34, "#fff", 30)}${texte(w, h, "SOLAIRE", 34, "#fff", 72)}</g>`,
      });
    },
  );
  S.cam = camKeys([
    [K0 - 0.1, { x: CX, y: CY + 60, z: 1.35 }],
    [tCoince - 0.2, { x: CX, y: CY + 150, z: 1.6 }, "io"],
    [tCoince + 0.4, { x: CX, y: CY + 150, z: 1.66 }, "lin"],
    [tRougeK, { x: CX - 20, y: CY + 40, z: 1.1 }, "io"],
    [tProtege - 0.2, { x: CX - 30, y: CY + 30, z: 1.14 }, "lin"],
    [tSoleilK - 0.2, { x: CX - 160, y: CY - 20, z: 1.05 }, "io"],
    [tCreme - 0.3, { x: CX - 150, y: CY - 20, z: 1.08 }, "lin"],
    [tCreme + 0.2, { x: CX + 160, y: CY + 60, z: 1.3 }, "io"],
    [C.TOMBE1 + 0.3, { x: CX + 170, y: CY + 60, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor V : en été, le vent souffle aussi =====
{
  const S = set("V", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    V0 = C.ETE1,
    tVentV = cue("v-3", "vent"),
    tTiennent = cue("v-3", "tiennent"),
    tSouci = cue("v-3", "souci"),
    tEauV = cue("v-3", "l'eau"),
    AX = 760,
    GY = 900,
    souffle = (t) => 0.5 + 0.5 * E(t, tVentV - 0.3, tVentV + 0.2);
  cielP("#8fd0f2");
  soleilF(1640, 170, 100);
  lueur(1640, 170, 800, 560, "#fff6c0", { a: 0.6 });
  cloud(200, 140, 220, { drift: 160, wrap: 2600 });
  cloud(1100, 250, 170, { drift: 210, wrap: 2600 });
  P({
    pts: band(-500, 2420, GY - 160, GY + 20, 5, 60, 220),
    fill: "#a9d46a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-500, 2420, GY - 20, GY + 700, 9, 14, 120),
    fill: "#7fbf4e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // l'arbre d'été, tout vert, plié par le vent
  group(
    {
      pivot: [AX, GY],
      flow: true,
      anim: (t) => ({ r: (5 + 2.5 * Math.sin(t * 5)) * souffle(t) }),
    },
    () => {
      P({
        pts: [
          [AX - 70, GY + 10],
          [AX - 44, GY - 420],
          [AX + 44, GY - 420],
          [AX + 80, GY + 10],
        ],
        fill: "#7a4f24",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      [
        [-220, -520, 190],
        [0, -700, 210],
        [220, -560, 200],
        [-110, -400, 150],
        [120, -390, 150],
      ].forEach(([dx, dy, r], i) =>
        P({
          pts: blob(AX + dx, GY + dy, r, r * 0.86, 13, i * 3, 0.14),
          smooth: true,
          fill: i % 2 ? "#4f9a44" : VERT,
          stock: "coton",
          lift: 6,
          jmp: 0,
          flow: true,
          pivot: [AX, GY - 400],
          anim: (t) => ({
            x: 14 * Math.sin(t * 7 + i * 2) * souffle(t),
            r: 2 * Math.sin(t * 6 + i),
          }),
        }),
      );
      // les feuilles du bord : elles claquent au vent, mais elles tiennent
      [
        [300, -470, 0.9],
        [360, -560, 1.0],
        [390, -430, 0.9],
        [330, -640, 0.8],
        [420, -520, 1.1],
      ].forEach(([dx, dy, s], i) =>
        P({
          pts: feuillePts(AX + dx, GY + dy - 70 * s, s),
          smooth: true,
          fill: i % 2 ? VERT : "#6fbb58",
          stock: "coton",
          lift: 4,
          jmp: 0,
          flow: true,
          rot: 80,
          pivot: [AX + dx, GY + dy],
          anim: (t) => ({ r: (14 + 22 * Math.sin(t * 15 + i * 1.7)) * souffle(t) }),
          extra: (w, h) =>
            `<path d="M${w / 2} ${h}V${h * 0.06}" stroke="#000" stroke-opacity=".18" stroke-width="4"/>`,
          over: i === 4 ? (w, h) => frimousse(w, h, 1) : undefined,
        }),
      );
    },
  );
  coupDeVent(V0 - 0.3, C.EAU1 + 0.5, { y0: 140, dy: 105, v: 1.5 });
  sfx(V0 - 0.1, "vent", 0.4);
  // un chapeau de paille s'envole
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tVentV - 0.2 && t < tVentV + 2.6,
      anim: (t) => {
        const u = lin(t, tVentV - 0.2, tVentV + 2.6);
        return { x: -300 + 2700 * u, y: 760 - 420 * Math.sin(Math.PI * u), r: 700 * u };
      },
    },
    () => {
      P({
        pts: oval(0, 0, 110, 28, 18),
        smooth: true,
        fill: "#e8cf7a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(0, -30, 60, 44, 16),
        smooth: true,
        fill: "#f0dc92",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        extra: (w, h) => `<rect x="0" y="${h * 0.6}" width="${w}" height="14" fill="#e4572e"/>`,
      });
    },
  );
  label(110, 90, "EN ÉTÉ", { tin: V0 + 0.3, tout: tSouci - 0.3 });
  // le vrai souci : l'eau
  goutteP(1520, 700, 110, {
    lift: 6,
    bouche: "o",
    tin: tSouci + 0.1,
    from: [0, 500, 0],
    snd: "goutte",
    anim: (t) => ({ y: -40 * wob(t, tEauV, 4, 6), r: 5 * Math.sin(t * 3) }),
  });
  S.cam = camKeys([
    [V0 - 0.2, { x: 920, y: 500, z: 1.05 }],
    [tTiennent - 0.3, { x: 940, y: 490, z: 1.12 }, "lin"],
    [tTiennent + 0.15, { x: 1130, y: 400, z: 1.9 }, "io"],
    [tSouci - 0.3, { x: 1140, y: 400, z: 1.96 }, "lin"],
    [tSouci + 0.3, { x: 1320, y: 580, z: 1.3 }, "io"],
    [C.EAU1 + 0.3, { x: 1340, y: 590, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor W : l'eau qui s'échappe (zone 1 : la feuille ; zone 2 : le grand chêne et la piscine) =====
{
  const S = set(
    "W",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    W0 = C.EAU1,
    tLaissent = cue("w-2", "laissent"),
    tEnorm = cue("w-2", "énormément"),
    tUnAn = cue("w-2", "an"),
    tChene = cue("w-2", "chêne"),
    tCent = cue("w-2", "cent"),
    tLitres = cue("w-2", "litres"),
    tPiscine = cue("w-3", "piscine"),
    ZC = tUnAn - 0.5, // on passe au chêne
    X2 = 3200,
    GY = 860;
  // ---------- zone 1 : le dessous d'une feuille, de très près ----------
  cielP("#cfe9f4", -500, 2700);
  lueur(1500, 100, 900, 600, "#fff6c0", { a: 0.6 });
  P({
    pts: tourne(feuillePts(960, 640, 9), 960, 640, 68),
    smooth: true,
    fill: "#6fbb58",
    stock: "coton",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [400, 800],
    anim: (t) => ({ r: 1.2 * Math.sin(t * 1.3) }),
    extra: (w, h) =>
      `<path d="M${w * 0.04} ${h * 0.82}L${w * 0.96} ${h * 0.2}" stroke="#000" stroke-opacity=".14" stroke-width="14" stroke-linecap="round"/>`,
  });
  // les petites bouches de la feuille (elles s'ouvrent), et l'eau qui s'en va
  const BOUCHES = [
    [560, 740],
    [800, 560],
    [960, 760],
    [1160, 470],
    [1260, 690],
    [720, 880],
    [1440, 430],
  ];
  BOUCHES.forEach(([x, y], i) => {
    P({
      pts: oval(x, y, 60, 38, 16),
      smooth: true,
      fill: "#3f8f3a",
      stock: "coton",
      lift: 2,
      jmp: 0,
      rot: -22,
      flow: true,
      pivot: [x, y],
      anim: (t) => ({ sy: 0.5 + 0.5 * Math.abs(Math.sin(t * 2.4 + i)) }),
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.3}" ry="${h * 0.24}" fill="#1f4f24"/>`,
    });
    for (let k = 0; k < 3; k++)
      goutteP(0, 0, 24, {
        nu: true,
        lift: 1,
        show: (t) =>
          t > W0 + 0.2 + (k ? tLaissent - W0 : 0) + i * 0.05 && (k < 2 || t > tEnorm - 0.3),
        anim: (t) => {
          const u = modulo(t * 0.55 + i * 0.37 + k / 3, 1);
          return {
            x: x + 40 * Math.sin(u * 6 + i) + 60 * u,
            y: y - 20 - 420 * u,
            a: Math.sin(Math.PI * u),
            s: 1 - 0.4 * u,
          };
        },
      });
  });
  sfx(tLaissent, "goutte", 0.3);
  sfx(tEnorm, "bulles", 0.3);
  pastilleSigne(1500, 250, 80, "?", { tin: W0 + 0.35, tout: tLaissent + 0.3 });
  // ---------- zone 2 : le grand chêne, le compteur, la piscine ----------
  cielP("#bfe3f5", X2 - 600, 3400);
  lueur(X2 + 300, 120, 900, 600, "#fff6c0", { a: 0.6 });
  cloud(X2 + 1300, 170, 200, { drift: 12, wrap: 2400 });
  P({
    pts: band(X2 - 600, X2 + 2800, GY - 20, GY + 800, 9, 14, 120),
    fill: "#8fbf5e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  const OX = X2 + 520;
  P({
    pts: [
      [OX - 110, GY + 10],
      [OX - 70, GY - 330],
      [OX - 220, GY - 470],
      [OX - 170, GY - 510],
      [OX - 20, GY - 400],
      [OX + 40, GY - 400],
      [OX + 200, GY - 500],
      [OX + 240, GY - 460],
      [OX + 80, GY - 320],
      [OX + 120, GY + 10],
    ],
    fill: "#6b4520",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  [
    [-300, -560, 240],
    [-40, -720, 270],
    [270, -580, 250],
    [-150, -420, 190],
    [130, -400, 190],
    [0, -520, 230],
  ].forEach(([dx, dy, r], i) =>
    P({
      pts: blob(OX + dx, GY + dy, r, r * 0.84, 15, i * 3 + 1, 0.16),
      smooth: true,
      fill: i % 2 ? "#4f9a44" : VERT,
      stock: "coton",
      lift: 6,
      jmp: 0,
      flow: true,
      pivot: [OX, GY - 400],
      anim: (t) => ({
        r: 1.2 * Math.sin(t * 1.3 + i),
        s: 1 + 0.06 * wob(t, tChene + i * 0.05, 4, 6),
      }),
    }),
  );
  // la piscine : elle se remplit au rythme du compteur
  const PX = X2 + 1250,
    PW = 660,
    plein = (t) => E(t, tUnAn + 0.2, tLitres + 0.2);
  P({
    pts: rect(PX - 30, GY - 40, PW + 60, 320, 2, 2),
    fill: "#e9f3f6",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".5"/>`,
  });
  P({
    pts: rect(PX, GY - 10, PW, 270),
    fill: "#4aa8e0",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [PX + PW / 2, GY + 260],
    flow: true,
    anim: (t) => ({ sy: 0.04 + 0.92 * plein(t) }),
  });
  // la bouée canard monte avec l'eau
  group(
    {
      pivot: [PX + 430, GY + 240],
      flow: true,
      anim: (t) => ({ y: -250 * plein(t) - 10 * Math.sin(t * 3), r: 5 * Math.sin(t * 2.2) }),
    },
    () => {
      P({
        pts: oval(PX + 430, GY + 220, 90, 44, 18),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(PX + 480, GY + 160, 44, 44, 16),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.6}" cy="${h * 0.4}" r="6" fill="${INK}"/><path d="M${w * 0.84} ${h * 0.5}l${w * 0.34} ${h * 0.1}l${-w * 0.34} ${h * 0.14}Z" fill="#e9842c"/>`,
      });
    },
  );
  // l'échelle
  P({
    pts: rect(PX + PW - 110, GY - 150, 90, 260),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    free: `<path d="M${PX + PW - 100} ${GY + 100}V${GY - 110}q0 -30 30 -30M${PX + PW - 40} ${GY + 100}V${GY - 110}q0 -30 30 -30M${PX + PW - 100} ${GY - 40}h60M${PX + PW - 100} ${GY + 30}h60" stroke="#c9ccd2" stroke-width="14" fill="none" stroke-linecap="round"/>`,
  });
  // l'eau quitte les feuilles du chêne… et tombe dans la piscine
  for (let i = 0; i < 12; i++)
    goutteP(0, 0, 20, {
      nu: true,
      lift: 2,
      show: (t) => t > ZC + 0.2 + i * 0.06,
      anim: (t) => {
        const u = modulo((t - ZC) * 0.5 + i / 12, 1),
          x0 = OX - 200 + ((i * 97) % 500),
          x1 = PX + 80 + ((i * 53) % (PW - 160));
        return {
          x: lerp(x0, x1, u),
          y: lerp(GY - 700, GY - 20, u * u) - 300 * Math.sin(Math.PI * u),
          a: E(u, 0, 0.1) * (1 - E(u, 0.9, 1)),
        };
      },
    });
  eclabousse(tPiscine, PX + 300, GY - 30, 9, { fill: "#8fd0f0", r: 16, v: 520, seed: 4 });
  sfx(tPiscine, "plouf", 0.4);
  // le compteur, fixe à l'écran
  const g = { tin: ZC + 0.15, from: [0, -200, 0] };
  compteur(700, 70, 6, (t) => Math.round(150000 * E(t, tUnAn + 0.2, tLitres - 0.1)), {
    layer: "hud",
    sep: 18,
    pad: false,
    g,
  });
  P({
    layer: "hud",
    ...g,
    snd: false,
    pts: rect(1240, 86, 260, 84, 3, 3),
    fill: "#4aa8e0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) => texte(w, h, "LITRES", 52, "#fff"),
  });
  sfx(tUnAn + 0.2, "compteur", 0.3);
  sfx(tLitres - 0.1, "chime", 0.34);
  S.cam = camKeys([
    [W0 - 0.2, { x: 1000, y: 560, z: 1.3 }],
    [tLaissent, { x: 990, y: 556, z: 1.36 }, "lin"],
    [tLaissent + 0.5, { x: 960, y: 440, z: 1.08 }, "io"],
    [ZC - 0.02, { x: 960, y: 430, z: 1.14 }, "lin"],
    [ZC, { x: X2 + 620, y: 460, z: 1.2 }, "hold"],
    [tChene + 0.3, { x: X2 + 640, y: 460, z: 1.26 }, "lin"],
    [tCent + 0.2, { x: X2 + 960, y: 520, z: 1.0 }, "io"],
    [tPiscine - 0.4, { x: X2 + 980, y: 524, z: 1.04 }, "lin"],
    [tPiscine + 0.1, { x: PX + 330, y: 700, z: 1.5 }, "io"],
    [C.HIVER1 + 0.3, { x: PX + 340, y: 700, z: 1.56 }, "lin"],
  ]);
}
// ===== Décor N : avant de les lâcher, l'arbre vide ses feuilles =====
{
  const S = set(
    "N",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    N0 = C.VIDE1,
    tVide = cue("n-1", "vide"),
    tMoitie = cue("n-1", "moitié"),
    tRepart = cue("n-1", "repartent"),
    tBranches = cue("n-1", "branches"),
    by = (x) => 700 - (x - 380) * 0.1; // le dessus de la branche
  cielP("#d9ecf2");
  lueur(1500, 160, 900, 600, "#fff0b8", { a: 0.6 });
  cloud(1100, 150, 190, { drift: 10, wrap: 2400 });
  // la branche
  P({
    pts: strip(
      [
        [300, by(300) + 50],
        [1100, by(1100) + 40],
        [2400, by(2400) + 26],
      ],
      100,
      56,
    ),
    smooth: true,
    fill: "#7a4f24",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  // trois feuilles qui pâlissent à mesure qu'elles se vident
  const vide = (t) => E(t, tVide, tBranches + 0.6);
  [
    [900, 0],
    [1300, 1],
    [1700, 2],
  ].forEach(([x, i]) => {
    for (const k of [0, 1])
      P({
        pts: feuillePts(x, by(x) + 80 + 154, 2.2),
        smooth: true,
        fill: k ? "#f1e2a2" : [VERT, "#d9c23a", ORANGE][i],
        stock: "coton",
        lift: 5,
        jmp: 0,
        flow: true,
        rot: 180 + (i - 1) * 14,
        pivot: [x, by(x) + 80],
        show: (t) => !k || t > tVide,
        anim: (t) => ({ r: 4 * Math.sin(t * 1.6 + i), a: k ? 0.8 * vide(t) : 1 }),
        extra: (w, h) =>
          `<path d="M${w / 2} ${h}V${h * 0.06}M${w / 2} ${h * 0.7}l${w * 0.28} ${-h * 0.14}M${w / 2} ${h * 0.7}l${-w * 0.28} ${-h * 0.14}" stroke="#000" stroke-opacity=".16" stroke-width="8" fill="none" stroke-linecap="round"/>`,
        over: k
          ? undefined
          : (w, h) => `<g transform="rotate(180 ${w / 2} ${h / 2})">${frimousse(w, h, 2.2)}</g>`,
      });
  });
  // les bonnes choses repartent vers le tronc, valise à la main
  for (let i = 0; i < 9; i++) {
    const src = [900, 1300, 1700][i % 3];
    grain(0, 0, 38, {
      fill: [VERT, "#fbf8f0", JAUNE][i % 3],
      lift: 3,
      show: (t) => t > tVide - 0.3 + i * 0.1,
      anim: (t) => {
        const u = modulo((t - tVide) * 0.34 + i / 9, 1),
          x = lerp(src, 330, u);
        return {
          x,
          y: by(x) - 36 - 12 * Math.abs(Math.sin(t * 9 + i)),
          a: E(u, 0, 0.08) * (1 - E(u, 0.94, 1)),
        };
      },
      more: () =>
        P({ jmp: 0, pts: rrect(22, -6, 34, 26, 5, 2), fill: "#a8552a", stock: "kraft", lift: 2 }),
    });
  }
  // le tronc, sa porte et son panneau
  P({
    pts: rect(-600, -600, 1000, 2300, 3, 6),
    fill: "#6b4520",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".25"/>`,
  });
  P({
    pts: rrect(250, by(330) - 190, 150, 200, 60, 6),
    fill: "#2e1c0c",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: rect(80, by(330) - 330, 300, 90, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -4,
    tin: tVide - 0.1,
    from: [0, -80, -10],
    snd: "pop",
    over: (w, h) => texte(w, h, "RÉSERVE", 56),
  });
  for (let k = 0; k < 4; k++) sfx(tVide + 0.4 + k * 0.5, "tic", 0.2);
  // la jauge, fixe à l'écran : plus de la moitié
  const jg = { layer: "hud", tin: tMoitie - 0.6, from: [200, 0, 0], jmp: 0 };
  P({
    ...jg,
    pts: rrect(1660, 220, 160, 660, 30, 4),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    snd: "pop",
  });
  P({
    ...jg,
    snd: false,
    pts: rrect(1688, 250, 104, 600, 20, 3),
    fill: "#3a9d6e",
    stock: "none",
    lift: 0,
    pivot: [1740, 850],
    flow: true,
    anim: (t) => ({ sy: 0.06 + 0.58 * E(t, tMoitie - 0.3, tBranches + 0.4) }),
  });
  P({
    ...jg,
    snd: false,
    pts: rect(1630, 520, 220, 60),
    fill: "none",
    stock: "none",
    lift: 0,
    free: `<path d="M1650 550H1830" stroke="${INK}" stroke-width="8" stroke-dasharray="18 14"/>`,
  });
  label(760, 90, "PLUS DE LA MOITIÉ", { tin: tMoitie - 0.1, tout: C.BOUCHON1 - 0.1 });
  sfx(tBranches + 0.4, "chime", 0.3);
  S.cam = camKeys([
    [N0 - 0.2, { x: 1340, y: 640, z: 1.4 }],
    [tVide, { x: 1330, y: 640, z: 1.46 }, "lin"],
    [tVide + 0.5, { x: 1040, y: 560, z: 1.02 }, "io"],
    [tRepart - 0.2, { x: 1030, y: 560, z: 1.06 }, "lin"],
    [tRepart + 0.3, { x: 720, y: 600, z: 1.4 }, "io"],
    [C.BOUCHON1 + 0.3, { x: 700, y: 600, z: 1.46 }, "lin"],
  ]);
}
// ===== Décor M : en hiver, le jeune chêne garde ses feuilles mortes =====
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    M0 = C.CHENE1,
    tJeune = cue("m-1", "jeune"),
    tBouchonM = cue("m-1", "bouchon"),
    tInach = cue("m-1", "inachevé"),
    tMortes = cue("m-1", "mortes"),
    tAccroch = cue("m-1", "s'accrochent"),
    tHiverM = cue("m-1", "l'hiver"),
    CX = 1040,
    GY = 900,
    fort = (t) => E(t, tAccroch - 0.3, tAccroch + 0.1);
  cielP("#dce8ef");
  P({
    pts: band(-500, 2420, GY - 300, GY + 20, 3, 70, 260),
    fill: "#eef4f8",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  // au fond : un grand arbre tout nu
  P({
    pts: rect(120, 100, 600, 800),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    free: `<path d="M420 ${GY - 80}V420M420 560l-150 -170M420 480l160 -190M270 390l-70 -110M270 390l20 -130M580 290l80 -90M580 290l-30 -130M420 420l-40 -200M420 420l70 -210" stroke="#8a7a6a" stroke-width="26" stroke-linecap="round" fill="none" opacity=".7"/>`,
  });
  P({
    pts: band(-500, 2420, GY - 60, GY + 700, 7, 16, 140),
    fill: "#ffffff",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // le bonhomme de neige (son chapeau s'envole)
  for (const [dy, r] of [
    [-70, 90],
    [-200, 64],
  ])
    P({
      pts: oval(1640, GY + dy, r, r, 20),
      smooth: true,
      fill: "#f8fbfd",
      stock: "coton",
      lift: 4,
      jmp: 0,
      over: dy < -100 ? (w, h) => frimousse(w, h, 1.4, { bouche: "o" }) : undefined,
    });
  P({
    pts: rrect(1590, GY - 330, 100, 80, 8, 3),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [1640, GY - 260],
    anim: (t) => {
      const u = E(t, tAccroch, tAccroch + 1.4);
      return { x: 900 * u, y: -500 * Math.sin(Math.PI * u * 0.7), r: 500 * u };
    },
    extra: (w, h) => `<rect x="-20" y="${h - 14}" width="${w + 40}" height="14" fill="#3a3a44"/>`,
  });
  // le jeune chêne : un tronc mince, quatre branches, douze feuilles brunes
  group(
    { pivot: [CX, GY], flow: true, anim: (t) => ({ r: 1 * Math.sin(t * 2) + 3 * fort(t) }) },
    () => {
      P({
        pts: strip(
          [
            [CX, GY + 10],
            [CX - 10, GY - 300],
            [CX + 6, GY - 620],
          ],
          56,
          22,
        ),
        smooth: true,
        fill: "#7a4f24",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      const BR = [
        [-8, -300, -250, -430],
        [-6, -380, 240, -520],
        [0, -500, -200, -640],
        [4, -560, 190, -700],
      ];
      BR.forEach(([x0, y0, x1, y1]) =>
        P({
          pts: strip(
            [
              [CX + x0, GY + y0],
              [CX + x1, GY + y1],
            ],
            24,
            10,
          ),
          fill: "#7a4f24",
          stock: "kraft",
          lift: 4,
          jmp: 0,
        }),
      );
      let n = 0;
      BR.forEach(([x0, y0, x1, y1], b) => {
        for (const u of [0.45, 0.72, 1]) {
          const ax = CX + lerp(x0, x1, u),
            ay = GY + lerp(y0, y1, u),
            i = n++;
          P({
            pts: chenePts(ax, ay, 0.95),
            smooth: true,
            fill: i % 3 ? "#a8763a" : "#b98a4a",
            stock: "kraft",
            lift: 4,
            jmp: 0,
            flow: true,
            rot: 180 + (x1 > 0 ? -1 : 1) * (10 + 20 * u),
            pivot: [ax, ay],
            anim: (t) => ({
              r: (6 + 30 * fort(t)) * Math.sin(t * (5 + 9 * fort(t)) + i * 1.3) + 26 * fort(t),
            }),
            extra: (w, h) =>
              `<path d="M${w / 2} ${h}V${h * 0.08}" stroke="#000" stroke-opacity=".2" stroke-width="4"/>`,
          });
        }
      });
    },
  );
  neige(-100, 2100, 18, () => true);
  coupDeVent(tAccroch - 0.3, C.SAPIN1 + 0.5, { y0: 160, dy: 110, v: 1.4 });
  sfx(tAccroch - 0.3, "vent", 0.4);
  label(110, 90, "LE JEUNE CHÊNE", { tin: tJeune - 0.1, tout: tBouchonM - 0.3 });
  // le médaillon, fixe à l'écran : un bouchon de liège pas fini
  const md = {
    layer: "hud",
    tin: tBouchonM - 0.25,
    tout: tMortes - 0.2,
    from: [-300, 0, -10],
    jmp: 0,
  };
  P({
    ...md,
    pts: oval(400, 420, 290, 290, 40),
    smooth: true,
    fill: "#3a3a44",
    stock: "sugar",
    lift: 8,
    snd: "pop",
  });
  P({
    ...md,
    snd: false,
    pts: oval(400, 420, 262, 262, 40),
    smooth: true,
    fill: "#d9ecf2",
    stock: "coton",
    lift: 0,
    over: (w, h) => {
      const br = [0, 1, 2, 3, 4]
        .map((k) => {
          const x = w * 0.5 - 104 + k * 44,
            y = h * 0.56 + 60 - k * 30;
          return k < 2
            ? `<rect x="${x}" y="${y}" width="40" height="76" rx="6" fill="${k ? "#d2ab72" : "#c49a5e"}" transform="rotate(34 ${x + 20} ${y + 38})"/>`
            : `<rect x="${x}" y="${y}" width="40" height="76" rx="6" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="12 9" transform="rotate(34 ${x + 20} ${y + 38})"/>`;
        })
        .join("");
      return `<path d="M${w * 0.1} ${h * 0.86}L${w * 0.9} ${h * 0.34}" stroke="#c98a3a" stroke-width="130" stroke-linecap="butt"/><path d="M0 ${h * 0.94}L${w * 0.24} ${h * 0.78}" stroke="#7a4f24" stroke-width="180"/>${br}`;
    },
  });
  P({
    ...md,
    snd: false,
    pts: rect(250, 170, 300, 90, 3, 3),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    rot: -6,
    over: (w, h) =>
      `<path d="M0 0h${w}v14H0ZM0 ${h - 14}h${w}v14H0Z" fill="${INK}" opacity=".85"/>${texte(w, h, "EN TRAVAUX", 44)}`,
  });
  sfx(tInach, "tic", 0.3);
  S.cam = camKeys([
    [M0 - 0.2, { x: 1000, y: 540, z: 1.0 }],
    [tJeune, { x: 1000, y: 536, z: 1.04 }, "lin"],
    [tJeune + 0.4, { x: CX + 60, y: 500, z: 1.3 }, "io"],
    [tMortes - 0.4, { x: CX + 70, y: 496, z: 1.36 }, "lin"],
    [tMortes, { x: CX + 60, y: 330, z: 1.9 }, "io"],
    [tAccroch, { x: CX + 60, y: 330, z: 1.96 }, "lin"],
    [tAccroch + 0.5, { x: 1080, y: 520, z: 1.1 }, "io"],
    [C.SAPIN1 + 0.3, { x: 1100, y: 520, z: 1.14 }, "lin"],
  ]);
}
// ===== Décor L : à la montagne, le mélèze devient doré et perd ses aiguilles =====
{
  const S = set("L", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    L0 = C.MELEZE1,
    tMel = cue("l-2", "mélèze"),
    tDore = cue("l-2", "doré"),
    tPerdL = cue("l-2", "perd"),
    tAigL = cue("l-2", "aiguilles"),
    tAutL = cue("l-2", "automne"),
    MX = 1060,
    GY = 900;
  cielP("#bfe0f2");
  lueur(1500, 140, 900, 600, "#fff6c0", { a: 0.6 });
  cloud(300, 130, 200, { drift: 10, wrap: 2400 });
  // les montagnes et leur neige
  for (const [x, w, h, c] of [
    [300, 1100, 640, "#8ea3b8"],
    [1300, 1300, 760, "#7d94ab"],
  ]) {
    P({
      pts: [
        [x - w / 2, GY - 60],
        [x, GY - 60 - h],
        [x + w / 2, GY - 60],
      ],
      fill: c,
      stock: "roche",
      lift: 1,
      jmp: 0,
      res: 0.6,
    });
    P({
      pts: [
        [x - w * 0.11, GY - 60 - h * 0.78],
        [x, GY - 60 - h],
        [x + w * 0.11, GY - 60 - h * 0.78],
        [x + w * 0.04, GY - 60 - h * 0.72],
        [x, GY - 60 - h * 0.8],
        [x - w * 0.05, GY - 60 - h * 0.71],
      ],
      fill: "#ffffff",
      stock: "coton",
      lift: 1,
      jmp: 0,
    });
  }
  P({
    pts: band(-500, 2420, GY - 30, GY + 700, 9, 16, 130),
    fill: "#9db66a",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // deux sapins, toujours verts
  const conifere = (x, s, etages, o = {}) => {
    P({
      pts: rect(x - 22 * s, GY - 130 * s, 44 * s, 140 * s),
      fill: "#7a4f24",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    for (let k = 0; k < etages; k++) o.etage(k, x, s);
  };
  for (const [x, s] of [
    [420, 1],
    [1640, 1.15],
  ])
    conifere(x, s, 4, {
      etage: (k) =>
        P({
          pts: [
            [x - (210 - k * 36) * s, GY - (110 + k * 140) * s],
            [x, GY - (410 + k * 140) * s],
            [x + (210 - k * 36) * s, GY - (110 + k * 140) * s],
          ],
          fill: k % 2 ? "#2f7d4a" : "#3a8f56",
          stock: "roche",
          lift: 5,
          jmp: 0,
          flow: true,
          pivot: [x, GY - (110 + k * 140) * s],
          anim: (t) => ({ r: 1.4 * Math.sin(t * 1.6 + k + x) }),
        }),
    });
  // le mélèze : ses branches nues (dessous), ses étages verts, puis dorés, puis plus rien
  P({
    pts: rect(MX - 26, GY - 760, 52, 770),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: rect(MX - 260, GY - 760, 520, 700),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    free: `<path d="${[0, 1, 2, 3, 4]
      .map((k) => {
        const y = GY - 150 - k * 130,
          w = 220 - k * 38;
        return `M${MX} ${y}l${-w} 50M${MX} ${y}l${w} 50M${MX - w * 0.5} ${y + 25}l-30 46M${MX + w * 0.5} ${y + 25}l30 46`;
      })
      .join("")}" stroke="#7a4f24" stroke-width="14" stroke-linecap="round" fill="none"/>`,
  });
  for (let k = 0; k < 5; k++) {
    const td = tDore - 0.25 + k * 0.08, // il devient doré
      tp = tPerdL + k * 0.14, // il perd ses aiguilles (le haut d'abord)
      kk = 4 - k,
      pts = [
        [MX - (230 - kk * 38), GY - 90 - kk * 130],
        [MX, GY - 360 - kk * 130],
        [MX + (230 - kk * 38), GY - 90 - kk * 130],
      ];
    for (const d of [0, 1])
      P({
        pts,
        fill: d ? (kk % 2 ? "#e8b62c" : "#f0c648") : kk % 2 ? "#5fa04a" : "#6fb058",
        stock: "roche",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [MX, GY - 200 - kk * 130],
        show: (t) => (t >= td ? 1 : 0) === d && t < tp + 0.6,
        anim: (t) => ({
          r: 1.4 * Math.sin(t * 1.6 + kk),
          s: 1 + (d ? 0.14 * wob(t, td, 4, 6) : 0) - 0.5 * E(t, tp, tp + 0.6),
          a: 1 - E(t, tp + 0.2, tp + 0.6),
        }),
      });
    sfx(td, "tic", 0.2);
  }
  sfx(tDore, "chime", 0.3);
  // la pluie d'aiguilles dorées, et le tapis qui s'épaissit au pied
  for (let i = 0; i < 34; i++) {
    const t0 = tPerdL + rnd(i * 3 + 1) * 1.6,
      x0 = MX - 210 + rnd(i * 5 + 2) * 420,
      y0 = GY - 640 + rnd(i * 7 + 3) * 420;
    P({
      pts: rrect(-18, -4, 36, 8, 4, 2),
      fill: i % 2 ? "#e8b62c" : "#f0c648",
      stock: "none",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 1.4,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.4);
        return {
          x: x0 + 40 * Math.sin(u * 9 + i),
          y: lerp(y0, GY - 10, u * u),
          r: 300 * u + i * 40,
          a: 1 - E(u, 0.9, 1),
        };
      },
    });
  }
  P({
    pts: blob(MX, GY + 6, 300, 44, 14, 3, 0.12),
    smooth: true,
    fill: "#e8b62c",
    stock: "coton",
    lift: 2,
    jmp: 0,
    flow: true,
    pivot: [MX, GY + 30],
    show: (t) => t > tPerdL + 0.3,
    anim: (t) => ({ s: 0.2 + 0.8 * E(t, tPerdL + 0.3, tAutL + 0.6) }),
  });
  sfx(tPerdL, "pluie", 0.2);
  label(110, 90, "LE MÉLÈZE", { tin: tMel - 0.1, tout: tPerdL - 0.2 });
  S.cam = camKeys([
    [L0 - 0.2, { x: 1000, y: 520, z: 1.0 }],
    [tMel, { x: 1000, y: 516, z: 1.04 }, "lin"],
    [tMel + 0.4, { x: MX, y: 480, z: 1.4 }, "io"],
    [tPerdL - 0.2, { x: MX, y: 476, z: 1.46 }, "lin"],
    [tPerdL + 0.5, { x: MX, y: 600, z: 1.22 }, "io"],
    [C.RATEAU1 + 0.3, { x: MX + 10, y: 610, z: 1.28 }, "lin"],
  ]);
}
