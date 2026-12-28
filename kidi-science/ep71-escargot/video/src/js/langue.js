/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor R : 1) l'escargot mange une feuille de salade  2) sa langue de très près  3) la râpe à fromage de la cuisine =====
{
  const S = set(
    "R",
    [
      ["far", 0.3, 5],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.6 },
  );
  const C = COUPE,
    R0 = C.LANGUE,
    GY = 900,
    tMange = cue("d-3", "mange"),
    tQuoi = cue("d-3", "quoi"),
    tAvec = cue("d-4", "Avec"),
    tLangue = cue("d-4", "langue"),
    tMilliers = cue("d-4", "milliers"),
    tMinus = cue("d-4", "minuscules"),
    tRape = cue("d-4", "râpe"),
    tFromage = cue("d-4", "fromage"),
    tFeuilles = cue("d-4", "feuilles"),
    tDes = cue("e-1", "milliers"),
    tBrosse = cue("e-1", "brosse"),
    tJamais = cue("e-1", "jamais"),
    tBesoin = cue("e-2", "besoin"),
    tUsent = cue("e-2", "s'usent"),
    tAutres = cue("e-2", "d'autres"),
    tPoussent = cue("e-2", "poussent"),
    tDerriere = cue("e-2", "derrière");
  // ================= zone 1 : le potager, la salade, l'escargot =================
  P({
    layer: "far",
    pts: rect(-1500, -1500, 5000, 3600),
    fill: "#cfe6f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  for (let i = 0; i < 5; i++)
    P({
      layer: "far",
      pts: blob(-300 + i * 620, 620, 440, 380, 14, i + 5, 0.14),
      smooth: true,
      fill: i % 2 ? "#6b9a52" : "#5d8a4a",
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.4,
    });
  lueur(900, 100, 1700, 800, "#ffffff", { a: 0.45 });
  // la terre du potager, des cailloux, un piquet avec son étiquette
  P({
    pts: band(-900, 3000, GY, 2000, 5, 6, 160),
    fill: "#8a6238",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 14; i++)
    P({
      pts: blob(
        -200 + rnd(i * 2.3 + 1) * 2400,
        GY + 60 + rnd(i * 5.1) * 160,
        14 + (i % 4) * 7,
        9 + (i % 3) * 5,
        8,
        i,
        0.2,
      ),
      smooth: true,
      fill: ["#b9a888", "#9c8e74", "#cfc2a4"][i % 3],
      stock: "roche",
      lift: 2,
      jmp: 0,
    });
  P({ pts: rect(240, GY - 330, 16, 340), fill: "#8a5a2c", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: rect(130, GY - 430, 240, 130, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -4,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#4f8a44">SALADES</text>`,
  });
  // les salades du fond
  for (let i = 0; i < 3; i++)
    salade(1500 + i * 330, GY + 6, { s: 1.5 - i * 0.14, seed: i * 7 + 2 });
  // la grande feuille de salade, couchée devant l'escargot : c'est elle qu'il râpe
  const LX = 1010,
    LY = GY - 150;
  P({
    pts: [
      [LX - 170, LY + 60],
      [LX - 120, LY - 40],
      [LX + 40, LY - 110],
      [LX + 260, LY - 130],
      [LX + 470, LY - 80],
      [LX + 560, LY + 30],
      [LX + 500, LY + 130],
      [LX + 300, LY + 156],
      [LX + 60, LY + 150],
      [LX - 110, LY + 120],
    ],
    smooth: true,
    fill: "#8fce6a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.04} ${h * 0.62}Q${w * 0.5} ${h * 0.4} ${w * 0.96} ${h * 0.56}M${w * 0.3} ${h * 0.52}l${-w * 0.04} ${-h * 0.34}M${w * 0.5} ${h * 0.47}l${w * 0.02} ${-h * 0.4}M${w * 0.7} ${h * 0.49}l${w * 0.08} ${-h * 0.34}M${w * 0.36} ${h * 0.52}l${-w * 0.02} ${h * 0.36}M${w * 0.6} ${h * 0.48}l${w * 0.04} ${h * 0.4}" stroke="#5f9a4c" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  // les trous qu'il fait dans la feuille, un par un (de la couleur du ciel : on voit à travers)
  [
    [-120, 40, 56],
    [-60, -10, 50],
    [-30, 70, 52],
    [30, 20, 48],
    [70, 90, 44],
    [110, -30, 46],
  ].forEach(([dx, dy, r], k) =>
    P({
      pts: blob(LX + dx, LY + dy, r, r * 0.9, 10, k + 3, 0.18),
      smooth: true,
      fill: "#6f9c58",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: k < 2 ? tLangue + 0.3 + k * 0.5 : C.FEUILLE + 0.3 + (k - 2) * 0.42,
      from: [0, 0, 0],
      snd: "gratte",
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 3}" ry="${h / 2 - 3}" fill="none" stroke="#c4e89a" stroke-width="7"/>`,
    }),
  );
  // les miettes de feuille qui volent
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(0, 0, 12, 8, 8),
      smooth: true,
      fill: "#8fce6a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => (t > tLangue + 0.2 && t < C.DENTS) || (t > C.FEUILLE + 0.2 && t < tBrosse - 0.4),
      anim: (t) => {
        const u = modulo(t * 1.5 + i / 8, 1);
        return {
          x: LX - 150 + 90 * rnd(i) - 110 * u,
          y: LY + 20 - 150 * Math.sin(Math.PI * u) + 60 * u,
          r: 500 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  // l'escargot : il arrive, il sort la langue, il râpe ; quand la brosse à dents approche, il rentre ses yeux
  const EX = 560,
    recule = (t) => E(t, tBrosse - 0.2, tBrosse + 0.2) * (1 - E(t, tBesoin, tBesoin + 0.4)),
    mange = (t) => (t > tLangue && t < C.DENTS) || (t > C.FEUILLE && t < tBrosse - 0.5);
  traceBave(EX - 900, EX - 240, GY - 4, { h: 16 });
  escargot(EX, GY - 6, {
    s: 1.5,
    vagues: (t) => 1 - E(t, tMange, tMange + 0.5),
    rentre: (t, i) => (i < 2 ? 0.75 * recule(t) : 0),
    flaire: (t) => (mange(t) ? 1 : 0),
    anim: (t) => ({
      x: -160 * (1 - E(t, R0 - 0.2, tQuoi)) - 26 * recule(t),
      r:
        (mange(t) ? 1.6 * Math.sin(t * 14) : 0) +
        2.5 *
          Math.sin((t - tBesoin) * 16) *
          E(t, tBesoin - 0.1, tBesoin + 0.1) *
          (1 - E(t, tBesoin + 0.5, tBesoin + 0.8)),
    }),
    more: (q, b) => {
      // la langue : un petit ruban rose qui sort de la bouche et va et vient sur la feuille
      P({
        ...b,
        pts: rrect(...q(236, -98), 86, 26, 13, 3),
        fill: "#e87a8a",
        stock: "coton",
        lift: 2,
        pivot: q(240, -85),
        flow: true,
        show: (t) => mange(t),
        anim: (t) => ({ sx: 0.45 + 0.55 * Math.abs(Math.sin(t * 7)), r: 14 + 8 * Math.sin(t * 7) }),
      });
    },
  });
  // la souris arrive avec une brosse à dents plus grande qu'elle, et du dentifrice
  const BX = 1330;
  souris(BX, GY + 2, {
    s: 1.05,
    show: (t) => t > tDes + 0.4 && t < C.USENT,
    bras: (t, d) =>
      d < 0
        ? 104 +
          10 * Math.sin(t * 12) * E(t, tBrosse, tBrosse + 0.2) * (1 - E(t, tBesoin, tBesoin + 0.2))
        : 14 + 100 * E(t, tBesoin + 0.2, tBesoin + 0.5),
    peur: (t) => t > tBesoin + 0.1,
    anim: (t) => ({
      x: 900 * (1 - E(t, tDes + 0.4, tBrosse - 0.1)),
      y: -22 * Math.abs(Math.sin(t * 8)) * (1 - E(t, tBrosse - 0.3, tBrosse - 0.1)),
    }),
    more: (q, b) => {
      group(
        {
          pivot: q(-70, -124),
          flow: true,
          anim: (t) => ({
            r:
              -10 +
              16 *
                Math.sin(t * 12) *
                E(t, tBrosse, tBrosse + 0.2) *
                (1 - E(t, tBesoin, tBesoin + 0.2)) +
              70 * E(t, tBesoin + 0.2, tBesoin + 0.6),
          }),
        },
        () => {
          P({
            ...b,
            pts: rrect(...q(-420, -140), 400, 30, 14, 3),
            fill: "#2c7fb8",
            stock: "sugar",
            lift: 4,
          });
          P({
            ...b,
            pts: rrect(...q(-432, -196), 120, 60, 8, 3),
            fill: "#fffdf6",
            stock: "sugar",
            lift: 4,
            extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".5"/>`,
          });
          P({
            ...b,
            pts: blob(...q(-372, -214), 56, 24, 10, 4, 0.2),
            smooth: true,
            fill: "#7fe0d0",
            stock: "sugar",
            lift: 3,
          });
        },
      );
    },
  });
  interdit(BX - 330, GY - 300, 130, { tin: tBesoin - 0.05, tout: C.USENT, snd: "pop" });
  pointInt(1640, 240, { layer: "hud", tin: tMange - 0.2, tout: tAvec });
  // ================= zone 2 : la langue de très près =================
  const X2 = 5000,
    LYm = 700; // le dessus de la langue
  P({
    pts: rect(X2 - 900, -900, 3700, 2700),
    fill: "#f0b8a8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(X2 + 960, 300, 1300, 700, "#ffe3d6", { a: 0.7 });
  // le palais, en haut : une voûte rose plus sombre
  P({
    pts: band(X2 - 900, X2 + 2800, -700, 150, 3, 30, 300),
    smooth: true,
    fill: "#d98a8a",
    stock: "coton",
    lift: 6,
    jmp: 0,
    res: 0.6,
  });
  // la feuille de salade, que la langue râpe par-dessous
  const rape2 = (t) => E(t, C.DENTS, C.RAPE + 0.5);
  P({
    pts: [
      [X2 + 300, 170],
      [X2 + 700, 130],
      [X2 + 1200, 140],
      [X2 + 1700, 190],
      [X2 + 1760, 420],
      [X2 + 1500, 560],
      [X2 + 1000, 600],
      [X2 + 500, 570],
      [X2 + 260, 420],
    ],
    smooth: true,
    fill: "#8fce6a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    pivot: [X2 + 1000, 150],
    flow: true,
    show: (t) => t < C.FEUILLE,
    anim: (t) => ({
      y: 60 + 14 * Math.sin(t * 9),
      x: 26 * Math.sin(t * 4.5),
      sy: 1 - 0.16 * rape2(t),
    }),
    extra: (w, h) =>
      `<path d="M${w * 0.06} ${h * 0.5}H${w * 0.94}M${w * 0.3} ${h * 0.5}l${-w * 0.06} ${-h * 0.34}M${w * 0.5} ${h * 0.5}l${-w * 0.04} ${-h * 0.4}M${w * 0.7} ${h * 0.5}l${w * 0.05} ${-h * 0.36}M${w * 0.4} ${h * 0.5}l${-w * 0.03} ${h * 0.34}M${w * 0.62} ${h * 0.5}l${w * 0.04} ${h * 0.36}" stroke="#5f9a4c" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: oval(0, 0, 16, 10, 8),
      smooth: true,
      fill: "#8fce6a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > C.DENTS && t < C.FEUILLE,
      anim: (t) => {
        const u = modulo((t - C.DENTS) * 1.1 + i / 12, 1);
        return {
          x: X2 + 500 + i * 100 - 260 * u,
          y: LYm - 70 - 110 * Math.sin(Math.PI * u),
          r: 400 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  // la langue : un ruban rose, qui avance comme un tapis roulant
  P({
    pts: band(X2 - 900, X2 + 2800, LYm, 1900, 4, 14, 240),
    fill: "#e87a8a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(X2 - 900, X2 + 2800, LYm + 190, 1900, 7, 20, 260),
    fill: "#d96a7c",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  // les dents : des rangées de pointes blanches qui avancent ; devant (à gauche), elles sont usées et tombent ; derrière, des neuves poussent
  const PASD = 92,
    NB = 32;
  for (let i = 0; i < NB; i++)
    for (const use of [0, 1])
      P({
        pts: use
          ? [
              [-32, 0],
              [-16, -32],
              [14, -30],
              [32, 0],
            ]
          : [
              [-32, 0],
              [-10, -62],
              [0, -82],
              [14, -56],
              [32, 0],
            ],
        smooth: true,
        fill: use ? "#d6cdbc" : "#fffdf6",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [0, 0],
        anim: (t) => {
          const xx = modulo(i * PASD - (t - R0) * 78, NB * PASD) - 320, // de 2 620 (derrière, à droite) à −320 (devant, à gauche)
            vieux = xx < 560,
            pousse = E(xx, 2300, 1980), // elle sort de la langue en arrivant
            tombe = E(xx, 130, -200);
          return {
            x: X2 + xx,
            y: LYm + 8 + 66 * (1 - pousse) + 420 * tombe * tombe,
            r: -70 * tombe + (use ? 0 : 4 * Math.sin(i)),
            a: (use ? (vieux ? 1 : 0) : vieux ? 0 : 1) * (1 - E(xx, -120, -320)),
            s: 0.92 + 0.16 * Math.sin(i * 1.7),
          };
        },
      });
  // les étincelles des dents neuves, tout au fond
  for (let i = 0; i < 3; i++)
    P({
      pts: starPts(X2 + 1960 + i * 150, LYm - 120 - 40 * (i % 2), 30, 9, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tPoussent - 0.1,
      anim: (t) => ({ r: t * 90, s: 0.5 + 0.6 * Math.abs(Math.sin(t * 5 + i)) }),
    });
  // les flèches : devant, elles s'usent et tombent ; derrière, elles poussent
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(300, 470, 190, 90, 36),
    fill: "#8a8478",
    stock: "sugar",
    lift: 6,
    tin: tUsent - 0.15,
    tout: C.FIN,
    from: [0, -100, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ y: 14 * Math.abs(Math.sin(t * 5)) }),
  });
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(1640, 700, 190, -90, 36),
    fill: "#2e9a4a",
    stock: "sugar",
    lift: 6,
    tin: tPoussent - 0.15,
    tout: C.FIN,
    from: [0, 100, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ y: -14 * Math.abs(Math.sin(t * 5)) }),
  });
  label(130, 90, "DES MILLIERS DE DENTS", { tin: tMilliers - 0.1, tout: C.RAPE - 0.1, fs: 50 });
  sfx(C.DENTS + 0.2, "gratte", 0.3);
  // ================= zone 3 : la cuisine. La souris râpe du fromage =================
  const X3 = 9000,
    TY = 860; // le plan de travail
  P({
    pts: rect(X3 - 900, -900, 3700, 1800),
    fill: "#bfe0e6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/>`,
  });
  lueur(X3 + 960, 300, 1300, 800, "#fff6dc", { a: 0.5 });
  P({
    pts: rect(X3 - 900, TY, 3700, 120, 2, 2),
    fill: "#e2d5b4",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(X3 - 900, TY + 110, 3700, 800),
    fill: "#b5824a",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  // une étagère, des bocaux
  P({ pts: rect(X3 + 1250, 300, 560, 26, 3, 2), fill: "#8a5a2c", stock: "kraft", lift: 8, jmp: 0 });
  [
    ["#e0473a", 1290],
    ["#f2b134", 1430],
    ["#5f9a4c", 1570],
    ["#7a5aa0", 1700],
  ].forEach(([c, x]) => {
    P({
      pts: rrect(X3 + x, 180, 100, 122, 18, 3),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      alpha: 0.9,
    });
    P({
      pts: rrect(X3 + x - 6, 156, 112, 30, 8, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  });
  // la râpe : une boîte en métal percée de trous
  const RXc = X3 + 900;
  P({
    pts: [
      [RXc - 150, TY],
      [RXc - 110, TY - 480],
      [RXc + 110, TY - 480],
      [RXc + 150, TY],
    ],
    fill: "#c9d2da",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 24 },
        (_, k) =>
          `<ellipse cx="${w * (0.3 + (k % 4) * 0.135)}" cy="${h * (0.12 + Math.floor(k / 4) * 0.14)}" rx="15" ry="9" fill="#5a6470"/><path d="M${w * (0.3 + (k % 4) * 0.135) - 15} ${h * (0.12 + Math.floor(k / 4) * 0.14) + 2}q15 12 30 0" stroke="#fff" stroke-width="4" fill="none"/>`,
      ).join(""),
  });
  P({
    pts: rrect(RXc - 70, TY - 540, 140, 74, 30, 4),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // le tas de fromage râpé, qui grossit
  P({
    pts: Array.from({ length: 11 }, (_, k) => [
      RXc - 420 + k * 34,
      TY + 4 - 90 * Math.sin((Math.PI * k) / 10),
    ]),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [RXc - 250, TY + 4],
    flow: true,
    anim: (t) => ({ s: 0.5 + 0.5 * E(t, C.RAPE, C.FEUILLE) }),
  });
  // la souris, debout sur un pot, frotte le morceau de fromage de haut en bas
  const frotte = (t) => 0.5 + 0.5 * Math.sin((t - C.RAPE) * 13);
  P({
    pts: rrect(RXc + 300, TY - 190, 220, 194, 20, 3),
    fill: "#d9503f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect y="${h * 0.3}" width="${w}" height="${h * 0.3}" fill="#fbf8f0"/>`,
  });
  souris(RXc + 400, TY - 190, {
    s: 1.1,
    bras: (t, d) => (d < 0 ? 70 + 40 * frotte(t) : 14),
    anim: (t) => ({ y: -8 * frotte(t), r: -6 }),
  });
  group(
    { pivot: [RXc, TY - 300], flow: true, anim: (t) => ({ y: -150 + 250 * frotte(t) }) },
    () => {
      P({
        pts: [
          [RXc + 96, TY - 360],
          [RXc + 300, TY - 420],
          [RXc + 300, TY - 250],
          [RXc + 120, TY - 250],
        ],
        fill: "#ffd84a",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.6}" cy="${h * 0.5}" r="20" fill="#e0b22a"/><circle cx="${w * 0.84}" cy="${h * 0.3}" r="12" fill="#e0b22a"/><circle cx="${w * 0.36}" cy="${h * 0.7}" r="10" fill="#e0b22a"/>`,
      });
    },
  );
  // les copeaux de fromage qui tombent
  for (let i = 0; i < 10; i++)
    P({
      pts: rrect(0, 0, 34, 8, 4, 2),
      fill: "#ffd84a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > C.RAPE - 0.2 && t < C.FEUILLE + 0.3,
      anim: (t) => {
        const u = modulo((t - C.RAPE) * 1.7 + i / 10, 1);
        return {
          x: RXc - 140 - 240 * rnd(i * 3 + 1) * u,
          y: TY - 380 + 100 * rnd(i) + 330 * u * u,
          r: 60 + 300 * u + 90 * i,
        };
      },
    });
  sfx(C.RAPE + 0.1, "gratte", 0.34);
  sfx(C.RAPE + 0.7, "gratte", 0.34);
  S.cam = camKeys([
    [R0 - 0.2, { x: 800, y: 600, z: 1.1 }],
    [tAvec, { x: 840, y: 610, z: 1.16 }, "lin"],
    [tLangue + 0.2, { x: 960, y: 740, z: 2.1 }, "io"],
    [C.DENTS - 0.02, { x: 980, y: 745, z: 2.2 }, "lin"],
    // la langue de très près
    [C.DENTS, { x: X2 + 1000, y: 540, z: 1.0 }, "hold"],
    [tMinus, { x: X2 + 900, y: 600, z: 1.3 }, "io"],
    [C.RAPE - 0.02, { x: X2 + 880, y: 610, z: 1.36 }, "lin"],
    // la cuisine
    [C.RAPE, { x: X3 + 880, y: 560, z: 1.1 }, "hold"],
    [C.FEUILLE - 0.02, { x: X3 + 900, y: 540, z: 1.24 }, "lin"],
    // retour à la feuille
    [C.FEUILLE, { x: 980, y: 700, z: 1.7 }, "hold"],
    [tDes, { x: 1000, y: 700, z: 1.76 }, "lin"],
    [tDes + 0.6, { x: 900, y: 600, z: 1.1 }, "io"],
    [tBesoin, { x: 920, y: 600, z: 1.16 }, "lin"],
    [C.USENT - 0.02, { x: 760, y: 600, z: 1.3 }, "io"],
    // les dents qui s'usent, celles qui poussent
    [C.USENT, { x: X2 + 620, y: 700, z: 1.4 }, "hold"],
    [tAutres - 0.2, { x: X2 + 560, y: 710, z: 1.5 }, "lin"],
    [tPoussent + 0.3, { x: X2 + 1640, y: 690, z: 1.46 }, "io"],
    [C.FIN + 0.3, { x: X2 + 1660, y: 690, z: 1.54 }, "lin"],
  ]);
}
