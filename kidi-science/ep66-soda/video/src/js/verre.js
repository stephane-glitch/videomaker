/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// le fond « dans la limonade »
const fondSoda = (x, y, w, h, fill = SODA) =>
  P({
    pts: rect(x, y, w, h),
    fill,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (W, H) =>
      Array.from({ length: 30 }, (_, i) => {
        const cx = f1(rnd(i * 3 + 1) * W),
          cy = f1(rnd(i * 5 + 2) * H),
          r = 80 + rnd(i * 7 + 3) * 180;
        return `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r)}" ry="${f1(r * 0.6)}" fill="#fff" opacity=".2" transform="rotate(${f1(rnd(i) * 180)} ${cx} ${cy})"/>`;
      }).join(""),
  });
// un train de bulles qui part toujours du même point et grossit en montant
const trainBulles = (x, y, haut, o = {}) => {
  const n = o.n ?? 6,
    per = o.per ?? 1.8;
  for (let i = 0; i < n; i++)
    bulleGaz(x, y, o.r ?? 26, {
      flow: true,
      lift: 1,
      show: o.show,
      anim: (t) => {
        const u = modulo(t / per + i / n + (o.ph ?? 0), 1);
        return {
          y: -haut * u,
          x: 14 * Math.sin(u * 10 + i + x),
          s: 0.3 + 0.9 * u,
          a: 1 - E(u, 0.9, 1),
        };
      },
    });
};
// ===== Décor V : le verre, sa paroi de très près, le bout du fil =====
{
  const S = set(
    "V",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    V0 = C.VERRE1,
    tMemes = cue("c-2", "mêmes"),
    tFond = cue("c-2", "fond"),
    tBien = cue("c-3", "Bien"),
    tDepart = cue("c-3", "départ"),
    tRayure = cue("c-3", "rayure"),
    tPouss = cue("c-3", "poussière"),
    tFil = cue("c-3", "fil"),
    tTorchon = cue("c-3", "torchon"),
    Y0 = C.CYCLE1,
    tRass = cue("c-3", "rassemble"),
    tGrossit = cue("c-3", "grossit"),
    tDetache = cue("c-3", "détache"),
    tAutre = cue("c-3", "autre"),
    tPlace = cue("c-3", "place"),
    M0 = C.COMME1,
    tFoin = cue("c-4", "foin"),
    tFromage = cue("c-4", "fromage"),
    tExact = cue("d-1", "Exactement"),
    GY = 1000;
  // --- zone 1 : le verre, et trois trains de bulles ---
  fondCuisine(-700, 3400);
  const SPOTS = [
    [760, 930],
    [960, 950],
    [1170, 900],
  ];
  P({
    pts: [
      [600, 190],
      [1320, 190],
      [1270, GY - 10],
      [650, GY - 10],
    ],
    fill: SODA,
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  SPOTS.forEach(([x, y], i) => trainBulles(x, y, 700, { r: 40, ph: i * 0.37, per: 1.7 + i * 0.2 }));
  P({
    pts: [
      [580, 60],
      [1340, 60],
      [1284, GY],
      [636, GY],
    ],
    fill: "#d4ecf4",
    alpha: 0.22,
    stock: "none",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.06}L${w * 0.15} ${h * 0.92}" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".8"/><path d="M${w * 0.88} ${h * 0.2}L${w * 0.86} ${h * 0.6}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`,
  });
  // les trois flèches : toujours les mêmes endroits
  SPOTS.forEach(([x, y], i) =>
    P({
      pts: arrowPts(x - 150, y - 150, 150, 45, 30),
      fill: ROUGE,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: tMemes - 0.1 + i * 0.14,
      tout: C.SITES1 + 0.4,
      from: [-60, -60, 0],
      anim: (t) => ({ x: 8 * Math.sin(t * 8 + i), y: 8 * Math.sin(t * 8 + i) }),
    }),
  );
  planTravail(-700, 3400, GY);
  souris(330, GY, {
    s: 1.5,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [V0 + 0.3, 14],
            [V0 + 0.6, 96],
            [tBien, 96],
            [tBien + 0.2, 150],
          ])
        : kf(t, [
            [tBien, 14],
            [tBien + 0.2, 150],
          ]),
    anim: (t) => ({ y: -40 * wob(t, tBien, 3.6, 5) }),
  });
  // --- zone 2 : la paroi du verre de très près ; trois points de départ ---
  const ZX = 6000,
    PX = ZX + 520; // le bord de la paroi
  fondSoda(ZX - 700, -700, 3400, 2500);
  P({
    pts: rect(ZX - 700, -700, PX - ZX + 700, 2500),
    fill: "#cfe6ee",
    stock: "sugar",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<rect x="${w - 30}" y="0" width="30" height="${h}" fill="#fff" opacity=".6"/><path d="M${w * 0.4} 0L${w * 0.5} ${h}" stroke="#fff" stroke-width="40" opacity=".4"/>`,
  });
  const SITES = [
    [PX, 250, tRayure],
    [PX, 560, tPouss],
    [PX, 850, tFil],
  ];
  // la rayure : une encoche dans le verre
  P({
    pts: [
      [PX - 6, 190],
      [PX - 70, 240],
      [PX - 30, 256],
      [PX - 80, 300],
      [PX - 6, 320],
    ],
    fill: SODA,
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  // la poussière
  P({
    pts: blob(PX + 14, 560, 34, 26, 9, 3, 0.3),
    smooth: true,
    fill: "#8a7a5a",
    stock: "roche",
    lift: 3,
    jmp: 0,
  });
  // le fil de torchon
  P({
    pts: strip(
      [
        [PX - 10, 860],
        [PX + 60, 850],
        [PX + 130, 870],
        [PX + 200, 846],
        [PX + 250, 856],
      ],
      18,
      10,
    ),
    smooth: true,
    fill: "#e9d9b0",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  SITES.forEach(([x, y, t0], i) => {
    const bx = x + [10, 50, 262][i];
    trainBulles(bx, y - 6, 420, { n: 4, r: 30, ph: i * 0.3, per: 1.6 });
    // l'anneau qui désigne le point de départ
    P({
      pts: bague(bx - 30, y, 120, 14, 50),
      fill: "#ffd84a",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: t0 - 0.1,
      tout: i < 2 ? SITES[i + 1][2] - 0.15 : Y0 + 0.4,
      snd: "pop",
      from: [0, 0, 0],
      anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 12) }),
    });
  });
  // le drapeau du « point de départ »
  P({
    pts: rect(PX + 600, 330, 14, 330),
    fill: INK,
    lift: 3,
    jmp: 0,
    tin: tDepart - 0.1,
    tout: Y0 + 0.4,
    snd: false,
    from: [0, 80, 0],
  });
  P({
    pts: rect(PX + 614, 330, 230, 150, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tDepart - 0.1,
    tout: Y0 + 0.4,
    snd: "chime",
    from: [0, 80, 0],
    pivot: [PX + 614, 405],
    anim: (t) => ({ sx: 1 + 0.06 * Math.sin(t * 7) }),
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".9"/>`,
  });
  // le torchon d'où vient le fil
  P({
    pts: [
      [ZX + 1500, -100],
      [ZX + 1900, -100],
      [ZX + 1880, 360],
      [ZX + 1700, 420],
      [ZX + 1520, 350],
    ],
    fill: "#fbf8f0",
    stock: "coton",
    lift: 6,
    jmp: 0,
    tin: tTorchon - 0.2,
    tout: Y0 + 0.4,
    snd: false,
    from: [0, -200, 6],
    extra: (w, h) =>
      Array.from(
        { length: 5 },
        (_, i) =>
          `<rect x="${i * 90 + 20}" y="0" width="30" height="${h}" fill="#e4572e" opacity=".8"/>`,
      ).join("") +
      Array.from(
        { length: 6 },
        (_, i) =>
          `<rect x="0" y="${i * 90 + 30}" width="${w}" height="30" fill="#e4572e" opacity=".5"/>`,
      ).join(""),
  });
  // --- zone 3 : au bout du fil ; la bulle naît, grossit, se détache, une autre la remplace ---
  const QX = 12000,
    FX = QX + 760,
    FY = 660; // le bout du fil
  fondSoda(QX - 700, -700, 3400, 2500);
  P({
    pts: strip(
      [
        [QX - 400, 760],
        [QX + 100, 700],
        [QX + 420, 720],
        [FX - 20, FY + 20],
      ],
      90,
      50,
    ),
    smooth: true,
    fill: "#e9d9b0",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".2"/>`,
  });
  // le gaz dissous qui vient se rassembler au bout du fil
  for (let i = 0; i < 16; i++) {
    const a = -1.2 + rnd(i * 3) * 3.4,
      x0 = FX + Math.cos(a) * (700 + rnd(i) * 400),
      y0 = FY - 60 + Math.sin(a) * 600,
      t0 = tRass - 0.6 + (i % 8) * 0.2 + (i >= 8 ? tAutre - tRass + 0.2 : 0);
    bulleGaz(x0, y0, 16, {
      yeux: true,
      flow: true,
      show: (t) => t > t0 - 0.5 && t < t0 + 0.8,
      anim: (t) => {
        const u = E(t, t0 - 0.5, t0 + 0.7);
        return {
          x: (FX + 20 - x0) * u + 20 * Math.sin(u * 9 + i),
          y: (FY - 40 - y0) * u,
          s: 1 - 0.5 * E(u, 0.8, 1),
        };
      },
    });
  }
  // la première bulle : elle grossit, puis se détache et monte
  const monte = (t) => E(t, tDetache - 0.05, tDetache + 1.2);
  bulleGaz(FX + 40, FY - 60, 150, {
    yeux: true,
    flow: true,
    lift: 3,
    show: (t) => t > tRass - 0.2,
    anim: (t) => ({
      s:
        0.08 +
        0.3 * E(t, tRass - 0.2, tGrossit - 0.2) +
        0.62 * E(t, tGrossit - 0.2, tGrossit + 0.7) +
        0.06 * wob(t, tGrossit + 0.7, 3, 4),
      y:
        -1000 * monte(t) ** 1.4 -
        12 * Math.abs(Math.sin(t * 5)) * (t > tGrossit + 0.6 && t < tDetache ? 1 : 0),
      x: 60 * Math.sin(monte(t) * 6),
      sy: 1 + 0.14 * wob(t, tDetache, 4, 6),
    }),
  });
  // la suivante prend sa place
  bulleGaz(FX + 40, FY - 60, 150, {
    yeux: true,
    flow: true,
    lift: 3,
    show: (t) => t > tAutre - 0.2,
    anim: (t) => ({
      s: 0.06 + 0.4 * E(t, tAutre - 0.2, tPlace + 0.6) + 0.1 * wob(t, tAutre, 4, 6),
    }),
  });
  sfx(tGrossit, "gonfle", 0.3);
  sfx(tDetache, "pop", 0.34);
  sfx(tAutre, "pop", 0.24);
  // --- zone 4 : comme la poussière de foin dans le fromage ---
  const WX = 18000;
  P({
    pts: rect(WX - 500, -500, 1470, 2100),
    fill: "#f6dc6a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  fondSoda(WX + 950, -500, 1470, 2100);
  for (const [cx, foin] of [
    [WX + 480, true],
    [WX + 1440, false],
  ]) {
    bulleGaz(cx, 520, 210, {
      flow: true,
      lift: 2,
      anim: (t) => ({
        s: 0.9 + 0.1 * Math.sin(t * 3 + cx) + 0.16 * wob(t, foin ? tFoin : tExact, 4, 6),
      }),
    });
    P({
      pts: foin
        ? [
            [cx - 90, 528],
            [cx - 56, 500],
            [cx + 30, 494],
            [cx + 96, 514],
            [cx + 66, 534],
            [cx + 100, 550],
            [cx + 10, 544],
            [cx - 50, 550],
          ]
        : strip(
            [
              [cx - 110, 540],
              [cx - 40, 510],
              [cx + 30, 536],
              [cx + 110, 506],
            ],
            22,
            12,
          ),
      smooth: !foin,
      fill: foin ? "#b9902a" : "#e9d9b0",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 1.8 + cx) }),
    });
  }
  bacterie(WX + 220, 880, {
    s: 1.1,
    etats: ["plein"],
    anim: (t) => ({
      r: -10 + 5 * Math.sin(t * 2.4),
      y: 8 * Math.sin(t * 3) - 40 * wob(t, tFromage, 3.6, 5),
    }),
  });
  // les deux pancartes : fromage, soda
  for (const [cx, txt] of [
    [WX + 480, "FROMAGE"],
    [WX + 1440, "SODA"],
  ])
    P({
      pts: rect(cx - 170, 120, 340, 96, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      rot: cx % 2 ? 3 : -3,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="${INK}">${txt}</text>`,
    });
  P({
    pts: [
      [WX + 946, -500],
      [WX + 972, -500],
      [WX + 962, 300],
      [WX + 978, 900],
      [WX + 958, 1600],
      [WX + 940, 1600],
      [WX + 952, 900],
      [WX + 940, 300],
    ],
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 9,
    jmp: 0,
  });
  // le signe « = »
  P({
    pts: oval(WX + 960, 520, 84, 84, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tExact - 0.1,
    snd: "chime",
    from: [0, 0, -30],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 40}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="#fff">=</text>`,
  });
  // une étiquette pour chaque point de départ (une seule à la fois)
  label(1180, 110, "UNE RAYURE", { tin: tRayure - 0.1, tout: tPouss - 0.3 });
  label(1180, 110, "UNE POUSSIÈRE", { tin: tPouss - 0.05, tout: tFil - 0.3 });
  label(1180, 110, "UN FIL DE TORCHON", { tin: tFil - 0.05, tout: tTorchon + 0.5 });
  label(1100, 110, "LE BOUT DU FIL", { tin: Y0 + 0.5, tout: tGrossit - 0.2 });
  S.cam = (t) =>
    t < C.SITES1
      ? camKeys([
          [V0 - 0.2, { x: 900, y: 560, z: 1.06 }],
          [tMemes - 0.2, { x: 940, y: 600, z: 1.2 }, "lin"],
          [tFond, { x: 960, y: 760, z: 1.6 }, "io"],
          [tBien - 0.1, { x: 960, y: 770, z: 1.66 }, "lin"],
          [tBien + 0.3, { x: 800, y: 600, z: 1.1 }, "io"],
          [C.SITES1, { x: 800, y: 600, z: 1.14 }, "lin"],
        ])(t)
      : t < Y0
        ? camKeys([
            [C.SITES1, { x: ZX + 900, y: 540, z: 1.0 }],
            [tRayure - 0.3, { x: ZX + 900, y: 540, z: 1.04 }, "lin"],
            [tRayure, { x: PX + 150, y: 260, z: 2.0 }, "io"],
            [tPouss - 0.25, { x: PX + 150, y: 270, z: 2.06 }, "lin"],
            [tPouss, { x: PX + 150, y: 560, z: 2.0 }, "io"],
            [tFil - 0.25, { x: PX + 150, y: 570, z: 2.06 }, "lin"],
            [tFil, { x: PX + 220, y: 820, z: 1.9 }, "io"],
            [tTorchon, { x: PX + 230, y: 820, z: 1.94 }, "lin"],
            [tTorchon + 0.3, { x: ZX + 960, y: 540, z: 1.0 }, "io"],
            [Y0, { x: ZX + 960, y: 540, z: 1.02 }, "lin"],
          ])(t)
        : t < M0
          ? camKeys([
              [Y0, { x: FX - 100, y: 600, z: 1.5 }],
              [tRass, { x: FX - 60, y: 600, z: 1.3 }, "lin"],
              [tGrossit, { x: FX, y: 580, z: 1.5 }, "io"],
              [tDetache - 0.1, { x: FX, y: 570, z: 1.56 }, "lin"],
              [tDetache + 0.6, { x: FX + 40, y: 400, z: 1.1 }, "io"],
              [tAutre, { x: FX + 20, y: 480, z: 1.2 }, "io"],
              [M0, { x: FX, y: 560, z: 1.5 }, "lin"],
            ])(t)
          : camKeys([
              [M0, { x: WX + 600, y: 520, z: 1.4 }],
              [tFoin, { x: WX + 560, y: 520, z: 1.5 }, "lin"],
              [tFromage + 0.3, { x: WX + 960, y: 540, z: 1.0 }, "io"],
              [C.SECOUE1 + 0.3, { x: WX + 960, y: 536, z: 1.04 }, "lin"],
            ])(t);
  S.ones = (t) => t > tDetache - 0.2 && t < tDetache + 1;
}
// ===== Décor L : sur la langue =====
{
  const S = set(
    "L",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    L0 = C.LANGUE1,
    tGaz = cue("d-3", "gaz"),
    tChange = cue("d-3", "change"),
    tAcide = cue("d-3", "acide"),
    tLui = cue("d-3", "lui"),
    tPique = cue("d-3", "pique"),
    LY = 620; // le dessus de la langue
  // l'intérieur de la bouche, les dents
  P({
    pts: rect(-500, -500, 2920, 2100),
    fill: "#7a1f2a",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(960, 300, 1200, 600, "#e2687a", { a: 0.4 });
  for (let i = 0; i < 9; i++)
    P({
      pts: rrect(-80 + i * 240, -200, 210, 300, 60, 5),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  // la langue : un grand dos rose, couvert de petites bosses
  P({
    pts: band(-500, 2420, LY, 1700, 7, 34, 120),
    fill: "#e2687a",
    stock: "coton",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [960, 1100],
    anim: (t) => ({ sy: 1 + 0.03 * wob(t, tPique, 5, 4) * Math.sin(t * 30) }),
    extra: (w, h) =>
      Array.from({ length: 80 }, (_, i) => {
        const x = f1(rnd(i * 3 + 1) * w),
          y = f1(60 + rnd(i * 5 + 2) * (h - 100));
        return `<ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="#ee8a9a" opacity=".9"/>`;
      }).join(""),
  });
  // trois capteurs : de petites bosses qui ont des yeux
  const CAPT = [460, 960, 1460];
  CAPT.forEach((x, i) => {
    const aie = (t) => t > tPique - 0.3 + i * 0.1;
    for (const k of [0, 1])
      P({
        pts: oval(x, LY + 40, 96, 76, 18),
        smooth: true,
        fill: "#f29aa8",
        stock: "coton",
        lift: 4,
        jmp: 0,
        flow: true,
        show: (t) => (aie(t) ? 1 : 0) === k,
        anim: (t) => ({
          y: aie(t) ? -14 * Math.abs(Math.sin(t * 18 + i)) : 3 * Math.sin(t * 2 + i),
          sy: 1 + (aie(t) ? 0.08 * Math.sin(t * 30) : 0),
        }),
        over: (w, h) =>
          k
            ? [0.34, 0.66]
                .map(
                  (u, j) =>
                    `<path d="M${w * u - (j ? -12 : 12)} ${h * 0.34}l${j ? -24 : 24} 12l${j ? 24 : -24} 12" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
                )
                .join("") +
              `<ellipse cx="${w / 2}" cy="${h * 0.72}" rx="13" ry="15" fill="#7a1f2a"/>`
            : `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="9" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="9" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.66}q${w * 0.1} 12 ${w * 0.2} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      });
  });
  // le gaz tombe sur la langue et se change en acide
  [
    [300, 0],
    [620, 1],
    [820, 2],
    [1120, 3],
    [1300, 4],
    [1620, 5],
  ].forEach(([x, i]) => {
    const t0 = tGaz - 0.6 + i * 0.12, // il arrive
      tc = tChange - 0.05 + i * 0.09, // il se change en acide
      cible = CAPT[Math.floor(i / 2)],
      y1 = LY - 70;
    bulleGaz(x, y1, 62, {
      yeux: true,
      flow: true,
      show: (t) => t > t0 && t < tc,
      anim: (t) => ({
        y: -700 * (1 - E(t, t0, t0 + 0.5)) ** 2 - 16 * wob(t, t0 + 0.5, 5, 8),
        sy: 1 - 0.14 * wob(t, t0 + 0.5, 5, 8),
      }),
    });
    for (const k of [0, 1])
      P({
        pts: starPts(x, y1, 78, 52, 9, 0.2),
        fill: "#d6ea3c",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        show: (t) => t >= tc && (t > tLui - 0.1 ? 1 : 0) === k,
        anim: (t) => {
          const v = E(t, tLui - 0.1, tPique - 0.3),
            pic = t > tPique - 0.3 ? Math.abs(Math.sin((t - tPique) * 9 + i)) : 0;
          return {
            s: E(t, tc, tc + 0.14) + 0.3 * wob(t, tc + 0.14, 4.5, 7),
            r: 20 * Math.sin(t * 3 + i),
            x: (cible + (i % 2 ? 70 : -70) - x) * v,
            y: 40 * v - 60 * pic,
          };
        },
        over: (w, h) =>
          `<circle cx="${w * 0.38}" cy="${h * 0.44}" r="8" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.44}" r="8" fill="${INK}"/>` +
          (k
            ? `<path d="M${w * 0.3} ${h * 0.34}l${w * 0.14} ${h * 0.05}M${w * 0.7} ${h * 0.34}l${-w * 0.14} ${h * 0.05}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${w * 0.36} ${h * 0.6}q${w * 0.14} ${h * 0.14} ${w * 0.28} 0Z" fill="${INK}"/>`
            : `<path d="M${w * 0.4} ${h * 0.6}q${w * 0.1} 10 ${w * 0.2} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`),
      });
    sfx(tc, "pop", 0.2);
  });
  for (let k = 0; k < 8; k++)
    P({
      pts: starPts(200 + k * 220, LY - 150 - (k % 3) * 60, 22, 8, 4),
      fill: "#fff6c8",
      stock: "none",
      lift: 1,
      jmp: 0,
      show: (t) => t > tPique - 0.3 && Math.floor(t * 9 + k) % 2 === 0,
    });
  sfx(tPique - 0.3, "zap", 0.3);
  sfx(tPique + 0.1, "zap", 0.24);
  label(700, 110, "UN ACIDE", { tin: tAcide - 0.1, tout: C.CHAUD1 - 0.15 });
  S.cam = camKeys([
    [L0 - 0.1, { x: 960, y: 560, z: 1.5 }],
    [L0 + 0.5, { x: 960, y: 520, z: 1.0 }, "out"],
    [tChange - 0.2, { x: 960, y: 520, z: 1.06 }, "lin"],
    [tChange + 0.2, { x: 960, y: 580, z: 1.3 }, "io"],
    [tLui, { x: 960, y: 590, z: 1.34 }, "lin"],
    [tPique, { x: 960, y: 640, z: 1.6 }, "io"],
    [C.CHAUD1 + 0.3, { x: 960, y: 640, z: 1.66 }, "lin"],
  ]);
  S.ones = (t) => t > tPique - 0.4;
}
// ===== Décor P : Joseph Priestley, 1767 =====
{
  const S = set(
    "P",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    P0 = C.IDEE1,
    tIdee = cue("e-1", "l'idée"),
    tAnglais = cue("e-2", "Anglais"),
    tJoseph = cue("e-2", "Joseph"),
    tAn = cue("e-2", "1767"),
    K0 = C.CUVE1,
    tPose = cue("e-2", "posé"),
    tDessus = cue("e-2", "au-dessus"),
    tCuve = cue("e-2", "cuve"),
    V0 = C.LEV1,
    tQui = cue("e-2", "qui"),
    tLev = cue("e-3", "levures"),
    tPain = cue("e-3", "pain"),
    tGagne = cue("z-1", "Gagné"),
    GY = 900;
  // --- zone 0 : le mur aux portraits ---
  P({
    pts: rect(-500, -500, 2920, 2100),
    fill: "#6f3d4a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".16"/>`,
  });
  lueur(960, 420, 900, 760, "#ffe2a8", { a: 0.5 });
  P({
    pts: rrect(620, 90, 680, 760, 40, 5),
    fill: "#d4a640",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="26" y="26" width="${w - 52}" height="${h - 52}" rx="24" fill="none" stroke="#a87a1c" stroke-width="12"/>`,
  });
  const cadre = clipbox(680, 150, 560, 640, "world");
  P({
    into: cadre,
    pts: rect(680, 150, 560, 640),
    fill: "#e9dcc0",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  savant(960, 1010, {
    s: 1.25,
    into: cadre,
    hair: "#efeae0",
    lunettes: false,
    tie: "#2f6f8f",
    show: (t) => t > tAnglais - 0.1,
    pose: (t) => ({
      aL: 20,
      aR: 20,
      brows: 0.6,
      mouth: 0,
      eyes: Math.floor(t * 0.7) % 4 === 3 && modulo(t * 0.7, 1) < 0.15 ? 1 : 0,
    }),
    anim: (t) => ({ y: 30 * (1 - E(t, tAnglais - 0.1, tAnglais + 0.3)) }),
  });
  // avant qu'on sache qui : une ombre et un « ? »
  P({
    into: cadre,
    pts: [
      [800, 790],
      [800, 560],
      [860, 500],
      [870, 380],
      [960, 310],
      [1050, 380],
      [1060, 500],
      [1120, 560],
      [1120, 790],
    ],
    smooth: true,
    fill: "#5a4a3a",
    stock: "coton",
    lift: 0,
    jmp: 0,
    show: (t) => t < tAnglais - 0.1,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.56}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="200" fill="#e9dcc0">?</text>`,
  });
  // le bas du cadre et le mur cachent les jambes
  P({ pts: rect(600, 850, 720, 400), fill: "#6f3d4a", stock: "coton", lift: 0, jmp: 0 });
  P({ pts: rrect(620, 790, 680, 60, 30, 4), fill: "#d4a640", stock: "sugar", lift: 6, jmp: 0 });
  sfx(tAnglais - 0.1, "chime", 0.3);
  // la plaque et la date
  P({
    pts: rect(660, 870, 600, 90, 3, 2),
    fill: "#d4a640",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tJoseph - 0.1,
    from: [0, 60, 0],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">JOSEPH PRIESTLEY</text>`,
  });
  P({
    pts: rect(1360, 300, 330, 200, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 5,
    tin: tAn - 0.2,
    from: [80, -60, 12],
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="50" fill="#d9482f"/><text x="${w / 2}" y="${h * 0.84}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="${INK}">1767</text>`,
  });
  // --- zone 1 : la brasserie ; un bol d'eau au-dessus de la cuve ---
  const ZX = 6000,
    CX = ZX + 760, // la cuve
    HC = 420; // le haut de la cuve
  P({
    pts: rect(ZX - 500, -500, 2920, 1500),
    fill: "#8a6f58",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".3"/>`,
  });
  lueur(ZX + 500, 250, 1000, 700, "#ffd58a", { a: 0.55 });
  P({
    pts: rect(ZX - 500, GY, 2920, 600),
    fill: "#6f5a48",
    stock: "roche",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // des tonneaux
  for (const [x, s] of [
    [ZX + 1700, 1],
    [ZX + 1560, 0.8],
  ])
    P({
      pts: rrect(x - 110 * s, GY - 300 * s, 220 * s, 300 * s, 50 * s, 5),
      smooth: true,
      fill: "#a8743f",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        `<rect x="0" y="${h * 0.2}" width="${w}" height="16" fill="#56616e"/><rect x="0" y="${h * 0.74}" width="${w}" height="16" fill="#56616e"/>`,
    });
  // la mousse de la bière, et le gaz qui s'en échappe
  P({
    pts: blob(CX, HC + 10, 420, 70, 18, 4, 0.2),
    smooth: true,
    fill: "#fbf3dc",
    stock: "coton",
    lift: 2,
    jmp: 0,
    flow: true,
    pivot: [CX, HC + 60],
    anim: (t) => ({ sy: 1 + 0.12 * Math.sin(t * 4), sx: 1 + 0.02 * Math.sin(t * 3) }),
  });
  for (let i = 0; i < 4; i++)
    trainBulles(CX - 260 + i * 170, HC - 20, 300, {
      n: 3,
      r: 26,
      ph: i * 0.27,
      per: 1.5,
      show: (t) => t > K0 - 0.5,
    });
  // la cuve en bois
  P({
    pts: [
      [CX - 430, HC],
      [CX + 430, HC],
      [CX + 380, GY],
      [CX - 380, GY],
    ],
    fill: "#a8743f",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) => `<rect x="${i * 96 + 40}" y="0" width="7" height="${h}" fill="#7a4f24"/>`,
      ).join("") +
      `<rect x="0" y="${h * 0.16}" width="${w}" height="22" fill="#56616e"/><rect x="0" y="${h * 0.7}" width="${w}" height="22" fill="#56616e"/>`,
  });
  // la planche et le bol d'eau : il se remplit de bulles
  P({
    pts: rect(CX - 520, HC - 250, 1040, 26, 3, 2),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(CX + d * 500 - 14, HC - 250, 28, 760),
      fill: "#5f3d1c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  const bol = (t) => E(t, tPose - 0.3, tPose + 0.2);
  group(
    {
      pivot: [CX, HC - 250],
      anim: (t) => ({
        x: 560 * (1 - bol(t)),
        y: -160 * Math.sin(Math.PI * bol(t)) - 12 * wob(t, tPose + 0.2, 5, 8),
      }),
    },
    () => {
      P({
        pts: oval(CX, HC - 370, 150, 24, 18),
        smooth: true,
        fill: "#bfe0ee",
        stock: "none",
        lift: 0,
        jmp: 0,
      });
      for (let i = 0; i < 7; i++)
        P({
          pts: oval(CX - 100 + i * 34, HC - 330, 9, 9, 10),
          smooth: true,
          fill: "#fbf8f0",
          stock: "none",
          lift: 0,
          jmp: 0,
          flow: true,
          show: (t) => t > tDessus + 0.3 + i * 0.12,
          anim: (t) => ({
            y: -34 * modulo(t * 1.4 + i * 0.3, 1),
            a: 1 - modulo(t * 1.4 + i * 0.3, 1),
          }),
        });
      const p = [];
      for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI;
        p.push([CX + Math.cos(a) * 160, HC - 370 + Math.sin(a) * 120]);
      }
      P({
        pts: p,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        extra: (w, h) => `<rect x="0" y="${h * 0.3}" width="${w}" height="14" fill="#3f7fb0"/>`,
      });
    },
  );
  sfx(tPose + 0.2, "tic", 0.34);
  sfx(tCuve, "bulles", 0.34);
  // Priestley, sur un marchepied
  P({
    pts: rect(CX + 560, GY - 120, 260, 120, 3, 2),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  savant(CX + 690, GY - 120, {
    s: 0.8,
    hair: "#efeae0",
    lunettes: false,
    tie: "#2f6f8f",
    pose: (t) => ({
      aL: 20,
      aR: t < tPose + 0.2 ? 120 : t > tCuve + 0.3 ? 150 : 40,
      brows: t > tCuve + 0.3 ? 1 : 0.3,
      eyes: t > tCuve + 0.3 ? 2 : 0,
      mouth: t > tCuve + 0.3 ? 1 : 0,
      look: [-8, -4],
    }),
    anim: (t) => ({ y: -24 * wob(t, tCuve + 0.3, 3.6, 5) }),
  });
  // --- zone 2 : dans la mousse, les levures ---
  const QX = 12000;
  P({
    pts: rect(QX - 700, -700, 3400, 2500),
    fill: "#f3d99a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (W, H) =>
      Array.from(
        { length: 40 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * W)}" cy="${f1(rnd(i * 5 + 2) * H)}" r="${f1(40 + rnd(i * 7) * 110)}" fill="#fff" opacity=".22"/>`,
      ).join(""),
  });
  [
    [960, 580, 1.5],
    [420, 380, 1.0],
    [1500, 360, 1.05],
    [380, 800, 0.95],
    [1540, 800, 1.1],
    [1180, 220, 0.7],
  ].forEach(([x, y, s], i) => {
    const t0 = V0 + 0.2 + i * 0.12,
      tr = tQui + 0.1 + i * 0.3,
      enRot = (t) => (t > tr && t < tr + 0.4) || (t > tr + 2 && t < tr + 2.4);
    levure(QX + x, y, {
      s,
      etats: ["plein", "rot"],
      etat: (t) => (enRot(t) ? "rot" : "plein"),
      toque: true,
      show: (t) => t > t0,
      anim: (t) => ({
        s: 0.4 + 0.6 * E(t, t0, t0 + 0.16) + 0.25 * wob(t, t0 + 0.16, 4.5, 7),
        y:
          8 * Math.sin(t * 3.4 + i * 1.7) -
          50 * wob(t, tLev + i * 0.05, 3.6, 5) -
          40 * wob(t, tGagne + i * 0.05, 3.6, 5),
        r: 6 * Math.sin(t * 2.6 + i),
        sy: enRot(t) ? 1.1 : 1,
      }),
      more:
        i === 0
          ? (q, b) =>
              P({
                ...b,
                pts: oval(q(-112, 50)[0], q(-112, 50)[1], 72, 46, 14),
                smooth: true,
                fill: "#c98a3c",
                stock: "roche",
                lift: 6,
                show: (t) => t > tPain - 0.3,
                extra: (w, h) =>
                  `<path d="M${w * 0.3} ${h * 0.6}l${w * 0.1} ${-h * 0.4}M${w * 0.5} ${h * 0.64}l${w * 0.1} ${-h * 0.4}M${w * 0.7} ${h * 0.6}l${w * 0.1} ${-h * 0.36}" stroke="#f3dca6" stroke-width="9" stroke-linecap="round"/>`,
              })
          : undefined,
    });
    sfx(t0, "pop", 0.18);
    for (const r of [tr, tr + 2]) {
      for (let k = 0; k < 3; k++) {
        const ti = r + k * 0.14;
        bulleGaz(QX + x, y - 110 * s, 30 * s, {
          flow: true,
          show: (t) => t > ti && t < ti + 2,
          anim: (t) => {
            const u = lin(t, ti, ti + 2);
            return {
              y: -520 * (1 - (1 - u) ** 1.6),
              x: (k - 1) * 60 * u + 14 * Math.sin(u * 8 + i),
              s: 0.3 + 0.9 * E(u, 0, 0.3),
              a: 1 - E(u, 0.8, 1),
            };
          },
        });
      }
      if (i < 3) sfx(r, "rot", 0.3);
    }
  });
  label(640, 110, "LES LEVURES", { tin: tLev - 0.1, tout: C.RAISIN1 - 0.15 });
  sfx(tGagne, "chime", 0.34);
  S.cam = (t) =>
    t < K0
      ? camKeys([
          [P0 - 0.2, { x: 960, y: 500, z: 1.3 }],
          [tAnglais - 0.2, { x: 960, y: 480, z: 1.5 }, "lin"],
          [tJoseph + 0.4, { x: 960, y: 520, z: 1.2 }, "io"],
          [tAn - 0.2, { x: 980, y: 520, z: 1.22 }, "lin"],
          [tAn + 0.2, { x: 1100, y: 500, z: 1.3 }, "io"],
          [K0, { x: 1110, y: 500, z: 1.34 }, "lin"],
        ])(t)
      : t < V0
        ? camKeys([
            [K0, { x: ZX + 1000, y: 480, z: 1.1 }],
            [tPose, { x: ZX + 940, y: 440, z: 1.2 }, "lin"],
            [tDessus + 0.2, { x: CX, y: 200, z: 1.9 }, "io"],
            [tCuve, { x: CX, y: 210, z: 1.96 }, "lin"],
            [tCuve + 0.5, { x: CX + 100, y: 400, z: 1.2 }, "io"],
            [V0 - 0.25, { x: CX + 60, y: 420, z: 1.3 }, "lin"],
            [V0, { x: CX, y: HC, z: 5 }, "in"],
          ])(t)
        : camKeys([
            [V0, { x: QX + 960, y: 560, z: 2.2 }],
            [V0 + 0.5, { x: QX + 960, y: 550, z: 1.1 }, "out"],
            [tLev - 0.2, { x: QX + 960, y: 545, z: 1.16 }, "lin"],
            [tLev + 0.3, { x: QX + 900, y: 580, z: 1.6 }, "io"],
            [tGagne, { x: QX + 900, y: 580, z: 1.66 }, "lin"],
            [tGagne + 0.3, { x: QX + 960, y: 550, z: 1.2 }, "io"],
            [C.RAISIN1 + 0.3, { x: QX + 960, y: 546, z: 1.24 }, "lin"],
          ])(t);
}
