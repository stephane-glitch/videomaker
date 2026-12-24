/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 62 : pourquoi les bulles de savon sont rondes ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  MOL1: cue("b-3", "Les") - 0.3, // dans l'eau : les molécules
  MARE1: cue("b-5", "gerris") - 0.5, // la mare
  JAR2: T("c"), // retour au jardin : de l'eau toute seule
  SAND1: cue("c-2", "bulle", 1) - 0.3, // la peau de la bulle en coupe
  FORM1: T("d"), // la boule et le cube
  COUL1: T("e"), // les couleurs
  JAR3: T("f"), // le jardin : « ça n'existe pas »
  TABLE1: cue("f-2", "Fabrique") - 0.3, // la table et le cube en pailles
};
// une bulle de forme quelconque (même papier que bulleSavon) et un contour « presque carré » (n grand) ou rond (n = 2)
const BULLE_DEFS = `<radialGradient id="gBulle" cx=".4" cy=".36" r=".66"><stop offset="0" stop-color="#ffffff" stop-opacity=".1"/><stop offset=".7" stop-color="#bfe3ff" stop-opacity=".28"/><stop offset=".9" stop-color="#f6b0e0" stop-opacity=".5"/><stop offset="1" stop-color="#9fe0c0" stop-opacity=".85"/></radialGradient>`;
const superPts = (cx, cy, r, n, k = 40) =>
  Array.from({ length: k }, (_, i) => {
    const a = (i / k) * TAU,
      c = Math.cos(a),
      s = Math.sin(a);
    return [
      cx + r * Math.sign(c) * Math.abs(c) ** (2 / n),
      cy + r * Math.sign(s) * Math.abs(s) ** (2 / n),
    ];
  });
const bulleP = (pts, o = {}) =>
  P({
    jmp: 0,
    ...o,
    pts,
    smooth: o.smooth ?? true,
    fill: "url(#gBulle)",
    defs: BULLE_DEFS,
    stock: "none",
    shade: 0,
    rim: false,
    lift: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.22} ${h * 0.42}Q${w * 0.24} ${h * 0.22} ${w * 0.44} ${h * 0.17}" stroke="#fff" stroke-width="${Math.max(4, w * 0.045)}" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${w * 0.72}" cy="${h * 0.74}" r="${w * 0.035}" fill="#fff" opacity=".8"/>`,
  });
// des gouttelettes qui giclent quand une bulle éclate
const eclat = (x, y, t0, o = {}) => {
  const n = o.n ?? 10,
    r = o.r ?? 150;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.3;
    P({
      layer: o.layer,
      pts: gouttePts(x, y, 9 + (i % 3) * 3),
      smooth: true,
      fill: "#bfe3ff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.55,
      anim: (t) => {
        const k = lin(t, t0, t0 + 0.55);
        return {
          x: r * Math.cos(a) * (1 - (1 - k) ** 2),
          y: r * Math.sin(a) * (1 - (1 - k) ** 2) + 120 * k * k,
          s: 1.2 - 0.7 * k,
          r: (a * 180) / Math.PI + 90,
        };
      },
    });
  }
  sfx(t0, "pop", o.vol ?? 0.5);
};
// Décor J : le jardin. Le nounours, sa baguette carrée et la bassine d'eau savonneuse ; trois autres baguettes
//           (étoile, triangle, cœur) ; plus loin, la table où l'on fabrique le cube en pailles.
{
  const S = set(
    "J",
    [
      ["sky", 0],
      ["world", 1],
    ],
    { res: 1.5 },
  );
  const tFab = cue("a-1", "fabriqué"),
    tAtt = cue("a-1", "Attention"),
    tVoici = cue("a-1", "voici"),
    tPrem = cue("a-1", "première"),
    tMonde = cue("a-1", "monde"),
    tHe = cue("a-1", "Hé"),
    tRonde = cue("a-1", "ronde"),
    G0 = T("g"),
    B0 = T("b"),
    tEtoile = cue("b-1", "étoile"),
    tTri = cue("b-1", "triangle"),
    tCoeur = cue("b-1", "cœur"),
    tBoule = cue("b-1", "boule"),
    tPourquoi = cue("b-2", "pourquoi"),
    tBag = cue("b-2", "baguette"),
    tNon = cue("b-3", "Non"),
    C0 = COUPE.JAR2,
    tFaut = cue("c-1", "faut"),
    tSuffit = cue("c-1", "suffit"),
    tSeule = cue("c-2", "seule"),
    tTire = cue("c-2", "tire"),
    tEclate = cue("c-2", "éclate"),
    tSavon = cue("c-2", "savon"),
    tRegarde = cue("c-2", "Regarde"),
    F0 = COUPE.JAR3,
    tBon = cue("f-1", "Bon"),
    tExiste = cue("f-1", "n'existe"),
    tPresque = cue("f-2", "Presque"),
    K1 = COUPE.TABLE1,
    tCube = cue("f-2", "cube"),
    tPailles = cue("f-2", "pailles"),
    tTrempe = cue("f-2", "Trempe"),
    tSouffle = cue("f-2", "souffle"),
    tMilieu = cue("f-2", "milieu"),
    tCoincee = cue("f-2", "coincée"),
    tDevient = cue("f-2", "devient"),
    Z0 = T("z"),
    tReussi = cue("z-1", "réussi"),
    tAie = cue("z-1", "Aïe"),
    tMoust = cue("z-1", "moustique"),
    tMaxZ = cue("z-1", "Max"),
    tPiquent = cue("z-1", "piquent"),
    tCa = cue("z-2", "Ça"),
    FINZ = lineEnd("z-2"),
    END = SCHED.total;
  const GY = 900; // le sol, là où le nounours est assis
  // ===== le ciel =====
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#8fd0f0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gCielJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58aee8"/><stop offset=".7" stop-color="#c4e9f8"/><stop offset="1" stop-color="#eaf7e0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gCielJ)"/>`,
  });
  P({
    layer: "sky",
    pts: oval(1560, 190, 86, 86, 30),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    pivot: [1560, 190],
    flow: true,
    anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2) }),
  });
  lueur(1560, 190, 420, 420, "#fff6c0", { layer: "sky", a: 0.7, res: 1 });
  for (let i = 0; i < 5; i++)
    cloud(-300, 110 + ((i * 83) % 260), 140 + ((i * 47) % 100), {
      layer: "sky",
      seed: i + 4,
      jmp: 0,
      anim: (t) => ({ x: modulo(t * (16 + i * 5) + i * 520, 2600) }),
    });
  // ===== le fond du jardin =====
  // les collines
  P({
    pts: [
      [-500, 900],
      [-500, 560],
      [200, 470],
      [900, 540],
      [1700, 450],
      [2500, 540],
      [3300, 460],
      [4100, 540],
      [4900, 470],
      [5700, 520],
      [5700, 900],
    ],
    smooth: true,
    fill: "#a9d98a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.75,
  });
  const M1 = maison(380, 770, { s: 1.15, jmp: 0 });
  arbre(1790, 780, { s: 1.35, wind: 1 });
  arbre(5230, 790, { s: 1.5, wind: 1 });
  arbre(3050, 775, { s: 1.1, wind: 1 });
  // la haie
  P({
    pts: (() => {
      const p = [[-500, 900]];
      for (let x = -500; x <= 5700; x += 65)
        p.push([x, 640 + 16 * Math.sin(x * 0.045) + ((x * 7) % 13)]);
      p.push([5700, 900]);
      return p;
    })(),
    smooth: true,
    fill: "#4f9a52",
    stock: "coton",
    lift: 5,
    jmp: 0,
    res: 0.75,
    extra: (w, h) =>
      Array.from(
        { length: 270 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(30 + rnd(i * 7 + 2) * (h - 40))}" rx="17" ry="10" fill="${i % 3 ? "#5fae5f" : "#3f8546"}" transform="rotate(${(i * 37) % 180} ${f1(rnd(i * 3 + 1) * w)} ${f1(30 + rnd(i * 7 + 2) * (h - 40))})"/>`,
      ).join(""),
  });
  // la pelouse
  P({
    pts: rect(-500, 760, 6200, 700, 2, 4),
    fill: "#7cc96a",
    stock: "coton",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 0.75,
    extra: (w, h) => {
      let s = "";
      for (let x = 0; x < w; x += 260)
        s += `<rect x="${x}" y="0" width="130" height="${h}" fill="#8ad477" opacity=".55"/>`;
      for (let i = 0; i < 310; i++) {
        const x = rnd(i * 5 + 3) * w,
          y = 14 + rnd(i * 9 + 1) * (h - 30);
        s += `<path d="M${f1(x)} ${f1(y)}l-7 -20M${f1(x)} ${f1(y)}l2 -24M${f1(x)} ${f1(y)}l9 -18" stroke="#4f9a52" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      }
      return s;
    },
  });
  // les fleurs
  for (let i = 0; i < 34; i++) {
    const x = -300 + ((i * 331) % 5800),
      y = 790 + ((i * 97) % 240);
    if (Math.abs(x - 820) < 260 || Math.abs(x - 1290) < 220) continue;
    P({
      pts: starPts(x, y, 17, 8, 6, i),
      fill: ["#fff", "#ffd84a", "#ff8fb0", "#ff6f4a"][i % 4],
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 10 * Math.sin(t * 2.2 + i), s: 1 + 0.08 * Math.sin(t * 3 + i * 2) }),
    });
  }
  // deux papillons
  for (let i = 0; i < 2; i++) {
    const c = ["#ff8fb0", "#ffd84a"][i];
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({
          x: [1500, 4400][i] + 420 * Math.sin(t * 0.5 + i * 2) + 60 * Math.sin(t * 2.3 + i),
          y: 420 + 110 * Math.sin(t * 0.83 + i) + 30 * Math.sin(t * 3.1),
          r: 14 * Math.sin(t * 1.3 + i),
        }),
      },
      () => {
        for (const d of [-1, 1])
          for (let k = 0; k < 2; k++)
            P({
              pts: [
                [0, 0],
                [d * (k ? 16 : 40), -34],
                [d * (k ? 22 : 50), 4],
                [d * (k ? 12 : 30), 26],
              ],
              smooth: true,
              fill: c,
              stock: "sugar",
              lift: 2,
              jmp: 0,
              flow: true,
              show: (t) => (Math.floor(t * 9 + i) % 2 === 1) === !!k,
            });
        P({ pts: rect(-4, -18, 8, 40), fill: INK, stock: "none", lift: 1, jmp: 0 });
      },
    );
  }
  // ===== les trois autres baguettes, plantées dans une jardinière =====
  const WX = [2010, 2230, 2450],
    WY = 560;
  {
    P({
      pts: [
        [1900, 800],
        [2560, 800],
        [2530, 900],
        [1930, 900],
      ],
      fill: "#c9703c",
      stock: "kraft",
      lift: 6,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="22" fill="#a85a2c"/>`,
    });
    const formes = [
      starPts(WX[0], WY, 80, 38, 5, -Math.PI / 2),
      [
        [WX[1], WY - 84],
        [WX[1] + 86, WY + 62],
        [WX[1] - 86, WY + 62],
      ],
      Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * TAU;
        return [
          WX[2] + 5.2 * 16 * Math.sin(a) ** 3,
          WY -
            5.2 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) -
            8,
        ];
      }),
    ];
    const cols = ["#f2b134", "#2f9fd3", "#e0457b"];
    const tW = [tEtoile, tTri, tCoeur];
    formes.forEach((f, i) => {
      // le manche
      P({
        pts: rect(WX[i] - 7, WY + 60, 14, 250),
        fill: cols[i],
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      // le cadre (un contour épais)
      const n = f.length;
      for (let k = 0; k < n; k++)
        P({
          pts: strip([f[k], f[(k + 1) % n]], 15),
          fill: cols[i],
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
      // la bulle : elle sort avec la forme du cadre, puis elle s'arrondit
      const t1 = tW[i] - 0.1,
        dur = [0.28, 0.24, 0.22];
      const pos = (t) => {
        const u = Math.max(0, t - t1);
        return {
          x: 30 * Math.sin(u * 1.3 + i) + 60 * (1 - Math.exp(-u)),
          y: -150 * (1 - Math.exp(-u * 0.9)) - 22 * u + 10 * Math.sin(u * 2.4 + i),
          sx: 1 + 0.16 * wob(t, t1, 2.6, 2.4),
          sy: 1 - 0.16 * wob(t, t1, 2.6, 2.4),
        };
      };
      group(
        { pivot: [WX[i], WY], flow: true, anim: pos, show: (t) => t > t1 && t < T("c") },
        () => {
          const c = [WX[i], WY];
          const mix = (k) =>
            f.map(([x, y]) => [
              lerp(x, c[0] + (x - c[0]) * 0.9, k),
              lerp(y, c[1] + (y - c[1]) * 0.9, k),
            ]);
          bulleP(mix(0), { smooth: i === 2, show: (t) => t < t1 + dur[0] });
          bulleP(
            f.map(([x, y]) => {
              const a = Math.atan2(y - c[1], x - c[0]),
                r = Math.hypot(x - c[0], y - c[1]);
              return [
                c[0] + Math.cos(a) * lerp(r, 84, 0.55),
                c[1] + Math.sin(a) * lerp(r, 84, 0.55),
              ];
            }),
            { show: (t) => t >= t1 + dur[0] && t < t1 + dur[0] + dur[1] },
          );
          bulleP(superPts(c[0], c[1], 84, 2.5), {
            show: (t) => t >= t1 + dur[0] + dur[1] && t < t1 + dur[0] + dur[1] + dur[2],
          });
          bulleP(oval(c[0], c[1], 86, 86, 36), { show: (t) => t >= t1 + dur[0] + dur[1] + dur[2] });
        },
      );
      sfx(t1, "bulles", 0.25);
    });
  }
  // ===== le nounours et sa baguette =====
  const BX = 820,
    BY = GY,
    BS = 1.5,
    SH = [BX + 56 * BS, BY - 118 * BS]; // l'épaule droite
  const tDip = tAtt + 0.05,
    tBlow = tVoici + 0.35,
    tDet = cue("a-1", "bulle") + 0.15,
    tRond = tMonde + 0.75;
  // l'angle du bras droit (0 = le long du corps)
  const A = (t) =>
    t < G0 + 1
      ? kf(t, [
          [0, 114],
          [tDip, 110],
          [tDip + 0.4, 74, "io"],
          [tDip + 0.8, 74],
          [tVoici + 0.2, 104, "back"],
          [tHe, 104],
          [tHe + 0.3, 84, "out"],
        ]) +
        5 * Math.sin(t * 5) * (1 - E(t, tFab + 0.6, tAtt))
      : t < COUPE.MOL1 + 1
        ? 102 + 4 * Math.sin(t * 1.4)
        : t < COUPE.SAND1 + 1
          ? kf(t, [
              [C0, 104],
              [C0 + 0.25, 104],
              [C0 + 0.6, 74, "io"],
              [tFaut - 0.1, 74],
              [tFaut + 0.3, 104, "back"],
              [tSeule - 0.5, 104],
              [tSeule - 0.15, 74, "io"],
              [tSeule + 0.25, 74],
              [tSeule + 0.6, 104, "back"],
              [tSavon + 0.5, 104],
              [tSavon + 0.8, 74, "io"],
              [tRegarde - 0.25, 74],
              [tRegarde + 0.1, 104, "back"],
            ])
          : kf(t, [
              [F0, 30],
              [tPresque - 0.1, 26],
              [tPresque + 0.25, 120, "back"],
            ]);
  const Fc = (a) => {
    const r = (a * Math.PI) / 180;
    return [
      SH[0] + 9 * Math.cos(r) + 432 * Math.sin(r),
      SH[1] - 9 * Math.sin(r) + 432 * Math.cos(r),
    ];
  };
  const F100 = Fc(104);
  // de l'eau toute seule (scène c), puis de l'eau et du savon
  const eauSeule = (t) => t >= C0 - 0.5 && t < tSavon + 0.75;
  ombreSol(BX, BY + 6, 190, 20, { a: 0.26 });
  const saut = (t) => Math.abs(wob(t, tHe, 2.2, 3)) * 50;
  nounours(BX, BY, {
    s: BS,
    bras: (t, d) =>
      d > 0
        ? A(t)
        : t > tPourquoi - 0.2 && t < tNon + 0.3
          ? 150 + 12 * Math.sin(t * 11)
          : t > tHe && t < G0
            ? 150 * E(t, tHe, tHe + 0.2)
            : t > F0 && t < tPresque
              ? 4
              : t > tPresque
                ? 140
                : 12 + 4 * Math.sin(t * 1.7),
    peur: (t) =>
      (t > tHe && t < G0) ||
      (t > tSuffit + 0.45 && t < tSuffit + 1.2) ||
      (t > tEclate + 0.55 && t < tSavon - 0.2) ||
      (t > tPresque && t < K1 + 0.5),
    anim: (t) => ({
      y: -saut(t),
      sy:
        1 +
        0.012 * Math.sin(t * 2.3) -
        0.05 * E(t, F0, F0 + 0.4) * (1 - E(t, tPresque - 0.1, tPresque + 0.2)),
      r:
        5 * E(t, F0, F0 + 0.4) * (1 - E(t, tPresque - 0.1, tPresque + 0.2)) + 2 * Math.sin(t * 1.1),
    }),
  });
  // la baguette carrée (elle suit le bras)
  group({ pivot: SH, flow: true, anim: (t) => ({ r: -A(t), y: -saut(t) }) }, () => {
    const cx = SH[0] + 9,
      cy = SH[1] + 432,
      h = 82;
    P({
      pts: rect(cx - 8, SH[1] + 120, 16, 232),
      fill: "#d9342b",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    // le film d'eau savonneuse tendu dans le cadre
    P({
      pts: rect(cx - h + 8, cy - h + 8, 2 * h - 16, 2 * h - 16),
      fill: "url(#gBulle)",
      defs: BULLE_DEFS,
      stock: "none",
      shade: 0,
      rim: false,
      lift: 0,
      jmp: 0,
      show: (t) =>
        (t > tDip + 0.8 && t < tBlow + 0.1) ||
        (t > tFaut && t < tSuffit + 0.2) ||
        (t > tSeule + 0.5 && t < tEclate + 0.1) ||
        (t > tRegarde && t < tRegarde + 0.25),
    });
    for (const [x, y, w, hh] of [
      [cx - h, cy - h, 2 * h, 16],
      [cx - h, cy + h - 16, 2 * h, 16],
      [cx - h, cy - h, 16, 2 * h],
      [cx + h - 16, cy - h, 16, 2 * h],
    ])
      P({ pts: rect(x, y, w, hh, x + y, 1), fill: "#d9342b", stock: "sugar", lift: 5, jmp: 0 });
  });
  // le souffle (il vient de la gauche, par-dessus la tête du nounours)
  const souffle = (t1, o = {}) => {
    for (let i = 0; i < 4; i++) {
      const y0 = F100[1] - 210 + i * 34,
        x0 = F100[0] - 520 - i * 30;
      P({
        pts: strip(
          curve(
            [
              [x0, y0],
              [x0 + 70, y0 + 12 + (i % 2) * 8],
              [x0 + 150, y0 + 40],
            ],
            5,
          ),
          10,
          3,
        ),
        fill: "#ffffff",
        stock: "none",
        alpha: 0.9,
        lift: 0,
        rim: false,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => t > t1 + i * 0.05 && t < t1 + 0.5 + i * 0.05,
        anim: (t) => {
          const k = lin(t, t1 + i * 0.05, t1 + 0.5 + i * 0.05);
          return { x: 330 * k, y: 130 * k, sx: 0.6 + k };
        },
      });
    }
    sfx(t1, "souffle", o.vol ?? 0.4);
  };
  // --- la bulle de la scène d'ouverture : elle sort carrée… et elle s'arrondit ---
  {
    souffle(tBlow - 0.05);
    souffle(tBlow + 0.5, { vol: 0.25 });
    const END1 = B0 + 6; // elle flotte encore pendant la scène des trois baguettes
    const pos = (t) => {
      const st = E(t, tBlow, tDet),
        u = Math.max(0, t - tDet),
        w = wob(t, tDet, 2.4, 1.9);
      return {
        x: 150 * st + 250 * (1 - Math.exp(-u * 1.3)) + 26 * u,
        y: 50 * st - 150 * (1 - Math.exp(-u * 0.8)) - 12 * u + 14 * Math.sin(t * 2.3),
        sx: 1 + 0.34 * st * (1 - E(t, tDet, tDet + 0.15)) + 0.2 * w,
        sy: 1 - 0.1 * st * (1 - E(t, tDet, tDet + 0.15)) - 0.2 * w,
        r: 14 * (1 - E(t, tDet, tRond)),
      };
    };
    const d1 = (tRond - tDet) / 3;
    group({ pivot: F100, flow: true, anim: pos, show: (t) => t > tBlow && t < END1 }, () => {
      bulleP(superPts(F100[0], F100[1], 92, 9), {
        smooth: false,
        show: (t) => t < tDet + d1 * 0.9,
      });
      bulleP(superPts(F100[0], F100[1], 96, 4.4), {
        show: (t) => t >= tDet + d1 * 0.9 && t < tDet + d1 * 1.8,
      });
      bulleP(superPts(F100[0], F100[1], 100, 2.8), {
        show: (t) => t >= tDet + d1 * 1.8 && t < tRond,
      });
      bulleP(oval(F100[0], F100[1], 104, 104, 40), { show: (t) => t >= tRond });
    });
    sfx(tDet, "bulles", 0.35);
    sfx(tRond, "chime", 0.35);
  }
  // --- la bassine (devant la baguette quand elle trempe) ---
  const TUBX = 1321,
    TUBY = GY + 10;
  ombreSol(TUBX, TUBY + 40, 220, 18, { a: 0.24 });
  P({
    pts: [
      [TUBX - 200, TUBY - 170],
      [TUBX + 200, TUBY - 170],
      [TUBX + 168, TUBY + 36],
      [TUBX - 168, TUBY + 36],
    ],
    fill: "#2f9fd3",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    extra: (w, h) =>
      `<rect width="${w}" height="20" fill="#1f7fb0"/><rect y="26" width="${w}" height="8" fill="#6fc4ea" opacity=".7"/>`,
  });
  // l'étiquette de la bassine : EAU, ou EAU + SAVON
  for (const k of [0, 1])
    P({
      pts: rect(TUBX - (k ? 62 : 120), TUBY - 112, k ? 124 : 240, 60, 3, 2),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 3,
      rot: -3,
      jmp: 0,
      show: (t) => eauSeule(t) === !!k,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">${k ? "EAU" : "EAU + SAVON"}</text>`,
    });
  // la mousse
  for (let i = 0; i < 9; i++) {
    const x = TUBX - 168 + i * 42,
      y = TUBY - 176 - (i % 3) * 12,
      r = 24 + (i % 3) * 8;
    P({
      pts: oval(x, y, r, r, 14),
      smooth: true,
      fill: "#ffffff",
      stock: "coton",
      alpha: 0.95,
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => !eauSeule(t),
      anim: (t) => ({
        s:
          (1 + 0.07 * Math.sin(t * 2.6 + i)) *
          (t > C0 ? E(t, tSavon + 0.75 + i * 0.04, tSavon + 1.1 + i * 0.04) : 1),
      }),
    });
  }
  // l'éclaboussure quand la baguette trempe
  for (const td of [tDip + 0.38, C0 + 0.58, tSeule - 0.17, tSavon + 0.78])
    eclat(TUBX, TUBY - 170, td, { n: 7, r: 110, vol: 0.2 });
  // le flacon de savon posé dans l'herbe, puis qui verse (scène c)
  {
    const fx = 1620,
      fy = GY + 6,
      v = (t) => E(t, tSavon - 0.55, tSavon - 0.15) - E(t, tSavon + 0.75, tSavon + 1.15);
    group(
      {
        pivot: [fx, fy - 90],
        flow: true,
        anim: (t) => ({ x: -150 * v(t), y: -330 * v(t), r: -125 * v(t) }),
      },
      () => {
        P({
          pts: rect(fx - 44, fy - 150, 88, 150, 3, 3),
          fill: "#57c79a",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<rect x="${w * 0.14}" y="${h * 0.34}" width="${w * 0.72}" height="${h * 0.4}" fill="#fffdf6"/><circle cx="${w / 2}" cy="${h * 0.54}" r="${w * 0.2}" fill="#bfe3ff"/>`,
        });
        P({
          pts: rect(fx - 20, fy - 186, 40, 40, 2, 2),
          fill: "#2f8f6a",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({ pts: rect(fx - 8, fy - 206, 16, 24), fill: "#fffdf6", stock: "none", lift: 4, jmp: 0 });
      },
    );
    for (let i = 0; i < 4; i++)
      P({
        pts: gouttePts(TUBX + 40, TUBY - 470, 16),
        smooth: true,
        fill: "#57c79a",
        stock: "none",
        lift: 1,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => t > tSavon - 0.1 + i * 0.16 && t < tSavon + 0.3 + i * 0.16,
        anim: (t) => ({ y: 290 * lin(t, tSavon - 0.1 + i * 0.16, tSavon + 0.3 + i * 0.16) ** 2 }),
      });
    sfx(tSavon - 0.1, "goutte", 0.4);
    sfx(tSavon + 0.75, "bulles", 0.35);
  }
  // --- scène c : avec de l'eau toute seule, la bulle éclate tout de suite ---
  {
    const essai = (t1, len) => {
      souffle(t1 - 0.05, { vol: 0.3 });
      group(
        {
          pivot: F100,
          flow: true,
          show: (t) => t > t1 && t < t1 + len,
          anim: (t) => {
            const k = lin(t, t1, t1 + len);
            return { x: 120 * k, y: 40 * k, sx: 1 + 0.5 * k, sy: 1 - 0.12 * k, r: 14 };
          },
        },
        () => bulleP(superPts(F100[0], F100[1], 86, 8), { smooth: false }),
      );
      eclat(F100[0] + 130, F100[1] + 44, t1 + len, { n: 12, r: 190 });
    };
    essai(tSuffit + 0.1, 0.4);
    essai(tEclate - 0.1, 0.5);
    // « la peau tire trop fort » : des flèches qui tirent vers le milieu du film
    for (let i = 0; i < 4; i++) {
      const a = (i * 90 + 45) * (Math.PI / 180),
        x = F100[0] + 58 * Math.cos(a),
        y = F100[1] + 58 * Math.sin(a);
      P({
        pts: [
          [x + 26 * Math.cos(a), y + 26 * Math.sin(a) - 0],
          [x - 22 * Math.cos(a) + 16 * Math.sin(a), y - 22 * Math.sin(a) - 16 * Math.cos(a)],
          [x - 22 * Math.cos(a) - 16 * Math.sin(a), y - 22 * Math.sin(a) + 16 * Math.cos(a)],
        ].map(([px, py]) => [2 * x - px, 2 * y - py]),
        fill: "#d9342b",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        snd: false,
        tin: tTire - 0.25 + i * 0.05,
        tout: tEclate - 0.1,
        from: [40 * Math.cos(a), 40 * Math.sin(a), 0],
        pivot: [x, y],
        flow: true,
        anim: (t) => ({
          x: -9 * Math.cos(a) * Math.abs(Math.sin(t * 9)),
          y: -9 * Math.sin(a) * Math.abs(Math.sin(t * 9)),
        }),
      });
    }
    // avec du savon : une belle bulle, que la caméra va regarder de très près
    souffle(tRegarde + 0.1, { vol: 0.3 });
    const t1 = tRegarde + 0.2;
    bulleP(oval(F100[0], F100[1], 120, 120, 44), {
      pivot: F100,
      flow: true,
      show: (t) => t > t1 && t < COUPE.SAND1 + 0.5,
      anim: (t) => {
        const u = t - t1;
        return {
          x: 250 * (1 - Math.exp(-u * 3)),
          y: -40 * (1 - Math.exp(-u * 2)),
          s: 0.3 + 0.7 * E(t, t1, t1 + 0.3),
          sx: 1 + 0.2 * wob(t, t1 + 0.2, 2.6, 2.6),
          sy: 1 - 0.2 * wob(t, t1 + 0.2, 2.6, 2.6),
        };
      },
    });
    sfx(t1, "bulles", 0.3);
  }
  // le « ? » au-dessus de la tête du nounours (b-2)
  P({
    pts: oval(BX + 10, BY - 470, 70, 70, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPourquoi - 0.15,
    tout: tNon + 0.1,
    from: [0, 70, -20],
    to: [0, -70, 10],
    snd: "pop",
    pivot: [BX + 10, BY - 470],
    flow: true,
    anim: (t) => ({ r: 8 * Math.sin(t * 3.4), s: 1 + 0.3 * wob(t, tPourquoi - 0.1, 3, 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="108" fill="${INK}">?</text>`,
  });
  // une petite bulle bien ronde passe en se moquant (f-1)
  bulleP(oval(0, 0, 60, 60, 30), {
    pivot: [0, 0],
    flow: true,
    show: (t) => t > F0 - 0.3 && t < K1 + 0.4,
    anim: (t) => ({
      x: 1650 - 150 * (t - F0),
      y: 560 - 30 * (t - F0) + 30 * Math.sin(t * 2.2),
      s: 1 + 0.05 * Math.sin(t * 5),
    }),
  });
  // ===== la table du jardin : le cube en pailles =====
  const TX = 4300,
    TY = 790; // le dessus de la table
  {
    // les pieds, le plateau, la nappe à carreaux
    for (const d of [-1, 1])
      P({
        pts: [
          [TX + 60 + d * 440 - 22, TY + 20],
          [TX + 60 + d * 440 + 22, TY + 20],
          [TX + 60 + d * 480 + 16, GY + 90],
          [TX + 60 + d * 480 - 16, GY + 90],
        ],
        fill: "#8a5f3a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
    P({
      pts: rect(TX - 520, TY, 1160, 44, 3, 3),
      fill: "#a8743f",
      stock: "board",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: [
        [TX - 480, TY - 6],
        [TX + 600, TY - 6],
        [TX + 620, TY + 90],
        [TX - 500, TY + 90],
      ],
      fill: "#fffdf6",
      stock: "coton",
      lift: 6,
      jmp: 0,
      extra: (w, h) => {
        let s = "";
        for (let x = 0; x < w; x += 80)
          s += `<rect x="${x}" width="40" height="${h}" fill="#e0457b" opacity=".5"/>`;
        for (let y = 0; y < h; y += 48)
          s += `<rect y="${y}" width="${w}" height="24" fill="#e0457b" opacity=".5"/>`;
        return s;
      },
    });
    // le verre de pailles
    const vx = TX - 390;
    [
      ["#f2b134", -14],
      ["#2f9fd3", 4],
      ["#e0457b", 18],
      ["#57c79a", -4],
    ].forEach(([c, r], i) =>
      P({
        pts: rect(vx - 26 + i * 14, TY - 250, 12, 240),
        fill: c,
        stock: "sugar",
        lift: 2,
        rot: r,
        jmp: 0,
      }),
    );
    P({
      pts: [
        [vx - 56, TY - 150],
        [vx + 56, TY - 150],
        [vx + 44, TY - 4],
        [vx - 44, TY - 4],
      ],
      fill: "#cfe9ff",
      stock: "none",
      alpha: 0.6,
      lift: 3,
      jmp: 0,
      extra: (w, h) =>
        `<rect x="${w * 0.12}" y="${h * 0.1}" width="8" height="${h * 0.7}" fill="#fff" opacity=".8"/>`,
    });
  }
  // le nounours de la table (assis sur un tabouret, à gauche)
  const NX = TX - 700,
    NY = TY + 30,
    NS = 1.3;
  P({ pts: rect(NX - 80, NY, 160, 26, 2, 2), fill: "#8a5f3a", stock: "board", lift: 5, jmp: 0 });
  for (const d of [-1, 1])
    P({
      pts: rect(NX + d * 60 - 9, NY + 20, 18, GY + 80 - NY),
      fill: "#8a5f3a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  const bond = (t) =>
    Math.abs(wob(t, tReussi - 0.1, 2.4, 2.2)) * 60 + Math.abs(wob(t, tAie, 3, 4)) * 70;
  nounours(NX, NY, {
    s: NS,
    bras: (t, d) =>
      t > tSouffle - 0.5 && t < Z0 + 0.3
        ? d > 0
          ? 96
          : 14
        : t > Z0 + 0.3 && t < tAie
          ? 150 + 10 * Math.sin(t * 12)
          : t >= tAie && t < tCa
            ? 120 + 30 * Math.sin(t * 22) * (1 - E(t, tAie + 0.5, tAie + 0.9))
            : 16 + 5 * Math.sin(t * 1.6),
    peur: (t) => t > tAie - 0.02 && t < tCa + 0.4,
    anim: (t) => ({ y: -bond(t), sy: 1 + 0.012 * Math.sin(t * 2.4), r: 2 * Math.sin(t * 1.2) }),
  });
  // --- le cube en pailles ---
  const KX = TX - 60,
    KY = 500,
    a = 250;
  const pr3 = (u, v, w) => [KX - a / 2 - 50 + a * u + 112 * w, KY - a / 2 + 44 + a * v - 86 * w];
  const cols4 = ["#f2b134", "#2f9fd3", "#e0457b", "#57c79a"];
  // le trempage : le cube descend dans la bassine, deux fois, et remonte avec ses parois de savon
  const TB = [TX + 370, TY - 4]; // la bassine de la table
  const dipX = (t) => E(t, tTrempe - 0.2, tTrempe + 0.12) - E(t, tTrempe + 1.2, tTrempe + 1.6);
  const dipY = (t) =>
    kf(t, [
      [tTrempe - 0.4, 0],
      [tTrempe - 0.12, -150, "out"],
      [tTrempe + 0.28, 108, "in"],
      [tTrempe + 0.5, 30, "out"],
      [tTrempe + 0.75, 108, "in"],
      [tTrempe + 1.2, -150, "io"],
      [tTrempe + 1.65, 0, "io"],
    ]);
  const tFilm = tTrempe + 0.95;
  const cubeAnim = (t) => ({
    x: (TB[0] - KX - 6) * dipX(t),
    y: dipY(t),
    r: 5 * Math.sin(t * 9) * dipX(t) + 3 * wob(t, tTrempe + 1.65, 2.4, 3),
  });
  const E12 = [];
  for (const [p, q] of [
    [
      [0, 0, 1],
      [1, 0, 1],
    ],
    [
      [1, 0, 1],
      [1, 1, 1],
    ],
    [
      [1, 1, 1],
      [0, 1, 1],
    ],
    [
      [0, 1, 1],
      [0, 0, 1],
    ],
    [
      [0, 0, 0],
      [0, 0, 1],
    ],
    [
      [1, 0, 0],
      [1, 0, 1],
    ],
    [
      [1, 1, 0],
      [1, 1, 1],
    ],
    [
      [0, 1, 0],
      [0, 1, 1],
    ],
    [
      [0, 0, 0],
      [1, 0, 0],
    ],
    [
      [1, 0, 0],
      [1, 1, 0],
    ],
    [
      [1, 1, 0],
      [0, 1, 0],
    ],
    [
      [0, 1, 0],
      [0, 0, 0],
    ],
  ])
    E12.push([p, q]);
  const paille = (i, devant) => {
    const [p, q] = E12[i],
      A0 = pr3(...p),
      A1 = pr3(...q),
      tin = tCube - 0.35 + i * 0.09;
    P({
      pts: strip([A0, A1], 17),
      fill: cols4[i % 4],
      stock: "sugar",
      lift: devant ? 6 : 2,
      jmp: 0,
      tin,
      from: [(i % 2 ? 1 : -1) * 500, -420, (i % 3) * 60 - 60],
      snd: i % 3 ? false : "tic",
      extra: (w, h) =>
        Math.abs(A1[0] - A0[0]) > Math.abs(A1[1] - A0[1])
          ? Array.from(
              { length: 6 },
              (_, k) =>
                `<rect x="${(w * (k + 0.5)) / 6}" width="${w / 14}" height="${h}" fill="#fff" opacity=".55"/>`,
            ).join("")
          : Array.from(
              { length: 6 },
              (_, k) =>
                `<rect y="${(h * (k + 0.5)) / 6}" width="${w}" height="${h / 14}" fill="#fff" opacity=".55"/>`,
            ).join(""),
    });
  };
  const m = 0.34,
    M = 0.66; // le petit cube du milieu
  group({ pivot: [KX, KY], flow: true, anim: cubeAnim }, () => {
    // les pailles du fond
    for (const i of [0, 1, 2, 3, 4, 5, 6, 7]) paille(i, false);
    // les parois de savon : de chaque paille vers le milieu
    E12.forEach(([p, q], i) => {
      const c = (v) => (v ? M : m);
      P({
        pts: [pr3(...p), pr3(...q), pr3(...q.map(c)), pr3(...p.map(c))],
        fill: ["#bfe3ff", "#f6b0e0", "#9fe0c0"][i % 3],
        stock: "none",
        alpha: 0.2,
        shade: 0,
        lift: 0,
        rim: false,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => t > tFilm,
        anim: (t) => ({ o: 0.75 + 0.25 * Math.sin(t * 3 + i) }),
      });
    });
    // au milieu : d'abord une petite paroi carrée, puis la bulle… en cube
    const tB = tMilieu - 0.25;
    P({
      pts: [pr3(m, m, 0.5), pr3(M, m, 0.5), pr3(M, M, 0.5), pr3(m, M, 0.5)],
      fill: "#ffffff",
      stock: "none",
      alpha: 0.45,
      shade: 0,
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => t > tFilm && t < tB,
    });
    const c0 = pr3(0.5, 0.5, 0.5);
    group(
      {
        pivot: c0,
        flow: true,
        show: (t) => t >= tB,
        anim: (t) => ({
          s: 0.2 + 0.8 * E(t, tB, tB + 0.7) + 0.12 * wob(t, tB + 0.7, 2.6, 3),
          r: 2 * Math.sin(t * 2.2),
        }),
      },
      () => {
        const bomb = (pts) => {
          // des faces un peu bombées : on pousse le milieu de chaque côté vers l'extérieur
          const cx = pts.reduce((s, p) => s + p[0], 0) / 4,
            cy = pts.reduce((s, p) => s + p[1], 0) / 4,
            out = [];
          pts.forEach((p, i) => {
            const q = pts[(i + 1) % 4];
            out.push(p);
            for (const [u, k] of [
              [0.2, 0.06],
              [0.5, 0.1],
              [0.8, 0.06],
            ]) {
              const mx = lerp(p[0], q[0], u),
                my = lerp(p[1], q[1], u);
              out.push([mx + (mx - cx) * k, my + (my - cy) * k]);
            }
          });
          return out;
        };
        const faces = [
          [pr3(m, m, 1), pr3(M, m, 1), pr3(M, m, 0), pr3(m, m, 0)], // dessus
          [pr3(M, m, 0), pr3(M, m, 1), pr3(M, M, 1), pr3(M, M, 0)], // côté
          [pr3(m, m, 0), pr3(M, m, 0), pr3(M, M, 0), pr3(m, M, 0)], // devant
        ].map((f) => f.map(([x, y]) => [c0[0] + (x - c0[0]) * 1.25, c0[1] + (y - c0[1]) * 1.25]));
        faces.forEach((f, i) =>
          P({
            pts: bomb(f),
            smooth: true,
            fill: ["#d9efff", "#f6c6ea", "url(#gBulle)"][i],
            defs: BULLE_DEFS,
            stock: "none",
            alpha: i === 2 ? 1 : 0.8,
            shade: 0,
            lift: 0,
            rim: false,
            jmp: 0,
            extra:
              i === 2
                ? (w, h) =>
                    `<rect width="${w}" height="${h}" fill="#bfe3ff" opacity=".25"/><path d="M${w * 0.18} ${h * 0.44}Q${w * 0.2} ${h * 0.2} ${w * 0.44} ${h * 0.17}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`
                : undefined,
          }),
        );
      },
    );
    // les pailles de devant
    for (const i of [8, 9, 10, 11]) paille(i, true);
    // les boules de pâte à modeler aux huit coins
    for (let i = 0; i < 8; i++) {
      const [x, y] = pr3(i & 1, (i >> 1) & 1, (i >> 2) & 1);
      P({
        pts: oval(x, y, 20, 20, 14),
        smooth: true,
        fill: ["#ff8a3c", "#7a4f8f"][i % 2],
        stock: "sugar",
        lift: (i >> 2) & 1 ? 3 : 7,
        jmp: 0,
        tin: tPailles - 0.2 + i * 0.05,
        from: [0, -40, 0],
        snd: false,
      });
    }
  });
  sfx(tPailles + 0.2, "chime", 0.3);
  // la bassine de la table (devant le cube quand il trempe)
  P({
    pts: [
      [TB[0] - 240, TB[1] - 270],
      [TB[0] + 240, TB[1] - 270],
      [TB[0] + 205, TB[1]],
      [TB[0] - 205, TB[1]],
    ],
    fill: "#2f9fd3",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    extra: (w, h) =>
      `<rect width="${w}" height="22" fill="#1f7fb0"/><rect y="30" width="${w}" height="9" fill="#6fc4ea" opacity=".7"/>`,
  });
  for (let i = 0; i < 11; i++) {
    const x = TB[0] - 215 + i * 43,
      y = TB[1] - 278 - (i % 3) * 12,
      r = 26 + (i % 3) * 8;
    P({
      pts: oval(x, y, r, r, 14),
      smooth: true,
      fill: "#ffffff",
      stock: "coton",
      alpha: 0.95,
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({
        s: 1 + 0.07 * Math.sin(t * 2.6 + i) + 0.3 * Math.abs(wob(t, tTrempe + 0.2, 2, 3)),
      }),
    });
  }
  eclat(TB[0], TB[1] - 270, tTrempe + 0.2, { n: 9, r: 170, vol: 0.35 });
  eclat(TB[0], TB[1] - 270, tTrempe + 0.72, { n: 7, r: 130, vol: 0.25 });
  // la longue paille du nounours : il souffle une petite bulle au milieu du cube
  {
    const mouth = [NX + 14, NY - 150 * NS],
      c0 = pr3(0.5, 0.5, 0.5),
      v = (t) => E(t, tSouffle - 0.45, tSouffle - 0.05) - E(t, tCoincee - 0.2, tCoincee + 0.2);
    P({
      pts: strip([mouth, [c0[0] - 26, c0[1] + 6]], 15),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      snd: false,
      flow: true,
      pivot: mouth,
      show: (t) => v(t) > 0.01,
      anim: (t) => ({ sx: v(t), r: 1.5 * Math.sin(t * 14) * v(t) }),
      extra: (w, h) =>
        Array.from(
          { length: 12 },
          (_, k) =>
            `<rect x="${(w * (k + 0.5)) / 12}" width="${w / 30}" height="${h}" fill="#d9342b" opacity=".8" transform="skewX(-20)"/>`,
        ).join(""),
    });
    sfx(tSouffle, "souffle", 0.35);
    sfx(tMilieu - 0.2, "bulles", 0.35);
    sfx(tDevient + 0.5, "chime", 0.4);
  }
  // ===== le moustique =====
  {
    const nez = [NX, NY - 158 * NS];
    const path = curve(
      [
        [NX + 900, NY - 700],
        [NX + 620, NY - 420],
        [NX + 700, NY - 560],
        [NX + 380, NY - 330],
        [NX + 420, NY - 480],
        [NX + 140, NY - 300],
        [nez[0] + 26, nez[1] - 6],
      ],
      10,
    );
    const away = curve(
      [
        [nez[0] + 26, nez[1] - 6],
        [NX + 200, NY - 480],
        [NX + 80, NY - 640],
        [NX + 500, NY - 900],
      ],
      8,
    );
    const tIn = Z0 + 1.5,
      tOut = tCa + 0.2;
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: (t) => t > tIn && t < tOut + 1.4,
        anim: (t) => {
          if (t < tAie) {
            const [x, y] = along(path, lin(t, tIn, tAie));
            return {
              x: x + 8 * Math.sin(t * 40),
              y: y + 8 * Math.cos(t * 33),
              r: 10 * Math.sin(t * 9),
            };
          }
          if (t < tOut)
            return {
              x: nez[0] + 26,
              y: nez[1] - 6 - 3 * Math.abs(Math.sin(t * 7)) - bond(t),
              r: 24,
            };
          const [x, y] = along(away, lin(t, tOut, tOut + 1.4) ** 1.5);
          return { x: x + 8 * Math.sin(t * 40), y, r: -20 };
        },
      },
      () => {
        // les ailes (deux formes de rechange), le corps rayé, la trompe, les pattes
        for (let k = 0; k < 2; k++)
          for (const d of [-1, 1])
            P({
              pts: [
                [4, -8],
                [d * 14 + 20, k ? -62 : -44],
                [d * 30 + 44, k ? -52 : -22],
                [22, -6],
              ],
              smooth: true,
              fill: "#e9f4ff",
              stock: "none",
              alpha: 0.8,
              lift: 1,
              jmp: 0,
              flow: true,
              show: (t) => (t >= tAie && t < tOut ? k === 0 : Math.floor(t * 24) % 2 === k),
            });
        for (const [x1, y1, x2, y2] of [
          [6, 4, -8, 34],
          [14, 6, 14, 40],
          [26, 4, 40, 34],
        ])
          P({
            pts: strip(
              [
                [x1, y1],
                [(x1 + x2) / 2 + 6, (y1 + y2) / 2 - 8],
                [x2, y2],
              ],
              3,
            ),
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
        P({
          pts: strip(
            [
              [-18, 0],
              [-44, 16],
            ],
            3.5,
            1.5,
          ),
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
        P({
          pts: blob(22, 0, 32, 11, 14, 0, 0),
          smooth: true,
          fill: "#4a4a58",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          extra: (w, h) =>
            [0.45, 0.62, 0.79]
              .map((u) => `<rect x="${w * u}" width="${w * 0.07}" height="${h}" fill="#c9cfdb"/>`)
              .join(""),
        });
        P({
          pts: oval(-10, -2, 13, 13, 12),
          smooth: true,
          fill: "#4a4a58",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: oval(-14, -5, 5, 5, 8),
          smooth: true,
          fill: "#d9342b",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
      },
    );
    sfx(tIn, "moustique", 0.4);
    sfx(tOut, "moustique", 0.3);
    onomato("AÏE !", tAie, 1080, 150, { size: 120, dur: 0.9, k: 1 });
    sfx(tAie, "pop-gros", 0.4);
    // le bouton rouge sur le nez
    P({
      pts: oval(nez[0] + 2, nez[1] + 2, 12, 12, 12),
      smooth: true,
      fill: "#e0457b",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: nez,
      flow: true,
      show: (t) => t > tOut + 0.1,
      anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 8), y: -bond(t) }),
    });
  }
  // des bulles qui montent à la fin
  for (let i = 0; i < 8; i++) {
    const x = TX - 500 + i * 150,
      r = 34 + ((i * 17) % 40);
    bulleP(oval(0, 0, r, r, 30), {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tCa - 0.4 + i * 0.12,
      anim: (t) => {
        const u = t - (tCa - 0.4 + i * 0.12);
        return {
          x: x + 40 * Math.sin(u * 1.3 + i),
          y: TY - 60 - 130 * u - 30 * i,
          s: Math.min(1, u * 3),
        };
      },
    });
  }
  sfx(tCa - 0.3, "bulles", 0.4);
  letters("À BIENTÔT !", 700, 96, { layer: "fixed", size: 86, tin: FINZ + 0.25, tout: END + 1 });
  sfx(FINZ + 0.25, "chime", 0.35);
  label(110, 70, "ses faces sont un peu bombées", { tin: tDevient + 0.5, tout: Z0 + 0.6 });
  // ===== la caméra =====
  const bubA = [F100[0] + 400, F100[1] - 120]; // là où flotte la première bulle
  S.cam = (t) =>
    t < G0 + 1
      ? camKeys([
          [0, { x: 1110, y: 590, z: 1.75 }],
          [tAtt, { x: 1090, y: 600, z: 1.66 }, "lin"],
          [tDip + 0.45, { x: 1140, y: 730, z: 1.5 }, "io"],
          [tVoici, { x: 1150, y: 720, z: 1.52 }, "lin"],
          [tVoici + 0.4, { x: 1220, y: 620, z: 1.5 }, "io"],
          [tDet, { x: 1280, y: 620, z: 1.5 }, "lin"],
          [tRond, { x: 1300, y: 590, z: 1.46 }, "io"],
          [tHe, { x: 1290, y: 590, z: 1.5 }, "lin"],
          [tRonde - 0.1, { x: 1300, y: 580, z: 1.54 }, "lin"],
          [tRonde + 0.3, { x: bubA[0] - 40, y: bubA[1] - 30, z: 2.2 }, "io"],
          [G0 + 0.3, { x: bubA[0], y: bubA[1] - 60, z: 2.3 }, "lin"],
        ])(t)
      : t < COUPE.MOL1 + 1
        ? camKeys([
            [B0 - 0.2, { x: 2180, y: 560, z: 1.28 }],
            [tBoule, { x: 2260, y: 500, z: 1.34 }, "lin"],
            [tPourquoi - 0.45, { x: 2280, y: 480, z: 1.36 }, "lin"],
            [tPourquoi, { x: 1010, y: 620, z: 1.55 }, "io"],
            [tNon, { x: 1030, y: 630, z: 1.62 }, "lin"],
            [tNon + 0.5, { x: TUBX, y: 770, z: 1.9 }, "io"],
            [COUPE.MOL1 + 0.1, { x: TUBX, y: 740, z: 3.4 }, "in"],
          ])(t)
        : t < COUPE.SAND1 + 1
          ? camKeys([
              [C0 - 0.2, { x: 1180, y: 660, z: 1.4 }],
              [tSeule, { x: 1200, y: 650, z: 1.46 }, "lin"],
              [tTire - 0.3, { x: F100[0] - 60, y: F100[1] + 20, z: 2.0 }, "io"],
              [tEclate - 0.2, { x: F100[0] - 50, y: F100[1] + 20, z: 2.08 }, "lin"],
              [tEclate + 0.3, { x: 1180, y: 650, z: 1.45 }, "out"],
              [tSavon - 0.5, { x: 1200, y: 640, z: 1.48 }, "lin"],
              [tSavon, { x: 1300, y: 640, z: 1.4 }, "io"],
              [tRegarde, { x: 1320, y: 650, z: 1.44 }, "lin"],
              [tRegarde + 0.6, { x: F100[0] + 250, y: F100[1] - 40, z: 1.9 }, "io"],
              [COUPE.SAND1 + 0.1, { x: F100[0] + 360, y: F100[1] - 40, z: 6 }, "in"],
            ])(t)
          : camKeys([
              [F0 - 0.2, { x: 1000, y: 660, z: 1.5 }],
              [tPresque - 0.1, { x: 980, y: 650, z: 1.66 }, "lin"],
              [K1 - 0.15, { x: 1000, y: 620, z: 1.6 }, "out"],
              [K1 + 0.3, { x: TX - 120, y: 520, z: 1.2 }, "io"],
              [tTrempe - 0.2, { x: TX - 100, y: 510, z: 1.28 }, "lin"],
              [tTrempe + 0.25, { x: TX + 110, y: 560, z: 1.28 }, "io"],
              [tTrempe + 1.1, { x: TX + 120, y: 560, z: 1.3 }, "lin"],
              [tTrempe + 1.6, { x: TX - 160, y: 500, z: 1.3 }, "io"],
              [tMilieu, { x: TX - 150, y: 500, z: 1.36 }, "lin"],
              [tCoincee + 0.3, { x: KX + 10, y: KY, z: 2.1 }, "io"],
              [Z0, { x: KX + 14, y: KY - 4, z: 2.3 }, "lin"],
              [Z0 + 0.6, { x: TX - 330, y: 500, z: 1.3 }, "io"],
              [tAie - 0.1, { x: TX - 340, y: 500, z: 1.34 }, "lin"],
              [tAie + 0.35, { x: NX + 60, y: NY - 240, z: 2.5 }, "out"],
              [tCa, { x: NX + 70, y: NY - 240, z: 2.7 }, "lin"],
              [tCa + 0.8, { x: TX - 250, y: 480, z: 1.16 }, "io"],
              [END + 1, { x: TX - 230, y: 450, z: 1.22 }, "lin"],
            ])(t);
}
