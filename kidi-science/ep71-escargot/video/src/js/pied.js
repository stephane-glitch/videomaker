/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor B : le bureau de Zoé vu de dessus ; sur une grande feuille, l'escargot et son pied =====
{
  const S = set(
    "B",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const B0 = COUPE.PLANCHE,
    tPied = cue("b-1", "pied"),
    tSeul = cue("b-1", "seul"),
    tLarge = cue("b-1", "large"),
    tPlat = cue("b-1", "plat"),
    tDessous = cue("b-1", "dessous"),
    tCorps = cue("b-1", "corps"),
    tOrteils = cue("b-2", "orteils"),
    tSans = cue("b-3", "Sans"),
    tMuscles = cue("b-3", "muscles"),
    X = 900,
    GY = 500, // la ligne du sol, sur la feuille
    K = 1.25,
    SY = 740; // le milieu de la semelle, dessinée dessous
  // le plateau du bureau
  P({
    pts: rect(-900, -900, 3700, 2700),
    fill: "#b5824a",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".55"/>`,
  });
  lueur(700, 300, 1500, 900, "#fff2cf", { a: 0.4 });
  // un cahier ouvert qui dépasse, en haut à gauche
  P({
    pts: rect(-160, -220, 520, 420, 5, 3),
    fill: "#3d7fb8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -12,
  });
  P({
    pts: rect(-140, -200, 480, 380, 7, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    rot: -12,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".6"/>`,
  });
  // la grande feuille
  P({
    pts: rect(330, 70, 1260, 940, 4, 4),
    fill: "#fbf6e6",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -1.2,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".35"/>`,
  });
  tape(480, 62, -6);
  tape(1440, 58, 5);
  // le sol, sur la feuille : une bande d'herbe en papier
  P({
    pts: band(470, 1450, GY + 2, GY + 44, 4, 4, 70),
    fill: "#8fbf62",
    stock: "roche",
    lift: 2,
    jmp: 0,
  });
  // l'escargot, de profil
  escargot(X, GY, {
    s: K,
    anim: (t) => ({
      y: -10 * Math.abs(wob(t, B0 + 0.15, 3, 5)),
      sy: 1 + 0.05 * wob(t, tMuscles, 4, 5),
    }),
    flaire: (t) => E(t, tOrteils, tOrteils + 0.3) * (1 - E(t, tSans, tSans + 0.4)),
  });
  // son pied, souligné en orange
  P({
    pts: [
      [X - 226 * K, GY + 2],
      [X - 190 * K, GY - 22 * K],
      [X - 60 * K, GY - 30 * K],
      [X + 100 * K, GY - 30 * K],
      [X + 200 * K, GY - 22 * K],
      [X + 186 * K, GY + 2],
    ],
    smooth: true,
    fill: "#f2803e",
    alpha: 0.9,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    tin: tPied - 0.2,
    tout: tDessous - 0.1,
    from: [0, 40, 0],
    to: [0, 60, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 9) }),
  });
  // ----- dessous, la même bête vue par-dessous : la semelle, large et plate -----
  // les pointillés qui relient les deux dessins
  for (const dx of [-226 * K, 190 * K])
    P({
      pts: rect(X + dx - 3, GY + 60, 6, SY - GY - 150),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: tLarge - 0.25,
      snd: false,
      from: [0, -30, 0],
      free: `<path d="M${X + dx} ${GY + 60}V${SY - 96}" stroke="#7a6a55" stroke-width="5" stroke-dasharray="14 12" fill="none"/>`,
    });
  group(
    {
      pivot: [X - 20, SY],
      flow: true,
      show: (t) => t > tLarge - 0.3,
      anim: (t) => ({
        y: -200 * (1 - E(t, tLarge - 0.3, tLarge + 0.1)),
        a: E(t, tLarge - 0.3, tLarge - 0.1),
        sy:
          1 +
          0.1 * wob(t, tLarge + 0.1, 3.5, 6) +
          0.06 * Math.sin(t * 10) * E(t, tMuscles - 0.1, tMuscles + 0.2),
        sx: 1 + 0.04 * Math.sin(t * 10 + 2) * E(t, tMuscles - 0.1, tMuscles + 0.2),
      }),
    },
    () => {
      const Q = (dx, dy) => [X - 20 - dy * 1.24, SY + dx * 1.05],
        forme = (e) =>
          [
            [0, -222],
            [46, -212],
            [80, -168],
            [90, -70],
            [84, 50],
            [62, 150],
            [30, 222],
            [0, 250],
            [-30, 222],
            [-62, 150],
            [-84, 50],
            [-90, -70],
            [-80, -168],
            [-46, -212],
          ].map(([dx, dy]) => Q(dx * e, dy * e));
      P({ pts: forme(1), smooth: true, fill: CORPS2, stock: "coton", lift: 4, jmp: 0 });
      P({ pts: forme(0.86), smooth: true, fill: SOLE, stock: "coton", lift: 1, jmp: 0 });
      P({
        pts: forme(0.84),
        smooth: true,
        fill: "#e89a7a",
        stock: "coton",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ a: 0.9 * E(t, tMuscles - 0.25, tMuscles + 0.1) }),
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-muscle)" opacity=".8"/>`,
      });
      P({
        pts: oval(...Q(0, -176), 12, 22, 10),
        smooth: true,
        fill: "#b9814a",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
    },
  );
  // large : une double flèche ; plat : un niveau à bulle
  for (const e of [-1, 1])
    P({
      pts: arrowPts(X - 20 + e * 60, SY + 150, 230, e > 0 ? 0 : 180, 22),
      fill: "#2c7fb8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tLarge - 0.05,
      tout: tPlat + 0.5,
      from: [-e * 120, 0, 0],
      snd: e > 0 ? "pop" : false,
      flow: true,
      anim: (t) => ({ x: e * 12 * Math.sin(t * 8) }),
    });
  group(
    {
      pivot: [X - 20, SY - 150],
      flow: true,
      show: (t) => t > tPlat - 0.2 && t < tOrteils - 0.2,
      anim: (t) => ({
        y:
          -260 * (1 - E(t, tPlat - 0.2, tPlat + 0.05)) - 400 * E(t, tOrteils - 0.6, tOrteils - 0.2),
        r: 5 * wob(t, tPlat + 0.05, 3, 5),
      }),
    },
    () => {
      P({
        pts: rrect(X - 200, SY - 176, 360, 52, 12, 3),
        fill: "#f2b134",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(X - 90, SY - 166, 140, 32, 16, 3),
        fill: "#d8f0c0",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
      P({
        pts: oval(X - 20, SY - 150, 20, 12, 10),
        smooth: true,
        fill: "#ffffff",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: 26 * wob(t, tPlat + 0.05, 2.4, 3.2) }),
      });
    },
  );
  sfx(tPlat, "tic", 0.3);
  // ----- le bazar du bureau : crayons, gomme, loupe, pot de colle -----
  [
    ["#e0473a", 120, 640, 62],
    ["#2c7fb8", 170, 700, 71],
    ["#5f9a4c", 60, 760, 55],
  ].forEach(([c, x, y, r], i) =>
    group({ pivot: [x, y], anim: () => ({ r }) }, () => {
      P({ pts: rect(x - 150, y - 13, 260, 26, i, 1), fill: c, stock: "sugar", lift: 5, jmp: 0 });
      P({
        pts: [
          [x + 110, y - 13],
          [x + 160, y],
          [x + 110, y + 13],
        ],
        fill: "#e9c99a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w - 16} ${h / 2 - 5}L${w} ${h / 2}L${w - 16} ${h / 2 + 5}Z" fill="${c}"/>`,
      });
    }),
  );
  P({
    pts: rrect(1640, 760, 150, 90, 18, 3),
    fill: "#f0a8c0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    rot: 18,
    extra: (w, h) => `<rect width="${w * 0.36}" height="${h}" fill="#5a8fd0"/>`,
  });
  // la loupe
  P({
    pts: rrect(1660, 300, 40, 240, 16, 3),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -28,
    pivot: [1680, 300],
  });
  P({ pts: bague(1700, 210, 120, 26), fill: "#3a3a44", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: oval(1700, 210, 96, 96, 30),
    smooth: true,
    fill: "#dff3fb",
    alpha: 0.55,
    stock: "none",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.5}A${w * 0.3} ${h * 0.3} 0 0 1 ${w * 0.5} ${h * 0.2}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  });
  // ----- « un pied sans orteils ? » : la patte du nounours pousse la carte d'un pied avec ses orteils -----
  const pousse = (t) => E(t, tOrteils - 0.55, tOrteils - 0.1),
    repart = (t) => E(t, tMuscles - 0.5, tMuscles - 0.1);
  group(
    {
      pivot: [1500, 700],
      flow: true,
      show: (t) => t > tOrteils - 0.6,
      anim: (t) => ({
        x: 700 * (1 - pousse(t)) + 900 * repart(t),
        r: 5 + 4 * wob(t, tOrteils - 0.1, 3, 5) + 10 * repart(t),
      }),
    },
    () => {
      P({
        pts: rect(1300, 530, 340, 380, 6, 3),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        over: (W, H) =>
          `<path d="M${W * 0.36} ${H * 0.93}C${W * 0.2} ${H * 0.8} ${W * 0.3} ${H * 0.62} ${W * 0.26} ${H * 0.5}C${W * 0.2} ${H * 0.36} ${W * 0.34} ${H * 0.3} ${W * 0.5} ${H * 0.31}C${W * 0.7} ${H * 0.32} ${W * 0.8} ${H * 0.42} ${W * 0.74} ${H * 0.58}C${W * 0.7} ${H * 0.72} ${W * 0.72} ${H * 0.86} ${W * 0.6} ${H * 0.93}C${W * 0.52} ${H * 0.97} ${W * 0.42} ${H * 0.97} ${W * 0.36} ${H * 0.93}Z" fill="#f3c9a8"/>` +
          [
            [0.3, 0.2, 30],
            [0.45, 0.17, 22],
            [0.57, 0.19, 20],
            [0.67, 0.23, 18],
            [0.76, 0.29, 16],
          ]
            .map(([u, v, r]) => `<circle cx="${W * u}" cy="${H * v}" r="${r}" fill="#f3c9a8"/>`)
            .join(""),
      });
      // « sans orteils » : la croix rouge
      P({
        pts: rect(1340, 566, 260, 110),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        tin: tSans + 0.1,
        snd: "pop",
        from: [0, 0, 0],
        free: `<path d="M1372 566L1590 668M1590 566L1372 668" stroke="#d9482f" stroke-width="20" stroke-linecap="round"/>`,
      });
    },
  );
  // la patte du nounours qui pousse la carte
  group(
    {
      pivot: [1900, 760],
      flow: true,
      show: (t) => t > tOrteils - 0.6 && t < tOrteils + 1.2,
      anim: (t) => ({
        x: 700 * (1 - pousse(t)) + 600 * E(t, tOrteils + 0.2, tOrteils + 0.8),
        y: 20 * Math.sin(t * 5),
      }),
    },
    () => {
      P({
        pts: rrect(1690, 690, 420, 150, 70, 5),
        fill: "#a8743f",
        stock: "kraft",
        lift: 12,
        jmp: 0,
      });
      P({
        pts: oval(1730, 765, 34, 40, 12),
        smooth: true,
        fill: "#d9a86c",
        stock: "kraft",
        lift: 0,
        jmp: 0,
      });
    },
  );
  sfx(tOrteils - 0.5, "whoosh", 0.2);
  // les muscles : des petits traits de force autour de la semelle
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    P({
      pts: rrect(X - 20 + Math.cos(a) * 380 - 26, SY + Math.sin(a) * 170 - 6, 52, 12, 6, 2),
      fill: "#e0473a",
      stock: "none",
      lift: 0,
      jmp: 0,
      rot: (a * 180) / Math.PI,
      tin: tMuscles - 0.1 + (i % 3) * 0.05,
      snd: false,
      from: [-Math.cos(a) * 60, -Math.sin(a) * 60, 0],
      flow: true,
      anim: (t) => ({ a: 0.5 + 0.5 * Math.sin(t * 14 + i) }),
    });
  }
  sfx(tMuscles - 0.1, "boing", 0.3);
  label(130, 90, "LE PIED", { tin: tPied - 0.1, tout: tSeul - 0.2 });
  carteTxt(1400, 80, 400, 190, "UN SEUL !", {
    tin: tSeul - 0.05,
    tout: tLarge - 0.2,
    rot: 4,
    from: [80, -60, 10],
    fs: 72,
    ty: 0.66,
    ink: "#d9482f",
  });
  label(130, 90, "PLEIN DE MUSCLES", { tin: tMuscles - 0.15, tout: COUPE.DESSOUS - 0.1 });
  S.cam = camKeys([
    [B0 - 0.2, { x: 930, y: 500, z: 1.12 }],
    [tPied - 0.2, { x: 940, y: 480, z: 1.16 }, "lin"],
    [tPied + 0.25, { x: 900, y: 420, z: 1.62 }, "io"],
    [tLarge - 0.4, { x: 920, y: 410, z: 1.68 }, "lin"],
    [tLarge + 0.1, { x: 890, y: 640, z: 1.34 }, "io"],
    [tDessous, { x: 890, y: 660, z: 1.38 }, "lin"],
    [tDessous + 0.5, { x: 880, y: 740, z: 1.7 }, "io"],
    [tOrteils - 0.6, { x: 880, y: 745, z: 1.74 }, "lin"],
    [tOrteils - 0.1, { x: 1120, y: 700, z: 1.4 }, "io"],
    [tSans, { x: 1140, y: 700, z: 1.44 }, "lin"],
    [tMuscles - 0.2, { x: 900, y: 700, z: 1.5 }, "io"],
    [COUPE.DESSOUS + 0.3, { x: 890, y: 720, z: 1.62 }, "lin"],
  ]);
}
// ===== Décor P : le pied par-dessous, de très près, à travers la vitre =====
{
  const S = set(
    "P",
    [
      ["far", 0.3, 7],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const P0 = COUPE.DESSOUS,
    tVagues = cue("b-3", "vagues"),
    tCourent = cue("b-3", "courent"),
    tArriere = cue("b-3", "l'arrière"),
    tAvant = cue("b-3", "l'avant"),
    tChaque = cue("b-3", "Chaque"),
    tPousse = cue("b-3", "pousse"),
    tPetit = cue("b-3", "petit"),
    tZ = cue("b-5", "vagues"),
    CX = 900,
    CY = 560,
    K = 2.5,
    F = 0.5; // vagues par seconde et par bande : une vague arrive à la tête tous les 1/(F × 6) s
  // derrière la vitre : le jardin, flou
  P({
    layer: "far",
    pts: rect(-1200, -900, 4400, 2700),
    fill: "#c3d6e2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    layer: "far",
    pts: blob(500, 500, 700, 420, 14, 3, 0.16),
    smooth: true,
    fill: "#5d8a4a",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    layer: "far",
    pts: blob(1900, 420, 620, 380, 14, 8, 0.16),
    smooth: true,
    fill: "#6b9a52",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    layer: "far",
    pts: band(-1200, 3200, 760, 1900, 3, 30, 300),
    fill: "#8fbf62",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(960, 260, 1500, 700, "#ffffff", { a: 0.5 });
  // chaque vague qui arrive à la tête fait avancer tout l'escargot d'un petit pas
  const pas = (t) => {
    const n = Math.max(0, t - tChaque + 0.25) * F * 6,
      k = Math.floor(n);
    return (k + E(n - k, 0.55, 1)) * 34;
  };
  // la trace de bave, derrière lui (à gauche)
  P({
    pts: band(-1500, 760, CY - 176, CY + 176, 5, 16, 130),
    smooth: true,
    fill: BAVE,
    alpha: 0.42,
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.6,
    flow: true,
    anim: (t) => ({ x: pas(t) - 190 }),
    extra: (w, h) =>
      Array.from(
        { length: 14 },
        (_, k) =>
          `<ellipse cx="${w * (0.2 + k * 0.055)}" cy="${h * (0.25 + 0.5 * rnd(k))}" rx="44" ry="11" fill="#fff" opacity=".7"/>`,
      ).join(""),
  });
  dessous(CX, CY, K, {
    horiz: true,
    rouge: true,
    phase: (t) => (t - tArriere + 0.2) * F - 0.02,
    anim: (t) => ({ x: pas(t) }),
  });
  // les gouttes sur la vitre (elles ne bougent pas : c'est l'escargot qui avance) et deux reflets
  for (let i = 0; i < 18; i++)
    P({
      pts: gouttePts(-100 + rnd(i * 3 + 1) * 2200, 40 + rnd(i * 7 + 2) * 1000, 12 + (i % 3) * 6),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.6,
      stock: "none",
      lift: 0,
      jmp: 0,
    });
  for (const [dx, w] of [
    [200, 150],
    [460, 50],
  ])
    P({
      pts: [
        [dx + 500, -200],
        [dx + 500 + w, -200],
        [dx + w - 200, 1300],
        [dx - 200, 1300],
      ],
      fill: "#ffffff",
      alpha: 0.11,
      stock: "none",
      lift: 0,
      jmp: 0,
    });
  // le repère : un petit trait collé sur la vitre, pour voir qu'il avance
  P({
    pts: rect(CX + 222 * K + 46, CY - 240, 14, 480, 3, 2),
    fill: "#e0473a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    tin: tChaque - 0.2,
    from: [0, -80, 0],
    snd: "pop",
  });
  // de l'arrière vers l'avant : la grande flèche
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(420, 960, 1080, 0, 46),
    fill: "#e0473a",
    stock: "sugar",
    lift: 6,
    tin: tArriere - 0.15,
    tout: tChaque - 0.1,
    from: [-240, 0, 0],
    to: [200, 0, 0],
    snd: "pop",
  });
  // un petit « hop » à chaque pas
  for (let k = 0; k < 4; k++) sfx(tChaque - 0.25 + (k + 0.8) / (F * 6), "tic", 0.3);
  label(130, 90, "DES VAGUES", { tin: tVagues - 0.1, tout: tArriere - 0.4 });
  pointInt(1640, 240, { layer: "hud", tin: tZ - 0.1, tout: COUPE.SERPENT });
  S.cam = camKeys([
    [P0 - 0.2, { x: 940, y: 540, z: 0.92 }],
    [tVagues, { x: 950, y: 545, z: 0.98 }, "lin"],
    [tVagues + 0.5, { x: 800, y: 560, z: 1.34 }, "io"],
    [tArriere - 0.2, { x: 760, y: 560, z: 1.4 }, "lin"],
    [tArriere + 0.1, { x: 520, y: 570, z: 1.6 }, "io"],
    [tAvant + 0.5, { x: 1330, y: 560, z: 1.6 }, "lin"],
    [tChaque + 0.1, { x: 1380, y: 550, z: 1.5 }, "io"],
    [tPetit + 0.4, { x: 1470, y: 545, z: 1.72 }, "lin"],
    [tZ, { x: 1000, y: 540, z: 0.95 }, "io"],
    [COUPE.SERPENT + 0.3, { x: 1010, y: 540, z: 1.0 }, "lin"],
  ]);
}
