/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S : où se mettre à l'abri (la maison : oui, la voiture : oui, l'arbre : non).
// Décor T : la Terre vue de l'espace, avec ses quarante éclairs par seconde.
{
  const S = set("S", [
    ["board", 0.85],
    ["far", 0.92],
    ["world", 1],
    ["rain", 1.05],
    ["front", 1.12, 2.6],
  ]);
  const H0 = T("h"),
    tMoi = cue("h-1", "moi"),
    tMaison = cue("h-2", "maison"),
    tVoiture = cue("h-2", "voiture"),
    tJamais = cue("h-2", "jamais"),
    tArbre = cue("h-2", "arbre"),
    tAdore = cue("h-2", "adore"),
    tGrand = cue("h-2", "grand"),
    tPointu = cue("h-2", "pointu"),
    H3 = cue("h-3", "Et") - 0.25;
  const st1 = tArbre + 0.35,
    st2 = tGrand + 0.1; // les deux éclairs sur l'arbre
  flash([H0 + 0.9, st1, st2], { alpha: 0.6 });
  sfx(H0 + 0.9, "tonnerre", 0.3);
  sfx(st1, "eclair", 0.5);
  sfx(st1 + 0.15, "tonnerre-fort", 0.5);
  sfx(st2, "eclair", 0.4);
  S.jump = jumpAt([
    [st1, 0.8],
    [st2, 0.5],
  ]);
  S.ones = (t) => (t > st1 - 0.1 && t < st1 + 0.7) || (t > st2 - 0.1 && t < st2 + 0.6);
  S.cam = camKeys([
    [H0, { x: 960, y: 520, z: 1.04 }],
    [tMoi + 0.4, { x: 960, y: 540, z: 1.0 }, "lin"],
    [tMaison - 0.15, { x: 420, y: 560, z: 1.6 }],
    [tVoiture - 0.5, { x: 425, y: 560, z: 1.66 }, "lin"],
    [tVoiture, { x: 960, y: 640, z: 1.7 }],
    [tJamais - 0.2, { x: 965, y: 640, z: 1.76 }, "lin"],
    [tArbre, { x: 1500, y: 500, z: 1.45 }],
    [st1, { x: 1505, y: 495, z: 1.5 }, "lin"],
    [tAdore, { x: 1500, y: 480, z: 1.4 }, "out"],
    [tGrand - 0.2, { x: 1200, y: 500, z: 1.08 }],
    [H3, { x: 1180, y: 480, z: 1.14 }, "lin"],
  ]);
  board("board", PAL.nuit.sky, "sugar");
  [
    [300, 40, 640, 250, "#2f3a54", 4],
    [1100, 10, 720, 260, "#3d4a66", 9],
    [1800, 60, 560, 240, "#2f3a54", 14],
    [-300, 100, 500, 220, "#3d4a66", 19],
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
      anim: (t) => ({
        x: 30 * Math.sin(t * 0.25 + i * 2) + (t - H0) * 9,
        y: 6 * Math.sin(t * 0.33 + i),
      }),
    }),
  );
  P({
    layer: "far",
    pts: [
      [-700, 760],
      [-700, 600],
      [-200, 520],
      [300, 590],
      [800, 510],
      [1300, 580],
      [1800, 520],
      [2620, 590],
      [2620, 760],
    ],
    smooth: true,
    fill: PAL.nuit.mid,
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    jmp: 0.2,
  });
  P({
    pts: band(-700, 2620, 760, 1500, 21, 8, 110),
    fill: PAL.nuit.field,
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 8,
    jmp: 0.2,
  });
  // la route sous la voiture
  P({ pts: rect(600, 800, 720, 70, 4, 4), fill: "#4a5a66", stock: "kraft", lift: 2, jmp: 0.2 });
  for (let i = 0; i < 5; i++)
    P({ pts: rect(640 + i * 150, 828, 70, 10, i, 1), fill: "#c9cfe0", lift: 0, jmp: 0.2 });
  // 1. la maison
  maison(400, 790, { s: 1.1, night: true });
  // 2. la voiture
  group(
    {
      pivot: [960, 830],
      anim: (t) => ({ y: -6 * Math.max(0, wob(t, tVoiture, 4, 6)), r: 1.5 * wob(t, st1, 5, 5) }),
    },
    () => {
      voiture(960, 832, { s: 0.95, night: true, fill: "#d9486e" });
    },
  );
  // 3. l'arbre : la foudre lui tombe dessus
  const hit = (t) => [st1, st2].find((a) => t >= a && t < a + 0.6);
  arbre(1540, 800, {
    s: 1.5,
    night: true,
    anim: (t) => {
      const a = hit(t);
      return {
        r: 2.6 * Math.sin(t * 1.7) + 9 * (wob(t, st1, 6, 5) + 0.6 * wob(t, st2, 6, 5)),
        sy: a != null && t < a + 0.1 ? 0.94 : 1,
      };
    },
  });
  const TB = eclairPts(1560, 150, 1535, 400, { n: 5, w: 40, seed: 6, zig: 0.4 });
  P({
    pts: TB.pts,
    fill: "#ffe14d",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => {
      const a = hit(t);
      return a != null && t < a + 0.45 && Math.floor((t - a) * 30) % 4 !== 3;
    },
  });
  P({
    pts: starPts(1535, 400, 110, 50, 10, 0.2),
    fill: "#fff7c0",
    lift: 9,
    jmp: 0,
    flow: true,
    show: (t) => {
      const a = hit(t);
      return a != null && t < a + 0.35;
    },
    anim: (t) => ({ s: 0.6 + 2.2 * (t - (hit(t) ?? t)), r: t * 240 }),
  });
  // les feuilles arrachées
  for (let i = 0; i < 9; i++)
    P({
      pts: blob(0, 0, 20, 12, 7, i, 0.2),
      smooth: true,
      fill: i % 2 ? "#2a5c55" : "#1f4a45",
      lift: 6,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (t - st1 - i * 0.02) / 1.3;
        if (u < 0 || u > 1) return { o: 0 };
        const a = (i / 9) * TAU;
        return {
          x: 1535 + Math.cos(a) * 330 * u,
          y: 400 + Math.sin(a) * 220 * u + 520 * u * u,
          r: 500 * u,
        };
      },
    });
  // les pastilles : oui, oui, non
  verdict(560, 420, true, { tin: tMaison + 0.25 });
  verdict(1110, 600, true, { tin: tVoiture + 0.45 });
  verdict(1330, 340, false, { tin: st1 + 0.3, r: 84 });
  // « grand et pointu » : la flèche qui mesure l'arbre
  P({
    pts: arrowPts(1790, 790, 560, -90, 26),
    fill: "#fff3a0",
    lift: 6,
    jmp: 0.3,
    tin: tGrand - 0.1,
    from: [0, 200, 0],
    snd: "tic",
  });
  // la pluie
  for (let i = 0; i < 40; i++)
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
        return { x: -300 + ((i * 61.7) % 2500) - u * 0.25, y: -260 + u };
      },
    });
  for (let i = 0; i < 7; i++)
    P({
      layer: "front",
      pts: [
        [-60 + i * 330, 1130],
        [-20 + i * 330, 940 - (i % 3) * 30],
        [30 + i * 330, 1130],
      ],
      fill: "#16302f",
      lift: 10,
      pivot: [-15 + i * 330, 1130],
      jmp: 0.3,
      flow: true,
      anim: (t) => ({ r: 10 + 9 * Math.sin(t * 2.6 + i) }),
    });
  label(700, 180, "dans une maison : oui !", {
    tin: tMaison + 0.1,
    tout: tVoiture - 0.3,
    fs: 54,
    fill: "#dff2e4",
  });
  label(720, 170, "dans une voiture : oui !", {
    tin: tVoiture + 0.2,
    tout: tJamais - 0.1,
    fs: 54,
    rot: 2,
    fill: "#dff2e4",
  });
  label(200, 200, "sous un arbre : jamais !", {
    tin: tArbre + 0.2,
    tout: tGrand - 0.3,
    fs: 56,
    rot: -3,
    fill: "#ffd9d0",
  });
  label(380, 860, "l'éclair aime ce qui est grand et pointu", {
    tin: tGrand + 0.15,
    tout: H3 - 0.1,
    fs: 48,
  });
}
{
  const S = set("T", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const H3 = cue("h-3", "Et") - 0.25,
    tTerre = cue("h-3", "Terre"),
    tQuar = cue("h-3", "quarante"),
    tChaque = cue("h-3", "chaque"),
    HEND = scn("h").end;
  const EC = [700, 560],
    ER = 400;
  S.cam = camKeys([
    [H3, { x: 860, y: 540, z: 1.25 }],
    [tTerre, { x: 880, y: 545, z: 1.12 }],
    [tQuar - 0.2, { x: 900, y: 545, z: 1.08 }, "lin"],
    [tQuar + 0.5, { x: 1060, y: 540, z: 1.0 }],
    [HEND, { x: 1060, y: 540, z: 1.06 }, "lin"],
  ]);
  board("board", "#141a33", "sugar");
  for (let i = 0; i < 40; i++) {
    const x = -300 + rnd(i * 3 + 1) * 2500,
      y = -200 + rnd(i * 5 + 2) * 1500,
      r = 5 + rnd(i) * 9;
    if (Math.hypot(x - EC[0], y - EC[1]) < ER + 60) continue;
    P({
      layer: "board",
      pts: starPts(x, y, r, r * 0.45, 4, i),
      fill: i % 4 ? "#ffffff" : "#ffe9a0",
      lift: 0,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * (1 + (i % 5) * 0.3) + i) }),
    });
  }
  // le halo de l'atmosphère, puis la Terre
  P({
    pts: oval(EC[0], EC[1], ER + 34, ER + 34, 50),
    smooth: true,
    fill: "#8fd3ff",
    alpha: 0.35,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(EC[0], EC[1], ER, ER, 50),
    smooth: true,
    fill: "#2f6fb8",
    stock: "sugar",
    lift: 10,
    jmp: 0,
  });
  const box = clipbox(EC[0] - ER, EC[1] - ER, 2 * ER, 2 * ER, "world", true);
  // les continents défilent : la Terre tourne
  const WRAP = 1500;
  const lands = [
    [200, 330, 150, 190, 3],
    [360, 620, 110, 150, 8],
    [700, 300, 210, 130, 12],
    [820, 560, 130, 170, 17],
    [1150, 380, 170, 150, 22],
    [1260, 660, 120, 90, 27],
  ];
  for (const rep of [0, 1])
    lands.forEach(([x, y, rx, ry, seed], i) =>
      P({
        into: box,
        pts: blob(EC[0] - ER + x, EC[1] - ER + y - 150, rx, ry, 11, seed, 0.3),
        smooth: true,
        fill: i % 2 ? "#5db57f" : "#3a9d6e",
        stock: "sugar",
        torn: 2,
        deckle: false,
        lift: 3,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          x: ((((-(t - H3) * 34 + rep * WRAP) % (2 * WRAP)) + 2 * WRAP) % (2 * WRAP)) - WRAP,
        }),
      }),
    );
  // des nuages
  for (const rep of [0, 1])
    [
      [300, 200, 130, 5],
      [900, 480, 160, 9],
      [1250, 250, 120, 14],
      [600, 700, 140, 19],
    ].forEach(([x, y, w, seed]) =>
      P({
        into: box,
        pts: blob(EC[0] - ER + x, EC[1] - ER + y - 100, w, w * 0.3, 10, seed, 0.25),
        smooth: true,
        fill: "#ffffff",
        alpha: 0.85,
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          x: ((((-(t - H3) * 52 + rep * WRAP) % (2 * WRAP)) + 2 * WRAP) % (2 * WRAP)) - WRAP,
        }),
      }),
    );
  // l'ombre de la nuit sur un côté
  P({
    into: box,
    pts: oval(EC[0] + 330, EC[1] + 60, 400, 520, 40),
    smooth: true,
    fill: "#0d1226",
    alpha: 0.5,
    lift: 0,
    jmp: 0,
  });
  // les éclairs : 14 emplacements qui s'allument chacun un peu plus de 3 fois par seconde → 44 éclairs par seconde
  const RATE = 44,
    N = 14;
  for (let i = 0; i < N; i++)
    P({
      into: box,
      pts: starPts(0, 0, 30, 11, 4, 0.3),
      fill: "#fff7a0",
      lift: 0,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const c = (t - H3) * (RATE / N) + i / N,
          k = Math.floor(c),
          u = c - k;
        if (t < tTerre - 0.4 || u > 0.34) return { o: 0 };
        const a = rnd(i * 7 + k * 3.1) * TAU,
          rr = Math.sqrt(rnd(i * 5 + k * 1.7)) * (ER - 40);
        return {
          x: EC[0] + Math.cos(a) * rr,
          y: EC[1] + Math.sin(a) * rr,
          s: 0.7 + 1.6 * u,
          r: k * 40,
        };
      },
    });
  // le compteur des éclairs
  group(
    {
      pivot: [1500, 300],
      anim: (t) => {
        if (t < tQuar - 0.3) return { o: 0 };
        const u = EASES.out(lin(t, tQuar - 0.3, tQuar + 0.05));
        return { x: 700 * (1 - u), r: 2 + 4 * wob(t, tQuar + 0.05, 2.6, 3.5) };
      },
    },
    () => {
      P({ pts: rect(1250, 330, 500, 330, 4, 4), fill: "#fdf6d8", lift: 18, jmp: 0 });
      P({
        pts: eclairPts(1310, 360, 1300, 470, { n: 3, w: 40, seed: 2, zig: 0.5 }).pts,
        fill: "#ffe14d",
        lift: 3,
        jmp: 0,
      });
      compteur(1380, 480, 3, (t) => Math.min(999, RATE * Math.max(0, t - (tQuar - 0.3))), {
        w: 96,
        h: 150,
        gap: 10,
        lift: 3,
        jmp: 0,
        pad: false,
        fill: "#2b2b2b",
        ink: "#ffe14d",
      });
      P({
        pts: rect(1370, 366, 360, 90, 1, 1),
        fill: "none",
        lift: 0,
        jmp: 0,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 20}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="${INK}">éclairs</text>`,
      });
      tapeG(1440, 312, 3, { jmp: 0 });
    },
  );
  sfx(tQuar - 0.3, "whoosh", 0.3);
  sfx(tQuar - 0.1, "compteur", 0.3);
  P({
    layer: "front",
    pts: oval(-140, 1180, 420, 300, 30),
    smooth: true,
    fill: "#fdf1c4",
    lift: 0,
    jmp: 0,
  });
  label(1130, 800, "plus de 40 éclairs par seconde !", {
    tin: tChaque - 0.2,
    tout: HEND - 0.05,
    fs: 50,
    rot: -2,
    fill: "#fff3a0",
  });
}
