/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor H : de la maison jusqu'à cent kilomètres d'altitude. La caméra monte le long d'une grande règle
//       (les nuages, la montagne, l'avion, le ballon, l'aurore), le compteur de kilomètres file, et tout en haut : le grain.
//       Puis, d'un coup, la fenêtre de la chambre vue de près : « mais je l'ai vu depuis ma fenêtre ! ». =====
{
  const S = set(
    "H",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.3 },
  );
  const H0 = COUPE.CENT,
    tPasse = cue("b-3", "passé"),
    tCent = cue("b-3", "cent"),
    tDessus = cue("b-3", "dessus"),
    tTete = cue("b-3", "tête"),
    F0 = COUPE.FENETRE,
    tGrainS = cue("b-4", "sable"),
    tVu = cue("b-4", "vu"),
    tFenetre = cue("b-4", "fenêtre"),
    PRES = Math.round((tVu - 0.2) * 30) / 30 - 1 / 60, // la coupe vers la fenêtre, entre deux images
    H1 = COUPE.VITESSE,
    SOL = 900,
    KM = 60, // pixels par kilomètre
    alt = (km) => SOL - km * KM,
    HAUT = alt(100),
    RX = 250; // la règle
  // ---------- le ciel : bleu nuit en bas, noir de l'espace en haut ----------
  P({
    pts: rect(-800, HAUT - 900, 8000, SOL - HAUT + 1500),
    fill: "url(#cielH)",
    defs: `<linearGradient id="cielH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1c"/><stop offset=".6" stop-color="#121a3c"/><stop offset="1" stop-color="#2c3d80"/></linearGradient>`,
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  semis(-700, HAUT - 800, 2700, alt(14), 230, { r: 8, seed: 3 });
  semis(4200, -500, 6800, 60, 46, { r: 9, seed: 5 });
  // ---------- le sol : les collines, la maison, les arbres, la montagne ----------
  P({
    pts: [
      [1300, SOL + 10],
      [1700, alt(8.8)],
      [1790, alt(6.6)],
      [1900, alt(7.8)],
      [2400, SOL + 10],
    ],
    fill: "#3a4470",
    stock: "roche",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [1648, alt(7.7)],
      [1700, alt(8.8)],
      [1742, alt(7.75)],
      [1716, alt(7.4)],
      [1690, alt(7.9)],
      [1668, alt(7.45)],
    ],
    fill: "#eef2ff",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: band(-800, 2800, SOL - 34, SOL + 700, 4, 22, 240),
    smooth: true,
    fill: "#1c2a52",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  maison(980, SOL - 16, { s: 0.36, night: true });
  for (const [x, sc] of [
    [700, 0.34],
    [800, 0.28],
    [1160, 0.32],
    [1260, 0.26],
  ])
    arbre(x, SOL - 12, { s: sc, night: true });
  // les nuages (jusqu'à une dizaine de kilomètres)
  cloud(620, alt(3.4), 260, { fill: "#8a93c8", lift: 3, drift: 14, wrap: 2400, alpha: 0.85 });
  cloud(1350, alt(5.5), 220, { fill: "#8a93c8", lift: 3, drift: 9, wrap: 2400, alpha: 0.85 });
  cloud(420, alt(8.6), 300, { fill: "#7a83b8", lift: 3, drift: 11, wrap: 2400, alpha: 0.8 });
  // l'avion (dix kilomètres) : il traverse, ses feux clignotent
  avion(0, alt(10.6), {
    s: 1,
    feux: true,
    anim: (t) => ({ x: 560 + 170 * (t - H0), y: 4 * Math.sin(t * 3) }),
  });
  // le ballon-sonde (trente-cinq kilomètres)
  group(
    {
      pivot: [1400, alt(35)],
      flow: true,
      anim: (t) => ({ y: 8 * Math.sin(t * 1.2), r: 3 * Math.sin(t * 0.9) }),
    },
    () => {
      P({
        pts: rect(1397, alt(35) + 100, 6, 190, 2, 1),
        fill: "#c9d0e6",
        stock: "none",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(1400, alt(35), 110, 124, 22),
        smooth: true,
        fill: "#f4f1fa",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: rrect(1372, alt(35) + 286, 56, 46, 8, 2),
        fill: "#e0a23a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    },
  );
  // de petits nuages très hauts, qui brillent dans le noir (vers quatre-vingts kilomètres)
  for (let k = 0; k < 4; k++)
    lueur(500 + k * 330, alt(76 + 3 * rnd(k)), 260, 34, "#bfe0ff", { a: 0.45 });
  // l'aurore, vers cent kilomètres : de grands voiles verts qui ondulent
  for (let k = 0; k < 7; k++)
    lueur(
      420 + k * 105 + 40 * rnd(k),
      alt(101) + 60 * rnd(k * 3),
      74,
      520 + 160 * rnd(k * 5),
      k % 2 ? "#5fe6a0" : "#8ff0d0",
      {
        a: 0.5,
        flow: true,
        anim: (t) => ({
          x: 26 * Math.sin(t * 0.9 + k),
          a: 0.55 + 0.45 * Math.sin(t * 1.6 + k * 1.7),
        }),
      },
    );
  // ---------- la grande règle des altitudes ----------
  P({
    pts: rect(RX, HAUT - 80, 64, SOL - HAUT + 80, 3, 1),
    fill: "#f6e3a0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 0.6,
    over: (w, h) =>
      Array.from(
        { length: 101 },
        (_, k) =>
          `<path d="M0 ${f1(h - k * KM)}h${k % 10 ? (k % 5 ? 20 : 32) : 50}" stroke="${INK}" stroke-width="${k % 10 ? 4 : 8}"/>`,
      ).join(""),
  });
  for (let k = 10; k <= 100; k += 10)
    P({
      pts: rect(RX + 84, alt(k) - 44, k === 100 ? 250 : 210, 88, k, 2),
      fill: "#fbf6e6",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: k % 20 ? 2 : -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="${INK}">${k} km</text>`,
    });
  // ---------- tout en haut : le trait de lumière, puis le grain, minuscule ----------
  const GX = 1180,
    GY = HAUT + 20;
  filante(GX - 620, GY - 150, GX, GY, tCent + 0.25, 0.6, { len: 360, r: 22, reste: 0.5 });
  sfx(tCent + 0.25, "chime", 0.3);
  lueur(GX, GY, 170, 170, "#fff6c8", {
    a: 0.8,
    flow: true,
    show: (t) => t > tCent + 0.8 && t < PRES,
    anim: (t) => ({ s: 0.8 + 0.2 * Math.sin(t * 5) }),
  });
  grain(GX, GY, 36, {
    show: (t) => t > tCent + 0.8 && t < PRES,
    visage: (t) => (t > tGrainS - 0.2 ? 3 : 0),
    anim: (t) => ({
      y: 6 * Math.sin(t * 2.2),
      r: 6 * Math.sin(t * 1.4) + 10 * wob(t, tGrainS - 0.2, 3, 5),
    }),
  });
  signe(GX + 150, GY - 96, "?", { r: 40, tin: tGrainS - 0.15, tout: PRES });
  // ---------- le compteur de kilomètres, fixe à l'écran ----------
  let camY = () => SOL - 330;
  const kmVu = (t) => 100 * lin(camY(t), SOL - 330, HAUT + 150);
  P({
    layer: "hud",
    pts: rrect(1290, 96, 520, 180, 34, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: H0 + 0.1,
    tout: F0,
    from: [90, 0, 6],
    over: (w, h) =>
      `<text x="${w * 0.8}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="80" fill="#fff6e0">km</text>`,
  });
  compteur(1324, 118, 3, kmVu, {
    layer: "hud",
    w: 84,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: H0 + 0.15, tout: F0, res: 1 },
  });
  sfx(H0 + 0.3, "compteur", 0.2);
  // « au-dessus de ta tête » : en bas de l'écran, la petite maison, et des pointillés qui montent jusqu'au grain
  const mini = { layer: "hud", jmp: 0, res: 1 };
  P({
    ...mini,
    pts: [
      [1100, 1010],
      [1100, 950],
      [1165, 900],
      [1230, 950],
      [1230, 1010],
    ],
    fill: "#e8c9a0",
    stock: "sugar",
    lift: 6,
    tin: tDessus - 0.2,
    tout: F0,
    from: [0, 90, 0],
    over: (w, h) =>
      `<path d="M0 ${h * 0.46}L${w / 2} 0L${w} ${h * 0.46}Z" fill="#c9503f"/><rect x="${w * 0.36}" y="${h * 0.58}" width="${w * 0.28}" height="${h * 0.26}" fill="#ffd98a"/>`,
  });
  for (let k = 0; k < 9; k++)
    P({
      ...mini,
      pts: rrect(1158, 860 - k * 44, 14, 26, 6, 2),
      fill: "#fff6c8",
      stock: "none",
      lift: 2,
      tin: tDessus - 0.1 + k * 0.05,
      tout: F0,
      from: [0, 20, 0],
      snd: false,
    });
  // ================= la fenêtre de la chambre, vue de près (« je l'ai vu depuis ma fenêtre ! ») =================
  const CX = 5300, // le milieu de la fenêtre
    CY = 640; // le rebord
  // le mur de la maison, le bord du toit
  P({
    pts: rect(CX - 1500, CY - 620, 3000, 1300, 3, 2),
    fill: "#3a3f66",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".2"/>`,
  });
  P({
    pts: rect(CX - 1600, CY - 660, 3200, 110, 3, 2),
    fill: "#7a4a52",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      Array.from({ length: 3 }, (_, j) =>
        Array.from(
          { length: 48 },
          (_, i) =>
            `<path d="M${f1(i * 70 + (j % 2) * 35 - 30)} ${f1(j * 40 + 6)}q35 26 70 0" stroke="#5a3440" stroke-width="5" fill="none" opacity=".7"/>`,
        ).join(""),
      ).join(""),
  });
  P({
    pts: rrect(CX - 1620, CY - 580, 3240, 44, 16, 3),
    fill: "#8a94a8",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  // la fenêtre ouverte : la lumière de la chambre, les rideaux, le rebord
  P({
    pts: rect(CX - 330, CY - 470, 660, 490, 5, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(CX - 300, CY - 440, 600, 440, 6, 2),
    fill: "#ffd590",
    stock: "coton",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      // l'étagère et l'affiche de la chambre, au fond
      `<rect x="${w * 0.08}" y="${h * 0.2}" width="${w * 0.3}" height="10" fill="#b9814a"/><rect x="${w * 0.1}" y="${h * 0.08}" width="22" height="${h * 0.12}" fill="#d9503f"/><rect x="${w * 0.15}" y="${h * 0.05}" width="26" height="${h * 0.15}" fill="#3d7fb8"/><rect x="${w * 0.21}" y="${h * 0.1}" width="20" height="${h * 0.1}" fill="#5f9a4c"/>` +
      `<rect x="${w * 0.66}" y="${h * 0.1}" width="${w * 0.24}" height="${h * 0.3}" fill="#fffdf6"/><circle cx="${w * 0.78}" cy="${h * 0.25}" r="${w * 0.07}" fill="#f2b134"/>`,
  });
  lueur(CX, CY - 220, 760, 620, "#ffcf8a", { a: 0.5 });
  for (const d of [-1, 1])
    P({
      pts: [
        [CX + d * 300, CY - 440],
        [CX + d * 180, CY - 440],
        [CX + d * 226, CY - 210],
        [CX + d * 200, CY],
        [CX + d * 300, CY],
      ],
      smooth: true,
      fill: "#6a5aa8",
      stock: "coton",
      lift: 3,
      jmp: 0,
      pivot: [CX + d * 300, CY - 440],
      flow: true,
      anim: (t) => ({ sx: 1 + 0.05 * Math.sin(t * 1.6 + d) }),
    });
  // le nounours, assis sur le rebord de la fenêtre : il montre le ciel
  P({
    pts: rect(CX - 350, CY - 6, 700, 40, 9, 2),
    fill: "#efe6d2",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  nounours(CX - 30, CY - 4, {
    s: 1.3,
    piedsDevant: true,
    visage: () => 1,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [PRES, 60],
            [PRES + 0.25, 150, "back"],
          ]) +
          8 * Math.sin(t * 14)
        : 20,
    anim: (t) => ({ y: -26 * Math.max(0, wob(t, PRES + 0.05, 2.6, 4)), r: 3 * Math.sin(t * 2) }),
  });
  // un pot de fleurs sur le rebord
  P({
    pts: [
      [CX + 190, CY - 6],
      [CX + 290, CY - 6],
      [CX + 274, CY - 76],
      [CX + 206, CY - 76],
    ],
    fill: "#c9603f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  for (let k = 0; k < 3; k++)
    P({
      pts: starPts(CX + 214 + k * 26, CY - 110 - (k % 2) * 26, 22, 10, 5, k),
      fill: ["#e86a8a", "#ffe14d", "#e86a8a"][k],
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [CX + 214 + k * 26, CY - 76],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 2 + k) }),
    });
  // dans le ciel, tout là-haut : un deuxième trait de lumière, minuscule
  filante(CX + 240, CY - 960, CX + 900, CY - 780, tFenetre - 0.15, 0.6, { len: 280, r: 20 });
  sfx(tFenetre - 0.15, "chime", 0.26);
  sfx(PRES, "whoosh", 0.3);
  // ---------- la caméra ----------
  const keys = camKeys([
    [H0 - 0.3, { x: 1040, y: SOL - 330, z: 1.1 }],
    [H0 + 0.15, { x: 1040, y: SOL - 340, z: 1.1 }, "lin"],
    [tCent + 0.3, { x: 1010, y: HAUT + 150, z: 1.0 }, "io"],
    [tDessus, { x: 1020, y: HAUT + 140, z: 1.05 }, "lin"],
    [F0 - 0.02, { x: 1040, y: HAUT + 130, z: 1.12 }, "lin"],
    [F0, { x: GX + 30, y: GY - 10, z: 2.4 }, "hold"],
    [PRES - 0.02, { x: GX + 30, y: GY - 10, z: 2.7 }, "lin"],
    [PRES, { x: CX + 300, y: CY - 440, z: 1.24 }, "hold"],
    [tFenetre + 0.2, { x: CX + 330, y: CY - 500, z: 1.14 }, "out"],
    [H1 + 0.3, { x: CX + 340, y: CY - 510, z: 1.12 }, "lin"],
  ]);
  S.cam = keys;
  camY = (t) => keys(t).y;
  S.ones = (t) => (t > H0 && t < tCent + 0.6) || (t > PRES - 0.1 && t < tFenetre + 0.4);
}
