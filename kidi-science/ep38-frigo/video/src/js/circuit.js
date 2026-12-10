/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le doigt mouillé sur lequel on souffle (l'eau s'évapore et emporte la chaleur de la peau), puis le tuyau du
// frigo en gros plan : le liquide s'y évapore et aspire la chaleur du lait, du beurre, des yaourts.
// Décor D : le grand schéma de la boucle : évaporateur (dedans) → compresseur → grille (derrière) → détendeur.
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const C0 = T("c"),
    tMouille = cue("c-1", "Mouille"),
    tSouffle = cue("c-1", "souffle"),
    tFroid = cue("c-1", "froid"),
    tEvap = cue("c-1", "s'évaporant"),
    tEmporte = cue("c-1", "emporte"),
    tPeau = cue("c-1", "peau"),
    C2 = cue("c-2"),
    tPareil = cue("c-2", "pareil"),
    tLiquide = cue("c-2", "liquide"),
    tAspire = cue("c-2", "aspire"),
    tLait = cue("c-2", "lait"),
    tBeurre = cue("c-2", "beurre"),
    tYaourts = cue("c-2", "yaourts"),
    D0 = T("d");
  const SKIN = "#f2c9a0";
  const FXX = 560,
    TIP = 300; // le doigt : son axe, et le haut du bout du doigt
  const wet = (t) => E(t, tMouille + 0.1, tMouille + 0.5);
  const blow = (t) => E(t, tSouffle - 0.1, tSouffle + 0.2) * (1 - E(t, C2 - 0.2, C2 + 0.3));
  const cold = (t) => E(t, tSouffle + 0.3, tFroid + 0.4);
  S.ones = (t) => t > tMouille - 0.2 && t < tMouille + 0.7;
  sfx(tMouille + 0.1, "goutte", 0.6);
  sfx(tSouffle, "souffle", 0.6);
  sfx(tEvap, "souffle", 0.4);
  sfx(tAspire, "gonfle", 0.4);
  S.cam = camKeys([
    [C0, { x: 640, y: 560, z: 1.1 }],
    [tMouille + 0.5, { x: 600, y: 520, z: 1.2 }],
    [tSouffle, { x: 600, y: 440, z: 1.5 }],
    [tEvap, { x: 620, y: 420, z: 1.6 }, "lin"],
    [tPeau + 0.4, { x: 700, y: 400, z: 1.7 }, "lin"],
    [C2 + 0.8, { x: 1380, y: 520, z: 1.1 }],
    [tAspire, { x: 1390, y: 510, z: 1.16 }, "lin"],
    [tLait, { x: 1400, y: 600, z: 1.3 }],
    [D0, { x: 1410, y: 590, z: 1.38 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.18),
  });
  P({
    layer: "board",
    pts: oval(600, 520, 560, 520, 40),
    smooth: true,
    fill: "#3f86a8",
    alpha: 0.7,
    lift: 0,
    jmp: 0,
    res: 0.6,
  });
  // --- le verre d'eau où l'on trempe le doigt ---
  P({
    pts: rect(130, 700, 220, 200),
    fill: "#8fd3ff",
    stock: "sugar",
    lift: 2,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 3 * Math.sin(t * 2.3) + 10 * Math.max(0, wob(t, tMouille + 0.1, 3, 4)) }),
  });
  P({
    pts: rect(110, 610, 260, 310),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M120 616L138 908H342L360 616" fill="#ffffff" fill-opacity=".16" stroke="#e9f6ff" stroke-width="12" stroke-linejoin="round"/>`,
  });
  // --- la main : un index dressé ; elle plonge dans le verre, puis se présente au souffle ---
  const dip = (t) =>
    E(t, tMouille - 0.3, tMouille + 0.1) * (1 - E(t, tMouille + 0.3, tMouille + 0.8));
  group(
    {
      pivot: [FXX, 700],
      flow: true,
      anim: (t) => ({
        x: -320 * dip(t),
        y: 330 * dip(t) + 5 * Math.sin(t * 1.5),
        r: -150 * dip(t) + 2 * Math.sin(t * 0.9),
      }),
    },
    () => {
      P({
        pts: rrect(FXX - 210, 760, 420, 700, 110),
        fill: SKIN,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        res: 1.6,
      });
      for (let k = 0; k < 3; k++)
        P({
          pts: rrect(FXX + 30 + k * 62, 690, 60, 170, 30),
          fill: "#e0a878",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
      P({
        pts: rrect(FXX - 190, 720, 76, 190, 36),
        fill: SKIN,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        rot: -28,
        pivot: [FXX - 150, 880],
      });
      P({
        pts: rrect(FXX - 62, TIP, 124, 600, 60),
        fill: SKIN,
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 2.4,
      });
      // la peau qui refroidit (un voile bleu), l'ongle
      P({
        pts: rrect(FXX - 62, TIP, 124, 260, 60),
        fill: "#8fd3ff",
        lift: 0,
        jmp: 0,
        res: 2.4,
        flow: true,
        anim: (t) => {
          const a = 0.55 * cold(t);
          return a < 0.02 ? { o: 0 } : { a };
        },
      });
      P({
        pts: rrect(FXX - 36, TIP + 14, 72, 84, 30),
        fill: "#fbe3d0",
        stock: "fine",
        lift: 0,
        jmp: 0,
        res: 2.4,
      });
      // la pellicule d'eau et ses gouttes
      P({
        pts: rrect(FXX - 70, TIP - 8, 140, 250, 66),
        fill: "#4aa3e6",
        alpha: 0.5,
        lift: 2,
        jmp: 0,
        res: 2.4,
        flow: true,
        pivot: [FXX, TIP + 240],
        anim: (t) => {
          const w = wet(t) * (1 - 0.8 * E(t, tEvap, C2));
          return w < 0.03 ? { o: 0 } : { a: w, sy: 0.4 + 0.6 * w };
        },
      });
      for (let i = 0; i < 5; i++)
        bouleEau(FXX - 44 + i * 22, TIP + 60 + (i % 2) * 70, 10 - (i % 2) * 3, {
          res: 2.4,
          show: (t) => wet(t) > 0.5 && t < tEvap + 0.4 + i * 0.5,
        });
    },
  );
  // le souffle : des traits blancs qui arrivent de la gauche
  for (let i = 0; i < 6; i++)
    P({
      pts: rrect(0, 0, 190, 9, 4),
      fill: "#ffffff",
      alpha: 0.8,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const b = blow(t);
        if (b < 0.1) return { o: 0 };
        const u = (((t * 1.6 + i * 0.17) % 1) + 1) % 1;
        return {
          x: -60 + 760 * u,
          y: TIP + 10 + i * 44 + 10 * Math.sin(u * 7 + i),
          a: b * Math.sin(u * Math.PI) * 0.8,
        };
      },
    });
  // l'eau s'évapore : de petits nuages partent vers la droite, chacun emporte un peu de chaleur (orange)
  for (let i = 0; i < 7; i++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          if (t < tEvap - 0.3 || t > C2 + 0.6) return { o: 0 };
          const u = (((t * 0.42 + i / 7) % 1) + 1) % 1;
          return {
            x: FXX + 40 + 520 * u,
            y: TIP + 40 + (i % 4) * 50 - 150 * u + 16 * Math.sin(u * 6 + i),
            s: 0.5 + 0.7 * u,
            a: Math.sin(u * Math.PI),
          };
        },
      },
      () => {
        P({
          pts: blob(0, 0, 40, 28, 8, i + 3, 0.2),
          smooth: true,
          fill: "#e9f6ff",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: curveStrip(
            [
              [-6, 12],
              [4, 0],
              [-4, -12],
              [6, -24],
            ],
            8,
          ),
          fill: CHAUD,
          lift: 5,
          jmp: 0,
        });
      },
    );
  // le petit thermomètre de la peau, qui descend
  const TX = 250,
    TY = 180;
  const tg = {
    tin: tFroid - 0.3,
    tout: C2 + 0.2,
    to: [-200, 0, -10],
    from: [-200, 0, -10],
    jmp: 0,
  };
  P({
    ...tg,
    pts: rrect(TX - 40, TY, 80, 340, 36),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 8,
    snd: "pop",
    rot: -3,
  });
  const tb = clipbox(TX - 12, TY + 30, 24, 230, "world");
  const inT = (t) => t > tFroid - 0.2 && t < C2 + 0.2;
  P({
    into: tb,
    pts: rect(TX - 12, TY + 30, 24, 230),
    fill: "#e9eef4",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: inT,
  });
  P({
    into: tb,
    pts: rect(TX - 12, TY + 30, 24, 250),
    fill: "#d9482f",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: inT,
    anim: (t) => ({ y: 40 + 130 * E(t, tFroid - 0.1, tPeau) }),
  });
  P({
    ...tg,
    snd: false,
    pts: oval(TX, TY + 290, 28, 28, 14),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 2,
  });
  // --- à droite : le tuyau du frigo en gros plan, et les aliments dont il aspire la chaleur ---
  const PX0 = 1020,
    PX1 = 1820,
    PYY = 330;
  P({
    pts: rect(PX0 - 60, 110, PX1 - PX0 + 120, 800, 4, 3),
    fill: "#dff3ff",
    stock: "fine",
    lift: 5,
    jmp: 0,
    rot: 1,
  });
  P({
    pts: rrect(PX0, PYY - 70, PX1 - PX0, 140, 60),
    fill: "#3a4252",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(PX0 + 24, PYY - 46, PX1 - PX0 - 48, 92, 44),
    fill: "#cfe9f7",
    stock: "fine",
    lift: 0,
    jmp: 0,
  });
  // dans le tuyau : des gouttes de liquide (bleu) à gauche, qui deviennent des bulles de gaz chargées de chaleur à droite
  for (let i = 0; i < 9; i++) {
    const pos = (t) => (((t * 0.16 + i / 9) % 1) + 1) % 1;
    P({
      pts: oval(0, 0, 17, 17, 12),
      smooth: true,
      fill: FROID,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = pos(t);
        return u > 0.5
          ? { o: 0 }
          : {
              x: PX0 + 50 + (PX1 - PX0 - 100) * u,
              y: PYY + 14 * Math.sin(u * 20 + i),
              s: 1 - 0.4 * lin(u, 0.35, 0.5),
            };
      },
    });
    P({
      pts: oval(0, 0, 26, 26, 14),
      smooth: true,
      fill: "#fbf8f0",
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = pos(t);
        return u < 0.45
          ? { o: 0 }
          : {
              x: PX0 + 50 + (PX1 - PX0 - 100) * u,
              y: PYY + 14 * Math.sin(u * 20 + i),
              s: 0.5 + 0.7 * lin(u, 0.45, 0.7),
            };
      },
      extra: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.24}" fill="${CHAUD}"/>`,
    });
  }
  // le lait, le beurre, les yaourts : leur chaleur monte vers le tuyau
  const items = [
    [
      PX0 + 150,
      tLait,
      (x, y) =>
        P({
          pts: rrect(x - 50, y - 200, 100, 200, 14),
          fill: "#fbfcfe",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          tin: tPareil,
          from: [0, 100, 0],
          snd: "pop",
          extra: (w, h) =>
            `<rect x="0" y="${h * 0.4}" width="${w}" height="${h * 0.3}" fill="#4aa3e6"/><rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="20" fill="#2f6f8f"/>`,
        }),
    ],
    [
      PX0 + 400,
      tBeurre,
      (x, y) =>
        P({
          pts: rrect(x - 90, y - 90, 180, 90, 12),
          fill: "#ffd84a",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          tin: tPareil + 0.2,
          from: [0, 100, 0],
          snd: "pop",
          extra: (w, h) => `<rect x="0" y="0" width="${w * 0.4}" height="${h}" fill="#fbf3dc"/>`,
        }),
    ],
    [
      PX0 + 650,
      tYaourts,
      (x, y) =>
        [0, 1].forEach((k) =>
          P({
            pts: [
              [x - 80 + k * 90, y - 110],
              [x - 6 + k * 90, y - 110],
              [x - 18 + k * 90, y],
              [x - 68 + k * 90, y],
            ],
            fill: "#fbf8f0",
            stock: "sugar",
            lift: 6,
            jmp: 0,
            tin: tPareil + 0.4 + k * 0.1,
            from: [0, 100, 0],
            snd: k ? false : "pop",
            extra: (w, h) =>
              `<rect x="0" y="0" width="${w}" height="20" fill="${k ? "#3a9d6e" : "#d9486e"}"/>`,
          }),
        ),
    ],
  ];
  items.forEach(([x, t0, draw], n) => {
    draw(x, 840);
    for (let i = 0; i < 3; i++)
      P({
        pts: curveStrip(
          [
            [0, 0],
            [12, -22],
            [-12, -44],
            [0, -66],
          ],
          11,
        ),
        fill: CHAUD,
        lift: 7,
        jmp: 0,
        flow: true,
        anim: (t) => {
          if (t < tAspire - 0.2) return { o: 0 };
          const u = (((t * 0.6 + i / 3 + n * 0.2) % 1) + 1) % 1;
          return {
            x: x + (i - 1) * 40 + 12 * Math.sin(u * 7 + i),
            y: 600 - (600 - PYY - 60) * u,
            a: Math.sin(u * Math.PI),
            s: 1 - 0.3 * u,
          };
        },
      });
  });
  label(110, 930, "l'eau s'évapore… et emporte la chaleur", {
    tin: tEmporte - 0.2,
    tout: C2 + 0.3,
    fs: 54,
  });
  label(960, 20, "le liquide s'évapore dans le tuyau", {
    tin: tLiquide + 0.4,
    tout: tAspire + 0.3,
    fs: 50,
    rot: 1.5,
  });
  label(560, 930, "il aspire la chaleur des aliments", {
    tin: tLait - 0.2,
    tout: D0 - 0.15,
    fs: 54,
  });
}
{
  const S = set("D", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const D0 = T("d"),
    tGaz = cue("d-1", "gaz"),
    tCharge = cue("d-1", "chargé"),
    tMoteur = cue("d-1", "moteur"),
    tCompr = cue("d-1", "compresseur"),
    tEcrase = cue("d-1", "l'écrase"),
    tRonron = cue("d-1", "ronronner"),
    D2 = cue("d-2"),
    tBrulant = cue("d-2", "brûlant"),
    tGrille = cue("d-2", "grille"),
    tDonne = cue("d-2", "donne"),
    tCuisine = cue("d-2", "cuisine"),
    D3 = cue("d-3"),
    tChaud = cue("d-3", "chaud"),
    D4 = cue("d-4"),
    tLiquide = cue("d-4", "liquide"),
    tRetourne = cue("d-4", "retourne"),
    tBoucle = cue("d-4", "boucle"),
    tJour = cue("d-4", "jour"),
    E0 = T("e");
  // la boucle : un grand rectangle aux coins ronds, parcouru dans le sens des aiguilles d'une montre en partant du haut à gauche
  const X0 = 420,
    X1 = 1500,
    Y0 = 250,
    Y1 = 830;
  const LOOP = curve(
    [
      [X0, Y0 + 60],
      [X0, (Y0 + Y1) / 2],
      [X0, Y1 - 60],
      [X0 + 60, Y1],
      [(X0 + X1) / 2, Y1],
      [X1 - 60, Y1],
      [X1, Y1 - 60],
      [X1, (Y0 + Y1) / 2],
      [X1, Y0 + 60],
      [X1 - 60, Y0],
      [(X0 + X1) / 2, Y0],
      [X0 + 60, Y0],
      [X0, Y0 + 60],
    ],
    8,
  );
  // repères le long de la boucle : 0–0.22 dedans (évaporateur), 0.36 compresseur, 0.5–0.72 grille, 0.86 détendeur
  const pump = (t) => (t > tCompr - 0.3 ? Math.abs(Math.sin(t * 7)) : 0);
  S.ones = (t) => t > tEcrase - 0.2 && t < tEcrase + 0.8;
  S.jump = jumpAt([[tEcrase + 0.1, 0.4]]);
  sfx(tCompr, "ronron", 0.5);
  sfx(tRonron - 0.3, "ronron", 0.6);
  sfx(tBrulant, "gresille", 0.4);
  sfx(tChaud, "pop", 0.5);
  sfx(tLiquide, "goutte", 0.5);
  S.cam = camKeys([
    [D0, { x: 760, y: 600, z: 1.3 }],
    [tMoteur, { x: 740, y: 640, z: 1.4 }, "lin"],
    [tCompr + 0.3, { x: 960, y: 760, z: 1.6 }],
    [D2, { x: 970, y: 750, z: 1.66 }, "lin"],
    [tBrulant + 0.3, { x: 1260, y: 720, z: 1.5 }],
    [tGrille + 0.5, { x: 1440, y: 540, z: 1.4 }],
    [D3, { x: 1450, y: 530, z: 1.46 }, "lin"],
    [D4, { x: 1440, y: 440, z: 1.4 }, "lin"],
    [tLiquide + 0.6, { x: 1000, y: 330, z: 1.5 }],
    [tRetourne + 0.3, { x: 700, y: 400, z: 1.4 }],
    [tBoucle + 0.3, { x: 960, y: 540, z: 0.98 }],
    [E0, { x: 960, y: 540, z: 1.04 }, "lin"],
  ]);
  // --- le plan : papier bleu quadrillé, la zone froide (dedans) à gauche, la zone chaude (derrière) à droite ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#24345a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".25"/>`,
  });
  P({
    pts: rrect(170, 150, 520, 790, 40),
    fill: "#dff3ff",
    stock: "fine",
    lift: 4,
    jmp: 0,
    rot: -1,
  });
  P({
    pts: rrect(1240, 150, 540, 790, 40),
    fill: "#fbe3c4",
    stock: "fine",
    lift: 4,
    jmp: 0,
    rot: 1,
  });
  // de petits pictos pour situer : des aliments dedans, la fenêtre de la cuisine dehors
  P({
    pts: rrect(210, 700, 70, 150, 12),
    fill: "#fbfcfe",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    extra: (w, h) => `<rect x="0" y="${h * 0.4}" width="${w}" height="${h * 0.3}" fill="#4aa3e6"/>`,
  });
  P({ pts: rrect(300, 780, 120, 70, 10), fill: "#ffd84a", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: rect(1600, 200, 150, 170, 4, 2),
    fill: "#fbf8f0",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="12" y="12" width="${w - 24}" height="${h - 24}" fill="#bfe6ff"/><path d="M${w / 2} 12V${h - 12}M12 ${h / 2}H${w - 12}" stroke="#fbf8f0" stroke-width="8"/>`,
  });
  // --- le tuyau ---
  P({ pts: strip(LOOP, 44), fill: "#3a4252", stock: "sugar", lift: 6, jmp: 0, res: 1 });
  P({ pts: strip(LOOP, 26), fill: "#16203c", lift: 0, jmp: 0, res: 1 });
  // l'évaporateur : des ailettes bleues le long du côté gauche
  for (let i = 0; i < 7; i++)
    P({
      pts: rrect(X0 - 70, Y0 + 90 + i * 58, 140, 16, 8),
      fill: "#8fd3ff",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: 0.7 + 0.3 * Math.sin(t * 3 + i) }),
    });
  // la grille : des ailettes noires le long du côté droit, et la chaleur qui s'en va
  for (let i = 0; i < 7; i++)
    P({
      pts: rrect(X1 - 80, Y0 + 90 + i * 58, 160, 16, 8),
      fill: "#2a2f3b",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  for (let i = 0; i < 6; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [14, -26],
          [-14, -52],
          [0, -78],
        ],
        13,
      ),
      fill: CHAUD,
      lift: 7,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tBrulant) return { o: 0 };
        const u = (((t * 0.5 + i / 6) % 1) + 1) % 1;
        return {
          x: X1 + 90 + 190 * u + 16 * Math.sin(u * 6 + i),
          y: Y0 + 160 + i * 68 - 110 * u,
          a: Math.sin(u * Math.PI),
          s: 0.9 + 0.5 * u,
          r: 70,
        };
      },
    });
  // le compresseur : un gros moteur en bas, avec son piston qui écrase le gaz
  const KX = (X0 + X1) / 2,
    KY = Y1;
  P({
    pts: rrect(KX - 170, KY - 80, 340, 160, 50),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    flow: true,
    pivot: [KX, KY],
    anim: (t) => ({
      x: 2.5 * Math.sin(t * 44) * (t > tCompr - 0.3 ? 1 : 0),
      sy: 1 + 0.03 * pump(t),
    }),
  });
  P({
    pts: rrect(KX - 130, KY - 44, 260, 88, 30),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    pts: rrect(KX - 120, KY - 34, 90, 68, 14),
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: 130 * pump(t) }),
  });
  P({
    pts: rect(KX - 220, KY - 8, 110, 16),
    fill: "#8b95a6",
    lift: 1,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: 130 * pump(t) }),
  });
  // le détendeur : un rétrécissement, en haut
  const VX = (X0 + X1) / 2,
    VY = Y0;
  P({
    pts: [
      [VX - 110, VY - 44],
      [VX - 30, VY - 14],
      [VX + 30, VY - 14],
      [VX + 110, VY - 44],
      [VX + 110, VY + 44],
      [VX + 30, VY + 14],
      [VX - 30, VY + 14],
      [VX - 110, VY + 44],
    ],
    fill: "#8b95a6",
    stock: "sugar",
    lift: 9,
    jmp: 0,
  });
  // --- ce qui circule : 30 grains, dont l'allure change selon l'endroit ---
  for (let i = 0; i < 30; i++) {
    const pos = (t) => (((t * 0.075 + i / 30) % 1) + 1) % 1;
    const at = (t) => along(LOOP, pos(t));
    // liquide froid (bleu) : du détendeur au milieu de l'évaporateur
    P({
      pts: oval(0, 0, 9, 9, 8),
      smooth: true,
      fill: FROID,
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = pos(t);
        if (u > 0.12 && u < 0.66) return { o: 0 };
        const p = at(t);
        return { x: p[0], y: p[1], s: u > 0.86 || u < 0.12 ? 0.9 : 1.1 };
      },
    });
    // gaz chargé de chaleur (bulle claire au cœur orange) : de l'évaporateur au compresseur
    P({
      pts: oval(0, 0, 12, 12, 10),
      smooth: true,
      fill: "#fbf8f0",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = pos(t);
        if (u < 0.08 || u > 0.37) return { o: 0 };
        const p = at(t);
        return { x: p[0], y: p[1], s: 0.5 + 0.6 * lin(u, 0.08, 0.2) };
      },
      extra: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.22}" fill="${CHAUD}"/>`,
    });
    // gaz écrasé, brûlant (rouge) : du compresseur à la grille, où il refroidit
    P({
      pts: oval(0, 0, 10, 10, 10),
      smooth: true,
      fill: "#e4572e",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = pos(t);
        if (u < 0.36 || u > 0.7) return { o: 0 };
        const p = at(t);
        return {
          x: p[0] + 2 * Math.sin(t * 40 + i),
          y: p[1] + 2 * Math.cos(t * 37 + i),
          s: 1.1 - 0.4 * lin(u, 0.55, 0.7),
          a: 1 - 0.6 * lin(u, 0.6, 0.7),
        };
      },
    });
  }
  // --- « c'est lui que tu entends ronronner » ---
  letters("RRRR", 720, 930, {
    layer: "fixed",
    size: 90,
    tin: tRonron - 0.3,
    tout: D2 + 0.1,
    to: [0, 80, 12],
    dt: 0.07,
    jmp: 0,
    snd: false,
  });
  // « voilà pourquoi c'est chaud derrière » : la main revient toucher la grille
  P({
    pts: starPts(X1 + 130, (Y0 + Y1) / 2, 90, 42, 10, 0.2),
    fill: CHAUD,
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tChaud,
    tout: tChaud + 0.6,
    to: [0, 0, 30],
    snd: false,
  });
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > D3 - 0.2 && t < D4,
      anim: (t) => ({
        x:
          lerp(2400, X1 + 150, EASES.out(lin(t, D3 - 0.2, tChaud))) +
          200 * EASES.out(lin(t, tChaud, tChaud + 0.2)),
        y: (Y0 + Y1) / 2 - 40 * Math.max(0, wob(t, tChaud, 3, 5)),
        r: 4,
      }),
    },
    () => {
      P({ pts: rrect(60, -44, 800, 88, 42), fill: "#f2c9a0", stock: "sugar", lift: 6, jmp: 0 });
      P({
        pts: oval(0, 0, 62, 54, 14),
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      for (let f = 0; f < 4; f++)
        P({
          pts: rrect(-106, -48 + f * 25, 78, 21, 10),
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
    },
  );
  // « jour et nuit » : le soleil et la lune tournent au milieu de la boucle
  group(
    {
      pivot: [960, 540],
      flow: true,
      show: (t) => t > tBoucle,
      anim: (t) => ({ r: (t - tBoucle) * 150, s: EASES.back(lin(t, tBoucle, tBoucle + 0.4)) }),
    },
    () => {
      P({
        pts: starPts(960, 440, 70, 48, 10, 0),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(960, 640, 50, 50, 20),
        smooth: true,
        fill: "#fdf1c4",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        extra: (w, h) => `<circle cx="${w * 0.7}" cy="${h * 0.36}" r="${w * 0.4}" fill="#24345a"/>`,
      });
    },
  );
  label(110, 60, "un gaz chargé de chaleur", { tin: tCharge, tout: tMoteur - 0.1, fs: 54 });
  label(110, 930, "le compresseur l'écrase", { tin: tCompr + 0.2, tout: tRonron - 0.5, fs: 56 });
  label(110, 60, "écrasé, le gaz devient brûlant", {
    tin: tBrulant - 0.3,
    tout: tGrille - 0.1,
    fs: 52,
  });
  label(110, 930, "la grille donne la chaleur à la cuisine", {
    tin: tDonne,
    tout: D3 + 0.9,
    fs: 52,
  });
  label(110, 930, "refroidi, il redevient liquide", {
    tin: tLiquide - 0.3,
    tout: tRetourne + 0.3,
    fs: 54,
  });
  label(640, 30, "et la boucle recommence", {
    tin: tBoucle + 0.2,
    tout: E0 - 0.15,
    fs: 56,
    rot: -1.5,
  });
}
