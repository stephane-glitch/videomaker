/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor I : ce que Zoé imagine. 1) un flamant qui a pris un coup de soleil  2) un flamant timide qui rougit =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const I0 = COUPE.IDEES,
    I1 = COUPE.TIMIDE,
    FIN = COUPE.REPAS,
    tSoleil = cue("b-7", "soleil"),
    tNon = cue("b-7", "Non"),
    tRougit = cue("b-7", "rougit"),
    tTimide = cue("b-7", "timide"),
    GY = 880;
  // ---------- 1) la plage ----------
  P({
    pts: rect(-500, -700, 2900, 1500),
    fill: "#bfe6f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-500, 520, 2900, 400),
    fill: "#5fb8d6",
    stock: "coton",
    lift: 1,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 14 },
        (_, i) =>
          `<rect x="${f1(rnd(i * 2 + 1) * w)}" y="${f1(30 + rnd(i * 5 + 3) * (h - 90))}" width="${90 + (i % 3) * 50}" height="8" rx="4" fill="#fff" opacity=".6"/>`,
      ).join(""),
  });
  P({
    pts: band(-500, 2400, GY - 80, 1700, 5, 14, 160),
    fill: "#f3dfa8",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // un soleil énorme, qui tape
  group(
    { pivot: [1480, 230], flow: true, anim: (t) => ({ r: t * 30, s: 1 + 0.08 * Math.sin(t * 8) }) },
    () => {
      P({
        pts: starPts(1480, 230, 300, 190, 14),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  P({
    pts: oval(1480, 230, 170, 170, 30),
    smooth: true,
    fill: "#ffec9a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="14" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="14" fill="${INK}"/><path d="M${w * 0.34} ${h * 0.62}q${w * 0.16} ${h * 0.16} ${w * 0.32} 0" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  // la serviette, le parasol replié, le tube de crème
  P({
    pts: rect(380, GY - 30, 640, 90, 3, 3),
    fill: "#3d7fb8",
    stock: "coton",
    lift: 3,
    jmp: 0,
    rot: -2,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".7"/>`,
  });
  P({
    pts: rrect(1130, GY - 150, 90, 170, 20, 3),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: 12,
    over: (w, h) =>
      `<rect y="${h * 0.3}" width="${w}" height="${h * 0.36}" fill="#f2b134"/><circle cx="${w / 2}" cy="${h * 0.48}" r="14" fill="#fff"/>`,
  });
  P({
    pts: rrect(1150, GY - 190, 50, 44, 8, 2),
    fill: "#e0473a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 12,
  });
  // le flamant : rose, puis rouge écrevisse
  const cuit = (t) => E(t, tSoleil - 0.3, tSoleil + 0.5);
  const pose1 = {
    s: 1.05,
    cou: (t) => 6 * Math.sin(t * 2) + 10 * wob(t, tSoleil, 3, 5),
    anim: (t) => ({ y: -14 * Math.abs(wob(t, tSoleil + 0.2, 4, 5)) }),
  };
  flamant(700, GY, { ...pose1 });
  flamant(700, GY, {
    ...pose1,
    fill: "#e8402f",
    aile: "#c8301f",
    patte: "#e8402f",
    anim: (t) => ({ ...pose1.anim(t), a: cuit(t) }),
    show: (t) => cuit(t) > 0.01 && t < I1,
  });
  // la fumée du coup de soleil
  for (let i = 0; i < 4; i++)
    P({
      pts: blob(0, 0, 30, 26, 10, i + 2, 0.18),
      smooth: true,
      fill: "#ffffff",
      stock: "coton",
      lift: 8,
      jmp: 0,
      flow: true,
      show: (t) => t > tSoleil && t < I1,
      anim: (t) => {
        const u = modulo((t - tSoleil) * 1.2 + i / 4, 1);
        return { x: 640 + i * 44, y: GY - 420 - 220 * u, s: 0.5 + u, a: 0.9 * (1 - u) };
      },
    });
  sfx(tSoleil, "pop", 0.3);
  // ---------- 2) le flamant timide ----------
  const X2 = 4000;
  fondLac(X2 - 500, 2900, GY);
  lueur(X2 + 900, 300, 1100, 700, "#ffe3ee", { a: 0.6 });
  // celui qui offre une fleur
  flamant(X2 + 1300, GY, {
    s: 1.0,
    d: -1,
    cou: (t) => 14 + 6 * Math.sin(t * 2.4),
    anim: (t) => ({ x: 500 * (1 - E(t, I1, I1 + 0.5)) }),
    more: (q, b) => {
      P({ ...b, pts: rect(...q(250, -640), 10, 150), fill: "#4f8a44", stock: "roche", lift: 3 });
      P({
        ...b,
        pts: starPts(...q(255, -650), 54, 26, 7, 0.2),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
      });
      P({
        ...b,
        pts: oval(...q(255, -650), 20, 20, 10),
        smooth: true,
        fill: "#e0803a",
        stock: "sugar",
        lift: 3,
      });
    },
  });
  // le timide : il rougit jusqu'aux pattes et se tortille
  const rougit = (t) => E(t, tRougit - 0.2, tTimide);
  const pose2 = {
    s: 1.05,
    plie: true,
    cou: (t) => -6 + 8 * Math.sin(t * 5) * rougit(t),
    anim: (t) => ({ r: 3 * Math.sin(t * 6) * rougit(t) }),
  };
  flamant(X2 + 640, GY, { ...pose2, fill: PALE, aile: "#f3cfd6", patte: "#f1c3c8" });
  flamant(X2 + 640, GY, {
    ...pose2,
    anim: (t) => ({ ...pose2.anim(t), a: rougit(t) }),
    show: (t) => rougit(t) > 0.01,
  });
  // les cœurs
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 30, 30, 10),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tRougit - 0.1,
      free: `<path d="M0 22C-34 -2 -22 -30 0 -12C22 -30 34 -2 0 22Z" fill="#e0473a"/>`,
      anim: (t) => {
        const u = modulo((t - tRougit) * 0.7 + i / 5, 1);
        return {
          x: X2 + 760 + i * 80 + 30 * Math.sin(u * 7 + i),
          y: GY - 560 - 240 * u,
          s: 0.8 + 0.8 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  // ---------- 3) plus tard : le nounours se rêve en flamant rose ----------
  const X3 = 8000,
    tRoseN = cue("e-1", "rose"),
    tRateN = cue("e-2", "Raté");
  fondLac(X3 - 500, 2900, GY);
  lueur(X3 + 900, 300, 1100, 700, "#ffe3ee", { a: 0.6 });
  flamant(X3 + 380, GY, { s: 0.95, plie: true, cou: (t) => 6 * Math.sin(t * 2) });
  flamant(X3 + 1560, GY, { s: 0.95, d: -1, plie: true, cou: (t) => 6 * Math.sin(t * 2 + 1) });
  nounours(X3 + 960, GY + 20, {
    s: 2.1,
    fill: "#f47a9c",
    bras: (t, d) => 130 + 16 * Math.sin(t * 6 + d),
    peur: (t) => t > tRateN - 0.05,
    anim: (t) => ({
      y: -30 * Math.abs(Math.sin(t * 5)) * (t < tRateN ? 1 : 0),
      r: 4 * Math.sin(t * 2.5),
    }),
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(
        X3 + 960 + 420 * Math.cos(i * 1.05),
        GY - 330 + 330 * Math.sin(i * 1.05),
        36,
        11,
        4,
      ),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: t * 90, s: 0.6 + 0.5 * Math.abs(Math.sin(t * 5 + i)) }),
    });
  interdit(960, 520, 300, { layer: "hud", tin: tRateN - 0.05, tout: tRateN + 1, snd: "pop-gros" });
  // ---------- le cadre de nuages : on est dans l'imagination de Zoé ----------
  for (let i = 0; i < 26; i++) {
    const u = i / 26,
      per = u * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer: "hud",
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
  // « non » : la croix, sur chaque idée
  interdit(960, 520, 300, { layer: "hud", tin: tNon - 0.05, tout: I1 - 0.05, snd: "pop-gros" });
  interdit(960, 520, 300, { layer: "hud", tin: FIN - 0.3, tout: FIN + 0.2, snd: "pop-gros" });
  S.cam = camKeys([
    [I0 - 0.2, { x: 900, y: 520, z: 1.12 }],
    [tNon, { x: 860, y: 500, z: 1.3 }, "lin"],
    [I1 - 0.02, { x: 850, y: 500, z: 1.34 }, "lin"],
    [I1, { x: X2 + 1000, y: 520, z: 1.12 }, "hold"],
    [tTimide, { x: X2 + 800, y: 470, z: 1.4 }, "io"],
    [FIN + 0.3, { x: X2 + 780, y: 460, z: 1.48 }, "lin"],
    [tRoseN - 0.5, { x: X3 + 960, y: 520, z: 1.06 }, "hold"],
    [tRateN + 0.8, { x: X3 + 960, y: 480, z: 1.3 }, "lin"],
  ]);
}
// ===== Décor K : la cuisine. Une passoire : l'eau passe, les pâtes restent =====
{
  const S = set("K", [["world", 1]], { res: 1.5 });
  const K0 = COUPE.PASSOIRE,
    FIN = COUPE.LAMELLES,
    TY = 860;
  P({
    pts: rect(-500, -700, 2900, 1700),
    fill: "#bfe0e6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/>`,
  });
  lueur(960, 300, 1300, 800, "#fff6dc", { a: 0.5 });
  // l'évier et le robinet
  P({
    pts: rect(-500, TY, 2900, 120, 2, 2),
    fill: "#e2d5b4",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-500, TY + 110, 2900, 800),
    fill: "#b5824a",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  P({ pts: rrect(560, TY - 30, 800, 70, 20, 3), fill: "#aab4bd", stock: "sugar", lift: 4, jmp: 0 });
  P({
    pts: strip(
      curve(
        [
          [1500, TY],
          [1500, 420],
          [1380, 340],
          [1260, 400],
        ],
        8,
      ),
      44,
    ),
    fill: "#c9d2da",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // une étagère et ses bocaux
  P({ pts: rect(60, 330, 520, 26, 3, 2), fill: "#8a5a2c", stock: "kraft", lift: 8, jmp: 0 });
  [
    ["#e0473a", 100],
    ["#f2b134", 240],
    ["#5f9a4c", 380],
  ].forEach(([c, x]) => {
    P({
      pts: rrect(x, 210, 100, 122, 18, 3),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      alpha: 0.9,
    });
    P({ pts: rrect(x - 6, 186, 112, 30, 8, 2), fill: "#fbf8f0", stock: "sugar", lift: 5, jmp: 0 });
  });
  // l'eau qui traverse la passoire
  for (let i = 0; i < 9; i++)
    P({
      pts: rrect(0, 0, 12, 90, 6, 2),
      fill: "#8fd3f0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo((t - K0) * 2.2 + rnd(i * 3), 1);
        return { x: 760 + i * 50, y: 560 + 280 * u, a: 0.9 * (1 - u * 0.6) };
      },
    });
  // la passoire, tenue par la souris : elle la secoue
  const secoue = (t) => 10 * Math.sin((t - K0) * 14);
  group(
    { pivot: [960, 470], flow: true, anim: (t) => ({ r: 0.6 * secoue(t), y: 0.8 * secoue(t) }) },
    () => {
      // les pâtes
      for (let i = 0; i < 9; i++)
        P({
          pts: strip(
            curve(
              [
                [700 + i * 54, 430],
                [730 + i * 54, 380 - (i % 3) * 20],
                [770 + i * 54, 420],
              ],
              6,
            ),
            20,
          ),
          fill: "#f6d77a",
          stock: "coton",
          lift: 3,
          jmp: 0,
          pivot: [730 + i * 54, 420],
          flow: true,
          anim: (t) => ({
            y: -16 * Math.abs(Math.sin((t - K0) * 14 + i)),
            r: 8 * Math.sin((t - K0) * 14 + i * 2),
          }),
        });
      P({
        pts: Array.from({ length: 15 }, (_, k) => [
          660 + k * 43,
          430 + 190 * Math.sin((Math.PI * k) / 14) ** 0.7,
        ]),
        smooth: true,
        fill: "#e0473a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          Array.from(
            { length: 24 },
            (_, k) =>
              `<circle cx="${w * (0.2 + (k % 8) * 0.085)}" cy="${h * (0.22 + Math.floor(k / 8) * 0.2)}" r="9" fill="#7a1f1a"/>`,
          ).join(""),
      });
      P({ pts: rrect(640, 410, 640, 36, 16, 3), fill: "#c8301f", stock: "sugar", lift: 7, jmp: 0 });
      for (const e of [-1, 1])
        P({
          pts: rrect(960 + e * 350 - 40, 400, 80, 30, 14, 3),
          fill: "#c8301f",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
    },
  );
  souris(1560, TY + 4, {
    s: 1.2,
    bras: (t, d) => (d < 0 ? 110 + 0.6 * secoue(t) : 14),
    anim: (t) => ({ y: -0.6 * Math.abs(secoue(t)) }),
  });
  sfx(K0 + 0.1, "bulles", 0.3);
  S.cam = camKeys([
    [K0 - 0.2, { x: 1000, y: 540, z: 1.1 }],
    [FIN + 0.3, { x: 960, y: 520, z: 1.3 }, "lin"],
  ]);
}
// ===== Décor Q : le bec de très près. 1) ses lamelles, comme un peigne  2) la langue, qui fait la pompe =====
{
  const S = set(
    "Q",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.6 },
  );
  const Q0 = COUPE.LAMELLES,
    Q1 = COUPE.POMPE,
    FIN = COUPE.PLUME1,
    tBec = cue("c-5", "bec"),
    tLam = cue("c-5", "lamelles"),
    tPeigne = cue("c-5", "peigne"),
    tLangue = cue("c-5", "langue"),
    tPompe = cue("c-5", "pompe"),
    tAspire = cue("c-5", "aspire"),
    tRecrache = cue("c-5", "recrache"),
    tPlusieurs = cue("c-5", "plusieurs");
  // sous l'eau
  P({
    pts: rect(-900, -900, 8000, 2900),
    fill: "#7ccbd0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(960, 100, 1500, 800, "#d8fbff", { a: 0.6 });
  for (let i = 0; i < 12; i++)
    P({
      pts: [
        [-300 + i * 520, -400],
        [-160 + i * 520, -400],
        [-420 + i * 520, 1500],
        [-600 + i * 520, 1500],
      ],
      fill: "#ffffff",
      alpha: 0.09,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.4 + i) }),
    });
  bubbles(200, 100, 300, 800, 5, { r: 10 });
  // ---------- 1) le bord du bec : une rangée de lamelles ----------
  // le bec, énorme, la tête en bas : le dessus rose pâle, le bout noir
  P({
    pts: [
      [-300, 250],
      [600, 210],
      [1300, 300],
      [1750, 520],
      [1700, 640],
      [1200, 520],
      [500, 470],
      [-300, 500],
    ],
    smooth: true,
    fill: "#fdeef0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<path d="M${w * 0.7} 0H${w}V${h}H${w * 0.62}Z" fill="${INK}"/>`,
  });
  // l'autre moitié du bec, dessous, entrouverte
  P({
    pts: [
      [-300, 640],
      [500, 660],
      [1200, 720],
      [1640, 800],
      [1500, 900],
      [900, 860],
      [-300, 840],
    ],
    smooth: true,
    fill: "#f6dde0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<path d="M${w * 0.74} 0H${w}V${h}H${w * 0.66}Z" fill="${INK}"/>`,
  });
  // les lamelles : de fines lames serrées, qui se dressent une à une
  for (let i = 0; i < 34; i++) {
    const x = 60 + i * 44,
      y = 486 + (i > 22 ? (i - 22) * 9 : 0);
    P({
      pts: rrect(x - 9, y, 18, 150, 8, 2),
      fill: "#b08a8a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: i > 22 ? (i - 22) * 1.4 : 0,
      pivot: [x, y],
      tin: tLam - 0.5 + i * 0.03,
      from: [0, -60, 0],
      snd: i % 6 ? false : "tic",
      flow: true,
      anim: (t) => ({ sy: 1 + 0.12 * Math.sin(t * 7 + i * 0.5) * E(t, tPeigne - 0.3, tPeigne) }),
    });
  }
  // l'eau qui file entre les lamelles ; une crevette trop grosse reste coincée
  for (let i = 0; i < 10; i++)
    P({
      pts: oval(0, 0, 9, 9, 8),
      smooth: true,
      fill: "#e4fbff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tLam && t < Q1,
      anim: (t) => {
        const u = modulo((t - tLam) * 0.9 + i / 10, 1);
        return { x: 126 + i * 132, y: 430 + 330 * u, a: Math.sin(Math.PI * u) };
      },
    });
  crevette(900, 470, {
    s: 0.42,
    d: 1,
    plein: () => 1,
    show: (t) => t > tLam + 0.3 && t < Q1,
    anim: (t) => ({ y: -6 * Math.abs(Math.sin(t * 9)), r: 4 * Math.sin(t * 7) }),
  });
  // le peigne, pour comparer : une carte fixe à l'écran
  P({
    layer: "hud",
    pts: rect(1380, 70, 440, 300, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: 3,
    tin: tPeigne - 0.4,
    tout: Q1 - 0.1,
    from: [80, -60, 10],
    over: (w, h) =>
      `<rect x="${w * 0.12}" y="${h * 0.24}" width="${w * 0.76}" height="${h * 0.2}" rx="10" fill="#3d7fb8"/>` +
      Array.from(
        { length: 16 },
        (_, k) =>
          `<rect x="${w * 0.14 + k * w * 0.046}" y="${h * 0.42}" width="${w * 0.024}" height="${h * 0.36}" rx="4" fill="#3d7fb8"/>`,
      ).join(""),
  });
  label(130, 90, "DES LAMELLES", { tin: tLam - 0.1, tout: tPeigne - 0.5 });
  // ---------- 2) dans le bec : la langue fait la pompe ----------
  const X2 = 4000,
    CYb = 560,
    // la cadence : lente quand on explique, puis la vraie (plusieurs fois par seconde)
    phase = (t) =>
      t < tPlusieurs
        ? 0.55 * (t - tAspire + 0.25)
        : 0.55 * (tPlusieurs - tAspire + 0.25) + 4.5 * (t - tPlusieurs),
    ph = (t) => (t < tAspire - 0.25 ? 0 : phase(t)),
    recul = (t) => 0.5 - 0.5 * Math.cos(TAU * ph(t)), // 0 : la langue est en avant ; 1 : elle a reculé (le bec est plein d'eau)
    aspire = (t) => Math.sin(TAU * ph(t)) > 0;
  // le bec en coupe : une gouttière, ouverte à gauche (le bout), la gorge à droite
  P({
    pts: [
      [X2 + 200, CYb - 240],
      [X2 + 1900, CYb - 300],
      [X2 + 2300, CYb - 260],
      [X2 + 2300, CYb - 170],
      [X2 + 1900, CYb - 190],
      [X2 + 200, CYb - 150],
    ],
    fill: "#fdeef0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect width="${w * 0.14}" height="${h}" fill="${INK}"/>`,
  });
  P({
    pts: [
      [X2 + 200, CYb + 150],
      [X2 + 1900, CYb + 190],
      [X2 + 2300, CYb + 170],
      [X2 + 2300, CYb + 260],
      [X2 + 1900, CYb + 300],
      [X2 + 200, CYb + 240],
    ],
    fill: "#f6dde0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect width="${w * 0.14}" height="${h}" fill="${INK}"/>`,
  });
  // la tête du flamant, au bout du bec (elle est à l'envers : l'œil est en bas)
  P({
    pts: oval(X2 + 2720, CYb + 20, 520, 480, 30),
    smooth: true,
    fill: ROSE,
    stock: "coton",
    lift: 3,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.2}" cy="${h * 0.74}" r="44" fill="#fff"/><circle cx="${w * 0.19}" cy="${h * 0.74}" r="24" fill="${INK}"/>`,
  });
  // l'intérieur du bec, plein d'eau
  P({ pts: rect(X2 + 200, CYb - 152, 2100, 304), fill: "#a9e3e8", stock: "none", lift: 0, jmp: 0 });
  // les lamelles, en bas, près du bout : l'eau ressort par là
  for (let i = 0; i < 14; i++)
    P({
      pts: rrect(X2 + 420 + i * 44, CYb + 150, 16, 100, 7, 2),
      fill: "#b08a8a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  // l'eau : elle entre par le bout quand la langue recule, elle ressort entre les lamelles quand la langue avance
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 13, 13, 8),
      smooth: true,
      fill: "#e4fbff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tAspire - 0.25,
      anim: (t) => {
        const r = recul(t),
          yy = CYb - 110 + (i % 4) * 70;
        if (aspire(t)) return { x: X2 - 60 + (260 + 60 * i) * r, y: yy, a: 0.9 };
        return {
          x: X2 + 430 + i * 38,
          y: lerp(yy, CYb + 330 + (i % 3) * 40, 1 - r),
          a: 0.9 * r + 0.1,
        };
      },
    });
  // les crevettes : elles entrent avec l'eau, et elles restent
  for (let i = 0; i < 7; i++) {
    const te = tAspire - 0.2 + (i < 3 ? i * 1.82 + 0.3 * i : 4.4 + (i - 3) * 0.24);
    crevette(0, 0, {
      s: 0.34,
      d: 1,
      plein: () => 1,
      show: (t) => t > te,
      anim: (t) => {
        const u = E(t, te, te + 0.5);
        return {
          x: lerp(X2 - 200, X2 + 760 + i * 120, u),
          y: CYb - 70 + (i % 3) * 70 + 8 * Math.sin(t * 9 + i),
          r: 6 * Math.sin(t * 7 + i),
        };
      },
    });
  }
  // la langue : un gros piston rose, qui recule et avance
  group({ pivot: [X2 + 1700, CYb], flow: true, anim: (t) => ({ x: 330 * recul(t) }) }, () => {
    P({
      pts: rrect(X2 + 1300, CYb - 138, 1500, 276, 120, 6),
      fill: "#e87a8a",
      stock: "coton",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, k) =>
            `<ellipse cx="${w * 0.08 + k * 34}" cy="${h * (0.3 + 0.4 * (k % 2))}" rx="9" ry="6" fill="#f6a8b4"/>`,
        ).join(""),
    });
  });
  // les flèches : elle aspire, elle recrache
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(160, 540, 300, 0, 50),
    fill: "#2c7fb8",
    stock: "sugar",
    lift: 6,
    tin: tAspire - 0.15,
    tout: tRecrache - 0.2,
    from: [-200, 0, 0],
    snd: "pop",
  });
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(620, 800, 220, 90, 50),
    fill: "#2c7fb8",
    stock: "sugar",
    lift: 6,
    tin: tRecrache - 0.15,
    tout: tPlusieurs - 0.1,
    from: [0, -160, 0],
    snd: "pop",
  });
  label(130, 90, "LA LANGUE POMPE", { tin: tPompe - 0.2, tout: tPlusieurs + 0.3 });
  for (let k = 0; k < 6; k++) sfx(tPlusieurs + k * 0.22, "tic", 0.2);
  S.cam = camKeys([
    [Q0 - 0.2, { x: 700, y: 520, z: 0.92 }],
    [tLam, { x: 760, y: 540, z: 1.0 }, "lin"],
    [tLam + 0.5, { x: 900, y: 580, z: 1.5 }, "io"],
    [Q1 - 0.02, { x: 1000, y: 590, z: 1.6 }, "lin"],
    [Q1, { x: X2 + 1250, y: CYb, z: 0.8 }, "hold"],
    [tAspire, { x: X2 + 1200, y: CYb, z: 0.86 }, "lin"],
    [tRecrache, { x: X2 + 900, y: CYb + 60, z: 1.1 }, "io"],
    [tPlusieurs, { x: X2 + 940, y: CYb + 60, z: 1.16 }, "lin"],
    [tPlusieurs + 0.5, { x: X2 + 1200, y: CYb, z: 0.9 }, "io"],
    [FIN + 0.3, { x: X2 + 1220, y: CYb, z: 0.96 }, "lin"],
  ]);
  S.ones = (t) => t > tPlusieurs;
}
