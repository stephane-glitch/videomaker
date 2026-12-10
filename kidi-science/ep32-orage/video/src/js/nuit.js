/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor N : la campagne sous l'orage, la nuit. Il ouvre l'épisode (l'éclair qui coupe l'écran), montre l'éclair
// de près (scène e), le tonnerre (f) et referme l'épisode (on compte les secondes, puis le pop-corn).
{
  const S = set("N", [
    ["board", 0.85],
    ["far", 0.92],
    ["world", 1],
    ["rain", 1.05],
    ["front", 1.12, 2.6],
  ]);
  const tF0 = 0.4, // l'éclair de l'accroche
    tB0 = 0.85, // son tonnerre
    A1 = cue("a-1", "Waouh"),
    tDis = cue("a-1", "Dis"),
    E0 = T("e"),
    tPile = cue("e-1", "pile"),
    tJ = cue("e-1", "jaillit"),
    tEcl = cue("e-1", "éclair"),
    tCinq = cue("e-2", "cinq"),
    tSoleil = cue("e-2", "Soleil"),
    tTrente = cue("e-2", "trente"),
    tGros = cue("e-3", "gros"),
    tPouce = cue("e-4", "pouce"),
    tLong = cue("e-4", "long"),
    F0 = T("f"),
    tChauffe = cue("f-2", "chauffe"),
    tGonfle = cue("f-2", "gonfle"),
    tClaque = cue("f-2", "claque"),
    tTonn = cue("f-2", "tonnerre"),
    F3 = cue("f-3", "La") - 0.3, // on passe au schéma des distances
    K0 = T("k"),
    tUn = cue("k-1", "Un"),
    tFk = tUn - 1.0, // l'éclair lointain : on compte à partir de lui
    tBk = tFk + 6.0, // son tonnerre arrive six secondes plus tard
    tSix = cue("k-2", "Six"),
    tDeux = cue("k-2", "deux"),
    tBravo = cue("k-3", "Bravo"),
    tAbri = cue("k-3", "abri"),
    Z0 = T("z"),
    tPop = cue("z-1", "pop-corn"),
    tEclate = cue("z-1", "éclate"),
    tCa = cue("z-2", "Ça"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const tStrike = tJ + 0.2; // l'éclair touche le sol
  S.jump = jumpAt([
    [tB0, 1.1],
    [tStrike, 0.5],
    [tClaque, 0.9],
    [tBk, 0.6],
  ]);
  flash([tF0, tStrike, tChauffe, tFk, tCa + 0.5], { alpha: 0.75 });
  sfx(tF0, "eclair", 0.5);
  sfx(tB0, "tonnerre-fort", 0.7);
  sfx(tStrike - 0.2, "eclair", 0.5);
  sfx(tStrike + 0.3, "tonnerre", 0.35);
  sfx(tChauffe, "eclair", 0.4);
  sfx(tClaque, "tonnerre-fort", 0.6);
  sfx(tFk, "eclair", 0.3);
  sfx(tBk, "tonnerre-fort", 0.5);
  sfx(tCa + 0.7, "tonnerre", 0.3);
  const near = (t, a, pre, post) => t > a - pre && t < a + post;
  S.ones = (t) =>
    near(t, tF0, 0.1, 0.7) ||
    near(t, tStrike, 0.3, 0.6) ||
    near(t, tChauffe, 0.1, 0.4) ||
    near(t, tGonfle, 0.1, 1.2) ||
    near(t, tFk, 0.1, 0.5) ||
    near(t, tBk, 0.2, 0.5) ||
    (t > tPop - 0.2 && t < END);
  const WIDE = { x: 960, y: 540, z: 1.0 };
  S.cam = camKeys([
    [0, { x: 940, y: 520, z: 1.08 }],
    [tF0, { x: 945, y: 525, z: 1.1 }, "lin"],
    [tB0 + 0.2, { x: 960, y: 540, z: 1.0 }, "out"],
    [tDis, { x: 990, y: 550, z: 1.05 }, "lin"],
    [T("g"), { x: 1330, y: 610, z: 1.55 }],
    // --- l'éclair, de près (scène e) ---
    [E0, { x: 880, y: 440, z: 1.1 }, "hold"],
    [tPile - 0.3, { x: 870, y: 420, z: 1.16 }, "lin"],
    [tPile + 0.5, { x: 800, y: 330, z: 1.55 }],
    [tJ - 0.2, { x: 800, y: 335, z: 1.6 }, "lin"],
    [tStrike + 0.1, { x: 850, y: 470, z: 1.14 }, "out"],
    [tCinq - 0.3, { x: 855, y: 475, z: 1.17 }, "lin"],
    [tCinq + 0.5, { x: 700, y: 520, z: 1.3 }],
    [tGros - 0.2, { x: 695, y: 520, z: 1.36 }, "lin"],
    [tGros + 0.9, { x: 800, y: 480, z: 2.5 }],
    [tLong - 0.3, { x: 802, y: 482, z: 2.6 }, "lin"],
    [tLong + 0.6, { x: 900, y: 470, z: 1.12 }],
    // --- le tonnerre (scène f) ---
    [F0 + 0.3, { x: 920, y: 480, z: 1.1 }, "lin"],
    [tChauffe - 0.3, { x: 900, y: 470, z: 1.16 }, "lin"],
    [tChauffe + 0.4, { x: 800, y: 440, z: 1.7 }],
    [tGonfle, { x: 800, y: 442, z: 1.76 }, "lin"],
    [tClaque + 0.15, { x: 900, y: 500, z: 1.08 }, "out"],
    [F3, { x: 940, y: 520, z: 1.14 }, "lin"],
    // --- la fin : on compte les secondes ---
    [K0, { x: 900, y: 520, z: 1.06 }, "hold"],
    [tFk + 0.2, { x: 700, y: 480, z: 1.2 }, "out"],
    [tBk - 0.6, { x: 1150, y: 560, z: 1.22 }, "lin"],
    [tBk + 0.2, { x: 1100, y: 550, z: 1.12 }, "out"],
    [tSix + 0.3, { x: 1000, y: 520, z: 1.06 }],
    [tBravo, { x: 1000, y: 520, z: 1.1 }, "lin"],
    [tAbri, { x: 1540, y: 640, z: 2.5 }],
    [Z0 + 0.3, { x: 1545, y: 640, z: 2.6 }, "lin"],
    [tPop, { x: 1520, y: 470, z: 1.75 }],
    [tCa, { x: 1510, y: 460, z: 1.8 }, "lin"],
    [tProch + 0.2, { x: 1180, y: 520, z: 1.14 }],
    [END, { x: 1160, y: 520, z: 1.2 }, "lin"],
  ]);
  // --- le ciel d'orage ---
  board("board", PAL.nuit.sky, "sugar");
  // lueur de chaque éclair dans les nuages
  const glowT = [tF0, tStrike, tChauffe, tFk];
  [
    [300, 60, 620, 260, "#2f3a54", 4],
    [1000, 20, 700, 280, "#3d4a66", 9],
    [1700, 80, 560, 240, "#2f3a54", 14],
    [-300, 120, 500, 220, "#3d4a66", 19],
    [2300, 100, 520, 230, "#3d4a66", 24],
  ].forEach(([x, y, w, h, fill, seed], i) =>
    P({
      layer: "far",
      pts: blob(x, y, w, h, 16, seed, 0.14),
      smooth: true,
      fill,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 6,
      res: 1,
      jmp: 0.2,
      flow: true,
      anim: (t) => ({ x: 16 * Math.sin(t * 0.21 + i * 2), y: 6 * Math.sin(t * 0.33 + i) }),
    }),
  );
  [
    [620, 190, 520, 170, "#4a5876", 31],
    [1350, 210, 480, 150, "#566a8c", 37],
    [60, 230, 420, 140, "#4a5876", 43],
    [1960, 220, 420, 150, "#4a5876", 47],
  ].forEach(([x, y, w, h, fill, seed], i) =>
    P({
      pts: blob(x, y, w, h, 14, seed, 0.16),
      smooth: true,
      fill,
      stock: "sugar",
      torn: 1,
      deckle: false,
      lift: 9,
      res: 1,
      jmp: 0.3,
      flow: true,
      anim: (t) => ({ x: 22 * Math.sin(t * 0.27 + i * 1.7), y: 8 * Math.sin(t * 0.4 + i) }),
    }),
  );
  const land = terrain(true);
  // le chat à la fenêtre (on le voit de près à la fin)
  const [wx, wy] = land.house.win;
  P({ pts: oval(wx + 4, wy + 26, 17, 20, 12), smooth: true, fill: "#2b2b2b", lift: 0, jmp: 0.5 });
  P({ pts: oval(wx + 4, wy + 2, 12, 11, 12), smooth: true, fill: "#2b2b2b", lift: 0, jmp: 0.5 });
  for (const d of [-1, 1])
    P({
      pts: [
        [wx + 4 + d * 11, wy - 2],
        [wx + 4 + d * 9, wy - 16],
        [wx + 4 + d * 2, wy - 6],
      ],
      fill: "#2b2b2b",
      lift: 0,
      jmp: 0.5,
    });
  P({
    pts: strip(
      curve(
        [
          [wx + 18, wy + 40],
          [wx + 34, wy + 36],
          [wx + 36, wy + 18],
        ],
        5,
      ),
      6,
    ),
    fill: "#2b2b2b",
    lift: 0,
    jmp: 0.5,
    pivot: [wx + 18, wy + 40],
    flow: true,
    anim: (t) => ({ r: 16 * Math.sin(t * 2.2) }),
  });
  // la fumée de la cheminée, couchée par le vent
  const [chx, chy] = land.house.chimney;
  [0, 1, 2].forEach((k) =>
    P({
      pts: strip(
        curve(
          [
            [chx, chy - 6],
            [chx + 30 + k * 8, chy - 50],
            [chx + 90 + k * 14, chy - 76],
            [chx + 170, chy - 84 - k * 10],
          ],
          6,
        ),
        26,
        8,
      ),
      smooth: true,
      fill: "#c9cfe0",
      alpha: 0.5,
      lift: 2,
      jmp: 0.3,
      show: (t, st) => Math.floor(st / 4) % 3 === k && t < tPop - 0.3,
    }),
  );
  // --- la pluie ---
  for (let i = 0; i < 46; i++)
    P({
      layer: "rain",
      pts: rect(0, 0, 5, 70 + (i % 3) * 20, i, 1),
      fill: "#c9d6f0",
      alpha: 0.5,
      lift: 0,
      rot: 14,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const sp = 1500 + (i % 5) * 160,
          u = (((t * sp + rnd(i) * 1500) % 1500) + 1500) % 1500;
        return { x: -300 + ((i * 53.7) % 2500) - u * 0.25, y: -260 + u };
      },
    });
  // --- les charges : « moins » sous le nuage, « plus » au sol (scène e) ---
  const tCh = tPile - 1.4;
  const shake = (t) => (t > tPile - 0.2 && t < tStrike ? 3 * Math.sin(t * 60) : 0);
  [
    [520, 300],
    [650, 330],
    [780, 310],
    [910, 335],
    [1040, 305],
    [600, 262],
    [840, 268],
    [980, 262],
  ].forEach(([x, y], i) =>
    charge(x, y, "-", {
      r: 24,
      tin: tCh + i * 0.18,
      tout: tLong + 1.2,
      to: [0, -60, 0],
      snd: i % 2 ? false : "tic",
      jmp: 0.4,
      flow: true,
      anim: (t) => ({ x: shake(t + i), y: 4 * Math.sin(t * 2 + i) }),
    }),
  );
  [620, 760, 900, 1020].forEach((x, i) =>
    charge(x, 670 + (i % 2) * 22, "+", {
      r: 22,
      tin: tPile + 0.3 + i * 0.16,
      tout: tLong + 1.2,
      to: [0, 40, 0],
      jmp: 0.4,
      flow: true,
      anim: (t) => ({ y: -shake(t + i) }),
    }),
  );
  // --- l'éclair : il descend par à-coups, touche le sol, puis reste « en photo » pour qu'on l'observe ---
  const B = eclairPts(770, 300, 810, 652, { n: 6, w: 44, seed: 5, zig: 0.34 });
  const boltOn = (t) =>
    (t >= tStrike && t < F0 - 0.3) ||
    (t >= tChauffe && t < tClaque + 0.5) ||
    near(t, tStrike, 0.2, 0);
  for (let i = 0; i < 6; i++) {
    // les étapes de la descente
    const seg = [B.pts[i], B.pts[i + 1], B.pts[B.pts.length - 2 - i], B.pts[B.pts.length - 1 - i]];
    P({
      pts: seg,
      fill: "#fff7c0",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t >= tStrike - 0.2 + i * 0.033 && t < tStrike,
    });
  }
  P({
    pts: B.pts,
    fill: "#ffe14d",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    flow: true,
    show: boltOn,
    anim: (t) => ({
      sx:
        t < tStrike + 0.4 && t >= tStrike
          ? [1.5, 1, 1.3, 1][Math.floor((t - tStrike) * 15) % 4]
          : 1,
    }),
  });
  P({
    pts: eclairPts(770, 300, 810, 652, { n: 6, w: 16, seed: 5, zig: 0.34 }).pts,
    fill: "#fffdf0",
    lift: 0,
    jmp: 0,
    flow: true,
    show: boltOn,
  });
  // l'impact au sol
  P({
    pts: starPts(810, 652, 90, 40, 9, 0.2),
    fill: "#fff7c0",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => near(t, tStrike, 0, 0.35) || near(t, tChauffe, 0, 0.35),
    anim: (t) => ({ s: 0.6 + 2 * ((t - (t >= tChauffe ? tChauffe : tStrike)) % 1), r: t * 200 }),
  });
  // l'air chauffé autour de l'éclair : il gonfle d'un coup (scène f)
  P({
    pts: blob(790, 476, 60, 200, 16, 3, 0.08),
    smooth: true,
    fill: "#ff8a1f",
    alpha: 0.55,
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [790, 476],
    show: (t) => t >= tChauffe + 0.1 && t < tClaque + 0.2,
    anim: (t) => {
      const u = EASES.in(lin(t, tGonfle - 0.1, tClaque));
      return { sx: 1 + 5 * u, sy: 1 + 0.9 * u };
    },
  });
  // les ondes du claquement
  [0, 1, 2].forEach((k) =>
    P({
      pts: oval(790, 476, 150, 190, 30),
      fill: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [790, 476],
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 8}" ry="${h / 2 - 8}" fill="none" stroke="#e8f0ff" stroke-width="10" opacity=".8"/>`,
      anim: (t) => {
        const u = lin(t, tClaque + k * 0.12, tClaque + k * 0.12 + 0.9);
        return u <= 0 || u >= 1 ? { o: 0 } : { s: 0.8 + 4.5 * u };
      },
    }),
  );
  // --- la fiche des températures : le Soleil et l'éclair ---
  {
    const g = {
      tin: tCinq - 0.2,
      tout: tGros - 0.05,
      from: [0, -520, -10],
      to: [-520, 0, -30],
      jmp: 0.4,
    };
    const X = 150,
      Y = 250,
      base = Y + 430;
    group(
      { pivot: [X + 220, Y], anim: (t) => ({ r: -3 + 5 * wob(t, tCinq + 0.05, 2.4, 3) }) },
      () => {
        P({ ...g, snd: "whoosh", pts: rect(X, Y, 440, 560, 3, 4), fill: "#fdf6d8", lift: 20 });
        P({ ...g, snd: false, pts: rect(X + 30, base, 380, 8), fill: INK, lift: 0 });
        // le Soleil : 5 500 degrés
        P({
          ...g,
          snd: false,
          pts: starPts(X + 120, Y + 70, 44, 30, 10, 0),
          fill: "#ff8a1f",
          lift: 3,
        });
        P({
          ...g,
          snd: false,
          pts: oval(X + 120, Y + 70, 26, 26, 16),
          smooth: true,
          fill: "#ffd23f",
          lift: 2,
        });
        P({
          ...g,
          snd: false,
          pts: rect(X + 80, base - 62, 80, 62),
          fill: "#ff8a1f",
          stock: "sugar",
          lift: 3,
          pivot: [X + 120, base],
          flow: true,
          anim: (t) => ({ sy: Math.max(0.02, EASES.out(lin(t, tSoleil - 0.2, tSoleil + 0.3))) }),
        });
        // l'éclair : 30 000 degrés
        P({
          ...g,
          snd: false,
          pts: eclairPts(X + 330, Y + 26, X + 318, Y + 112, { n: 3, w: 34, seed: 2, zig: 0.5 }).pts,
          fill: "#ffe14d",
          lift: 3,
        });
        P({
          ...g,
          snd: false,
          pts: rect(X + 280, base - 338, 80, 338),
          fill: "#ffe14d",
          stock: "sugar",
          lift: 3,
          pivot: [X + 320, base],
          flow: true,
          anim: (t) => ({ sy: Math.max(0.01, EASES.out(lin(t, tTrente - 0.1, tTrente + 0.6))) }),
        });
        P({
          ...g,
          snd: false,
          pts: rect(X + 20, base + 20, 400, 80, 2, 1),
          fill: "#fdf6d8",
          lift: 0,
          res: 2,
          over: (w, h) =>
            `<text x="${100}" y="${h / 2 + 14}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#c4662a">5 500 °C</text><text x="${300}" y="${h / 2 + 14}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="${INK}">30 000 °C</text>`,
        });
        tapeG(X + 150, Y - 18, 3, g);
      },
    );
  }
  // --- le pouce, pour mesurer la largeur de l'éclair ---
  group(
    {
      pivot: [1010, 470],
      flow: true,
      anim: (t) => {
        const u = EASES.out(lin(t, tPouce - 0.5, tPouce - 0.1)),
          v = EASES.in(lin(t, tLong - 0.2, tLong + 0.2));
        if (t < tPouce - 0.5 || v >= 1) return { o: 0 };
        return { x: 320 * (1 - u) + 420 * v, y: 3 * Math.sin(t * 5), r: -4 * (1 - u) };
      },
    },
    () => {
      P({ pts: rrect(852, 446, 330, 52, 26), fill: "#f3c9a0", stock: "sugar", lift: 8, jmp: 0 });
      P({ pts: rrect(858, 452, 52, 40, 16), fill: "#fbe3cc", lift: 1, jmp: 0 });
      P({ pts: rect(990, 450, 5, 44), fill: "#dba87e", lift: 0, jmp: 0 });
      P({ pts: rect(1002, 450, 5, 44), fill: "#dba87e", lift: 0, jmp: 0 });
    },
  );
  // --- la fin : l'éclair lointain, les ondes du tonnerre qui avancent, les secondes qu'on compte ---
  const FAR = [250, 430];
  P({
    layer: "far",
    pts: eclairPts(FAR[0], 250, FAR[0] + 20, FAR[1] + 40, { n: 5, w: 22, seed: 8, zig: 0.4 }).pts,
    fill: "#fff7c0",
    lift: 2,
    jmp: 0,
    flow: true,
    show: (t) => near(t, tFk, 0, 0.3) && Math.floor((t - tFk) * 30) % 3 !== 2,
  });
  [0, 1, 2].forEach((k) =>
    P({
      pts: strip(
        curve(
          [
            [0, -150],
            [70, -80],
            [92, 0],
            [70, 80],
            [0, 150],
          ],
          6,
        ),
        14,
      ),
      fill: "#e8f0ff",
      alpha: 0.85,
      lift: 6,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = lin(t, tFk + 0.15, tBk + 0.05);
        if (u <= 0 || u >= 1) return { o: 0 };
        return { x: lerp(FAR[0] + 40, 1330, u) - k * 46, y: lerp(470, 600, u), s: 0.5 + 0.7 * u };
      },
    }),
  );
  "123456".split("").forEach((ch, i) =>
    letters(ch, 1180 + i * 96, 160 + (i % 2) * 24, {
      size: 104,
      n0: i + 1,
      tin: tUn + i - 0.05,
      tout: tSix - 0.2 + i * 0.03,
      to: [0, -120, 20],
      jmp: 0.5,
      snd: false,
      from: [0, 50, i % 2 ? 12 : -12],
    }),
  );
  onomato("BOUM !", tBk, 1150, 330, { size: 120, k: 2, dur: 0.9 });
  // la fiche du calcul : 6 ÷ 3 = 2 km
  group(
    {
      pivot: [700, 200],
      anim: (t) => ({ r: -2 + 5 * wob(t, tSix + 0.1, 2.4, 3) + 3 * wob(t, tDeux, 4, 5) }),
    },
    () => {
      const g = {
        tin: tSix - 0.1,
        tout: tAbri - 0.4,
        from: [0, -520, 8],
        to: [-900, 0, -20],
        jmp: 0.4,
      };
      P({
        ...g,
        snd: "whoosh",
        pts: rect(330, 190, 760, 250, 5, 4),
        fill: "#fdf6d8",
        lift: 20,
        extra: dots("p-grid", 0.5),
      });
      P({
        ...g,
        snd: false,
        pts: rect(350, 220, 470, 190, 1, 1),
        fill: "none",
        lift: 0,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 46}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="130" fill="${INK}">6 ÷ 3 =</text>`,
      });
      P({
        ...g,
        tin: tDeux - 0.05,
        from: [0, -60, 14],
        snd: "pop",
        pts: rect(830, 236, 240, 160, 3, 3),
        fill: "#e4572e",
        stock: "sugar",
        lift: 6,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 38}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="104" fill="#fff6e0">2 km</text>`,
      });
      tapeG(650, 172, -3, g);
    },
  );
  // --- le pop-corn qui jaillit de la cheminée ---
  for (let i = 0; i < 16; i++) {
    const t0 = tPop - 0.1 + i * 0.16 + rnd(i) * 0.1,
      vx = (rnd(i + 3) - 0.4) * 520,
      vy = -620 - rnd(i + 5) * 380;
    P({
      pts: blob(0, 0, 20, 17, 7, i, 0.34),
      smooth: true,
      fill: i % 4 === 0 ? "#f6d86b" : "#fdf8e8",
      stock: "sugar",
      lift: 6,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = t - t0;
        if (u < 0 || u > 1.6) return { o: 0 };
        return {
          x: chx + vx * u,
          y: chy - 20 + vy * u + 900 * u * u,
          r: 400 * u * (i % 2 ? 1 : -1),
          s: 0.5 + Math.min(1, u * 6) * 0.7,
        };
      },
    });
    if (i % 2 === 0) sfx(t0, "pop", 0.3);
  }
  sfx(tPop - 0.1, "popcorn", 0.4);
  // devant, flou : des herbes couchées par le vent
  for (let i = 0; i < 7; i++)
    P({
      layer: "front",
      pts: [
        [-60 + i * 330, 1130],
        [-20 + i * 330, 930 - (i % 3) * 30],
        [30 + i * 330, 1130],
      ],
      fill: "#16302f",
      lift: 10,
      pivot: [-15 + i * 330, 1130],
      jmp: 0.3,
      flow: true,
      anim: (t) => ({ r: 10 + 9 * Math.sin(t * 2.6 + i) }),
    });
  // --- l'accroche : l'éclair qui coupe l'écran en deux, puis le « BOUM » ---
  const HB = eclairPts(1010, -80, 880, 1170, { n: 9, w: 150, seed: 3, zig: 0.3 });
  P({
    layer: "fixed",
    pts: HB.pts,
    fill: "#fffdf0",
    lift: 14,
    jmp: 0,
    flow: true,
    res: 1,
    show: (t) => t >= tF0 + 0.033 && t < tB0 + 0.1,
    anim: (t) => ({
      sx: [1, 1.25, 0.9, 1.1, 1][Math.min(4, Math.floor((t - tF0) * 30) % 5)],
      x: t > tB0 ? (t - tB0) * 900 : 0,
    }),
  });
  P({
    layer: "fixed",
    pts: eclairPts(1010, -80, 880, 1170, { n: 9, w: 60, seed: 3, zig: 0.3 }).pts,
    fill: "#ffe14d",
    lift: 0,
    jmp: 0,
    flow: true,
    res: 1,
    show: (t) => t >= tF0 + 0.033 && t < tB0 + 0.1 && Math.floor((t - tF0) * 30) % 4 !== 3,
  });
  onomato("BOUM !", tB0, 960 - lettersW("BOUM !", 230) / 2, 380, {
    size: 230,
    dur: 1.0,
    k: 1,
    halo: 2.3,
    fill: "#ffe14d",
    n: 18,
    inner: 0.7,
    from: [0, 180, 24],
    to: [0, 140, -12],
  });
  // --- étiquettes ---
  label(1100, 800, "l'éclair !", { tin: tEcl, tout: tCinq - 0.4, fs: 64, fill: "#fff3a0" });
  label(1110, 820, "30 000 degrés !", { tin: tTrente + 0.2, tout: tGros - 0.1, fs: 62, rot: 2 });
  label(1100, 760, "large comme un pouce", { tin: tPouce, tout: tLong - 0.1, fs: 54 });
  label(1050, 800, "plusieurs kilomètres de long", {
    tin: tLong + 0.3,
    tout: F0 - 0.1,
    fs: 52,
    rot: -3,
  });
  label(1130, 810, "le tonnerre", { tin: tTonn, tout: F3 - 0.05, fs: 64, rot: 2 });
  label(540, 900, "La prochaine fois : le pop-corn !", {
    tin: tProch + 0.4,
    fs: 58,
    rot: -1.5,
    from: [0, 90, -4],
  });
}
