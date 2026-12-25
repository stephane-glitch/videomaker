/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// contour d'une feuille d'érable ; (cx, cy) = son milieu
const ERABLE = [
  [0, -100],
  [18, -60],
  [50, -78],
  [42, -34],
  [92, -42],
  [70, -4],
  [96, 24],
  [52, 26],
  [58, 62],
  [14, 44],
  [6, 96],
  [-6, 96],
  [-14, 44],
  [-58, 62],
  [-52, 26],
  [-96, 24],
  [-70, -4],
  [-92, -42],
  [-42, -34],
  [-50, -78],
  [-18, -60],
];
const erablePts = (cx, cy, s = 1, rot = 0) =>
  tourne(
    ERABLE.map(([u, v]) => [cx + u * s, cy + v * s]),
    cx,
    cy,
    rot,
  );
// ===== Décor F : dans la feuille, l'usine verte =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    F0 = C.USINE1,
    tLum = cue("b-1", "lumière"),
    tEau = cue("b-1", "l'eau"),
    tAir = cue("b-1", "l'air"),
    tSucre = cue("b-1", "sucre"),
    tVerte = cue("b-2", "verte"),
    tChloro = cue("b-3", "chlorophylle"),
    tAttrape = cue("b-3", "attrape"),
    tTellement = cue("b-3", "tellement"),
    tCache = cue("b-3", "cache"),
    tJaune = cue("b-3", "jaune"),
    tOrange = cue("b-3", "l'orange"),
    tJamais = cue("b-4", "jamais"),
    tAutomne = cue("c-1", "automne"),
    tJours = cue("c-1", "jours"),
    tMoins = cue("c-1", "Moins"),
    tArrete = cue("c-1", "arrête"),
    tVert = cue("c-1", "vert"),
    tJaune2 = cue("c-1", "jaune"),
    tApp = cue("c-1", "apparaissent"),
    tEnfin = cue("c-1", "enfin");
  // le fond : vert tout l'été, doré quand la chlorophylle s'en va
  const cellules = (W, H) =>
    Array.from({ length: 60 }, (_, i) => {
      const x = (i % 10) * (W / 10) + ((Math.floor(i / 10) % 2) * W) / 20,
        y = Math.floor(i / 10) * (H / 6);
      return `<rect x="${f1(x + 12)}" y="${f1(y + 12)}" width="${f1(W / 10 - 24)}" height="${f1(H / 6 - 24)}" rx="40" fill="#fff" opacity=".12"/>`;
    }).join("");
  P({
    pts: rect(-500, -500, 2920, 2100),
    fill: "#86c764",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: cellules,
  });
  P({
    pts: rect(-500, -500, 2920, 2100),
    fill: "#f7e9b8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    flow: true,
    show: (t) => t > tVert - 0.2,
    anim: (t) => ({ a: E(t, tVert - 0.2, tJaune2) }),
    extra: cellules,
  });
  const automne = (t) => E(t, tJours - 0.2, tMoins + 0.8);
  // le soleil : il éclaire fort en été, moins en automne
  group(
    { pivot: [170, 130], anim: (t) => ({ s: 1 - 0.4 * automne(t), y: 60 * automne(t) }) },
    () => {
      group({ pivot: [170, 130], anim: (t) => ({ r: t * 16 }) }, () => {
        P({
          pts: starPts(170, 130, 230, 150, 12),
          fill: "#ffd84a",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
      });
      P({
        pts: oval(170, 130, 140, 140, 24),
        smooth: true,
        fill: "#ffb52e",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 2),
      });
    },
  );
  // les rayons : six en été, un seul en automne
  const nRay = (t) =>
    t < tJours ? 6 : Math.max(1, Math.round(6 - 5 * E(t, tJours, tMoins + 0.8)));
  for (let i = 0; i < 6; i++) {
    const a = 14 + i * 11;
    P({
      pts: arrowPts(
        170 + Math.cos((a * Math.PI) / 180) * 330,
        130 + Math.sin((a * Math.PI) / 180) * 330,
        300,
        a,
        30,
      ),
      fill: "#ffe27a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tLum - 0.15 + i * 0.05 && i < nRay(t),
      anim: (t) => {
        const u = modulo(t * 1.2 + i * 0.3, 1);
        return {
          x: Math.cos((a * Math.PI) / 180) * 160 * u,
          y: Math.sin((a * Math.PI) / 180) * 160 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  }
  sfx(tLum - 0.1, "chime", 0.24);
  // l'eau : un tuyau bleu qui monte de la tige, et ses gouttes
  const tuyau = [
    [-200, 1000],
    [200, 980],
    [360, 880],
    [520, 870],
  ];
  P({ pts: strip(tuyau, 60), smooth: true, fill: "#3f7fb0", stock: "sugar", lift: 4, jmp: 0 });
  for (let i = 0; i < 5; i++)
    P({
      pts: gouttePts(0, 0, 22),
      smooth: true,
      fill: "#8fd0f0",
      stock: "none",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tEau - 0.1 && t < tVert,
      anim: (t) => {
        const u = modulo((t - tEau) * 0.8 + i / 5, 1);
        return { x: 520 + 330 * u, y: 850 - 220 * Math.sin(Math.PI * u), a: 1 - E(u, 0.8, 1) };
      },
    });
  sfx(tEau, "goutte", 0.3);
  // l'air : il entre par une petite porte, à droite
  for (const d of [-1, 1])
    P({
      pts: oval(1880, 430 + d * 74, 44, 70, 14),
      smooth: true,
      fill: "#4f9a44",
      stock: "coton",
      lift: 4,
      jmp: 0,
    });
  for (let i = 0; i < 5; i++)
    bulleGaz(0, 0, 24, {
      flow: true,
      show: (t) => t > tAir - 0.1 && t < tVert,
      anim: (t) => {
        const u = modulo((t - tAir) * 0.7 + i / 5, 1);
        return {
          x: 1860 - 420 * u,
          y: 430 + 60 * Math.sin(u * 7 + i) + 160 * u,
          a: 1 - E(u, 0.8, 1),
        };
      },
    });
  // --- la chlorophylle : des grains verts à casque, qui attrapent la lumière ---
  const VERTS = [];
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 7; c++) VERTS.push([400 + c * 190 + r * 90, 650 + r * 140]);
  // --- les couleurs cachées : un grain jaune ou orange derrière chaque grain vert ---
  VERTS.forEach(([x, y], i) => {
    const estOrange = i % 2,
      tp = (estOrange ? tOrange : tJaune) + (i % 3) * 0.05; // l'instant où il se montre
    grain(x, y, 52, {
      fill: estOrange ? ORANGE : JAUNE,
      anim: (t) => {
        const saute =
            E(t, tp - 0.15, tp + 0.05) *
            (1 - E(t, tJamais + 0.1 + i * 0.02, tJamais + 0.4 + i * 0.02)),
          libre = E(t, tVert + i * 0.05, tApp + i * 0.03);
        return {
          y:
            -96 * saute * (1 - libre) -
            40 * Math.abs(Math.sin((t - tApp) * 7 + i)) * (t > tApp ? 1 : 0),
          s: 0.78 + 0.22 * E(t, tCache - 0.3, tCache) + 0.22 * libre,
          r: 5 * Math.sin(t * 3 + i),
        };
      },
    });
  });
  sfx(tJaune, "pop", 0.3);
  sfx(tOrange, "pop", 0.3);
  sfx(tApp, "chime", 0.34);
  VERTS.forEach(([x, y], i) => {
    const part = tArrete + 0.1 + ((i * 5) % 14) * 0.2; // elle s'en va
    grain(x, y, 60, {
      fill: VERT,
      casque: "#3f7fb0",
      show: (t) => t < part + 0.6,
      anim: (t) => ({
        y:
          -8 * Math.abs(Math.sin(t * 3 + i)) -
          30 *
            Math.abs(Math.sin((t - tAttrape) * 8 + i)) *
            E(t, tAttrape - 0.1, tAttrape) *
            (1 - E(t, tTellement - 0.3, tTellement)) -
          40 * wob(t, F0 + 0.3 + i * 0.04, 4, 6),
        s: 1 - E(t, part, part + 0.6),
        a: 1 - E(t, part + 0.2, part + 0.6),
        r: 30 * E(t, part, part + 0.6),
      }),
    });
    if (i % 3 === 0) sfx(part, "pop", 0.14);
  });
  // --- le sucre : des morceaux qui partent nourrir l'arbre ---
  P({
    pts: rrect(300, 930, 1700, 50, 24, 4),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 5,
    pad: 0,
    jmp: 0,
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: rrect(-36, -36, 72, 72, 12, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tSucre - 0.1 && t < tVert,
      anim: (t) => {
        const u = modulo((t - tSucre) * 0.4 + i / 6, 1);
        return { x: 420 + 1500 * u, y: 890, r: 6 * Math.sin(u * 20 + i), a: E(u, 0, 0.06) };
      },
      over: (w, h) =>
        `<path d="M${w * 0.3} ${h * 0.3}l${w * 0.14} ${-h * 0.08}" stroke="#f0a8c0" stroke-width="6" stroke-linecap="round"/>`,
    });
  sfx(tSucre, "tic", 0.3);
  label(600, 110, "LA CHLOROPHYLLE", { tin: tChloro - 0.1, tout: tTellement - 0.5 });
  // --- les jours raccourcissent : une barre « jour / nuit », fixe à l'écran ---
  const hudOn = { tin: tJours - 0.2, tout: tVert - 0.2, from: [0, -160, 0], snd: false };
  P({
    layer: "hud",
    pts: rrect(560, 60, 800, 80, 30, 4),
    fill: "#2c3a66",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    ...hudOn,
  });
  P({
    layer: "hud",
    pts: rrect(560, 60, 800, 80, 30, 4),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    ...hudOn,
    pivot: [560, 100],
    flow: true,
    anim: (t) => ({ sx: 0.64 - 0.3 * E(t, tJours, tMoins + 0.6) }),
  });
  for (const [x, txt] of [
    [450, "JOUR"],
    [1470, "NUIT"],
  ])
    P({
      layer: "hud",
      pts: rect(x - 90, 70, 180, 60, 3, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      ...hudOn,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="42" fill="${INK}">${txt}</text>`,
    });
  S.cam = camKeys([
    [F0 - 0.1, { x: 960, y: 620, z: 2.4 }],
    [F0 + 0.5, { x: 940, y: 610, z: 1.15 }, "out"],
    [tLum - 0.3, { x: 940, y: 606, z: 1.19 }, "lin"],
    [tLum, { x: 620, y: 380, z: 1.5 }, "io"],
    [tEau - 0.2, { x: 630, y: 390, z: 1.54 }, "lin"],
    [tEau + 0.1, { x: 620, y: 760, z: 1.5 }, "io"],
    [tAir - 0.2, { x: 630, y: 760, z: 1.54 }, "lin"],
    [tAir + 0.1, { x: 1400, y: 520, z: 1.5 }, "io"],
    [tSucre - 0.2, { x: 1400, y: 530, z: 1.54 }, "lin"],
    [tSucre + 0.2, { x: 1100, y: 780, z: 1.4 }, "io"],
    [tVerte - 0.3, { x: 1200, y: 780, z: 1.44 }, "lin"],
    [tVerte + 0.2, { x: 940, y: 610, z: 1.15 }, "io"],
    [tChloro - 0.2, { x: 940, y: 606, z: 1.19 }, "lin"],
    [tChloro + 0.2, { x: 960, y: 700, z: 1.5 }, "io"],
    [tAttrape, { x: 960, y: 700, z: 1.54 }, "lin"],
    [tAttrape + 0.4, { x: 900, y: 540, z: 1.2 }, "io"],
    [tCache - 0.2, { x: 900, y: 540, z: 1.24 }, "lin"],
    [tCache + 0.3, { x: 960, y: 600, z: 1.6 }, "io"],
    [tJamais, { x: 960, y: 590, z: 1.7 }, "lin"],
    [tAutomne, { x: 940, y: 610, z: 1.15 }, "io"],
    [tArrete, { x: 940, y: 606, z: 1.19 }, "lin"],
    [tArrete + 0.5, { x: 960, y: 700, z: 1.3 }, "io"],
    [tVert, { x: 960, y: 700, z: 1.34 }, "lin"],
    [tJaune2, { x: 960, y: 600, z: 1.1 }, "io"],
    [tApp, { x: 960, y: 640, z: 1.4 }, "io"],
    [C.ROUGE1 + 0.3, { x: 960, y: 640, z: 1.46 }, "lin"],
  ]);
}
// ===== Décor R : l'érable, et le rouge tout neuf =====
{
  const S = set(
    "R",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    R0 = C.ROUGE1,
    tErable = cue("c-2", "érable"),
    tNeuf = cue("c-3", "neuf"),
    tFab = cue("c-3", "fabriquent"),
    tBeau = cue("c-3", "beau"),
    tFrais = cue("c-3", "frais");
  P({
    pts: rect(-500, -500, 2920, 2100),
    fill: "#d6ebf2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(1400, 200, 900, 600, "#fff0b8", { a: 0.6 });
  // la branche
  const br = [
    [-300, 760],
    [300, 700],
    [800, 620],
    [1300, 560],
    [1800, 420],
    [2300, 380],
  ];
  P({ pts: strip(br, 90, 40), smooth: true, fill: "#7a4f24", stock: "kraft", lift: 4, jmp: 0 });
  // sept feuilles : trois déjà rouges, quatre que l'on peint
  const FEUILLES = [
    [330, 520, 1.5, -20, -9],
    [640, 820, 1.3, 160, -9],
    [900, 420, 1.7, 10, -9],
    [1180, 760, 1.3, 170, tFab - 0.3],
    [1400, 360, 1.4, -10, tFab + 0.15],
    [1640, 650, 1.2, 150, tFab + 0.6],
    [1780, 240, 1.2, 20, tFab + 1.05],
  ];
  FEUILLES.forEach(([x, y, s, rot, tp], i) => {
    for (const k of [0, 1])
      P({
        pts: erablePts(x, y, s, rot),
        fill: k ? ROUGE : i % 2 ? JAUNE : ORANGE,
        stock: "coton",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [x, y],
        show: (t) => (t >= tp ? 1 : 0) === k,
        anim: (t) => ({ r: 5 * Math.sin(t * 1.8 + i), s: 1 + 0.2 * wob(t, tp, 4, 6) }),
        extra: (w, h) =>
          `<path d="M${w / 2} ${h}V${h * 0.1}M${w / 2} ${h * 0.6}L${w * 0.14} ${h * 0.3}M${w / 2} ${h * 0.6}L${w * 0.86} ${h * 0.3}" stroke="#000" stroke-opacity=".16" stroke-width="5" fill="none"/>`,
      });
    if (tp > 0) {
      // le petit peintre rouge et son pinceau
      grain(x + 150, y + 40, 46, {
        fill: ROUGE,
        show: (t) => t > tp - 0.5 && t < tp + 0.7,
        anim: (t) => ({
          s: E(t, tp - 0.5, tp - 0.36) + 0.2 * wob(t, tp - 0.36, 5, 8) - E(t, tp + 0.5, tp + 0.7),
          x: -40 * E(t, tp - 0.3, tp),
          y: -20 * Math.abs(Math.sin((t - tp) * 12)),
        }),
        more: () =>
          P({
            jmp: 0,
            pts: [
              [x + 70, y + 30],
              [x + 110, y + 14],
              [x + 116, y + 28],
              [x + 76, y + 48],
            ],
            fill: "#b0763a",
            stock: "kraft",
            lift: 6,
            pivot: [x + 112, y + 22],
            flow: true,
            anim: (t) => ({ r: 40 * Math.sin((t - tp) * 16) }),
          }),
      });
      sfx(tp, "pop", 0.26);
    }
  });
  // le pot de peinture
  P({
    pts: [
      [1380, 880],
      [1700, 880],
      [1670, 1100],
      [1410, 1100],
    ],
    fill: "#c9ccd2",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tNeuf - 0.5,
    from: [0, 200, 0],
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="34" fill="${ROUGE}"/><rect x="${w * 0.14}" y="${h * 0.34}" width="${w * 0.72}" height="80" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.34 + 58}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${ROUGE}">ROUGE</text>`,
  });
  burst(1540, 800, 120, { tin: tNeuf - 0.05, tout: tFab - 0.3, fill: "#ffd84a" });
  P({
    pts: rect(1430, 760, 220, 80),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    tin: tNeuf,
    tout: tFab - 0.3,
    snd: "chime",
    free: `<text x="1540" y="826" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="${INK}">NEUF !</text>`,
  });
  // le « ? » de Zoé
  P({
    pts: oval(1240, 250, 62, 62, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: R0 + 0.5,
    tout: tErable + 0.9,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
  });
  // beau le jour, frais la nuit : deux cartes fixes à l'écran
  P({
    layer: "hud",
    pts: rect(80, 70, 300, 260, 3, 3),
    fill: "#a9dcf5",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -4,
    tin: tBeau - 0.15,
    from: [-80, -60, -10],
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.42}" r="70" fill="#ffd84a"/><text x="${w / 2}" y="${h * 0.9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">LE JOUR</text>`,
  });
  P({
    layer: "hud",
    pts: rect(1540, 70, 300, 260, 3, 3),
    fill: "#2c3a66",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 4,
    tin: tFrais - 0.15,
    from: [80, -60, 10],
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.42}" r="64" fill="#fff6d0"/><circle cx="${w / 2 + 28}" cy="${h * 0.36}" r="56" fill="#2c3a66"/><path d="M${w * 0.2} ${h * 0.24}l10 22l22 10l-22 10l-10 22l-10 -22l-22 -10l22 -10Z" fill="#bfe0ff"/><text x="${w / 2}" y="${h * 0.9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#fff">LA NUIT</text>`,
  });
  S.cam = camKeys([
    [R0 - 0.2, { x: 800, y: 480, z: 1.6 }],
    [tErable, { x: 780, y: 480, z: 1.7 }, "lin"],
    [tErable + 0.5, { x: 960, y: 540, z: 1.0 }, "io"],
    [tNeuf - 0.3, { x: 960, y: 540, z: 1.04 }, "lin"],
    [tNeuf, { x: 1500, y: 800, z: 1.6 }, "io"],
    [tFab - 0.5, { x: 1500, y: 790, z: 1.66 }, "lin"],
    [tFab, { x: 1400, y: 560, z: 1.3 }, "io"],
    [tBeau - 0.3, { x: 1460, y: 500, z: 1.34 }, "lin"],
    [tBeau + 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [C.TOMBE1 + 0.3, { x: 960, y: 536, z: 1.04 }, "lin"],
  ]);
}
