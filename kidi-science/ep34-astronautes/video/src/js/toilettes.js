/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor W : les toilettes de la station (un tuyau qui aspire, comme un aspirateur) et, à côté, la machine qui
// nettoie le pipi goutte après goutte pour en refaire de l'eau à boire. « Le café d'hier, c'est le café de demain. »
{
  const S = set("W", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const H0 = T("h"),
    tPipi = cue("h-1", "pipi"),
    tAspi = cue("h-2", "aspirateur"),
    tTuyau = cue("h-2", "tuyau"),
    tRien = cue("h-2", "rien"),
    tMieux = cue("h-3"),
    tMachine = cue("h-3", "machine"),
    tGoutte = cue("h-3", "goutte"),
    tPure = cue("h-3", "pure"),
    tBoire = cue("h-3", "boire"),
    tBeurk = cue("h-4"),
    tBoivent = cue("h-4", "boivent"),
    H5 = cue("h-5"),
    tHier = cue("h-5", "hier"),
    tDemain = cue("h-5", "demain"),
    I0 = T("i");
  const YEL = "#f6d04a",
    BLUE = "#4aa8e8";
  const FN = [468, 430]; // l'entonnoir, au bout du tuyau
  const tOpen = tAspi - 0.4,
    tPouic = tRien + 0.9;
  S.ones = (t) =>
    (t > tOpen - 0.1 && t < tOpen + 0.6) ||
    (t > tPouic - 0.4 && t < tPouic + 0.5) ||
    (t > tBeurk - 0.1 && t < tBeurk + 0.5);
  S.jump = jumpAt([
    [tBeurk + 0.05, 0.7],
    [tPouic, 0.3],
  ]);
  sfx(tOpen, "whoosh", 0.4);
  sfx(tTuyau, "souffle", 0.5);
  sfx(tRien, "souffle", 0.4);
  sfx(tPouic, "pouic", 0.6);
  for (let k = 0; k < 5; k++) sfx(tGoutte + k * 0.62, "goutte", 0.5);
  S.cam = camKeys([
    [H0, { x: 500, y: 430, z: 1.3 }],
    [tOpen, { x: 495, y: 440, z: 1.44 }, "lin"],
    [tTuyau, { x: 490, y: 470, z: 1.5 }, "lin"],
    [tRien + 0.4, { x: 450, y: 440, z: 1.75 }],
    [tMieux, { x: 450, y: 436, z: 1.8 }, "lin"],
    [tMachine + 0.2, { x: 1390, y: 540, z: 1.22 }],
    [tGoutte - 0.2, { x: 1400, y: 540, z: 1.26 }, "lin"],
    [tGoutte + 0.6, { x: 1580, y: 690, z: 1.75 }],
    [tBoire, { x: 1590, y: 720, z: 1.9 }, "lin"],
    [tBeurk + 0.4, { x: 960, y: 540, z: 1.0 }, "out"],
    [H5, { x: 965, y: 540, z: 1.03 }, "lin"],
    [H5 + 0.8, { x: 1000, y: 500, z: 1.12 }],
    [I0, { x: 1010, y: 496, z: 1.18 }, "lin"],
  ]);
  moduleISS({ accent: "#2f6f8f", seed: 13, rails: [], keep: () => false });
  // --- la cabine des toilettes ---
  P({ pts: rrect(226, 150, 528, 800, 34), fill: "#5d6b80", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: rect(254, 178, 472, 744),
    fill: "#dfe9f2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.33}H${w}M0 ${h * 0.66}H${w}" stroke="#c9d6e2" stroke-width="5"/>`,
  });
  P({
    pts: oval(490, 96, 64, 64, 20),
    smooth: true,
    fill: "#2f5bd3",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 10 * wob(t, tPipi, 2.5, 3) + 3 * Math.sin(t * 1.5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#fbf8f0">WC</text>`,
  });
  // le siège (tout petit) et ses cale-pieds
  P({ pts: rrect(380, 660, 210, 230, 30), fill: "#f4f6fa", stock: "sugar", lift: 5, jmp: 0 });
  P({
    pts: oval(485, 664, 96, 30, 16),
    smooth: true,
    fill: "#c3cbd8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.3}" ry="${h * 0.26}" fill="#5d6b80"/>`,
  });
  for (const d of [-1, 1])
    P({ pts: rrect(485 + d * 150 - 40, 880, 80, 18, 9), fill: "#2f5bd3", lift: 3, jmp: 0 });
  // le ventilateur qui aspire, dans la paroi
  P({
    pts: oval(650, 300, 60, 60, 20),
    smooth: true,
    fill: "#8b95a6",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: starPts(650, 300, 46, 14, 4, 0),
    smooth: true,
    fill: "#3a4252",
    lift: 1,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: t < tTuyau ? t * 40 : t * 40 + (t - tTuyau) * 900 }),
  });
  // le tuyau et son entonnoir jaune : il se décroche et se met au travail
  group(
    {
      pivot: [650, 360],
      flow: true,
      anim: (t) => ({
        r:
          46 * (1 - E(t, tTuyau - 0.15, tTuyau + 0.35)) +
          2.5 * Math.sin(t * 30) * lin(t, tTuyau + 0.3, tTuyau + 0.6) * (t < tMieux ? 1 : 0),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [650, 360],
            [640, 440],
            [570, 452],
            [FN[0] + 46, FN[1]],
          ],
          26,
        ),
        fill: "#aab3c2",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5, 6, 7]
            .map((i) => `<path d="M${i * 26 + 8} 0V${h}" stroke="#8b95a6" stroke-width="4"/>`)
            .join(""),
      });
      P({
        pts: [
          [FN[0] + 60, FN[1] - 20],
          [FN[0], FN[1] - 54],
          [FN[0], FN[1] + 54],
          [FN[0] + 60, FN[1] + 20],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        pivot: [FN[0] + 60, FN[1]],
        anim: (t) => ({ sy: 1 + 0.14 * Math.max(0, wob(t, tPouic, 3, 5)) }),
      });
    },
  );
  // l'air aspiré (bleu clair) et les gouttes jaunes qui filent dans l'entonnoir
  for (let i = 0; i < 6; i++)
    P({
      pts: rrect(0, 0, 70, 8, 4),
      fill: "#bfe6ff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tTuyau + 0.3 || t > tMieux + 0.3) return { o: 0 };
        const u = ((t - tTuyau) * 1.6 + i / 6) % 1,
          a = -0.9 + (i / 5) * 1.8,
          d = 190 * (1 - u);
        return {
          x: FN[0] - 40 - Math.cos(a) * d - 35,
          y: FN[1] + Math.sin(a) * d,
          r: (-a * 180) / Math.PI,
          a: Math.sin(u * Math.PI) * 0.9,
          sx: 0.5 + 0.5 * (1 - u),
        };
      },
    });
  for (let i = 0; i < 6; i++) {
    const t0 = tTuyau + 0.5 + i * 0.52,
      from = [290 + rnd(i) * 40, 260 + rnd(i * 3 + 1) * 420];
    bouleEau(0, 0, 15, {
      fill: YEL,
      deep: "#e0a820",
      alpha: 0.95,
      anim: (t) => {
        if (t < t0 - 0.5 || t > t0 + 0.75) return { o: 0 };
        const g = EASES.in(lin(t, t0, t0 + 0.75));
        return {
          x: lerp(from[0], FN[0] + 20, g) + 6 * Math.sin(t * 3 + i),
          y: lerp(from[1], FN[1], g) + 6 * Math.sin(t * 2.3 + i),
          s: Math.min(1, (t - t0 + 0.5) * 4) * (1 - 0.6 * g),
        };
      },
    });
  }
  // le canard de bain qui flottait par là : aspiré lui aussi… presque
  const DK = [330, 270];
  group(
    {
      pivot: DK,
      flow: true,
      anim: (t) => {
        const g = EASES.in(lin(t, tRien, tPouic)) * (1 - E(t, tMieux + 0.2, tMieux + 1.2));
        return {
          x: 12 * Math.sin(t * 0.8) * (1 - g) + (FN[0] - 56 - DK[0]) * g,
          y: 10 * Math.sin(t * 1.1) * (1 - g) + (FN[1] - DK[1]) * g,
          r: 8 * Math.sin(t * 0.7) + 20 * g + 30 * wob(t, tPouic, 3, 4),
          sx: 1 + 0.25 * g,
          sy: 1 - 0.15 * g,
        };
      },
    },
    () => {
      P({
        pts: [
          [DK[0] - 60, DK[1] + 4],
          [DK[0] - 84, DK[1] - 26],
          [DK[0] - 40, DK[1] - 8],
        ],
        smooth: true,
        fill: "#f2b134",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(DK[0] - 6, DK[1] + 14, 58, 40, 16),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(DK[0] + 36, DK[1] - 30, 32, 30, 14),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: [
          [DK[0] + 60, DK[1] - 34],
          [DK[0] + 92, DK[1] - 24],
          [DK[0] + 60, DK[1] - 14],
        ],
        fill: "#e4572e",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(DK[0] + 44, DK[1] - 38, 5, 6, 8),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        anim: (t) => ({ s: t > tRien + 0.3 && t < tMieux + 0.6 ? 1.7 : 1 }),
      });
    },
  );
  // le rideau : fermé pendant la question (pudeur), il s'ouvre d'un coup
  P({
    pts: rect(254, 178, 472, 744),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    pivot: [254, 550],
    anim: (t) => ({
      sx: 1 - 0.86 * EASES.out(lin(t, tOpen, tOpen + 0.45)) + 0.012 * Math.sin(t * 2.4),
    }),
    extra: (w, h) =>
      [0, 1, 2, 3, 4, 5, 6, 7]
        .map((i) => `<rect x="${i * 60 + 30}" y="0" width="22" height="${h}" fill="#28607c"/>`)
        .join(""),
  });
  P({ pts: rrect(240, 160, 500, 26, 12), fill: "#8b95a6", stock: "sugar", lift: 8, jmp: 0 });
  // --- la machine à recycler ---
  P({
    pts: rrect(1010, 170, 800, 770, 26),
    fill: "#f4f6fa",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="18" fill="none" stroke="#c3cbd8" stroke-width="8"/>`,
  });
  // le tuyau qui arrive des toilettes
  P({
    pts: curveStrip(
      [
        [740, 760],
        [860, 800],
        [960, 720],
        [1090, 700],
      ],
      30,
    ),
    fill: "#aab3c2",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // le réservoir jaune
  P({ pts: rrect(1066, 470, 170, 380, 24), fill: "#d9e3ee", stock: "fine", lift: 3, jmp: 0 });
  const tk = clipbox(1080, 484, 142, 352, "world");
  P({
    into: tk,
    pts: rect(1080, 484, 142, 352),
    fill: YEL,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 90 + 150 * lin(t, tMachine, tBoire + 1) + 5 * Math.sin(t * 2.2) }),
  });
  P({
    pts: rrect(1066, 470, 170, 380, 24),
    fill: "none",
    lift: 0,
    jmp: 0,
    free: `<rect x="1070" y="474" width="162" height="372" rx="22" fill="none" stroke="#8b95a6" stroke-width="8"/>`,
  });
  // du réservoir au tambour, du tambour aux filtres
  P({
    pts: curveStrip(
      [
        [1150, 470],
        [1160, 360],
        [1250, 330],
        [1330, 380],
      ],
      22,
    ),
    fill: "#e8c84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({
    pts: curveStrip(
      [
        [1470, 400],
        [1530, 300],
        [1600, 250],
        [1650, 300],
      ],
      22,
    ),
    fill: "#9fd4f5",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // le tambour qui tourne (il fait bouillir le pipi : la vapeur d'eau s'en va, les saletés restent)
  const DR = [1400, 440];
  P({
    pts: rrect(DR[0] - 150, DR[1] + 110, 300, 34, 14),
    fill: "#ff8a1f",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ a: 0.7 + 0.3 * Math.sin(t * 6) }),
  });
  P({
    pts: oval(DR[0], DR[1], 140, 140, 30),
    smooth: true,
    fill: "#5d6b80",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(DR[0], DR[1], 112, 112, 30),
    smooth: true,
    fill: "#dfe4ec",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: t * 30 + Math.max(0, t - tMachine) * 240 }),
    extra: (w, h) =>
      `<path d="M${w / 2} 8V${h - 8}M8 ${h / 2}H${w - 8}M${w * 0.2} ${h * 0.2}L${w * 0.8} ${h * 0.8}M${w * 0.8} ${h * 0.2}L${w * 0.2} ${h * 0.8}" stroke="#aab3c2" stroke-width="9"/><circle cx="${w / 2}" cy="${h / 2}" r="26" fill="#5d6b80"/><circle cx="${w * 0.5}" cy="${h * 0.2}" r="14" fill="${YEL}"/><circle cx="${w * 0.76}" cy="${h * 0.62}" r="11" fill="${YEL}"/>`,
  });
  // les trois filtres
  [
    ["#8b95a6", 0],
    ["#3a4252", 1],
    ["#fbf8f0", 2],
  ].forEach(([c, i]) => {
    P({
      pts: rrect(1560 + i * 76, 290, 60, 250, 28),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        `<rect x="0" y="${h * 0.14}" width="${w}" height="12" fill="#2f5bd3"/><rect x="0" y="${h * 0.8}" width="${w}" height="12" fill="#2f5bd3"/>`,
    });
  });
  P({
    pts: curveStrip(
      [
        [1670, 540],
        [1670, 590],
        [1640, 610],
        [1640, 650],
      ],
      20,
    ),
    fill: "#9fd4f5",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({ pts: rrect(1612, 640, 56, 40, 10), fill: "#8b95a6", stock: "sugar", lift: 5, jmp: 0 });
  // les gouttes d'eau pure, une par une, dans le sachet
  const PO = [1640, 830];
  for (let k = 0; k < 2; k++)
    bouleEau(0, 0, 13, {
      fill: BLUE,
      anim: (t) => {
        if (t < tGoutte - 0.3 || t > tBeurk + 0.3) return { o: 0 };
        const u = ((((t - tGoutte) / 0.62 + k * 0.5) % 1) + 1) % 1;
        return { x: 1640, y: 690 + 90 * u * u, s: Math.min(1, u * 5) };
      },
    });
  P({
    pts: [
      [PO[0] - 64, PO[1] - 70],
      [PO[0] + 64, PO[1] - 70],
      [PO[0] + 52, PO[1] + 84],
      [PO[0] - 52, PO[1] + 84],
    ],
    fill: "#e9eef4",
    stock: "fine",
    lift: 5,
    jmp: 0,
  });
  const pc = clipbox(PO[0] - 50, PO[1] - 56, 100, 130, "world");
  P({
    into: pc,
    pts: rect(PO[0] - 50, PO[1] - 56, 100, 130),
    fill: BLUE,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 112 - 80 * lin(t, tGoutte, tBoire + 0.6) + 3 * Math.sin(t * 2.6) }),
  });
  P({
    pts: starPts(PO[0] + 80, PO[1] - 90, 34, 13, 4, 0.2),
    fill: "#fff",
    lift: 6,
    jmp: 0,
    tin: tPure + 0.2,
    tout: tBeurk,
    snd: "chime",
    flow: true,
    anim: (t) => ({ r: t * 90, s: 1 + 0.25 * Math.sin(t * 8) }),
  });
  // les gouttes jaunes qui voyagent dans le tuyau, vers la machine
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 9, 8),
      smooth: true,
      fill: YEL,
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tMieux) return { o: 0 };
        const u = ((t - tMieux) * 0.55 + i / 4) % 1,
          p = along(
            curve(
              [
                [740, 760],
                [860, 800],
                [960, 720],
                [1090, 700],
              ],
              8,
            ),
            u,
          );
        return { x: p[0], y: p[1] };
      },
    });
  onomato("BEURK !", tBeurk + 0.03, 560, 380, { size: 170, dur: 1.5, k: 2, fill: "#8cc56a" });
  // --- le café d'hier, c'est le café de demain : l'astronaute boit, la boucle se dessine ---
  const B = [860, 650];
  astronaute(B[0], B[1], {
    s: 1.0,
    coiffe: "court",
    suit: "#2f6f8f",
    pants: "#3a4252",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    show: (t) => t > tBoivent,
    anim: (t) => ({
      x: 900 * (1 - EASES.out(lin(t, tBoivent, H5 + 0.3))),
      y: 300 * (1 - EASES.out(lin(t, tBoivent, H5 + 0.3))) + 10 * Math.sin(t * 0.9),
      r: 30 * (1 - EASES.out(lin(t, tBoivent, H5 + 0.4))) + 2 * Math.sin(t * 0.6),
    }),
    pose: (t) => ({
      aL: 16 + 4 * Math.sin(t),
      aR: 20 + 100 * E(t, tHier - 0.4, tHier),
      eyes: t > tDemain + 0.3 ? 1 : 0,
      mouth: t > tHier && t < tDemain ? 1 : 0,
      head: t > tDemain + 0.3 ? -5 : 0,
    }),
  });
  // son sachet de café
  group(
    {
      pivot: [B[0] + 70, B[1] - 60],
      flow: true,
      show: (t) => t > H5 - 0.3,
      anim: (t) => ({
        x: lerp(160, 0, E(t, tHier - 0.4, tHier)),
        y: lerp(170, 0, E(t, tHier - 0.4, tHier)) + 10 * Math.sin(t * 0.9),
        r: lerp(20, -16, E(t, tHier - 0.4, tHier)),
      }),
    },
    () => {
      P({
        pts: rect(B[0] + 44, B[1] - 150, 11, 70),
        fill: "#fbf8f0",
        lift: 3,
        jmp: 0,
        rot: -22,
        pivot: [B[0] + 50, B[1] - 90],
      });
      P({
        pts: [
          [B[0] + 40, B[1] - 96],
          [B[0] + 130, B[1] - 104],
          [B[0] + 140, B[1] + 20],
          [B[0] + 46, B[1] + 28],
        ],
        fill: "#cfd6e0",
        stock: "fine",
        lift: 7,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="${w * 0.14}" y="${h * 0.26}" width="${w * 0.72}" height="${h * 0.5}" rx="8" fill="#7a4a2a"/><path d="M${w * 0.34} ${h * 0.5}h${w * 0.26}v${h * 0.1}a${w * 0.13} ${w * 0.13} 0 0 1 -${w * 0.26} 0z" fill="#fbf8f0"/>`,
      });
    },
  );
  const jet = (i, tin, fill, icon) =>
    P({
      layer: "fixed",
      res: 1,
      pts: oval(620 + i * 220, 150, 72, 72, 22),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin,
      tout: I0 - 0.25 + i * 0.03,
      to: [0, -160, 20],
      from: [0, -120, -20],
      snd: "pop",
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 2 + i), y: 5 * Math.sin(t * 1.6 + i * 2) }),
      over: (w, h) => `<g transform="translate(${w / 2} ${h / 2})">${icon}</g>`,
    });
  const CUP = `<path d="M-30 -22H26V8a28 28 0 0 1 -56 0z" fill="#fbf8f0"/><path d="M26 -14h10a12 12 0 0 1 0 24h-12" fill="none" stroke="#fbf8f0" stroke-width="8"/><path d="M-12 -34q-8 -10 0 -20M8 -34q-8 -10 0 -20" stroke="#fbf8f0" stroke-width="6" fill="none"/>`;
  const DROP = (c) =>
    `<path d="M0 -40c-22 30 -30 44 -30 56a30 30 0 0 0 60 0c0 -12 -8 -26 -30 -56z" fill="${c}"/>`;
  const steps = [
    [tHier - 0.3, "#7a4a2a", CUP],
    [tHier + 0.25, "#fbf8f0", DROP(YEL)],
    [
      tHier + 0.75,
      "#5d6b80",
      `<circle r="34" fill="none" stroke="#dfe4ec" stroke-width="12" stroke-dasharray="16 10"/><circle r="12" fill="#dfe4ec"/>`,
    ],
    [tDemain - 0.45, "#fbf8f0", DROP(BLUE)],
    [tDemain, "#7a4a2a", CUP],
  ];
  steps.forEach(([tin, fill, icon], i) => {
    jet(i, tin, fill, icon);
    if (i)
      P({
        layer: "fixed",
        res: 1,
        pts: arrowPts(620 + i * 220 - 142, 150, 64, 0, 18),
        fill: "#fbf8f0",
        stock: "fine",
        lift: 5,
        jmp: 0,
        tin: tin - 0.1,
        tout: I0 - 0.3,
        to: [0, -160, 0],
        from: [-50, 0, 0],
        snd: false,
      });
  });
  label(170, 930, "des toilettes à aspirateur", { tin: tTuyau + 0.4, tout: tMieux - 0.1, fs: 54 });
  label(560, 930, "de l'eau pure, bonne à boire", {
    tin: tPure + 0.1,
    tout: tBeurk - 0.05,
    fs: 54,
    rot: -1.5,
  });
}
