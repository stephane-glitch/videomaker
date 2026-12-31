/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor B : les poumons. 1) Vue d'ensemble : le gros tuyau, les tuyaux de plus en plus fins (un arbre à l'envers),
//       la fumée qui descend ; les poumons roses, puis gris après des années ; à la fin, ils se réparent en partie.
//       2) Tout au bout : les petits sacs, où l'air passe dans le sang ; le goudron qui s'y dépose à chaque bouffée.
//       3) La fumée à la loupe : plus de sept mille produits, dont un qui colle. =====
{
  const S = set(
    "B",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const P0 = COUPE.POUMONS,
    tDescend = cue("b-3", "descend"),
    tDivise = cue("b-3", "divise"),
    tFins = cue("b-3", "fins"),
    AR = COUPE.ARBRE,
    tArbre = cue("b-3", "arbre"),
    tEnvers = cue("b-3", "envers"),
    SA = COUPE.SACS,
    tBout = cue("b-3", "bout"),
    tSacs = cue("b-3", "sacs"),
    tLa = cue("b-3", "là"),
    tSang = cue("b-3", "sang"),
    AG = COUPE.AIRGRIS,
    tGris0 = cue("b-4", "gris"),
    PR = COUPE.PRODUITS,
    tSept = cue("b-5", "sept"),
    tDifferents = cue("b-5", "différents"),
    GO = COUPE.GOUDRON,
    tColle = cue("b-5", "colle"),
    tGoudron = cue("b-5", "goudron"),
    RO = COUPE.ROUTE,
    DE = COUPE.DEPOSE,
    tNoir = cue("b-7", "noir"),
    tBouffee = cue("b-7", "bouffée"),
    tDepose = cue("b-7", "dépose"),
    RS = COUPE.ROSE,
    tRose = cue("b-7", "rose"),
    AN = COUPE.ANNEES,
    tAnnees = cue("b-7", "années"),
    tGris = cue("b-7", "gris"),
    tNoires = cue("b-7", "noires"),
    ME = COUPE.MENAGE,
    // la réparation
    RR = COUPE.ROSES,
    tRoses = cue("f-3", "roses"),
    tPas = cue("f-4", "Pas"),
    tTraces = cue("f-4", "traces"),
    SO = COUPE.SOUFFLE,
    // à quel point les poumons sont gris (0 → 1), et à quel point les taches sont là
    gris = (t) =>
      t < RR - 1 ? E(t, tAnnees - 0.2, tGris + 0.4) : 1 - 0.6 * E(t, tRoses - 0.3, tPas + 0.6),
    CAR = [960, 400]; // là où le gros tuyau se divise
  // ---------- le fond : l'intérieur du corps ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1000, 13000, 3200),
    fill: CORPS,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 9; k++)
    lueur(
      -400 + k * 1300 + 300 * rnd(k),
      200 + 700 * rnd(k * 3 + 1),
      1000,
      760,
      k % 2 ? "#8a5fb0" : "#b05f7a",
      { layer: "sky", a: 0.3 },
    );
  // ================= 1) la vue d'ensemble =================
  // la silhouette : le cou, les épaules
  P({
    pts: [
      [820, -200],
      [1100, -200],
      [1110, 150],
      [1500, 250],
      [1740, 520],
      [1760, 1400],
      [160, 1400],
      [180, 520],
      [420, 250],
      [810, 150],
    ],
    smooth: true,
    fill: "#4a3d5e",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // les deux poumons : roses ; par-dessus, la même forme en gris (elle apparaît avec les années)
  const LOBES = [
    [650, 690, 290, 360, 3],
    [1270, 690, 290, 360, 8],
  ];
  for (const [lx, ly, rx, ry, sd] of LOBES) {
    const pts = blob(lx, ly, rx, ry, 14, sd, 0.08);
    P({
      pts,
      smooth: true,
      fill: ROSE,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 1,
      pivot: [lx, ly],
      flow: true,
      anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 2.2) }),
    });
    P({
      pts,
      smooth: true,
      fill: GRISP,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      res: 1,
      pivot: [lx, ly],
      flow: true,
      show: (t) => gris(t) > 0.01,
      anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 2.2), a: gris(t) }),
    });
  }
  // les taches noires : elles arrivent une à une ; à la fin, la moitié s'efface, les autres restent
  for (let k = 0; k < 18; k++) {
    const [lx, ly, rx, ry] = LOBES[k % 2],
      a = rnd(k * 3 + 1) * TAU,
      d = 0.25 + 0.6 * rnd(k * 5 + 2),
      tx = lx + rx * d * Math.cos(a),
      ty = ly + ry * d * Math.sin(a),
      t0 = tGris - 0.2 + (k / 18) * (tNoires + 0.5 - tGris),
      reste = k % 2 === 0 || k % 3 === 0;
    P({
      pts: blob(tx, ty, 24 + 22 * rnd(k), 20 + 18 * rnd(k + 3), 9, k, 0.3),
      smooth: true,
      fill: GOUD,
      stock: "none",
      lift: 1,
      jmp: 0,
      alpha: 0.85,
      pivot: [tx, ty],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({
        s: kf(t, [
          [t0, 0.1],
          [t0 + 0.25, 1.15, "out"],
          [t0 + 0.4, 1, "io"],
        ]),
        a: reste ? 1 : 1 - E(t, tPas, tTraces + 0.4),
      }),
    });
  }
  // le gros tuyau (la trachée) et ses anneaux
  P({
    pts: rrect(CAR[0] - 40, -260, 80, CAR[1] + 280, 30, 4),
    fill: "#ffe0d8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 13 },
        (_, i) =>
          `<rect x="0" y="${f1(20 + i * 50)}" width="${w}" height="16" rx="8" fill="#f2b8b0"/>`,
      ).join(""),
  });
  P({
    pts: oval(CAR[0], CAR[1], 40, 40, 14),
    smooth: true,
    fill: "#ffe0d8",
    stock: "none",
    lift: 3,
    jmp: 0,
    shade: 0,
    rim: false,
  });
  // les tuyaux de plus en plus fins : chaque branche se divise en deux
  const bouts = [];
  const branche = (x, y, ang, len, w, prof, graine) => {
    const x2 = x + len * Math.cos(ang),
      y2 = y + len * Math.sin(ang);
    P({
      pts: strip(
        [
          [x, y],
          [x2, y2],
        ],
        w,
        w * 0.72,
      ),
      fill: "#ffe0d8",
      stock: "none",
      lift: 3,
      jmp: 0,
      shade: 0,
      rim: false,
    });
    P({
      pts: oval(x, y, w * 0.56, w * 0.56, 12),
      smooth: true,
      fill: "#ffe0d8",
      stock: "none",
      lift: 3,
      jmp: 0,
      shade: 0,
      rim: false,
    });
    if (prof === 0) return bouts.push([x2, y2, ang]);
    const ec = 0.5 + 0.2 * rnd(graine);
    branche(x2, y2, ang - ec, len * 0.74, w * 0.7, prof - 1, graine * 2 + 1);
    branche(x2, y2, ang + ec, len * 0.74, w * 0.7, prof - 1, graine * 2 + 2);
  };
  for (const d of [-1, 1]) {
    P({
      pts: strip([CAR, [CAR[0] + d * 210, CAR[1] + 130]], 56, 44),
      fill: "#ffe0d8",
      stock: "none",
      lift: 3,
      jmp: 0,
      shade: 0,
      rim: false,
    });
    branche(CAR[0] + d * 210, CAR[1] + 130, Math.PI / 2 + d * -0.25, 150, 40, 3, d > 0 ? 3 : 7);
  }
  // au bout de chaque petit tuyau : une grappe de petits sacs
  bouts.forEach(([bx, by, ang], k) => {
    for (let i = 0; i < 3; i++) {
      const a = ang + (i - 1) * 0.9;
      P({
        pts: oval(bx + 20 * Math.cos(a), by + 20 * Math.sin(a), 17, 17, 12),
        smooth: true,
        fill: "#ffc8c8",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
    }
  });
  // la fumée qui descend : une bouffée dans le gros tuyau, qui se partage en deux
  const voieG = chemin([
      [CAR[0], -200],
      [CAR[0], 200],
      CAR,
      [CAR[0] - 210, CAR[1] + 130],
      [CAR[0] - 300, CAR[1] + 330],
    ]),
    voieD = chemin([
      [CAR[0], -200],
      [CAR[0], 200],
      CAR,
      [CAR[0] + 210, CAR[1] + 130],
      [CAR[0] + 300, CAR[1] + 330],
    ]);
  for (let k = 0; k < 3; k++) {
    const t0 = P0 + 0.25 + k * 1.9;
    [voieG, voieD].forEach((voie, j) =>
      bouffee(0, 0, 46, {
        seed: k + j,
        lift: 7,
        show: (t) => t > t0 && t < t0 + 2.6 && t < SA,
        anim: (t) => {
          const u = lin(t, t0, t0 + 2.4),
            p = voie(u);
          return {
            x: p[0],
            y: p[1],
            s: u < 0.5 ? 1 : 1 - 0.5 * (u - 0.5),
            a: u > 0.8 ? (1 - u) * 5 : 1,
          };
        },
      }),
    );
    sfx(t0, "souffle", 0.2);
  }
  // « comme les branches d'un arbre à l'envers » : un arbre se retourne et vient se poser sur les tuyaux
  group(
    {
      pivot: [1560, 330],
      flow: true,
      show: (t) => t > AR && t < SA,
      anim: (t) => ({
        r: 180 * E(t, tArbre - 0.1, tEnvers + 0.1),
        x: -600 * E(t, tEnvers, tEnvers + 0.5),
        y: 200 * E(t, tEnvers, tEnvers + 0.5),
        s: kf(t, [
          [AR, 0.2],
          [AR + 0.3, 1.05, "out"],
          [AR + 0.45, 1, "io"],
        ]),
        a: 1 - 0.55 * E(t, tEnvers + 0.3, tEnvers + 0.7),
      }),
    },
    () => {
      arbre(1560, 560, { s: 1.3 });
    },
  );
  sfx(AR, "pop", 0.3);
  sfx(tArbre, "whoosh", 0.26);
  // le compteur des années
  const ans = (t) => 15 * E(t, tAnnees - 0.3, tNoires);
  P({
    layer: "hud",
    pts: rrect(110, 110, 470, 180, 30, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: AN + 0.05,
    tout: ME,
    from: [-90, 0, -5],
    over: (w, h) =>
      `<text x="${w * 0.72}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="80" fill="#fff6e0">ans</text>`,
  });
  compteur(146, 132, 2, ans, {
    layer: "hud",
    w: 84,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: AN + 0.1, tout: ME, res: 1 },
  });
  sfx(tAnnees - 0.3, "compteur", 0.2);
  // « c'est rose » : de petits éclats
  for (let k = 0; k < 6; k++)
    P({
      pts: starPts(520 + k * 180, 330 + 500 * rnd(k), 26, 9, 4, 0),
      fill: "#fff6e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [520 + k * 180, 330 + 500 * rnd(k)],
      flow: true,
      show: (t) => (t > tRose - 0.2 && t < AN + 0.5) || (t > tRoses - 0.2 && t < tPas),
      anim: (t) => ({ s: 0.3 + 0.9 * Math.abs(Math.sin(t * 5 + k)) }),
    });
  signe(1620, 300, "?", { tin: tRoses - 0.2, tout: tPas + 0.2 });
  // ================= 2) tout au bout : les petits sacs =================
  const X2 = 4000,
    GX = X2 + 900,
    GY = 500,
    SACSP = [
      [GX - 210, GY - 60, 150],
      [GX + 10, GY - 170, 160],
      [GX + 230, GY - 40, 150],
      [GX + 120, GY + 150, 150],
      [GX - 120, GY + 150, 145],
    ];
  // le petit tuyau qui arrive d'en haut à gauche
  P({
    pts: strip(
      [
        [X2 + 60, -420],
        [GX - 70, GY - 50],
      ],
      130,
    ),
    fill: "#ffe0d8",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  // le vaisseau de sang qui passe dessous : un ruban rouge, avec ses globules
  const vaisseau = [
    [X2 - 200, 900],
    [X2 + 500, 800],
    [GX, GY + 400],
    [X2 + 1500, 780],
    [X2 + 2200, 900],
  ];
  P({ pts: strip(curve(vaisseau, 10), 170), fill: SANG, stock: "sugar", lift: 3, jmp: 0, res: 1 });
  const route2 = chemin(vaisseau);
  // les sacs
  SACSP.forEach(([sx, sy, r], k) => {
    P({
      pts: oval(sx, sy, r, r, 24),
      smooth: true,
      fill: "#ffc8c8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 1,
      pivot: [sx, sy],
      flow: true,
      anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2.4 + k) }),
    });
    P({
      pts: oval(sx, sy, r - 26, r - 26, 22),
      smooth: true,
      fill: "#ffe6e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [sx, sy],
      flow: true,
      anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2.4 + k) }),
    });
  });
  // les globules rouges qui passent, sans arrêt
  for (let k = 0; k < 9; k++)
    P({
      pts: oval(0, 0, 44, 34, 16),
      smooth: true,
      fill: SANG2,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.24}" ry="${h * 0.22}" fill="#00000022"/>`,
      anim: (t) => {
        const u = (((t * 0.16 + k / 9) % 1) + 1) % 1,
          p = route2(u);
        return { x: p[0], y: p[1] + 20 * Math.sin(k * 2.1), r: 20 * Math.sin(t * 2 + k) };
      },
    });
  // l'air : des billes bleues dans les sacs ; à « c'est là que l'air passe dans le sang », elles traversent et s'en vont avec les globules
  for (let k = 0; k < 10; k++) {
    const [sx, sy, r] = SACSP[k % 5],
      a = rnd(k * 3) * TAU,
      hx = sx + (r - 70) * 0.6 * Math.cos(a),
      hy = sy + (r - 70) * 0.6 * Math.sin(a),
      tp = tLa - 0.2 + (k / 10) * (tSang + 0.5 - tLa), // l'instant où elle traverse
      cible = route2(0.36 + 0.03 * k);
    bille(0, 0, 30, OXY, {
      lift: 6,
      show: (t) => t < AG && t > SA - 1,
      anim: (t) => {
        if (t < tp)
          return { x: hx + 14 * Math.sin(t * 2 + k), y: hy + 12 * Math.sin(t * 2.6 + k * 2) };
        const u = lin(t, tp, tp + 0.6);
        if (u < 1)
          return {
            x: lerp(hx, cible[0], EASES.io(u)),
            y: lerp(hy, cible[1], EASES.io(u)) - 40 * Math.sin(Math.PI * u),
            s: 1 - 0.2 * u,
          };
        // elle file avec le sang, vers la droite
        const p = route2(Math.min(1, 0.36 + 0.03 * k + (t - tp - 0.6) * 0.16));
        return { x: p[0], y: p[1], s: 0.8 };
      },
    });
  }
  sfx(tLa, "bulles", 0.26);
  // la fumée qui arrive dans les sacs : à chaque bouffée, un peu de goudron reste collé
  const bouffees = [DE + 0.3, tBouffee - 0.1, tDepose + 0.6, tDepose + 2.0];
  bouffees.forEach((t0, k) => {
    bouffee(0, 0, 110, {
      seed: k + 5,
      lift: 6,
      show: (t) => t > t0 && t < t0 + 1.5 && t < RS,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.5);
        return {
          x: lerp(X2 + 300, GX, EASES.out(u)),
          y: lerp(-60, GY, EASES.out(u)),
          s: 0.6 + 0.9 * u,
          a: u > 0.6 ? (1 - u) * 2.5 : 1,
        };
      },
    });
    sfx(t0, "souffle", 0.22);
    // les taches de goudron laissées par cette bouffée
    for (let i = 0; i < 4; i++) {
      const [sx, sy, r] = SACSP[(k * 2 + i) % 5],
        a = rnd(k * 7 + i * 3) * TAU,
        tx = sx + (r - 40) * 0.7 * Math.cos(a),
        ty = sy + (r - 40) * 0.7 * Math.sin(a),
        ta = t0 + 0.8 + i * 0.08;
      P({
        pts: blob(tx, ty, 26 + 16 * rnd(i + k), 22 + 12 * rnd(i * 3 + k), 9, k * 4 + i, 0.3),
        smooth: true,
        fill: GOUD,
        stock: "none",
        lift: 1,
        jmp: 0,
        pivot: [tx, ty],
        flow: true,
        show: (t) => t > ta && t > DE - 0.5 && t < RS + 0.5,
        anim: (t) => ({
          s: kf(t, [
            [ta, 0.1],
            [ta + 0.2, 1.2, "out"],
            [ta + 0.35, 1, "io"],
          ]),
        }),
      });
    }
  });
  // ================= 3) la fumée à la loupe =================
  const X3 = 8000,
    FX = X3 + 900,
    FY = 560;
  // le nuage de fumée : « juste de l'air gris ? »
  bouffee(FX, FY, 300, {
    n: 9,
    np: 18,
    seed: 2,
    lift: 4,
    alpha: 0.95,
    anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 1.4), a: 1 - 0.75 * E(t, PR - 0.1, PR + 0.4) }),
  });
  signe(FX + 430, FY - 260, "?", { tin: tGris0 - 0.3, tout: PR - 0.3 });
  // la loupe arrive : dedans, une foule de petits produits tous différents
  const LR = 380;
  group(
    {
      pivot: [FX, FY],
      flow: true,
      show: (t) => t > PR - 0.05,
      anim: (t) => ({
        s: kf(t, [
          [PR - 0.05, 0.3],
          [PR + 0.3, 1.04, "out"],
          [PR + 0.5, 1, "io"],
        ]),
        r: 2 * Math.sin(t * 1.4),
      }),
    },
    () => {
      P({
        pts: rrect(FX + 250, FY + 250, 70, 300, 26, 4),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 7,
        jmp: 0,
        rot: -42,
        pivot: [FX + 285, FY + 270],
      });
      P({
        pts: oval(FX, FY, LR + 40, LR + 40, 40),
        smooth: true,
        fill: "#e6c36a",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        res: 1,
      });
      P({
        pts: oval(FX, FY, LR, LR, 40),
        smooth: true,
        fill: "#5a5468",
        stock: "coton",
        lift: 0,
        jmp: 0,
        res: 1,
      });
      // les produits : des billes et des formes de toutes les couleurs, qui se bousculent
      const COULS = [
        "#e86a8a",
        "#ffe14d",
        "#8fd3ff",
        "#a8d84a",
        "#e0a23a",
        "#b8a8d8",
        "#f2f2f2",
        "#ff8a5a",
        "#5fb3a0",
      ];
      for (let k = 0; k < 34; k++) {
        const a = rnd(k * 3 + 1) * TAU,
          d = Math.sqrt(rnd(k * 5 + 2)) * (LR - 70),
          px = FX + d * Math.cos(a),
          py = FY + d * Math.sin(a),
          r = 22 + 20 * rnd(k * 7),
          forme = k % 3;
        P({
          pts:
            forme === 0
              ? oval(px, py, r, r, 14)
              : forme === 1
                ? rrect(px - r, py - r * 0.8, r * 2, r * 1.6, r * 0.4, 3)
                : starPts(px, py, r * 1.2, r * 0.6, 5, k),
          smooth: forme === 0,
          fill: COULS[k % COULS.length],
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pivot: [px, py],
          flow: true,
          show: (t) => t > PR + 0.2 + k * 0.03,
          anim: (t) => ({
            x: 9 * Math.sin(t * 3 + k),
            y: 9 * Math.sin(t * 2.4 + k * 2),
            r: 14 * Math.sin(t * 2 + k),
          }),
          over: (w, h) =>
            `<circle cx="${w / 2 - r * 0.3}" cy="${h / 2 - r * 0.1}" r="${r * 0.16}" fill="#fff"/><circle cx="${w / 2 + r * 0.3}" cy="${h / 2 - r * 0.1}" r="${r * 0.16}" fill="#fff"/><circle cx="${w / 2 - r * 0.27}" cy="${h / 2 - r * 0.08}" r="${r * 0.08}" fill="${INK}"/><circle cx="${w / 2 + r * 0.33}" cy="${h / 2 - r * 0.08}" r="${r * 0.08}" fill="${INK}"/>`,
        });
      }
      // le goudron : une grosse goutte noire et collante, qui passe devant tous les autres
      group(
        {
          pivot: [FX, FY + 20],
          flow: true,
          show: (t) => t > GO - 0.1,
          anim: (t) => ({
            s: kf(t, [
              [GO - 0.1, 0.2],
              [tColle, 1.1, "out"],
              [tColle + 0.3, 1, "io"],
            ]),
            y: 10 * Math.sin(t * 2),
          }),
        },
        () => {
          P({
            pts: blob(FX, FY + 20, 170, 150, 12, 5, 0.14),
            smooth: true,
            fill: GOUD,
            stock: "sugar",
            lift: 5,
            jmp: 0,
            over: (w, h) =>
              `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="26" fill="#fff"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="26" fill="#fff"/><circle cx="${w * 0.38}" cy="${h * 0.44}" r="12" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.44}" r="12" fill="${INK}"/><path d="M${w * 0.38} ${h * 0.64}q${w * 0.12} ${h * 0.09} ${w * 0.24} 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.3}" cy="${h * 0.2}" rx="${w * 0.14}" ry="${h * 0.06}" fill="#fff" opacity=".25"/>`,
          });
          // ses gouttes qui collent et s'étirent
          for (let i = 0; i < 3; i++)
            P({
              pts: gouttePts(FX - 90 + i * 90, FY + 196, 28),
              fill: GOUD,
              stock: "none",
              lift: 0,
              rim: false,
              shade: 0,
              jmp: 0,
              rot: 180,
              pivot: [FX - 90 + i * 90, FY + 150],
              flow: true,
              anim: (t) => ({ sy: 1 + 0.9 * Math.abs(Math.sin(t * 1.6 + i)) }),
            });
        },
      );
    },
  );
  sfx(PR, "pop", 0.3);
  sfx(GO - 0.1, "plouf", 0.26);
  // le compteur des produits
  const produits = (t) => 7000 * E(t, PR + 0.3, tDifferents);
  P({
    layer: "hud",
    pts: rrect(1090, 90, 720, 180, 34, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: PR + 0.2,
    tout: GO,
    from: [90, 0, 5],
    over: (w, h) =>
      `<text x="${w * 0.74}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="#fff6e0">produits</text>`,
  });
  compteur(1120, 112, 4, produits, {
    layer: "hud",
    w: 78,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    sep: 14,
    g: { tin: PR + 0.25, tout: GO, res: 1 },
  });
  sfx(PR + 0.3, "compteur", 0.2);
  carte(960, 960, "le goudron", {
    layer: "hud",
    fs: 78,
    res: 1,
    tin: tGoudron - 0.1,
    tout: RO,
    from: [0, 90, -5],
  });
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // la fumée descend
      [P0 - 0.3, { x: CAR[0], y: 120, z: 1.5 }],
      [tDescend + 0.6, { x: CAR[0], y: 330, z: 1.3 }, "io"],
      [tFins, { x: 960, y: 640, z: 0.84 }, "io"],
      [AR, { x: 960, y: 650, z: 0.82 }, "lin"],
      [SA - 0.02, { x: 1000, y: 650, z: 0.86 }, "lin"],
      // les petits sacs
      [SA, { x: GX - 120, y: GY - 60, z: 0.86 }, "hold"],
      [tSacs, { x: GX - 20, y: GY + 20, z: 0.96 }, "io"],
      [tLa, { x: GX, y: GY + 150, z: 1.2 }, "io"],
      [AG - 0.02, { x: GX + 40, y: GY + 190, z: 1.3 }, "lin"],
      // la fumée à la loupe
      [AG, { x: FX + 60, y: FY - 20, z: 1.06 }, "hold"],
      [PR - 0.02, { x: FX + 80, y: FY - 20, z: 1.12 }, "lin"],
      [PR, { x: FX + 100, y: FY - 30, z: 0.94 }, "hold"],
      [GO - 0.02, { x: FX + 60, y: FY - 20, z: 1.0 }, "lin"],
      [GO, { x: FX, y: FY + 40, z: 1.34 }, "hold"],
      [RO + 0.3, { x: FX, y: FY + 60, z: 1.5 }, "lin"],
      // le goudron qui se dépose
      [DE - 0.3, { x: GX - 60, y: GY, z: 0.9 }, "hold"],
      [tDepose, { x: GX - 20, y: GY + 20, z: 1.0 }, "lin"],
      [RS - 0.02, { x: GX + 30, y: GY + 30, z: 1.16 }, "lin"],
      // roses, puis gris
      [RS, { x: 960, y: 640, z: 0.9 }, "hold"],
      [AN - 0.02, { x: 960, y: 650, z: 0.96 }, "lin"],
      [AN, { x: 1000, y: 660, z: 0.84 }, "hold"],
      [tGris, { x: 980, y: 670, z: 0.9 }, "lin"],
      [ME + 0.3, { x: 940, y: 700, z: 1.08 }, "lin"],
    ]),
    // la réparation
    cam2 = camKeys([
      [RR - 0.3, { x: 960, y: 650, z: 0.86 }],
      [tPas, { x: 960, y: 660, z: 0.92 }, "lin"],
      [SO + 0.3, { x: 980, y: 680, z: 1.06 }, "lin"],
    ]);
  S.cam = (t) => (t > RR - 0.5 ? cam2(t) : cam1(t));
  S.ones = (t) => (t > P0 && t < SA) || (t > tLa - 0.3 && t < AG) || (t > PR && t < PR + 1.2);
}
