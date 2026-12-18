/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le garage. Le vieux vélo, gris et brillant autrefois, tout orange aujourd'hui (l'accroche) ;
//           le manteau de peinture et la graisse ; et la fin : on repeint le vélo, Mars brille à la fenêtre.
const boucle = (v, w) => ((v % w) + w) % w;
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
// les instants où l'on change de décor
const COUPE = {
  B1: T("b"),
  C1: T("c"),
  A2: T("d"),
  D1: cue("d-2", "tour") - 0.65,
  E1: T("e"),
  A3: T("z"),
};
{
  const S = set(
    "A",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.16, 2.6],
    ],
    { res: 2 },
  );
  const tVelo = cue("a-1", "vélo"),
    tAvant = cue("a-1", "Avant"),
    tBrillant = cue("a-1", "brillant"),
    tMaintenant = cue("a-1", "Maintenant"),
    tOrange = cue("a-1", "orange"),
    tEffrite = cue("a-1", "effrite"),
    tMax = cue("a-1", "Max"),
    tPq = cue("a-1", "pourquoi"),
    tRouille = cue("a-1", "rouille"),
    G0 = T("g"),
    tManteau = cue("d-2", "manteau"),
    tPeinture = cue("d-2", "peinture"),
    tGraisse = cue("d-2", "graisse"),
    Z0 = T("z"),
    tBon = cue("z-1", "Bon"),
    tRepeins = cue("z-1", "repeins"),
    tApres = cue("z-1", "après"),
    tMaxZ = cue("z-1", "Max"),
    tVie = cue("z-1", "vie"),
    tMars = cue("z-1", "Mars"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const FY = 880,
    VX = 900, // le vélo
    VY = FY + 4,
    EX = 1900, // l'établi
    // le souvenir : le vélo tout neuf
    avant = (t) =>
      t < G0 + 1
        ? E(t, tAvant - 0.2, tAvant + 0.2) - E(t, tMaintenant - 0.2, tMaintenant + 0.15)
        : 0,
    // la peinture neuve, à la fin
    repeint = (t) => (t > Z0 ? E(t, tRepeins - 0.3, tApres + 0.2) : 0),
    nuit = (t) => (t > Z0 ? E(t, tApres - 0.2, tMaxZ + 0.6) : 0);
  S.ones = (t) =>
    (t > tEffrite - 0.2 && t < tEffrite + 0.9) || (t > tRepeins - 0.3 && t < tApres + 0.2);
  S.jump = jumpAt([[tEffrite, 0.4]]);
  sfx(tVelo, "pop", 0.35);
  sfx(tAvant - 0.15, "chime", 0.35);
  sfx(tMaintenant - 0.15, "whoosh", 0.3);
  sfx(tOrange, "craque", 0.3);
  sfx(tEffrite, "craque", 0.45);
  sfx(tRouille, "pop", 0.4);
  sfx(tManteau, "pop", 0.35);
  sfx(tPeinture, "whoosh", 0.3);
  sfx(tGraisse, "goutte", 0.4);
  sfx(tRepeins - 0.2, "whoosh", 0.3);
  sfx(tRepeins + 0.5, "whoosh", 0.25);
  sfx(tApres + 0.2, "chime", 0.35);
  sfx(tMars, "pop", 0.4);
  S.cam = camKeys([
    [0, { x: VX + 260, y: 560, z: 1.0 }],
    [tVelo, { x: VX + 200, y: 566, z: 1.06 }, "lin"],
    [tAvant, { x: VX, y: 600, z: 1.36 }],
    [tMaintenant - 0.2, { x: VX - 6, y: 600, z: 1.42 }, "lin"],
    [tOrange, { x: VX + 60, y: 640, z: 1.7 }],
    [tEffrite - 0.1, { x: VX + 66, y: 642, z: 1.78 }, "lin"],
    [tEffrite + 0.5, { x: VX + 110, y: 700, z: 2.1 }],
    [tMax, { x: VX + 110, y: 700, z: 2.16 }, "lin"],
    [tPq + 0.3, { x: VX - 40, y: 590, z: 1.2 }],
    [G0, { x: VX - 46, y: 586, z: 1.26 }, "lin"],
    [COUPE.A2, { x: EX - 60, y: 520, z: 1.2 }, "hold"],
    [tManteau, { x: EX - 50, y: 524, z: 1.26 }, "lin"],
    [tPeinture, { x: EX - 150, y: 560, z: 1.7 }],
    [tGraisse - 0.3, { x: EX - 146, y: 562, z: 1.76 }, "lin"],
    [tGraisse + 0.2, { x: EX + 170, y: 560, z: 1.7 }],
    [COUPE.D1, { x: EX + 176, y: 558, z: 1.78 }, "lin"],
    [COUPE.A3, { x: VX + 40, y: 600, z: 1.2 }, "hold"],
    [tApres - 0.3, { x: VX + 46, y: 600, z: 1.3 }, "lin"],
    [tMaxZ + 0.4, { x: 330, y: 330, z: 1.9 }],
    [tProch - 0.2, { x: 336, y: 326, z: 2.0 }, "lin"],
    [tProch + 0.5, { x: VX - 140, y: 606, z: 1.0 }],
    [END, { x: VX - 140, y: 600, z: 1.05 }, "lin"],
  ]);
  // --- le mur, le sol ---
  P({
    layer: "board",
    pts: rect(-800, -500, 4200, 1390),
    fill: "#d9e0dc",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-briques", 0.5),
  });
  lueur(900, 420, 1000, 640, "#fff6cf", { layer: "board", a: 0.5 });
  P({
    pts: rect(-800, FY - 44, 4200, 50),
    fill: "#a9b8b2",
    stock: "fine",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-800, FY, 4200, 800),
    fill: "#bdb6a8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-tiles", 0.45),
  });
  // --- la fenêtre : le jour, puis le soir, avec Mars ---
  {
    const fx = 140,
      fy = 130,
      fw = 380,
      fh = 360;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 90, fy + 100, 160, { into: box, drift: 12, wrap: 620, lift: 2 });
    P({
      into: box,
      pts: blob(fx + 190, fy + 380, 260, 150, 11, 4, 0.1),
      smooth: true,
      fill: "#5db57f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: rect(fx, fy, fw, fh),
      fill: "#16224f",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => nuit(t) > 0.01,
      anim: (t) => ({ a: nuit(t) }),
      over: (w, h) =>
        Array.from(
          { length: 14 },
          (_, i) =>
            `<circle cx="${f1(20 + rnd(i) * (w - 40))}" cy="${f1(20 + rnd(i + 9) * (h - 40))}" r="${2 + (i % 3)}" fill="#fff6b0"/>`,
        ).join(""),
    });
    // Mars : un point rouge dans le ciel
    lueur(fx + 280, fy + 170, 70, 70, "#ff8a5c", {
      into: box,
      a: 0.9,
      flow: true,
      show: (t) => nuit(t) > 0.5,
      anim: (t) => ({ a: 0.6 + 0.3 * Math.sin(t * 4) }),
    });
    P({
      into: box,
      pts: oval(fx + 280, fy + 170, 17, 17, 14),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      tin: tApres + 0.2,
      snd: false,
      flow: true,
      anim: (t) => ({ s: 1 + 0.12 * Math.sin(t * 5) }),
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 28, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
  }
  // --- les étagères, les cartons, la toile d'araignée du coin ---
  P({ pts: rrect(640, 250, 560, 22, 8), fill: "#c98a4a", stock: "kraft", lift: 8, jmp: 0.3 });
  for (const [i, x, w, hh, c] of [
    [0, 660, 90, 100, "#2f6f8f"],
    [1, 770, 70, 76, "#e4572e"],
    [2, 860, 110, 120, "#c9a06a"],
    [3, 990, 80, 90, "#3a9d6e"],
    [4, 1090, 90, 64, "#f2b134"],
  ])
    P({
      pts: rrect(x, 250 - hh, w, hh, 10),
      fill: c,
      stock: i === 2 ? "kraft" : "sugar",
      lift: 5,
      jmp: 0.8,
    });
  P({
    pts: oval(1300, 120, 150, 150, 20),
    smooth: true,
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0,
    over: (w, h) =>
      [0.2, 0.5, 0.8, 1.1, 1.4]
        .map(
          (a) =>
            `<path d="M${w / 2} ${h / 2}L${f1(w / 2 + Math.cos(a) * 150)} ${f1(h / 2 + Math.sin(a) * 150)}" stroke="#fdfcf6" stroke-width="3"/>`,
        )
        .join("") +
      [50, 90, 130]
        .map(
          (r) =>
            `<path d="M${f1(w / 2 + Math.cos(0.2) * r)} ${f1(h / 2 + Math.sin(0.2) * r)}A${r} ${r} 0 0 1 ${f1(w / 2 + Math.cos(1.4) * r)} ${f1(h / 2 + Math.sin(1.4) * r)}" stroke="#fdfcf6" stroke-width="2.6" fill="none"/>`,
        )
        .join(""),
  });
  araignee(1362, 196, { s: 0.16, res: 4, anim: (t) => ({ r: 150 + 8 * Math.sin(t * 1.3) }) });
  P({
    pts: rect(1420, 640, 230, 240, 5, 3),
    fill: "#c9a06a",
    stock: "kraft",
    lift: 6,
    jmp: 0.5,
    over: (w, h) => `<rect x="${w / 2 - 20}" width="40" height="${h}" fill="#e9d2a0"/>`,
  });
  P({
    pts: rect(1450, 500, 170, 142, 9, 3),
    fill: "#d8b06a",
    stock: "kraft",
    lift: 7,
    jmp: 0.7,
    rot: -3,
    over: (w, h) => `<rect x="${w / 2 - 16}" width="32" height="${h}" fill="#f1dfb4"/>`,
  });
  // --- le vélo : rouillé, et, en souvenir, tout neuf ---
  lueur(VX, VY + 6, 330, 34, "#3a3530", { a: 0.4, blend: "multiply" });
  group({ pivot: [VX, VY], flow: true, anim: (t) => ({ r: 1.5 * wob(t, tEffrite, 3, 3) }) }, () => {
    velo(VX, VY, { s: 1, res: 2, fill: "#b5651d", show: (t) => repeint(t) < 0.98 });
    // la rouille : des taches, partout
    for (const [dx, dy, r] of [
      [-150, -230, 22],
      [-30, -190, 18],
      [90, -250, 24],
      [130, -150, 17],
      [-190, -110, 20],
      [180, -112, 19],
      [10, -300, 16],
      [-110, -330, 14],
      [60, -112, 16],
      [-96, -360, 13],
    ])
      P({
        pts: blob(VX + dx, VY + dy, r, r * 0.8, 8, dx, 0.3),
        smooth: true,
        fill: dx % 2 ? "#d9772a" : "#8a4a1c",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        show: (t) => repeint(t) < 0.6,
      });
    // le vélo repeint, par-dessus : il apparaît sous le pinceau
    group(
      {
        pivot: [VX, VY],
        flow: true,
        show: (t) => repeint(t) > 0.01,
        anim: (t) => ({ a: repeint(t) }),
      },
      () => {
        lueur(VX, VY - 200, 420, 330, "#d9e0dc", { a: 1, mid: 0.85, blend: "normal" });
        velo(VX, VY, { s: 1, res: 2, fill: "#2f8fc4" });
      },
    );
    // le vélo du souvenir : gris, brillant
    group(
      { pivot: [VX, VY], flow: true, show: (t) => avant(t) > 0.01, anim: (t) => ({ a: avant(t) }) },
      () => {
        lueur(VX, VY - 200, 420, 330, "#ffffff", { a: 0.9, mid: 0.8, blend: "normal" });
        velo(VX, VY, { s: 1, res: 2, fill: "#c3cdd2" });
        for (const [dx, dy, k] of [
          [-120, -340, 0],
          [120, -300, 1],
          [0, -150, 2],
          [-200, -160, 3],
        ])
          P({
            pts: starPts(VX + dx, VY + dy, 26, 8, 4, 0),
            fill: "#ffffff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            anim: (t) => ({ s: Math.max(0, Math.sin(t * 6 + k * 1.7)), r: t * 80 }),
          });
      },
    );
  });
  // les écailles de rouille qui tombent
  for (let i = 0; i < 9; i++)
    P({
      pts: blob(VX + 60 + (i % 3) * 40, VY - 120 - (i % 4) * 30, 9 + (i % 3) * 3, 7, 6, i, 0.3),
      smooth: true,
      fill: i % 2 ? "#d9772a" : "#8a4a1c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tEffrite - 0.05 + i * 0.07 && t < G0 + 0.5,
      anim: (t) => {
        const u = Math.max(0, t - (tEffrite - 0.05 + i * 0.07)),
          y = Math.min(120 + (i % 4) * 30 - 8, 700 * u * u);
        return { y, x: (i - 4) * 14 * Math.min(1, u * 2), r: 300 * Math.min(u, 0.6) };
      },
    });
  // le pinceau qui repeint le vélo
  group(
    {
      pivot: [VX, VY - 200],
      flow: true,
      show: (t) => t > tRepeins - 0.5 && t < tApres + 0.6,
      anim: (t) => ({
        x: -320 + 640 * repeint(t),
        y: 90 * Math.sin(t * 9),
        r: 12 * Math.sin(t * 9 + 1),
      }),
    },
    () => {
      P({
        pts: rect(VX - 12, VY - 420, 24, 150),
        fill: "#c98a4a",
        stock: "kraft",
        lift: 12,
        jmp: 0,
      });
      P({ pts: rect(VX - 26, VY - 280, 52, 30), fill: "#aebac0", stock: "fine", lift: 13, jmp: 0 });
      P({
        pts: rrect(VX - 26, VY - 252, 52, 70, 10),
        fill: "#2f8fc4",
        stock: "sugar",
        lift: 12,
        jmp: 0,
      });
    },
  );
  // --- le nounours ---
  nounours(VX + 470, FY + 4, {
    s: 0.9,
    res: 2,
    peur: (t) => (t > tOrange && t < tMax) || (t > tMars - 0.2 && t < tProch),
    bras: (t) =>
      t > tEffrite - 0.3 && t < tMax
        ? 100
        : t > tRepeins && t < tApres
          ? 90 + 30 * Math.sin(t * 9)
          : 14,
    anim: (t) => ({
      x: t > Z0 ? -80 - 1000 * E(t, tApres, tMaxZ + 0.3) : -60 * E(t, tOrange, tEffrite),
      y: -20 * Math.abs(wob(t, tEffrite, 2.4, 3)),
      r: 3 * Math.sin(t * 1.3),
    }),
  });
  // --- l'établi : deux plaques de fer, la peinture et la graisse ---
  // le panneau à outils, au-dessus de l'établi
  P({
    pts: rrect(EX - 380, 130, 760, 280, 14),
    fill: "#e3c79a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    extra: dots("p-grid", 0.5),
  });
  {
    const o = { lift: 5, jmp: 0 };
    // le marteau
    P({ pts: rect(EX - 300, 200, 22, 170), fill: "#c98a4a", stock: "kraft", rot: -8, ...o });
    P({ pts: rrect(EX - 346, 176, 100, 44, 8), fill: "#6c7a80", stock: "fine", rot: -8, ...o });
    // la clé
    P({
      pts: strip(
        [
          [EX - 150, 360],
          [EX - 110, 220],
        ],
        22,
      ),
      fill: "#aebac0",
      stock: "fine",
      ...o,
    });
    P({
      pts: oval(EX - 106, 204, 34, 34, 12),
      smooth: true,
      fill: "#aebac0",
      stock: "fine",
      ...o,
      over: (w, h) => `<path d="M${w / 2} 0V${h * 0.5}" stroke="#e3c79a" stroke-width="18"/>`,
    });
    // le tournevis
    P({ pts: rect(EX + 22, 250, 10, 120), fill: "#8b979c", stock: "fine", ...o });
    P({ pts: rrect(EX + 6, 170, 42, 90, 14), fill: "#d9342b", stock: "sugar", ...o });
    // la scie
    P({
      pts: [
        [EX + 130, 220],
        [EX + 340, 250],
        [EX + 340, 290],
        [EX + 130, 320],
      ],
      fill: "#c9d3d8",
      stock: "fine",
      ...o,
      over: (w, h) =>
        `<path d="M0 ${h}${Array.from({ length: 14 }, (_, k) => `l8 -10l7 ${10 - (30 / 210) * 15}`).join("")}" stroke="#8b979c" stroke-width="4" fill="none"/>`,
    });
    P({
      pts: rrect(EX + 90, 200, 70, 140, 20),
      fill: "#c98a4a",
      stock: "kraft",
      ...o,
      over: (w, h) =>
        `<rect x="${w * 0.3}" y="${h * 0.26}" width="${w * 0.4}" height="${h * 0.48}" rx="12" fill="#e3c79a"/>`,
    });
  }
  P({ pts: rect(EX - 420, 700, 40, 180), fill: "#6c7a80", stock: "fine", lift: 3, jmp: 0.2 });
  P({ pts: rect(EX + 380, 700, 40, 180), fill: "#6c7a80", stock: "fine", lift: 3, jmp: 0.2 });
  P({
    pts: rrect(EX - 470, 660, 940, 46, 10),
    fill: "#d9a05a",
    stock: "kraft",
    lift: 8,
    jmp: 0.2,
    extra: dots("p-planches", 0.6),
  });
  // la plaque peinte
  P({ pts: rrect(EX - 300, 470, 260, 190, 12), fill: "#aebac0", stock: "fine", lift: 5, jmp: 0 });
  P({
    pts: rrect(EX - 300, 470, 260, 190, 12),
    fill: "#e4572e",
    stock: "sugar",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    pivot: [EX - 300, 565],
    flow: true,
    show: (t) => t > tPeinture - 0.1,
    anim: (t) => ({ sx: Math.max(0.01, E(t, tPeinture - 0.1, tPeinture + 0.8)) }),
  });
  group(
    {
      pivot: [EX - 300, 560],
      flow: true,
      show: (t) => t > tManteau && t < COUPE.D1 + 0.4,
      anim: (t) => ({
        x: 260 * E(t, tPeinture - 0.1, tPeinture + 0.8),
        y: 50 * Math.sin(t * 10),
        r: 10 * Math.sin(t * 10),
      }),
    },
    () => {
      P({ pts: rect(EX - 312, 330, 24, 130), fill: "#c98a4a", stock: "kraft", lift: 12, jmp: 0 });
      P({ pts: rect(EX - 326, 452, 52, 28), fill: "#aebac0", stock: "fine", lift: 13, jmp: 0 });
      P({
        pts: rrect(EX - 326, 478, 52, 66, 10),
        fill: "#e4572e",
        stock: "sugar",
        lift: 12,
        jmp: 0,
      });
    },
  );
  P({
    pts: rrect(EX - 440, 560, 110, 100, 10),
    fill: "#dfe8e3",
    stock: "fine",
    lift: 6,
    jmp: 0.6,
    over: (w, h) =>
      `<rect y="${h * 0.3}" width="${w}" height="${h * 0.4}" fill="#e4572e"/><rect width="${w}" height="10" fill="#8b979c"/>`,
  });
  // la plaque graissée
  P({ pts: rrect(EX + 40, 470, 260, 190, 12), fill: "#aebac0", stock: "fine", lift: 5, jmp: 0 });
  lueur(EX + 170, 565, 150, 110, "#ffe98a", {
    a: 0.75,
    blend: "normal",
    flow: true,
    show: (t) => t > tGraisse + 0.2,
    anim: (t) => ({
      s: EASES.out(lin(t, tGraisse + 0.2, tGraisse + 1)),
      a: 0.6 + 0.15 * Math.sin(t * 4),
    }),
  });
  group(
    {
      pivot: [EX + 330, 380],
      flow: true,
      show: (t) => t > tManteau + 0.2,
      anim: (t) => ({ r: -34 * E(t, tGraisse - 0.4, tGraisse) }),
    },
    () => {
      P({
        pts: rrect(EX + 290, 380, 110, 120, 14),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: strip(
          [
            [EX + 300, 400],
            [EX + 220, 350],
            [EX + 190, 356],
          ],
          16,
          8,
        ),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    },
  );
  for (let i = 0; i < 3; i++)
    P({
      pts: gouttePts(EX + 170, 400, 12),
      smooth: true,
      fill: "#f2c94a",
      stock: "none",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tGraisse + i * 0.25 && t < tGraisse + i * 0.25 + 0.3,
      anim: (t) => ({ y: 480 * (t - tGraisse - i * 0.25) }),
    });
  letters("?", VX - 420, 250, { size: 170, tin: tRouille, tout: G0 + 0.4, n0: 2 });
  letters("?", 600, 150, { size: 120, tin: tMars, n0: 5 });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(-420, 950, 520, 500, 40),
    fill: "#3f6f8f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "avant : gris et brillant", { tin: tAvant + 0.1, tout: tMaintenant - 0.25 });
  label(110, 70, "maintenant : tout orange", { tin: tOrange - 0.2, tout: tMax });
  label(110, 70, "un manteau : la peinture, la graisse", {
    tin: tPeinture + 0.2,
    tout: COUPE.D1 - 0.25,
  });
  label(250, 880, "la prochaine fois : y a-t-il de la vie sur Mars ?", { tin: tProch });
}
