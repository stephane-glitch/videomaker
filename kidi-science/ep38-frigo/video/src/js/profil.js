/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le frigo vu de profil, en coupe, dans la cuisine. L'accroche (froid dedans, chaud derrière), le déménagement
// de la chaleur (orange) des aliments vers la cuisine, la porte ouverte qui réchauffe la pièce, et les glaçons de la fin.
const FROID = "#4aa3e6",
  CHAUD = "#ff8a1f";
// le circuit du frigo : évaporateur (dedans) → compresseur (en bas) → grille (derrière) → détendeur (en haut) → évaporateur
const CIRCUIT = curve(
  [
    [1090, 210],
    [1090, 520],
    [1090, 760],
    [1100, 880],
    [1220, 880],
    [1250, 700],
    [1250, 220],
    [1180, 150],
    [1090, 210],
  ],
  10,
);
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tBrrr = cue("a-1"),
    tFroid = cue("a-1", "froid"),
    tAie = cue("a-1", "Aïe"),
    tDerriere = cue("a-1", "derrière"),
    tChaud = cue("a-1", "chaud"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    B0 = T("b"),
    tFabrique = cue("b-1", "fabrique"),
    tPasFroid = cue("b-1", "froid"),
    tAttrape = cue("b-1", "attrape"),
    tJette = cue("b-1", "jette"),
    tCuisine = cue("b-1", "cuisine"),
    B2 = cue("b-2"),
    B3 = cue("b-3"),
    tLiquide = cue("b-3", "liquide"),
    tTuyau = cue("b-3", "tuyau"),
    tBoucle = cue("b-3", "boucle"),
    C0 = T("c"),
    E0 = T("e"),
    tOuverte = cue("e-1", "ouverte"),
    tRafr = cue("e-1", "rafraîchir"),
    E2 = cue("e-2"),
    tDevant = cue("e-2", "devant"),
    tRejetee = cue("e-2", "rejetée"),
    tMoteur = cue("e-2", "moteur"),
    tRechauffe = cue("e-2", "réchauffe"),
    E3 = cue("e-3"),
    tFerme = cue("e-3", "ferme"),
    tQuatre = cue("e-4", "quatre"),
    Z0 = T("z"),
    tGlacons = cue("z-1", "glaçons"),
    tFlottent = cue("z-1", "flottent"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const FX0 = 640,
    FX1 = 1170,
    FY0 = 110,
    FY1 = 960; // la carrosserie
  // la porte (à gauche) : 0 = fermée, 1 = ouverte
  const tClose = tFerme + 0.2;
  const door = (t) =>
    t < G0
      ? EASES.out(lin(t, 0.2, 0.6))
      : t < E0
        ? 0
        : EASES.out(lin(t, tOuverte - 0.5, tOuverte - 0.1)) *
          (1 - EASES.io(lin(t, tClose, tClose + 0.4)));
  const tTouch = tAie - 0.1; // la main touche la grille brûlante
  const room = (t) => E(t, tRejetee, tRechauffe + 0.6) * (1 - E(t, tClose + 0.6, tQuatre + 1)); // la cuisine qui se réchauffe
  S.ones = (t) =>
    (t > tTouch - 0.4 && t < tTouch + 0.6) || (t > tClose - 0.1 && t < tClose + 0.6) || t < 0.8;
  S.jump = jumpAt([
    [tTouch, 0.6],
    [tClose + 0.38, 0.4],
  ]);
  sfx(0.2, "porte", 0.5);
  sfx(tTouch, "gresille", 0.5);
  sfx(tTouch, "pop", 0.6);
  sfx(B3 + 0.3, "ronron", 0.35);
  sfx(tOuverte - 0.5, "porte", 0.5);
  sfx(tClose + 0.35, "porte", 0.6);
  sfx(tGlacons, "glacons", 0.6);
  S.cam = camKeys([
    [0, { x: 700, y: 480, z: 1.3 }],
    [tFroid + 0.6, { x: 760, y: 470, z: 1.4 }, "lin"],
    [tTouch - 0.1, { x: 1240, y: 480, z: 1.5 }],
    [tChaud + 0.3, { x: 1250, y: 470, z: 1.58 }, "lin"],
    [tDis + 0.7, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 540, z: 1.06 }, "lin"],
    // b : la chaleur déménage
    [B0, { x: 900, y: 500, z: 1.2 }, "hold"],
    [tAttrape, { x: 890, y: 480, z: 1.3 }, "lin"],
    [tJette + 0.6, { x: 1200, y: 480, z: 1.3 }],
    [B2, { x: 1210, y: 480, z: 1.34 }, "lin"],
    [B3 + 0.6, { x: 1060, y: 540, z: 1.2 }],
    [tBoucle, { x: 1140, y: 540, z: 1.5 }],
    [C0, { x: 1150, y: 540, z: 1.56 }, "lin"],
    // e : la porte ouverte
    [E0, { x: 960, y: 540, z: 1.0 }, "hold"],
    [E2, { x: 950, y: 540, z: 1.04 }, "lin"],
    [tDevant, { x: 620, y: 500, z: 1.3 }],
    [tRejetee + 0.5, { x: 1300, y: 500, z: 1.3 }],
    [tMoteur + 0.4, { x: 1240, y: 760, z: 1.5 }],
    [tRechauffe + 0.3, { x: 1500, y: 420, z: 1.3 }],
    [E3, { x: 1490, y: 420, z: 1.34 }, "lin"],
    [tClose, { x: 900, y: 520, z: 1.1 }],
    [Z0, { x: 890, y: 520, z: 1.14 }, "lin"],
    [Z0 + 0.7, { x: 380, y: 620, z: 1.7 }],
    [Z2, { x: 390, y: 610, z: 1.8 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 950, y: 545, z: 1.05 }, "lin"],
  ]);
  // --- la cuisine ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f8e9bf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 960, 1500, 4, 6, 200),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  fenetre(1420, 110, 330, 380, { layer: "board" });
  horloge(330, 190, 80, { layer: "board", jmp: 0 });
  // le plan de travail, à gauche, avec le verre de glaçons de la fin
  P({
    pts: rect(-500, 700, 980, 800, 5, 2),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, 680, 1000, 34, 2, 2),
    fill: "#d9a866",
    stock: "kraft",
    lift: 7,
    jmp: 0,
    res: 1,
  });
  const GXX = 380,
    GYY = 680;
  P({
    pts: rect(GXX - 70, GYY - 150, 140, 110),
    fill: "#bfe6ff",
    alpha: 0.85,
    stock: "sugar",
    lift: 2,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 2 * Math.sin(t * 2.2) }),
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: rrect(GXX - 58 + i * 40, GYY - 170 + (i % 2) * 6, 40, 40, 8),
      fill: "#eef8ff",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        y: 5 * Math.sin(t * 2.4 + i * 2) - 46 * Math.max(0, wob(t, tGlacons + i * 0.06, 2.5, 4)),
        r: 8 * Math.sin(t * 1.8 + i) + (i - 1) * 6,
      }),
      extra: (w, h) => `<path d="M6 8L${w - 10} 6" stroke="#fff" stroke-width="5"/>`,
    });
  P({
    pts: rect(GXX - 84, GYY - 220, 168, 222),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${GXX - 76} ${GYY - 214}L${GXX - 64} ${GYY - 6}H${GXX + 64}L${GXX + 76} ${GYY - 214}" fill="#ffffff" fill-opacity=".18" stroke="#e9f6ff" stroke-width="10" stroke-linejoin="round"/>`,
  });
  // --- le thermomètre de la cuisine (au mur, à droite) ---
  const TX = 1840,
    TY = 180;
  P({
    layer: "board",
    pts: rrect(TX - 44, TY, 88, 400, 40),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 5,
    jmp: 0,
  });
  const tb = clipbox(TX - 13, TY + 34, 26, 280, "board");
  P({
    layer: "board",
    into: tb,
    pts: rect(TX - 13, TY + 34, 26, 280),
    fill: "#e9eef4",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  P({
    layer: "board",
    into: tb,
    pts: rect(TX - 13, TY + 34, 26, 300),
    fill: "#d9482f",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 170 - 110 * room(t) + 2 * Math.sin(t * 3) }),
  });
  P({
    layer: "board",
    pts: oval(TX, TY + 344, 30, 30, 14),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // --- le frigo en coupe : la carrosserie, la cuve froide, les clayettes, les aliments ---
  P({
    pts: rrect(FX0, FY0, FX1 - FX0, FY1 - FY0, 30),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(FX0 + 10, FY0 + 40, FX1 - FX0 - 60, 660, 18),
    fill: "#dff3ff",
    stock: "fine",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ a: 1 }),
  });
  for (const k of [0.3, 0.54, 0.78])
    P({
      pts: rect(FX0 + 10, FY0 + 40 + 660 * k, FX1 - FX0 - 110, 12),
      fill: "#aacfe3",
      lift: 2,
      jmp: 0,
    });
  const FOOD = [
    [
      FX0 + 60,
      0.3,
      76,
      150,
      "#fbfcfe",
      (w, h) =>
        `<rect x="0" y="${h * 0.4}" width="${w}" height="${h * 0.3}" fill="#4aa3e6"/><rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="16" fill="#2f6f8f"/>`,
    ],
    [FX0 + 190, 0.3, 120, 70, "#ffd84a", null],
    [
      FX0 + 70,
      0.54,
      60,
      80,
      "#fbf8f0",
      (w, h) => `<rect x="0" y="0" width="${w}" height="16" fill="#d9486e"/>`,
    ],
    [
      FX0 + 150,
      0.54,
      60,
      80,
      "#fbf8f0",
      (w, h) => `<rect x="0" y="0" width="${w}" height="16" fill="#3a9d6e"/>`,
    ],
    [FX0 + 240, 0.54, 110, 90, "#f2812e", null],
    [
      FX0 + 80,
      0.78,
      150,
      100,
      "#e8a24a",
      (w, h) => `<rect x="0" y="0" width="${w}" height="26" fill="#fbf3dc"/>`,
    ],
    [FX0 + 270, 0.78, 80, 130, "#8cc56a", null],
  ];
  FOOD.forEach(([x, k, w, h, fill, extra]) =>
    P({
      pts: rrect(x, FY0 + 40 + 660 * k - h, w, h, 12),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: extra || undefined,
    }),
  );
  // la plaque froide (l'évaporateur), au fond de la cuve
  P({
    pts: rrect(1066, 190, 50, 560, 20),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ a: 0.75 + 0.25 * Math.sin(t * 3) }),
  });
  // le compartiment du moteur, le compresseur (il ronronne)
  P({
    pts: rect(FX0 + 300, 800, FX1 - FX0 - 300, 160),
    fill: "#c5ccd8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: [
      [1030, 940],
      [1036, 860],
      [1090, 826],
      [1150, 860],
      [1156, 940],
    ],
    smooth: true,
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [1093, 940],
    anim: (t) => ({ x: 2 * Math.sin(t * 46), sy: 1 + 0.02 * Math.sin(t * 23) }),
  });
  // la grille noire, derrière : elle est chaude
  for (let i = 0; i < 9; i++)
    P({ pts: rect(1196, 230 + i * 56, 110, 12), fill: "#2a2f3b", lift: 3, jmp: 0 });
  P({
    pts: oval(1250, 470, 90, 290, 20),
    smooth: true,
    fill: CHAUD,
    alpha: 0.16,
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.06 * Math.sin(t * 4) }),
  });
  // --- le tuyau du circuit et ce qui circule dedans ---
  P({ pts: strip(CIRCUIT, 22), fill: "#3a4252", stock: "sugar", lift: 5, jmp: 0, res: 1 });
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 8, 8, 8),
      smooth: true,
      fill: "#fbf8f0",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.13 + i / 16) % 1) + 1) % 1,
          p = along(CIRCUIT, u);
        return { x: p[0], y: p[1], s: u > 0.42 && u < 0.86 ? 1.3 : 0.9 };
      },
    });
  // un calque de couleur : bleu là où c'est froid (dedans), orange là où c'est chaud (derrière)
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 5, 5, 8),
      smooth: true,
      fill: FROID,
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.13 + i / 16) % 1) + 1) % 1,
          p = along(CIRCUIT, u);
        return u > 0.44 && u < 0.86 ? { o: 0 } : { x: p[0], y: p[1] };
      },
    });
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 7, 7, 8),
      smooth: true,
      fill: CHAUD,
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.13 + i / 16) % 1) + 1) % 1,
          p = along(CIRCUIT, u);
        return u > 0.44 && u < 0.86 ? { x: p[0], y: p[1] } : { o: 0 };
      },
    });
  // --- la chaleur (orange) : elle quitte les aliments, file vers la plaque froide, et ressort derrière ---
  const heatOn = (t) => (t > tAttrape - 0.2 && t < C0) || (t > tDevant - 0.3 && t < tClose + 0.5);
  FOOD.forEach(([x, k, w, h], i) =>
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
      lift: 6,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (!heatOn(t)) return { o: 0 };
        const u = (((t * 0.55 + i * 0.14) % 1) + 1) % 1,
          x0 = x + w / 2,
          y0 = FY0 + 40 + 660 * k - h - 6;
        return {
          x: lerp(x0, 1080, EASES.in(u)),
          y: lerp(y0, y0 - 40, u) + 14 * Math.sin(u * 7 + i),
          r: 90 * u,
          a: Math.sin(u * Math.PI),
          s: 0.9 - 0.3 * u,
        };
      },
    }),
  );
  for (let i = 0; i < 7; i++)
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
      lift: 6,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const on =
          (t > tTouch - 1.2 && t < G0) ||
          (t > tJette - 0.2 && t < C0) ||
          (t > tRejetee - 0.3 && t < tClose + 1);
        if (!on) return { o: 0 };
        const u = (((t * 0.5 + i * 0.143) % 1) + 1) % 1;
        return {
          x: 1320 + 240 * u + 20 * Math.sin(u * 6 + i),
          y: 280 + i * 62 - 150 * u,
          a: Math.sin(u * Math.PI),
          s: 0.9 + 0.5 * u,
          r: 20 * Math.sin(u * 5),
        };
      },
    });
  // le froid qui s'échappe par la porte ouverte (bleu clair)
  for (let i = 0; i < 5; i++)
    cloud(0, 0, 90 + (i % 3) * 30, {
      seed: i + 21,
      fill: "#e9f6ff",
      alpha: 0.5,
      torn: 1,
      lift: 2,
      jmp: 0,
      anim: (t) => {
        if (door(t) < 0.5) return { o: 0 };
        const u = (((t * 0.3 + i / 5) % 1) + 1) % 1;
        return {
          x: FX0 - 40 - 420 * u,
          y: 420 + i * 70 + 140 * u * u,
          a: Math.sin(u * Math.PI) * 0.7,
          s: 0.6 + 0.6 * u,
        };
      },
    });
  // --- la porte, à gauche : fermée (une tranche épaisse), ouverte (elle bascule vers nous) ---
  P({
    pts: rrect(FX0 - 56, FY0 + 4, 70, 690, 20),
    fill: "#f4f6fa",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    show: (t) => door(t) < 0.12,
    extra: (w, h) =>
      `<rect x="8" y="${h * 0.4}" width="14" height="${h * 0.24}" rx="7" fill="#8b95a6"/>`,
  });
  // ouverte, elle se présente de face, avec ses balconnets
  P({
    pts: rrect(FX0 - 330, FY0 + 4, 290, 690, 22),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    res: 1,
    flow: true,
    pivot: [FX0 - 40, FY0 + 350],
    show: (t) => door(t) >= 0.12,
    anim: (t) => ({ sx: 0.15 + 0.85 * door(t) }),
    extra: (w, h) =>
      `<rect x="18" y="18" width="${w - 36}" height="${h - 36}" rx="14" fill="#dff3ff"/><rect x="18" y="${h * 0.34}" width="${w - 36}" height="70" fill="#f4f6fa"/><rect x="18" y="${h * 0.7}" width="${w - 36}" height="70" fill="#f4f6fa"/><rect x="50" y="${h * 0.34 - 90}" width="50" height="120" rx="10" fill="#3a9d6e"/><rect x="130" y="${h * 0.34 - 60}" width="60" height="90" rx="10" fill="#f2b134"/><rect x="60" y="${h * 0.7 - 80}" width="70" height="110" rx="10" fill="#d9486e"/><rect x="170" y="${h * 0.7 - 110}" width="46" height="140" rx="10" fill="#fbfcfe"/>`,
  });
  // --- la main : d'abord dans le froid, puis derrière… aïe ! ---
  const hand = (flip) => {
    const k = flip ? -1 : 1;
    P({
      pts: rrect(k > 0 ? -900 : 60, -46, 840, 92, 44),
      fill: "#f2c9a0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      res: 2,
    });
    P({
      pts: oval(0, 0, 66, 56, 14),
      smooth: true,
      fill: "#f2c9a0",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      res: 2,
    });
    for (let f = 0; f < 4; f++)
      P({
        pts: rrect(k > 0 ? 30 : -110, -50 + f * 26, 80, 22, 11),
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        res: 2,
      });
    P({
      pts: rrect(k > 0 ? -900 : 380, -56, 520, 112, 50),
      fill: "#d9482f",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      res: 1.5,
    });
  };
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t < G0,
      anim: (t) => ({
        x: lerp(-200, FX0 + 250, EASES.out(lin(t, 0.5, 1.3))) - 500 * E(t, tAie - 0.9, tAie - 0.4),
        y:
          380 +
          4 * Math.sin(t * 2) +
          3 * Math.sin(t * 50) * E(t, tBrrr, tBrrr + 0.2) * (1 - E(t, tFroid + 0.6, tFroid + 1)),
        r: -4,
      }),
    },
    () => hand(false),
  );
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tAie - 0.8 && t < G0,
      anim: (t) => ({
        x:
          lerp(2300, 1340, EASES.out(lin(t, tAie - 0.7, tTouch))) +
          260 * EASES.out(lin(t, tTouch, tTouch + 0.2)) -
          40 * Math.max(0, wob(t, tTouch + 0.2, 4, 5)),
        y: 430 - 60 * Math.max(0, wob(t, tTouch, 3, 5)),
        r: 5 + 12 * Math.max(0, wob(t, tTouch, 4, 5)),
      }),
    },
    () => hand(true),
  );
  P({
    pts: starPts(1330, 430, 110, 50, 10, 0.2),
    fill: CHAUD,
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tTouch,
    tout: tTouch + 0.5,
    to: [0, 0, 30],
    snd: false,
  });
  onomato("BRRR !", tBrrr + 0.02, 130, 150, { size: 130, dur: 1.0, k: 2, fill: "#8fd3ff" });
  onomato("AÏE !", tTouch + 0.03, 1360, 150, { size: 130, dur: 1.0, k: 1 });
  // --- « il ne fabrique pas de froid » : le flocon barré ---
  P({
    layer: "fixed",
    res: 1,
    pts: oval(330, 300, 130, 130, 28),
    smooth: true,
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    jmp: 0,
    tin: tFabrique - 0.1,
    tout: tAttrape - 0.1,
    to: [-200, 0, -10],
    from: [-200, 0, -10],
    snd: "pop",
    over: (w, h) =>
      `<g transform="translate(${w / 2} ${h / 2})" stroke="${FROID}" stroke-width="14" stroke-linecap="round"><path d="M0 -84V84M-73 -42L73 42M73 -42L-73 42"/></g>`,
  });
  verdict(430, 210, false, {
    layer: "fixed",
    res: 1,
    r: 54,
    tin: tPasFroid,
    tout: tAttrape - 0.1,
    to: [-200, 0, -10],
    jmp: 0,
  });
  // --- « il déménage la chaleur ? » : un petit camion orange fait le tour du circuit ---
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > B2 - 0.1 && t < tLiquide + 0.4,
      anim: (t) => {
        const u = lin(t, B2, tLiquide + 0.3) * 0.95,
          p = along(CIRCUIT, u);
        return { x: p[0], y: p[1], r: p[2], s: Math.min(1, (t - B2 + 0.1) * 5) };
      },
    },
    () => {
      P({ pts: rrect(-46, -34, 64, 50, 8), fill: CHAUD, stock: "sugar", lift: 8, jmp: 0 });
      P({ pts: rrect(18, -20, 34, 36, 8), fill: "#fbf8f0", stock: "sugar", lift: 8, jmp: 0 });
      for (const dx of [-28, 28])
        P({ pts: oval(dx, 20, 12, 12, 10), smooth: true, fill: INK, lift: 9, jmp: 0 });
    },
  );
  // --- la fin de la scène e : l'afficheur « 4° » sur la porte refermée ---
  P({
    pts: rrect(FX0 - 150, 250, 170, 110, 18),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 11,
    jmp: 0,
    tin: tQuatre - 0.2,
    from: [-120, 0, -8],
    snd: "chime",
    rot: -3,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 24}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="68" fill="#8cf0a0">4 °C</text>`,
  });
  label(110, 930, "il attrape la chaleur des aliments…", {
    tin: tAttrape + 0.2,
    tout: tJette - 0.1,
    fs: 54,
  });
  label(700, 930, "…et la rejette dans la cuisine", { tin: tJette + 0.2, tout: B2 + 0.2, fs: 54 });
  label(110, 60, "un liquide dans un tuyau en boucle", {
    tin: tTuyau,
    tout: C0 - 0.15,
    fs: 54,
    rot: -1.5,
  });
  label(110, 930, "porte ouverte : la cuisine se réchauffe !", {
    tin: tRechauffe - 0.2,
    tout: E3 + 0.6,
    fs: 52,
  });
  label(250, 60, "La prochaine fois : pourquoi la glace flotte ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
