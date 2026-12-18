/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : l'araignée en très gros plan, sur une feuille. Les filières (ses « robinets »), le liquide qui devient un fil,
//           puis l'épreuve de force : le fil d'araignée contre le fil d'acier.
{
  const S = set(
    "B",
    [
      ["sky", 0.2],
      ["far", 0.55, 4],
      ["world", 1],
      ["front", 1.2, 3],
    ],
    { res: 2 },
  );
  const tFil = cue("b-1", "fil"),
    tVentre = cue("b-1", "ventre"),
    tRobinets = cue("b-1", "robinets"),
    tFilieres = cue("b-1", "filières"),
    tLiquide = cue("b-1", "liquide"),
    tDevient = cue("b-1", "devient"),
    tTire = cue("b-1", "tire"),
    B2 = cue("b-2"),
    tFin = cue("b-2", "fin"),
    tCostaud = cue("b-3", "costaud"),
    tPoids = cue("b-3", "poids"),
    tPlus = cue("b-3", "plus"),
    tAcier = cue("b-3", "acier");
  const AX = 620, // l'araignée
    AY = 470,
    AS = 1.5,
    FX = AX, // les filières
    FY = AY + 118 * AS,
    PX = 1900, // le banc d'essai
    SX = PX - 250, // le fil d'araignée
    MX = PX + 250, // le fil d'acier
    BY = 250, // la branche
    PY = 640, // les plateaux
    tCasse = tAcier + 0.1,
    tire = (t) => E(t, tDevient - 0.2, tTire + 0.6),
    chute = (t) => (t < tCasse ? 0 : Math.min(900, 1700 * (t - tCasse) * (t - tCasse)));
  S.ones = (t) => (t > tLiquide - 0.2 && t < tTire + 0.6) || (t > tCasse - 0.2 && t < tCasse + 0.8);
  S.jump = jumpAt([
    [tCostaud, 0.3],
    [tPoids, 0.3],
    [tPlus, 0.3],
    [tCasse, 0.7],
  ]);
  sfx(tFil, "pop", 0.35);
  sfx(tRobinets, "goutte", 0.4);
  sfx(tLiquide, "goutte", 0.4);
  sfx(tDevient, "whoosh", 0.25);
  sfx(B2 - 0.2, "whoosh", 0.35);
  sfx(tCostaud, "pop-gros", 0.4);
  sfx(tPoids, "pop-gros", 0.4);
  sfx(tPlus, "pop-gros", 0.4);
  sfx(tCasse, "claquement", 0.7);
  sfx(tCasse + 0.45, "chute", 0.4);
  S.cam = camKeys([
    [COUPE.B1, { x: AX + 40, y: AY + 20, z: 1.2 }],
    [tVentre - 0.3, { x: AX + 30, y: AY + 30, z: 1.3 }, "lin"],
    [tVentre + 0.5, { x: FX, y: FY + 40, z: 2.3 }],
    [tLiquide - 0.2, { x: FX, y: FY + 50, z: 2.5 }, "lin"],
    [tDevient + 0.4, { x: FX + 20, y: FY + 150, z: 1.8 }],
    [B2 - 0.25, { x: FX + 24, y: FY + 160, z: 1.9 }, "lin"],
    [B2 + 0.3, { x: PX, y: 500, z: 1.0 }],
    [tAcier - 0.2, { x: PX, y: 510, z: 1.1 }, "lin"],
    [tCasse + 0.4, { x: PX - 60, y: 520, z: 1.2 }],
    [COUPE.C1, { x: PX - 70, y: 520, z: 1.26 }, "lin"],
  ]);
  // --- le fond : le jardin, flou ---
  P({
    layer: "sky",
    pts: rect(-700, -500, 4300, 2100),
    fill: "#bfe6c8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="fondB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfeeda"/><stop offset=".5" stop-color="#9fd4ac"/><stop offset="1" stop-color="#6fb486"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#fondB)"/>`,
  });
  for (let i = 0; i < 16; i++)
    P({
      layer: "far",
      pts: blob(
        -300 + i * 250 + rnd(i) * 90,
        200 + rnd(i + 5) * 700,
        170 + rnd(i + 2) * 110,
        140 + rnd(i + 3) * 70,
        10,
        i,
        0.14,
      ),
      smooth: true,
      fill: ["#5aa474", "#3f8a5c", "#7fc08e", "#f6b8c6", "#ffe07a"][i % 5],
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 10 * Math.sin(t * 0.6 + i) }),
    });
  // --- la grande feuille ---
  P({
    pts: [
      [40, 520],
      [220, 260],
      [520, 150],
      [860, 170],
      [1130, 330],
      [1230, 560],
      [1120, 800],
      [860, 960],
      [520, 1000],
      [230, 880],
    ],
    smooth: true,
    fill: "#4f9a5c",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.04} ${h * 0.5}Q${w * 0.5} ${h * 0.46} ${w * 0.98} ${h * 0.5}" stroke="#3a7d48" stroke-width="12" fill="none"/>` +
      [0.2, 0.36, 0.52, 0.68, 0.84]
        .map(
          (k) =>
            `<path d="M${w * k} ${h * 0.49}Q${w * (k + 0.08)} ${h * 0.3} ${w * (k + 0.14)} ${h * 0.14}M${w * k} ${h * 0.49}Q${w * (k + 0.08)} ${h * 0.7} ${w * (k + 0.14)} ${h * 0.86}" stroke="#3a7d48" stroke-width="7" fill="none"/>`,
        )
        .join(""),
  });
  P({
    pts: strip(
      [
        [40, 520],
        [-300, 560],
        [-700, 700],
      ],
      30,
      50,
    ),
    fill: "#3a7d48",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // une goutte de rosée
  P({
    pts: oval(980, 360, 44, 38, 14),
    smooth: true,
    fill: "#bfe9ff",
    stock: "none",
    alpha: 0.85,
    lift: 4,
    jmp: 0,
    over: (w, h) => `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="11" ry="8" fill="#fff"/>`,
  });
  // --- le fil qui sort : d'abord liquide, puis solide quand elle tire ---
  for (const d of [-1, 0, 1])
    P({
      pts: oval(FX + d * 20, FY + 34, 13, 18, 10),
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      alpha: 0.9,
      lift: 2,
      jmp: 0,
      pivot: [FX + d * 20, FY + 20],
      flow: true,
      show: (t) => t > tLiquide - 0.25,
      anim: (t) => ({
        s: EASES.back(lin(t, tLiquide - 0.25 + (d + 1) * 0.1, tLiquide + 0.2 + (d + 1) * 0.1)),
        sy: 1 + 0.25 * Math.sin(t * 9 + d) + 1.2 * tire(t),
        x: -d * 16 * tire(t),
      }),
    });
  P({
    pts: rect(FX - 5, FY + 44, 10, 700),
    fill: "#fdfcf6",
    stock: "none",
    lift: 2,
    jmp: 0,
    pivot: [FX, FY + 44],
    flow: true,
    show: (t) => t > tDevient - 0.2,
    anim: (t) => ({ sy: Math.max(0.01, tire(t)) }),
  });
  // --- l'araignée ---
  araignee(AX, AY, {
    s: AS,
    res: 2.5,
    anim: (t) => ({ r: 2 * Math.sin(t * 1.4), y: -8 * Math.abs(wob(t, tFil, 3, 4)) }),
    marche: (t) => 0.12 + 0.5 * tire(t) * (1 - E(t, tTire + 0.6, tTire + 1)),
    yeux: (t) => (t > tLiquide - 0.2 && t < tDevient ? 2 : 0),
  });
  // les filières, en gros : trois petits cônes
  for (const d of [-1, 0, 1])
    P({
      pts: [
        [FX + d * 20 - 13, FY - 8],
        [FX + d * 20 + 13, FY - 8],
        [FX + d * 20 + 7, FY + 30],
        [FX + d * 20 - 7, FY + 30],
      ],
      fill: d ? "#6e4a30" : "#5a3d28",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [FX + d * 20, FY - 8],
      flow: true,
      anim: (t) => ({ r: d * 6 * Math.sin(t * 7) * E(t, tRobinets - 0.3, tRobinets) }),
    });
  // le petit robinet : c'est juste une image !
  group(
    { pivot: [FX + 130, FY - 10], flow: true, anim: (t) => ({ r: 6 * Math.sin(t * 5) }) },
    () => {
      const o = {
        tin: tRobinets - 0.1,
        tout: tFilieres + 0.9,
        to: [60, -60, 20],
        snd: false,
        jmp: 0,
      };
      P({
        ...o,
        pts: rrect(FX + 96, FY - 20, 90, 22, 10),
        fill: "#aebac0",
        stock: "fine",
        lift: 8,
      });
      P({
        ...o,
        pts: rrect(FX + 160, FY - 20, 24, 50, 10),
        fill: "#aebac0",
        stock: "fine",
        lift: 8,
      });
      P({ ...o, pts: rect(FX + 122, FY - 46, 10, 30), fill: "#8b979c", stock: "fine", lift: 7 });
      P({
        ...o,
        pts: rrect(FX + 102, FY - 58, 50, 16, 8),
        fill: "#e4572e",
        stock: "sugar",
        lift: 9,
      });
      P({
        ...o,
        pts: gouttePts(FX + 172, FY + 56, 10),
        smooth: true,
        fill: "#8fd3ff",
        stock: "none",
        lift: 3,
      });
    },
  );
  // --- le banc d'essai : une branche, deux fils, deux plateaux ---
  P({
    pts: strip(
      [
        [PX - 760, BY + 40],
        [PX - 300, BY],
        [PX + 300, BY - 6],
        [PX + 900, BY + 50],
      ],
      70,
      50,
    ),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  feuillage(PX - 560, BY + 10, 4, { s: 0.8, fill: "#4f9a5c", seed: 3, vent: 0.5 });
  feuillage(PX + 620, BY + 20, 4, { s: 0.8, fill: "#3a9d6e", seed: 8, vent: 0.5 });
  // le fil d'araignée : il tient, et s'étire un peu
  const charge = (t) =>
      E(t, tCostaud - 0.05, tCostaud + 0.1) +
      E(t, tPoids - 0.05, tPoids + 0.1) +
      E(t, tPlus - 0.05, tPlus + 0.1),
    etire = (t) =>
      9 * charge(t) +
      10 * wob(t, tCostaud, 3, 4) +
      10 * wob(t, tPoids, 3, 4) +
      12 * wob(t, tPlus, 3, 4);
  P({
    pts: rect(SX - 4, BY + 20, 8, PY - BY - 20),
    fill: "#fdfcf6",
    stock: "none",
    lift: 2,
    jmp: 0,
    pivot: [SX, BY + 20],
    flow: true,
    anim: (t) => ({ sy: 1 + etire(t) / (PY - BY - 20) }),
  });
  // le fil d'acier : il casse
  P({
    pts: rect(MX - 4, BY + 20, 8, PY - BY - 20),
    fill: "#8b979c",
    stock: "fine",
    lift: 2,
    jmp: 0,
    show: (t) => t < tCasse,
    pivot: [MX, BY + 20],
    flow: true,
    anim: (t) => ({ sy: 1 + (5 * charge(t)) / (PY - BY - 20) }),
  });
  P({
    pts: rect(MX - 4, BY + 20, 8, 150),
    fill: "#8b979c",
    stock: "fine",
    lift: 2,
    jmp: 0,
    pivot: [MX, BY + 20],
    flow: true,
    show: (t) => t >= tCasse,
    anim: (t) => ({ r: 22 * wob(t, tCasse, 2.4, 2.2) }),
  });
  const plateau = (x, acier) =>
    group(
      {
        pivot: [x, PY],
        flow: true,
        anim: (t) =>
          acier
            ? { y: 5 * charge(t) + chute(t), r: t > tCasse ? 30 * E(t, tCasse, tCasse + 0.5) : 0 }
            : { y: etire(t) },
      },
      () => {
        if (acier)
          P({
            pts: rect(x - 4, PY - 200, 8, 200),
            fill: "#8b979c",
            stock: "fine",
            lift: 2,
            jmp: 0,
            show: (t) => t >= tCasse,
          });
        for (const d of [-1, 1])
          P({
            pts: strip(
              [
                [x, PY],
                [x + d * 120, PY + 90],
              ],
              5,
            ),
            fill: acier ? "#8b979c" : "#fdfcf6",
            stock: "none",
            lift: 2,
            jmp: 0,
          });
        P({
          pts: rrect(x - 150, PY + 86, 300, 26, 12),
          fill: acier ? "#6c7a80" : "#c98a4a",
          stock: acier ? "fine" : "kraft",
          lift: 6,
          jmp: 0,
        });
        // les poids
        [tCostaud, tPoids, tPlus].forEach((tin, i) =>
          P({
            pts: [
              [x - 96 + i * 66, PY + 88],
              [x - 86 + i * 66, PY + 22 - i * 8],
              [x - 46 + i * 66, PY + 22 - i * 8],
              [x - 36 + i * 66, PY + 88],
            ],
            fill: ["#3d4a5c", "#55504a", "#2b3a44"][i],
            stock: "sugar",
            lift: 7,
            jmp: 0,
            tin,
            from: [0, -260, 0],
            snd: false,
            over: (w, h) =>
              `<circle cx="${w / 2}" cy="${10}" r="9" fill="none" stroke="#aebac0" stroke-width="5"/>`,
          }),
        );
      },
    );
  plateau(SX, false);
  plateau(MX, true);
  // les étiquettes dessinées : une araignée d'un côté, un boulon de l'autre
  P({
    pts: rrect(SX - 60, BY + 70, 120, 90, 14),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 5,
    jmp: 0,
    rot: -4,
  });
  araignee(SX, BY + 112, { s: 0.2, res: 3 });
  P({
    pts: rrect(MX - 60, BY + 70, 120, 90, 14),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 5,
    jmp: 0,
    rot: 3,
    show: (t) => t < tCasse + 0.2,
  });
  P({
    pts: hexa(MX, BY + 114, 32),
    fill: "#8b979c",
    stock: "fine",
    lift: 6,
    jmp: 0,
    show: (t) => t < tCasse + 0.2,
    over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="13" fill="#55504a"/>`,
  });
  // la petite araignée fière, sur la branche
  araignee(SX - 150, BY - 60, {
    s: 0.5,
    res: 3,
    anim: (t) => ({ r: 180, y: -24 * Math.abs(wob(t, tCasse + 0.1, 2.4, 2)) }),
    marche: (t) => (t > tCasse ? 1 : 0.1),
    yeux: (t) => (t > tCasse && t < tCasse + 0.6 ? 2 : 0),
  });
  verdict(SX + 190, PY - 150, true, { tin: tCasse + 0.5, r: 60 });
  onomato("CLAC !", tCasse, 1080, 110, { size: 140, dur: 0.9, k: 1 });
  P({
    layer: "front",
    pts: blob(-100, 1040, 420, 260, 12, 4, 0.16),
    smooth: true,
    fill: "#3a7d48",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(2700, 1100, 400, 260, 12, 7, 0.16),
    smooth: true,
    fill: "#3a7d48",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "les filières : de tout petits robinets", {
    tin: tFilieres - 0.1,
    tout: tLiquide - 0.3,
  });
  label(110, 70, "un liquide… qui devient un fil", { tin: tDevient - 0.15, tout: B2 - 0.3 });
  label(110, 70, "à poids égal, plus solide que l'acier", {
    tin: tPoids + 0.2,
    tout: COUPE.C1 - 0.25,
  });
}
