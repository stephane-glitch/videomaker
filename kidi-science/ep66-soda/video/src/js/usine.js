/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// un cadran de pression : (x, y) = le centre ; niveau(t) → 0 (bas) .. 1 (très fort)
function cadran(x, y, r, niveau, o = {}) {
  const b = { layer: o.layer, jmp: 0, show: o.show };
  P({
    ...b,
    pts: oval(x, y, r, r, 26),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${r - 6}" fill="none" stroke="#3a3a44" stroke-width="10"/><path d="M${w / 2 - r * 0.62} ${h / 2 + r * 0.36}A${r * 0.72} ${r * 0.72} 0 0 1 ${w / 2} ${h / 2 - r * 0.72}" stroke="#3a9d6e" stroke-width="${r * 0.14}" fill="none"/><path d="M${w / 2} ${h / 2 - r * 0.72}A${r * 0.72} ${r * 0.72} 0 0 1 ${w / 2 + r * 0.62} ${h / 2 + r * 0.36}" stroke="#e4572e" stroke-width="${r * 0.14}" fill="none"/>`,
  });
  P({
    ...b,
    pts: [
      [x - 7, y + 10],
      [x, y - r * 0.66],
      [x + 7, y + 10],
    ],
    fill: INK,
    lift: 2,
    pivot: [x, y],
    flow: true,
    anim: (t) => ({ r: -110 + 220 * niveau(t) + 4 * Math.sin(t * 30) * niveau(t) }),
  });
  P({ ...b, pts: oval(x, y, r * 0.1, r * 0.1, 10), smooth: true, fill: "#d4a640", lift: 3 });
}
// ===== Décor U : l'usine =====
{
  const S = set(
    "U",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    U0 = C.USINE1,
    tMachine = cue("b-1", "machine"),
    tPousse = cue("b-1", "pousse"),
    tTres = cue("b-1", "très"),
    GY = 820,
    MX = 960; // la tête de la machine
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#c9d6dc",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".1"/>` +
      Array.from(
        { length: 5 },
        (_, i) =>
          `<rect x="${330 + i * 520}" y="560" width="260" height="200" rx="14" fill="#a9dcf5"/><path d="M${330 + i * 520} 660h260M${460 + i * 520} 560v200" stroke="#fbf8f0" stroke-width="12"/>`,
      ).join(""),
  });
  lueur(960, 300, 1300, 700, "#ffffff", { a: 0.35 });
  // la grande cuve de gaz, à gauche, et son tuyau
  P({
    pts: rrect(170, 230, 330, 600, 150, 6),
    smooth: true,
    fill: "#3f7fb0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect x="0" y="${h * 0.16}" width="${w}" height="150" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.16 + 70}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="#3f7fb0">GAZ</text><text x="${w / 2}" y="${h * 0.16 + 124}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#3f7fb0">carbonique</text>`,
  });
  const tuyau = [
    [335, 240],
    [335, 150],
    [MX, 150],
    [MX, 330],
  ];
  P({ pts: strip(tuyau, 44), fill: "#8a939c", stock: "sugar", lift: 4, jmp: 0 });
  // le gaz qui file dans le tuyau
  for (let i = 0; i < 7; i++)
    bulleGaz(0, 0, 15, {
      flow: true,
      lift: 1,
      anim: (t) => {
        const u = modulo((t - U0) * 0.9 + i / 7, 1),
          [x, y] = along(tuyau, u);
        return { x, y };
      },
    });
  // la tête qui descend et pousse le gaz dans la canette
  const coup = (t) => {
    let v = 0;
    for (const t0 of [tPousse, tPousse + 0.9, tTres + 0.1, tTres + 0.9])
      v = Math.max(v, 1 - Math.abs(t - t0) / 0.28);
    return Math.max(0, v);
  };
  group({ pivot: [MX, 330], anim: (t) => ({ y: 110 * coup(t) }) }, () => {
    P({ pts: rect(MX - 30, 300, 60, 180), fill: "#9aa0aa", stock: "sugar", lift: 3, jmp: 0 });
    P({
      pts: [
        [MX - 120, 440],
        [MX + 120, 440],
        [MX + 70, 540],
        [MX - 70, 540],
      ],
      fill: "#e4572e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  });
  P({
    pts: rrect(MX - 170, 240, 340, 110, 20, 4),
    fill: "#56616e",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  cadran(
    MX + 330,
    330,
    110,
    (t) => 0.2 + 0.5 * E(t, tPousse - 0.2, tPousse + 0.3) + 0.3 * E(t, tTres, tTres + 0.3),
  );
  // le tapis roulant : il avance d'une canette à chaque coup
  const pas = (t) => {
    const u = (t - U0 + 0.4) / 0.9;
    return Math.floor(u) + E(u - Math.floor(u), 0.62, 1);
  };
  for (let i = 0; i < 9; i++)
    canette(MX - 330 * 6 + i * 330, GY, {
      vide: false,
      anim: (t) => ({
        x: 330 * pas(t),
        y: -5 * coup(t) * (Math.abs(MX - 330 * 6 + i * 330 + 330 * pas(t) - MX) < 40 ? -2 : 0),
      }),
    });
  P({
    pts: rrect(-500, GY, 2920, 70, 30, 4),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 6,
    pad: 0,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 50 },
        (_, i) => `<rect x="${i * 60}" y="0" width="8" height="${h}" fill="#56616e"/>`,
      ).join(""),
  });
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(-200 + i * 330, GY + 36, 30, 30, 14),
      smooth: true,
      fill: "#8a939c",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: pas(t) * 200 }),
      over: (w, h) => `<rect x="${w / 2 - 3}" y="6" width="6" height="${h - 12}" fill="#3a3a44"/>`,
    });
  P({
    pts: rect(-500, GY + 66, 2920, 500),
    fill: "#7c8794",
    stock: "sugar",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  for (const t0 of [tPousse, tPousse + 0.9, tTres + 0.1, tTres + 0.9]) sfx(t0, "pop-gros", 0.3);
  sfx(U0 + 0.2, "vibreur", 0.16);
  S.cam = camKeys([
    [U0 - 0.2, { x: 800, y: 500, z: 1.06 }],
    [tMachine, { x: 860, y: 500, z: 1.12 }, "lin"],
    [tPousse + 0.2, { x: 1150, y: 520, z: 1.5 }, "io"],
    [tTres, { x: 1160, y: 520, z: 1.56 }, "lin"],
    [tTres + 0.3, { x: 1130, y: 460, z: 1.9 }, "io"],
    [C.PRESS1 + 0.3, { x: 1130, y: 470, z: 2.0 }, "lin"],
  ]);
  S.ones = (t) => t > tPousse - 0.3;
}
// ===== Décor I : dans le liquide (la pression mélange le gaz à l'eau), puis dans la canette pleine =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    I0 = C.PRESS1,
    tPress = cue("b-1", "pression"),
    tMel = cue("b-1", "mélange"),
    tVoit = cue("b-1", "voit"),
    S0 = C.SERRE1,
    tSerre = cue("b-4", "serré"),
    tFermee = cue("c-1", "fermée"),
    tSage = cue("c-1", "sage"),
    tOuvres = cue("c-1", "l'ouvres"),
    tTombe = cue("c-1", "tombe"),
    tSortir = cue("c-1", "sortir"),
    EAU = 520; // la surface de l'eau
  // --- zone 1 : l'eau en bas, le gaz en haut, le piston qui appuie ---
  P({
    pts: rect(-500, -500, 2920, 1020),
    fill: "#eef2f4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-500, EAU, 2920, 1100),
    fill: SODA,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  const appui = (t) => E(t, tPress - 0.4, tPress + 0.5);
  // le piston
  group(
    { pivot: [960, 0], anim: (t) => ({ y: 330 * appui(t) + 8 * Math.sin(t * 24) * appui(t) }) },
    () => {
      P({ pts: rect(900, -900, 120, 1000), fill: "#9aa0aa", stock: "sugar", lift: 3, jmp: 0 });
      P({
        pts: rect(-300, 60, 2520, 110, 3, 2),
        fill: "#56616e",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        extra: (w, h) => `<rect x="0" y="${h - 22}" width="${w}" height="22" fill="#e4572e"/>`,
      });
      for (const dx of [-520, 0, 520])
        P({
          pts: arrowPts(960 + dx, 180, 110, 90, 40),
          fill: "#e4572e",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          anim: (t) => ({ y: 16 * Math.abs(Math.sin(t * 8)) }),
        });
    },
  );
  // le gaz : il est poussé dans l'eau, il rapetisse, puis il ne reste que ses yeux
  for (let i = 0; i < 12; i++) {
    const x = 230 + i * 130 + (i % 2) * 30,
      y0 = 330 + (i % 3) * 50,
      y1 = EAU + 150 + ((i * 97) % 300),
      t0 = tPress - 0.3 + (i % 4) * 0.12,
      tf = tMel + 0.2 + (i % 5) * 0.14; // elle fond dans l'eau
    bulleGaz(x, y0, 54, {
      yeux: true,
      flow: true,
      show: (t) => t < tf + 0.5,
      anim: (t) => {
        const u = E(t, t0, t0 + 0.7);
        return {
          y: (y1 - y0) * u + 6 * Math.sin(t * 5 + i),
          x: 10 * Math.sin(t * 3 + i),
          s: 1 - 0.3 * u - 0.5 * E(t, tf, tf + 0.5),
          a: 1 - E(t, tf + 0.15, tf + 0.5),
        };
      },
    });
    // les yeux tout seuls : le gaz est là, mais on ne le voit plus
    P({
      pts: rect(x - 26, y1 - 10, 52, 22),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) =>
        t > tf + 0.3 &&
        !(Math.floor(t * 1.4 + i * 0.4) % 5 === 4 && modulo(t * 1.4 + i * 0.4, 1) < 0.2),
      anim: (t) => ({ x: 14 * Math.sin(t * 1.6 + i), y: 8 * Math.sin(t * 2.1 + i * 2) }),
      free: `<circle cx="${x - 13}" cy="${y1}" r="7" fill="${INK}"/><circle cx="${x + 13}" cy="${y1}" r="7" fill="${INK}"/>`,
    });
  }
  sfx(tPress - 0.2, "gonfle", 0.3);
  sfx(tMel + 0.2, "bulles", 0.3);
  label(680, 930, "LA PRESSION", { tin: tPress - 0.1, tout: C.PNEU1 - 0.15 });
  // --- zone 2 : la canette pleine, vue en coupe ; le gaz y est serré ---
  const ZX = 6000,
    CX = ZX + 900,
    HAUT = 150,
    BAS = 960,
    DW = 330; // demi-largeur
  P({
    pts: rect(ZX - 500, -500, 2920, 2100),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(ZX + 400, 300, 900, 700, "#fff3c4", { a: 0.4 });
  P({ pts: rect(CX - DW, HAUT, 2 * DW, BAS - HAUT), fill: SODA, stock: "coton", lift: 0, jmp: 0 });
  const ouvert = (t) => t > tOuvres,
    libre = (t) => E(t, tOuvres, tOuvres + 0.25);
  // la foule du gaz
  let n = 0;
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 5; c++) {
      const i = n++,
        x = CX - 250 + c * 125 + (r % 2) * 30 - 15,
        y = HAUT + 110 + r * 112,
        ts = tOuvres + 0.25 + r * 0.22 + c * 0.05; // son tour de sortir
      bulleGaz(x, y, 50, {
        yeux: true,
        flow: true,
        show: (t) => t > S0 - 0.5 && t < ts + 0.9,
        anim: (t) => {
          const calme = E(t, tFermee, tSage) * (1 - libre(t)),
            v = E(t, ts, ts + 0.8);
          return {
            sx: 1.22 - 0.22 * libre(t),
            sy: 0.78 + 0.22 * libre(t),
            s: 1 + 0.25 * libre(t),
            x:
              (1 - calme) * 5 * Math.sin(t * 13 + i * 2) +
              (CX - x) * v * 0.8 +
              30 * Math.sin(v * 9 + i),
            y: (1 - calme) * 4 * Math.cos(t * 11 + i) - (y - HAUT + 400) * v * v,
          };
        },
      });
    }
  // les parois, le couvercle, la languette
  for (const d of [-1, 1])
    P({
      pts: rect(CX + d * DW - 22, HAUT - 40, 44, BAS - HAUT + 80),
      fill: "#aab3bc",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  P({
    pts: rect(CX - DW - 22, BAS, 2 * DW + 44, 44),
    fill: "#aab3bc",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(CX + (d < 0 ? -DW - 22 : 80), HAUT - 44, DW - 58, 44),
      fill: "#aab3bc",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  // l'opercule : il ferme le trou, puis il s'enfonce
  P({
    pts: rect(CX - 80, HAUT - 44, 160, 44),
    fill: "#8a939c",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [CX - 80, HAUT - 22],
    flow: true,
    anim: (t) => ({ r: 80 * libre(t) }),
  });
  P({
    pts: rrect(CX - 30, HAUT - 78, 240, 30, 14, 3),
    fill: "#56616e",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    pivot: [CX + 60, HAUT - 60],
    flow: true,
    anim: (t) => ({
      r: -34 * E(t, tOuvres - 0.25, tOuvres) * (1 - E(t, tOuvres + 0.4, tOuvres + 0.8)),
    }),
  });
  // le cadenas tant que c'est fermé
  P({
    pts: rrect(CX - 280, HAUT - 150, 100, 84, 14, 3),
    fill: "#f2b134",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tFermee - 0.1,
    tout: tOuvres - 0.2,
    from: [0, -80, 0],
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.44}" r="11" fill="${INK}"/><rect x="${w / 2 - 5}" y="${h * 0.44}" width="10" height="24" fill="${INK}"/>`,
  });
  cadran(CX + 510, 505, 130, (t) => 0.92 - 0.8 * E(t, tOuvres + 0.1, tTombe + 0.4));
  P({
    pts: rect(CX + 390, 655, 240, 70, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">PRESSION</text>`,
  });
  sfx(tOuvres, "pschitt", 0.5);
  sfx(tSerre, "boing", 0.24);
  S.cam = (t) =>
    t < S0 - 0.5
      ? camKeys([
          [I0 - 0.1, { x: 1060, y: 400, z: 1.6 }],
          [I0 + 0.5, { x: 960, y: 520, z: 1.0 }, "out"],
          [tMel, { x: 960, y: 540, z: 1.06 }, "lin"],
          [tVoit, { x: 960, y: 700, z: 1.4 }, "io"],
          [C.PNEU1 + 0.3, { x: 960, y: 720, z: 1.5 }, "lin"],
        ])(t)
      : camKeys([
          [S0 - 0.2, { x: CX + 60, y: 380, z: 1.5 }],
          [tSerre + 0.6, { x: CX + 60, y: 720, z: 1.5 }, "io"],
          [tFermee - 0.3, { x: CX + 60, y: 740, z: 1.56 }, "lin"],
          [tFermee + 0.3, { x: CX + 100, y: 520, z: 1.0 }, "io"],
          [tOuvres - 0.3, { x: CX + 100, y: 516, z: 1.04 }, "lin"],
          [tOuvres, { x: CX + 40, y: 280, z: 1.5 }, "io"],
          [tTombe, { x: CX + 240, y: 500, z: 1.5 }, "io"],
          [tSortir - 0.2, { x: CX + 240, y: 500, z: 1.54 }, "lin"],
          [tSortir + 0.3, { x: CX + 60, y: 420, z: 1.1 }, "io"],
          [C.VERRE1 + 0.3, { x: CX + 60, y: 400, z: 1.14 }, "lin"],
        ])(t);
  S.ones = (t) => t > tOuvres - 0.3 && t < tOuvres + 1.2;
}
// ===== Décor T : la levure, la bactérie… et la machine ; puis les canettes de gaz =====
{
  const S = set(
    "T",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    T0 = C.TRIO1,
    tCarb = cue("b-2", "carbonique"),
    tPain = cue("b-2", "pain"),
    tFrom = cue("b-2", "fromage"),
    tMeme = cue("b-3", "même"),
    tMais = cue("b-3", "Mais"),
    tAucun = cue("b-3", "aucun"),
    tJuste = cue("b-3", "juste"),
    tMachine = cue("b-3", "machine"),
    N0 = C.CANS1,
    tAssez = cue("b-3", "assez"),
    tRemplir = cue("b-3", "remplir"),
    tTrois = cue("b-3", "trois"),
    GY = 800;
  // la scène : un rideau, trois socles
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#2f6f8f",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, i) =>
          `<rect x="${i * 134}" y="0" width="60" height="${h}" fill="#285f7c" opacity=".7"/>`,
      ).join(""),
  });
  P({
    pts: rect(-500, GY, 2920, 600),
    fill: "#b0763a",
    stock: "board",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  const SOCLES = [380, 960, 1540];
  SOCLES.forEach((x, i) => {
    lueur(x, 430, 330, 520, "#fff6c8", { a: 0.5 });
    P({
      pts: rrect(x - 190, GY - 90, 380, 90, 16, 3),
      fill: ["#e4572e", "#f2b134", "#3a9d6e"][i],
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  });
  // le pain et sa levure
  P({
    pts: oval(SOCLES[0] - 70, GY - 150, 110, 64, 16),
    smooth: true,
    fill: "#c98a3c",
    stock: "roche",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.3} ${h * 0.6}l${w * 0.1} ${-h * 0.4}M${w * 0.5} ${h * 0.64}l${w * 0.1} ${-h * 0.4}M${w * 0.7} ${h * 0.6}l${w * 0.1} ${-h * 0.36}" stroke="#f3dca6" stroke-width="11" stroke-linecap="round"/>`,
  });
  const rotL = (t) => (t > tPain - 0.05 && t < tPain + 0.4) || (t > tMeme && t < tMeme + 0.4);
  levure(SOCLES[0] + 70, GY - 330, {
    s: 1.25,
    etats: ["plein", "rot"],
    etat: (t) => (rotL(t) ? "rot" : "plein"),
    toque: true,
    anim: (t) => ({
      y: -30 * wob(t, T0 + 0.2, 4, 6) + 6 * Math.sin(t * 3),
      r:
        6 * Math.sin(t * 2.6) + 14 * E(t, tAucun, tAucun + 0.25) * (1 - E(t, tJuste, tJuste + 0.3)),
    }),
  });
  // le fromage et sa bactérie
  P({
    pts: [
      [SOCLES[1] - 170, GY - 96],
      [SOCLES[1] - 150, GY - 210],
      [SOCLES[1] + 40, GY - 170],
      [SOCLES[1] + 50, GY - 96],
    ],
    fill: "#f4d35a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      [
        [0.24, 0.5, 20],
        [0.52, 0.66, 16],
        [0.74, 0.5, 12],
      ]
        .map(
          ([u, v, r]) =>
            `<ellipse cx="${w * u}" cy="${h * v}" rx="${r}" ry="${r * 0.85}" fill="#c99a1c"/>`,
        )
        .join(""),
  });
  const rotB = (t) => (t > tFrom - 0.05 && t < tFrom + 0.4) || (t > tMeme + 0.2 && t < tMeme + 0.6);
  bacterie(SOCLES[1] + 60, GY - 330, {
    s: 1.2,
    etats: ["plein", "rot"],
    etat: (t) => (rotB(t) ? "rot" : "plein"),
    anim: (t) => ({
      y: -30 * wob(t, T0 + 0.35, 4, 6) + 6 * Math.sin(t * 3.2 + 1),
      r:
        -8 +
        5 * Math.sin(t * 2.4) -
        12 * E(t, tAucun, tAucun + 0.25) * (1 - E(t, tJuste, tJuste + 0.3)),
    }),
  });
  for (const [x, y, t0] of [
    [SOCLES[0] + 70, GY - 500, tPain],
    [SOCLES[1] + 60, GY - 430, tFrom],
    [SOCLES[0] + 70, GY - 500, tMeme + 0.05],
    [SOCLES[1] + 60, GY - 430, tMeme + 0.25],
    [SOCLES[2] + 40, GY - 560, tMeme + 0.45],
  ]) {
    for (let k = 0; k < 3; k++) {
      const ti = t0 + k * 0.14;
      bulleGaz(x, y, 30 + k * 4, {
        flow: true,
        show: (t) => t > ti && t < ti + 1.6,
        anim: (t) => {
          const u = lin(t, ti, ti + 1.6);
          return {
            y: -330 * (1 - (1 - u) ** 1.6),
            x: (k - 1) * 50 * u,
            s: 0.3 + 0.9 * E(u, 0, 0.3),
            a: 1 - E(u, 0.75, 1),
          };
        },
      });
    }
    sfx(t0, "rot", 0.28);
  }
  // le soda : d'abord un « ? », puis la machine
  canette(SOCLES[2] - 90, GY - 90, { s: 0.8 });
  P({
    pts: oval(SOCLES[2] + 60, GY - 330, 90, 90, 20),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: T0 + 0.5,
    tout: tJuste,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 46}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="130" fill="${INK}">?</text>`,
  });
  // la machine : une tête à cadran, avec des yeux
  group(
    {
      pivot: [SOCLES[2] + 60, GY - 330],
      show: (t) => t > tJuste,
      anim: (t) => ({
        s: E(t, tJuste, tJuste + 0.16) + 0.25 * wob(t, tJuste + 0.16, 4.5, 7),
        y: -24 * wob(t, tMachine, 4, 6),
        r: 5 * Math.sin(t * 3),
      }),
    },
    () => {
      P({
        pts: rect(SOCLES[2] + 40, GY - 520, 40, 110),
        fill: "#9aa0aa",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(SOCLES[2] - 60, GY - 430, 240, 200, 36, 5),
        fill: "#56616e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.4}" r="26" fill="#fff"/><circle cx="${w * 0.7}" cy="${h * 0.4}" r="26" fill="#fff"/><circle cx="${w * 0.3}" cy="${h * 0.42}" r="11" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.42}" r="11" fill="${INK}"/><path d="M${w * 0.34} ${h * 0.72}q${w * 0.16} ${h * 0.14} ${w * 0.32} 0" stroke="#fbf8f0" stroke-width="9" fill="none" stroke-linecap="round"/>`,
      });
      P({
        pts: [
          [SOCLES[2] - 10, GY - 230],
          [SOCLES[2] + 130, GY - 230],
          [SOCLES[2] + 100, GY - 170],
          [SOCLES[2] + 20, GY - 170],
        ],
        fill: "#e4572e",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
    },
  );
  sfx(tJuste, "chime", 0.34);
  interdit(SOCLES[2] + 60, GY - 560, 70, { tin: tAucun, tout: N0 + 0.4 });
  // un petit microbe sous le panneau « interdit »
  bacterie(SOCLES[2] + 60, GY - 560, { s: 0.42, show: (t) => t > tAucun - 0.05 && t < N0 + 0.4 });
  label(520, 100, "LE GAZ CARBONIQUE", { tin: tCarb - 0.3, tout: tMais - 0.2 });
  // ===== plus loin : plus de trois canettes de gaz =====
  const ZX = 6000,
    X0 = ZX + 330;
  P({
    pts: rect(ZX - 500, -500, 2920, 1500),
    fill: "#f6e9c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".1"/>`,
  });
  P({
    pts: rect(ZX - 500, GY, 2920, 600),
    fill: "#c98f52",
    stock: "board",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  canette(X0, GY, {
    s: 1.5,
    anim: (t) => ({
      sy:
        1 -
        0.05 * Math.abs(Math.sin((t - tRemplir) * 10)) * (t > tRemplir && t < tTrois + 1 ? 1 : 0),
    }),
  });
  const VIDES = [0, 1, 2, 3].map((k) => X0 + 420 + k * 300),
    tRemp = (k) => tRemplir - 0.1 + k * 0.42;
  VIDES.forEach((x, k) => {
    canette(x, GY, {
      s: 1.2,
      vide: true,
      anim: (t) => ({ y: -20 * wob(t, tRemp(k) + 0.4, 4, 6) }),
    });
    // le gaz qui la remplit (la quatrième ne l'est qu'à moitié)
    P({
      pts: rrect(x - 78, GY - 300, 156, 286, 18, 4),
      fill: "#8fd0f0",
      alpha: 0.75,
      stock: "none",
      lift: 0,
      jmp: 0,
      pivot: [x, GY - 14],
      flow: true,
      show: (t) => t > tRemp(k),
      anim: (t) => ({ sy: (k === 3 ? 0.5 : 1) * E(t, tRemp(k), tRemp(k) + 0.4) }),
    });
    // les bouffées qui voyagent de la canette pleine à la vide
    for (let j = 0; j < 3; j++) {
      const ti = tRemp(k) - 0.3 + j * 0.1;
      bulleGaz(X0, GY - 440, 34, {
        flow: true,
        show: (t) => t > ti && t < ti + 0.45,
        anim: (t) => {
          const u = lin(t, ti, ti + 0.45);
          return {
            x: (x - X0) * u,
            y: -160 * Math.sin(Math.PI * u) + 110 * u,
            s: 0.6 + 0.5 * Math.sin(Math.PI * u),
          };
        },
      });
    }
    {
      P({
        pts: oval(x, GY - 440, 64, 64, 18),
        smooth: true,
        fill: k === 3 ? "#f2b134" : "#3f7fb0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        tin: tRemp(k) + 0.35,
        from: [0, -60, 14],
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="#fff">${k === 3 ? "+" : k + 1}</text>`,
      });
    }
  });
  sfx(tRemplir - 0.3, "gonfle", 0.3);
  S.cam = (t) =>
    t < N0
      ? camKeys([
          [T0 - 0.2, { x: 700, y: 480, z: 1.3 }],
          [tPain, { x: 660, y: 470, z: 1.36 }, "lin"],
          [tMeme, { x: 960, y: 470, z: 1.0 }, "io"],
          [tAucun, { x: 960, y: 466, z: 1.04 }, "lin"],
          [tJuste + 0.2, { x: 1500, y: 430, z: 1.6 }, "io"],
          [N0, { x: 1510, y: 426, z: 1.7 }, "lin"],
        ])(t)
      : camKeys([
          [N0, { x: X0 + 60, y: 500, z: 1.7 }],
          [tAssez, { x: X0 + 80, y: 500, z: 1.6 }, "lin"],
          [tRemplir + 0.2, { x: ZX + 1080, y: 480, z: 1.0 }, "io"],
          [C.SERRE1 + 0.3, { x: ZX + 1100, y: 470, z: 1.06 }, "lin"],
        ])(t);
}
