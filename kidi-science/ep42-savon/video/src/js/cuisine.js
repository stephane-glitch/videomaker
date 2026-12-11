/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : la cuisine. L'huile versée dans l'eau (elle reste en boules, bien à part), les mains pleines de beurre
// sous le robinet (l'eau glisse sur le gras, la saleté reste collée dedans), puis le bon geste : frotter trente secondes.
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tProbleme = cue("b-1", "problème"),
    tMelangent = cue("b-1", "mélangent"),
    tVerse = cue("b-1", "Verse"),
    tHuile = cue("b-1", "huile"),
    tBoules = cue("b-1", "boules"),
    tPart = cue("b-1", "part"),
    B2 = cue("b-2"),
    tBeurre = cue("b-2", "beurre"),
    tGrasses = cue("b-2", "grasses"),
    tRobinet = cue("b-2", "robinet"),
    B3 = cue("b-3"),
    tGlisse = cue("b-3", "glisse"),
    tEmporter = cue("b-3", "emporter"),
    tSalete = cue("b-3", "saleté"),
    tCollee = cue("b-3", "collée"),
    C0 = T("c"),
    R0 = cue("d-2", "Mais") - 0.2,
    tTemps = cue("d-2", "temps"),
    tFrotte = cue("d-2", "frotte"),
    tTrente = cue("d-2", "trente"),
    E0 = T("e");
  const TABLE = 820,
    JX0 = 250,
    JX1 = 720,
    JY0 = 380,
    LV = 520; // le bocal d'eau
  const HX = 1420,
    HY = 900; // la main
  const tPour = tVerse + 0.1; // l'huile coule
  const rub = (t) => E(t, tFrotte - 0.2, E0 - 0.6); // le savon fait son travail
  S.ones = (t) => t > tFrotte - 0.2 && t < E0;
  sfx(tPour, "goutte", 0.5);
  sfx(tHuile + 0.2, "bulles", 0.4);
  sfx(B2 + 0.3, "pluie", 0.28);
  sfx(tSalete, "pop", 0.5);
  sfx(R0 + 0.2, "bulles", 0.5);
  sfx(tFrotte, "compteur", 0.35);
  sfx(E0 - 0.6, "chime", 0.45);
  S.cam = camKeys([
    [B0, { x: 620, y: 560, z: 1.15 }, "hold"],
    [tMelangent, { x: 600, y: 560, z: 1.22 }, "lin"],
    [tHuile, { x: 490, y: 520, z: 1.5 }],
    [tBoules, { x: 488, y: 500, z: 1.56 }, "lin"],
    [tPart + 0.3, { x: 490, y: 470, z: 1.8 }],
    [B2, { x: 494, y: 468, z: 1.86 }, "lin"],
    [B2 + 0.8, { x: 1380, y: 520, z: 1.2 }],
    [tRobinet, { x: 1390, y: 510, z: 1.26 }, "lin"],
    [tGlisse, { x: 1410, y: 480, z: 1.5 }],
    [tEmporter, { x: 1414, y: 476, z: 1.56 }, "lin"],
    [tSalete + 0.3, { x: 1420, y: 540, z: 2.5 }],
    [C0, { x: 1424, y: 544, z: 2.7 }, "lin"],
    // « frotte bien partout, pendant trente secondes »
    [R0, { x: 1380, y: 500, z: 1.25 }, "hold"],
    [tFrotte, { x: 1390, y: 490, z: 1.32 }, "lin"],
    [E0, { x: 1400, y: 480, z: 1.45 }, "lin"],
  ]);
  // --- le mur, le plan de travail ---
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
  fenetre(820, 80, 300, 330, { layer: "board" });
  P({
    layer: "board",
    pts: rect(120, 250, 520, 24, 3, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  [
    [190, 80, 130, "#d9486e"],
    [310, 100, 100, "#3a9d6e"],
    [440, 70, 160, "#4a7fd0"],
    [560, 90, 110, "#f2812e"],
  ].forEach(([x, w, h, fill]) =>
    P({
      layer: "board",
      pts: rrect(x - w / 2, 250 - h, w, h, 14),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
    }),
  );
  P({
    pts: band(-500, 2420, TABLE, 1500, 4, 5, 200),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, TABLE + 4, 2920, 24, 2, 2),
    fill: "#e0b077",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- le bocal d'eau, et l'huile qu'on y verse ---
  const cb = clipbox(JX0 + 14, JY0, JX1 - JX0 - 28, TABLE - JY0 - 12);
  P({
    into: cb,
    pts: rect(JX0 + 14, LV, JX1 - JX0 - 28, 400),
    fill: "#5fb0e0",
    alpha: 0.9,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 2 * Math.sin(t * 2.2) - 14 * E(t, tPour, tBoules) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/>`,
  });
  // les boules d'huile : elles plongent, remontent, et restent à part, à la surface
  for (let i = 0; i < 11; i++) {
    const r = 26 + rnd(i * 3 + 1) * 22,
      tx = JX0 + 60 + ((i * 97) % (JX1 - JX0 - 120)),
      t0 = tPour + 0.2 + i * 0.16;
    P({
      into: cb,
      pts: oval(0, 0, r, r * 0.9, 14),
      smooth: true,
      fill: "#f2b134",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        const u = t - t0,
          dive = Math.sin(Math.min(1, u / 1.1) * Math.PI) * (170 + (i % 3) * 50),
          sx = lerp(490, tx, EASES.out(lin(u, 0, 1.2)));
        return {
          x: sx + 5 * Math.sin(t * 1.6 + i),
          y: LV - 24 + dive + 5 * Math.sin(t * 2 + i) + (u > 1.1 ? (i % 2) * 18 : 0),
          s: Math.min(1, u * 4),
        };
      },
      over: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="6" fill="#ffe08a"/>`,
    });
  }
  P({
    pts: rect(JX0 - 10, JY0 - 10, JX1 - JX0 + 20, TABLE - JY0 + 12),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${JX0} ${JY0}V${TABLE - 34}Q${JX0} ${TABLE - 6} ${JX0 + 30} ${TABLE - 6}H${JX1 - 30}Q${JX1} ${TABLE - 6} ${JX1} ${TABLE - 34}V${JY0}" fill="#ffffff" fill-opacity=".12" stroke="#e9f6ff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M${JX0 + 34} ${JY0 + 40}V${TABLE - 90}" stroke="#ffffff" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`,
  });
  // la bouteille d'huile : elle se penche et verse
  const pour = (t) =>
    EASES.io(lin(t, tVerse - 0.5, tVerse + 0.1)) *
    (1 - EASES.io(lin(t, tBoules - 0.2, tBoules + 0.4)));
  group(
    {
      pivot: [640, 300],
      flow: true,
      show: (t) => t < B2 + 0.8,
      anim: (t) => ({
        r: -115 * pour(t),
        x: -40 * pour(t),
        y:
          -30 * pour(t) -
          620 * (1 - EASES.out(lin(t, tVerse - 1.3, tVerse - 0.6))) -
          700 * EASES.in(lin(t, tPart + 0.2, tPart + 0.9)),
      }),
    },
    () => {
      P({
        pts: rrect(600, 130, 130, 280, 30),
        fill: "#f2b134",
        alpha: 0.9,
        stock: "sugar",
        lift: 8,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="18" y="${h * 0.34}" width="${w - 36}" height="${h * 0.34}" rx="8" fill="#fbf8f0"/>`,
      });
      P({ pts: rect(640, 80, 50, 60), fill: "#f2b134", stock: "sugar", lift: 7, jmp: 0 });
      P({ pts: rrect(632, 56, 66, 34, 10), fill: "#3a9d6e", stock: "sugar", lift: 9, jmp: 0 });
    },
  );
  P({
    pts: rect(478, 250, 22, LV - 250),
    fill: "#f2b134",
    lift: 2,
    jmp: 0,
    pivot: [489, 250],
    flow: true,
    show: (t) => pour(t) > 0.85,
    anim: (t, st) => ({ sx: [1, 0.7][st % 2] }),
  });
  // --- le lavabo, le robinet, l'eau qui coule ---
  const TX = HX - 30;
  P({ pts: rect(TX + 190, 160, 44, 500), fill: "#8b95a6", stock: "sugar", lift: 6, jmp: 0 });
  P({ pts: rrect(TX - 30, 150, 270, 50, 24), fill: "#8b95a6", stock: "sugar", lift: 7, jmp: 0 });
  P({ pts: rect(TX - 30, 190, 44, 50), fill: "#8b95a6", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: oval(TX + 212, 140, 40, 28, 12),
    smooth: true,
    fill: "#4a7fd0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  const water = (t) => (t > B2 + 0.2 && t < C0) || (t > R0 - 0.5 && t < tFrotte - 0.1);
  for (let k = 0; k < 2; k++)
    P({
      pts: rect(TX - 22, 238, 28, 190, k + 3, 3),
      fill: k ? "#bfe6ff" : "#8fd0f5",
      alpha: 0.9,
      lift: 1,
      jmp: 0,
      show: (t, st) => water(t) && st % 2 === k,
    });
  // --- la main pleine de beurre ---
  const PATCH = [
    [-40, -180, 62, 46],
    [50, -90, 50, 40],
    [-66, -390, 26, 44],
    [52, -430, 24, 40],
  ];
  mainOuverte(HX, HY, {
    s: 1,
    sleeve: "#d9482f",
    fripe: () => 0,
    wig: (t) => 0.4 * E(t, tGrasses - 0.2, tGrasses + 0.2) * (1 - E(t, tGlisse, tGlisse + 0.4)),
    anim: (t) => ({
      y:
        720 * (1 - EASES.back(lin(t, B2 + 0.2, B2 + 0.8))) * (t < C0 + 1 ? 1 : 0) +
        5 * Math.sin(t * 2),
      x:
        t > R0
          ? 26 * Math.sin(t * 13) * E(t, tFrotte - 0.2, tFrotte) * (1 - E(t, E0 - 0.5, E0 - 0.2))
          : 0,
      r: -3 + 2 * Math.sin(t * 1.4),
    }),
    more: (base, s) => {
      // les plaques de beurre, et la saleté collée dedans
      PATCH.forEach(([dx, dy, rx, ry], i) => {
        P({
          ...base,
          pts: blob(HX + dx, HY + dy, rx, ry, 9, i + 4, 0.18),
          smooth: true,
          fill: "#f7d774",
          stock: "sugar",
          lift: 8,
          flow: true,
          show: (t) => rub(t) < 0.9 - i * 0.15,
          anim: (t) => ({ s: 1 - 0.5 * rub(t) + 0.04 * Math.sin(t * 3 + i) }),
        });
        [0, 1].forEach((j) =>
          P({
            ...base,
            pts: blob(HX + dx - 14 + j * 26, HY + dy - 6 + j * 10, 9, 7, 6, i * 2 + j, 0.3),
            fill: "#6b6258",
            lift: 9,
            flow: true,
            show: (t) => rub(t) < 0.8 - i * 0.15,
            anim: (t) => ({
              s:
                1 +
                0.5 * Math.max(0, wob(t, tSalete + (i * 2 + j) * 0.06, 3, 5)) +
                0.6 * Math.max(0, wob(t, tCollee + (i * 2 + j) * 0.05, 3, 5)),
            }),
          }),
        );
      });
    },
  });
  // l'eau glisse sur le gras : des gouttes qui roulent sans rien emporter
  for (let i = 0; i < 7; i++)
    P({
      pts: oval(0, 0, 10, 14, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 9,
      jmp: 0,
      flow: true,
      show: (t) => water(t) && t > B2 + 0.8,
      anim: (t) => {
        const u = (((t * 0.9 + i / 7) % 1) + 1) % 1;
        return {
          x: HX - 130 + i * 44 + 30 * Math.sin(u * 6 + i),
          y: 440 + 430 * u,
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // --- l'autre main, pour frotter, et la mousse ---
  mainOuverte(HX + 60, HY - 40, {
    s: 1,
    sleeve: "#d9482f",
    fripe: () => 0,
    show: (t) => t > R0 - 0.2,
    anim: (t) => ({
      y: 760 * (1 - EASES.back(lin(t, R0, R0 + 0.5))),
      x: -34 * Math.sin(t * 13) * E(t, tFrotte - 0.2, tFrotte) * (1 - E(t, E0 - 0.5, E0 - 0.2)),
      r: 14,
      sx: -1,
    }),
  });
  bubbles(HX - 240, 260, 520, 460, 14, {
    r: 18,
    speed: 46,
    fill: "#ffffff",
    alpha: 0.9,
    jmp: 0,
    show: (t) => t > R0 + 0.3,
  });
  // le lavabo
  P({
    pts: [
      [980, 800],
      [1880, 800],
      [1830, 1000],
      [1720, 1100],
      [1140, 1100],
      [1030, 1000],
    ],
    fill: "#fbfcfe",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(950, 772, 960, 50, 24),
    fill: "#ffffff",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
  });
  // le compteur : trente secondes
  const cg = { tin: tFrotte - 0.3, from: [0, -160, 0], jmp: 0 };
  P({
    ...cg,
    pts: rrect(1010, 110, 330, 190, 24),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 8,
    snd: "pop",
    rot: -2,
  });
  compteur(1040, 140, 2, (t) => 30 * lin(t, tFrotte - 0.1, E0 - 0.7), {
    w: 76,
    h: 110,
    g: cg,
    fill: "#fbf8f0",
  });
  P({
    ...cg,
    snd: false,
    pts: rect(1216, 180, 110, 70),
    fill: "none",
    lift: 9,
    pad: 6,
    free: `<text x="1220" y="236" font-family="Fredoka" font-weight="700" font-size="64" fill="#8cf0a0">s</text>`,
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: starPts(HX - 160 + i * 80, 330 + (i % 2) * 70, 28, 11, 4, 0.4),
      fill: "#fffbe6",
      lift: 10,
      jmp: 0,
      flow: true,
      show: (t) => t > E0 - 0.7,
      anim: (t) => ({
        s: EASES.back(lin(t, E0 - 0.7 + i * 0.05, E0 - 0.4 + i * 0.05)),
        r: 40 * Math.sin(t * 3 + i),
      }),
    });
  P({
    layer: "front",
    pts: rrect(-300, 930, 520, 400, 40),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "l'eau et le gras ne se mélangent pas", { tin: tBoules, tout: B2 + 0.5, fs: 54 });
  label(110, 930, "l'eau glisse sur le gras", { tin: tGlisse + 0.2, tout: tSalete - 0.1, fs: 54 });
  label(110, 930, "la saleté reste collée dans le gras", {
    tin: tCollee - 0.2,
    tout: C0 - 0.3,
    fs: 54,
  });
  label(110, 930, "on frotte partout : 30 secondes", {
    tin: tFrotte + 0.2,
    tout: E0 - 0.3,
    fs: 54,
  });
}
