/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la salle de bains. L'accroche (les doigts qui sortent de la mousse, fripés comme des pruneaux) et la fin
// (vingt minutes après le bain, les doigts sont lisses… et la page du livre coupe le doigt).
const PEAU = "#f2c9a0",
  SANG = "#d9482f",
  NERF = "#ffd84a";
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tAah = cue("a-1", "Aaah"),
    tBain = cue("a-1", "bain"),
    tOh = cue("a-1", "Oh"),
    tDoigts = cue("a-1", "doigts"),
    tPruneaux = cue("a-1", "pruneaux"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    Z0 = T("z"),
    tSors = cue("z-1", "sors"),
    tVingt = cue("z-1", "vingt"),
    tLisses = cue("z-1", "lisses"),
    tAie = cue("z-1", "Aïe"),
    tCoupee = cue("z-1", "coupée"),
    tDisZ = cue("z-1", "Dis"),
    tCoupure = cue("z-1", "coupure"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const RIM = 640,
    HX = 1000;
  const smooth = (t) => E(t, tVingt + 0.2, tLisses + 0.5); // vingt minutes passent : les plis s'en vont
  const tCut = tAie - 0.05;
  S.ones = (t) => (t > tOh - 0.15 && t < tOh + 0.6) || (t > tCut - 0.5 && t < tCut + 0.7);
  S.jump = jumpAt([
    [tOh + 0.05, 0.5],
    [tCut, 0.5],
  ]);
  sfx(0.3, "goutte", 0.4);
  sfx(1.0, "bulles", 0.35);
  sfx(2.6, "goutte", 0.4);
  sfx(tOh, "plouf", 0.35);
  sfx(tPruneaux, "pop", 0.6);
  sfx(Z0 + 0.3, "plouf", 0.3);
  sfx(tVingt + 0.2, "compteur", 0.35);
  sfx(tCut - 0.35, "whoosh", 0.25);
  sfx(tCut, "pop", 0.7);
  S.cam = camKeys([
    [0, { x: 1020, y: 600, z: 1.25 }],
    [tBain, { x: 1050, y: 590, z: 1.36 }, "lin"],
    [tOh - 0.1, { x: 1055, y: 588, z: 1.4 }, "lin"],
    [tOh + 0.35, { x: 1000, y: 430, z: 1.2 }, "out"],
    [tDoigts + 0.35, { x: 1010, y: 300, z: 1.9 }],
    [tPruneaux - 0.1, { x: 1015, y: 296, z: 1.96 }, "lin"],
    [tPruneaux + 0.3, { x: 1110, y: 300, z: 1.8 }],
    [tDis, { x: 1115, y: 300, z: 1.85 }, "lin"],
    [tDis + 0.7, { x: 960, y: 520, z: 1.05 }],
    [G0, { x: 955, y: 520, z: 1.1 }, "lin"],
    // z : vingt minutes après, puis la coupure
    [Z0, { x: 960, y: 520, z: 1.05 }, "hold"],
    [tSors + 0.3, { x: 960, y: 510, z: 1.1 }, "lin"],
    [tVingt + 0.2, { x: 890, y: 320, z: 1.55 }],
    [tLisses + 0.6, { x: 895, y: 316, z: 1.62 }, "lin"],
    [tCut - 0.3, { x: 820, y: 400, z: 1.35 }],
    [tCut + 0.5, { x: 900, y: 340, z: 1.6 }, "out"],
    [tDisZ, { x: 905, y: 336, z: 1.66 }, "lin"],
    [tDisZ + 0.6, { x: 950, y: 290, z: 2.5 }],
    [Z2, { x: 952, y: 288, z: 2.6 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 520, z: 1.0 }],
    [END, { x: 950, y: 524, z: 1.05 }, "lin"],
  ]);
  // --- le mur carrelé, le sol ---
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
    pts: band(-500, 2420, 930, 1500, 3, 4, 220),
    fill: "#4f9a9a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  fenetre(120, 70, 300, 320, { layer: "board", sky: "#dff3ff" });
  // l'étagère et ses flacons
  P({
    layer: "board",
    pts: rect(1340, 330, 440, 24, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  [
    [1400, 70, 150, "#d9486e"],
    [1500, 90, 100, "#f2b134"],
    [1610, 60, 180, "#3a9d6e"],
    [1710, 80, 120, "#4a7fd0"],
  ].forEach(([x, w, h, fill]) => {
    P({
      layer: "board",
      pts: rrect(x - w / 2, 330 - h, w, h, 14),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({
      layer: "board",
      pts: rect(x - 14, 330 - h - 26, 28, 30),
      fill: "#fbf8f0",
      lift: 3,
      jmp: 0,
    });
  });
  // l'horloge : vingt minutes passent
  const KX = 700,
    KY = 190,
    KR = 92;
  const mins = (t) => 10 + 20 * smooth(t) + t / 60;
  P({
    layer: "board",
    pts: oval(KX, KY, KR, KR, 30),
    smooth: true,
    fill: "#e4572e",
    lift: 7,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(KX, KY, KR * 0.81, KR * 0.81, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 3 ? 10 : 18}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: rect(KX - 6, KY - KR * 0.42, 12, KR * 0.48),
    fill: INK,
    lift: 4,
    pivot: [KX, KY],
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 150 + mins(t) * 0.5 }),
  });
  P({
    layer: "board",
    pts: rect(KX - 4, KY - KR * 0.7, 8, KR * 0.77),
    fill: "#d9482f",
    lift: 5,
    pivot: [KX, KY],
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: mins(t) * 6 }),
  });
  brass(KX, KY, "board", KR * 0.085);
  // la serviette, à gauche
  P({
    layer: "board",
    pts: rect(500, 420, 130, 300, 4, 3),
    fill: "#f2812e",
    stock: "sugar",
    lift: 5,
    jmp: 0.3,
    extra: (w, h) =>
      `<rect x="0" y="${h - 70}" width="${w}" height="16" fill="#fbf8f0"/><rect x="0" y="${h - 40}" width="${w}" height="16" fill="#fbf8f0"/>`,
    pivot: [565, 420],
    flow: true,
    anim: (t) => ({ r: 1.5 * Math.sin(t * 0.9) }),
  });
  P({ layer: "board", pts: rect(480, 404, 170, 20), fill: "#8b95a6", lift: 6, jmp: 0 });
  // la vapeur
  for (let i = 0; i < 4; i++)
    cloud(0, 0, 150 + (i % 2) * 60, {
      layer: "board",
      seed: i + 11,
      alpha: 0.4,
      torn: 1,
      lift: 0,
      jmp: 0,
      anim: (t) => {
        const u = (((t * 0.1 + i / 4) % 1) + 1) % 1;
        return {
          x: 500 + i * 330 + 40 * Math.sin(t * 0.6 + i),
          y: 600 - 520 * u,
          a: Math.sin(u * Math.PI) * 0.6,
          s: 0.7 + 0.6 * u,
        };
      },
    });
  // --- la main de Zoé : elle sort de la mousse ---
  const up = (t) =>
    t < G0 + 1
      ? EASES.back(lin(t, tOh - 0.1, tOh + 0.3))
      : t < Z0
        ? 0
        : EASES.back(lin(t, Z0 + 0.25, Z0 + 0.7));
  // (la main est masquée sous le bord de la baignoire : elle ne peut pas dépasser en dessous)
  const handBox = clipbox(300, -600, 1300, RIM + 600 + 14);
  mainOuverte(HX, RIM + 40, {
    into: handBox,
    sleeve: false,
    arm: 250,
    show: (t) => up(t) > 0.02,
    fripe: (t) => 1 - smooth(t),
    wig: (t) =>
      E(t, tDoigts - 0.1, tDoigts + 0.2) * (1 - E(t, tDis, tDis + 0.5)) +
      E(t, tSors, tSors + 0.3) * (1 - E(t, tVingt, tVingt + 0.4)),
    anim: (t) => ({
      y: 640 * (1 - up(t)) + 5 * Math.sin(t * 2),
      x:
        t > Z0
          ? -120 *
              EASES.io(lin(t, tCut - 0.6, tCut - 0.05)) *
              (1 - EASES.out(lin(t, tCut, tCut + 0.25))) +
            50 * EASES.out(lin(t, tCut, tCut + 0.25))
          : 0,
      r:
        -3 +
        3 * Math.sin(t * 1.4) +
        (t > Z0
          ? -10 *
              EASES.io(lin(t, tCut - 0.6, tCut - 0.05)) *
              (1 - EASES.out(lin(t, tCut, tCut + 0.25))) +
            8 * wob(t, tCut, 3, 5)
          : 0),
    }),
    more: (base, s, tips) => {
      // la petite coupure au bout de l'index
      P({
        ...base,
        pts: rect(tips[0][0] - 16, tips[0][1] + 44, 32, 10),
        fill: SANG,
        lift: 8,
        rot: -20,
        show: (t) => t > tCut,
        anim: (t) => ({ s: 1 + 0.5 * Math.max(0, wob(t, tCut, 3, 5)) + 0.12 * Math.sin(t * 6) }),
      });
    },
  });
  // les gouttes qui tombent des doigts
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 13, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => (t > tOh + 0.3 && t < G0) || (t > Z0 + 0.7 && t < tLisses),
      anim: (t) => {
        const u = (((t * 0.8 + i * 0.27) % 1) + 1) % 1;
        return { x: HX - 88 + i * 59, y: 330 + 330 * u * u, a: 1 - u * u };
      },
    });
  // --- la baignoire, la mousse, le canard ---
  P({
    pts: [
      [300, RIM],
      [1600, RIM],
      [1560, 880],
      [1480, 920],
      [420, 920],
      [340, 880],
    ],
    smooth: false,
    fill: "#fbfcfe",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect x="0" y="${h - 60}" width="${w}" height="60" fill="#dfe8ef"/>`,
  });
  P({
    pts: rrect(270, RIM - 22, 1360, 48, 24),
    fill: "#ffffff",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    res: 1,
  });
  [460, 1440].forEach((x) =>
    P({
      pts: blob(x, 934, 50, 34, 8, x, 0.12),
      smooth: true,
      fill: "#f2b134",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    }),
  );
  for (let i = 0; i < 12; i++)
    cloud(350 + i * 108, RIM - 34 - (i % 3) * 12, 100 + (i % 4) * 16, {
      seed: i + 31,
      flat: 0.5,
      torn: 1,
      lift: 10,
      jmp: 0,
      anim: (t) => ({
        y: 5 * Math.sin(t * 1.3 + i * 1.1) + 14 * wob(t, tOh + 0.05 + Math.abs(i - 6) * 0.03, 2, 3),
        s: 1 + 0.03 * Math.sin(t * 2 + i),
      }),
    });
  bubbles(340, 240, 1240, 360, 6, { r: 12, speed: 26, fill: "#ffffff", alpha: 0.7, jmp: 0 });
  // le canard
  group(
    {
      pivot: [1250, RIM - 50],
      flow: true,
      anim: (t) => ({
        y: 7 * Math.sin(t * 1.6),
        r: 5 * Math.sin(t * 1.1) + 14 * wob(t, tOh + 0.1, 2, 3),
        x: 16 * Math.sin(t * 0.5),
      }),
    },
    () => {
      P({
        pts: blob(1250, RIM - 62, 74, 50, 10, 2, 0.06),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 11,
        jmp: 0,
      });
      P({
        pts: oval(1302, RIM - 128, 40, 38, 16),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        over: (w, h) => `<circle cx="${w * 0.62}" cy="${h * 0.4}" r="6" fill="${INK}"/>`,
      });
      P({
        pts: [
          [1332, RIM - 132],
          [1372, RIM - 122],
          [1334, RIM - 108],
        ],
        fill: "#f2812e",
        stock: "sugar",
        lift: 12,
        jmp: 0,
      });
      P({
        pts: [
          [1210, RIM - 76],
          [1170, RIM - 96],
          [1188, RIM - 54],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 12,
        jmp: 0,
      });
    },
  );
  // le robinet, à droite, et sa goutte
  P({ pts: rect(1500, 470, 34, 160), fill: "#8b95a6", stock: "sugar", lift: 7, jmp: 0 });
  P({ pts: rrect(1410, 450, 130, 36, 18), fill: "#8b95a6", stock: "sugar", lift: 8, jmp: 0 });
  P({ pts: rect(1410, 480, 30, 34), fill: "#8b95a6", stock: "sugar", lift: 7, jmp: 0 });
  P({
    pts: oval(1517, 440, 30, 22, 12),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 9,
    jmp: 0,
  });
  P({
    pts: oval(1425, 0, 9, 13, 10),
    smooth: true,
    fill: "#8fd0f5",
    lift: 3,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const u = (((t / 2.3) % 1) + 1) % 1;
      return u > 0.3 ? { o: 0 } : { y: 520 + 300 * (u / 0.3) ** 2 };
    },
  });
  // --- le pruneau de la comparaison ---
  P({
    pts: blob(1290, 290, 86, 64, 12, 5, 0.1),
    smooth: true,
    fill: "#5a2a5e",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tPruneaux,
    tout: tDis + 0.6,
    from: [200, -60, 40],
    to: [240, -80, 40],
    snd: false,
    rot: -12,
    over: (w, h) =>
      [0, 1, 2, 3]
        .map(
          (j) =>
            `<path d="M${20 + j * 34} 22q-12 ${h * 0.3} 0 ${h * 0.55}" stroke="#3b183f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        )
        .join("") +
      `<path d="M26 26q30 -14 60 -4" stroke="#8a5a8e" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  });
  // --- le livre de la fin : la page qui coupe ---
  const BKX = 600,
    BKY = 400;
  group(
    {
      pivot: [BKX, BKY],
      flow: true,
      show: (t) => t > tLisses + 0.2,
      anim: (t) => ({
        y: 760 * (1 - EASES.out(lin(t, tLisses + 0.3, tLisses + 0.8))) + 4 * Math.sin(t * 1.7),
        r: -6 + 2 * Math.sin(t * 1.2),
        x: -60 * E(t, tCut + 0.1, tCut + 0.6),
      }),
    },
    () => {
      P({
        pts: rrect(BKX - 210, BKY - 140, 420, 290, 16),
        fill: "#2f6fd0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      [-1, 1].forEach((k) =>
        P({
          pts: rect(k < 0 ? BKX - 196 : BKX + 4, BKY - 128, 192, 262, 4, 2),
          fill: "#fbf8f0",
          stock: "fine",
          lift: 9,
          jmp: 0,
          over: (w, h) =>
            Array.from(
              { length: 8 },
              (_, i) =>
                `<rect x="18" y="${26 + i * 28}" width="${w - 36 - (i % 3) * 20}" height="7" rx="3" fill="#b9c2cf"/>`,
            ).join(""),
        }),
      );
      // la page qui tourne (elle se rabat de droite à gauche)
      P({
        pts: rect(BKX + 2, BKY - 128, 192, 262, 5, 2),
        fill: "#fffdf4",
        stock: "fine",
        lift: 11,
        jmp: 0,
        pivot: [BKX + 2, BKY],
        flow: true,
        show: (t) => t > tCut - 0.5,
        anim: (t) => ({
          sx: Math.cos(Math.PI * EASES.io(lin(t, tCut - 0.45, tCut + 0.25))) || 0.02,
        }),
      });
    },
  );
  P({
    pts: starPts(HX - 100, 260, 90, 40, 9, 0.2),
    fill: SANG,
    stock: "sugar",
    lift: 12,
    jmp: 0,
    tin: tCut,
    tout: tCut + 0.45,
    to: [0, 0, 30],
    snd: false,
  });
  onomato("AÏE !", tCut + 0.03, 1130, 110, { size: 120, dur: 1.0, k: 1 });
  // un peu de premier plan, flou : le tapis de bain
  P({
    layer: "front",
    pts: rrect(-260, 960, 700, 300, 60),
    fill: "#f2812e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(170, 60, "La prochaine fois : comment guérit une coupure ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
