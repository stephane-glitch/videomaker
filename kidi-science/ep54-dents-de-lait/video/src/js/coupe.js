/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : la gencive vue en coupe. La grande dent pousse, de petites cellules grignotent la racine de la dent de lait,
//           qui bouge… et tombe. Dans le trou, la nouvelle dent pointe déjà.
{
  const S = set(
    "D",
    [
      ["board", 0.93],
      ["world", 1],
    ],
    { res: 1.7 },
  );
  const D0 = T("d"),
    tPrete = cue("d-1", "prête"),
    tPousse = cue("d-1", "pousse"),
    tAlors = cue("d-1", "Alors"),
    tCellules = cue("d-1", "cellules"),
    tGrignoter = cue("d-1", "grignoter"),
    tRacine = cue("d-1", "racine"),
    D2 = cue("d-2"),
    tRien = cue("d-2", "rien"),
    tBouge1 = cue("d-2", "bouge", 0),
    tBouge2 = cue("d-2", "bouge", 1),
    tTombe = cue("d-2", "tombe"),
    D3 = cue("d-3"),
    tPas = cue("d-3", "pas"),
    D4 = cue("d-4"),
    tTrou = cue("d-4", "trou"),
    tPointe = cue("d-4", "pointe"),
    T0 = cue("d-4", "six") - 0.75;
  const HX = 960,
    GY = 480, // la ligne de la gencive
    racine = (t) => 1 - 0.92 * E(t, tGrignoter - 0.3, D2 + 0.9),
    monte = (t) =>
      -110 * E(t, tPousse - 0.3, tPousse + 0.5) -
      150 * E(t, tGrignoter, tTombe) -
      190 * E(t, tTrou - 0.2, tPointe + 0.6),
    tChute = tTombe - 0.05;
  S.ones = (t) =>
    (t > tChute - 0.2 && t < tChute + 0.8) || (t > tPousse - 0.3 && t < tPousse + 0.5);
  S.jump = jumpAt([[tPousse - 0.05, 0.4]]);
  sfx(tPousse - 0.2, "gonfle", 0.3);
  sfx(tCellules, "pop", 0.35);
  for (let i = 0; i < 6; i++) sfx(tGrignoter + i * 0.42, "craque", 0.22);
  sfx(tBouge1, "tic", 0.4);
  sfx(tBouge2, "tic", 0.5);
  sfx(tChute, "pop-gros", 0.4);
  sfx(D3 + 0.1, "pop", 0.4);
  sfx(tPointe, "chime", 0.35);
  S.cam = camKeys([
    [D0, { x: 960, y: 600, z: 1.0 }],
    [tPrete, { x: 960, y: 620, z: 1.06 }, "lin"],
    [tPousse, { x: 960, y: 800, z: 1.5 }],
    [tAlors, { x: 960, y: 790, z: 1.56 }, "lin"],
    [tCellules + 0.2, { x: 960, y: 640, z: 1.6 }],
    [D2 - 0.2, { x: 960, y: 636, z: 1.72 }, "lin"],
    [tBouge1 - 0.1, { x: 960, y: 450, z: 1.5 }],
    [tChute, { x: 960, y: 440, z: 1.58 }, "lin"],
    [tChute + 0.6, { x: 1040, y: 430, z: 1.15 }],
    [D3, { x: 1180, y: 460, z: 1.25 }],
    [D4 - 0.1, { x: 1190, y: 460, z: 1.3 }, "lin"],
    [tTrou, { x: 960, y: 530, z: 1.9 }],
    [T0, { x: 960, y: 520, z: 2.05 }, "lin"],
  ]);
  // --- l'intérieur de la bouche, la gencive, l'os ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f6d2c2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.6),
  });
  lueur(960, 200, 1200, 520, "#ffffff", { layer: "board", a: 0.5 });
  P({
    pts: band(-400, 2320, GY + 44, 1600, 6, 10, 200),
    smooth: true,
    fill: "#ecd6a6",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: dots("p-hach", 0.7),
    res: 1.2,
  });
  for (let i = 0; i < 14; i++)
    P({
      pts: blob(
        140 + ((i * 263) % 1700),
        760 + ((i * 131) % 290),
        26 + (i % 3) * 10,
        18 + (i % 2) * 8,
        9,
        i,
        0.2,
      ),
      smooth: true,
      fill: "#dcc48e",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  // la loge de la grande dent
  P({
    pts: oval(HX, 930, 190, 210, 22),
    smooth: true,
    fill: "#d9bf86",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  // la grande dent qui attend, puis qui pousse
  group(
    {
      pivot: [HX, 930],
      flow: true,
      anim: (t) => ({
        y: monte(t),
        sy: 1 + 0.05 * wob(t, tPousse - 0.1, 3, 5),
        r: 1.5 * Math.sin(t * 2),
      }),
    },
    () => {
      lueur(HX, 900, 230, 230, "#fff6b0", {
        a: 0.6,
        flow: true,
        anim: (t) => ({ a: 0.35 + 0.25 * Math.sin(t * 4) }),
      });
      P({
        pts: [
          [HX - 118, 820],
          [HX - 70, 790],
          [HX, 806],
          [HX + 70, 790],
          [HX + 118, 820],
          [HX + 124, 920],
          [HX + 96, 1040],
          [HX, 1060],
          [HX - 96, 1040],
          [HX - 124, 920],
        ],
        smooth: true,
        fill: "#fbf3dc",
        stock: "fine",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w * 0.3}" cy="${h * 0.24}" rx="22" ry="14" fill="#fff" opacity=".8"/>` +
          frimousse(w, h, 3.2),
      });
    },
  );
  // les flèches : « elle pousse »
  for (const d of [-1, 1])
    force(HX + d * 190, 900, 130, -90, "#e4572e", {
      w: 34,
      show: (t) => t > tPousse - 0.35 && t < tAlors + 0.2,
      anim: (t) => ({ y: -30 * Math.abs(Math.sin((t - tPousse) * 7)) }),
    });
  // les dents de lait voisines (racines dans l'os)
  const dentVoisine = (x) => {
    P({
      pts: [
        [x - 70, GY - 10],
        [x + 70, GY - 10],
        [x + 56, GY + 230],
        [x + 16, GY + 110],
        [x - 16, GY + 110],
        [x - 56, GY + 230],
      ],
      fill: "#fffdf2",
      stock: "fine",
      lift: 2,
      jmp: 0.2,
    });
    P({
      pts: rrect(x - 100, GY - 220, 200, 240, 60),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 6,
      jmp: 0.2,
    });
  };
  // la racine de la dent de lait (elle raccourcit quand on la grignote)
  P({
    pts: [
      [HX - 72, GY - 10],
      [HX + 72, GY - 10],
      [HX + 58, GY + 250],
      [HX + 16, GY + 120],
      [HX - 16, GY + 120],
      [HX - 58, GY + 250],
    ],
    fill: "#fffdf2",
    stock: "fine",
    lift: 2,
    jmp: 0,
    pivot: [HX, GY - 10],
    flow: true,
    show: (t) => t < tChute,
    anim: (t) => ({
      sy: racine(t),
      r: t > tBouge1 - 0.2 ? (4 + 9 * E(t, tBouge1, tChute)) * Math.sin(t * 11) : 0,
    }),
  });
  // les cellules qui grignotent : elles arrivent, croquent, repartent le ventre plein
  for (let i = 0; i < 6; i++) {
    const d = i % 2 ? 1 : -1,
      t0 = tCellules - 0.1 + i * 0.13,
      t1 = D2 + 0.7 + i * 0.08,
      bx = HX + d * (96 + (i % 3) * 18),
      by = (t) => GY + 30 + 230 * racine(t) - (i > 3 ? 40 : 0) * racine(t);
    for (let k = 0; k < 2; k++)
      P({
        pts: oval(0, 0, 34, 34, 16),
        smooth: true,
        fill: ["#f2a03a", "#e98a2e", "#f6b24a"][i % 3],
        stock: "sugar",
        lift: 5,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t, st) =>
          t > t0 &&
          t < t1 + 0.8 &&
          (t > tGrignoter - 0.2 && t < t1 ? Math.floor(st / 2 + i) % 2 === k : k === 1),
        over: (w, h) =>
          `<circle cx="${w / 2 - d * 6}" cy="${h * 0.3}" r="6" fill="${INK}"/>` +
          (k
            ? `<path d="M${w / 2 - d * 30} ${h * 0.6}h${d * 26}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
            : `<path d="M${w / 2 - d * 34} ${h * 0.36}L${w / 2} ${h * 0.56}L${w / 2 - d * 34} ${h * 0.8}Z" fill="#7a1f2a"/>`),
        anim: (t) => {
          const u = EASES.out(lin(t, t0, t0 + 0.6)),
            v = EASES.in(lin(t, t1, t1 + 0.8));
          return {
            x: bx + d * 760 * (1 - u) + d * 900 * v,
            y: by(t) + 80 * (1 - u) + 260 * v + 4 * Math.sin(t * 20 + i),
            s: 1 + 0.35 * E(t, tGrignoter, t1),
            r: d * 10 * Math.sin(t * 9 + i),
          };
        },
      });
  }
  // les miettes de racine
  for (let i = 0; i < 12; i++) {
    const t0 = tGrignoter + i * 0.27,
      d = i % 2 ? 1 : -1;
    P({
      pts: rect(-7, -7, 14, 14, i, 3),
      fill: "#f3ecd8",
      lift: 2,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.5,
      anim: (t) => ({
        x: HX + d * (70 + 260 * (t - t0)),
        y: GY + 30 + 230 * racine(t0) - 160 * (t - t0) + 700 * (t - t0) ** 2,
        r: 500 * (t - t0),
      }),
    });
  }
  dentVoisine(480);
  dentVoisine(1440);
  // la gencive (par-dessus les racines), avec le trou de la dent
  P({
    pts: band(-400, 2320, GY + 4, GY + 72, 9, 8, 150),
    smooth: true,
    fill: "#f08a9a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    alpha: 0.86,
    res: 1.2,
  });
  P({
    pts: oval(HX, GY + 14, 96, 30, 16),
    smooth: true,
    fill: "#8a2434",
    lift: 0,
    rim: false,
    jmp: 0,
    show: (t) => t >= tChute && t < tTrou + 0.15,
  });
  // la dent de lait (sa couronne) : elle bouge, elle bouge… et elle tombe
  group(
    {
      pivot: [HX, GY],
      flow: true,
      show: (t) => t < tChute + 0.9,
      anim: (t) => {
        const u = t - tChute;
        if (u < 0)
          return {
            r:
              t > tBouge1 - 0.2
                ? (4 + 12 * E(t, tBouge1, tChute)) * Math.sin(t * 11)
                : 1.5 * Math.sin(t * 2.2),
            y: -30 * E(t, tGrignoter, tChute),
          };
        return { x: 700 * u, y: -30 - 1300 * u + 500 * u * u, r: 420 * u, lift: 40 };
      },
    },
    () => {
      P({
        pts: rrect(HX - 104, GY - 226, 208, 246, 62),
        fill: "#fdfcf6",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w * 0.28}" cy="${h * 0.2}" rx="20" ry="14" fill="#fff" opacity=".9"/><ellipse cx="${w * 0.22}" cy="${h * 0.56}" rx="20" ry="11" fill="#f6a5a0" opacity=".7"/><ellipse cx="${w * 0.78}" cy="${h * 0.56}" rx="20" ry="11" fill="#f6a5a0" opacity=".7"/>`,
      });
      for (const d of [-1, 1]) {
        P({
          pts: oval(HX + d * 40, GY - 120, 13, 16, 12),
          smooth: true,
          fill: INK,
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => t < tGrignoter,
        });
        P({
          pts: oval(HX + d * 40, GY - 122, 22, 25, 14),
          smooth: true,
          fill: "#fff",
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => t >= tGrignoter,
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="22" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${w / 2}" cy="${h / 2 + 5}" r="9" fill="${INK}"/>`,
        });
      }
      P({
        pts: oval(HX, GY - 62, 16, 12, 12),
        smooth: true,
        fill: "#7a1f2a",
        lift: 0,
        rim: false,
        jmp: 0,
      });
    },
  );
  // la carte de Zoé : sa dent tombée, sans racine
  {
    const g = {
      tin: D3 + 0.1,
      tout: D4 + 0.4,
      from: [160, -40, 12],
      to: [220, -60, 14],
      jmp: 0.3,
      snd: false,
    };
    P({
      ...g,
      pts: rect(1420, 150, 420, 500, 6, 5),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 14,
      rot: 3,
      extra: dots("p-grid", 0.4),
      over: (w, h) =>
        `<path d="M${w * 0.4} ${h * 0.58}v${h * 0.26}M${w * 0.6} ${h * 0.58}v${h * 0.26}" stroke="#d9342b" stroke-width="7" stroke-dasharray="14 12" stroke-linecap="round"/><text x="${w / 2}" y="${h * 0.95}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#d9342b">racine : mangée !</text>`,
    });
    tapeG(1565, 132, 4, g);
    dentLait(1630, 440, {
      s: 1.5,
      racine: false,
      tin: D3 + 0.2,
      snd: false,
      anim: (t) => ({ r: 5 * Math.sin(t * 4), o: t > D4 + 0.4 ? 0 : 1 }),
    });
  }
  // l'éclat sur la nouvelle dent qui pointe
  P({
    pts: starPts(HX + 110, GY - 40, 50, 14, 4, 0),
    fill: "#fff6b0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [HX + 110, GY - 40],
    tin: tPointe,
    snd: false,
    flow: true,
    anim: (t) => ({ s: 0.7 + 0.4 * Math.abs(Math.sin(t * 5)), r: t * 60 }),
  });
  label(110, 70, "la grande dent pousse", { tin: tPousse - 0.3, tout: tAlors - 0.05 });
  label(110, 70, "des cellules grignotent la racine", { tin: tCellules, tout: D2 - 0.15, fs: 52 });
  label(110, 70, "plus de racine : elle bouge…", { tin: tRien, tout: tChute - 0.1, fs: 52 });
  label(110, 70, "… et elle tombe !", { tin: tChute + 0.25, tout: D3 - 0.15 });
  label(110, 70, "la nouvelle dent pointe déjà", { tin: tTrou + 0.3, tout: T0 - 0.2 });
}

// Décor T : la frise de six à douze ans. Les vingt dents de lait tombent une par une, remplacées par de grandes dents.
{
  const S = set("T", [
    ["board", 0.93],
    ["world", 1],
  ]);
  const T0 = cue("d-4", "six") - 0.75,
    tSix = cue("d-4", "six"),
    tDouze = cue("d-4", "douze"),
    tVingt = cue("d-4", "vingt"),
    tUne = cue("d-4", "une", 1),
    T1 = cue("d-5") - 0.25;
  const chute = (i) => tSix + 0.3 + (i * (tUne + 0.5 - tSix - 0.3)) / 20;
  const ordre = [9, 10, 8, 11, 7, 12, 6, 13, 5, 14, 4, 15, 3, 16, 2, 17, 1, 18, 0, 19]; // d'abord celles de devant
  S.ones = () => true;
  S.cam = camKeys([
    [T0, { x: 960, y: 540, z: 1.14 }],
    [T1, { x: 960, y: 546, z: 1.0 }, "lin"],
  ]);
  sfx(T0 + 0.1, "pop", 0.4);
  for (let i = 0; i < 20; i += 2) sfx(chute(i), "tic", 0.35);
  sfx(tUne + 0.6, "chime", 0.35);
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f4c95d",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.8),
  });
  lueur(960, 400, 1200, 700, "#ffffff", { layer: "board", a: 0.45 });
  // les fanions
  for (let i = 0; i < 13; i++)
    P({
      pts: [
        [60 + i * 150, 40 + 30 * Math.sin(i * 0.9)],
        [180 + i * 150, 40 + 30 * Math.sin((i + 0.8) * 0.9)],
        [120 + i * 150, 150 + 30 * Math.sin(i * 0.9)],
      ],
      fill: ["#e4572e", "#2f6f8f", "#3a9d6e", "#d9486e"][i % 4],
      stock: "sugar",
      lift: 5,
      jmp: 0.4,
      pivot: [120 + i * 150, 40],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 2 + i) }),
    });
  // deux rangées de dix dents, chacune sur sa gencive
  for (let r = 0; r < 2; r++)
    P({
      pts: rrect(170, 440 + r * 250, 1580, 90, 44),
      fill: "#f08a9a",
      stock: "sugar",
      lift: 6,
      jmp: 0.2,
    });
  ordre.forEach((i, n) => {
    const x = 250 + (i % 10) * 158,
      y = 450 + Math.floor(i / 10) * 250,
      t0 = chute(n);
    P({
      pts: rrect(x - 44, y - 104, 88, 116, 28),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 7,
      jmp: 0.3,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 + 0.12,
      anim: (t) => ({
        sy: EASES.back(lin(t, t0 + 0.12, t0 + 0.4)),
        s: 1 + 0.06 * wob(t, t0 + 0.4, 4, 7),
      }),
    });
    P({
      pts: rrect(x - 34, y - 78, 68, 88, 22),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 8,
      jmp: 0.3,
      pivot: [x, y - 70],
      flow: true,
      show: (t) => t < t0 + 0.5,
      anim: (t) =>
        t < t0
          ? { r: 5 * Math.sin(t * 9 + i) * E(t, t0 - 0.6, t0) }
          : {
              y: 1500 * (t - t0) ** 2 - 120 * (t - t0),
              x: (i % 2 ? 90 : -90) * (t - t0),
              r: (i % 2 ? 500 : -500) * (t - t0),
            },
    });
  });
  // la réglette des âges et son curseur
  P({
    pts: rect(260, 880, 1400, 70, 3, 3),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 7,
    jmp: 0.2,
    over: (w, h) =>
      Array.from(
        { length: 7 },
        (_, i) =>
          `<path d="M${40 + (i * (w - 80)) / 6} 0v24" stroke="${INK}" stroke-width="5"/><text x="${40 + (i * (w - 80)) / 6}" y="${h - 10}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">${6 + i} ans</text>`,
      ).join(""),
  });
  P({
    pts: arrowPts(300, 800, 76, 90, 40),
    fill: "#e4572e",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: 1320 * lin(t, chute(0), chute(19) + 0.3), y: 6 * Math.sin(t * 6) }),
  });
  compteur(1560, 190, 2, (t) => ordre.filter((_, n) => t > chute(n)).length, {
    w: 92,
    h: 132,
    pad: false,
    g: { tin: T0 + 0.1, from: [0, -120, 0] },
  });
  label(110, 70, "de 6 à 12 ans : une par une", { tin: tSix - 0.2, tout: T1 - 0.2 });
}
