/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : le « pop » au ralenti, sur une scène sombre. La coque craque, la vapeur jaillit, l'amidon gonfle
// comme une mousse puis durcit ; on compare la taille (× 40) ; puis on rejoue le « pop » pour écouter d'où vient le bruit.
{
  const S = set("D", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2.8],
  ]);
  const D0 = T("d"),
    tDegres = cue("d-1", "degrés"),
    tCraque = cue("d-1", "craque"),
    tJaillit = cue("d-2", "jaillit"),
    tAmidon = cue("d-2", "l'amidon"),
    tGonfle = cue("d-2", "gonfle"),
    tMousse = cue("d-2", "mousse"),
    tRefroidit = cue("d-2", "refroidit"),
    tDurcit = cue("d-2", "durcit"),
    tRetourne = cue("d-3", "retourne"),
    tChaussette = cue("d-3", "chaussette"),
    tExact = cue("d-4", "Exactement"),
    tQuarante = cue("d-4", "quarante"),
    tGros = cue("d-4", "gros"),
    tSaladier = cue("d-5", "saladier"),
    tDeborde = cue("d-5", "déborde"),
    E0 = T("e"),
    tVapeur = cue("e-2", "vapeur"),
    tCoup = cue("e-2", "coup"),
    tDebouche = cue("e-2", "débouche"),
    tBouteille = cue("e-2", "bouteille"),
    E3 = cue("e-3", "Et") - 0.3;
  const CX = 960,
    CY = 610,
    SC = 4.2;
  S.jump = jumpAt([
    [tCraque, 0.45],
    [tJaillit, 0.9],
    [tDurcit, 0.25],
    [tCoup, 0.9],
    [tBouteille, 0.4],
  ]);
  S.ones = (t) =>
    (t > tCraque - 0.1 && t < tCraque + 0.6) ||
    (t > tJaillit - 0.1 && t < tJaillit + 1.2) ||
    (t > tCoup - 0.2 && t < tCoup + 0.8) ||
    (t > tBouteille - 0.1 && t < tBouteille + 0.6) ||
    (t > tChaussette - 0.4 && t < tChaussette + 0.3);
  sfx(tCraque, "craque", 0.6);
  sfx(tCraque + 0.3, "sifflet", 0.25);
  sfx(tJaillit, "pop-gros", 0.75);
  sfx(tJaillit + 0.05, "souffle", 0.4);
  sfx(tDurcit, "craque", 0.3);
  sfx(tCoup, "pop-gros", 0.75);
  sfx(tBouteille, "pop", 0.6);
  S.cam = camKeys([
    [D0, { x: 960, y: 590, z: 1.12 }],
    [tDegres, { x: 930, y: 590, z: 1.24 }, "lin"],
    [tCraque - 0.05, { x: 940, y: 595, z: 1.3 }, "lin"],
    [tCraque + 0.15, { x: 960, y: 600, z: 1.72 }, "out"],
    [tJaillit - 0.1, { x: 960, y: 600, z: 1.9 }, "lin"],
    [tJaillit + 0.5, { x: 960, y: 560, z: 1.16 }, "out"],
    [tMousse, { x: 960, y: 550, z: 1.04 }, "lin"],
    [tRefroidit, { x: 960, y: 540, z: 1.16 }],
    [tDurcit + 0.6, { x: 960, y: 540, z: 1.22 }, "lin"],
    [tRetourne, { x: 800, y: 540, z: 1.06 }],
    [tExact, { x: 795, y: 540, z: 1.1 }, "lin"],
    [tQuarante - 0.2, { x: 1100, y: 560, z: 1.0 }],
    [tSaladier - 0.5, { x: 1105, y: 562, z: 1.04 }, "lin"],
    [tSaladier, { x: 960, y: 620, z: 1.0 }],
    [E0, { x: 960, y: 625, z: 1.05 }, "lin"],
    [E0 + 0.6, { x: 960, y: 600, z: 1.3 }],
    [tCoup - 0.1, { x: 960, y: 600, z: 1.62 }, "lin"],
    [tCoup + 0.3, { x: 960, y: 560, z: 1.14 }, "out"],
    [tDebouche - 0.2, { x: 965, y: 555, z: 1.18 }, "lin"],
    [tDebouche + 0.5, { x: 1200, y: 540, z: 1.22 }],
    [E3, { x: 1210, y: 540, z: 1.28 }, "lin"],
  ]);
  // --- la scène sombre, le projecteur ---
  board("board", "#1a1f36", "sugar");
  P({
    layer: "board",
    pts: [
      [760, -500],
      [1160, -500],
      [1700, 1000],
      [220, 1000],
    ],
    fill: "#fff3c4",
    alpha: 0.1,
    lift: 0,
    res: 0.5,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(960, 900, 900, 150, 40),
    smooth: true,
    fill: "#2c3355",
    stock: "sugar",
    lift: 0,
    res: 1,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(960, 900, 560, 84, 40),
    smooth: true,
    fill: "#fff3c4",
    alpha: 0.14,
    lift: 0,
    res: 1,
    jmp: 0,
  });
  for (const [x, c] of [
    [-260, "#7a2c45"],
    [2180, "#7a2c45"],
  ])
    P({
      layer: "board",
      pts: rect(x - 260, -500, 520, 1700, 2, 4),
      fill: c,
      stock: "sugar",
      lift: 10,
      res: 1,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 6 },
          (_, i) =>
            `<rect x="${i * 90 + 30}" y="0" width="26" height="${h}" fill="#5a1f33" opacity=".7"/>`,
        ).join(""),
    });
  // --- le grain n° 1 : il tremble, se fissure, puis éclate au ralenti ---
  const tension = (t) => lin(t, D0, tCraque) * 0.4 + lin(t, tCraque, tJaillit) * 0.6;
  const k1 = (t) => t < tJaillit + 0.07;
  group(
    {
      pivot: [CX, CY],
      show: k1,
      anim: (t) => ({
        r: 2.4 * Math.sin(t * 46) * tension(t),
        x: 3 * Math.sin(t * 61) * tension(t),
        s: 1 + 0.07 * lin(t, tCraque, tJaillit) + 0.05 * wob(t, tCraque, 4, 5),
      }),
    },
    () => {
      mais(CX, CY, { s: SC, jmp: 0.5, lift: 10 });
      // les fissures
      [
        [
          [-90, -150],
          [-30, -70],
          [-84, -10],
          [-20, 70],
          [-60, 130],
        ],
        [
          [70, -170],
          [30, -90],
          [86, -30],
          [50, 40],
        ],
        [
          [10, 60],
          [60, 110],
          [30, 170],
        ],
      ].forEach((pts, k) =>
        P({
          pts: strip(
            pts.map(([dx, dy]) => [CX + dx, CY + dy]),
            11,
            4,
          ),
          fill: "#5a3410",
          lift: 0,
          jmp: 0.5,
          flow: true,
          show: (t) => t > tCraque + k * 0.1,
        }),
      );
    },
  );
  // la vapeur qui fuse des fissures, avant l'éclatement
  [
    [-90, -150, -30],
    [70, -170, 24],
    [-84, -10, -70],
  ].forEach(([dx, dy, ang], k) =>
    [0, 1].forEach((v) =>
      P({
        pts: strip(
          curve(
            [
              [CX + dx, CY + dy],
              [CX + dx + (v ? 14 : -10), CY + dy - 60],
              [CX + dx + (v ? -8 : 16), CY + dy - 120],
            ],
            5,
          ),
          16,
          4,
        ),
        smooth: true,
        fill: "#ffffff",
        alpha: 0.8,
        lift: 2,
        rot: ang,
        pivot: [CX + dx, CY + dy],
        jmp: 0,
        show: (t, st) =>
          t > tCraque + 0.25 + k * 0.2 && t < tJaillit && Math.floor(st / 2 + k) % 2 === v,
      }),
    ),
  );
  // les jets de vapeur de l'éclatement
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    P({
      pts: [
        [0, -16],
        [230, -5],
        [230, 5],
        [0, 16],
      ],
      fill: "#ffffff",
      alpha: 0.85,
      lift: 0,
      pivot: [0, 0],
      rot: (a * 180) / Math.PI,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const hit = [tJaillit, tCoup].find((h) => t >= h && t < h + 0.6);
        if (hit == null) return { o: 0 };
        const u = (t - hit) / 0.6;
        return {
          x: CX + Math.cos(a) * (120 + 340 * u),
          y: CY + Math.sin(a) * (120 + 340 * u),
          sx: 0.3 + 1.2 * Math.sin(Math.PI * u),
          a: 1 - u,
        };
      },
    });
  }
  // les morceaux de coque qui s'écartent
  [
    [-1, -0.6, -160],
    [1, -0.7, 140],
    [0.2, 1, 60],
  ].forEach(([vx, vy, rr], k) =>
    P({
      pts: [
        [CX - 90 + k * 60, CY - 60 + k * 30],
        [CX + 10 + k * 60, CY - 90 + k * 30],
        [CX + 30 + k * 60, CY + 10 + k * 30],
        [CX - 70 + k * 60, CY + 30 + k * 30],
      ],
      smooth: true,
      fill: "#e0992a",
      stock: "kraft",
      lift: 8,
      jmp: 0,
      flow: true,
      pivot: [CX - 30 + k * 60, CY - 30 + k * 30],
      anim: (t) => {
        if (t < tJaillit + 0.03) return { o: 0 };
        const u = EASES.out(lin(t, tJaillit + 0.03, tJaillit + 2.6));
        if (t > E0 + 0.1) return { o: 0 };
        return { x: vx * 430 * u, y: vy * 300 * u + 260 * u * u, r: rr * u * 2 };
      },
    }),
  );
  // --- la mousse d'amidon : des bosses qui sortent l'une après l'autre (jaune et molle, puis blanche et dure) ---
  // [dx, dy, rx, ry, retard]
  const LOBES = [
    [0, 10, 150, 130, 0],
    [-130, -70, 120, 105, 0.35],
    [120, -90, 125, 110, 0.7],
    [150, 70, 115, 100, 1.05],
    [-150, 90, 120, 100, 1.4],
    [-10, -190, 115, 95, 1.75],
    [-250, -10, 95, 85, 2.1],
    [250, -20, 100, 90, 2.4],
    [20, 190, 120, 90, 2.7],
    [-130, -210, 80, 70, 3.0],
    [150, -220, 78, 68, 3.2],
  ];
  const pc1 = (t) => t >= tJaillit && t < E0 + 0.35;
  group(
    {
      pivot: [CX, CY + 250],
      show: pc1,
      anim: (t) => {
        const out = EASES.in(lin(t, E0 - 0.1, E0 + 0.35));
        return {
          y: -40 * EASES.out(lin(t, tJaillit, tMousse)) + 1200 * out,
          s: 1 + 0.03 * wob(t, tDurcit, 5, 6),
          r: 30 * out,
        };
      },
    },
    () => {
      LOBES.forEach(([dx, dy, rx, ry, d], i) => {
        const t0 = tJaillit + 0.05 + d;
        for (const hard of [false, true])
          P({
            pts: blob(CX + dx, CY + dy, rx, ry, 12, i * 5 + 3, 0.13),
            smooth: true,
            fill: hard ? (i % 3 ? "#fffdf4" : "#f6eccb") : i % 3 ? "#fbe7a8" : "#f6d98a",
            stock: "sugar",
            lift: hard ? 0 : 6,
            jmp: 0.5,
            flow: true,
            pivot: [CX + dx * 0.4, CY + dy * 0.4],
            anim: (t) => {
              if (t < t0) return { o: 0 };
              const g = EASES.out(lin(t, t0, t0 + 0.55)),
                cold = lin(t, tDurcit - 0.15, tDurcit + 0.25);
              return {
                s:
                  g *
                  (1 + 0.16 * Math.max(0, wob(t, t0 + 0.5, 3, 5))) *
                  (hard ? 1 : 1 + 0.02 * Math.sin(t * 5 + i) * (1 - cold)),
                a: hard ? cold : 1,
              };
            },
            show: hard ? (t) => t > tDurcit - 0.15 : undefined,
          });
        sfx(t0, "pop", 0.16);
      });
      // un reste de coque, au milieu
      P({
        pts: [
          [CX - 50, CY + 20],
          [CX + 60, CY - 10],
          [CX + 30, CY + 70],
          [CX - 30, CY + 60],
        ],
        smooth: true,
        fill: "#c98a1c",
        stock: "kraft",
        lift: 2,
        jmp: 0.5,
        show: (t) => t > tJaillit + 0.4,
      });
    },
  );
  // les petits éclats du froid quand la mousse durcit
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * TAU;
    P({
      pts: starPts(CX + Math.cos(a) * 330, CY + Math.sin(a) * 280, 26, 9, 4, i),
      fill: "#d8f3ff",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tRefroidit - 0.1 + i * 0.12 && t < tDurcit + 0.7,
      anim: (t) => ({ s: 0.6 + 0.6 * Math.abs(Math.sin(t * 6 + i)), r: t * 60 }),
    });
  }
  // --- la fiche de la chaussette qu'on retourne ---
  {
    const X = 90,
      Ys = 300;
    const g = {
      tin: tRetourne - 0.4,
      tout: tQuarante - 0.5,
      from: [0, -620, -10],
      to: [-560, 0, -30],
      jmp: 0.3,
    };
    const flip = (t) => lin(t, tChaussette - 0.25, tChaussette + 0.15); // 0 → 1 : on la retourne
    const sock = [
      [X + 150, Ys + 60],
      [X + 250, Ys + 60],
      [X + 250, Ys + 250],
      [X + 330, Ys + 300],
      [X + 330, Ys + 370],
      [X + 190, Ys + 370],
      [X + 150, Ys + 320],
    ];
    group(
      { pivot: [X + 210, Ys], anim: (t) => ({ r: -3 + 5 * wob(t, tRetourne - 0.1, 2.4, 3) }) },
      () => {
        P({ ...g, snd: "whoosh", pts: rect(X, Ys, 420, 440, 3, 4), fill: "#fdf6d8", lift: 18 });
        for (const inside of [false, true])
          P({
            ...g,
            snd: false,
            pts: sock,
            smooth: true,
            fill: inside ? "#f3ead2" : "#e4572e",
            stock: "sugar",
            lift: 5,
            pivot: [X + 220, Ys + 220],
            flow: true,
            show: (t) => flip(t) > 0.5 === inside,
            anim: (t) => ({
              sx: Math.max(0.06, Math.abs(1 - 2 * flip(t))),
              r: 8 * wob(t, tChaussette + 0.15, 3, 4),
            }),
            extra: inside
              ? (w, h) =>
                  `<path d="M10 20H${w}M10 60H${w}M10 100H${w}" stroke="#c9b98a" stroke-width="4" stroke-dasharray="10 8"/>`
              : (w, h) =>
                  Array.from(
                    { length: 6 },
                    (_, i) =>
                      `<rect x="0" y="${i * 56 + 10}" width="${w}" height="24" fill="#fff6e0"/>`,
                  ).join(""),
          });
        tapeG(X + 150, Ys - 18, 3, g);
      },
    );
  }
  // --- × 40 : le grain du départ, à côté de son pop-corn ---
  mais(1500, 800, {
    s: 1.6,
    jmp: 0.5,
    lift: 8,
    tin: tQuarante - 0.5,
    tout: tSaladier - 0.3,
    from: [300, 0, 60],
    to: [300, 0, 60],
    snd: "tic",
  });
  letters("× 40", 1400, 360, {
    size: 170,
    tin: tQuarante,
    tout: tSaladier - 0.35,
    to: [200, -200, 30],
    dt: 0.06,
    shift: 2,
    snd: "pop",
    jmp: 0.5,
    from: [0, -200, 30],
  });
  // --- le saladier qui déborde ---
  group(
    {
      pivot: [960, 1100],
      anim: (t) => {
        if (t < tSaladier - 0.45 || t > E0 + 0.5) return { o: 0 };
        const u = EASES.out(lin(t, tSaladier - 0.45, tSaladier - 0.05)),
          out = EASES.in(lin(t, E0 - 0.05, E0 + 0.45));
        return { y: 700 * (1 - u) + 800 * out, r: 3 * wob(t, tSaladier - 0.05, 3, 4) };
      },
    },
    () => {
      for (let i = 0; i < 16; i++) {
        const px = 520 + ((i * 131) % 880),
          py = 720 - (i % 4) * 44 - (Math.abs(px - 960) < 300 ? 40 : 0);
        group(
          {
            pivot: [px, py],
            flow: true,
            anim: (t) => {
              const t0 = tSaladier + 0.1 + i * 0.07;
              if (t < t0) return { o: 0 };
              const g = EASES.out(lin(t, t0, t0 + 0.2));
              // ceux du bord tombent quand ça déborde
              const fall =
                i % 5 === 0
                  ? EASES.in(lin(t, tDeborde + (i % 3) * 0.15, tDeborde + 0.9 + (i % 3) * 0.15))
                  : 0;
              return {
                s: g * (1 + 0.2 * Math.max(0, wob(t, t0 + 0.2, 4, 6))),
                x: (px < 960 ? -1 : 1) * 260 * fall,
                y: 520 * fall * fall - 120 * fall,
                r: 200 * fall,
              };
            },
          },
          () => popcorn(px, py, { s: 1.5, seed: i + 20, jmp: 0.6 }),
        );
      }
      P({
        pts: [
          [420, 760],
          [1500, 760],
          [1380, 1100],
          [540, 1100],
        ],
        smooth: false,
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 12,
        jmp: 0.4,
        extra: (w, h) => `<rect x="0" y="40" width="${w}" height="34" fill="#f2b134"/>`,
      });
      P({ pts: rrect(390, 736, 1140, 50, 24), fill: "#3d86aa", stock: "sugar", lift: 4, jmp: 0.4 });
    },
  );
  sfx(tSaladier - 0.45, "whoosh", 0.3);
  // --- le grain n° 2 : on rejoue le « pop », à vitesse normale, pour écouter ---
  group(
    {
      pivot: [CX, CY],
      show: (t) => t > E0 + 0.45 && t < tCoup + 0.05,
      anim: (t) => ({
        s: EASES.out(lin(t, E0 + 0.45, E0 + 0.7)) * (1 + 0.08 * lin(t, tVapeur, tCoup)),
        r: 3 * Math.sin(t * 50) * lin(t, tVapeur - 0.5, tCoup),
      }),
    },
    () => mais(CX, CY, { s: SC * 0.8, jmp: 0.5, lift: 10 }),
  );
  group(
    {
      pivot: [CX, CY],
      show: (t) => t >= tCoup,
      anim: (t) => ({
        s:
          3.4 *
          EASES.out(lin(t, tCoup, tCoup + 0.16)) *
          (1 + 0.12 * Math.max(0, wob(t, tCoup + 0.16, 4, 5))),
        y: -60 * Math.max(0, wob(t, tCoup, 1.5, 3)),
        r: 20 * wob(t, tCoup, 2, 3),
      }),
    },
    () => popcorn(CX, CY, { s: 1.5, seed: 9, jmp: 0.5, lift: 8 }),
  );
  // l'onde du « pop » : des anneaux qui s'élargissent
  [0, 1, 2].forEach((k) =>
    P({
      pts: oval(CX, CY, 200, 200, 30),
      fill: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [CX, CY],
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 8}" fill="none" stroke="#e8f4ff" stroke-width="10" opacity=".8"/>`,
      anim: (t) => {
        const u = lin(t, tCoup + k * 0.1, tCoup + k * 0.1 + 0.8);
        return u <= 0 || u >= 1 ? { o: 0 } : { s: 0.6 + 3.4 * u, a: 1 - u };
      },
    }),
  );
  // --- la fiche de la bouteille qu'on débouche ---
  {
    const X = 1500,
      Yb = 240;
    const g = { tin: tDebouche - 0.3, from: [0, -620, 10], jmp: 0.3 };
    group(
      {
        pivot: [X + 190, Yb],
        anim: (t) => ({ r: 3 + 5 * wob(t, tDebouche, 2.4, 3) + 4 * wob(t, tBouteille, 4, 5) }),
      },
      () => {
        P({ ...g, snd: "whoosh", pts: rect(X, Yb, 380, 560, 3, 4), fill: "#fdf6d8", lift: 18 });
        P({
          ...g,
          snd: false,
          pts: [
            [X + 160, Yb + 170],
            [X + 220, Yb + 170],
            [X + 224, Yb + 270],
            [X + 270, Yb + 330],
            [X + 270, Yb + 520],
            [X + 110, Yb + 520],
            [X + 110, Yb + 330],
            [X + 156, Yb + 270],
          ],
          fill: "#3a9d6e",
          stock: "sugar",
          lift: 5,
        });
        P({
          ...g,
          snd: false,
          pts: rect(X + 112, Yb + 380, 156, 90, 2, 2),
          fill: "#fdf6d8",
          lift: 1,
          extra: newsprint,
        });
        // le bouchon saute
        P({
          ...g,
          snd: false,
          pts: rrect(X + 164, Yb + 124, 52, 56, 12),
          fill: "#b98a55",
          stock: "kraft",
          lift: 6,
          flow: true,
          anim: (t) => {
            const u = lin(t, tBouteille, tBouteille + 0.7);
            return u <= 0
              ? { y: -6 * lin(t, tBouteille - 0.5, tBouteille) }
              : { x: 120 * u, y: -420 * u + 380 * u * u, r: 500 * u };
          },
        });
        // la mousse qui jaillit
        [0, 1, 2].forEach((k) =>
          P({
            ...g,
            snd: false,
            pts: blob(X + 190 + (k - 1) * 30, Yb + 130 - k * 26, 30 + k * 8, 24 + k * 6, 8, k, 0.2),
            smooth: true,
            fill: "#ffffff",
            lift: 3,
            show: (t, st) => t > tBouteille && t < tBouteille + 1.2 && Math.floor(st / 2) % 3 === k,
          }),
        );
        tapeG(X + 130, Yb - 18, -3, g);
      },
    );
  }
  onomato("POP !", tJaillit, 1150, 130, { size: 190, k: 1, dur: 1.6 });
  onomato("POP !", tCoup, 1120, 150, { size: 170, k: 3, dur: 1.1 });
  // devant, flou : deux têtes de spectateurs
  P({
    layer: "front",
    pts: oval(260, 1130, 210, 190, 24),
    smooth: true,
    fill: "#0e1224",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(1700, 1160, 230, 200, 24),
    smooth: true,
    fill: "#0e1224",
    lift: 0,
    jmp: 0,
  });
  // --- étiquettes ---
  label(250, 190, "180 degrés !", {
    tin: tDegres - 0.2,
    tout: tCraque - 0.3,
    fs: 62,
    fill: "#ffd9d0",
  });
  label(250, 860, "la vapeur jaillit", {
    tin: tJaillit + 0.4,
    tout: tAmidon - 0.2,
    fs: 56,
    fill: "#e8f4ff",
  });
  label(220, 860, "l'amidon gonfle comme une mousse", {
    tin: tGonfle - 0.3,
    tout: tRefroidit - 0.4,
    fs: 50,
    rot: 2,
  });
  label(250, 860, "il refroidit : il durcit", {
    tin: tRefroidit + 0.3,
    tout: tRetourne - 0.5,
    fs: 54,
    rot: -3,
    fill: "#d8f3ff",
  });
  label(1090, 860, "quarante fois plus gros", {
    tin: tQuarante + 0.5,
    tout: tSaladier - 0.4,
    fs: 54,
    rot: 2,
  });
  label(250, 860, "la vapeur s'échappe d'un coup", {
    tin: tCoup + 0.3,
    tout: E3 - 0.05,
    fs: 52,
    rot: -2,
    fill: "#e8f4ff",
  });
}
