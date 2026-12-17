/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : dans la pizza. Des gouttes d'eau, puis les molécules d'eau qui pivotent, se bousculent et chauffent.
{
  const S = set(
    "C",
    [
      ["board", 0.9],
      ["world", 1],
      ["front", 1.16, 3.2],
    ],
    { res: 1.6 },
  );
  const C0 = T("c"),
    tPleine = cue("c-1", "pleine"),
    tEau = cue("c-1", "d'eau"),
    tEt = cue("c-1", "Et"),
    tChaque = cue("c-1", "chaque"),
    tPlus = cue("c-1", "plus"),
    tMoins = cue("c-1", "moins"),
    tComme = cue("c-1", "comme"),
    tAimant = cue("c-1", "aimant"),
    C2 = cue("c-2"),
    tPivoter = cue("c-2", "pivoter"),
    tGauche = cue("c-2", "gauche"),
    tDroite = cue("c-2", "droite"),
    tPlusDe = cue("c-2", "plus"),
    tMilliards = cue("c-2", "milliards"),
    tSeconde = cue("c-2", "seconde"),
    C3 = cue("c-3"),
    tGigot = cue("c-3", "gigotant"),
    tBousc = cue("c-3", "bousculent"),
    tFrottent = cue("c-3", "frottent"),
    tFrotte = cue("c-3", "frotte", 1),
    tChauffe = cue("c-3", "chauffe"),
    M0 = cue("c-3", "Comme") - 0.15,
    M1 = cue("c-4") - 0.12,
    tRechauffe = cue("c-4", "réchauffe"),
    tDansant = cue("c-4", "dansant"),
    tAssiette = cue("c-4", "l'assiette"),
    L0 = cue("c-5") - 0.25;
  const tZ0 = tEt - 0.15,
    tZ1 = tChaque + 0.5, // on a plongé dans la goutte : place aux molécules
    tVite = tDroite + 0.65,
    HX = 960,
    HY = 540;
  const eau = (t) => t >= tZ1;
  // l'angle des molécules : un essai, un coup à gauche, un coup à droite, puis de plus en plus vite
  const PH = [];
  {
    let ph = 0;
    for (let k = 0; k <= (L0 + 1 - tVite) * 120; k++) {
      const t = tVite + k / 120,
        f = t < M1 ? 1 + 4 * E(t, tVite, tVite + 2.2) : 2.2;
      PH.push(ph);
      ph += (TAU * f) / 120;
    }
  }
  const phi = (t) => PH[clamp(Math.round((t - tVite) * 120), 0, PH.length - 1)];
  const theta = (t) => {
    if (t < tPivoter) return 0;
    if (t < tGauche - 0.25)
      return (
        14 *
        Math.sin((t - tPivoter) * 7) *
        E(t, tPivoter, tPivoter + 0.3) *
        (1 - E(t, tGauche - 0.7, tGauche - 0.25))
      );
    if (t < tDroite - 0.25) return -58 * EASES.back(lin(t, tGauche - 0.25, tGauche + 0.12));
    if (t < tVite) return -58 + 116 * EASES.back(lin(t, tDroite - 0.25, tDroite + 0.12));
    return 58 * Math.cos(phi(t)) * (t < M1 ? 1 : 0.7);
  };
  const champ = (t) =>
    t < tGauche - 0.25
      ? 0
      : t < tDroite - 0.25
        ? -1
        : t < tVite
          ? 1
          : Math.cos(phi(t)) > 0
            ? 1
            : -1;
  const gigote = (t) => 20 * E(t, tGigot, tGigot + 0.6) * (t < M1 ? 1 : 0.25);
  const heat = (t) => 0.9 * E(t, tFrottent, tChauffe + 0.7);
  S.ones = (t) =>
    (t > tZ0 && t < tZ1 + 0.4) ||
    (t > tGauche - 0.3 && t < tGauche + 0.3) ||
    (t > tDroite - 0.3 && t < tDroite + 0.3);
  sfx(C0 + 0.4, "goutte", 0.4);
  sfx(tPleine, "goutte", 0.4);
  sfx(tZ0 + 0.1, "whoosh", 0.35);
  sfx(tZ1 + 0.1, "plouf", 0.3);
  sfx(tPlus - 0.1, "pop", 0.45);
  sfx(tMoins - 0.1, "pop", 0.45);
  sfx(tAimant - 0.3, "tic", 0.5);
  sfx(tGauche - 0.2, "whoosh", 0.3);
  sfx(tDroite - 0.2, "whoosh", 0.3);
  sfx(tPlusDe, "compteur", 0.35);
  sfx(tSeconde + 0.3, "chime", 0.3);
  sfx(tBousc, "tic", 0.5);
  sfx(tFrottent, "tic", 0.5);
  sfx(tFrotte, "gresille", 0.3);
  sfx(tChauffe, "feu", 0.25);
  sfx(tDansant, "chime", 0.3);
  S.cam = camKeys([
    [C0, { x: 960, y: 540, z: 1.28 }],
    [tZ0, { x: 960, y: 540, z: 1.04 }, "out"],
    [tZ1, { x: HX, y: HY, z: 10 }, "in"],
    [tZ1 + 0.01, { x: HX, y: HY, z: 2.3 }, "hold"],
    [tZ1 + 0.9, { x: HX, y: 520, z: 1.6 }, "out"],
    [tComme - 0.1, { x: HX, y: 510, z: 1.72 }, "lin"],
    [tComme + 0.6, { x: 1120, y: 530, z: 1.45 }],
    [C2 - 0.2, { x: 1130, y: 532, z: 1.5 }, "lin"],
    [C2 + 0.7, { x: 960, y: 540, z: 1.0 }],
    [tPlusDe, { x: 960, y: 548, z: 1.05 }, "lin"],
    [tGigot, { x: 960, y: 560, z: 1.1 }, "lin"],
    [M0, { x: 960, y: 545, z: 1.3 }, "lin"],
    [M1, { x: 960, y: 540, z: 1.16 }, "hold"],
    [L0, { x: 960, y: 548, z: 1.02 }, "lin"],
  ]);

  // --- première partie : l'intérieur de la pizza, plein de gouttes d'eau ---
  const avant = (t) => t < tZ1 + 0.05;
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f1c95a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.5),
    show: avant,
  });
  [
    [300, 420, 260, 150],
    [1500, 640, 330, 170],
    [900, 780, 300, 120],
    [1250, 330, 240, 120],
  ].forEach(([x, y, rx, ry], i) =>
    P({
      layer: "board",
      pts: blob(x, y, rx, ry, 14, i * 9 + 2, 0.18),
      smooth: true,
      fill: i % 2 ? "#f6d87a" : "#e3b445",
      lift: 2,
      jmp: 0,
      show: avant,
    }),
  );
  // la sauce tomate en haut, la croûte en bas
  P({
    pts: band(-400, 2320, -300, 150, 4, 26, 150),
    smooth: true,
    fill: "#c9432b",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    show: avant,
  });
  P({
    pts: oval(1500, 60, 230, 150, 22),
    smooth: true,
    fill: "#a82a1a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    show: avant,
    over: (w, h) =>
      `<circle cx="${w * 0.3}" cy="${h * 0.6}" r="16" fill="#7d1c12" opacity=".6"/><circle cx="${w * 0.6}" cy="${h * 0.75}" r="12" fill="#7d1c12" opacity=".6"/>`,
  });
  P({
    pts: band(-400, 2320, 930, 1500, 8, 22, 140),
    smooth: true,
    fill: "#d39a4a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    show: avant,
    over: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<ellipse cx="${200 + i * 300}" cy="${90 + 40 * rnd(i)}" rx="${40 + 30 * rnd(i + 3)}" ry="22" fill="#a8743a" opacity=".6"/>`,
      ).join(""),
  });
  // les gouttes
  [
    [HX, HY, 120],
    [330, 330, 62],
    [620, 700, 48],
    [1420, 300, 70],
    [1560, 720, 56],
    [1230, 760, 40],
    [690, 300, 38],
    [260, 760, 52],
    [1700, 480, 44],
  ].forEach(([x, y, r], i) =>
    P({
      pts: gouttePts(x, y, r),
      smooth: true,
      fill: i ? "#5fb4ea" : "#7fc8f5",
      stock: "fine",
      lift: 6,
      jmp: 0,
      pivot: [x, y + r * 0.3],
      tin: i ? C0 + 0.35 + i * 0.3 : undefined,
      from: [0, -40, 0],
      snd: false,
      flow: true,
      show: avant,
      over: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.6}" rx="${r * 0.16}" ry="${r * 0.3}" fill="#fff" opacity=".75" transform="rotate(20 ${w * 0.36} ${h * 0.6})"/>`,
      anim: (t) => ({
        sx: 1 + 0.05 * Math.sin(t * 5 + i * 2),
        sy: 1 - 0.05 * Math.sin(t * 5 + i * 2),
      }),
    }),
  );

  // --- deuxième partie : dans une goutte, les molécules d'eau ---
  P({
    pts: rect(-700, -500, 3320, 2080),
    fill: "#bfe6f5",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.6),
    show: eau,
  });
  lueur(700, 380, 900, 600, "#ffffff", { a: 0.55, show: eau });
  // l'eau qui chauffe : un fond orangé qui monte
  P({
    pts: rect(-700, -500, 3320, 2080),
    fill: "#ffb45c",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.6),
    flow: true,
    show: (t) => heat(t) > 0.01,
    anim: (t) => ({ a: heat(t) }),
  });
  lueur(HX, HY, 1000, 700, "#ff5a1f", {
    a: 0.7,
    flow: true,
    show: (t) => heat(t) > 0.01,
    anim: (t) => ({ a: heat(t) * (0.6 + 0.25 * Math.sin(t * 6)) }),
  });
  // l'onde qui traverse (en bas) et la flèche du champ (en haut à droite)
  {
    const box = clipbox(-200, 930, 2320, 160);
    P({
      into: box,
      pts: ondePts(-500, 1010, 3000, 44, 230, 20),
      fill: ROSE,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > C2 + 0.2,
      anim: (t) => ({ x: (t * 330) % 230 }),
    });
  }
  for (const d of [-1, 1])
    force(1500 - d * 150, 130, 300, d > 0 ? 0 : 180, ROSE, {
      w: 46,
      show: (t) => t > tPivoter - 0.3 && champ(t) === d,
      anim: (t) => ({ x: d * 10 * wob(t, d < 0 ? tGauche - 0.25 : tDroite - 0.25, 4, 7) }),
    });
  // les molécules
  const MOL = [
    [230, 250],
    [570, 200],
    [1420, 190],
    [1690, 300],
    [250, 610],
    [560, 560],
    [1570, 560],
    [1690, 700],
    [330, 880],
    [690, 830],
    [1230, 850],
    [1540, 890],
    [950, 170],
  ];
  const mpos = (i, t) => {
    const g = gigote(t),
      dance = t >= M1 ? -22 * Math.abs(Math.sin(phi(t) / 2 + (i % 2 ? 0 : Math.PI / 2))) : 0;
    return {
      x: MOL[i][0] + g * (Math.sin(t * 17 + i * 2.1) + Math.sin(t * 23.3 + i)) * 0.6,
      y: MOL[i][1] + g * (Math.cos(t * 19 + i * 1.3) + Math.sin(t * 29 + i * 3)) * 0.6 + dance,
    };
  };
  MOL.forEach(([x, y], i) =>
    moleculeEau({
      R: 46,
      tin: tZ1 + 0.1 + i * 0.05,
      from: [0, 0, 60],
      snd: i % 4 === 0 ? "goutte" : false,
      rot: 0,
      anim: (t) => ({
        ...mpos(i, t),
        r:
          (i % 3 === 0 ? 1 : i % 3 === 1 ? 0.85 : 1.1) * theta(t - 0.02 * (i % 4)) +
          (t < tPivoter ? 20 * Math.sin(t * 1.3 + i * 2) + i * 47 * (1 - E(t, C2, tPivoter)) : 0),
      }),
    }),
  );
  // les chocs entre voisines : de petits éclats
  [
    [tBousc, 4, 5],
    [tBousc + 0.3, 2, 3],
    [tFrottent, 9, 10],
    [tFrottent + 0.35, 6, 7],
    [tFrotte, 0, 1],
    [tFrotte + 0.3, 10, 11],
    [tChauffe, 5, 9],
    [tChauffe + 0.3, 6, 2],
    [tChauffe + 0.6, 4, 8],
  ].forEach(([t0, a, b]) =>
    P({
      pts: starPts((MOL[a][0] + MOL[b][0]) / 2, (MOL[a][1] + MOL[b][1]) / 2, 60, 24, 7, 0.3),
      fill: "#ff8a1f",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t >= t0 && t < t0 + 0.22,
      anim: (t) => ({ s: 0.5 + 3 * (t - t0), r: 90 * (t - t0) }),
    }),
  );
  // la molécule vedette, au milieu : son côté plus, son côté moins, sa frimousse
  group(
    {
      pivot: [HX, HY],
      flow: true,
      show: eau,
      anim: (t) => {
        const g = gigote(t) * 0.5;
        return {
          r: theta(t),
          x: g * Math.sin(t * 15),
          y: g * Math.cos(t * 21) + (t >= M1 ? -26 * Math.abs(Math.sin(phi(t) / 2)) : 0),
          s:
            1 +
            0.06 * wob(t, tZ1 + 0.3, 3, 5) +
            0.04 * wob(t, tPlus, 4, 6) +
            0.04 * wob(t, tMoins, 4, 6),
        };
      },
    },
    () => {
      moleculeEau({ R: 104, anim: () => ({ x: HX, y: HY }), lift: 9 });
      P({
        pts: oval(HX, HY + 16, 66, 52, 16),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 0,
        rim: false,
        shade: 0,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 2.2),
      });
      charge(HX, HY - 196, "+", { r: 40, tin: tPlus - 0.1, tout: C3 - 0.1, jmp: 0 });
      charge(HX, HY + 148, "−", { r: 40, tin: tMoins - 0.1, tout: C3 - 0.1, jmp: 0 });
    },
  );
  // « comme un tout petit aimant »
  group(
    {
      pivot: [1300, 540],
      flow: true,
      show: (t) => t > tAimant - 0.45 && t < C2 + 0.6,
      anim: (t) => ({
        r: 10 * Math.sin((t - tAimant) * 5) * E(t, tAimant, tAimant + 0.4),
        x: 500 * EASES.in(lin(t, C2 + 0.2, C2 + 0.6)),
      }),
    },
    () => {
      const g = { tin: tAimant - 0.4, from: [120, 0, 30], jmp: 0, snd: false };
      P({
        ...g,
        pts: rrect(1250, 380, 100, 160, 14),
        fill: "#d9342b",
        stock: "sugar",
        lift: 8,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#fff6e0">+</text>`,
      });
      P({
        ...g,
        pts: rrect(1250, 540, 100, 160, 14),
        fill: "#2f5bd3",
        stock: "sugar",
        lift: 8,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 20}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#fff6e0">−</text>`,
      });
    },
  );
  // le compteur : plus de deux milliards de fois par seconde
  compteur(590, 740, 10, (t) => 2450000000 * EASES.in(lin(t, tPlusDe - 0.1, tMilliards + 0.55)), {
    layer: "fixed",
    w: 62,
    h: 96,
    sep: 26,
    pad: false,
    g: { tin: tPlusDe - 0.15, tout: C3 - 0.1, to: [0, 80, 0], res: 1 },
  });
  // le thermomètre
  thermometre(1800, 520, {
    layer: "fixed",
    h: 520,
    fill: "#e4472e",
    zero: 0.9,
    niveau: (t) => 0.16 + 0.8 * E(t, tFrottent, tChauffe + 0.9),
    g: { tin: tFrotte - 0.6, tout: L0 - 0.1, from: [120, 0, 10], res: 1 },
  });
  // les notes de musique (« en dansant »)
  [
    [420, 380, tDansant - 0.5],
    [1250, 240, tDansant - 0.15],
    [820, 300, tDansant + 0.25],
    [1560, 500, tDansant + 0.6],
  ].forEach(([x, y, t0], i) =>
    group(
      {
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ r: 14 * Math.sin((t - t0) * 6), y: -50 * (t - t0) }),
      },
      () => {
        const g = { tin: t0, from: [0, 40, -20], jmp: 0, snd: i ? false : "chime" };
        P({ ...g, pts: oval(x, y, 26, 20, 14), smooth: true, fill: INK, lift: 6, rot: -20 });
        P({ ...g, pts: rrect(x + 16, y - 96, 9, 96, 4, 2), fill: INK, lift: 6 });
        P({
          ...g,
          pts: [
            [x + 16, y - 96],
            [x + 66, y - 76],
            [x + 60, y - 52],
            [x + 22, y - 68],
          ],
          smooth: true,
          fill: INK,
          lift: 6,
        });
      },
    ),
  );
  // premier plan flou : de grosses bulles qui dérivent
  [
    [150, 950, 150],
    [1820, 180, 180],
    [1750, 1000, 110],
  ].forEach(([x, y, r], i) =>
    P({
      layer: "front",
      pts: oval(x, y, r, r, 24),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.45,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: eau,
      anim: (t) => ({ y: 30 * Math.sin(t * 0.5 + i * 2), x: 20 * Math.cos(t * 0.4 + i) }),
    }),
  );

  label(110, 70, "pleine d'eau", { tin: tPleine - 0.1, tout: tEt - 0.25 });
  label(110, 70, "un côté plus, un côté moins", { tin: tPlus - 0.2, tout: tComme - 0.15 });
  label(110, 70, "comme un petit aimant", { tin: tAimant - 0.35, tout: C2 - 0.1 });
  label(110, 70, "les ondes les font pivoter", { tin: tPivoter - 0.25, tout: tPlusDe - 0.3 });
  label(650, 872, "fois par seconde !", { tin: tMilliards + 0.3, tout: C3 - 0.15 });
  label(110, 70, "ça frotte… ça chauffe !", { tin: tFrotte - 0.1, tout: M0 - 0.2 });
  label(110, 70, "la pizza chauffe de l'intérieur", {
    tin: tRechauffe - 0.1,
    tout: tAssiette - 0.1,
    fs: 52,
  });
}

// Décor M : deux moufles qui se frottent (« comme quand tu te frottes les mains »).
{
  const S = set("M", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.2, 2],
  ]);
  const M0 = cue("c-3", "Comme") - 0.15,
    M1 = cue("c-4") - 0.12,
    tFrottes = cue("c-3", "frottes");
  S.cam = camKeys([
    [M0, { x: 960, y: 560, z: 1.08 }],
    [M1, { x: 960, y: 540, z: 1.3 }, "lin"],
  ]);
  S.ones = () => true;
  sfx(M0 + 0.2, "souffle", 0.3);
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#3d4f94",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  lueur(960, 300, 1200, 700, "#8fa8f0", { layer: "board", a: 0.5 });
  P({
    layer: "board",
    pts: band(-400, 2320, 800, 1500, 3, 40, 260),
    smooth: true,
    fill: "#e8f0fb",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: band(-400, 2320, 900, 1500, 9, 30, 300),
    smooth: true,
    fill: "#ffffff",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  sapin(300, 880, { layer: "board", s: 1.1 });
  sapin(1680, 900, { layer: "board", s: 0.9 });
  neigeTombe(26, { layer: "world", r: 9 });
  lueur(960, 560, 380, 360, "#ff7a2a", {
    a: 0.95,
    flow: true,
    anim: (t) => ({
      a: E(t, M0 + 0.2, tFrottes + 0.3) * (0.7 + 0.3 * Math.sin(t * 20)),
      s: 1 + 0.08 * Math.sin(t * 20),
    }),
  });
  for (const d of [-1, 1]) {
    const x = 960 + d * 112,
      y = 600;
    group(
      {
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ y: d * 90 * Math.sin((t - M0) * 15) * E(t, M0 + 0.1, M0 + 0.4), r: d * 5 }),
      },
      () => {
        const fill = d < 0 ? "#e4572e" : "#d9486e";
        P({
          pts: oval(x + d * 118, y + 10, 50, 92, 16),
          smooth: true,
          fill,
          stock: "sugar",
          lift: 8,
          jmp: 0,
          rot: d * 28,
          extra: dots("p-pois", 1),
          res: 1.5,
        });
        P({
          pts: rrect(x - 112, y - 250, 224, 440, 108, 8),
          fill,
          stock: "sugar",
          lift: 10,
          jmp: 0,
          extra: dots("p-pois", 1),
          res: 1.5,
        });
        P({
          pts: rrect(x - 128, y + 150, 256, 120, 30),
          fill: "#fbf3e2",
          stock: "sugar",
          lift: 12,
          jmp: 0,
          extra: dots("p-raies", 1),
          res: 1.5,
        });
      },
    );
  }
  vapeur(960, 330, 3, { h: 260, gap: 90, fill: "#ffc48a", per: 0.9, a: 1 });
  neigeTombe(10, { layer: "front", r: 22, seed: 5 });
}

// Décor L : l'assiette. De près, des atomes bien rangés que les ondes traversent ; de loin, la pizza chaude posée dessus.
{
  const S = set("L", [
    ["board", 0.92],
    ["world", 1],
  ]);
  const L0 = cue("c-5") - 0.25,
    tPasEau = cue("c-5", "pas"),
    tLes = cue("c-5", "les"),
    tTraversent = cue("c-5", "traversent"),
    tDanser = cue("c-5", "danser"),
    L1 = cue("c-5", "Elle") - 0.3, // on recule : la pizza sur l'assiette
    tTiedit = cue("c-5", "tiédit"),
    tParce = cue("c-5", "parce"),
    tChaude = cue("c-5", "chaude"),
    tDessus = cue("c-5", "dessus"),
    D0 = T("d"),
    OX = 3000;
  S.cam = camKeys([
    [L0, { x: 960, y: 560, z: 1.25 }],
    [tLes, { x: 960, y: 545, z: 1.05 }, "out"],
    [L1, { x: 1010, y: 540, z: 1.12 }, "lin"],
    [L1 + 0.01, { x: OX + 960, y: 560, z: 1.05 }, "hold"],
    [tParce, { x: OX + 960, y: 580, z: 1.12 }, "lin"],
    [tChaude + 0.3, { x: OX + 960, y: 690, z: 1.55 }],
    [D0, { x: OX + 970, y: 700, z: 1.68 }, "lin"],
  ]);
  sfx(L0 + 0.3, "pop", 0.4);
  sfx(tTraversent - 0.2, "souffle", 0.3);
  sfx(tDanser + 0.3, "baille-chien", 0.25);
  sfx(tTiedit, "chime", 0.25);
  P({
    layer: "board",
    pts: rect(-700, -500, 5900, 2080),
    fill: "#dfe8ee",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  lueur(800, 400, 1300, 800, "#ffffff", { layer: "board", a: 0.6 });
  // --- de près : les atomes de l'assiette, bien rangés, attachés les uns aux autres ---
  const gx = (i) => 110 + i * 170,
    gy = (j) => 200 + j * 170;
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 11; i++) {
      if (i < 10)
        P({ pts: rrect(gx(i) + 30, gy(j) - 9, 110, 18, 6, 2), fill: "#9fb0bb", lift: 2, jmp: 0 });
      if (j < 5)
        P({ pts: rrect(gx(i) - 9, gy(j) + 30, 18, 110, 6, 2), fill: "#9fb0bb", lift: 2, jmp: 0 });
    }
  const DORT = { "3,1": 1, "7,3": 1, "5,2": 1, "1,3": 1, "9,1": 1 };
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 11; i++) {
      const dort = DORT[i + "," + j];
      P({
        pts: oval(gx(i), gy(j), 46, 46, 20),
        smooth: true,
        fill: (i + j) % 2 ? "#fbfbf6" : "#eef2f0",
        stock: "fine",
        lift: 6,
        jmp: 0,
        flow: !!dort,
        over: dort
          ? (w, h) =>
              `<path d="M${w * 0.3} ${h * 0.46}q${w * 0.07} ${h * 0.07} ${w * 0.14} 0M${w * 0.56} ${h * 0.46}q${w * 0.07} ${h * 0.07} ${w * 0.14} 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${w / 2}" cy="${h * 0.64}" rx="6" ry="8" fill="${INK}"/>`
          : undefined,
        anim: dort ? (t) => ({ s: 1 + 0.035 * Math.sin(t * 2.2 + i) }) : undefined,
      });
      if (dort)
        for (let k = 0; k < 2; k++)
          P({
            pts: rect(gx(i) + 30, gy(j) - 84, 40, 44),
            fill: "none",
            stock: "none",
            lift: 0,
            rim: false,
            shade: 0,
            jmp: 0,
            flow: true,
            over: (w, h) =>
              `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${k ? 30 : 40}" fill="#5b7a94">z</text>`,
            anim: (t) => {
              const u = (((t * 0.7 + k * 0.5 + i * 0.3) % 1) + 1) % 1;
              return { x: 26 * u + k * 16, y: -60 * u, a: Math.sin(Math.PI * u) };
            },
          });
    }
  // les ondes passent tout droit, sans rien faire bouger
  for (let k = 0; k < 8; k++)
    paquet({
      len: 190,
      amp: 28,
      lambda: 62,
      w: 13,
      show: (t) => t > tLes - 0.2 && t < L1 + 0.3,
      anim: (t) => ({
        x: -300 + (((((t - tLes) * 620 + k * 610) % 2600) + 2600) % 2600),
        y: 285 + (k % 5) * 170,
        r: 0,
      }),
    });

  // --- de loin : la pizza chaude posée sur l'assiette (vue en coupe) ---
  P({
    pts: rect(OX - 700, 838, 3320, 700),
    fill: "#fbf3e2",
    stock: "sugar",
    lift: 8,
    pad: 0,
    jmp: 0,
    extra: dots("p-ging", 1),
  });

  // l'assiette en coupe
  const plate = [
    [OX + 300, 716],
    [OX + 360, 696],
    [OX + 470, 770],
    [OX + 1450, 770],
    [OX + 1560, 696],
    [OX + 1620, 716],
    [OX + 1490, 838],
    [OX + 430, 838],
  ];
  P({
    pts: plate,
    fill: "#f6fafc",
    stock: "fine",
    lift: 9,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.14} ${h * 0.62}H${w * 0.86}" stroke="#7fb2d6" stroke-width="9" stroke-linecap="round" opacity=".8"/>`,
  });
  // la chaleur qui descend dans l'assiette
  P({
    pts: [
      [OX + 560, 770],
      [OX + 1360, 770],
      [OX + 1300, 836],
      [OX + 620, 836],
    ],
    smooth: true,
    fill: "#ff9a3c",
    alpha: 0.85,
    lift: 0,
    rim: false,
    jmp: 0,
    pivot: [OX + 960, 770],
    flow: true,
    show: (t) => t > tTiedit - 0.2,
    anim: (t) => ({
      a: 0.75 * E(t, tTiedit, tDessus + 0.6),
      sy: 0.25 + 0.75 * E(t, tTiedit, tDessus + 0.8),
    }),
  });
  lueur(OX + 960, 660, 620, 250, "#ff5a1f", {
    a: 0.8,
    flow: true,
    anim: (t) => ({ a: 0.6 + 0.25 * Math.sin(t * 5) }),
  });
  // la pizza en coupe : la croûte, la sauce, le fromage, les rondelles
  P({ pts: rrect(OX + 540, 690, 840, 84, 40), fill: "#d39a4a", stock: "kraft", lift: 7, jmp: 0 });
  P({ pts: rrect(OX + 590, 678, 740, 40, 18), fill: "#c9432b", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: band(OX + 600, OX + 1320, 664, 700, 6, 6, 90),
    smooth: true,
    fill: "#f6d466",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  for (let i = 0; i < 4; i++)
    P({
      pts: rrect(OX + 650 + i * 170, 648, 110, 24, 12),
      fill: "#b3301f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  vapeur(OX + 960, 640, 4, { h: 260, gap: 150 });
  // les petites flèches de chaleur
  for (let i = 0; i < 6; i++)
    P({
      pts: arrowPts(OX + 640 + i * 128, 752, 60, 90, 16),
      fill: "#e4472e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tTiedit - 0.1,
      anim: (t) => {
        const u = (((t * 1.1 + i * 0.31) % 1) + 1) % 1;
        return { y: 34 * u, a: Math.sin(Math.PI * u) };
      },
    });
  label(110, 70, "l'assiette : pas d'eau", { tin: tPasEau - 0.2, tout: tLes - 0.15 });
  label(110, 70, "les ondes la traversent", { tin: tTraversent - 0.15, tout: L1 - 0.2 });
  label(110, 70, "elle tiédit grâce à la pizza", { tin: tTiedit - 0.1, tout: D0 - 0.2 });
}
