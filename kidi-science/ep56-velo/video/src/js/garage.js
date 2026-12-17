/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le garage. Le crayon posé sur sa pointe (sur l'établi), le balai tenu debout sur la main,
//           et le vélo qu'on penche à la main : sa roue avant tourne toute seule.
{
  const S = set(
    "C",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.16, 2.6],
    ],
    { res: 2 },
  );
  const tCrayon = cue("b-1", "crayon"),
    tPointe = cue("b-1", "pointe"),
    tPenchant = cue("b-1", "penchant"),
    tTombe = cue("b-1", "tombe"),
    tBalai = cue("c-1", "balai"),
    tPenche = cue("c-1", "penche"),
    tDep = cue("c-1", "déplaces"),
    tDessous = cue("c-1", "dessous"),
    tAide = cue("c-4", "aide"),
    tFab = cue("c-4", "fabriquée"),
    tToute = cue("c-4", "toute"),
    tCote = cue("c-4", "côté");
  const FY = 860,
    CX = 430, // la pointe du crayon
    CY = 600,
    MX = 1000, // la main qui tient le balai
    MY = 792,
    VX = 1800, // le vélo
    VY = FY + 44,
    LC = 440, // hauteur du « poids » du balai au-dessus de la main
    rad = Math.PI / 180,
    tVelo = tTombe + 1.15; // le vélo du garage tombe à son tour
  // le crayon : il tremble sur sa pointe, puis tombe
  const crayon = (t) =>
    t > COUPE.C2 - 1
      ? 88
      : kf(t, [
          [tPenchant, 0],
          [tTombe - 0.05, 5, "in"],
          [tTombe + 0.42, 88, "in"],
        ]) +
        (t < tTombe ? 1.6 * Math.sin(t * 5.2) * (1 + E(t, tPointe, tTombe)) : 0) -
        9 * wob(t, tTombe + 0.42, 4, 6);
  // le balai : son angle, et la place de la main
  const balai = (t) =>
    kf(t, [
      [tPenche, 0],
      [tPenche + 0.85, -15, "in"],
      [tDep + 0.2, -17],
      [tDep + 0.78, 2.5],
      [tDep + 1.25, 0],
    ]) +
    (2 * Math.sin(t * 2.3) + 1.1 * Math.sin(t * 3.7 + 1)) *
      (1 - E(t, tPenche - 0.4, tPenche) + E(t, tDep + 1.2, tDep + 1.8));
  const calme = (t) =>
    (2 * Math.sin(t * 2.3) + 1.1 * Math.sin(t * 3.7 + 1)) *
    (1 - E(t, tPenche - 0.4, tPenche) + E(t, tDep + 1.2, tDep + 1.8));
  const main = (t) =>
    kf(t, [
      [tDep + 0.12, 0],
      [tDep + 0.7, -172, "out"],
      [tDep + 1.25, -146],
    ]) -
    LC * Math.sin(calme(t) * rad) +
    16 * Math.sin(t * 0.9);
  const poidsBalai = (t) => main(t) + LC * Math.sin(balai(t) * rad);
  // le vélo du garage : il tombe (scène du crayon), puis une main le penche à gauche et à droite
  const veloPenche = (t) =>
    t < COUPE.C2 - 1
      ? kf(t, [
          [tVelo - 0.5, 0],
          [tVelo, 6, "in"],
          [tVelo + 0.45, 80, "in"],
        ]) +
        (t < tVelo ? 1.2 * Math.sin(t * 4.1) : 0) -
        6 * wob(t, tVelo + 0.45, 4, 6)
      : t < COUPE.C3 - 1
        ? 0
        : kf(t, [
            [tFab - 0.55, 0],
            [tFab + 0.15, -15],
            [tToute - 0.3, -15],
            [tToute + 0.4, 15],
            [tCote + 0.75, 15],
            [COUPE.A3 - 0.2, 4],
          ]);
  const veloGuidon = (t) => (t < COUPE.C3 - 1 ? 0 : 1.9 * veloPenche(t - 0.24));
  S.ones = (t) =>
    (t > tTombe - 0.1 && t < tVelo + 1) ||
    (t > tDep && t < tDep + 1.3) ||
    (t > tFab - 0.6 && t < COUPE.A3);
  S.jump = jumpAt([
    [tTombe + 0.42, 0.5],
    [tVelo + 0.45, 0.8],
  ]);
  sfx(tPointe, "pop", 0.4);
  sfx(tTombe + 0.4, "tic", 0.6);
  sfx(tVelo - 0.75, "whoosh", 0.35);
  sfx(tVelo + 0.4, "chute", 0.5);
  sfx(tBalai, "pop", 0.35);
  sfx(tPenche + 0.2, "whoosh", 0.22);
  sfx(tDep + 0.1, "whoosh", 0.35);
  sfx(tDessous, "chime", 0.35);
  sfx(tFab + 0.2, "tic", 0.45);
  sfx(tToute + 0.5, "tic", 0.45);
  S.cam = camKeys([
    [COUPE.C1, { x: CX + 30, y: 470, z: 1.62 }],
    [tPointe - 0.25, { x: CX + 26, y: 474, z: 1.72 }, "lin"],
    [tPointe + 0.35, { x: CX + 10, y: 566, z: 2.5 }],
    [tPenchant, { x: CX + 10, y: 562, z: 2.62 }, "lin"],
    [tPenchant + 0.6, { x: CX + 90, y: 490, z: 1.6 }],
    [tVelo - 0.8, { x: CX + 110, y: 494, z: 1.66 }, "lin"],
    [tVelo - 0.25, { x: VX + 150, y: 620, z: 1.06 }],
    [COUPE.B1, { x: VX + 190, y: 640, z: 1.14 }, "lin"],
    [COUPE.C2, { x: MX + 40, y: 560, z: 1.0 }, "hold"],
    [tPenche - 0.2, { x: MX + 30, y: 552, z: 1.1 }, "lin"],
    [tPenche + 0.8, { x: MX - 50, y: 540, z: 1.16 }],
    [tDep, { x: MX - 56, y: 540, z: 1.18 }, "lin"],
    [tDep + 0.8, { x: MX - 130, y: 560, z: 1.24 }],
    [COUPE.B2, { x: MX - 134, y: 564, z: 1.32 }, "lin"],
    [COUPE.C3, { x: VX + 30, y: 590, z: 1.12 }, "hold"],
    [tFab - 0.5, { x: VX + 26, y: 596, z: 1.18 }, "lin"],
    [tFab + 0.3, { x: VX - 30, y: 650, z: 1.42 }],
    [tToute - 0.2, { x: VX - 34, y: 652, z: 1.46 }, "lin"],
    [tToute + 0.6, { x: VX + 40, y: 650, z: 1.44 }],
    [COUPE.A3, { x: VX + 44, y: 646, z: 1.5 }, "lin"],
  ]);
  // --- le mur, le sol ---
  P({
    layer: "board",
    pts: rect(-900, -500, 4000, 1380),
    fill: "#dfe8e3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-briques", 0.5),
  });
  lueur(760, 420, 900, 620, "#fff6cf", { layer: "board", a: 0.5 });
  lueur(1400, 300, 700, 500, "#ffffff", { layer: "board", a: 0.45 });
  P({
    pts: rect(-900, FY - 44, 4000, 50),
    fill: "#a9b8b2",
    stock: "fine",
    lift: 3,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-900, FY, 4000, 800),
    fill: "#bdb6a8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 0.45),
  });
  lueur(VX - 80, FY + 130, 420, 70, "#3a3530", { a: 0.4, blend: "multiply" });
  // --- l'armoire en métal, tout à gauche ---
  P({
    pts: rect(-470, 230, 330, 630, 4, 3),
    fill: "#7d95a0",
    stock: "fine",
    lift: 7,
    jmp: 0.2,
    over: (w, h) =>
      `<path d="M${w / 2} 14V${h - 14}" stroke="#5f7782" stroke-width="6"/><rect x="${w / 2 - 34}" y="${h * 0.46}" width="12" height="60" rx="6" fill="#dfe8e3"/><rect x="${w / 2 + 22}" y="${h * 0.46}" width="12" height="60" rx="6" fill="#dfe8e3"/>` +
      [0.12, 0.2, 0.28]
        .map(
          (k) =>
            `<path d="M34 ${h * k}h${w / 2 - 68}M${w / 2 + 34} ${h * k}h${w / 2 - 68}" stroke="#5f7782" stroke-width="5" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  // --- le panneau à outils ---
  P({
    pts: rect(30, 140, 620, 350, 5, 3),
    fill: "#d9a868",
    stock: "kraft",
    lift: 5,
    jmp: 0.2,
    extra: dots("p-mesh", 0.5),
  });
  P({ pts: cadre(30, 140, 620, 350, 6, 18), fill: "#a8743f", stock: "kraft", lift: 7, jmp: 0.2 });
  // le marteau
  P({ pts: rect(111, 216, 18, 200), fill: "#c98a4a", stock: "kraft", lift: 6, jmp: 0.5, rot: -4 });
  P({ pts: rrect(78, 190, 88, 42, 8), fill: "#6c7a80", stock: "fine", lift: 8, jmp: 0.5, rot: -4 });
  // la clé plate
  P({
    pts: strip(
      [
        [232, 232],
        [232, 400],
      ],
      18,
    ),
    fill: "#aebac0",
    stock: "fine",
    lift: 6,
    jmp: 0.5,
  });
  P({ pts: anneau(232, 212, 28, 11), fill: "#aebac0", stock: "fine", lift: 7, jmp: 0.5 });
  P({ pts: anneau(232, 420, 22, 10), fill: "#aebac0", stock: "fine", lift: 7, jmp: 0.5 });
  // la scie
  P({
    pts: [
      [318, 236],
      [500, 262],
      [500, 300],
      [318, 334],
    ],
    fill: "#c9d3d8",
    stock: "fine",
    lift: 6,
    jmp: 0.5,
    over: (w, h) =>
      `<path d="${Array.from({ length: 12 }, (_, i) => `M${10 + i * 14} ${h - 8 - i * 2.6}l7 9l7 -9`).join("")}" stroke="#8b979c" stroke-width="3" fill="none"/>`,
  });
  P({
    pts: rrect(270, 238, 66, 96, 18),
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0.5,
    over: (w, h) =>
      `<rect x="${w * 0.3}" y="${h * 0.25}" width="${w * 0.4}" height="${h * 0.5}" rx="10" fill="#d9a868"/>`,
  });
  // les tournevis
  for (const [x, c] of [
    [548, "#2f6f8f"],
    [600, "#f2b134"],
  ]) {
    P({ pts: rect(x - 4, 300, 8, 130), fill: "#aebac0", stock: "fine", lift: 5, jmp: 0.5 });
    P({ pts: rrect(x - 14, 204, 28, 100, 12), fill: c, stock: "sugar", lift: 7, jmp: 0.5 });
  }
  // un rouleau de ruban adhésif et une équerre
  P({ pts: anneau(400, 420, 34, 16), fill: "#f6e7c2", stock: "sugar", lift: 6, jmp: 0.5 });
  P({
    pts: [
      [470, 350],
      [470, 462],
      [582, 462],
      [582, 440],
      [492, 440],
      [492, 350],
    ],
    fill: "#f2b134",
    stock: "fine",
    lift: 6,
    jmp: 0.5,
  });
  // --- l'établi ---
  P({
    pts: rect(-30, 640, 720, 222, 3, 2),
    fill: "#a8743f",
    stock: "kraft",
    lift: 5,
    jmp: 0.2,
    over: (w, h) =>
      `<rect x="24" y="26" width="${w / 2 - 36}" height="74" rx="8" fill="#b9814a"/><rect x="${w / 2 + 12}" y="26" width="${w / 2 - 36}" height="74" rx="8" fill="#b9814a"/><circle cx="${w * 0.26}" cy="63" r="11" fill="#f6e7c2"/><circle cx="${w * 0.74}" cy="63" r="11" fill="#f6e7c2"/><rect x="24" y="122" width="${w - 48}" height="${h - 140}" rx="8" fill="#96673a"/>`,
  });
  P({
    pts: rrect(-70, 598, 800, 48, 8),
    fill: "#d9a05a",
    stock: "kraft",
    lift: 8,
    jmp: 0.2,
    extra: dots("p-planches", 0.6),
  });
  // l'étau
  P({ pts: rrect(-20, 530, 120, 70, 10), fill: "#3f6f8f", stock: "fine", lift: 6, jmp: 0.4 });
  P({ pts: rrect(10, 486, 34, 60, 6), fill: "#55504a", stock: "fine", lift: 7, jmp: 0.4 });
  P({ pts: rrect(58, 486, 34, 60, 6), fill: "#55504a", stock: "fine", lift: 7, jmp: 0.4 });
  // le carnet et le pot à crayons
  P({
    pts: rect(140, 574, 190, 26, 3, 2),
    fill: "#d9486e",
    stock: "fine",
    lift: 4,
    jmp: 0.6,
    over: (w, h) => `<rect y="${h - 9}" width="${w}" height="6" fill="#fbf6ea"/>`,
  });
  for (const [dx, c, r] of [
    [-16, "#3a9d6e", -8],
    [6, "#e4572e", 5],
    [24, "#2f6f8f", 12],
  ])
    P({
      pts: rect(604 + dx - 8, 440, 16, 120),
      fill: c,
      stock: "fine",
      lift: 3,
      jmp: 0.6,
      rot: r,
      pivot: [604 + dx, 560],
      over: (w, h) =>
        `<path d="M0 0h${w}l-${w / 2} -1z" fill="#e9c99a"/><rect width="${w}" height="16" fill="#e9c99a"/>`,
    });
  P({
    pts: rrect(560, 500, 90, 100, 12),
    fill: "#8fcfc4",
    stock: "sugar",
    lift: 6,
    jmp: 0.6,
    over: (w, h) => `<rect y="${h * 0.3}" width="${w}" height="16" fill="#fbf6ea"/>`,
  });
  // --- LE crayon, posé sur sa pointe ---
  group({ pivot: [CX, CY], flow: true, anim: (t) => ({ r: crayon(t) }) }, () => {
    P({
      pts: [
        [CX - 19, CY - 58],
        [CX + 19, CY - 58],
        [CX, CY],
      ],
      fill: "#e9c99a",
      stock: "kraft",
      lift: 9,
      jmp: 0,
      over: (w, h) => `<path d="M${w / 2 - 6.5} ${h - 20}h13l-6.5 20z" fill="${INK}"/>`,
    });
    P({
      pts: rect(CX - 19, CY - 330, 38, 274),
      fill: "#f2b134",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      over: (w, h) => `<rect x="${w * 0.36}" width="${w * 0.28}" height="${h}" fill="#f7c95a"/>`,
    });
    P({ pts: rect(CX - 20, CY - 356, 40, 30), fill: "#aebac0", stock: "fine", lift: 10, jmp: 0 });
    P({
      pts: rrect(CX - 19, CY - 392, 38, 40, 12),
      fill: "#f08aa8",
      stock: "sugar",
      lift: 10,
      jmp: 0,
    });
  });
  // le seul point d'appui du crayon
  P({
    pts: anneau(CX, CY - 1, 34, 8),
    fill: "#e4342b",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    tin: tPointe,
    tout: tTombe - 0.1,
    snd: false,
    flow: true,
    anim: (t) => ({ s: 1 + 0.16 * Math.sin((t - tPointe) * 7) }),
  });
  // --- la lampe suspendue ---
  group({ pivot: [770, -60], flow: true, anim: (t) => ({ r: 2.2 * Math.sin(t * 1.1) }) }, () => {
    P({ pts: rect(767, -80, 6, 250), fill: INK, lift: 2, jmp: 0 });
    P({
      pts: [
        [730, 160],
        [810, 160],
        [870, 250],
        [670, 250],
      ],
      fill: "#e4572e",
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: oval(770, 252, 44, 20, 14),
      smooth: true,
      fill: "#fff3b8",
      stock: "fine",
      lift: 6,
      jmp: 0,
    });
    lueur(770, 470, 330, 330, "#fff3b8", { a: 0.5 });
  });
  // un pneu posé contre le mur
  P({
    pts: anneau(1206, FY - 104, 100, 30),
    fill: "#2b2622",
    stock: "sugar",
    lift: 7,
    jmp: 0.5,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="86" fill="none" stroke="#55504a" stroke-width="5" stroke-dasharray="10 12"/>`,
  });
  // --- la fenêtre, l'étagère, le nounours qui regarde ---
  {
    const fx = 1276,
      fy = 140,
      fw = 270,
      fh = 250;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 60, fy + 90, 130, { into: box, drift: 10, wrap: 520, lift: 2 });
    P({
      into: box,
      pts: blob(fx + 210, fy + 250, 130, 110, 10, 4, 0.1),
      smooth: true,
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [fx + 210, fy + 300],
      flow: true,
      anim: (t) => ({ r: 2 * Math.sin(t * 1.3) }),
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 26), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 7, fy, 14, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 26, fy + fh + 4, fw + 52, 26, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
  }
  P({ pts: rrect(1230, 590, 360, 24, 8), fill: "#d9a05a", stock: "kraft", lift: 8, jmp: 0.3 });
  for (const x of [1262, 1546])
    P({
      pts: [
        [x - 8, 612],
        [x + 8, 612],
        [x + 8, 690],
        [x - 8, 660],
      ],
      fill: "#6c7a80",
      lift: 4,
      jmp: 0.3,
    });
  for (const [x, c, hh] of [
    [1256, "#2f6f8f", 84],
    [1338, "#e4572e", 66],
  ])
    P({
      pts: rrect(x, 590 - hh, 70, hh, 8),
      fill: "#dfe8e3",
      stock: "fine",
      lift: 5,
      jmp: 0.7,
      over: (w, h) =>
        `<rect y="${h * 0.3}" width="${w}" height="${h * 0.45}" fill="${c}"/><rect width="${w}" height="8" fill="#8b979c"/>`,
    });
  nounours(1490, 590, {
    s: 0.62,
    res: 2,
    peur: (t) => (t > tTombe + 0.3 && t < COUPE.B1 + 0.5) || (t > tPenche + 0.3 && t < tDep + 1),
    bras: (t) =>
      t > tDessous - 0.1 && t < COUPE.B2 + 0.5
        ? 130 + 14 * Math.sin(t * 12)
        : 12 +
          110 *
            (wob(t, tTombe + 0.42, 2, 2.4) > 0 ? 1 : 0) *
            E(t, tTombe + 0.4, tTombe + 0.5) *
            (1 - E(t, tVelo + 1.2, tVelo + 1.5)),
    anim: (t) => ({
      r:
        4 * Math.sin(t * 1.2) +
        (t > COUPE.C3 - 1 ? 6 : t > COUPE.C2 - 1 ? -7 : t > tVelo - 0.6 ? 7 : -8),
      y: -26 * Math.abs(wob(t, tVelo + 0.45, 2.5, 4)),
    }),
  });
  // --- la porte du garage, derrière le vélo ---
  P({
    pts: rect(1620, 170, 520, 690, 3, 2),
    fill: "#f3f0e4",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0.1,
    over: (w, h) =>
      Array.from(
        { length: 10 },
        (_, i) => `<rect y="${i * 69 + 60}" width="${w}" height="7" fill="#d6d2c2"/>`,
      ).join("") +
      `<rect x="${w / 2 - 50}" y="${h - 46}" width="100" height="14" rx="7" fill="#6c7a80"/>`,
  });
  P({ pts: cadre(1620, 170, 520, 700, 4, 30), fill: "#8fa39c", stock: "fine", lift: 6, jmp: 0.1 });
  // les cartons et la caisse à outils
  P({
    pts: rect(2210, 610, 250, 250, 5, 3),
    fill: "#c9a06a",
    stock: "kraft",
    lift: 6,
    jmp: 0.5,
    over: (w, h) => `<rect x="${w / 2 - 22}" width="44" height="${h}" fill="#e9d2a0"/>`,
  });
  P({
    pts: rect(2250, 452, 180, 160, 9, 3),
    fill: "#d8b06a",
    stock: "kraft",
    lift: 7,
    jmp: 0.7,
    rot: 3,
    over: (w, h) => `<rect x="${w / 2 - 18}" width="36" height="${h}" fill="#f1dfb4"/>`,
  });
  P({ pts: cadre(2520, 724, 110, 60, 16, 12), fill: "#55504a", lift: 4, jmp: 0.5 });
  P({ pts: rrect(2480, 764, 200, 96, 10), fill: "#d9342b", stock: "sugar", lift: 7, jmp: 0.5 });
  // la béquille d'atelier, quand le vélo est rangé
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [VX, VY - 150],
          [VX + d * 130, VY + 2],
        ],
        14,
      ),
      fill: "#6c7a80",
      stock: "fine",
      lift: 3,
      jmp: 0,
      show: (t) => t >= COUPE.C2 - 0.5 && t < COUPE.C3 - 0.5,
    });
  // --- le vélo du garage ---
  veloDos(VX, VY, {
    res: 2,
    anim: (t) => ({ r: veloPenche(t) }),
    guidon: veloGuidon,
    more: (q) =>
      // le bras qui tient la selle
      group({ pivot: q(0, -448), show: (t) => t >= COUPE.C3 - 0.5 }, () => {
        P({
          pts: strip([q(40, -470), q(330, -640), q(900, -900)], 76, 100),
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 9,
          jmp: 0,
          extra: dots("p-raies", 0.5),
        });
        P({
          pts: [
            q(-64, -490),
            q(-30, -516),
            q(30, -512),
            q(70, -486),
            q(66, -452),
            q(20, -436),
            q(-50, -440),
          ],
          smooth: true,
          fill: "#f2c9a0",
          stock: "fine",
          lift: 11,
          jmp: 0,
          over: (w, h) =>
            `<path d="M${w * 0.26} ${h * 0.4}v${h * 0.4}M${w * 0.44} ${h * 0.36}v${h * 0.46}M${w * 0.62} ${h * 0.38}v${h * 0.42}" stroke="#c98f6a" stroke-width="4" stroke-linecap="round"/>`,
        });
      }),
  });
  // la poussière quand il tombe
  for (let i = 0; i < 5; i++)
    P({
      pts: blob(VX + 260 + i * 70, VY - 10, 56, 40, 9, i + 2, 0.16),
      smooth: true,
      fill: "#f3ead8",
      stock: "sugar",
      alpha: 0.92,
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t >= tVelo + 0.44 + i * 0.03 && t < tVelo + 1.3,
      anim: (t) => {
        const u = lin(t, tVelo + 0.44 + i * 0.03, tVelo + 1.3);
        return {
          x: (i - 2) * 40 * EASES.out(u),
          y: -(30 + (i % 2) * 40) * EASES.out(u),
          s: 0.4 + 1.1 * EASES.out(u),
          a: 1 - u * u,
        };
      },
    });
  // les flèches rouges près de la roue avant
  for (const d of [-1, 1])
    P({
      pts: arrowPts(VX + d * 90, VY - 60, 120, d > 0 ? 0 : 180, 26),
      fill: "#e4342b",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      flow: true,
      show: (t) => t > COUPE.C3 && d * veloGuidon(t) > 12,
      anim: (t) => ({ x: d * 8 * Math.sin(t * 9) }),
    });
  // --- le balai tenu debout sur la main ---
  group(
    {
      pivot: [MX, MY],
      flow: true,
      show: (t) => t >= COUPE.C2 - 0.5 && t < COUPE.B2 + 0.5,
      anim: (t) => ({ x: main(t) }),
    },
    () => {
      // le fil à plomb : là où est le poids du balai
      group(
        {
          pivot: [MX, MY],
          flow: true,
          show: (t) => t > tPenche - 0.3,
          anim: (t) => ({ x: poidsBalai(t) - main(t) }),
        },
        () => {
          P({
            pts: rect(MX - 4, MY - LC, 8, LC + 200),
            fill: "none",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            over: (w, h) =>
              `<path d="M${w / 2} 0V${h}" stroke="#e4342b" stroke-width="7" stroke-dasharray="20 14" stroke-linecap="round"/>`,
          });
        },
      );
      // le balai
      group({ pivot: [MX, MY], flow: true, anim: (t) => ({ r: balai(t) }) }, () => {
        P({
          pts: [
            [MX - 120, MY - 530],
            [MX - 166, MY - 650],
            [MX + 166, MY - 650],
            [MX + 120, MY - 530],
          ],
          fill: "#e9c34a",
          stock: "kraft",
          lift: 8,
          jmp: 0,
          over: (w, h) =>
            Array.from(
              { length: 13 },
              (_, i) =>
                `<path d="M${w * 0.18 + i * w * 0.053} ${h}L${w * 0.04 + i * w * 0.077} 0" stroke="#c9a02e" stroke-width="4"/>`,
            ).join(""),
        });
        P({
          pts: rect(MX - 11, MY - 490, 22, 490),
          fill: "#d9a05a",
          stock: "kraft",
          lift: 9,
          jmp: 0,
        });
        P({
          pts: rrect(MX - 136, MY - 542, 272, 62, 14),
          fill: "#d9482f",
          stock: "sugar",
          lift: 10,
          jmp: 0,
        });
      });
      // la main et le bras
      P({
        pts: rect(MX - 46, MY + 130, 92, 620),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        extra: dots("p-raies", 0.5),
      });
      P({
        pts: rrect(MX - 54, MY + 96, 108, 46, 14),
        fill: "#fbf6ea",
        stock: "fine",
        lift: 10,
        jmp: 0,
      });
      P({ pts: rect(MX - 34, MY + 30, 68, 80), fill: "#f2c9a0", stock: "fine", lift: 9, jmp: 0 });
      P({
        pts: [
          [MX - 130, MY + 6],
          [MX - 96, MY - 10],
          [MX + 110, MY - 6],
          [MX + 150, MY + 10],
          [MX + 130, MY + 38],
          [MX + 60, MY + 56],
          [MX - 70, MY + 56],
          [MX - 124, MY + 36],
        ],
        smooth: true,
        fill: "#f2c9a0",
        stock: "fine",
        lift: 11,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.7} ${h * 0.34}h${w * 0.2}M${w * 0.68} ${h * 0.54}h${w * 0.2}" stroke="#c98f6a" stroke-width="4" stroke-linecap="round"/><ellipse cx="${w * 0.14}" cy="${h * 0.3}" rx="26" ry="13" fill="#eab98c"/>`,
      });
    },
  );
  verdict(MX + 70, MY - 150, true, { tin: tDessous + 0.05, tout: COUPE.B2 + 0.3, r: 54 });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(-420, 900, 420, 520, 40),
    fill: "#3f6f8f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: rect(2860, 940, 500, 460, 6, 4),
    fill: "#a8743f",
    stock: "kraft",
    lift: 0,
    jmp: 0,
  });
  onomato("BOUM !", tVelo + 0.44, 520, 150, { size: 140, dur: 0.85, k: 2 });
  label(110, 70, "un crayon posé sur sa pointe", { tin: tPointe + 0.5, tout: tVelo - 0.85 });
  label(110, 70, "le balai penche à gauche", { tin: tPenche + 0.3, tout: tDep - 0.1 });
  label(110, 70, "la main file à gauche, juste en dessous", {
    tin: tDep + 0.25,
    tout: COUPE.B2 - 0.25,
  });
  label(110, 70, "la roue avant tourne toute seule !", { tin: tFab + 0.4, tout: COUPE.A3 - 0.25 });
}
