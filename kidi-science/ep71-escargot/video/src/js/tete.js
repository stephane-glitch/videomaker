/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor Y : la tête de l'escargot en gros plan (1), puis l'escargot qui suit une odeur jusqu'aux fraises (2) =====
{
  const S = set(
    "Y",
    [
      ["far", 0.3, 6],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.6 },
  );
  const Y0 = COUPE.TETE,
    GY = 940,
    K = 3,
    HX = 620, // sous le milieu du pied
    q = (dx, dy) => [HX + dx * K, GY + dy * K],
    tYeux = cue("d-1", "yeux"),
    tBout = cue("d-2", "bout"),
    tGrandes = cue("d-2", "grandes"),
    tFroles = cue("d-2", "frôles"),
    tRentre = cue("d-2", "rentre"),
    tGant = cue("d-2", "gant"),
    tPetites = cue("d-2", "petites"),
    tBas = cue("d-2", "bas"),
    tSentir = cue("d-2", "sentir"),
    tGouter = cue("d-2", "goûter"),
    tHaut = cue("d-5", "là-haut"),
    tBien = cue("d-5", "bien"),
    FIN1 = COUPE.FLOU,
    O0 = COUPE.ODEURS,
    tRepas = cue("d-6", "repas"),
    tSuit = cue("d-6", "suit"),
    tOdeurs = cue("d-6", "odeurs"),
    FIN = COUPE.LANGUE;
  // ----- le fond : le ciel, la haie floue, des fleurs -----
  P({
    layer: "far",
    pts: rect(-1500, -1500, 9000, 3600),
    fill: "#cfe6f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "far",
      pts: blob(-400 + i * 760, 600 + 120 * rnd(i * 3), 480, 420, 14, i + 2, 0.14),
      smooth: true,
      fill: i % 2 ? "#6b9a52" : "#5d8a4a",
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.4,
    });
  for (let i = 0; i < 16; i++)
    P({
      layer: "far",
      pts: oval(-300 + i * 400 + 200 * rnd(i), 520 + 220 * rnd(i * 3), 50, 50, 12),
      smooth: true,
      fill: ["#f6d0e0", "#fff3b8", "#ffffff"][i % 3],
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.5,
    });
  lueur(900, 0, 1700, 800, "#ffffff", { a: 0.45 });
  // le sol : l'herbe, des brins, des trèfles
  P({
    pts: band(-1500, 7500, GY, 2400, 6, 8, 170),
    fill: "#86b85c",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 60; i++) {
    const x = -500 + i * 110 + 60 * rnd(i * 3),
      hh = 70 + 110 * rnd(i * 7 + 1);
    P({
      pts: [
        [x - 15, GY + 8],
        [x + 30 * (rnd(i) - 0.5), GY - hh],
        [x + 15, GY + 8],
      ],
      fill: i % 2 ? "#6fa34c" : "#5d9040",
      stock: "roche",
      lift: 1,
      jmp: 0,
      pivot: [x, GY],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.5 + i) }),
    });
  }
  // ----- 1) la tête, énorme -----
  const frole = (t) => E(t, tFroles - 0.5, tFroles),
    rentre = (t) =>
      E(t, tRentre - 0.15, tRentre + 0.15) * (1 - E(t, tPetites - 0.7, tPetites - 0.2));
  escargot(HX, GY, {
    s: K,
    show: (t) => t < O0,
    rentre: (t, i) => (i === 1 ? rentre(t) : 0),
    flaire: (t) => E(t, tBas - 0.2, tBas + 0.2) * (1 - E(t, tHaut - 0.3, tHaut)),
    anim: (t) => ({ y: -8 * Math.abs(wob(t, tRentre, 4, 6)) }),
  });
  // les deux yeux brillent quand on en parle
  for (const [dx, dy] of [
    [196, -292],
    [262, -276],
  ])
    P({
      pts: starPts(...q(dx + 16, dy - 14), 34, 10, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: tBout - 0.05 + (dx > 200 ? 0.15 : 0),
      tout: tGrandes + 0.6,
      snd: dx > 200 ? false : "chime",
      flow: true,
      anim: (t) => ({ r: t * 90, s: 0.7 + 0.4 * Math.abs(Math.sin(t * 6)) }),
    });
  // la souris, juchée sur un champignon, frôle un œil du bout de sa plume
  const MX = q(262, -276)[0] + 372,
    MY = q(262, -276)[1] + 330;
  group(
    {
      pivot: [MX, GY],
      flow: true,
      show: (t) => t > tFroles - 1 && t < tPetites,
      anim: (t) => ({
        x:
          900 * (1 - E(t, tFroles - 1, tFroles - 0.45)) +
          1100 * E(t, tPetites - 0.6, tPetites - 0.1),
      }),
    },
    () => {
      // le champignon
      P({
        pts: rrect(MX - 40, MY + 10, 80, GY - MY, 26, 3),
        fill: "#fbf3df",
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: Array.from({ length: 13 }, (_, k) => [
          MX - 190 + k * 31.7,
          MY + 30 - 110 * Math.sin((Math.PI * k) / 12) ** 0.8,
        ]),
        smooth: true,
        fill: "#d9503f",
        stock: "coton",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="20" fill="#fff"/><circle cx="${w * 0.56}" cy="${h * 0.3}" r="15" fill="#fff"/><circle cx="${w * 0.76}" cy="${h * 0.6}" r="18" fill="#fff"/>`,
      });
      souris(MX + 20, MY - 60, {
        s: 1.0,
        bras: (t, d) => (d < 0 ? 96 + 14 * Math.sin(t * 9) * frole(t) : 14),
        peur: (t) => t > tRentre - 0.1,
        anim: (t) => ({ y: -30 * Math.abs(wob(t, tRentre, 3.4, 5)), r: -6 * frole(t) }),
        more: (qq, b) => {
          // la plume
          group(
            {
              pivot: qq(-66, -118),
              flow: true,
              anim: (t) => ({ r: 8 * Math.sin(t * 9) * frole(t) * (1 - rentre(t)) }),
            },
            () => {
              P({
                ...b,
                pts: [
                  qq(-60, -118),
                  qq(-150, -150),
                  qq(-300, -186),
                  qq(-392, -196),
                  qq(-300, -150),
                  qq(-150, -116),
                ],
                smooth: true,
                fill: "#7fc4e6",
                stock: "coton",
                lift: 3,
                extra: (w, h) =>
                  `<path d="M${w} ${h * 0.86}L0 ${h * 0.1}" stroke="#fff" stroke-width="5"/>`,
              });
            },
          );
        },
      });
    },
  );
  sfx(tRentre - 0.05, "boing", 0.36);
  // ----- les deux petites antennes : elles sentent la fraise et goûtent la feuille -----
  const FX = q(284, -98)[0] + 520,
    FY = q(284, -98)[1] + 40;
  fraise(FX, FY, {
    s: 1.5,
    show: (t) => t > tPetites - 0.3 && t < O0,
    anim: (t) => ({
      x: 900 * (1 - E(t, tPetites - 0.3, tPetites + 0.2)),
      r: 8 * Math.sin(t * 2),
      y: -20 * Math.abs(wob(t, tPetites + 0.2, 3, 5)),
    }),
  });
  // l'odeur : des rubans roses qui flottent de la fraise jusqu'aux petites antennes
  for (let i = 0; i < 5; i++)
    P({
      pts: strip(
        [
          [0, -44],
          [16, -14],
          [-6, 14],
          [10, 44],
        ],
        13,
      ),
      smooth: true,
      fill: "#f08ab0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tSentir - 0.5 && t < O0,
      anim: (t) => {
        const u = modulo((t - tSentir) * 0.55 + i / 5, 1);
        return {
          x: FX - 130 - 330 * u,
          y: FY - 20 + 40 * Math.sin(u * 8 + i),
          a: 0.9 * Math.sin(Math.PI * u),
          s: 0.7 + 0.7 * u,
          r: 30 * Math.sin(u * 6 + i),
        };
      },
    });
  // le gant : on rentre un doigt à l'intérieur, comme l'antenne
  carteTxt(110, 80, 380, 340, "", {
    tin: tGant - 0.5,
    tout: tPetites - 0.2,
    dessin: (W, H) =>
      `<rect x="${W * 0.28}" y="${H * 0.46}" width="${W * 0.44}" height="${H * 0.44}" rx="24" fill="#3d7fb8"/>` +
      [0, 1, 2, 3]
        .map(
          (k) =>
            `<rect x="${W * 0.28 + k * W * 0.112}" y="${H * (k === 1 ? 0.42 : 0.14)}" width="${W * 0.096}" height="${H * (k === 1 ? 0.1 : 0.38)}" rx="16" fill="${k === 1 ? "#2a5f8f" : "#3d7fb8"}"/>`,
        )
        .join("") +
      `<rect x="${W * 0.15}" y="${H * 0.52}" width="${W * 0.16}" height="${H * 0.12}" rx="16" fill="#3d7fb8"/><path d="M${W * 0.44} ${H * 0.14}v${H * 0.2}m-14 -20l14 20l14 -20" stroke="#d9482f" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  label(130, 90, "LES YEUX", { tin: tBout - 0.1, tout: tFroles - 0.6 });
  label(130, 90, "SENTIR ET GOÛTER", { tin: tSentir - 0.15, tout: tHaut - 0.3, fs: 52 });
  pointInt(1640, 240, { layer: "hud", tin: tYeux - 0.2, tout: tBout - 0.2 });
  pointInt(1640, 240, { layer: "hud", tin: tBien - 0.3, tout: FIN1 });
  // ----- 2) plus loin dans le jardin : il suit l'odeur jusqu'aux fraises -----
  const X2 = 4600,
    ex = (t) => X2 + 300 + 40 * (t - O0);
  // le fraisier : des feuilles et trois fraises
  for (const [dx, dy, s, r] of [
    [1400, -150, 0.9, -10],
    [1560, -90, 0.7, 14],
    [1260, -70, 0.6, 24],
  ])
    fraise(X2 + dx, GY + dy, { s, anim: (t) => ({ r: r + 4 * Math.sin(t * 1.8 + dx) }) });
  for (let i = 0; i < 7; i++)
    P({
      pts: starPts(X2 + 1180 + i * 70, GY - 40 - 60 * (i % 2), 76, 50, 5, i),
      smooth: true,
      fill: i % 2 ? "#4f8a44" : "#5f9a4c",
      stock: "roche",
      lift: 4,
      jmp: 0,
    });
  // le ruban d'odeur, long et ondulé, qui mène du fraisier jusqu'à lui
  for (let i = 0; i < 14; i++)
    P({
      pts: strip(
        [
          [0, -30],
          [14, -10],
          [-4, 10],
          [10, 30],
        ],
        12,
      ),
      smooth: true,
      fill: "#f08ab0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > O0 - 0.4,
      anim: (t) => {
        const u = modulo((t - O0) * 0.3 + i / 14, 1),
          x = X2 + 1180 - 760 * u;
        return x < ex(t) + 210
          ? { o: 0 }
          : {
              x,
              y: GY - 150 + 50 * Math.sin(u * 14 + i * 0.3),
              a: 0.85 * Math.sin(Math.PI * u),
              r: 90 + 30 * Math.sin(u * 9 + i),
            };
      },
    });
  traceBave(X2 - 400, X2 + 1200, GY - 4, {
    h: 14,
    grandit: (t) => clamp((ex(t) - 130 - X2 + 400) / 1600),
  });
  escargot(0, GY - 6, {
    s: 0.9,
    show: (t) => t > O0 - 0.5,
    flaire: () => 1,
    vagues: () => 1,
    anim: (t) => ({ x: ex(t) }),
  });
  // le nez en l'air : un petit cœur quand il a trouvé
  P({
    pts: oval(0, 0, 30, 30, 10),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tOdeurs,
    free: `<path d="M0 22C-34 -2 -22 -30 0 -12C22 -30 34 -2 0 22Z" fill="#e0473a"/>`,
    anim: (t) => ({
      x: ex(t) + 250,
      y: GY - 420 - 40 * E(t, tOdeurs, tOdeurs + 0.5),
      s: 1.4 * E(t, tOdeurs, tOdeurs + 0.2) * (1 + 0.15 * Math.sin(t * 9)),
    }),
  });
  sfx(tOdeurs, "pop", 0.3);
  S.cam = camKeys([
    [Y0 - 0.2, { x: 800, y: 520, z: 0.92 }],
    [tBout - 0.2, { x: 840, y: 500, z: 0.98 }, "lin"],
    [tBout + 0.3, { x: 1260, y: 150, z: 1.36 }, "io"],
    [tFroles - 0.6, { x: 1280, y: 150, z: 1.4 }, "lin"],
    [tFroles - 0.1, { x: 1470, y: 240, z: 1.2 }, "io"],
    [tGant + 0.5, { x: 1480, y: 250, z: 1.24 }, "lin"],
    [tPetites, { x: 1640, y: 640, z: 1.3 }, "io"],
    [tGouter + 0.4, { x: 1680, y: 650, z: 1.38 }, "lin"],
    [tHaut, { x: 1240, y: 170, z: 1.5 }, "io"],
    [FIN1 + 0.3, { x: 1250, y: 150, z: 1.66 }, "lin"],
    [O0 - 0.3, { x: X2 + 700, y: 640, z: 1.2 }, "hold"],
    [tSuit, { x: X2 + 760, y: 640, z: 1.26 }, "lin"],
    [tOdeurs + 0.4, { x: X2 + 1000, y: 660, z: 1.5 }, "io"],
    [FIN + 0.3, { x: X2 + 1020, y: 660, z: 1.56 }, "lin"],
  ]);
}
// ===== Décor O : ce que voit l'escargot. D'abord l'image nette (ce que nous voyons, nous), puis la sienne : toute floue =====
{
  const S = set(
    "O",
    [
      ["flou", 1, 26],
      ["net", 1],
      ["hud", 0],
    ],
    { res: 1 },
  );
  const O0 = COUPE.FLOU,
    tFlou = cue("d-6", "flou"),
    tClair = cue("d-6", "clair"),
    tSombre = cue("d-6", "sombre"),
    tTout = cue("d-6", "tout", 2),
    FIN = COUPE.ODEURS,
    net = (t) => 1 - E(t, tFlou - 0.5, tFlou + 0.1),
    GY = 860;
  // le même jardin, posé deux fois : sur le calque net (qui s'efface) et sur le calque flou
  for (const L of ["flou", "net"]) {
    const b = { layer: L, jmp: 0 };
    group(
      {
        pivot: [960, 540],
        flow: true,
        anim: (t) => (L === "net" ? { a: net(t) } : null),
        show: (t) => L === "flou" || net(t) > 0.01,
      },
      () => {
        P({
          ...b,
          pts: rect(-400, -400, 2720, 1900),
          fill: "#bfe0f2",
          stock: L === "net" ? "coton" : "none",
          lift: 0,
          pad: 0,
          res: 0.5,
        });
        // le soleil : le clair
        P({
          ...b,
          pts: oval(1500, 250, 190, 190, 30),
          smooth: true,
          fill: "#fff6c0",
          stock: "none",
          lift: 0,
          pivot: [1500, 250],
          flow: true,
          anim: (t) => ({
            s:
              1 +
              0.25 *
                Math.abs(Math.sin((t - tClair) * 6)) *
                E(t, tClair - 0.1, tClair + 0.1) *
                (1 - E(t, tSombre - 0.3, tSombre)),
          }),
        });
        P({
          ...b,
          pts: band(-400, 2320, 520, 1500, 4, 40, 240),
          fill: "#5d8a4a",
          stock: L === "net" ? "roche" : "none",
          lift: 0,
          res: 0.6,
        });
        P({
          ...b,
          pts: band(-400, 2320, GY, 1500, 6, 8, 200),
          fill: "#8fbf62",
          stock: L === "net" ? "roche" : "none",
          lift: 0,
          res: 0.6,
        });
        for (const [x, c] of [
          [300, "#f2b134"],
          [1250, "#e86a8a"],
          [1700, "#fffdf6"],
        ])
          P({
            ...b,
            pts: starPts(x, GY - 30, 60, 30, 8, x),
            smooth: true,
            fill: c,
            stock: "none",
            lift: 0,
          });
      },
    );
    // le nounours : la grosse forme sombre. Il fait de grands signes avec sa pancarte
    nounours(820, GY + 30, {
      s: 2.6,
      layer: L,
      fill: "#6a4a2a",
      show: (t) => L === "flou" || net(t) > 0.01,
      bras: (t, d) => (d > 0 ? 140 + 14 * Math.sin(t * 9) : 30),
      anim: (t) => ({
        y:
          -30 * Math.abs(Math.sin(t * 4)) -
          40 *
            Math.abs(Math.sin((t - tSombre) * 7)) *
            E(t, tSombre - 0.1, tSombre + 0.1) *
            (1 - E(t, tTout - 0.3, tTout)),
        a: L === "net" ? net(t) : 1,
      }),
    });
    group(
      {
        pivot: [1180, 300],
        flow: true,
        show: (t) => L === "flou" || net(t) > 0.01,
        anim: (t) => ({
          r: 8 * Math.sin(t * 9),
          y: -30 * Math.abs(Math.sin(t * 4)),
          a: L === "net" ? net(t) : 1,
        }),
      },
      () => {
        P({ ...b, pts: rect(1168, 300, 24, 300), fill: "#6f4520", stock: "none", lift: 0 });
        P({
          ...b,
          pts: rect(960, 120, 440, 220, 3, 3),
          fill: "#fffdf6",
          stock: L === "net" ? "sugar" : "none",
          lift: L === "net" ? 6 : 0,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="#d9482f">COUCOU !</text>`,
        });
      },
    );
  }
  // on regarde par son œil : un grand rond
  P({
    layer: "hud",
    pts: trouRond(-200, -200, 2320, 1480, 960, 540, 520),
    fill: "#2a2320",
    stock: "none",
    lift: 0,
    jmp: 0,
    pad: 0,
    res: 0.6,
  });
  P({ layer: "hud", pts: bague(960, 540, 530, 22), fill: CORPS, stock: "coton", lift: 6, jmp: 0 });
  carteTxt(1310, 70, 500, 170, "LE CLAIR", {
    tin: tClair - 0.1,
    tout: tSombre - 0.15,
    rot: 3,
    from: [80, -60, 10],
    fs: 80,
    ty: 0.7,
    ink: "#e08a1a",
  });
  carteTxt(110, 70, 520, 170, "LE SOMBRE", {
    tin: tSombre - 0.05,
    tout: tTout + 0.5,
    rot: -3,
    fs: 80,
    ty: 0.7,
    ink: "#4a3a30",
  });
  sfx(tFlou - 0.4, "whoosh", 0.2);
  S.cam = camKeys([
    [O0 - 0.2, { x: 960, y: 540, z: 1.06 }],
    [tFlou, { x: 960, y: 540, z: 1.0 }, "lin"],
    [tClair, { x: 1010, y: 520, z: 1.06 }, "io"],
    [tSombre, { x: 930, y: 550, z: 1.1 }, "io"],
    [FIN + 0.3, { x: 940, y: 550, z: 1.18 }, "lin"],
  ]);
}
