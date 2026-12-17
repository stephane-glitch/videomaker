/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : la coupe du sol. Deux plaques se poussent le long d'une faille : la roche se tord pendant des dizaines d'années,
//           puis lâche d'un coup. Ensuite : les montagnes qui naissent, la ville au loin, et les ondes qui partent dans le sol.
{
  const S = set(
    "D",
    [
      ["sky", 0.3],
      ["far", 0.6],
      ["world", 1],
    ],
    { res: 1.5 },
  );
  const tSous = cue("c-3", "Sous"),
    tDeux = cue("c-3", "deux"),
    tPoussent = cue("c-3", "poussent"),
    tAnnees = cue("c-3", "années"),
    tTord = cue("c-3", "tord"),
    tJour = cue("c-3", "jour"),
    tLache = cue("c-3", "lâche"),
    tTremblement = cue("c-3", "tremblement"),
    C4 = cue("c-4"),
    tNaissent = cue("c-5", "naissent"),
    tMontagnes = cue("c-5", "montagnes"),
    D1L = cue("d-1"),
    tLoin = cue("d-1", "loin"),
    tPareil = cue("d-2", "pareil"),
    tOndes = cue("d-2", "ondes"),
    tFilent = cue("d-2", "filent"),
    tKm = cue("d-2", "kilomètres");
  const GY = 430,
    YS = [GY, 500, 600, 710, 830, 960, 1800],
    COL = ["#8a5a3a", "#d8b06a", "#b9814a", "#c9a06a", "#a8743f", "#96673a"],
    xf = (y) => 1040 - (y - GY) * 0.39, // la faille, penchée vers la gauche
    FX = xf(800), // le foyer : là où ça lâche
    FY = 800,
    GLISSE = 64,
    V = 760; // vitesse des ondes à l'image (px/s)
  // la roche se tord : 0 (droite) → 4 (très tordue), puis elle lâche
  const lache = (t) => t >= tLache,
    niveau = (t) => (lache(t) ? 0 : Math.round(4 * E(t, tPoussent - 0.2, tLache - 0.25))),
    dep = (k, x, y) => k * 16 * (1 - Math.exp(-Math.max(0, xf(y) - x) / 280));
  // la secousse, plus forte près de la faille ; plus tard, elle arrive avec les ondes
  const T0 = COUPE.D3 + 0.2,
    tremble = (t, x) => {
      if (t > COUPE.D3 - 0.5) {
        const arr = T0 + Math.hypot(x - FX, GY - FY) / V;
        return E(t, arr, arr + 0.35) * Math.sin(t * 39 + x);
      }
      return t < tLache ? 0 : Math.exp(-(t - tLache) * 0.9) * Math.sin(t * 39 + x);
    };
  S.ones = (t) => (t > tLache - 0.2 && t < tLache + 1.6) || t > COUPE.D3 - 0.5;
  const sec = [];
  for (let t = tLache; t < tLache + 2.2; t += 0.27)
    sec.push([t, 0.9 * Math.exp(-(t - tLache) * 0.8)]);
  S.jump = jumpAt(sec);
  sfx(tDeux, "pop", 0.35);
  sfx(tPoussent, "whoosh", 0.25);
  sfx(tTord, "craque", 0.3);
  sfx(tTord + 0.85, "craque", 0.35);
  sfx(tLache - 0.04, "crac", 0.8);
  sfx(tLache + 0.1, "seisme", 0.55);
  sfx(tNaissent - 0.3, "gonfle", 0.3);
  sfx(tMontagnes, "chime", 0.3);
  sfx(tLoin - 0.5, "whoosh", 0.25);
  sfx(COUPE.D3 + 0.2, "seisme", 0.4);
  sfx(tOndes, "pop", 0.35);
  S.cam = camKeys([
    [COUPE.D1, { x: 900, y: 610, z: 1.0 }],
    [tPoussent, { x: 904, y: 612, z: 1.06 }, "lin"],
    [tTord + 0.3, { x: 930, y: 660, z: 1.38 }],
    [tLache - 0.12, { x: 934, y: 664, z: 1.5 }, "lin"],
    [tLache + 0.2, { x: 900, y: 580, z: 1.0 }, "out"],
    [COUPE.A3, { x: 906, y: 572, z: 1.1 }, "lin"],
    [COUPE.D2, { x: 940, y: 330, z: 1.2 }, "hold"],
    [D1L, { x: 950, y: 322, z: 1.28 }, "lin"],
    [tLoin - 0.4, { x: 2560, y: 380, z: 1.22 }],
    [COUPE.E1, { x: 2600, y: 376, z: 1.3 }, "lin"],
    [COUPE.D3, { x: 1750, y: 660, z: 0.64 }, "hold"],
    [COUPE.F1, { x: 1820, y: 640, z: 0.72 }, "lin"],
  ]);
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-2600, -2200, 8600, 3400),
    fill: "#a9dcf4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    defs: `<linearGradient id="cielD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbdea"/><stop offset=".66" stop-color="#8fcdf0"/><stop offset=".84" stop-color="#d9f0fa"/><stop offset="1" stop-color="#f6f3d8"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielD)"/>`,
  });
  lueur(380, 60, 520, 520, "#fff7c2", { layer: "sky", a: 0.85 });
  P({
    layer: "sky",
    pts: starPts(380, 60, 118, 86, 14, 0.1),
    fill: "#f6b21a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [380, 60],
    flow: true,
    anim: (t) => ({ r: t * 9 }),
  });
  P({
    layer: "sky",
    pts: oval(380, 60, 78, 78, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  cloud(900, 40, 230, { layer: "sky", drift: 14, wrap: 3200, seed: 5 });
  cloud(1700, -60, 180, { layer: "sky", drift: 10, wrap: 3200, seed: 9, alpha: 0.85 });
  cloud(-200, 150, 250, { layer: "sky", drift: 18, wrap: 3200, seed: 17 });
  // les collines, au loin
  {
    const pts = [];
    for (let x = -1800; x <= 4800; x += 90)
      pts.push([x, 330 - 60 * Math.sin(x / 420 + 1) - 30 * Math.sin(x / 150)]);
    pts.push([4800, 760], [-1800, 760]);
    P({
      layer: "far",
      pts,
      fill: "#a6d49a",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 3,
      jmp: 0,
      res: 0.6,
    });
  }
  // --- les montagnes qui naissent (elles sortent de terre, derrière) ---
  const monte = (t) =>
    t > COUPE.D2 - 1 && t < COUPE.E1 + 1 ? E(t, COUPE.D2 + 0.1, tMontagnes + 0.4) : 0;
  for (const [i, x, w, h, c] of [
    [0, 640, 520, 400, "#8d99a8"],
    [1, 1180, 600, 500, "#7d8a9a"],
    [2, 930, 480, 330, "#a3aebb"],
  ])
    group(
      {
        pivot: [x, GY],
        flow: true,
        show: (t) => monte(t) > 0.01,
        anim: (t) => ({ y: (h + 40) * (1 - EASES.out(clamp(monte(t) * 1.25 - i * 0.12))) }),
      },
      () => {
        P({
          pts: [
            [x - w / 2, GY + 20],
            [x - w * 0.2, GY - h * 0.62],
            [x - w * 0.06, GY - h * 0.8],
            [x, GY - h],
            [x + w * 0.1, GY - h * 0.74],
            [x + w * 0.26, GY - h * 0.5],
            [x + w / 2, GY + 20],
          ],
          fill: c,
          stock: "sugar",
          torn: 2,
          deckle: false,
          lift: 5,
          jmp: 0,
        });
        P({
          pts: [
            [x - w * 0.13, GY - h * 0.7],
            [x - w * 0.06, GY - h * 0.8],
            [x, GY - h],
            [x + w * 0.1, GY - h * 0.74],
            [x + w * 0.13, GY - h * 0.66],
            [x + w * 0.05, GY - h * 0.72],
            [x - w * 0.02, GY - h * 0.62],
            [x - w * 0.08, GY - h * 0.72],
          ],
          fill: "#fdfcf6",
          stock: "fine",
          lift: 3,
          jmp: 0,
        });
      },
    );
  // --- la plaque de droite (elle ne bouge pas) ---
  const couches = (x0, x1, k) => {
    let s = "";
    for (let j = 0; j < 6; j++) {
      const haut = [],
        bas = [];
      if (k < 0) {
        haut.push([xf(YS[j]), YS[j]], [x1, YS[j]]);
        bas.push([x1, YS[j + 1]], [xf(YS[j + 1]), YS[j + 1]]);
      } else {
        for (let x = x0; x < xf(YS[j]); x += 50) haut.push([x, YS[j] - dep(k, x, YS[j])]);
        haut.push([xf(YS[j]), YS[j]]);
        bas.push([xf(YS[j + 1]), YS[j + 1]]);
        for (let x = xf(YS[j + 1]) - ((xf(YS[j + 1]) - x0) % 50 || 50); x >= x0; x -= 50)
          bas.push([x, YS[j + 1] - dep(k, x, YS[j + 1])]);
      }
      s += `<path d="${poly(haut.concat(bas))}" fill="${COL[j]}"/>`;
    }
    // l'herbe, tout en haut
    const h = [];
    if (k < 0) h.push([xf(GY), GY], [x1, GY]);
    else {
      for (let x = x0; x < xf(GY); x += 50) h.push([x, GY - dep(k, x, GY)]);
      h.push([xf(GY), GY]);
    }
    return (
      s +
      `<path d="M${h.map((p) => f1(p[0]) + " " + f1(p[1] + 9)).join("L")}" stroke="#74b95a" stroke-width="20" fill="none"/>` +
      Array.from({ length: 70 }, (_, i) => {
        const x = x0 + rnd(i * 3 + (k < 0 ? 50 : 0)) * (x1 - x0),
          y = 520 + rnd(i * 7 + 1) * 700;
        return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${6 + (i % 4) * 3}" ry="${4 + (i % 3) * 2}" fill="#fff6e0" opacity=".35"/>`;
      }).join("")
    );
  };
  P({
    pts: [
      [xf(GY), GY],
      [4700, GY],
      [4700, 1800],
      [xf(1800), 1800],
    ],
    fill: COL[5],
    stock: "kraft",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
    art: couches(0, 4700, -1),
  });
  // --- la plaque de gauche : cinq formes de rechange, de plus en plus tordues ---
  for (let k = 0; k < 5; k++) {
    const haut = [];
    for (let x = -2400; x < xf(GY); x += 50) haut.push([x, GY - dep(k, x, GY)]);
    P({
      pts: haut.concat([
        [xf(GY), GY],
        [xf(1800), 1800],
        [-2400, 1800],
      ]),
      fill: COL[5],
      stock: "kraft",
      lift: 0,
      rim: false,
      pad: 0,
      jmp: 0,
      res: 1,
      art: couches(-2400, xf(GY), k),
      show: (t) => niveau(t) === k,
      anim: k ? undefined : (t) => (lache(t) ? { x: 25, y: -GLISSE } : null),
    });
  }
  // la chaleur du fond
  lueur(1400, 1900, 3600, 700, "#ff7a2e", { a: 0.6, blend: "normal", res: 0.5 });
  // un fossile et un os, dans la plaque de droite
  P({
    pts: oval(1640, 780, 60, 60, 18),
    smooth: true,
    fill: "#e9d2a0",
    stock: "fine",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w / 2} ${h / 2}m-40 0a40 40 0 1 1 40 40a28 28 0 1 1 -24 -30a16 16 0 1 1 14 12" stroke="#a8743f" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  });
  for (const d of [-1, 1])
    P({
      pts: oval(2300 + d * 70, 640 + d * 14, 22, 18, 10),
      smooth: true,
      fill: "#fbf6ea",
      stock: "fine",
      lift: 2,
      jmp: 0,
    });
  P({
    pts: strip(
      [
        [2230, 626],
        [2370, 654],
      ],
      20,
    ),
    fill: "#fbf6ea",
    stock: "fine",
    lift: 2,
    jmp: 0,
  });
  // la taupe, dans sa galerie
  P({
    pts: rrect(1330, 560, 300, 110, 55),
    fill: "#5a3d28",
    stock: "kraft",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  group(
    {
      pivot: [1470, 660],
      flow: true,
      anim: (t) => ({
        x: 8 * Math.sin(t * 1.3) + 5 * tremble(t, 1470),
        y: -30 * Math.abs(wob(t, tLache, 3, 3)),
        r: 6 * tremble(t, 1470),
      }),
    },
    () => {
      P({
        pts: oval(1470, 618, 70, 44, 16),
        smooth: true,
        fill: "#6b5a55",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(1404, 622, 16, 12, 10),
        smooth: true,
        fill: "#f08aa8",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(1430, 606, 10, 10, 10),
        smooth: true,
        fill: "#fff",
        lift: 5,
        jmp: 0,
        show: (t) => t > tLache && t < tLache + 3,
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="4" fill="${INK}"/>`,
      });
      P({
        pts: [
          [1420, 584],
          [1480, 560],
          [1530, 590],
        ],
        smooth: true,
        fill: "#f2b134",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
    },
  );
  // --- la faille : elle rougit quand la roche est tordue ---
  const faille = [
    [xf(GY), GY],
    [xf(1800), 1800],
  ];
  P({
    pts: strip(faille, 10),
    fill: "#3a2d28",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  P({
    pts: strip(faille, 60),
    fill: "#ff3c2a",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => !lache(t) && t > tPoussent,
    anim: (t) => ({
      a:
        0.75 *
        E(t, tPoussent, tLache - 0.2) *
        (0.75 + 0.25 * Math.sin(t * (6 + 10 * E(t, tTord, tLache)))),
    }),
  });
  // --- les ondes qui partent du foyer (seulement sous terre) ---
  const sousTerre = clipbox(-2600, GY, 8000, 1400, "world");
  for (let i = 0; i < 7; i++)
    P({
      into: sousTerre,
      pts: oval(FX, FY, 1010, 1010, 40),
      smooth: true,
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      pad: 40,
      res: 0.5,
      free: `<circle cx="${FX}" cy="${FY}" r="1000" fill="none" stroke="#fff3b8" stroke-width="64"/>`,
      pivot: [FX, FY],
      flow: true,
      show: (t) => (t > tLache && t < tLache + 3 && i < 4) || t > T0 + i * 0.5,
      anim: (t) => {
        const age = t > COUPE.D3 - 1 ? boucle(t - T0 - i * 0.5, 3.5) : t - tLache - i * 0.3;
        return {
          s: Math.max(0.01, (age * V) / 1000),
          a: 0.8 * clamp(1 - age / 3.5) * clamp(age * 4),
        };
      },
    });
  // l'éclat, au foyer
  P({
    pts: starPts(FX, FY, 150, 70, 12, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [FX, FY],
    flow: true,
    show: (t) => (t > tLache - 0.03 && t < tLache + 1.2) || t > COUPE.D3 - 0.5,
    anim: (t) =>
      t > COUPE.D3 - 1
        ? { s: 0.8 + 0.12 * Math.sin(t * 12), r: t * 40 }
        : {
            s: 0.3 + 1.2 * EASES.out(lin(t, tLache - 0.03, tLache + 0.2)),
            r: t * 60,
            a: 1 - E(t, tLache + 0.6, tLache + 1.2),
          },
  });
  // les deux grandes flèches : les plaques se poussent
  for (const [x, y, deg] of [
    [300, 760, 0],
    [1640, 960, 180],
  ])
    P({
      pts: arrowPts(x, y, 340, deg, 70),
      fill: "#e4342b",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tPoussent - 0.3 + (deg ? 0.15 : 0),
      tout: tLache + 0.05,
      to: [deg ? 80 : -80, 0, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ x: (deg ? -1 : 1) * (14 + 10 * E(t, tTord, tLache)) * Math.sin(t * 7) }),
    });
  // --- à la surface : le village, la ferme, la ville au loin ---
  const leve = (t, x) => (x < xf(GY) ? (lache(t) ? -GLISSE : -dep(niveau(t), x, GY)) : 0);
  const pose = (x, fn, o = {}) =>
    group(
      {
        pivot: [x, GY],
        flow: true,
        anim: (t) => ({
          x: x < xf(GY) && lache(t) ? 25 : 0,
          y: leve(t, x) - (o.saut ?? 26) * Math.abs(tremble(t, x)),
          r: (o.penche ?? 5) * tremble(t, x * 1.3),
        }),
      },
      () => fn(x, GY),
    );
  const maisonD = (x, w, h, mur, toit) =>
    pose(x, (X, Y) => {
      P({
        pts: rect(X - w / 2, Y - h, w, h + 6, x, 2),
        fill: mur,
        stock: "fine",
        lift: 5,
        jmp: 0,
        over: (W, H) =>
          `<rect x="${W * 0.14}" y="${H * 0.22}" width="${W * 0.24}" height="${H * 0.26}" fill="#8fd3ff"/><rect x="${W * 0.6}" y="${H * 0.5}" width="${W * 0.24}" height="${H * 0.5}" fill="#8a5a3a"/>`,
      });
      P({
        pts: [
          [X - w / 2 - 14, Y - h + 4],
          [X, Y - h - w * 0.5],
          [X + w / 2 + 14, Y - h + 4],
        ],
        fill: toit,
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    });
  for (const [x, s] of [
    [-260, 0.7],
    [90, 0.6],
    [1420, 0.66],
    [2020, 0.7],
    [2300, 0.56],
    [3180, 0.7],
  ])
    pose(x, (X, Y) => arbre(X, Y + 4, { s, jmp: 0 }), { penche: 4, saut: 8 });
  maisonD(250, 130, 110, "#fbf1dc", "#d9642f");
  maisonD(440, 110, 150, "#f6e3c8", "#b4472a");
  maisonD(620, 140, 100, "#fbf1dc", "#e08a3c");
  // l'église du village
  pose(800, (X, Y) => {
    P({ pts: rect(X - 34, Y - 230, 68, 236), fill: "#f1efe6", stock: "fine", lift: 5, jmp: 0 });
    P({
      pts: [
        [X - 44, Y - 226],
        [X, Y - 330],
        [X + 44, Y - 226],
      ],
      fill: "#5f7782",
      stock: "sugar",
      lift: 7,
      jmp: 0,
    });
    P({ pts: oval(X, Y - 170, 16, 16, 12), smooth: true, fill: "#2b3a44", lift: 2, jmp: 0 });
  });
  // la ferme, de l'autre côté de la faille, et sa barrière
  maisonD(1240, 170, 110, "#d9482f", "#55504a");
  for (let i = 0; i < 7; i++)
    pose(
      900 + i * 44,
      (X, Y) =>
        P({ pts: rect(X - 6, Y - 46, 12, 50), fill: "#fbf4e2", stock: "kraft", lift: 3, jmp: 0 }),
      {
        saut: 14,
        penche: 9,
      },
    );
  maisonD(1700, 120, 96, "#fbf1dc", "#d9642f");
  // la ville, très loin
  maisonD(2460, 120, 170, "#f6e3c8", "#b4472a");
  maisonD(2600, 150, 120, "#fbf1dc", "#d9642f");
  maisonD(2860, 130, 150, "#e9dfc8", "#e08a3c");
  maisonD(3000, 110, 100, "#fbf1dc", "#b4472a");
  pose(2730, (X, Y) => {
    P({
      pts: rect(X - 30, Y - 300, 60, 306),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        `<rect y="${h * 0.3}" width="${w}" height="${h * 0.16}" fill="#d9342b"/><rect y="${h * 0.62}" width="${w}" height="${h * 0.16}" fill="#d9342b"/>`,
    });
    P({
      pts: rrect(X - 40, Y - 350, 80, 56, 12),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 7,
      jmp: 0,
    });
    P({
      pts: [
        [X - 48, Y - 346],
        [X, Y - 400],
        [X + 48, Y - 346],
      ],
      fill: "#d9342b",
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
  });
  // le nounours de la ville lointaine : il sent la secousse, lui aussi
  pose(
    2380,
    (X, Y) =>
      nounours(X, Y + 2, {
        s: 0.42,
        res: 2,
        peur: (t) => Math.abs(tremble(t, 2380)) > 0.05 || (t > D1L && t < COUPE.E1),
        bras: (t) => (Math.abs(tremble(t, 2380)) > 0.05 ? 120 : 14),
      }),
    { saut: 20, penche: 3 },
  );
  // la poussière, le long de la faille
  for (let i = 0; i < 6; i++)
    P({
      pts: blob(xf(GY) - 60 + i * 30, GY - 20, 60, 44, 9, i, 0.16),
      smooth: true,
      fill: "#f3ead8",
      stock: "sugar",
      alpha: 0.9,
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t >= tLache + i * 0.03 && t < tLache + 1.4,
      anim: (t) => {
        const u = lin(t, tLache + i * 0.03, tLache + 1.4);
        return {
          x: (i - 2.5) * 50 * EASES.out(u),
          y: -(60 + (i % 2) * 60) * EASES.out(u),
          s: 0.4 + 1.2 * EASES.out(u),
          a: 1 - u * u,
        };
      },
    });
  // les années qui passent (carton fixe, en haut à droite)
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1500, 50, 330, 190, 16),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 8,
    jmp: 0,
    tin: tAnnees - 0.9,
    tout: tLache + 1.2,
    to: [0, -80, 6],
    snd: false,
  });
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1500, 50, 330, 58, 16),
    fill: "#d9342b",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tAnnees - 0.9,
    tout: tLache + 1.2,
    to: [0, -80, 6],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#fff6e0">années</text>`,
  });
  compteur(
    1590,
    120,
    2,
    (t) => (t > tAnnees - 0.85 && t < tLache + 1.2 ? 80 * E(t, tAnnees - 0.8, tLache - 0.1) : NaN),
    { layer: "fixed", w: 72, h: 106, lift: 10, jmp: 0 },
  );
  onomato("CRAC !", tLache, 250, 110, { size: 160, dur: 1.2, k: 1 });
  letters("?", 2130, 60, { size: 170, tin: tLoin - 0.2, tout: COUPE.E1 + 0.3, n0: 1 });
  label(110, 70, "la roche se tord…", { tin: tTord - 0.1, tout: tJour - 0.1 });
  label(110, 70, "le tremblement de terre", { tin: tTremblement - 0.1, tout: COUPE.A3 - 0.25 });
  label(110, 70, "des montagnes, en des millions d'années", {
    tin: tMontagnes - 0.4,
    tout: D1L - 0.1,
  });
  label(110, 70, "des ondes : plusieurs kilomètres par seconde", {
    tin: tOndes - 0.1,
    tout: COUPE.F1 - 0.25,
  });
}
