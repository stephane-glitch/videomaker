/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor K : le genou et sa petite cicatrice (une peau réparée vite, un peu différente).
// Décor C : le lavabo. On lave la coupure à l'eau et au savon, on met un pansement… et le savon pose la question suivante.
{
  const S = set("K", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const K0 = cue("e-2") - 0.25,
    tMarque = cue("e-2", "marque"),
    tGenou = cue("e-2", "genou"),
    E3 = cue("e-3"),
    tCicatrice = cue("e-3", "cicatrice"),
    tProfonde = cue("e-3", "profonde"),
    tVite = cue("e-3", "vite"),
    tDifferente = cue("e-3", "différente"),
    K1 = cue("e-4") - 0.25;
  sfx(tMarque, "pop", 0.5);
  sfx(tCicatrice + 0.3, "pop", 0.5);
  sfx(tVite - 0.3, "whoosh", 0.25);
  S.cam = camKeys([
    [K0, { x: 900, y: 560, z: 1.1 }, "hold"],
    [tMarque, { x: 880, y: 540, z: 1.2 }, "lin"],
    [tGenou, { x: 820, y: 470, z: 1.9 }],
    [E3, { x: 824, y: 466, z: 2.0 }, "lin"],
    [tCicatrice + 0.6, { x: 1060, y: 500, z: 1.15 }],
    [tProfonde, { x: 1066, y: 500, z: 1.2 }, "lin"],
    [tVite, { x: 1330, y: 470, z: 1.7 }],
    [K1, { x: 1336, y: 466, z: 1.8 }, "lin"],
  ]);
  // la chambre : un mur, un tapis
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f6e3c3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 900, 1500, 4, 5, 200),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  fenetre(120, 80, 300, 320, { layer: "board" });
  // la jambe pliée : la cuisse (avec le short), le genou, le tibia
  group(
    {
      pivot: [820, 470],
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.2), y: 4 * Math.sin(t * 1.6) }),
    },
    () => {
      P({
        pts: rrect(760, 420, 230, 900, 110),
        fill: PEAU,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1,
      });
      P({
        pts: rrect(-400, 340, 1400, 260, 126),
        fill: PEAU,
        stock: "sugar",
        lift: 7,
        jmp: 0,
        res: 1,
      });
      P({
        pts: rrect(-500, 320, 760, 300, 60),
        fill: "#2f6fd0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
      });
      // la cicatrice : une petite marque plus claire
      P({
        pts: blob(860, 470, 62, 15, 10, 3, 0.1),
        smooth: true,
        fill: "#fdeee2",
        stock: "fine",
        lift: 1,
        jmp: 0,
        rot: 24,
        flow: true,
        anim: (t) => ({
          s: 1 + 0.35 * Math.max(0, wob(t, tMarque, 2.5, 4)) + 0.04 * Math.sin(t * 4),
        }),
        over: (w, h) =>
          [0, 1, 2, 3]
            .map(
              (i) =>
                `<rect x="${24 + i * 26}" y="${h / 2 - 12}" width="4" height="24" fill="#f3d3c0"/>`,
            )
            .join(""),
      });
    },
  );
  // --- la loupe : à gauche la peau d'origine (des fibres croisées), à droite la cicatrice (des fibres toutes dans le même sens) ---
  const LX = 1330,
    LY = 470,
    LR = 250,
    tL = tCicatrice + 0.3;
  P({
    pts: oval(LX, LY, LR + 22, LR + 22, 40),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tL,
    from: [0, 0, -30],
    snd: false,
  });
  P({
    pts: strip(
      [
        [LX - LR - 10, LY + 40],
        [930, 480],
      ],
      14,
      6,
    ),
    fill: "#fbf8f0",
    lift: 9,
    jmp: 0,
    tin: tL + 0.1,
    snd: false,
  });
  const cb = clipbox(LX - LR, LY - LR, 2 * LR, 2 * LR, "world", true);
  const on = (t) => t > tL + 0.12;
  P({
    into: cb,
    pts: rect(LX - LR, LY - LR, 2 * LR, 2 * LR),
    fill: PEAU,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: on,
  });
  P({
    into: cb,
    pts: rect(LX, LY - LR, LR, 2 * LR),
    fill: "#fdeee2",
    stock: "fine",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: on,
  });
  for (let i = 0; i < 14; i++)
    for (const d of [-1, 1])
      P({
        into: cb,
        pts: rect(LX - LR - 40 + i * 24 + (d > 0 ? 0 : 12), LY - 4, 300, 8),
        fill: d > 0 ? "#e3a583" : "#d99a78",
        lift: 0,
        pad: 2,
        jmp: 0,
        rot: d * 45,
        pivot: [LX - LR / 2, LY + (i - 7) * 40],
        show: (t) => on(t) && i < 12,
        flow: true,
        anim: (t) => ({ y: (i - 6) * 44, x: -60, a: 0.9 }),
      });
  for (let i = 0; i < 11; i++)
    P({
      into: cb,
      pts: rect(LX + 10, LY - LR + 30 + i * 44, LR + 20, 9),
      fill: "#eec3ab",
      lift: 0,
      pad: 2,
      jmp: 0,
      pivot: [LX + 10, LY - LR + 34 + i * 44],
      flow: true,
      show: (t) => t > tVite - 0.3 + i * 0.05,
      anim: (t) => ({
        sx: Math.max(0.02, EASES.out(lin(t, tVite - 0.3 + i * 0.05, tVite - 0.05 + i * 0.05))),
      }),
    });
  P({
    into: cb,
    pts: rect(LX - 5, LY - LR, 10, 2 * LR),
    fill: "#fbf8f0",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: on,
  });
  label(110, 930, "une cicatrice", { tin: tCicatrice, tout: tProfonde + 0.2, fs: 58 });
  label(110, 930, "réparée vite : une peau un peu différente", {
    tin: tVite + 0.2,
    tout: K1 - 0.3,
    fs: 52,
  });
}
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const C0 = cue("e-6", "Lave") - 0.25,
    tEau = cue("e-6", "eau"),
    tSavon = cue("e-6", "savon"),
    tPansement = cue("e-6", "pansement"),
    tLaisse = cue("e-6", "laisse"),
    tTravailler = cue("e-6", "travailler"),
    Z0 = T("z"),
    tFort = cue("z-1", "fort"),
    tSavonZ = cue("z-1", "savon"),
    tCommentZ = cue("z-1", "comment"),
    tSalete = cue("z-1", "saleté"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const HX = 980,
    HY = 900,
    SX = 1500,
    SY = 660; // le savon
  const tBand = tPansement - 0.05;
  S.ones = (t) => t > tBand - 0.4 && t < tBand + 0.5;
  sfx(C0 + 0.1, "pluie", 0.3);
  sfx(tSavon, "bulles", 0.45);
  sfx(tBand + 0.1, "pop", 0.6);
  sfx(tTravailler, "chime", 0.4);
  sfx(tSavonZ, "pop", 0.5);
  sfx(tSalete, "bulles", 0.4);
  S.cam = camKeys([
    [C0, { x: 960, y: 540, z: 1.05 }, "hold"],
    [tEau, { x: 965, y: 500, z: 1.2 }, "lin"],
    [tSavon + 0.3, { x: 1000, y: 540, z: 1.4 }],
    [tBand - 0.3, { x: 1000, y: 536, z: 1.46 }, "lin"],
    [tBand + 0.3, { x: 920, y: 540, z: 2.0 }],
    [tTravailler, { x: 924, y: 536, z: 2.1 }, "lin"],
    [Z0 + 0.3, { x: 960, y: 540, z: 1.05 }],
    [tSavonZ - 0.2, { x: 965, y: 536, z: 1.1 }, "lin"],
    [tSavonZ + 0.5, { x: SX - 40, y: SY - 40, z: 1.9 }],
    [Z2, { x: SX - 36, y: SY - 44, z: 2.0 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 950, y: 544, z: 1.05 }, "lin"],
  ]);
  // --- le mur carrelé, le miroir ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#bfe3e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, i) => `<rect x="${i * 135}" y="0" width="5" height="${h}" fill="#a2d2ce"/>`,
      ).join("") +
      Array.from(
        { length: 15 },
        (_, i) => `<rect x="0" y="${i * 135}" width="${w}" height="5" fill="#a2d2ce"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: rrect(160, 60, 360, 430, 40),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rrect(184, 84, 312, 382, 28),
    fill: "#dff3ff",
    stock: "fine",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M30 ${h - 40}L${w * 0.5} 30" stroke="#fff" stroke-width="22" opacity=".7"/>`,
  });
  // --- le robinet et le filet d'eau ---
  const TX = 980;
  P({ pts: rect(TX + 150, 120, 44, 420), fill: "#8b95a6", stock: "sugar", lift: 6, jmp: 0 });
  P({ pts: rrect(TX - 30, 110, 230, 50, 24), fill: "#8b95a6", stock: "sugar", lift: 7, jmp: 0 });
  P({ pts: rect(TX - 30, 150, 44, 50), fill: "#8b95a6", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: oval(TX + 172, 100, 40, 28, 12),
    smooth: true,
    fill: "#4a7fd0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  for (let k = 0; k < 2; k++)
    P({
      pts: rect(TX - 22, 198, 28, 520, k + 3, 3),
      fill: k ? "#bfe6ff" : "#8fd0f5",
      alpha: 0.9,
      lift: 1,
      jmp: 0,
      show: (t, st) => t < Z0 + 0.6 && st % 2 === k,
    });
  // --- la main : elle se lave, puis reçoit son pansement ---
  mainOuverte(HX, HY, {
    s: 0.95,
    sleeve: "#d9482f",
    fripe: () => 0,
    wig: (t) =>
      0.5 * E(t, tEau - 0.2, tEau + 0.2) * (1 - E(t, tBand - 0.5, tBand - 0.2)) +
      0.7 * E(t, tFort - 0.3, tFort) * (1 - E(t, tSavonZ - 0.3, tSavonZ)),
    anim: (t) => ({
      y: 700 * (1 - EASES.back(lin(t, C0 + 0.1, C0 + 0.6))) + 5 * Math.sin(t * 2),
      r: -3 + 4 * Math.sin(t * 2.6) * E(t, tEau, tEau + 0.3) * (1 - E(t, tBand - 0.5, tBand - 0.2)),
    }),
    more: (base, s, tips) => {
      const [ix, iy] = tips[0];
      // la croûte, puis le pansement par-dessus
      P({
        ...base,
        pts: blob(ix, iy + 60, 22, 9, 8, 2, 0.1),
        smooth: true,
        fill: "#8a4a2a",
        lift: 8,
        rot: -20,
      });
      P({
        ...base,
        pts: rrect(ix - 62, iy + 34, 124, 54, 22),
        fill: "#eab98a",
        stock: "sugar",
        lift: 9,
        tin: tBand,
        from: [-500, -200, -40],
        snd: false,
        over: (w, h) =>
          `<rect x="${w / 2 - 24}" y="6" width="48" height="${h - 12}" rx="6" fill="#fbf8f0"/>` +
          [0, 1, 2]
            .map(
              (i) =>
                `<circle cx="${14}" cy="${14 + i * 13}" r="2.4" fill="#c9966a"/><circle cx="${w - 14}" cy="${14 + i * 13}" r="2.4" fill="#c9966a"/>`,
            )
            .join(""),
      });
    },
  });
  // la mousse du savon sur la main
  bubbles(HX - 150, 300, 300, 330, 8, {
    r: 14,
    speed: 40,
    fill: "#ffffff",
    alpha: 0.85,
    jmp: 0,
    show: (t) => t > tSavon - 0.2 && t < tBand - 0.2,
  });
  // --- le lavabo ---
  P({
    pts: [
      [460, 760],
      [1760, 760],
      [1700, 1000],
      [1560, 1100],
      [660, 1100],
      [520, 1000],
    ],
    smooth: false,
    fill: "#fbfcfe",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(420, 730, 1380, 52, 26),
    fill: "#ffffff",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
  });
  // --- le savon et ses bulles ---
  group(
    {
      pivot: [SX, SY + 60],
      flow: true,
      anim: (t) => ({
        y:
          -40 * Math.max(0, wob(t, tSavon - 0.1, 2.5, 4)) -
          30 * Math.max(0, wob(t, tSavonZ, 2.5, 4)),
        r: 4 * wob(t, tSavon - 0.1, 2.5, 4) + 5 * wob(t, tSavonZ, 2.5, 4),
      }),
    },
    () => {
      P({
        pts: rrect(SX - 130, SY + 54, 260, 26, 12),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 10,
        jmp: 0,
      });
      P({
        pts: rrect(SX - 110, SY - 20, 220, 84, 36),
        fill: "#f6a5c0",
        stock: "sugar",
        lift: 11,
        jmp: 0,
        over: (w, h) =>
          `<rect x="${w * 0.2}" y="${h * 0.3}" width="${w * 0.6}" height="${h * 0.4}" rx="14" fill="none" stroke="#e77fa3" stroke-width="6"/><path d="M24 20q40 -12 80 -6" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`,
      });
    },
  );
  bubbles(SX - 120, SY - 260, 240, 240, 6, {
    r: 16,
    speed: 34,
    fill: "#ffffff",
    alpha: 0.8,
    jmp: 0,
  });
  // la saleté : une petite tache grise, et le point d'interrogation
  P({
    pts: blob(SX - 250, SY - 150, 46, 34, 9, 6, 0.25),
    fill: "#6b6258",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tSalete - 0.3,
    from: [-80, 0, -30],
    snd: false,
    flow: true,
    anim: (t) => ({ x: 10 * Math.sin(t * 5), r: 10 * Math.sin(t * 4) }),
    over: (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.45}" r="5" fill="#fff"/><circle cx="${w * 0.62}" cy="${h * 0.45}" r="5" fill="#fff"/><circle cx="${w * 0.38}" cy="${h * 0.47}" r="2.2" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.47}" r="2.2" fill="${INK}"/>`,
  });
  letters("?", SX + 150, SY - 330, {
    size: 130,
    tin: tCommentZ,
    shift: 2,
    jmp: 0,
    snd: false,
    anim: (t) => ({ y: 10 * Math.sin(t * 2.4), r: 8 * Math.sin(t * 1.7) }),
  });
  verdict(HX + 330, 300, true, { r: 64, tin: tTravailler, tout: Z0 + 0.4, jmp: 0 });
  P({
    layer: "front",
    pts: rrect(-300, 950, 560, 400, 60),
    fill: "#f2812e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 60, "de l'eau, du savon, un pansement", {
    tin: tPansement + 0.3,
    tout: Z0 + 0.2,
    fs: 54,
    rot: -1.5,
  });
  label(170, 60, "La prochaine fois : comment marche le savon ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
