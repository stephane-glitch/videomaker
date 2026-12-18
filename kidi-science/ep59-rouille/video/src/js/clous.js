/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : l'expérience des trois clous. Au sec : rien. Dans l'eau, sous une couche d'huile : presque rien.
//           Avec de l'eau et de l'air : en quelques jours, tout rouillé.
{
  const S = set(
    "C",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.16, 2.6],
    ],
    { res: 2 },
  );
  const tTrois = cue("c-1", "trois"),
    tPremier = cue("c-1", "premier"),
    tSec = cue("c-1", "sec"),
    tRien = cue("c-1", "rien"),
    tDeuxieme = cue("c-1", "deuxième"),
    tHuile = cue("c-1", "huile"),
    tBloque = cue("c-1", "bloque"),
    tPresque = cue("c-1", "presque"),
    tTroisieme = cue("c-1", "troisième"),
    tEau3 = cue("c-1", "l'eau", 1),
    tAir3 = cue("c-1", "l'air", 1),
    tJours = cue("c-1", "jours"),
    tRouille = cue("c-1", "rouillé"),
    C2 = cue("c-2"),
    tDeux = cue("c-2", "deux"),
    tEau2 = cue("c-2", "l'eau"),
    tAir2 = cue("c-2", "l'air");
  const TY = 760, // le dessus de la table
    JX = [460, 960, 1460],
    JW = 250,
    JH = 370,
    rouille = (t) => E(t, tJours - 0.4, tRouille + 0.3),
    jour = (t) => 7 * lin(t, tJours - 0.4, tRouille + 0.3);
  S.ones = (t) => t > tJours - 0.4 && t < tRouille + 0.4;
  sfx(tTrois, "pop", 0.35);
  sfx(tPremier, "tic", 0.4);
  sfx(tRien, "chime", 0.3);
  sfx(tDeuxieme, "tic", 0.4);
  sfx(tHuile, "goutte", 0.4);
  sfx(tPresque, "chime", 0.25);
  sfx(tTroisieme, "tic", 0.4);
  sfx(tAir3, "vent", 0.25);
  sfx(tJours - 0.4, "compteur", 0.35);
  sfx(tRouille, "craque", 0.4);
  sfx(tEau2, "goutte", 0.4);
  sfx(tAir2, "pop", 0.35);
  S.cam = camKeys([
    [COUPE.C1, { x: 960, y: 540, z: 1.0 }],
    [tPremier - 0.3, { x: 960, y: 544, z: 1.06 }, "lin"],
    [tPremier + 0.3, { x: JX[0] + 40, y: 560, z: 1.6 }],
    [tDeuxieme - 0.3, { x: JX[0] + 46, y: 562, z: 1.66 }, "lin"],
    [tDeuxieme + 0.3, { x: JX[1] + 30, y: 566, z: 1.6 }],
    [tTroisieme - 0.3, { x: JX[1] + 36, y: 568, z: 1.66 }, "lin"],
    [tTroisieme + 0.3, { x: JX[2] - 20, y: 566, z: 1.6 }],
    [tJours - 0.4, { x: JX[2] - 14, y: 568, z: 1.66 }, "lin"],
    [tJours + 0.3, { x: JX[2] - 90, y: 540, z: 1.5 }],
    [C2, { x: JX[2] - 90, y: 538, z: 1.56 }, "lin"],
    [C2 + 0.7, { x: 960, y: 500, z: 1.0 }],
    [COUPE.A2, { x: 960, y: 496, z: 1.08 }, "lin"],
  ]);
  // --- le mur carrelé, la table ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3120, 1500),
    fill: "#e6f1ee",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-tiles", 0.6),
  });
  lueur(960, 400, 1100, 640, "#fff6cf", { layer: "board", a: 0.5 });
  P({
    pts: rrect(-600, TY, 3120, 60, 10),
    fill: "#d9a05a",
    stock: "kraft",
    lift: 9,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 0.6),
  });
  P({
    pts: rect(-600, TY + 56, 3120, 700),
    fill: "#a8743f",
    stock: "kraft",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- la fenêtre : les jours et les nuits défilent ---
  {
    const fx = 1560,
      fy = 100,
      fw = 300,
      fh = 280;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
      flow: true,
    });
    const box = clipbox(fx, fy, fw, fh);
    P({
      into: box,
      pts: rect(fx, fy, fw, fh),
      fill: "#16224f",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: 0.5 - 0.5 * Math.cos(jour(t) * TAU) }),
    });
    // le soleil et la lune, sur une roue qui tourne
    group(
      { pivot: [fx + fw / 2, fy + fh + 40], flow: true, anim: (t) => ({ r: -jour(t) * 360 }) },
      () => {
        P({
          into: box,
          pts: oval(fx + fw / 2, fy + 90, 44, 44, 18),
          smooth: true,
          fill: "#ffd84a",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          into: box,
          pts: oval(fx + fw / 2, fy + fh + 270, 36, 36, 18),
          smooth: true,
          fill: "#fff2a8",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
      },
    );
    P({ pts: cadre(fx, fy, fw, fh, 6, 26), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 7, fy, 14, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 26, fy + fh + 4, fw + 52, 26, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
  }
  // une étagère, à gauche
  P({ pts: rrect(60, 300, 330, 22, 8), fill: "#c98a4a", stock: "kraft", lift: 8, jmp: 0.3 });
  for (const [i, c, hh] of [
    [0, "#2f6f8f", 110],
    [1, "#f2b134", 80],
    [2, "#d9486e", 130],
  ])
    P({
      pts: rrect(80 + i * 100, 300 - hh, 80, hh, 10),
      fill: c,
      stock: "sugar",
      lift: 5,
      jmp: 0.8,
    });
  // --- les trois bocaux ---
  const clou = (x, y0, fill, o = {}) => {
    P({ pts: rect(x - 9, y0 + 16, 18, 220), fill, stock: "fine", lift: 3, jmp: 0, ...o });
    P({ pts: rrect(x - 30, y0, 60, 20, 8), fill, stock: "fine", lift: 4, jmp: 0, ...o });
    P({
      pts: [
        [x - 9, y0 + 236],
        [x + 9, y0 + 236],
        [x, y0 + 264],
      ],
      fill,
      stock: "fine",
      lift: 3,
      jmp: 0,
      ...o,
    });
  };
  JX.forEach((x, k) => {
    const y0 = TY - JH;
    // le fond du bocal
    P({
      pts: rrect(x - JW / 2, y0, JW, JH, 26),
      fill: "#dff1f7",
      stock: "none",
      alpha: 0.6,
      lift: 4,
      jmp: 0,
    });
    if (k === 0) {
      // au sec : un sachet qui boit l'humidité, un couvercle
      P({
        pts: rrect(x - 80, TY - 70, 160, 60, 18),
        fill: "#fdfcf6",
        stock: "fine",
        lift: 3,
        jmp: 0,
        over: (w, h) =>
          `<path d="M14 ${h / 2}H${w - 14}" stroke="#cfd6d2" stroke-width="5" stroke-dasharray="10 8"/>`,
      });
    }
    if (k === 1) {
      // de l'eau, et une couche d'huile par-dessus
      P({
        pts: rrect(x - JW / 2 + 10, y0 + 110, JW - 20, JH - 120, 18),
        fill: "#5fb0e0",
        stock: "none",
        alpha: 0.7,
        lift: 0,
        rim: false,
        jmp: 0,
      });
      P({
        pts: rrect(x - JW / 2 + 10, y0 + 70, JW - 20, 46, 12),
        fill: "#f2c94a",
        stock: "none",
        alpha: 0.92,
        lift: 0,
        rim: false,
        jmp: 0,
        tin: tHuile - 0.1,
        from: [0, -80, 0],
        snd: false,
        flow: true,
        anim: (t) => ({ y: 2 * Math.sin(t * 2.4) }),
      });
    }
    if (k === 2) {
      // de l'eau à mi-hauteur : le clou dépasse
      P({
        pts: rrect(x - JW / 2 + 10, y0 + 200, JW - 20, JH - 210, 18),
        fill: "#5fb0e0",
        stock: "none",
        alpha: 0.7,
        lift: 0,
        rim: false,
        jmp: 0,
      });
      // l'eau se teinte de rouille
      P({
        pts: rrect(x - JW / 2 + 10, y0 + 200, JW - 20, JH - 210, 18),
        fill: "#d9772a",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => rouille(t) > 0.02,
        anim: (t) => ({ a: 0.45 * rouille(t) }),
      });
    }
    // le clou, gris ; et sa version rouillée par-dessus
    const cy = y0 + (k === 2 ? 70 : 92);
    clou(x, cy, "#aebac0");
    if (k > 0)
      group(
        {
          pivot: [x, cy],
          flow: true,
          show: (t) => rouille(t) > 0.02,
          anim: (t) => ({ a: (k === 1 ? 0.22 : 1) * rouille(t) }),
        },
        () => {
          clou(x, cy, "#c9642a");
          for (let i = 0; i < 6; i++)
            P({
              pts: blob(x + (i % 2 ? 9 : -9), cy + 40 + i * 34, 13, 11, 7, i, 0.3),
              smooth: true,
              fill: i % 2 ? "#8a4a1c" : "#e08a3c",
              stock: "kraft",
              lift: 4,
              jmp: 0,
            });
        },
      );
    // le verre, devant, avec son reflet ; le couvercle du premier
    P({
      pts: cadre(x - JW / 2, y0, JW, JH, 26, 10),
      fill: "#bfe3ee",
      stock: "none",
      alpha: 0.9,
      lift: 6,
      jmp: 0,
    });
    P({
      pts: rrect(x - JW / 2 + 26, y0 + 30, 22, JH - 90, 10),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.5,
      lift: 0,
      rim: false,
      jmp: 0,
    });
    if (k === 0)
      P({
        pts: rrect(x - JW / 2 - 10, y0 - 34, JW + 20, 44, 14),
        fill: "#e4572e",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
    // le numéro du bocal
    P({
      pts: oval(x, TY + 30, 34, 34, 16),
      smooth: true,
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#fff6e0">${k + 1}</text>`,
    });
  });
  // l'air qui tourne au-dessus du troisième bocal
  for (let i = 0; i < 3; i++)
    P({
      pts: curveStrip(
        [
          [JX[2] - 90 + i * 50, TY - JH - 40 - i * 26],
          [JX[2] - 30 + i * 50, TY - JH - 70 - i * 26],
          [JX[2] + 40 + i * 50, TY - JH - 40 - i * 26],
        ],
        9,
      ),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.9,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tAir3 - 0.2,
      anim: (t) => ({
        x: 26 * Math.sin(t * 3 + i * 2),
        y: 60 * E(t, tAir3 - 0.2, tAir3 + 0.5) + 6 * Math.sin(t * 4 + i),
      }),
    });
  // les verdicts
  verdict(JX[0] + 150, TY - JH - 10, true, { tin: tRien, r: 50 });
  verdict(JX[1] + 150, TY - JH - 10, true, { tin: tPresque + 0.5, r: 50 });
  verdict(JX[2] - 150, TY - JH - 10, false, { tin: tRouille + 0.2, r: 50 });
  // --- « il faut les deux » : l'eau + l'air = la rouille ---
  {
    const y = 180,
      o = { snd: false };
    P({
      pts: gouttePts(700, y + 10, 52),
      smooth: true,
      fill: "#5fb0e0",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tEau2 - 0.05,
      ...o,
    });
    letters("+", 800, y - 50, { size: 90, tin: tEau2 + 0.3, n0: 3, snd: false });
    cloud(990, y, 90, {
      anim: (t) => ({ x: 8 * Math.sin(t * 2) }),
      show: (t) => t > tAir2 - 0.05,
      lift: 8,
      alpha: 1,
      fill: "#a9d8ee",
    });
    letters("=", 1110, y - 50, { size: 90, tin: tAir2 + 0.35, n0: 1, snd: false });
    P({
      pts: blob(1310, y, 76, 66, 10, 4, 0.16),
      smooth: true,
      fill: "#c9642a",
      stock: "kraft",
      lift: 8,
      jmp: 0,
      tin: tAir2 + 0.6,
      snd: "pop",
      over: (w, h) =>
        `<circle cx="${w * 0.3}" cy="${h * 0.36}" r="12" fill="#8a4a1c"/><circle cx="${w * 0.66}" cy="${h * 0.6}" r="9" fill="#e08a3c"/>`,
    });
  }
  // --- les jours qui passent (carton fixe) ---
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1560, 420, 250, 190, 16),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 8,
    jmp: 0,
    tin: tJours - 0.5,
    tout: C2 + 0.3,
    to: [0, -80, 6],
    snd: false,
  });
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1560, 420, 250, 58, 16),
    fill: "#d9342b",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tJours - 0.5,
    tout: C2 + 0.3,
    to: [0, -80, 6],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#fff6e0">jour</text>`,
  });
  compteur(
    1648,
    490,
    1,
    (t) =>
      t > tJours - 0.45 && t < C2 + 0.3
        ? Math.min(7, Math.floor(jour(t)) + (jour(t) >= 7 ? 0 : 1))
        : NaN,
    {
      layer: "fixed",
      w: 74,
      h: 106,
      lift: 10,
      jmp: 0,
    },
  );
  P({
    layer: "front",
    pts: rrect(-420, 960, 520, 500, 40),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "bien au sec : rien", { tin: tSec - 0.1, tout: tDeuxieme - 0.3 });
  label(110, 70, "sous l'huile, sans air : presque rien", {
    tin: tHuile + 0.2,
    tout: tTroisieme - 0.3,
  });
  label(110, 70, "de l'eau et de l'air : tout rouillé !", { tin: tJours - 0.2, tout: C2 + 0.75 });
  label(110, 70, "il faut les deux", { tin: tDeux + 0.05, tout: COUPE.A2 - 0.25 });
}
