/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor K : la casserole sur le feu, vue en coupe. Elle ouvre l'épisode (le grain qui éclate au ralenti),
// montre le saut du grain (scène e) et les grains qui n'éclatent pas (scène f).
{
  const S = set("K", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2.6],
  ]);
  const tPop0 = 1.0,
    E3 = cue("e-3", "Et") - 0.3,
    tSaute = cue("e-3", "saute"),
    tPatte = cue("e-3", "patte"),
    tSort = cue("e-3", "sort"),
    tPousse = cue("e-3", "pousse"),
    tHop = cue("e-3", "Hop"),
    tSalto = cue("e-3", "salto"),
    F0 = T("f"),
    tFond = cue("f-1", "fond"),
    tFelee = cue("f-2", "fêlée"),
    tEnfuit = cue("f-2", "s'enfuit"),
    tPression = cue("f-2", "pression"),
    tJamais = cue("f-2", "jamais"),
    tFuit = cue("f-3", "fuit"),
    tBoite = cue("f-4", "boîte"),
    tEclater = cue("f-4", "éclater"),
    tRate = cue("f-5", "Raté"),
    tFine = cue("f-5", "fine"),
    tTravers = cue("f-5", "travers"),
    tSeul = cue("f-5", "Seul"),
    tSolide = cue("f-5", "solide"),
    FEND = scn("f").end;
  const tJump = tPousse + 0.15; // le grain de la scène e décolle
  const BOT = 812; // le fond de la casserole
  // les grains : [x, instant où il éclate (ou rien), hauteur du saut, où il retombe]
  // (les pop-corn sautent hors de la casserole ; seul celui du salto retombe dedans)
  const K = [
    [560, null],
    [650, tSolide + 0.35, 380, 400],
    [760, tJump, 560, 905],
    [850, 5.2, 300, 700],
    [960, tPop0, 430, 1200],
    [1070, F0 + 0.15, 300, 1300],
    [1160, null],
    [1250, 4.3, 360, 1500],
  ];
  const pops = K.filter((k) => k[1] != null).map((k) => k[1]);
  S.jump = jumpAt([[tPop0, 0.5], ...pops.filter((p) => p !== tPop0).map((p) => [p, 0.2])]);
  S.ones = (t) =>
    t < 2.6 ||
    pops.some((p) => t > p - 0.15 && t < p + 0.9) ||
    (t > tSort && t < tJump + 1.3) ||
    (t > tEclater - 0.6 && t < tEclater + 0.3);
  sfx(0.05, "gresille", 0.35);
  sfx(0.62, "craque", 0.5);
  sfx(tPop0, "pop-gros", 0.7);
  pops.filter((p) => p !== tPop0).forEach((p) => sfx(p, "pop-gros", 0.45));
  sfx(E3, "gresille", 0.25);
  sfx(F0, "gresille", 0.2);
  sfx(tEnfuit, "souffle", 0.3);
  sfx(tRate + 0.2, "souffle", 0.3);
  S.cam = camKeys([
    [0, { x: 960, y: 770, z: 2.5 }],
    [tPop0, { x: 960, y: 765, z: 2.65 }, "lin"],
    [tPop0 + 0.6, { x: 965, y: 735, z: 2.3 }, "out"],
    [tPop0 + 1.2, { x: 970, y: 620, z: 1.5 }],
    [2.7, { x: 960, y: 590, z: 1.25 }],
    [T("g"), { x: 960, y: 570, z: 1.08 }, "lin"],
    // --- le saut (scène e) ---
    [E3, { x: 800, y: 740, z: 1.7 }, "hold"],
    [tPatte, { x: 765, y: 770, z: 2.5 }],
    [tPousse, { x: 762, y: 772, z: 2.6 }, "lin"],
    [tJump + 0.35, { x: 860, y: 560, z: 1.2 }, "out"],
    [tSalto + 0.3, { x: 1020, y: 500, z: 1.12 }],
    [F0, { x: 1010, y: 520, z: 1.16 }, "lin"],
    // --- les grains pas éclatés (scène f) ---
    [tFond, { x: 1120, y: 720, z: 1.6 }],
    [tFelee - 0.3, { x: 1150, y: 760, z: 2.6 }],
    [tJamais + 0.6, { x: 1160, y: 730, z: 2.5 }, "lin"],
    [tFuit + 0.6, { x: 1150, y: 740, z: 2.1 }, "lin"],
    [tBoite - 0.2, { x: 1340, y: 620, z: 1.2 }],
    [tEclater, { x: 1360, y: 640, z: 1.26 }, "lin"],
    [tRate, { x: 1350, y: 760, z: 2.3 }],
    [tSeul - 0.3, { x: 1350, y: 755, z: 2.4 }, "lin"],
    [tSeul + 0.4, { x: 670, y: 760, z: 2.3 }],
    [tSolide + 0.2, { x: 675, y: 755, z: 2.4 }, "lin"],
    [tSolide + 0.9, { x: 760, y: 640, z: 1.4 }, "out"],
    [FEND, { x: 780, y: 620, z: 1.36 }, "lin"],
  ]);
  // --- le mur carrelé, l'étagère ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#cfe6e2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: (w, h) => {
      let s = "";
      for (let x = 0; x < w; x += 130)
        s += `<rect x="${x}" y="0" width="8" height="${h}" fill="#ffffff" opacity=".7"/>`;
      for (let y = 0; y < h; y += 130)
        s += `<rect x="0" y="${y}" width="${w}" height="8" fill="#ffffff" opacity=".7"/>`;
      return s;
    },
  });
  P({
    layer: "board",
    pts: rect(60, 250, 520, 26, 4, 2),
    fill: "#b98a55",
    stock: "kraft",
    lift: 10,
    jmp: 0.3,
  });
  // le cornet de pop-corn rayé
  P({
    layer: "board",
    pts: [
      [130, 60],
      [330, 60],
      [300, 250],
      [160, 250],
    ],
    fill: "#fbf8f0",
    lift: 6,
    jmp: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 4 },
        (_, i) => `<rect x="${i * 54 + 6}" y="0" width="27" height="${h}" fill="#e4572e"/>`,
      ).join(""),
  });
  [150, 200, 250, 300].forEach((x, i) =>
    popcorn(x + 10, 50 - (i % 2) * 18, { layer: "board", s: 0.8, seed: i + 3, jmp: 0.9, lift: 4 }),
  );
  P({ layer: "board", pts: rrect(420, 150, 70, 100, 16), fill: "#fbf8f0", lift: 5, jmp: 0.8 });
  P({ layer: "board", pts: rrect(424, 132, 62, 30, 10), fill: "#a7afba", lift: 3, jmp: 0.8 });
  // une louche accrochée
  P({
    layer: "board",
    pts: rect(1700, 40, 16, 300, 2, 1),
    fill: "#a7afba",
    lift: 6,
    jmp: 0.6,
    pivot: [1708, 40],
    flow: true,
    anim: (t) => ({ r: 3 * Math.sin(t * 1.3) }),
  });
  P({
    layer: "board",
    pts: oval(1708, 370, 52, 44, 16),
    smooth: true,
    fill: "#a7afba",
    lift: 6,
    jmp: 0.6,
    pivot: [1708, 40],
    flow: true,
    anim: (t) => ({ r: 3 * Math.sin(t * 1.3) }),
  });
  // --- la cuisinière, le feu, la casserole en coupe ---
  P({
    pts: rect(-700, 900, 3320, 700, 3, 2),
    fill: "#2b2b2b",
    stock: "sugar",
    lift: 8,
    res: 1,
    jmp: 0.1,
  });
  for (const kx of [300, 420, 1500, 1620])
    P({ pts: oval(kx, 990, 34, 34, 16), smooth: true, fill: "#a7afba", lift: 4, jmp: 0.3 });
  flammes(960, 902, 620, 62, { n: 7, outer: "#5f86f0", inner: "#b5e2ff", jmp: 0.2 });
  P({ pts: rect(470, 400, 980, 440, 1, 1), fill: "#59606c", stock: "sugar", lift: 0, jmp: 0.2 });
  P({ pts: rect(470, 800, 980, 36, 2, 1), fill: "#f6d86b", alpha: 0.85, lift: 0, jmp: 0.2 });
  // --- les grains et leurs pop-corn ---
  const quake = (t) => (t < tPop0 ? lin(t, 0.15, 0.9) : 0); // le grain de l'accroche tremble avant d'éclater
  K.forEach(([x, tp, hgt, land], i) => {
    const hero = i === 4,
      s = hero ? 0.86 : 0.62 + (i % 3) * 0.05,
      y0 = BOT - 62 * s,
      rot0 = (rnd(i * 3) - 0.5) * 50;
    // le grain
    mais(x, y0, {
      s,
      rot: rot0,
      jmp: 1,
      show: (t) => tp == null || t < tp + (hero ? 0.1 : 0.033),
      anim: (t) => {
        if (hero)
          return {
            r: 5 * Math.sin(t * 55) * quake(t),
            x: 2.5 * Math.sin(t * 70) * quake(t),
            s: 1 + 0.12 * lin(t, 0.6, tPop0),
          };
        if (i === 2 && t > tSort - 0.1 && t < tJump)
          return {
            r: -24 * EASES.out(lin(t, tSort, tPousse)),
            y: -34 * EASES.out(lin(t, tSort, tPousse)),
            x: 10 * lin(t, tSort, tPousse),
          };
        if (tp != null && t > tp - 0.5) return { r: 4 * Math.sin(t * 50) * lin(t, tp - 0.5, tp) };
        return null;
      },
    });
    if (tp == null) return;
    // son pop-corn : il jaillit et saute hors de la casserole (celui du salto retombe au fond)
    const dur = hero ? 0.95 : i === 2 ? 1.1 : 0.9;
    group(
      {
        pivot: [x, y0],
        flow: true,
        anim: (t) => {
          if (t < tp) return { o: 0 };
          // au ralenti pour le grain de l'accroche : il se déplie d'abord sur place, puis il saute
          const wait = hero ? 0.6 : 0,
            u = lin(t, tp + wait, tp + wait + dur),
            grow = hero ? EASES.out(lin(t, tp, tp + 0.8)) : EASES.out(lin(t, tp, tp + 0.2));
          if (i !== 2 && u >= 1) return { o: 0 };
          const yy =
            i === 2
              ? -4 * hgt * u * (1 - u) + (BOT - 46 - y0) * u
              : -1500 * EASES.out(u) + 300 * u * u;
          return {
            x: (land - x) * (i === 2 ? ease(u) : u),
            y: yy + (i === 2 ? 6 * wob(t, tp + dur, 4, 6) : 0) - (hero ? 40 * grow : 0) * (1 - u),
            r:
              (i === 2 ? 720 : 300 + i * 40) * (i % 2 ? 1 : -1) * EASES.out(u) +
              (hero ? 30 * grow : 0),
            s:
              (hero ? 1.5 : 1.15) *
              (0.15 + 0.85 * grow) *
              (1 + 0.12 * Math.max(0, wob(t, tp + (hero ? 0.75 : 0.2), 4, 6))),
          };
        },
      },
      () => {
        popcorn(x, y0, { s: 1, seed: i + 1, jmp: 1 });
      },
    );
    // deux éclats de coque qui volent
    for (const d of [-1, 1])
      P({
        pts: [
          [x - 16, y0 - 10],
          [x + 16, y0 - 14],
          [x + 10, y0 + 12],
          [x - 12, y0 + 10],
        ],
        fill: "#d9912a",
        lift: 5,
        pivot: [x, y0],
        jmp: 0,
        flow: true,
        anim: (t) => {
          const u = (t - tp) / (hero ? 1.1 : 0.6);
          if (u < 0 || u > 1) return { o: 0 };
          return { x: d * (120 + i * 8) * u, y: -220 * u + 420 * u * u, r: d * 500 * u };
        },
      });
    // le petit nuage de vapeur du « pop »
    P({
      pts: blob(x, y0 - 20, 70, 50, 10, i, 0.2),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.8,
      lift: 0,
      pivot: [x, y0 - 20],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (t - tp) / (hero ? 0.7 : 0.4);
        if (u < 0 || u > 1) return { o: 0 };
        return {
          s: 0.3 + 0.7 * u,
          y: -90 - 140 * u,
          a: u < 0.7 ? 0.95 : 0.95 * (1 - (u - 0.7) / 0.3),
        };
      },
    });
  });
  // les fissures sur le grain de l'accroche, juste avant qu'il éclate
  [
    [
      [-20, -30],
      [-4, -8],
      [-18, 6],
      [-2, 26],
    ],
    [
      [18, -34],
      [8, -12],
      [22, 4],
    ],
  ].forEach((pts, k) =>
    P({
      pts: strip(
        pts.map(([dx, dy]) => [960 + dx, BOT - 53 + dy]),
        5,
      ),
      fill: "#7a4a12",
      lift: 0,
      jmp: 1,
      flow: true,
      show: (t) => t > 0.62 + k * 0.12 && t < tPop0 + 0.1,
    }),
  );
  // la patte d'amidon du grain sauteur : elle sort, pousse sur le fond, et le grain décolle
  P({
    pts: rrect(760 - 13, BOT - 40, 26, 74, 12),
    fill: "#fdf8e8",
    stock: "sugar",
    lift: 3,
    pivot: [760, BOT - 36],
    rot: 24,
    jmp: 0,
    flow: true,
    show: (t) => t > tSort - 0.1 && t < tJump + 0.1,
    anim: (t) => ({
      sy: 0.1 + 0.9 * EASES.out(lin(t, tSort - 0.1, tPousse)) + 0.4 * lin(t, tPousse, tJump),
      y: -30 * lin(t, tSort, tPousse),
    }),
  });
  // les juges du salto
  ["10", "10", "9,5"].forEach((txt, i) =>
    P({
      pts: rect(1180 + i * 130, 250, 112, 130, i, 3),
      fill: ["#2f6f8f", "#e4572e", "#3a9d6e"][i],
      stock: "sugar",
      lift: 10,
      jmp: 0.5,
      res: 2,
      tin: tSalto - 0.2 + i * 0.14,
      tout: F0 + 0.2 + i * 0.05,
      from: [0, 160, i % 2 ? 10 : -10],
      to: [0, 200, 10],
      snd: i === 0 ? "pop" : false,
      rot: (i - 1) * 5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${txt.length > 2 ? 50 : 64}" fill="#fff6e0">${txt}</text>`,
    }),
  );
  // --- la paroi de la casserole (devant les grains) ---
  P({ pts: rect(436, 380, 36, 470, 3, 2), fill: "#a7afba", stock: "sugar", lift: 8, jmp: 0.2 });
  P({ pts: rect(1448, 380, 36, 470, 4, 2), fill: "#a7afba", stock: "sugar", lift: 8, jmp: 0.2 });
  P({ pts: rect(436, 836, 1048, 44, 5, 2), fill: "#8d96a3", stock: "sugar", lift: 8, jmp: 0.2 });
  P({ pts: rrect(300, 420, 150, 40, 18), fill: "#2b2b2b", lift: 6, jmp: 0.3 });
  P({ pts: rrect(1470, 420, 150, 40, 18), fill: "#2b2b2b", lift: 6, jmp: 0.3 });
  // --- le grain fêlé : la vapeur s'enfuit par la fente ---
  const CK = [1160, BOT - 62 * 0.62];
  P({
    pts: strip(
      [
        [CK[0] + 6, CK[1] - 30],
        [CK[0] - 4, CK[1] - 14],
        [CK[0] + 8, CK[1] - 2],
        [CK[0] - 2, CK[1] + 12],
      ],
      4,
    ),
    fill: "#7a4a12",
    lift: 0,
    jmp: 1,
  });
  [0, 1, 2].forEach((k) =>
    P({
      pts: strip(
        curve(
          [
            [CK[0] + 4, CK[1] - 30],
            [CK[0] - 10 + k * 10, CK[1] - 70],
            [CK[0] + 12 - k * 8, CK[1] - 110],
            [CK[0] - 6 + k * 6, CK[1] - 150],
          ],
          6,
        ),
        12,
        3,
      ),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.8,
      lift: 2,
      jmp: 0,
      show: (t, st) => t > tEnfuit - 0.1 && t < tBoite && Math.floor(st / 3) % 3 === k,
    }),
  );
  // son petit manomètre : l'aiguille reste en bas
  group(
    {
      pivot: [1300, 620],
      anim: (t) => {
        if (t < tPression - 0.3 || t > tBoite - 0.3) return { o: 0 };
        const u = EASES.out(lin(t, tPression - 0.3, tPression));
        return { y: -260 * (1 - u), r: 4 * wob(t, tPression, 3, 4) };
      },
    },
    () => {
      P({ pts: oval(1300, 620, 78, 78, 24), smooth: true, fill: "#fdf6d8", lift: 12, jmp: 0 });
      const wedge = (a0, a1, r) => {
        const pts = [[1300, 640]];
        for (let i = 0; i <= 6; i++) {
          const a = ((a0 + ((a1 - a0) * i) / 6 - 90) * Math.PI) / 180;
          pts.push([1300 + Math.cos(a) * r, 640 + Math.sin(a) * r]);
        }
        return pts;
      };
      P({ pts: wedge(-80, -20, 62), fill: "#74c05a", lift: 0, jmp: 0 });
      P({ pts: wedge(-20, 30, 62), fill: "#f2b134", lift: 0, jmp: 0 });
      P({ pts: wedge(30, 80, 62), fill: "#d9482f", lift: 0, jmp: 0 });
      P({
        pts: [
          [1295, 640],
          [1300, 584],
          [1305, 640],
        ],
        fill: INK,
        lift: 2,
        pivot: [1300, 640],
        jmp: 0,
        flow: true,
        anim: (t) => ({ r: -70 + 9 * Math.sin(t * 6) + 12 * Math.max(0, Math.sin(t * 2.2)) }),
      });
    },
  );
  // --- la boîte de maïs doux, et son grain qui n'éclatera pas ---
  group(
    {
      pivot: [1700, 900],
      anim: (t) => {
        if (t < tBoite - 0.4) return { o: 0 };
        const u = EASES.out(lin(t, tBoite - 0.4, tBoite));
        return { x: 500 * (1 - u), r: 5 * wob(t, tBoite, 3, 4) };
      },
    },
    () => {
      P({
        pts: rrect(1600, 600, 200, 300, 14),
        fill: "#a7afba",
        stock: "sugar",
        lift: 8,
        jmp: 0.4,
      });
      P({
        pts: rect(1600, 660, 200, 180, 2, 1),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 1,
        jmp: 0.4,
      });
      // l'épi dessiné sur l'étiquette
      P({
        pts: oval(1700, 750, 44, 72, 20),
        smooth: true,
        fill: "#ffe98a",
        lift: 1,
        jmp: 0.4,
        extra: (w, h) =>
          Array.from(
            { length: 5 },
            (_, i) => `<rect x="0" y="${i * 30 + 14}" width="${w}" height="5" fill="#e0b93a"/>`,
          ).join("") +
          Array.from(
            { length: 3 },
            (_, i) => `<rect x="${i * 30 + 18}" y="0" width="5" height="${h}" fill="#e0b93a"/>`,
          ).join(""),
      });
    },
  );
  sfx(tBoite - 0.4, "whoosh", 0.3);
  const SW = [1340, BOT - 30]; // le grain de maïs doux, dans la casserole
  group(
    {
      pivot: [SW[0], SW[1] + 24],
      flow: true,
      anim: (t) => {
        if (t < tEclater - 0.55) return { o: 0 };
        const u = lin(t, tEclater - 0.55, tEclater - 0.05);
        if (u < 1)
          return {
            x: (1640 - SW[0]) * (1 - u),
            y: (560 - SW[1]) * (1 - u) - 240 * u * (1 - u),
            r: 300 * (1 - u),
          };
        const flat = EASES.out(lin(t, tRate + 0.2, tFine + 0.4));
        return {
          sy: 1 - 0.32 * flat + 0.1 * wob(t, tEclater - 0.05, 4, 6),
          sx: 1 + 0.2 * flat,
          y: 3 * Math.sin(t * 40) * lin(t, tEclater + 0.3, tRate) * (1 - flat),
        };
      },
    },
    () => {
      P({
        pts: rrect(SW[0] - 30, SW[1] - 26, 60, 52, 20),
        fill: "#ffe98a",
        stock: "sugar",
        lift: 4,
        jmp: 1,
        over: (w, h) => `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="9" ry="6" fill="#fff8d0"/>`,
      });
    },
  );
  // la vapeur passe à travers sa peau trop fine
  for (let i = 0; i < 6; i++)
    P({
      pts: blob(0, 0, 16, 12, 7, i, 0.2),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.85,
      lift: 1,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = ((((t - tRate) * 0.9 + i / 6) % 1) + 1) % 1;
        if (t < tRate + 0.1 || t > tSeul + 0.4) return { o: 0 };
        const a = -Math.PI / 2 + (i - 2.5) * 0.5;
        return {
          x: SW[0] + Math.cos(a) * (30 + 120 * u),
          y: SW[1] + Math.sin(a) * (30 + 120 * u),
          s: 0.6 + u,
          a: 1 - u,
        };
      },
    });
  verdict(1440, 640, false, { tin: tFine, tout: tSeul + 0.2, r: 52, to: [80, -60, 20] });
  verdict(760, 660, true, { tin: tSolide - 0.25, tout: tSolide + 0.5, r: 52, to: [-80, -60, -20] });
  onomato("POP !", tPop0, 1080, 200, { size: 170, k: 1, dur: 1.3 });
  onomato("HOP !", tHop, 1130, 560, { size: 110, k: 2, dur: 0.9 });
  onomato("POP !", tSolide + 0.35, 1060, 220, { size: 130, k: 3, dur: 0.5 });
  // devant, flou : une cuillère en bois
  P({
    layer: "front",
    pts: rrect(-200, 1000, 700, 70, 34),
    fill: "#b98a55",
    stock: "kraft",
    lift: 12,
    jmp: 0.3,
    rot: -6,
  });
  P({
    layer: "front",
    pts: oval(1900, 1080, 240, 160, 20),
    smooth: true,
    fill: "#e4572e",
    lift: 12,
    jmp: 0.3,
  });
  // --- étiquettes ---
  label(1090, 800, "une patte d'amidon", { tin: tPatte + 0.1, tout: tHop - 0.3, fs: 54 });
  label(260, 860, "un vrai salto !", {
    tin: tSalto,
    tout: F0 + 0.2,
    fs: 62,
    rot: -3,
    fill: "#fff3a0",
  });
  label(1090, 180, "une coque fêlée", { tin: tFelee, tout: tPression - 0.4, fs: 58, rot: 2 });
  label(1050, 180, "la pression ne monte pas", {
    tin: tPression + 0.2,
    tout: tBoite - 0.4,
    fs: 52,
    rot: -2,
  });
  label(240, 190, "une peau trop fine", {
    tin: tFine + 0.2,
    tout: tSeul,
    fs: 56,
    rot: -3,
    fill: "#ffd9d0",
  });
  label(1090, 190, "une coque solide", {
    tin: tSolide - 0.1,
    tout: FEND - 0.05,
    fs: 58,
    rot: 2,
    fill: "#dff2e4",
  });
}
