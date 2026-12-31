/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor T : l'image de Zoé, dans un cadre de nuages. « Un train, un bateau, puis un autre train… tout ça pour dire aïe ! »
//       Une lettre voyage : un train pêche jusqu'au quai, un bateau rose sur la rivière, un train vert d'eau de l'autre côté. =====
{
  const S = set(
    "T",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.3 },
  );
  const T0 = COUPE.VOYAGE,
    T1 = COUPE.RACCOURCI,
    tTrain = cue("d-5", "train"),
    tBateau = cue("d-5", "bateau"),
    tAutre = cue("d-5", "autre"),
    tTout = cue("d-5", "Tout"),
    tAie = cue("d-5", "aïe"),
    SOL = 760, // les rails
    EAU = 800,
    RIVE1 = 700,
    RIVE2 = 1240;
  // ---------- le ciel, les collines ----------
  P({
    pts: rect(-300, -300, 2600, 1500),
    fill: "#cfe9f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 160, 900, 520, "#fff6dc", { a: 0.6 });
  cloud(500, 250, 200, { lift: 2, drift: 12, wrap: 2400 });
  cloud(1500, 320, 150, { lift: 2, drift: 8, wrap: 2400 });
  P({
    pts: band(-300, 2300, 600, 1100, 4, 50, 260),
    smooth: true,
    fill: "#b6d99a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // ---------- la rivière, entre les deux rives ----------
  P({
    pts: rect(RIVE1 - 40, EAU, RIVE2 - RIVE1 + 80, 500, 2, 0),
    fill: "#5aa3d0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pad: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".3"/>`,
  });
  for (let k = 0; k < 6; k++)
    P({
      pts: rrect(RIVE1 + 20 + k * 90, EAU + 30 + (k % 3) * 46, 90, 9, 4, 2),
      fill: "#dff3fb",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      alpha: 0.7,
      flow: true,
      anim: (t) => ({ x: 26 * Math.sin(t * 1.4 + k) }),
    });
  // les deux rives : la terre, l'herbe, les rails
  for (const [x0, x1] of [
    [-300, RIVE1],
    [RIVE2, 2300],
  ]) {
    P({
      pts: rect(x0, SOL + 14, x1 - x0, 500, 3, 0),
      fill: "#c9a46a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      pad: 0,
      res: 0.8,
    });
    P({
      pts: rect(x0, SOL + 4, x1 - x0, 30, 3, 2),
      fill: "#7fc46a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 0.8,
    });
    P({
      pts: rect(x0, SOL - 8, x1 - x0, 12, 3, 1),
      fill: "#6a6a78",
      stock: "none",
      lift: 3,
      jmp: 0,
      res: 0.8,
      over: (w, h) =>
        Array.from(
          { length: Math.floor(w / 50) },
          (_, k) =>
            `<rect x="${k * 50 + 10}" y="${h * 0.5}" width="24" height="${h}" fill="#8a5a2c"/>`,
        ).join(""),
    });
  }
  // les deux quais et leurs pontons
  for (const [x, d] of [
    [RIVE1, 1],
    [RIVE2, -1],
  ])
    P({
      pts: rect(x - (d > 0 ? 30 : 110), EAU - 22, 140, 26, 3, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
  // une petite gare sur chaque rive
  [
    [300, NEUR, NEUR3],
    [1700, RECV, RECV2],
  ].forEach(([x, c, c2]) => {
    P({
      pts: rect(x - 120, SOL - 330, 240, 200, 3, 3),
      fill: "#fbf6e6",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: [
        [x - 160, SOL - 320],
        [x, SOL - 430],
        [x + 160, SOL - 320],
      ],
      fill: c2,
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    P({ pts: rrect(x - 30, SOL - 250, 60, 120, 28, 4), fill: c, stock: "sugar", lift: 3, jmp: 0 });
    for (const dx of [-80, 80])
      P({
        pts: rect(x + dx - 22, SOL - 270, 44, 50, 2, 2),
        fill: "#a8d5ee",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
  });
  // quelques arbres
  for (const x of [60, 560, 1420, 1980]) {
    P({
      pts: rect(x - 12, SOL - 220, 24, 226, x, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: blob(x, SOL - 280, 86, 100, 12, x, 0.12),
      smooth: true,
      fill: "#5fa85a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      pivot: [x, SOL - 200],
      flow: true,
      anim: (t) => ({ r: 1.6 * Math.sin(t * 1.3 + x) }),
    });
  }
  // ---------- les trois véhicules ----------
  // un train : la locomotive et un wagon plat ; (x, y) = l'avant de la locomotive, au niveau des rails
  const train = (c, c2, anim, show) =>
    group({ pivot: [0, SOL], flow: true, anim, show }, () => {
      // le wagon plat (c'est lui qui porte la lettre)
      P({ pts: rrect(-420, SOL - 70, 200, 44, 10, 3), fill: c2, stock: "sugar", lift: 5, jmp: 0 });
      P({
        pts: rect(-224, SOL - 46, 30, 10, 2, 1),
        fill: "#3a3a44",
        stock: "none",
        lift: 2,
        jmp: 0,
      });
      // la locomotive
      P({ pts: rrect(-200, SOL - 150, 200, 124, 22, 4), fill: c, stock: "sugar", lift: 6, jmp: 0 });
      P({
        pts: rrect(-200, SOL - 240, 96, 110, 16, 3),
        fill: c2,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<rect x="${w * 0.2}" y="${h * 0.2}" width="${w * 0.6}" height="${h * 0.42}" rx="8" fill="#dff3fb"/>`,
      });
      P({
        pts: rrect(-70, SOL - 210, 44, 70, 8, 3),
        fill: "#3a3a44",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      // les roues, qui tournent avec le train
      for (const dx of [-380, -260, -160, -50])
        P({
          pts: oval(dx, SOL - 30, 30, 30, 16),
          smooth: true,
          fill: "#3a3a44",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          pivot: [dx, SOL - 30],
          flow: true,
          anim: (t) => ({ r: (anim(t).x / 30) * 57.3 }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#c9ced6"/><path d="M${w / 2} ${h * 0.14}V${h * 0.86}" stroke="#c9ced6" stroke-width="5"/>`,
        });
    });
  // 1) le train pêche arrive de la gauche jusqu'au quai
  const x1 = (t) =>
      kf(t, [
        [T0 - 0.2, -200],
        [tTrain + 0.55, RIVE1 - 20, "out"],
      ]),
    // 2) le bateau rose traverse
    xb = (t) =>
      kf(t, [
        [tBateau - 0.1, RIVE1 + 110],
        [tAutre - 0.1, RIVE2 - 110, "io"],
      ]),
    // 3) le train vert d'eau repart vers la droite
    x2 = (t) =>
      kf(t, [
        [tAutre + 0.45, RIVE2 + 440],
        [tTout + 0.9, 2700, "in"],
      ]);
  train(NEUR, NEUR3, (t) => ({ x: x1(t), y: 2 * Math.sin(t * 30) * (t < tTrain + 0.5 ? 1 : 0) }));
  train(
    RECV,
    RECV2,
    (t) => ({ x: x2(t), y: 2 * Math.sin(t * 30) * (t > tAutre + 0.45 ? 1 : 0) }),
    (t) => t < tTout + 1.2,
  );
  // la fumée des locomotives
  for (let k = 0; k < 8; k++) {
    const qui = k % 2,
      ph = k * 0.23;
    P({
      pts: blob(0, SOL - 250, 26, 22, 9, k, 0.2),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 3,
      jmp: 0,
      alpha: 0.85,
      pivot: [0, SOL - 250],
      flow: true,
      show: (t) => (qui ? t > tAutre + 0.45 && t < tTout + 1.2 : t < tTrain + 0.6),
      anim: (t) => {
        const u = (((t * 1.3 + ph) % 1) + 1) % 1;
        return {
          x: (qui ? x2(t) : x1(t)) - 48 - (qui ? 1 : 1) * 60 * u,
          y: -110 * u,
          s: 0.6 + 1.2 * u,
          a: 1 - u,
        };
      },
    });
  }
  // le bateau : une coque rose, un petit mât, un fanion
  group(
    {
      pivot: [0, EAU],
      flow: true,
      anim: (t) => ({ x: xb(t), y: 6 * Math.sin(t * 5), r: 3 * Math.sin(t * 3.4) }),
    },
    () => {
      P({
        pts: rect(-6, EAU - 150, 12, 130, 2, 1),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [6, EAU - 150],
          [80, EAU - 124],
          [6, EAU - 100],
        ],
        fill: "#ff7fa6",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [-120, EAU - 44],
          [120, EAU - 44],
          [84, EAU + 26],
          [-84, EAU + 26],
        ],
        smooth: false,
        fill: "#ff8fb0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) => `<rect y="${h * 0.3}" width="${w}" height="10" fill="#fff" opacity=".5"/>`,
      });
    },
  );
  // ---------- la lettre : elle passe du train au bateau, du bateau au train ----------
  const lx = (t) =>
      t < tBateau - 0.1
        ? lerp(x1(t) - 320, RIVE1 + 110, E(t, tBateau - 0.45, tBateau - 0.1))
        : t < tAutre - 0.1
          ? xb(t)
          : lerp(RIVE2 - 110, x2(t) - 320, E(t, tAutre - 0.1, tAutre + 0.3)),
    saut = (t) =>
      170 * Math.sin(Math.PI * lin(t, tBateau - 0.45, tBateau - 0.1)) +
      170 * Math.sin(Math.PI * lin(t, tAutre - 0.1, tAutre + 0.3)),
    ly = (t) =>
      (t > tBateau - 0.1 && t < tAutre - 0.1 ? EAU - 44 + 6 * Math.sin(t * 5) : SOL - 70) - saut(t);
  P({
    pts: rect(-62, -84, 124, 84, 3, 2),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    anim: (t) => ({
      x: lx(t),
      y: ly(t),
      r:
        200 * lin(t, tBateau - 0.45, tBateau - 0.1) * (t < tBateau - 0.1 ? 1 : 0) +
        200 * lin(t, tAutre - 0.1, tAutre + 0.3) * (t > tAutre - 0.1 && t < tAutre + 0.3 ? 1 : 0) +
        4 * Math.sin(t * 6),
      s: 1 + 0.5 * E(t, tAie - 0.25, tAie) * 0,
    }),
    over: (w, h) =>
      `<path d="M3 3L${w / 2} ${h * 0.5}L${w - 3} 3" stroke="#c9b98a" stroke-width="4" fill="none"/><text x="${w / 2}" y="${h * 0.88}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${ROUGE}">AÏE</text>`,
  });
  sfx(T0, "tchou", 0.3);
  sfx(tBateau - 0.4, "boing", 0.22);
  sfx(tBateau, "plouf", 0.2);
  sfx(tAutre - 0.05, "boing", 0.22);
  sfx(tAutre + 0.5, "tchou", 0.3);
  // « tout ça pour dire aïe ! » : la lettre arrive… et le mot éclate
  onomato("AÏE !", tAie - 0.1, 760, 230, { size: 140, dur: 0.9 });
  sfx(tAie - 0.1, "pop-gros", 0.3);
  // les trois étapes, rappelées en haut : trois petites pastilles numérotées qui s'allument
  [
    [tTrain - 0.15, 560, NEUR],
    [tBateau - 0.15, 960, "#ff8fb0"],
    [tAutre - 0.15, 1360, RECV],
  ].forEach(([t0, x, c], k) =>
    P({
      layer: "hud",
      res: 1,
      pts: oval(x, 262, 62, 62, 20),
      smooth: true,
      fill: c,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: t0,
      tout: tAie - 0.2,
      from: [0, -80, k % 2 ? 14 : -14],
      to: [0, -80, 0],
      snd: "pop",
      flow: true,
      anim: (t) => ({ s: 1 + 0.12 * Math.max(0, wob(t, t0 + 0.1, 3, 5)) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="${INK}">${k + 1}</text>`,
    }),
  );
  cadreNuages();
  S.cam = camKeys([
    [T0 - 0.3, { x: 620, y: 600, z: 1.3 }],
    [tBateau - 0.3, { x: 700, y: 610, z: 1.36 }, "lin"],
    [tAutre - 0.2, { x: 1160, y: 620, z: 1.36 }, "io"],
    [tTout, { x: 1420, y: 600, z: 1.2 }, "io"],
    [tAie, { x: 1000, y: 540, z: 1.0 }, "io"],
    [T1 + 0.3, { x: 990, y: 540, z: 1.04 }, "lin"],
  ]);
  S.jump = jumpAt([[tAie - 0.08, 0.4]]);
  S.ones = (t) => t > T0 && t < T1 + 0.5;
}
