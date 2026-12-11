/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : la longue chute du flocon. Trois endroits :
//   1) la descente à travers quatre couches d'air (froid, doux, sec, humide) : à chaque couche, les branches poussent ;
//   2) trois flocons, trois chemins, trois dessins ; 3) deux flocons presque pareils, comparés à la loupe.
// contour d'une goutte (pointe en haut), centrée sur (x, y)
const gouttePts = (x, y, r) => [
  [x, y - r * 1.7],
  ...Array.from({ length: 11 }, (_, i) => [
    x + r * Math.cos(((-40 + i * 26) * Math.PI) / 180),
    y + r * Math.sin(((-40 + i * 26) * Math.PI) / 180),
  ]),
];
// un anneau (cercle épais) autour de (x, y)
const anneau = (x, y, r, w) =>
  strip(
    Array.from({ length: 33 }, (_, i) => [
      x + r * Math.cos((i / 32) * TAU),
      y + r * Math.sin((i / 32) * TAU),
    ]),
    w,
  );
{
  const S = set("F", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const D0 = T("d"),
    tTombe = cue("d-1", "tombe"),
    tHeure = cue("d-1", "heure"),
    tFroid = cue("d-1", "froid"),
    tDoux = cue("d-1", "doux"),
    tSec = cue("d-1", "sec"),
    tHumide = cue("d-1", "humide"),
    tChaque = cue("d-1", "chaque"),
    tAutrement = cue("d-1", "autrement"),
    D2 = cue("d-2") - 0.25,
    tChemin = cue("d-2", "chemin"),
    tDessin = cue("d-2", "dessin"),
    D2b = cue("d-2", "trouver") - 0.5,
    tPareils = cue("d-2", "pareils"),
    tImpossible = cue("d-2", "impossible"),
    D3 = cue("d-3") - 0.25,
    tRaconte = cue("d-3", "raconte"),
    tVoyage = cue("d-3", "voyage"),
    D4 = cue("d-4") - 0.25;
  // ===== 1) la descente =====
  const COUCHES = [
      // [haut, couleur, instant]
      [1150, "#1b3a78", tFroid],
      [1850, "#7a62a8", tDoux],
      [2550, "#52709a", tSec],
      [3250, "#237a94", tHumide],
    ],
    milieu = (k) => COUCHES[k][0] + 350,
    fy = (t) =>
      kf(t, [
        [D0, 330],
        [tTombe, 470, "in"],
        [tFroid - 0.45, 1080, "lin"],
        [tFroid + 0.1, milieu(0), "lin"],
        [tDoux + 0.1, milieu(1), "lin"],
        [tSec + 0.1, milieu(2), "lin"],
        [tHumide + 0.15, milieu(3), "lin"],
        [D2 + 0.4, 4350, "lin"],
      ]),
    fx = (t) => 960 + 70 * Math.sin(t * 1.4) + 30 * Math.sin(t * 2.9),
    // les branches poussent d'un cran dans chaque couche
    pousse = (t) =>
      0.2 +
      0.3 * E(t, tFroid - 0.1, tFroid + 0.3) +
      0.13 * E(t, tDoux - 0.1, tDoux + 0.3) +
      0.13 * E(t, tSec - 0.1, tSec + 0.3) +
      0.24 * E(t, tHumide - 0.1, tHumide + 0.35),
    cran = (t) => COUCHES.reduce((m, c) => Math.max(m, wob(t, c[2] - 0.05, 4, 6)), 0);
  sfx(D0 + 0.2, "vent", 0.16);
  sfx(tHeure - 0.4, "compteur", 0.3);
  COUCHES.forEach((c, k) => sfx(c[2], "chime", 0.3 + 0.03 * k));
  sfx(tHumide + 0.1, "goutte", 0.35);
  sfx(D2 + 0.3, "vent", 0.12);
  [0, 1, 2].forEach((k) => sfx(tDessin - 0.5 + k * 0.28, "pop", 0.45));
  sfx(tPareils - 0.9, "whoosh", 0.2);
  sfx(tPareils + 0.3, "tic", 0.5);
  sfx(tPareils + 0.55, "tic", 0.5);
  sfx(tImpossible, "zap", 0.25);
  sfx(tVoyage, "chime", 0.4);
  const X2 = 4000,
    X3 = 7000;
  S.cam = (t) => {
    if (t < D2) {
      const z = kf(t, [
        [D0, 2.1],
        [tTombe, 1.8],
        [tFroid - 0.3, 1.25],
        [tHumide + 0.3, 1.15, "lin"],
        [tChaque + 0.5, 2.0],
        [D2, 2.15, "lin"],
      ]);
      return {
        x: lerp(960, fx(t), 0.5 + 0.5 * E(t, tChaque, tChaque + 0.5)),
        y: fy(t) + 40 * (1 - E(t, tChaque, tChaque + 0.5)),
        z,
      };
    }
    if (t < D2b)
      return {
        x: X2,
        y: kf(t, [
          [D2, 400],
          [tChemin + 0.8, 560],
          [D2b, 600, "lin"],
        ]),
        z: kf(t, [
          [D2, 1.05],
          [tChemin + 0.8, 1.0],
          [tDessin, 1.14],
          [D2b, 1.18, "lin"],
        ]),
      };
    if (t < D3)
      return {
        x: kf(t, [
          [D2b, X3],
          [tPareils - 1.0, X3 - 220],
          [tPareils + 0.1, X3 + 250],
          [tImpossible, X3],
        ]),
        y: kf(t, [
          [D2b, 520],
          [tPareils - 1.0, 400],
          [tPareils + 0.1, 400],
          [tImpossible, 510],
        ]),
        z: kf(t, [
          [D2b, 1.1],
          [tPareils - 1.0, 1.9],
          [tPareils + 0.1, 1.9],
          [tImpossible, 1.12],
          [D3, 1.16, "lin"],
        ]),
      };
    return {
      x: X2,
      y: kf(t, [
        [D3, 600],
        [D4, 640, "lin"],
      ]),
      z: kf(t, [
        [D3, 1.2],
        [D4, 1.32, "lin"],
      ]),
    };
  };
  // le ciel du soir sur toute la hauteur, puis les quatre couches d'air
  [0, 1, 2].forEach((k) =>
    P({
      layer: "board",
      pts: rect(-700, -500 + k * 1900, 3320, 1960),
      fill: SOIR,
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
    }),
  );
  COUCHES.forEach(([y, fill], k) => {
    P({
      pts: band(-500, 2420, y, y + 720, k + 3, 20, 170),
      fill,
      stock: "sugar",
      lift: 1,
      jmp: 0,
      res: 1,
    });
    P({
      pts: blob(960 + (k % 2 ? 260 : -260), y + 380, 620, 230, 12, k, 0.14),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.1,
      lift: 0,
      jmp: 0,
      res: 1,
    });
  });
  // le dessous du nuage, tout en haut
  cloud(960, 60, 2000, { fill: BRUME, flat: 0.2, seed: 4 });
  cloud(500, 110, 700, { fill: "#f8fbff", seed: 6 });
  cloud(1450, 90, 800, { fill: "#f8fbff", seed: 9 });
  neigeTombe(18, { r: 8, v: 0.06, alpha: 0.7, y0: 150, y1: 4700, seed: 31 });
  // couche 1 : plus froid — le thermomètre est tout en bas, des aiguilles de glace
  thermometre(470, milieu(0), { h: 300, niveau: (t) => 0.14 + 0.02 * Math.sin(t * 7) });
  for (let i = 0; i < 9; i++) {
    const x = 1250 + rnd(i * 3) * 520,
      y = COUCHES[0][0] + 120 + rnd(i * 5 + 1) * 480;
    P({
      pts: starPts(x, y, 30, 6, 4, 0.4),
      fill: GLACE2,
      lift: 1,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 0.7 + 0.4 * Math.sin(t * 6 + i * 2), r: t * 30 }),
    });
  }
  // couche 2 : plus doux — le thermomètre remonte, un pâle soleil
  thermometre(1450, milieu(1), {
    h: 300,
    fill: "#e4572e",
    niveau: (t) => 0.5 + 0.02 * Math.sin(t * 7),
  });
  P({
    pts: starPts(520, milieu(1), 150, 104, 12, 0),
    fill: "#ffd98a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [520, milieu(1)],
    flow: true,
    anim: (t) => ({ r: t * 24, s: 1 + 0.05 * Math.sin(t * 5) }),
  });
  P({
    pts: oval(520, milieu(1), 96, 96, 22),
    smooth: true,
    fill: "#ffe9a0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  // couche 3 : plus sec — pas une goutte
  [470, 1450].forEach((x, j) => {
    const y = milieu(2) + (j ? 60 : -40);
    P({
      pts: gouttePts(x, y, 70),
      smooth: true,
      fill: "#9fb4d6",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 2 + j) }),
    });
    P({
      pts: strip(
        [
          [x - 110, y + 80],
          [x + 110, y - 150],
        ],
        26,
      ),
      fill: "#d9482f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.08 * Math.max(0, wob(t, tSec, 4, 6)) }),
    });
  });
  // couche 4 : plus humide — des gouttes partout
  for (let i = 0; i < 16; i++) {
    const x = 300 + ((i * 97) % 1320) + (rnd(i) - 0.5) * 60,
      y = COUCHES[3][0] + 90 + rnd(i * 3 + 2) * 540,
      r = 20 + rnd(i * 7 + 1) * 24;
    if (Math.abs(x - 960) < 240) continue;
    P({
      pts: gouttePts(x, y, r),
      smooth: true,
      fill: "#8fd3ea",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ y: 12 * Math.sin(t * 3 + i), s: 1 + 0.12 * Math.sin(t * 4.3 + i * 2) }),
    });
  }
  // le flocon qui tombe
  flocon(960, 330, {
    s: 1.25,
    brins: [
      [0.34, 30],
      [0.5, 44],
      [0.68, 34],
      [0.86, 20],
    ],
    pousse,
    show: (t) => t < D2 + 0.3,
    anim: (t) => ({
      x: fx(t) - 960,
      y: fy(t) - 330,
      r: 14 * Math.sin(t * 1.1) + 60 * lin(t, D0, D2),
      s: 1 + 0.2 * cran(t),
    }),
  });
  COUCHES.forEach(([, , t0], k) =>
    [0, 1, 2, 3].forEach((j) => {
      const a = (j / 4) * TAU + k;
      P({
        pts: starPts(0, 0, 26, 9, 4, 0),
        fill: "#ffd84a",
        lift: 3,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t > t0 - 0.05 && t < t0 + 0.45,
        anim: (t) => ({
          x: fx(t) + (150 + 160 * lin(t, t0, t0 + 0.45)) * Math.cos(a),
          y: fy(t) + (150 + 160 * lin(t, t0, t0 + 0.45)) * Math.sin(a),
          s: 1.2 - lin(t, t0, t0 + 0.45),
          r: t * 200,
        }),
      });
    }),
  );
  // l'horloge : presque une heure de chute (la grande aiguille fait un tour)
  {
    const hx = 1620,
      hy = 250,
      g = {
        layer: "fixed",
        tin: tTombe + 0.2,
        tout: tFroid - 0.2,
        from: [0, -120, 12],
        res: 1,
        jmp: 0,
      },
      tour = (t) => EASES.io(lin(t, tTombe + 0.4, tFroid - 0.5));
    P({
      ...g,
      pts: oval(hx, hy, 150, 150, 30),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 7,
    });
    P({
      ...g,
      pts: oval(hx, hy, 122, 122, 30),
      smooth: true,
      fill: "#fbf8f0",
      lift: 2,
      snd: false,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<rect x="${w / 2 - 4}" y="10" width="8" height="${i % 3 ? 14 : 26}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
        ).join(""),
    });
    P({
      ...g,
      pts: rect(hx - 8, hy - 62, 16, 70),
      fill: INK,
      lift: 4,
      snd: false,
      pivot: [hx, hy],
      flow: true,
      anim: (t) => ({ r: 90 + 30 * tour(t) }),
    });
    P({
      ...g,
      pts: rect(hx - 6, hy - 104, 12, 114),
      fill: "#d9482f",
      lift: 5,
      snd: false,
      pivot: [hx, hy],
      flow: true,
      anim: (t) => ({ r: 360 * tour(t) }),
    });
  }
  // ===== 2) trois flocons, trois chemins, trois dessins =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -500, 3000, 2080),
    fill: SOIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(X2 - 1400, X2 + 1400, 930, 1500, 12, 22, 170),
    fill: GLACE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  cloud(X2, 40, 2200, { fill: BRUME, flat: 0.16, seed: 14 });
  cloud(X2 - 500, 70, 700, { fill: "#f8fbff", seed: 16 });
  cloud(X2 + 520, 60, 760, { fill: "#f8fbff", seed: 19 });
  neigeTombe(12, { r: 7, v: 0.06, alpha: 0.6, x0: X2 - 1100, x1: X2 + 1100, seed: 41 });
  const CHEMINS = [
    [
      [X2 - 540, 190],
      [X2 - 720, 380],
      [X2 - 380, 560],
      [X2 - 600, 800],
    ],
    [
      [X2, 190],
      [X2 + 200, 350],
      [X2 - 140, 590],
      [X2 + 40, 820],
    ],
    [
      [X2 + 540, 190],
      [X2 + 700, 400],
      [X2 + 400, 570],
      [X2 + 600, 790],
    ],
  ].map((p) => curve(p, 10));
  CHEMINS.forEach((cl, k) => {
    const t0 = D2 + 0.25 + k * 0.3,
      t1 = tChemin + 0.7 + k * 0.25,
      u = (t) => EASES.io(lin(t, t0, t1)),
      fin = along(cl, 1),
      tPop = tDessin - 0.5 + k * 0.28,
      tHop = tRaconte - 0.2 + k * 0.3;
    // le chemin en pointillés
    for (let i = 1; i < 18; i++) {
      const [x, y] = along(cl, i / 18.5);
      P({
        pts: oval(x, y, 9, 9, 8),
        smooth: true,
        fill: ["#ffd84a", "#f08aa8", "#8fd3ea"][k],
        lift: 1,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        show: (t) => u(t) > i / 18.5,
        anim: (t) => ({
          s: 1 + 0.9 * Math.max(0, Math.sin((t - D3) * 5 - i * 0.45)) * (t > D3 ? 1 : 0),
        }),
      });
    }
    flocon(fin[0], fin[1], {
      s: 0.62,
      style: k,
      pousse: (t) => 0.2 + 0.8 * u(t),
      anim: (t) => {
        const [x, y] = along(cl, u(t));
        return {
          x: x - fin[0],
          y: y - fin[1] - 50 * Math.abs(Math.sin(Math.PI * lin(t, tHop, tHop + 0.4))),
          r: 200 * (1 - u(t)) + 5 * Math.sin(t * 1.4 + k),
          s:
            1 +
            0.55 * EASES.back(lin(t, tPop, tPop + 0.3)) +
            0.1 * Math.max(0, wob(t, tPop + 0.3, 4, 6)),
        };
      },
    });
  });
  // la carte postale du voyage
  {
    const cx = X2 + 330,
      cy = 600,
      g = { tin: tVoyage - 0.35, from: [300, -200, 40], jmp: 0 };
    P({
      ...g,
      pts: rect(cx - 150, cy - 100, 300, 200, 4, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 8,
      rot: 7,
      pivot: [cx, cy],
      over: (w, h) =>
        `<rect x="${w - 76}" y="16" width="58" height="68" fill="#d9482f"/><path d="M${w - 47} 28v44M${w - 66} 39l38 22M${w - 66} 61l38 -22" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${w * 0.55} ${h * 0.56}h${w * 0.36}M${w * 0.55} ${h * 0.7}h${w * 0.36}M${w * 0.55} ${h * 0.84}h${w * 0.24}" stroke="${INK}" stroke-width="5" opacity=".55" stroke-linecap="round"/><path d="M${w * 0.5} 16v${h - 32}" stroke="${INK}" stroke-width="3" opacity=".3"/><path d="M26 ${h * 0.62}q26 -44 56 -10q34 -22 44 14q20 6 6 30h-104q-22 -14 -2 -34z" fill="${BRUME}"/>`,
    });
  }
  // ===== 3) deux flocons exactement pareils ? =====
  P({
    layer: "board",
    pts: rect(X3 - 1500, -500, 3000, 2080),
    fill: NUIT,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: blob(X3, 520, 900, 480, 14, 7, 0.12),
    smooth: true,
    fill: "#2a4f86",
    alpha: 0.7,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  neigeTombe(8, {
    layer: "board",
    r: 6,
    v: 0.05,
    alpha: 0.5,
    x0: X3 - 1000,
    x1: X3 + 1000,
    seed: 51,
  });
  const JUMEAUX = [
    [0.45, 40],
    [0.72, 28],
  ];
  flocon(X3 - 320, 520, {
    s: 1.9,
    brins: JUMEAUX,
    anim: (t) => ({ r: 3 * Math.sin(t * 1.1), s: EASES.back(lin(t, D2b, D2b + 0.35)) }),
  });
  flocon(X3 + 320, 520, {
    s: 1.9,
    brins: [...JUMEAUX, [0.9, 15]],
    coeur: "#a9cdf0",
    anim: (t) => ({ r: -3 * Math.sin(t * 1.1 + 1), s: EASES.back(lin(t, D2b + 0.15, D2b + 0.5)) }),
  });
  letters("= ?", X3 - 110, 440, {
    size: 110,
    tin: D2b + 0.6,
    tout: tImpossible - 0.1,
    snd: false,
    jmp: 0,
    shift: 3,
  });
  // les différences, entourées en rouge
  [
    [X3 + 320, 520 - 209 * 0.9, 46],
    [X3 + 320 + 209 * 0.9 * 0.866, 520 - 209 * 0.9 * 0.5, 46],
    [X3 + 320, 520, 44],
  ].forEach(([x, y, r], k) =>
    P({
      pts: anneau(x, y, r, 10),
      fill: "#e4372e",
      lift: 6,
      jmp: 0,
      tin: tPareils + 0.3 + k * 0.22,
      from: [0, 0, 0],
      snd: false,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.4 * Math.max(0, wob(t, tPareils + 0.3 + k * 0.22, 4, 6)) }),
    }),
  );
  // la loupe
  group(
    {
      pivot: [X3, 400],
      flow: true,
      show: (t) => t > tPareils - 1.5 && t < tImpossible + 0.2,
      anim: (t) => ({
        x: kf(t, [
          [tPareils - 1.5, -1000],
          [tPareils - 1.0, -320],
          [tPareils - 0.4, -300, "lin"],
          [tPareils + 0.1, 330],
          [tImpossible - 0.3, 360, "lin"],
          [tImpossible + 0.2, 1300, "in"],
        ]),
        y: kf(t, [
          [tPareils - 1.5, -300],
          [tPareils - 1.0, -70],
          [tPareils + 0.1, -60],
          [tImpossible - 0.3, -40, "lin"],
          [tImpossible + 0.2, -400, "in"],
        ]),
        r: 4 * Math.sin(t * 3),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [X3 + 110, 510],
            [X3 + 250, 660],
          ],
          44,
          52,
        ),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: oval(X3, 400, 150, 150, 30),
        smooth: true,
        fill: "#dff0ff",
        alpha: 0.22,
        lift: 0,
        jmp: 0,
      });
      P({ pts: anneau(X3, 400, 152, 24), fill: "#2b2b2b", stock: "sugar", lift: 8, jmp: 0 });
    },
  );
  verdict(X3, 500, false, { r: 110, tin: tImpossible - 0.05, lift: 9 });
  label(110, 930, "presque une heure de chute !", { tin: tHeure - 0.3, tout: tSec - 0.1 });
  label(110, 930, "à chaque flocon son chemin", { tin: tChemin - 0.2, tout: D2b - 0.15 });
  label(110, 930, "deux flocons exactement pareils ?", { tin: D2b + 0.5, tout: D3 - 0.15 });
}
