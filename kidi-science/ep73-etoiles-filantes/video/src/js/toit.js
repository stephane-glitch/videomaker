/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor A : le toit de la maison, la nuit. Le nounours et la souris sont assis sur le faîte, sous les étoiles.
//       L'accroche (l'étoile filante, le vœu), « ce n'était pas une étoile », le trait de lumière vu d'en bas,
//       la poussière qui se pose, la gouttière à la loupe, et la fin (le vœu, la chambre, le robot). =====
{
  const S = set(
    "A",
    [
      ["sky", 0.12],
      ["far", 0.4],
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const FAITE = 640, // le haut du toit
    BORD = 1010, // le bas du toit (la gouttière)
    NX = 900, // le nounours
    SX = 1190, // la souris
    tOh = cue("a-1", "Oh"),
    tFilante = cue("a-1", "filante"),
    tVoeu = cue("a-1", "vœu"),
    VOEU = COUPE.VOEU,
    OU = COUPE.OU,
    tTombee = cue("a-1", "tombée"),
    G = T("g"),
    B0 = COUPE.TOIT,
    tNulle = cue("b-1", "Nulle"),
    tMeme = cue("b-1", "même"),
    QUOI = COUPE.QUOI,
    B1 = COUPE.SOLEIL,
    // le trait de lumière
    C0 = COUPE.TRAIT,
    tTrait = cue("c-6", "trait"),
    tBrille = cue("c-6", "brille"),
    C1 = COUPE.EVAPORE,
    F0 = COUPE.FINI,
    tSeconde = cue("c-7", "seconde"),
    D0 = COUPE.DOU,
    D1 = COUPE.COMETE,
    // la poussière fine
    E0 = COUPE.FINE,
    tFine = cue("e-6", "fine"),
    tPartout = cue("e-6", "partout"),
    tBruit = cue("e-6", "bruit"),
    E1 = COUPE.PARIS,
    M0 = COUPE.MONTOIT,
    tToit = cue("e-7", "toit"),
    tGrains = cue("e-8", "grains"),
    // la fin
    Z0 = COUPE.FIN,
    tCompte = cue("z-1", "compte"),
    tDepend = cue("z-2", "dépend"),
    tBrique = cue("z-3", "brique"),
    tJamais = cue("z-3", "jamais"),
    tBesoin = cue("z-4", "besoin"),
    tRanger = cue("z-4", "ranger"),
    tZut = cue("z-5", "Zut"),
    tRobot = cue("z-5", "robot"),
    TOT = SCHED.total;
  // ---------- le ciel de nuit ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1600, 4400, 3600),
    fill: CIEL,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(960, 1100, 2200, 900, "#3a4a9a", { layer: "sky", a: 0.5 });
  lueur(1500, 150, 520, 420, "#8fa4e8", { layer: "sky", a: 0.4 });
  semis(-400, -700, 2400, 900, 90, { layer: "sky", r: 9 });
  // la Voie lactée : une traînée de petits points
  for (let k = 0; k < 60; k++)
    P({
      layer: "sky",
      pts: oval(
        -200 + k * 42 + 40 * rnd(k),
        380 - k * 9 + 130 * (rnd(k * 3) - 0.5),
        3 + 3 * rnd(k * 5),
        3 + 3 * rnd(k * 5),
        8,
      ),
      smooth: true,
      fill: "#c7d2ff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.55,
    });
  // la lune
  P({
    layer: "sky",
    pts: lunePts(1560, 170, 78, 40, -22, 70),
    fill: "#fbf3cf",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // ---------- les étoiles filantes ----------
  filante(260, 70, 1320, 460, tOh - 0.95, 1.4, { layer: "sky", len: 400, r: 27 }); // celle de l'accroche
  sfx(tOh - 0.93, "chime", 0.34);
  // le trait de lumière, au ralenti (« c'est de l'air qui brille ? »)
  filante(300, 60, 1500, 400, C0 + 0.2, tBrille - C0 + 0.2, {
    layer: "sky",
    len: 520,
    r: 26,
    reste: 0.1,
  });
  // la traînée qui reste, puis s'efface (« tout est fini en une seconde »)
  P({
    layer: "sky",
    pts: [
      [760, 180],
      [1500, 388],
      [1500, 412],
    ],
    fill: "#fff3c0",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    flow: true,
    show: (t) => t > F0 - 0.2 && t < tSeconde + 0.6,
    anim: (t) => ({ a: 0.85 * (1 - E(t, F0 + 0.2, tSeconde + 0.5)) }),
  });
  lueur(1500, 400, 120, 120, "#fff6c8", {
    layer: "sky",
    a: 0.9,
    flow: true,
    show: (t) => t > F0 - 0.2 && t < F0 + 0.9,
    anim: (t) => ({ s: 1 - 0.9 * E(t, F0, F0 + 0.8) }),
  });
  // celle de la fin (« j'aurais dû demander un robot »)
  filante(1700, 80, 700, 380, tRobot + 0.9, 0.9, { layer: "sky", len: 300, r: 20 });
  sfx(tRobot + 0.9, "chime", 0.34);
  // ---------- au loin : les collines, le village endormi ----------
  P({
    layer: "far",
    pts: band(-800, 3000, 900, 1500, 3, 50, 300),
    smooth: true,
    fill: "#1a2248",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (let k = 0; k < 9; k++) {
    const hx = -500 + k * 380 + 100 * rnd(k),
      hw = 120 + 60 * rnd(k * 3),
      hh = 90 + 50 * rnd(k * 5);
    P({
      layer: "far",
      pts: [
        [hx, 960],
        [hx, 960 - hh],
        [hx + hw / 2, 960 - hh - 60],
        [hx + hw, 960 - hh],
        [hx + hw, 960],
      ],
      fill: "#10173a",
      stock: "none",
      lift: 2,
      jmp: 0,
      over: (w, h) =>
        k % 2
          ? `<rect x="${w * 0.36}" y="${h * 0.56}" width="${w * 0.22}" height="${h * 0.2}" fill="#ffd590" opacity=".85"/>`
          : "",
    });
  }
  // ---------- la maison : le mur, la fenêtre de la chambre (allumée), le toit ----------
  P({
    pts: rect(260, BORD + 10, 1480, 800, 3, 2),
    fill: "#3a3f66",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".2"/>`,
  });
  // la fenêtre de la chambre : on y voit les briques qui traînent
  const WX = 760,
    WY = BORD + 150,
    fb = fenetre(WX, WY, 480, 380, { sky: "#ffd590" });
  lueur(WX + 240, WY + 190, 620, 520, "#ffcf8a", { a: 0.5 });
  P({
    into: fb,
    pts: rect(WX, WY + 290, 480, 100),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 0,
    jmp: 0,
  });
  [
    [WX + 80, 70, "#d9503f", 6],
    [WX + 190, 90, "#3d7fb8", -8],
    [WX + 300, 76, "#e0a23a", 0],
    [WX + 400, 84, "#5f9a4c", 10],
    [WX + 240, 60, "#e86a8a", -4],
  ].forEach(([x, w, c, r], k) =>
    brique(x, WY + 300 - (k === 4 ? 36 : 0), w, c, {
      n: 2,
      rot: r,
      lift: 2,
      layer: undefined,
      into: fb,
    }),
  );
  // la brique rouge, celle de l'épisode précédent : elle regarde par la fenêtre
  brique(WX + 330, WY + 264, 80, "#e0473a", {
    n: 3,
    h: 32,
    lift: 2,
    into: fb,
    over: (w, h) =>
      `<circle cx="${w * 0.34}" cy="${h * 0.44}" r="6.5" fill="#fff"/><circle cx="${w * 0.66}" cy="${h * 0.44}" r="6.5" fill="#fff"/><circle cx="${w * 0.36}" cy="${h * 0.4}" r="3.2" fill="${INK}"/><circle cx="${w * 0.68}" cy="${h * 0.4}" r="3.2" fill="${INK}"/>`,
  });
  // le toit : un grand pan de tuiles
  P({
    pts: [
      [140, BORD],
      [400, FAITE],
      [1600, FAITE],
      [1860, BORD],
    ],
    fill: "#7a4a52",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      // les rangées de tuiles
      Array.from({ length: 9 }, (_, j) =>
        Array.from(
          { length: 26 },
          (_, i) =>
            `<path d="M${f1(i * 70 + (j % 2) * 35 - 30)} ${f1(j * 42)}q35 26 70 0" stroke="#5a3440" stroke-width="5" fill="none" opacity=".7"/>`,
        ).join(""),
      ).join(""),
  });
  // le faîte, la cheminée, l'antenne
  P({
    pts: rrect(380, FAITE - 16, 1240, 30, 12, 3),
    fill: "#5a3440",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  P({
    pts: rect(1420, FAITE - 190, 110, 230, 3, 2),
    fill: "#8a5a52",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: dots("p-briques", 0.35),
  });
  P({
    pts: rect(1404, FAITE - 210, 142, 30, 3, 2),
    fill: "#5a3440",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // un filet de fumée
  for (let k = 0; k < 4; k++)
    P({
      pts: blob(1476, FAITE - 240, 30, 24, 9, k, 0.2),
      smooth: true,
      fill: "#8a93c8",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.5,
      pivot: [1476, FAITE - 240],
      flow: true,
      anim: (t) => {
        const u = (((t * 0.22 + k / 4) % 1) + 1) % 1;
        return { x: 70 * u + 16 * Math.sin(u * 7), y: -260 * u, s: 0.6 + 1.3 * u, a: 1 - u };
      },
    });
  P({
    pts: rect(560, FAITE - 240, 10, 240, 2, 1),
    fill: "#2a2f55",
    stock: "none",
    lift: 3,
    jmp: 0,
  });
  for (const [dy, w] of [
    [0, 150],
    [44, 110],
    [84, 70],
  ])
    P({
      pts: rect(565 - w / 2, FAITE - 236 + dy, w, 8, 2, 1),
      fill: "#2a2f55",
      stock: "none",
      lift: 3,
      jmp: 0,
    });
  // la gouttière et son tuyau
  P({
    pts: rrect(110, BORD - 6, 1780, 40, 16, 3),
    fill: "#8a94a8",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(1790, BORD + 26, 40, 800, 3, 1),
    fill: "#7a8498",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // ---------- la poussière très fine qui se pose partout, sans bruit ----------
  for (let k = 0; k < 70; k++) {
    const px = 200 + rnd(k * 3 + 1) * 1600,
      t0 = E0 + 0.2 + rnd(k * 7 + 2) * 3.4,
      fin = FAITE - 8 + (rnd(k * 5) < 0.4 ? 0 : 60 + 300 * rnd(k * 11)),
      dur = 2.2 + rnd(k) * 1.2;
    P({
      pts: starPts(px, 0, 11, 4.5, 4, k),
      fill: k % 3 ? "#fff6c8" : "#ffd98a",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [px, 0],
      flow: true,
      show: (t) => t > t0 && t < M0 + 6,
      anim: (t) => {
        const u = lin(t, t0, t0 + dur);
        return {
          y: lerp(120, fin, u),
          x: 26 * Math.sin(u * 5 + k),
          s: 0.7 + 0.5 * Math.abs(Math.sin(t * 4 + k)),
          r: 90 * u,
        };
      },
    });
  }
  // ---------- le nounours, sur le faîte ----------
  nounours(NX, FAITE + 10, {
    s: 1.5,
    visage: (t) =>
      t < tOh - 0.1
        ? 0
        : t < VOEU
          ? 1
          : t < OU
            ? 3 // il ferme les yeux : il fait son vœu
            : t < B0
              ? 4
              : t < tMeme
                ? 0
                : t < B1 + 1
                  ? 1
                  : t < D0
                    ? 1
                    : t < E0
                      ? 4
                      : t < Z0
                        ? 0
                        : t < tDepend
                          ? 4
                          : t < tBesoin
                            ? 0
                            : t < tZut
                              ? 4
                              : t < tRobot + 0.9
                                ? 2
                                : t < tRobot + 1.5
                                  ? 1
                                  : 3,
    bras: (t, d) =>
      t < VOEU
        ? d > 0
          ? kf(t, [
              [tOh - 0.1, 14],
              [tOh + 0.15, 150, "back"],
            ])
          : 14
        : t < OU
          ? kf(t, [
              [VOEU, -30],
              [VOEU + 0.2, -40, "io"],
            ]) // les pattes jointes sur le ventre
          : t < B0
            ? kf(t, [[OU, 140]]) // les jumelles
            : t < B1 + 1
              ? kf(t, [
                  [B0, 140],
                  [tNulle + 0.2, 20, "io"],
                  [QUOI, 20],
                  [QUOI + 0.2, 150, "back"],
                ])
              : t < E0
                ? d > 0
                  ? kf(t, [
                      [D0, 14],
                      [D0 + 0.4, 140, "back"],
                    ])
                  : 14
                : t < Z0
                  ? d > 0
                    ? 14 +
                      150 *
                        Math.abs(Math.sin((t - tPartout) * 9)) *
                        (t > tPartout - 0.1 && t < tBruit ? 1 : 0)
                    : 14
                  : kf(t, [
                      [Z0, 14],
                      [tCompte, 14],
                      [tCompte + 0.3, d > 0 ? 100 : 14, "back"],
                      [tDepend, d > 0 ? 100 : 14],
                      [tDepend + 0.3, 14],
                      [tZut, 14],
                      [tZut + 0.25, 150, "back"],
                      [tRobot, 150],
                      [tRobot + 0.4, 20],
                      [tRobot + 1.3, 20],
                      [tRobot + 1.5, -40, "io"], // vite, un autre vœu !
                    ]),
    anim: (t) => ({
      y:
        -40 * Math.max(0, wob(t, tOh - 0.05, 2.4, 4)) -
        34 * Math.max(0, wob(t, QUOI, 2.4, 4)) -
        34 * Math.max(0, wob(t, tZut, 2.4, 4)) -
        40 * Math.max(0, wob(t, tRobot + 1.0, 2.4, 4)) +
        3 * Math.sin(t * 2),
      r: 2.5 * Math.sin(t * 1.7) + (t > OU && t < B0 ? 8 * Math.sin((t - OU) * 2.2) : 0),
    }),
  });
  // ses jumelles (« elle est tombée où ? ») : il les tient à deux pattes, elles tournent avec lui
  group(
    {
      pivot: [NX, FAITE + 10],
      flow: true,
      show: (t) => t >= OU && t < tNulle + 0.2,
      anim: (t) => ({
        r: 2.5 * Math.sin(t * 1.7) + 8 * Math.sin((t - OU) * 2.2),
        y: 3 * Math.sin(t * 2),
      }),
    },
    () => {
      P({
        pts: rect(NX - 22, FAITE - 272, 44, 30, 2, 1),
        fill: "#1f2444",
        stock: "none",
        lift: 3,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          pts: rrect(NX + d * 66 - 56, FAITE - 306, 112, 104, 26, 4),
          fill: "#2a2f55",
          stock: "sugar",
          lift: 8,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="#8fd3ff"/><circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="none" stroke="#151a38" stroke-width="7"/><path d="M${w * 0.3} ${h * 0.4}q${w * 0.1} ${-h * 0.14} ${w * 0.24} ${-h * 0.1}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`,
        });
    },
  );
  signe(NX + 190, FAITE - 400, "?", { tin: tTombee, tout: G + 0.3 });
  signe(NX + 190, FAITE - 400, "?", { tin: D0 + 0.3, tout: D1 + 0.3 });
  // ---------- la souris, à côté de lui ----------
  souris(SX, FAITE + 6, {
    s: 0.95,
    peur: (t) =>
      (t > tOh - 0.1 && t < VOEU) ||
      (t > QUOI && t < B1 + 1) ||
      (t > tRobot + 0.9 && t < tRobot + 1.6),
    bras: (t, d) =>
      d > 0
        ? 14 +
          136 * E(t, tOh - 0.1, tOh + 0.15) * (1 - E(t, VOEU, VOEU + 0.3)) +
          136 * E(t, tRobot + 0.9, tRobot + 1.1)
        : 14,
    anim: (t) => ({
      y: -30 * Math.max(0, wob(t, tOh, 2.6, 4)) - 30 * Math.max(0, wob(t, tRobot + 1.0, 2.6, 4)),
      r: 3 * Math.sin(t * 2.1),
    }),
  });
  // ---------- la gouttière à la loupe (« sur mon toit ? ») : trois petits grains, qui font coucou ----------
  const LX = 1120,
    LY = BORD - 30;
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > M0 + 0.4 && t < Z0 + 0.4,
      anim: (t) => ({
        s: kf(t, [
          [M0 + 0.4, 0.1],
          [M0 + 0.7, 1.08, "out"],
          [M0 + 0.9, 1, "io"],
        ]),
        r: 3 * Math.sin(t * 2),
      }),
    },
    () => {
      // le manche, le cercle, le verre
      P({
        pts: rrect(LX + 130, LY + 130, 46, 190, 18, 3),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 8,
        jmp: 0,
        rot: -40,
        pivot: [LX + 150, LY + 140],
      });
      P({
        pts: oval(LX, LY, 214, 214, 30),
        smooth: true,
        fill: "#e6c36a",
        stock: "sugar",
        lift: 9,
        jmp: 0,
      });
      P({
        pts: oval(LX, LY, 186, 186, 30),
        smooth: true,
        fill: "#5a657a",
        stock: "roche",
        lift: 0,
        jmp: 0,
        extra: (w, h) =>
          `<rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#3a4458"/><ellipse cx="${w * 0.3}" cy="${h * 0.24}" rx="${w * 0.2}" ry="${h * 0.08}" fill="#fff" opacity=".25"/>`,
      });
      [
        [-80, 36, 44, 3],
        [10, 60, 34, 7],
        [84, 30, 40, 11],
      ].forEach(([dx, dy, r, seed], k) =>
        grain(LX + dx, LY + dy, r, {
          seed,
          lift: 3,
          fill: ["#4a4038", "#5a5048", "#3a3a40"][k],
          fill2: "#8a8078",
          visage: (t) => (t > tGrains - 0.1 ? 3 : 0),
          anim: (t) => ({
            y: -18 * Math.abs(Math.sin(t * 4 + k)) * (t > tGrains - 0.1 ? 1 : 0),
            r: 6 * Math.sin(t * 3 + k),
          }),
        }),
      );
    },
  );
  sfx(M0 + 0.45, "pop", 0.3);
  // ---------- la fin : ce à quoi pense le nounours (une bulle de nuage au-dessus de sa tête) ----------
  const BX = NX - 330,
    BY = FAITE - 520,
    pense = (t) =>
      t > tJamais - 0.3 && t < tBesoin - 0.2 ? 1 : t > tZut + 0.5 && t < tRobot + 0.9 ? 2 : 0;
  group(
    {
      pivot: [BX, BY],
      flow: true,
      show: (t) => pense(t) > 0,
      anim: (t) => ({
        s:
          1 +
          0.06 * Math.max(0, wob(t, tJamais - 0.3, 3, 5)) +
          0.06 * Math.max(0, wob(t, tZut + 0.5, 3, 5)),
        r: 2 * Math.sin(t * 1.6),
      }),
    },
    () => {
      P({
        pts: blob(BX, BY, 250, 170, 14, 6, 0.1),
        smooth: true,
        fill: "#fffdf6",
        stock: "coton",
        lift: 9,
        jmp: 0,
      });
      for (let k = 0; k < 2; k++)
        P({
          pts: oval(BX + 200 + k * 50, BY + 170 + k * 46, 30 - k * 10, 26 - k * 9, 12),
          smooth: true,
          fill: "#fffdf6",
          stock: "coton",
          lift: 8,
          jmp: 0,
        });
      // 1) la brique, barrée
      group({ pivot: [BX, BY], show: (t) => pense(t) === 1 }, () => {
        brique(BX, BY + 50, 170, "#e0473a", {
          n: 3,
          h: 70,
          lift: 3,
          over: (w, h) =>
            `<circle cx="${w * 0.34}" cy="${h * 0.44}" r="13" fill="#fff"/><circle cx="${w * 0.66}" cy="${h * 0.44}" r="13" fill="#fff"/><circle cx="${w * 0.34}" cy="${h * 0.46}" r="6.5" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.46}" r="6.5" fill="${INK}"/><circle cx="${w * 0.5}" cy="${h * 0.76}" r="5" fill="${INK}"/>`,
        });
        interdit(BX, BY, 130, { tin: tBrique - 0.15, snd: "pop" });
      });
      // 2) le robot qui range
      group({ pivot: [BX, BY], show: (t) => pense(t) === 2 }, () => {
        P({
          pts: rrect(BX - 60, BY - 30, 120, 120, 18, 4),
          fill: "#9fb6c8",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: rrect(BX - 50, BY - 120, 100, 84, 18, 4),
          fill: "#c9d6e0",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.32}" cy="${h * 0.44}" r="12" fill="${JAUNE}"/><circle cx="${w * 0.68}" cy="${h * 0.44}" r="12" fill="${JAUNE}"/><rect x="${w * 0.28}" y="${h * 0.7}" width="${w * 0.44}" height="8" rx="4" fill="${INK}"/>`,
        });
        P({
          pts: rect(BX - 4, BY - 150, 8, 34, 2, 1),
          fill: "#5a657a",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
        P({
          pts: oval(BX, BY - 156, 12, 12, 10),
          smooth: true,
          fill: ROUGE,
          stock: "sugar",
          lift: 3,
          jmp: 0,
          flow: true,
          anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * 12) }),
        });
        // ses bras : il tient une brique
        for (const d of [-1, 1])
          P({
            pts: rrect(BX + d * 76 - 12, BY - 10, 24, 80, 10, 3),
            fill: "#5a657a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            pivot: [BX + d * 76, BY - 4],
            flow: true,
            anim: (t) => ({ r: -d * (50 + 20 * Math.sin(t * 6)) }),
          });
        brique(BX + 150, BY + 20, 70, "#3d7fb8", {
          n: 2,
          lift: 3,
          anim: (t) => ({ y: -20 * Math.abs(Math.sin(t * 6)) }),
        });
      });
    },
  );
  sfx(tJamais - 0.3, "pop", 0.3);
  sfx(tZut + 0.5, "pop", 0.3);
  // ---------- la caméra ----------
  S.cam = camKeys([
    // l'accroche : le ciel, l'étoile filante, puis les deux amis sur le toit
    [0, { x: 900, y: 330, z: 1.0 }],
    [tOh - 0.3, { x: 920, y: 340, z: 1.04 }, "lin"],
    [tFilante + 0.4, { x: 1000, y: 470, z: 1.1 }, "io"],
    [VOEU - 0.02, { x: 1010, y: 480, z: 1.12 }, "lin"],
    [VOEU, { x: NX + 20, y: FAITE - 220, z: 2.3 }, "hold"],
    [OU - 0.02, { x: NX + 20, y: FAITE - 225, z: 2.5 }, "lin"],
    [OU, { x: NX + 130, y: FAITE - 230, z: 1.5 }, "hold"],
    [G + 0.3, { x: NX + 140, y: FAITE - 240, z: 1.6 }, "lin"],
    // b-1, b-2
    [B0 - 0.3, { x: NX + 120, y: FAITE - 200, z: 1.4 }, "hold"],
    [QUOI - 0.02, { x: NX + 130, y: FAITE - 200, z: 1.48 }, "lin"],
    [QUOI, { x: NX + 30, y: FAITE - 230, z: 2.4 }, "hold"],
    [B1 + 0.3, { x: NX + 30, y: FAITE - 235, z: 2.6 }, "lin"],
    // le trait de lumière : on regarde le ciel
    [C0 - 0.3, { x: 860, y: 240, z: 1.15 }, "hold"],
    [C1 + 0.3, { x: 960, y: 250, z: 1.22 }, "lin"],
    [F0 - 0.3, { x: 1040, y: 280, z: 1.3 }, "hold"],
    [tSeconde + 0.6, { x: 1000, y: 380, z: 1.05 }, "io"],
    [D0, { x: 1000, y: 390, z: 1.05 }, "lin"],
    // « il venait d'où ? »
    [D0 + 0.5, { x: NX + 100, y: FAITE - 260, z: 1.5 }, "io"],
    [D1 + 0.3, { x: NX + 100, y: FAITE - 270, z: 1.56 }, "lin"],
    // la poussière qui se pose
    [E0 - 0.3, { x: 980, y: 520, z: 0.9 }, "hold"],
    [tPartout, { x: 990, y: 560, z: 1.0 }, "lin"],
    [tBruit + 0.3, { x: NX + 60, y: FAITE - 160, z: 1.7 }, "io"],
    [E1 + 0.3, { x: NX + 60, y: FAITE - 160, z: 1.76 }, "lin"],
    // la gouttière, à la loupe
    [M0 - 0.3, { x: 1000, y: 700, z: 1.0 }, "hold"],
    [M0 + 0.5, { x: 1030, y: 760, z: 1.1 }, "io"],
    [tGrains - 0.2, { x: LX, y: LY + 30, z: 1.9 }, "io"],
    [Z0 - 0.02, { x: LX, y: LY + 30, z: 2.0 }, "lin"],
    // la fin
    [Z0, { x: NX + 100, y: FAITE - 220, z: 1.5 }, "hold"],
    [tJamais - 0.4, { x: NX + 100, y: FAITE - 230, z: 1.56 }, "lin"],
    [tJamais, { x: NX - 120, y: FAITE - 340, z: 1.25 }, "io"],
    [tBesoin - 0.2, { x: NX - 120, y: FAITE - 340, z: 1.3 }, "lin"],
    [tRanger, { x: WX + 240, y: WY + 120, z: 1.5 }, "io"],
    [tZut - 0.1, { x: WX + 240, y: WY + 130, z: 1.6 }, "lin"],
    [tZut + 0.6, { x: NX - 100, y: FAITE - 330, z: 1.25 }, "io"],
    [tRobot + 0.8, { x: NX - 100, y: FAITE - 330, z: 1.3 }, "lin"],
    [tRobot + 1.4, { x: 960, y: 360, z: 1.0 }, "io"],
    [TOT, { x: 980, y: 340, z: 1.08 }, "lin"],
  ]);
  S.jump = jumpAt([
    [tOh - 0.05, 0.4],
    [QUOI + 0.02, 0.4],
  ]);
  S.ones = (t) => (t > tOh - 0.4 && t < tOh + 1) || (t > tRobot + 0.8 && t < tRobot + 2);
}
