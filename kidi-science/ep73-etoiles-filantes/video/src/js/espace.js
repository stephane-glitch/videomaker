/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor E : l'espace. Trois endroits du même décor :
//       1) une vraie étoile : un soleil énorme (la Terre est minuscule à côté)… et très, très loin (on recule : ce n'est plus qu'un point)
//       2) le grain de poussière, à la loupe, à côté d'un grain de sable : la même taille
//       3) le grain à côté d'un gros caillou =====
{
  const S = set(
    "E",
    [
      ["sky", 0.03],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const E0 = COUPE.SOLEIL,
    tSoleil = cue("b-3", "soleil"),
    tEnorme = cue("b-3", "énorme"),
    tTres = cue("b-3", "très"),
    tLoin = cue("b-3", "loin"),
    G0 = COUPE.GRAIN,
    tGrain = cue("b-3", "grain"),
    tPoussiere = cue("b-3", "poussière"),
    tGros = cue("b-3", "gros"),
    tSable = cue("b-3", "sable"),
    G1 = COUPE.CENT,
    K0 = COUPE.GROS,
    tCaillou = cue("e-1", "caillou"),
    tPlusGros = cue("e-1", "gros"),
    K1 = COUPE.BOLIDE,
    X2 = 30000, // l'endroit du grain
    X3 = 60000; // l'endroit du gros caillou
  // ---------- le fond : la nuit de l'espace, pleine d'étoiles ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1200, 7000, 3600),
    fill: "#0f1430",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 6; k++)
    lueur(-400 + k * 900, 200 + 600 * rnd(k * 3), 900, 700, k % 2 ? "#3a3f8a" : "#5a3a8a", {
      layer: "sky",
      a: 0.4,
    });
  semis(-1200, -1000, 5200, 2200, 260, { layer: "sky", r: 8 });
  // ---------- 1) le soleil : énorme, avec ses flammes ; la Terre, minuscule, à côté ----------
  const SX = 760,
    SY = 560,
    SR = 400;
  soleil(SX, SY, SR);
  // la Terre, toute petite : une bille bleue et verte
  const TX = 1500,
    TY = 700;
  P({
    pts: oval(TX, TY, 15, 15, 14),
    smooth: true,
    fill: "#3d8fd0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    tin: tEnorme - 0.2,
    from: [0, 40, 0],
    snd: "pop",
    over: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="${w * 0.2}" ry="${h * 0.16}" fill="#7fc46a"/>`,
  });
  // la flèche qui montre la Terre
  P({
    pts: arrowPts(TX + 190, TY - 150, 150, 142, 28),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tEnorme,
    tout: tTres,
    from: [50, -40, 0],
    to: [50, -40, 0],
    snd: false,
    flow: true,
    anim: (t) => ({ x: -10 * Math.abs(Math.sin(t * 6)), y: 8 * Math.abs(Math.sin(t * 6)) }),
  });
  carte(TX + 290, TY - 250, "la Terre", {
    fs: 54,
    rot: 4,
    tin: tEnorme + 0.05,
    tout: tTres,
    to: [0, -50, 8],
  });
  // ---------- 2) le grain de poussière et le grain de sable, sous la même loupe ----------
  const LX = X2 + 960,
    LY = 560;
  // un bout de Terre, en bas à gauche
  P({
    pts: oval(X2 + 180, 1500, 900, 900, 50),
    smooth: true,
    fill: "#3d8fd0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
    flow: true,
    pivot: [X2 + 180, 1500],
    anim: (t) => ({ r: t * 1.2 }),
    extra: continents(0),
  });
  lueur(X2 + 180, 1500, 1040, 1040, "#8fd3ff", { a: 0.35, blend: "screen" });
  // le vrai grain : presque invisible, avec une flèche
  P({
    pts: oval(LX - 520, LY - 240, 5, 5, 8),
    smooth: true,
    fill: "#c9c0b8",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.5 * Math.sin(t * 8) }),
  });
  P({
    pts: arrowPts(LX - 700, LY - 380, 160, 38, 28),
    fill: JAUNE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: G0 + 0.3,
    tout: tPoussiere + 0.2,
    from: [-60, -50, 0],
    to: [-60, -50, 0],
    flow: true,
    anim: (t) => ({ x: 10 * Math.abs(Math.sin(t * 6)), y: 8 * Math.abs(Math.sin(t * 6)) }),
  });
  // la grande loupe : elle arrive, et montre le grain en très gros
  const loupeIn = tGrain - 0.3;
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > loupeIn,
      anim: (t) => ({
        s: kf(t, [
          [loupeIn, 0.1],
          [loupeIn + 0.3, 1.06, "out"],
          [loupeIn + 0.5, 1, "io"],
        ]),
        r: 2 * Math.sin(t * 1.4),
      }),
    },
    () => {
      P({
        pts: rrect(LX + 300, LY + 300, 70, 300, 26, 4),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 8,
        jmp: 0,
        rot: -40,
        pivot: [LX + 330, LY + 310],
      });
      P({
        pts: oval(LX, LY, 470, 470, 44),
        smooth: true,
        fill: "#e6c36a",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        res: 1,
      });
      P({
        pts: oval(LX, LY, 425, 425, 44),
        smooth: true,
        fill: "#1c2550",
        stock: "coton",
        lift: 0,
        jmp: 0,
        res: 1,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.3}" cy="${h * 0.2}" rx="${w * 0.2}" ry="${h * 0.07}" fill="#fff" opacity=".18" transform="rotate(-30 ${w * 0.3} ${h * 0.2})"/>`,
      });
      // le grain de poussière (gris), puis le grain de sable (blond) : ils ont la même taille
      grain(LX - 170, LY - 10, 130, {
        visage: (t) => (t > tSable - 0.2 ? 3 : 0),
        anim: (t) => ({ y: 10 * Math.sin(t * 2.2), r: 5 * Math.sin(t * 1.5) }),
      });
      grain(LX + 190, LY + 10, 128, {
        fill: "#e6c98a",
        fill2: "#c9a45a",
        seed: 9,
        regard: -0.3,
        show: (t) => t > tGros - 0.25,
        visage: (t) => (t > tSable - 0.2 ? 3 : 0),
        anim: (t) => ({
          s: kf(t, [
            [tGros - 0.25, 0.1],
            [tGros, 1.1, "out"],
            [tGros + 0.15, 1, "io"],
          ]),
          y: 10 * Math.sin(t * 2.2 + 1.5),
          r: -5 * Math.sin(t * 1.5),
        }),
      });
      // le signe égal, entre les deux
      for (const dy of [-22, 22])
        P({
          pts: rrect(LX - 28, LY + dy - 9, 76, 18, 9, 2),
          fill: "#fffdf6",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          tin: tSable - 0.2 + (dy > 0 ? 0.06 : 0),
          from: [0, dy > 0 ? 50 : -50, 0],
          snd: dy > 0 ? false : "pop",
        });
    },
  );
  sfx(loupeIn, "pop", 0.3);
  sfx(tGros - 0.2, "pop", 0.26);
  carte(LX + 190, LY + 250, "un grain de sable", {
    fs: 50,
    rot: -3,
    fill: "#fbefc9",
    tin: tSable - 0.35,
    tout: G1 + 0.4,
  });
  // ---------- 3) le grain et le gros caillou ----------
  const QX = X3 + 960;
  P({
    pts: oval(X3 + 1700, 1700, 1000, 1000, 50),
    smooth: true,
    fill: "#3d8fd0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
    extra: continents(4),
  });
  lueur(X3 + 1700, 1700, 1140, 1140, "#8fd3ff", { a: 0.35, blend: "screen" });
  // le petit grain : il flotte, tranquille… puis lève les yeux vers le gros
  grain(QX - 430, 600, 60, {
    regard: 0.9,
    visage: (t) => (t > tCaillou + 0.2 ? 2 : 0),
    anim: (t) => ({
      y: 14 * Math.sin(t * 2),
      r: 6 * Math.sin(t * 1.3),
      x: -60 * E(t, tCaillou, tCaillou + 0.5),
    }),
  });
  // le gros caillou : il entre par la droite
  grain(QX + 260, 520, 300, {
    seed: 12,
    fill: "#6a605a",
    fill2: "#4a4038",
    regard: -0.8,
    visage: (t) => (t > tPlusGros - 0.1 ? 1 : 0),
    anim: (t) => ({
      x: 1300 * (1 - E(t, K0 + 0.2, tCaillou + 0.3)),
      y: 18 * Math.sin(t * 1.3),
      r: 8 * Math.sin(t * 0.9) + 30 * (1 - E(t, K0 + 0.2, tCaillou + 0.3)),
    }),
  });
  sfx(K0 + 0.3, "whoosh", 0.3);
  signe(QX - 300, 330, "?", { tin: tPlusGros, tout: K1 + 0.4 });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // le soleil, énorme ; puis on recule très, très loin : il devient un point parmi les autres
    [E0 - 0.3, { x: 900, y: 560, z: 1.0 }],
    [tEnorme, { x: 940, y: 560, z: 0.96 }, "lin"],
    [tTres - 0.1, { x: 1100, y: 600, z: 0.9 }, "io"],
    [tLoin + 0.25, { x: 900, y: 560, z: 0.035 }, "in"],
    [G0 - 0.02, { x: 900, y: 560, z: 0.03 }, "lin"],
    // le grain, à la loupe
    [G0, { x: X2 + 700, y: 500, z: 1.1 }, "hold"],
    [tGrain - 0.3, { x: X2 + 720, y: 500, z: 1.14 }, "lin"],
    [tGrain + 0.3, { x: LX - 20, y: LY + 20, z: 0.94 }, "io"],
    [G1 + 0.3, { x: LX, y: LY + 20, z: 1.0 }, "lin"],
    // le gros caillou
    [K0 - 0.3, { x: QX - 300, y: 560, z: 1.3 }, "hold"],
    [tCaillou, { x: QX - 100, y: 560, z: 1.0 }, "io"],
    [K1 + 0.3, { x: QX - 60, y: 560, z: 1.04 }, "lin"],
  ]);
  S.ones = (t) => t > tTres - 0.2 && t < G0;
}
