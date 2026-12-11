/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la plage, vue en coupe. L'accroche (la grande vague qui monte, monte… et splash), puis l'explication de la
// vague qui se casse (le bas frotte sur le sable et ralentit, le haut continue et passe par-dessus), et la fin (le poisson).
const MER = "#2f7fc4",
  SABLE = "#f2d79a",
  AIRC = "#bfe6ff";
{
  const S = set("A", [
    ["board", 0.85],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const tWaouh = cue("a-1", "Waouh"),
    tVague = cue("a-1", "vague"),
    tMonte1 = cue("a-1", "monte"),
    tMonte2 = cue("a-1", "monte", 1),
    tSplash = cue("a-1", "splash"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    D0 = T("d"),
    tCasse = cue("d-1", "casse"),
    D2 = cue("d-2"),
    tPres = cue("d-2", "Près"),
    tProfonde = cue("d-2", "profonde"),
    tBas = cue("d-2", "bas"),
    tFrotte = cue("d-2", "frotte"),
    tRalentit = cue("d-2", "ralentit"),
    tHaut = cue("d-2", "haut"),
    tDroit = cue("d-2", "droit"),
    tDessus = cue("d-2", "par-dessus"),
    tEcroule = cue("d-2", "écroule"),
    D3 = cue("d-3"),
    tPieds = cue("d-3", "pieds"),
    Z0 = T("z"),
    tOh = cue("z-1", "Oh"),
    tPoisson = cue("z-1", "poisson"),
    tDisZ = cue("z-1", "Dis"),
    tRespirer = cue("z-1", "respirer"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const SEA = 560, // le niveau de la mer
    SHORE = 1500, // le bord de l'eau
    DEEP = 1000; // le fond, au large
  // la forme d'une vague : hauteur H, demi-largeur W, et « lean » (le haut qui part en avant, jusqu'à déferler)
  const wavePts = (H, W, lean) => {
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const u = -1 + (2 * i) / 28,
        h = H * Math.cos((Math.PI * u) / 2) ** 2;
      pts.push([u * W + lean * W * (h / H) ** 1.6, -h]);
    }
    pts.push([W + 30, 40], [-W - 30, 40]);
    return pts;
  };
  const SHAPES = [
    [70, 250, 0],
    [100, 220, 0.12],
    [135, 195, 0.32],
    [160, 175, 0.58],
    [158, 165, 0.9],
  ];
  // k (0…5) selon la position : au large la vague est ronde, puis elle se dresse, penche, déferle (5 = écume)
  const kOf = (x) => (x < 760 ? 0 : x < 980 ? 1 : x < 1150 ? 2 : x < 1290 ? 3 : x < 1420 ? 4 : 5);
  // une vague : (t) → { x, s, k } ou null (cachée)
  const vague = (state) => {
    const st = (t) => state(t);
    group(
      {
        pivot: [0, SEA],
        flow: true,
        show: (t) => !!st(t),
        anim: (t) => {
          const v = st(t) || { x: 0, s: 1 };
          return { x: v.x, s: v.s ?? 1, y: 0 };
        },
      },
      () => {
        SHAPES.forEach(([H, W, lean], k) => {
          const pts = wavePts(H, W, lean).map(([x, y]) => [x, SEA + y]);
          P({
            pts,
            smooth: true,
            fill: MER,
            stock: "sugar",
            lift: 0,
            jmp: 0,
            res: 1.5,
            show: (t) => (st(t) || {}).k === k,
          });
          // la crête claire, puis l'écume quand elle penche
          const tipX = lean * W,
            tipY = SEA - H;
          P({
            pts: blob(
              tipX + (k >= 3 ? 20 : 0),
              tipY + 14,
              k >= 3 ? 70 : 54,
              k >= 3 ? 26 : 12,
              9,
              k + 2,
              0.2,
            ),
            smooth: true,
            fill: k >= 2 ? "#fbfdff" : "#8fc6ee",
            lift: 1,
            jmp: 0,
            show: (t) => (st(t) || {}).k === k,
          });
        });
        // 5 : la vague s'est écroulée, il reste un bourrelet d'écume
        P({
          pts: blob(40, SEA - 30, 190, 46, 12, 5, 0.22),
          smooth: true,
          fill: "#fbfdff",
          torn: 1,
          deckle: false,
          lift: 2,
          jmp: 0,
          show: (t) => (st(t) || {}).k === 5,
        });
      },
    );
  };
  // --- le temps des vagues ---
  const tBreak = tSplash - 0.1; // la grande vague de l'accroche s'écroule
  const giant = (t) => {
    if (t > G0 + 0.3 || t < 0.2) return null;
    const x = kf(t, [
        [0.2, -200],
        [tVague, 300, "lin"],
        [tMonte2, 900, "lin"],
        [tBreak, 1260, "lin"],
        [tBreak + 0.5, 1420, "out"],
      ]),
      s = kf(t, [
        [0.2, 1.0],
        [tVague, 1.2],
        [tMonte1 + 0.3, 1.7],
        [tMonte2 + 0.4, 2.3],
        [tBreak, 2.5],
        [tBreak + 0.6, 1.5],
      ]),
      k =
        t < tMonte1
          ? 0
          : t < tMonte1 + 0.5
            ? 1
            : t < tMonte2 + 0.2
              ? 2
              : t < tBreak - 0.35
                ? 3
                : t < tBreak
                  ? 4
                  : 5;
    return t > tBreak + 1.2 ? null : { x, s, k };
  };
  // les vagues ordinaires, en boucle (scènes d-1 et z)
  const loopOn = (t) => (t > D0 - 1 && t < tPres - 0.2) || t > Z0 - 1;
  const regular = (off) => (t) => {
    if (!loopOn(t)) return null;
    const u = ((((t + off) / 5.1) % 1) + 1) % 1,
      x = -300 + 1840 * (1 - (1 - u) ** 1.35);
    return { x, s: 1, k: kOf(x) };
  };
  // la vague de la démonstration (scène d-2), au ralenti
  const demo = (t) => {
    if (t < tPres - 0.6 || t > Z0 - 0.4) return null;
    const x = kf(t, [
      [tPres - 0.6, -300],
      [tProfonde, 520],
      [tBas, 800, "lin"],
      [tRalentit + 0.5, 1010, "out"],
      [tHaut, 1090, "lin"],
      [tDessus, 1300, "lin"],
      [tEcroule, 1425, "lin"],
      [tEcroule + 0.6, 1520, "out"],
    ]);
    return t > tEcroule + 1.6 ? null : { x, s: 1.25, k: kOf(x) };
  };
  // l'écume qui monte sur le sable après chaque vague
  const washes = [tBreak + 0.3, tEcroule + 0.3];
  for (const off of [0, 1.7, 3.4])
    for (let n = 0; n < 40; n++) {
      const t0 = 5.1 * (0.95 + n) - off;
      if (loopOn(t0)) washes.push(t0);
    }
  const tFish = tPoisson - 0.35;
  S.ones = (t) =>
    (t > tBreak - 0.4 && t < tBreak + 0.9) ||
    (t > tEcroule - 0.3 && t < tEcroule + 0.8) ||
    (t > tFish && t < tFish + 1.2);
  S.jump = jumpAt([
    [tBreak, 0.8],
    [tEcroule + 0.05, 0.4],
  ]);
  sfx(0.2, "vent", 0.22);
  sfx(tMonte1, "gonfle", 0.3);
  sfx(tBreak, "plouf", 0.7);
  sfx(tBreak + 0.1, "pluie", 0.35);
  sfx(D0 + 0.2, "vent", 0.2);
  sfx(tFrotte, "craque", 0.25);
  sfx(tEcroule, "plouf", 0.6);
  sfx(tFish, "plouf", 0.4);
  sfx(tFish + 0.9, "plouf", 0.35);
  S.cam = camKeys([
    [0, { x: 760, y: 520, z: 1.05 }],
    [tVague, { x: 800, y: 500, z: 1.1 }, "lin"],
    [tMonte2, { x: 1000, y: 430, z: 1.0 }, "lin"],
    [tBreak, { x: 1180, y: 420, z: 0.95 }, "lin"],
    [tBreak + 0.5, { x: 1250, y: 480, z: 1.1 }, "out"],
    [tDis, { x: 1255, y: 484, z: 1.14 }, "lin"],
    [tDis + 0.8, { x: 1000, y: 520, z: 0.98 }],
    [G0, { x: 990, y: 520, z: 1.03 }, "lin"],
    // d : pourquoi elle se casse
    [D0, { x: 1100, y: 560, z: 1.0 }, "hold"],
    [tCasse, { x: 1200, y: 540, z: 1.12 }, "lin"],
    [D2, { x: 1210, y: 540, z: 1.16 }, "lin"],
    [tPres + 0.4, { x: 900, y: 700, z: 1.15 }],
    [tBas, { x: 860, y: 720, z: 1.5 }],
    [tRalentit, { x: 1000, y: 700, z: 1.6 }, "lin"],
    [tHaut, { x: 1100, y: 600, z: 1.6 }],
    [tDessus, { x: 1280, y: 520, z: 1.6 }, "lin"],
    [tEcroule + 0.4, { x: 1420, y: 520, z: 1.3 }, "out"],
    [D3, { x: 1424, y: 524, z: 1.34 }, "lin"],
    [Z0, { x: 1430, y: 530, z: 1.4 }, "lin"],
    // z : le poisson
    [Z0 + 0.6, { x: 980, y: 500, z: 1.05 }],
    [tFish, { x: 900, y: 440, z: 1.3 }],
    [tDisZ, { x: 905, y: 436, z: 1.36 }, "lin"],
    [Z2, { x: 980, y: 500, z: 1.1 }],
    [Z2 + 0.8, { x: 1000, y: 520, z: 0.98 }],
    [END, { x: 990, y: 524, z: 1.03 }, "lin"],
  ]);
  // --- le ciel, le soleil, les nuages ---
  P({
    layer: "board",
    pts: rect(-900, -700, 4200, 2600),
    fill: "#bfe3f7",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: oval(1650, 150, 90, 90, 30),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2) }),
  });
  P({
    layer: "board",
    pts: starPts(1650, 150, 150, 104, 14, 0.1),
    fill: "#ffe98a",
    alpha: 0.6,
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 8 * t }),
  });
  cloud(300, 130, 300, { layer: "board", drift: 10, wrap: 2800, seed: 3, jmp: 0 });
  cloud(1100, 80, 240, { layer: "board", drift: 7, wrap: 2800, seed: 9, jmp: 0 });
  // l'horizon : la mer au loin
  P({
    layer: "board",
    pts: band(-900, 3300, SEA - 60, 1500, 6, 3, 300),
    fill: "#6fb0e0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // --- la mer (devant), puis le sable par-dessus : le fond remonte jusqu'à la plage ---
  P({
    pts: rect(-900, SEA, 2500, 800),
    fill: MER,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.7}" fill="#1f5f96" opacity=".35"/>`,
  });
  bubbles(-200, SEA + 60, 1300, 360, 7, { r: 9, speed: 34, fill: "#cfeaff", alpha: 0.7, jmp: 0 });
  // les vagues
  vague(giant);
  vague(regular(0));
  vague(regular(1.7));
  vague(regular(3.4));
  vague(demo);
  // le sable
  P({
    pts: [
      [-900, DEEP],
      [500, DEEP],
      [SHORE, SEA],
      [3400, SEA - 190],
      [3400, 1900],
      [-900, 1900],
    ],
    fill: SABLE,
    stock: "kraft",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.2),
  });
  // l'écume qui monte sur la plage, puis redescend
  washes.forEach((t0, i) =>
    P({
      pts: blob(SHORE + 40, SEA - 6, 150, 20, 10, i + 3, 0.25),
      smooth: true,
      fill: "#fbfdff",
      torn: 1,
      deckle: false,
      lift: 5,
      jmp: 0,
      rot: -10,
      flow: true,
      show: (t) => t > t0 && t < t0 + 2.2 && (i < 2 || loopOn(t)),
      anim: (t) => {
        const u = lin(t, t0, t0 + 2.2),
          up = Math.sin(u * Math.PI);
        return {
          x: (i === 0 ? 420 : 200) * up,
          y: -(i === 0 ? 74 : 36) * up,
          a: 1 - u * u,
          sx: 0.6 + 0.7 * up,
        };
      },
    }),
  );
  // --- sur la plage : le parasol, la serviette, le château de sable, le crabe ---
  const PX = 2050,
    PY = SEA - 96;
  P({
    pts: rect(PX - 5, PY - 330, 10, 340),
    fill: "#8a5a3a",
    lift: 3,
    jmp: 0,
    rot: 6,
    pivot: [PX, PY],
  });
  P({
    pts: [
      [PX - 210, PY - 290],
      [PX - 150, PY - 380],
      [PX - 30, PY - 430],
      [PX + 90, PY - 400],
      [PX + 170, PY - 320],
    ],
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 6,
    jmp: 0.3,
    rot: 6,
    pivot: [PX, PY],
    flow: true,
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.3) }),
    over: (w, h) =>
      `<path d="M${w * 0.3} ${h * 0.1}L${w * 0.22} ${h}M${w * 0.62} ${h * 0.06}L${w * 0.7} ${h}" stroke="#fbf8f0" stroke-width="26"/>`,
  });
  P({
    pts: rrect(PX + 110, PY - 8, 260, 30, 10),
    fill: "#4a7fd0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -6,
    extra: (w, h) =>
      `<rect x="30" y="0" width="30" height="${h}" fill="#fbf8f0"/><rect x="${w - 60}" y="0" width="30" height="${h}" fill="#fbf8f0"/>`,
  });
  // le château de sable
  [
    [1760, 70, 110],
    [1830, 90, 150],
    [1910, 70, 110],
  ].forEach(([x, w, h]) => {
    P({
      pts: rect(x - w / 2, SEA - 46 - h, w, h + 10, 4, 2),
      fill: "#e8c880",
      stock: "kraft",
      lift: 5,
      jmp: 0.4,
    });
    for (let i = 0; i < 3; i++)
      P({
        pts: rect(x - w / 2 + (i * w) / 3 + 3, SEA - 62 - h, w / 3 - 8, 20),
        fill: "#e8c880",
        stock: "kraft",
        lift: 5,
        jmp: 0.4,
      });
  });
  P({ pts: rect(1827, SEA - 290, 6, 90), fill: "#8a5a3a", lift: 3, jmp: 0.4 });
  P({
    pts: [
      [1833, SEA - 290],
      [1893, SEA - 272],
      [1833, SEA - 254],
    ],
    fill: "#d9486e",
    stock: "sugar",
    lift: 4,
    jmp: 0.4,
    pivot: [1833, SEA - 272],
    flow: true,
    anim: (t) => ({ sx: 1 + 0.12 * Math.sin(t * 6), r: 4 * Math.sin(t * 4) }),
  });
  // le crabe, qui fuit devant l'écume
  group(
    {
      pivot: [1640, SEA - 30],
      flow: true,
      anim: (t) => {
        const flee =
          Math.max(wob(t, tBreak + 0.4, 0.6, 1.2), 0) +
          Math.max(wob(t, tEcroule + 0.4, 0.6, 1.2), 0);
        return {
          x: 40 * Math.sin(t * 0.8) + 160 * flee,
          y: -18 * flee - 3 * Math.abs(Math.sin(t * 8)),
        };
      },
    },
    () => {
      P({
        pts: oval(1640, SEA - 40, 34, 24, 14),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.3}" r="5" fill="#fff"/><circle cx="${w * 0.64}" cy="${h * 0.3}" r="5" fill="#fff"/><circle cx="${w * 0.36}" cy="${h * 0.3}" r="2.2" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.3}" r="2.2" fill="${INK}"/>`,
      });
      [-1, 1].forEach((d) =>
        P({
          pts: oval(1640 + d * 44, SEA - 62, 14, 11, 10),
          smooth: true,
          fill: "#e4572e",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          flow: true,
          anim: (t) => ({ y: 5 * Math.sin(t * 6 + d) }),
        }),
      );
    },
  );
  // --- la démonstration : le bas ralentit (flèche courte, orange), le haut continue (flèche longue, blanche) ---
  const dv = (t) => demo(t) || { x: 0 };
  P({
    pts: arrowPts(0, 0, 90, 0, 30),
    fill: "#ff8a1f",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tBas - 0.1 && t < tEcroule,
    anim: (t) => ({
      x: dv(t).x - 60,
      y: SEA + 70,
      sx: 1 - 0.55 * E(t, tFrotte, tRalentit + 0.3),
      s: EASES.back(lin(t, tBas - 0.1, tBas + 0.2)),
    }),
  });
  P({
    pts: arrowPts(0, 0, 190, 0, 34),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tHaut - 0.1 && t < tEcroule,
    anim: (t) => ({
      x: dv(t).x - 40,
      y: SEA - 210 - 30 * E(t, tHaut, tDessus),
      s: EASES.back(lin(t, tHaut - 0.1, tHaut + 0.2)),
    }),
  });
  // les petits traits de frottement sur le sable
  for (let i = 0; i < 5; i++)
    P({
      pts: rect(0, 0, 34, 8),
      fill: "#c9a760",
      lift: 5,
      pad: 3,
      jmp: 0,
      rot: -24,
      flow: true,
      show: (t) => t > tFrotte - 0.1 && t < tHaut + 0.3,
      anim: (t) => {
        const x = dv(t).x - 80 + i * 44,
          yb = x < 500 ? DEEP : lerp(DEEP, SEA, (x - 500) / (SHORE - 500));
        return { x, y: yb - 26 + 5 * Math.sin(t * 20 + i), a: 0.5 + 0.5 * Math.sin(t * 14 + i) };
      },
    });
  // la profondeur : une règle qui raccourcit quand on approche du bord
  P({
    pts: rect(-5, 0, 10, 100),
    fill: "#fbf8f0",
    lift: 6,
    pad: 4,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tPres && t < tBas,
    anim: (t) => {
      const x = dv(t).x + 150,
        yb = x < 500 ? DEEP : lerp(DEEP, SEA, clamp((x - 500) / (SHORE - 500)));
      return { x, y: SEA + 8, sy: Math.max(0.05, (yb - SEA - 16) / 100), a: 0.9 };
    },
  });
  // --- la grande éclaboussure de l'accroche ---
  eclabousse(tBreak, 1320, SEA - 160, 16, { seed: 3, v: 900, spread: 2.6, r: 16, fill: "#dff3ff" });
  eclabousse(tBreak + 0.08, 1420, SEA - 80, 12, {
    seed: 17,
    v: 700,
    spread: 2.2,
    r: 12,
    fill: "#fbfdff",
  });
  eclabousse(tEcroule, 1440, SEA - 70, 10, {
    seed: 29,
    v: 560,
    spread: 2.2,
    r: 11,
    fill: "#fbfdff",
  });
  onomato("SPLASH !", tBreak + 0.03, 1090, 110, { size: 128, dur: 1.2, k: 2, fill: "#8fd3ff" });
  // --- le poisson de la fin : il saute hors de la vague, deux fois ---
  [0, 1.5].forEach((d, n) => {
    const t0 = tFish + d,
      x0 = 760 + n * 240;
    poisson(0, 0, {
      s: 0.9,
      fill: "#f2812e",
      show: (t) => t > t0 && t < t0 + 1.0,
      wag: (t) => t * 16,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.0);
        return { x: x0 + 300 * u, y: SEA - 20 - 300 * Math.sin(u * Math.PI), r: -60 + 120 * u };
      },
    });
    eclabousse(t0, x0, SEA - 10, 7, { seed: 40 + n, v: 420 });
    eclabousse(t0 + 0.95, x0 + 300, SEA - 10, 7, { seed: 50 + n, v: 420 });
  });
  // un peu de premier plan, flou : une bouée
  P({
    layer: "front",
    pts: oval(-80, 1080, 260, 200, 20),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "près du bord, l'eau est moins profonde", {
    tin: tProfonde - 0.2,
    tout: tBas - 0.2,
    fs: 52,
  });
  label(110, 60, "le bas frotte sur le sable et ralentit", {
    tin: tFrotte,
    tout: tHaut - 0.2,
    fs: 52,
    rot: -1.5,
  });
  label(110, 60, "le haut continue… et passe par-dessus", {
    tin: tDroit,
    tout: tEcroule + 0.3,
    fs: 52,
    rot: -1.5,
  });
  label(110, 930, "la vague déferle", { tin: tEcroule + 0.6, tout: Z0 - 0.2, fs: 56 });
  label(170, 60, "La prochaine fois : comment respirent les poissons ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
