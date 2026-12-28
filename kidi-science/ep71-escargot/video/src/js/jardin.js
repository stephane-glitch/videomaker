/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor S : la fausse piste. L'allée du jardin vue de dessus : le serpent zigzague, l'escargot file tout droit =====
{
  const S = set(
    "S",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const S0 = COUPE.SERPENT,
    tTortille = cue("b-5", "tortille"),
    tComme = cue("b-5", "comme"),
    tRate = cue("b-6", "Raté"),
    tSerp = cue("b-6", "serpent"),
    tOndule = cue("b-6", "ondule"),
    tGauche = cue("b-6", "gauche"),
    tDroite = cue("b-6", "droite"),
    tEsc = cue("b-6", "L'escargot"),
    tFile = cue("b-6", "file"),
    tDroit = cue("b-6", "droit"),
    tTrain = cue("b-6", "train"),
    tSes = cue("b-6", "Ses"),
    tCachees = cue("b-6", "cachées"),
    tSous = cue("b-6", "sous"),
    Y1 = 400, // la piste du serpent
    Y2 = 1250; // la piste de l'escargot, plus bas dans l'allée
  // la pelouse
  P({
    pts: rect(-900, -900, 4600, 3600),
    fill: "#86b85c",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".3"/>`,
  });
  // l'allée de sable
  P({
    pts: band(-900, 3700, 140, 1560, 5, 26, 190),
    smooth: true,
    fill: "#e6cf9c",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // des touffes d'herbe, des pâquerettes, des cailloux, des feuilles
  for (let i = 0; i < 26; i++) {
    const x = -300 + rnd(i * 3.7 + 1) * 3400,
      haut = i % 2,
      y = haut ? -60 + rnd(i * 5.1) * 150 : 1620 + rnd(i * 5.1) * 200;
    P({
      pts: starPts(x, y, 46 + (i % 3) * 14, 16, 7, i),
      fill: i % 3 ? "#6fa34c" : "#5d9040",
      stock: "roche",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      anim: (t) => ({ r: 5 * Math.sin(t * 1.3 + i) }),
    });
  }
  for (const [x, y, r] of [
    [240, 40, 40],
    [820, -10, 30],
    [1560, 60, 36],
    [2300, 20, 32],
    [520, 1700, 36],
    [1300, 1660, 30],
    [2100, 1720, 40],
    [2900, 1650, 34],
  ])
    paquerette(x, y, r);
  for (let i = 0; i < 30; i++) {
    const x = -200 + rnd(i * 2.9 + 4) * 3400,
      y = 230 + rnd(i * 7.3 + 2) * 1260,
      // pas de caillou sur les deux pistes
      yy = Math.abs(y - Y1) < 130 ? Y1 + 190 : Math.abs(y - Y2) < 110 ? Y2 - 170 : y;
    P({
      pts: blob(x, yy, 12 + (i % 4) * 6, 9 + (i % 3) * 5, 8, i, 0.2),
      smooth: true,
      fill: ["#b9a888", "#a89a80", "#cfc2a4"][i % 3],
      stock: "roche",
      lift: 2,
      jmp: 0,
    });
  }
  for (const [x, y, r] of [
    [700, 760, 30],
    [1750, 820, -50],
    [2500, 700, 110],
  ])
    P({
      pts: [
        [x - 70, y],
        [x - 20, y - 34],
        [x + 60, y - 10],
        [x + 80, y + 6],
        [x + 20, y + 32],
        [x - 30, y + 26],
      ],
      smooth: true,
      fill: "#d98a3a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      rot: r,
      extra: (w, h) =>
        `<path d="M${w * 0.06} ${h * 0.5}L${w * 0.94} ${h * 0.56}" stroke="#a8602a" stroke-width="4"/>`,
    });
  // le seau et la pelle de Zoé, une flaque, le tuyau d'arrosage
  P({
    pts: oval(2050, 780, 110, 110, 26),
    smooth: true,
    fill: "#e0473a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(2050, 780, 84, 84, 24),
    smooth: true,
    fill: "#a8322a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    pts: bague(2050, 780, 128, 12, 40),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    alpha: 0.9,
  });
  group({ pivot: [1760, 980], anim: () => ({ r: -32 }) }, () => {
    P({ pts: rrect(1660, 966, 190, 28, 12, 3), fill: "#f2b134", stock: "sugar", lift: 5, jmp: 0 });
    P({ pts: rrect(1840, 936, 120, 88, 30, 4), fill: "#2c7fb8", stock: "sugar", lift: 5, jmp: 0 });
  });
  P({
    pts: blob(1180, 830, 230, 110, 14, 7, 0.14),
    smooth: true,
    fill: "#a9d3e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.85,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="${w * 0.2}" ry="${h * 0.1}" fill="#fff" opacity=".7"/>`,
  });
  P({
    pts: strip(
      curve(
        [
          [-400, 1000],
          [-60, 900],
          [240, 1010],
          [470, 900],
          [520, 760],
        ],
        10,
      ),
      34,
    ),
    fill: "#3f8f5a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(496, 700, 50, 76, 10, 3),
    fill: "#f2b134",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    rot: 12,
  });
  // une coccinelle qui traverse l'allée, sans se presser
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ x: 1500 + 18 * (t - S0), y: 900 - 9 * (t - S0), r: -26 }),
    },
    () => {
      P({
        pts: oval(0, 0, 24, 20, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.3} ${h / 2}H${w}" stroke="${INK}" stroke-width="3"/><circle cx="${w * 0.5}" cy="${h * 0.28}" r="4" fill="${INK}"/><circle cx="${w * 0.5}" cy="${h * 0.72}" r="4" fill="${INK}"/><circle cx="${w * 0.72}" cy="${h * 0.3}" r="3" fill="${INK}"/><circle cx="${w * 0.72}" cy="${h * 0.7}" r="3" fill="${INK}"/>`,
      });
      P({ pts: oval(22, 0, 10, 12, 8), smooth: true, fill: INK, stock: "none", lift: 0, jmp: 0 });
    },
  );
  // ----- 1. ce que Zoé imagine : un escargot qui se tortille comme un serpent -----
  const hx1 = (t) => -260 + 430 * Math.min(t - S0, tRate - S0) - 60 * E(t, tRate, tRate + 0.25);
  serpent(Y1, 84, 96, hx1, {
    n: 22,
    s: 1.35,
    fill: CORPS,
    fill2: CORPS2,
    coquille: true,
    antennes: true,
    show: (t) => t < tRate + 0.5,
  });
  onomato("RATÉ !", tRate + 0.02, 660, 380, { dur: 1.0, size: 150 });
  sfx(tRate, "pop-gros", 0.4);
  // ----- 2. le vrai serpent : il ondule de gauche à droite -----
  const hx2 = (t) => -200 + 620 * Math.max(0, t - tSerp + 0.55);
  // la trace qu'il laisse dans le sable : elle se dessine derrière sa tête
  for (let k = 0; k < 44; k++) {
    const x = -160 + k * 62;
    P({
      pts: strip(
        [0, 1, 2, 3].map((j) => [x + j * 21, Y1 + 84 * Math.sin((x + j * 21) / 96)]),
        26,
      ),
      fill: "#c7ab70",
      stock: "none",
      lift: 0,
      jmp: 0,
      show: (t) => t > tSerp - 0.55 && hx2(t) > x + 700,
    });
  }
  serpent(Y1, 84, 96, hx2, { n: 30, s: 1.25, show: (t) => t > tSerp - 0.6 });
  sfx(tSerp - 0.4, "souffle", 0.3);
  // gauche, droite : deux petites flèches qui battent au-dessus et au-dessous de la piste
  for (const e of [-1, 1])
    P({
      layer: "hud",
      jmp: 0,
      pts: arrowPts(960, 540 + e * 110, 150, e > 0 ? 90 : -90, 30),
      fill: "#e0473a",
      stock: "sugar",
      lift: 6,
      tin: (e < 0 ? tGauche : tDroite) - 0.1,
      tout: tEsc - 0.1,
      from: [0, -e * 80, 0],
      snd: "pop",
      flow: true,
      anim: (t) => ({ y: e * 16 * Math.abs(Math.sin(t * 7)) }),
    });
  // ----- 3. l'escargot : tout droit, comme un train -----
  const ex = (t) => 760 + 46 * (t - tEsc);
  // sa trace de bave, toute droite
  P({
    pts: rrect(-400, Y2 - 34, 3000, 68, 30, 3),
    fill: BAVE,
    alpha: 0.75,
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.7,
    flow: true,
    anim: (t) => ({ x: ex(t) - 2600 - 150 }),
    extra: (w, h) =>
      Array.from(
        { length: 40 },
        (_, k) =>
          `<ellipse cx="${k * 76 + 30}" cy="${h * 0.34}" rx="24" ry="5" fill="#fff" opacity=".9"/>`,
      ).join(""),
  });
  // les rails du train : deux rails et des traverses, qui se posent devant lui
  for (let k = 0; k < 16; k++)
    P({
      pts: rect(600 + k * 86, Y2 - 92, 22, 184, k, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 2,
      jmp: 0,
      tin: tTrain - 0.25 + k * 0.035,
      tout: tSes - 0.1 + k * 0.02,
      from: [0, -70, 12],
      to: [0, 70, -12],
      snd: k % 4 === 0 ? "tic" : false,
    });
  for (const e of [-1, 1])
    P({
      pts: rect(560, Y2 + e * 66 - 8, 1420, 16, 3, 1),
      fill: "#9aa3ad",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      tin: tTrain - 0.2,
      tout: tSes - 0.1,
      from: [-200, 0, 0],
      to: [200, 0, 0],
      snd: false,
    });
  escargotDessus(0, Y2, { s: 1.15, anim: (t) => ({ x: ex(t) }) });
  // la fumée de la locomotive : des bouffées qui sortent de la coquille
  for (let i = 0; i < 5; i++)
    P({
      pts: blob(0, 0, 34, 30, 10, i + 3, 0.16),
      smooth: true,
      fill: "#fbf8f0",
      stock: "coton",
      lift: 10,
      jmp: 0,
      flow: true,
      show: (t) => t > tTrain - 0.15 && t < tSes + 0.3,
      anim: (t) => {
        const u = modulo((t - tTrain + 0.15) * 1.3 + i / 5, 1);
        return {
          x: ex(t) - 30 - 240 * u,
          y: Y2 - 30 - 150 * u,
          s: 0.5 + 1.3 * u,
          a: 0.95 * (1 - u),
        };
      },
    });
  // ----- 4. ses vagues restent cachées dessous : la loupe magique montre le pied à travers la coquille -----
  const LX = ex(tCachees + 0.6) + 10,
    loupe = (t) => E(t, tCachees - 0.45, tCachees - 0.05);
  const rond = clipbox(LX - 190, Y2 - 190, 380, 380, "world", true);
  P({
    into: rond,
    pts: oval(LX, Y2, 190, 190, 30),
    smooth: true,
    fill: "#e9f6fb",
    stock: "none",
    lift: 0,
    jmp: 0,
    show: (t) => t > tCachees - 0.1,
  });
  dessous(0, Y2, 0.68, {
    into: rond,
    horiz: true,
    sansCoquille: true,
    vitesse: 0.8,
    show: (t) => t > tCachees - 0.1,
    anim: (t) => ({ x: ex(t) + 10 }),
  });
  group(
    {
      pivot: [LX, Y2],
      flow: true,
      show: (t) => t > tCachees - 0.5,
      anim: (t) => ({ y: -700 * (1 - loupe(t)), r: 6 * wob(t, tCachees - 0.05, 3, 5) }),
    },
    () => {
      P({
        pts: rrect(LX + 130, Y2 + 150, 60, 300, 24, 3),
        fill: "#3a3a44",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        rot: -40,
        pivot: [LX + 150, Y2 + 150],
      });
      P({ pts: bague(LX, Y2, 196, 30), fill: "#3a3a44", stock: "sugar", lift: 9, jmp: 0 });
    },
  );
  sfx(tTrain - 0.1, "tchou", 0.3);
  sfx(tCachees - 0.4, "whoosh", 0.22);
  sfx(tCachees, "chime", 0.3);
  S.cam = camKeys([
    [S0 - 0.2, { x: 700, y: 420, z: 1.2 }],
    [tRate, { x: 900, y: 420, z: 1.26 }, "lin"],
    [tRate + 0.6, { x: 930, y: 420, z: 1.4 }, "out"],
    [tSerp - 0.5, { x: 940, y: 420, z: 1.42 }, "lin"],
    [tSerp - 0.2, { x: 1000, y: 430, z: 1.05 }, "io"],
    [tDroite + 0.5, { x: 1300, y: 440, z: 1.1 }, "lin"],
    [tEsc + 0.2, { x: 900, y: 1200, z: 1.1 }, "io"],
    [tDroit, { x: 940, y: 1230, z: 1.2 }, "lin"],
    [tTrain + 0.3, { x: 1000, y: 1240, z: 1.34 }, "io"],
    [tSes, { x: 1010, y: 1240, z: 1.38 }, "lin"],
    [tCachees, { x: LX, y: 1250, z: 1.7 }, "io"],
    [COUPE.TAPIS + 0.3, { x: LX + 20, y: 1250, z: 1.86 }, "lin"],
  ]);
}
