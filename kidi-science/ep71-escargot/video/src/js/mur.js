/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor M : 1) le mur de la maison et le dessous du toit  2) l'établi et la lame de rasoir =====
{
  const S = set(
    "M",
    [
      ["far", 0.3, 5],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const M0 = COUPE.MUR,
    GY = 1500, // le sol du jardin
    WXm = 1200, // la face du mur
    TY = 200, // le dessous du toit
    tGrimpe = cue("c-7", "grimpe"),
    tMurs = cue("c-7", "murs"),
    tMarche = cue("c-7", "marche"),
    tPlafond = cue("c-7", "plafond"),
    tPasse = cue("c-7", "passe"),
    tLame = cue("c-7", "lame"),
    tRasoir = cue("c-7", "rasoir"),
    tSans = cue("c-7", "sans"),
    tCouper = cue("c-7", "couper"),
    FIN = COUPE.SEC;
  // ----- le fond : le ciel, les collines, des arbres -----
  P({
    layer: "far",
    pts: rect(-1500, -1500, 5000, 4200),
    fill: "#cfe6f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  P({
    layer: "far",
    pts: band(-1500, 3500, 1000, 3000, 4, 60, 300),
    fill: "#9cc978",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  for (const [x, y, r, c] of [
    [200, 900, 300, "#6b9a52"],
    [800, 1000, 240, "#5d8a4a"],
    [-300, 1050, 260, "#5d8a4a"],
  ])
    P({
      layer: "far",
      pts: blob(x, y, r, r * 1.1, 14, x, 0.12),
      smooth: true,
      fill: c,
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.4,
    });
  cloud(300, 300, 260, { drift: 8, wrap: 2400 });
  cloud(-200, 620, 200, { drift: 5, wrap: 2400 });
  // ----- le jardin au pied du mur : l'herbe, des pots, l'arrosoir -----
  P({
    pts: band(-900, 3000, GY, 2300, 5, 8, 150),
    fill: "#86b85c",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 16; i++) {
    const x = -300 + i * 100 + 50 * rnd(i * 3);
    P({
      pts: [
        [x - 14, GY + 6],
        [x + 24 * (rnd(i) - 0.5), GY - 60 - 70 * rnd(i * 7 + 1)],
        [x + 14, GY + 6],
      ],
      fill: i % 2 ? "#6fa34c" : "#5d9040",
      stock: "roche",
      lift: 1,
      jmp: 0,
      pivot: [x, GY],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.5 + i) }),
    });
  }
  // la palissade, derrière le nounours, et trois tournesols
  for (let i = 0; i < 12; i++)
    P({
      pts: [
        [-300 + i * 124, GY + 10],
        [-300 + i * 124, GY - 330 + (i % 3) * 14],
        [-300 + i * 124 + 52, GY - 380 + (i % 3) * 14],
        [-300 + i * 124 + 104, GY - 330 + (i % 3) * 14],
        [-300 + i * 124 + 104, GY + 10],
      ],
      fill: i % 2 ? "#f4ecd8" : "#ece1c6",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  P({
    pts: rect(-320, GY - 250, 1520, 34, 2, 2),
    fill: "#e2d5b4",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  for (const [x, hh] of [
    [60, 560],
    [250, 470],
    [1010, 520],
  ]) {
    P({ pts: rect(x - 9, GY - hh, 18, hh + 8), fill: "#4f8a44", stock: "roche", lift: 3, jmp: 0 });
    P({
      pts: starPts(x, GY - hh, 96, 56, 14, x),
      smooth: true,
      fill: "#f2b134",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [x, GY - hh],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.1 + x) }),
    });
    P({
      pts: oval(x, GY - hh, 44, 44, 14),
      smooth: true,
      fill: "#6f4520",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  }
  // ----- le mur de briques, sa fenêtre, la gouttière, le lierre -----
  P({
    pts: rect(WXm, TY - 40, 1400, GY - TY + 60),
    fill: "#c8553a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".55"/>`,
  });
  P({
    pts: rect(WXm, GY - 110, 1400, 130, 3, 2),
    fill: "#9c8e74",
    stock: "roche",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(WXm + 330, 560, 360, 440, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(WXm + 358, 588, 304, 384),
    fill: "#5a7f9a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fbf8f0" stroke-width="14"/><path d="M${w * 0.1} ${h * 0.4}L${w * 0.4} ${h * 0.1}" stroke="#fff" stroke-width="16" opacity=".3"/>`,
  });
  P({ pts: rect(WXm + 300, 996, 420, 34, 3, 2), fill: "#efe6d2", stock: "sugar", lift: 8, jmp: 0 });
  P({
    pts: rect(WXm + 820, TY, 50, GY - TY - 100, 3, 2),
    fill: "#7d8790",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // le lierre qui grimpe sur le mur
  for (let i = 0; i < 14; i++) {
    const x = WXm + 130 + 60 * Math.sin(i * 1.3),
      y = GY - 140 - i * 62;
    P({
      pts: starPts(x, y, 44 - i, 22, 5, i * 0.7),
      smooth: true,
      fill: i % 2 ? "#4f8a44" : "#3f7a3a",
      stock: "roche",
      lift: 4,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.6 + i) }),
    });
  }
  // ----- l'avancée du toit : des planches, des tuiles au-dessus -----
  P({
    pts: rect(260, TY - 56, WXm + 1400 - 260, 56, 3, 2),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  for (let i = 0; i < 16; i++)
    P({
      pts: rrect(200 + i * 150, TY - 150, 170, 110, 30, 3),
      fill: i % 2 ? "#c96a3c" : "#b85c30",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
  // ----- le chemin de l'escargot : le sol, le mur, puis le dessous du toit -----
  const chemin = cheminRond(
    [
      [300, GY],
      [WXm, GY],
      [WXm, TY],
      [300, TY],
    ],
    70,
  );
  // la distance parcourue par la tête : 1) il grimpe au mur  2) il passe le coin et marche au plafond
  const Dmur = 900 + (GY - TY) * 0.55,
    Dcoin = 900 + (GY - TY) - 40,
    tete = (t) =>
      t < COUPE.PLAFOND ? Dmur + 46 * (t - M0) : Dcoin + 330 + 60 * (t - COUPE.PLAFOND);
  // sa trace de bave, le long du mur puis sous le toit
  P({
    pts: rect(WXm - 14, TY + 60, 14, GY - TY - 60),
    fill: BAVE,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [WXm, GY],
    flow: true,
    anim: (t) => ({ sy: t < COUPE.PLAFOND ? clamp((tete(t) - 900 - 380) / (GY - TY - 60)) : 1 }),
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, k) => `<ellipse cx="${w * 0.4}" cy="${k * 84 + 30}" rx="3" ry="22" fill="#fff"/>`,
      ).join(""),
  });
  escargotChemin(chemin, tete, { s: 1.05, show: (t) => t < COUPE.LAME });
  // le nounours et la souris regardent d'en bas ; la souris a ses jumelles
  nounours(520, GY + 6, {
    s: 1.7,
    dos: true,
    bras: (t, d) => (d > 0 ? 150 - 10 * Math.sin(t * 6) : 14),
    anim: (t) => ({ y: -16 * Math.abs(wob(t, tGrimpe, 3, 5)) }),
  });
  souris(860, GY + 6, {
    s: 0.9,
    bras: (t, d) => 132,
    peur: () => true,
    more: (q, b) => {
      for (const e of [-1, 1])
        P({
          ...b,
          pts: rrect(...q(e * 22 - 16, -206), 32, 44, 10, 3),
          fill: "#3a3a44",
          stock: "sugar",
          lift: 3,
          rot: -20,
        });
    },
  });
  sfx(tGrimpe, "pop", 0.26);
  // ===== zone 2 : l'établi, et la lame de rasoir plantée dans un bloc de bois =====
  const X3 = 7000,
    BY = 900, // le dessus de l'établi
    LH = 500, // la hauteur de la lame
    LXc = X3 + 960; // l'axe de la lame
  // le mur de l'atelier : un panneau à outils
  P({
    pts: rect(X3 - 900, -900, 3700, 2000),
    fill: "#d9c9a6",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".35"/>`,
  });
  lueur(X3 + 960, 300, 1300, 800, "#fff6dc", { a: 0.5 });
  // les outils accrochés : un marteau, une scie, une clé, un tournevis
  group({ pivot: [X3 + 300, 300], anim: () => ({ r: -8 }) }, () => {
    P({
      pts: rect(X3 + 284, 200, 32, 330, 2, 2),
      fill: "#b5824a",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rrect(X3 + 210, 150, 180, 80, 14, 3),
      fill: "#7d8790",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  });
  P({
    pts: [
      [X3 + 1380, 180],
      [X3 + 1800, 250],
      [X3 + 1790, 330],
      [X3 + 1390, 300],
    ],
    fill: "#aab4bd",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 20 },
        (_, k) => `<path d="M${k * 22} ${h}l11 -16l11 16Z" fill="#d9c9a6"/>`,
      ).join(""),
  });
  P({
    pts: rrect(X3 + 1250, 170, 150, 150, 30, 4),
    fill: "#c7503f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(X3 + 620, 120, 30, 300, 10, 2),
    fill: "#f2b134",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: 12,
  });
  P({
    pts: rrect(X3 + 624, 400, 22, 130, 4, 2),
    fill: "#aab4bd",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 12,
    pivot: [X3 + 635, 270],
  });
  // l'établi
  P({
    pts: rect(X3 - 900, BY, 3700, 120, 2, 2),
    fill: "#b5824a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  P({
    pts: rect(X3 - 900, BY + 110, 3700, 800),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // la boîte de pansements, au cas où
  P({
    pts: rrect(X3 + 300, BY - 150, 250, 150, 14, 3),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -4,
    over: (w, h) =>
      `<path d="M${w / 2 - 12} ${h * 0.28}h24v${h * 0.16}h${h * 0.16}v24h${-h * 0.16}v${h * 0.16}h-24v${-h * 0.16}h${-h * 0.16}v-24h${h * 0.16}Z" fill="#d9482f"/>`,
  });
  // le bloc de bois qui tient la lame
  P({
    pts: rrect(LXc - 210, BY - 110, 420, 116, 12, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  // la lame, vue par la tranche : une plaque d'acier très fine, taillée en biseau tout en haut
  P({
    pts: [
      [LXc - 15, BY - 100],
      [LXc - 15, BY - 104 - LH + 150],
      [LXc - 1.5, BY - 104 - LH],
      [LXc + 1.5, BY - 104 - LH],
      [LXc + 15, BY - 104 - LH + 150],
      [LXc + 15, BY - 100],
    ],
    fill: "#c9d2da",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="${w * 0.14}" width="${w * 0.2}" height="${h}" fill="#fff" opacity=".8"/><rect x="${w * 0.7}" width="${w * 0.3}" height="${h}" fill="#7d8790" opacity=".5"/>`,
  });
  // l'éclat du tranchant
  P({
    pts: starPts(LXc, BY - 104 - LH, 56, 16, 4),
    fill: "#ffffff",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [LXc, BY - 104 - LH],
    anim: (t) => ({ s: 0.5 + 0.6 * Math.abs(Math.sin(t * 3.2)), r: t * 70 }),
  });
  // l'escargot passe par-dessus le tranchant : il monte d'un côté, redescend de l'autre
  const lame = cheminRond(
    [
      [LXc - 400, BY - 110],
      [LXc - 210, BY - 110],
      [LXc - 15, BY - 110],
      [LXc - 15, BY - 104 - LH + 150],
      [LXc - 1.5, BY - 104 - LH],
      [LXc + 1.5, BY - 104 - LH],
      [LXc + 15, BY - 104 - LH + 150],
      [LXc + 15, BY - 110],
      [LXc + 210, BY - 110],
      [LXc + 400, BY - 110],
    ],
    7,
    4,
  );
  const Dtip = 190 + 195 + 350 + 151;
  escargotChemin(lame, (t) => Dtip - 30 + 78 * (t - COUPE.LAME), {
    s: 0.78,
    show: (t) => t > COUPE.LAME - 0.5,
  });
  // la couche de bave sur le tranchant : son coussin
  P({
    pts: strip(
      [
        [LXc - 9, BY - 104 - LH + 70],
        [LXc, BY - 112 - LH],
        [LXc + 9, BY - 104 - LH + 70],
      ],
      9,
    ),
    smooth: true,
    fill: BAVE,
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.9,
  });
  // la souris n'ose pas regarder ; puis elle écarte les pattes : ouf !
  souris(LXc + 520, BY + 4, {
    s: 1.2,
    bras: (t, d) => 150 - 110 * E(t, tCouper + 0.2, tCouper + 0.5),
    peur: (t) => t < tCouper + 0.2,
    anim: (t) => ({
      x: 5 * Math.sin(t * 28) * (1 - E(t, tCouper, tCouper + 0.3)),
      y: -30 * Math.abs(wob(t, tCouper + 0.3, 3, 5)),
    }),
    more: (q, b) => {
      // ses pattes devant les yeux
      for (const e of [-1, 1])
        P({
          ...b,
          pts: oval(...q(e * 20, -196), 18, 14, 10),
          smooth: true,
          fill: "#9a9aa8",
          stock: "sugar",
          lift: 4,
          show: (t) => t < tCouper + 0.2,
        });
    },
  });
  // pour qu'on reconnaisse la lame : la voici vue de face, sur une carte
  carteTxt(110, 80, 420, 290, "", {
    tin: tLame - 0.1,
    tout: FIN - 0.1,
    dessin: (W, H) =>
      `<rect x="${W * 0.1}" y="${H * 0.22}" width="${W * 0.8}" height="${H * 0.56}" rx="10" fill="#c9d2da" stroke="#7d8790" stroke-width="5"/><path d="M${W * 0.24} ${H * 0.5}h${W * 0.52}" stroke="#fbf8f0" stroke-width="20" stroke-linecap="round"/><circle cx="${W * 0.5}" cy="${H * 0.5}" r="20" fill="#fbf8f0"/><path d="M${W * 0.1} ${H * 0.22}h${W * 0.8}M${W * 0.1} ${H * 0.78}h${W * 0.8}" stroke="#fff" stroke-width="7"/>`,
  });
  sfx(tRasoir, "chime", 0.3);
  sfx(tCouper + 0.3, "pop", 0.3);
  S.cam = camKeys([
    [M0 - 0.2, { x: 800, y: GY - 300, z: 1.0 }],
    [tMurs, { x: 980, y: 760, z: 1.16 }, "io"],
    [COUPE.PLAFOND - 0.02, { x: 1000, y: 700, z: 1.2 }, "lin"],
    [COUPE.PLAFOND, { x: 940, y: 400, z: 1.5 }, "hold"],
    [COUPE.LAME - 0.02, { x: 860, y: 380, z: 1.6 }, "lin"],
    [COUPE.LAME, { x: LXc, y: 520, z: 1.2 }, "hold"],
    [tRasoir, { x: LXc, y: 500, z: 1.3 }, "lin"],
    [tRasoir + 0.5, { x: LXc + 20, y: 400, z: 2.1 }, "io"],
    [tCouper, { x: LXc + 30, y: 400, z: 2.2 }, "lin"],
    [tCouper + 0.5, { x: LXc + 200, y: 560, z: 1.3 }, "io"],
    [FIN + 0.3, { x: LXc + 220, y: 560, z: 1.36 }, "lin"],
  ]);
}
