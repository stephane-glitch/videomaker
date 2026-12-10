/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor P : une nuit au Pérou, il y a six mille ans. Un feu de camp, un pot de terre où le maïs éclate, un lama gourmand.
// À la fin, la caméra monte vers les étoiles : du pop-corn flotte autour d'une station spatiale (l'épisode suivant).
{
  const S = set("P", [
    ["board", 0.85],
    ["far", 0.92],
    ["world", 1],
    ["front", 1.12, 2.8],
  ]);
  const H0 = T("h"),
    tNouveau = cue("h-1", "nouveau"),
    tPerou = cue("h-1", "Pérou"),
    tSix = cue("h-1", "six"),
    tSix2 = cue("h-2", "Six"),
    tFilm = cue("h-2", "film"),
    tFeu = cue("h-3", "feu"),
    tSur = cue("h-3", "sûrement"),
    Z0 = T("z"),
    tAstro = cue("z-1", "astronautes"),
    tEspace = cue("z-1", "l'espace"),
    tHaut = cue("z-2", "Là-haut"),
    tPartout = cue("z-2", "partout"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const GY = 830;
  const SKYY = -520; // le haut du ciel, où passe la station
  const tMiam = tSur + 0.2; // le lama gobe un pop-corn
  S.ones = (t) => t > tMiam - 0.6 && t < tMiam + 0.5;
  sfx(H0 + 0.2, "feu", 0.3);
  sfx(H0 + 4.2, "feu", 0.3);
  sfx(H0 + 8.2, "feu", 0.3);
  sfx(tMiam, "pop", 0.4);
  S.cam = camKeys([
    [H0, { x: 860, y: 580, z: 1.16 }],
    [tPerou, { x: 900, y: 560, z: 1.08 }, "lin"],
    [tSix + 0.4, { x: 960, y: 540, z: 1.0 }],
    [tSix2 - 0.3, { x: 965, y: 540, z: 1.03 }, "lin"],
    [tSix2 + 0.5, { x: 1320, y: 560, z: 1.55 }],
    [tFilm + 0.3, { x: 1325, y: 560, z: 1.6 }, "lin"],
    [tFeu + 0.2, { x: 1040, y: 640, z: 1.4 }],
    [Z0, { x: 1045, y: 640, z: 1.45 }, "lin"],
    [Z0 + 0.9, { x: 960, y: 540, z: 1.0 }],
    [tAstro, { x: 960, y: 520, z: 1.02 }, "lin"],
    [tEspace + 0.2, { x: 960, y: SKYY, z: 1.0 }],
    [tHaut, { x: 965, y: SKYY - 10, z: 1.04 }, "lin"],
    [tPartout, { x: 1000, y: SKYY - 20, z: 1.2 }],
    [END, { x: 1010, y: SKYY - 20, z: 1.26 }, "lin"],
  ]);
  // --- le ciel de nuit, plus sombre vers le haut ---
  P({
    layer: "board",
    pts: rect(-900, -2200, 3720, 3800),
    fill: "#1b2340",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1026"/><stop offset="0.55" stop-color="#1b2340"/><stop offset="0.85" stop-color="#3a3566"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#nsk)"/>`,
  });
  for (let i = 0; i < 60; i++) {
    const x = -300 + rnd(i * 3 + 1) * 2500,
      y = -1300 + rnd(i * 5 + 2) * 1800,
      r = 5 + rnd(i) * 9;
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
  P({
    layer: "board",
    pts: oval(1560, 150, 110, 110, 30),
    smooth: true,
    fill: "#fdf1c4",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // --- les Andes ---
  P({
    layer: "far",
    pts: [
      [-800, 900],
      [-500, 420],
      [-200, 640],
      [150, 300],
      [480, 620],
      [800, 380],
      [1150, 640],
      [1500, 340],
      [1850, 600],
      [2200, 400],
      [2700, 900],
    ],
    fill: "#4a3f6b",
    stock: "sugar",
    lift: 6,
    res: 1,
    jmp: 0,
  });
  for (const [px, py] of [
    [150, 300],
    [800, 380],
    [1500, 340],
  ])
    P({
      layer: "far",
      pts: [
        [px, py],
        [px + 70, py + 110],
        [px + 26, py + 90],
        [px, py + 130],
        [px - 30, py + 86],
        [px - 68, py + 112],
      ],
      fill: "#e8e4f4",
      lift: 2,
      jmp: 0,
    });
  P({
    layer: "far",
    pts: [
      [-800, 950],
      [-800, 700],
      [-300, 620],
      [200, 720],
      [700, 640],
      [1200, 720],
      [1700, 650],
      [2700, 720],
      [2700, 950],
    ],
    smooth: true,
    fill: "#2f2a4a",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    res: 1,
    jmp: 0,
  });
  // --- le sol, les cactus ---
  P({
    pts: band(-800, 2720, GY, 1500, 9, 8, 120),
    fill: "#6b4a35",
    stock: "kraft",
    torn: 1,
    deckle: false,
    lift: 8,
    res: 1,
    jmp: 0,
  });
  for (const [cx, s] of [
    [260, 1],
    [1760, 0.8],
  ]) {
    P({
      pts: rrect(cx - 36 * s, GY - 300 * s, 72 * s, 310 * s, 34 * s),
      fill: "#2c7a55",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    P({
      pts: rrect(cx - 120 * s, GY - 220 * s, 56 * s, 130 * s, 26 * s),
      fill: "#2c7a55",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rect(cx - 110 * s, GY - 120 * s, 90 * s, 40 * s, 2, 1),
      fill: "#2c7a55",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: rrect(cx + 60 * s, GY - 260 * s, 52 * s, 120 * s, 24 * s),
      fill: "#2c7a55",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rect(cx + 20 * s, GY - 170 * s, 80 * s, 36 * s, 3, 1),
      fill: "#2c7a55",
      lift: 4,
      jmp: 0,
    });
  }
  // --- le feu de camp et sa lueur ---
  const FX = 760;
  P({
    pts: oval(FX, GY - 60, 420, 260, 30),
    smooth: true,
    fill: "#ff8a1f",
    alpha: 0.09,
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [FX, GY - 40],
    anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 7) + 0.03 * Math.sin(t * 11) }),
  });
  for (const r of [-24, 22])
    P({
      pts: rrect(FX - 130, GY - 28, 260, 40, 18),
      fill: "#5a3a26",
      stock: "kraft",
      lift: 4,
      rot: r,
      jmp: 0,
    });
  flammes(FX, GY - 16, 210, 190, { n: 3, jmp: 0 });
  // le pot de terre, posé sur les braises, d'où sautent les pop-corn
  const POT = [FX + 190, GY - 70];
  P({
    pts: [
      [POT[0] - 70, POT[1] - 80],
      [POT[0] + 70, POT[1] - 80],
      [POT[0] + 96, POT[1] - 10],
      [POT[0] + 70, POT[1] + 70],
      [POT[0] - 70, POT[1] + 70],
      [POT[0] - 96, POT[1] - 10],
    ],
    smooth: true,
    fill: "#c96a3c",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.45}l16 -16 16 16 16 -16 16 16 16 -16 16 16 16 -16 16 16 16 -16 16 16 16 -16 16 16" stroke="#fdf6d8" stroke-width="6" fill="none"/>`,
  });
  P({
    pts: rrect(POT[0] - 80, POT[1] - 94, 160, 26, 12),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  for (let i = 0; i < 7; i++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const c = (t - H0) / 1.5 + i / 7,
            k = Math.floor(c),
            u = (c - k) * 1.5;
          if (u > 1 || t > Z0 + 1.2) return { o: 0 };
          const vx = (rnd(i * 3 + k * 1.7) - 0.5) * 420;
          return {
            x: POT[0] + vx * u,
            y: POT[1] - 90 - 520 * u + 620 * u * u,
            r: 500 * u,
            s: 0.4 + Math.min(1, u * 5) * 0.6,
            a: u > 0.85 ? (1 - u) / 0.15 : 1,
          };
        },
      },
      () => popcorn(0, 0, { s: 0.62, seed: i + 30, jmp: 0, lift: 4 }),
    );
  for (let k = 0; k < 8; k++) sfx(H0 + 0.4 + k * 1.45, "pop", 0.22);
  // --- le lama, assis près du feu, avec son bol de pop-corn ---
  const LX = 1430,
    LY = GY - 10;
  const WOOL = "#f3ead2";
  group({ pivot: [LX, LY], anim: (t) => ({ sy: 1 + 0.012 * Math.sin(t * 2.1), r: 0 }) }, () => {
    // les pattes repliées
    P({
      pts: rrect(LX - 150, LY - 44, 120, 46, 22),
      fill: "#e3d6b4",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: rrect(LX + 60, LY - 44, 120, 46, 22),
      fill: "#e3d6b4",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    // la queue
    P({
      pts: oval(LX + 210, LY - 200, 34, 44, 12),
      smooth: true,
      fill: WOOL,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [LX + 190, LY - 170],
      flow: true,
      anim: (t) => ({ r: 14 * Math.sin(t * 3) }),
    });
    // le corps
    P({
      pts: blob(LX + 20, LY - 130, 210, 120, 16, 4, 0.06),
      smooth: true,
      fill: WOOL,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 7,
      jmp: 0,
    });
    // la couverture rayée
    P({
      pts: [
        [LX - 80, LY - 240],
        [LX + 130, LY - 244],
        [LX + 150, LY - 90],
        [LX - 100, LY - 86],
      ],
      smooth: true,
      fill: "#d9486e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w, h) =>
        ["#f2b134", "#2f6f8f", "#3a9d6e", "#f2b134"]
          .map((c, i) => `<rect x="${i * 56 + 26}" y="0" width="22" height="${h}" fill="${c}"/>`)
          .join(""),
    });
    // le cou et la tête : il regarde le feu, puis gobe un pop-corn
    group(
      {
        pivot: [LX - 130, LY - 170],
        anim: (t) => ({
          r:
            4 * Math.sin(t * 1.3) -
            12 * EASES.out(lin(t, tFeu - 0.2, tFeu + 0.3)) +
            22 * Math.max(0, wob(t, tMiam - 0.15, 1.6, 3.2)),
        }),
      },
      () => {
        P({
          pts: rrect(LX - 190, LY - 420, 96, 290, 44),
          fill: WOOL,
          stock: "sugar",
          lift: 6,
          jmp: 0,
          rot: -8,
          pivot: [LX - 140, LY - 150],
        });
        const HX = LX - 200,
          HY = LY - 440;
        for (const dx of [-26, 30])
          P({
            pts: [
              [HX + dx - 16, HY - 40],
              [HX + dx, HY - 110],
              [HX + dx + 18, HY - 40],
            ],
            smooth: true,
            fill: "#e3d6b4",
            lift: 3,
            jmp: 0,
            pivot: [HX + dx, HY - 40],
            flow: true,
            anim: (t) => ({ r: 8 * Math.sin(t * 2.3 + dx) + 20 * wob(t, tSix2, 3, 3) }),
          });
        P({
          pts: oval(HX, HY, 74, 66, 20),
          smooth: true,
          fill: WOOL,
          stock: "sugar",
          lift: 7,
          jmp: 0,
        });
        // le museau, et la mâchoire qui mâche
        P({
          pts: rrect(HX - 120, HY - 4, 110, 44, 20),
          fill: "#e3d6b4",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          pivot: [HX - 20, HY + 20],
          flow: true,
          anim: (t) => ({ r: 5 + 4 * Math.abs(Math.sin(t * 7)), y: 6 }),
        });
        P({
          pts: rrect(HX - 130, HY - 30, 130, 46, 22),
          fill: WOOL,
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({ pts: oval(HX - 112, HY - 12, 7, 5, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
        P({
          pts: oval(HX - 20, HY - 22, 9, 11, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          anim: (t) => ({ sy: (t + 0.9) % 2.7 < 0.12 ? 0.15 : 1 }),
        });
        // la touffe de laine sur la tête
        P({
          pts: blob(HX + 10, HY - 62, 50, 30, 9, 2, 0.2),
          smooth: true,
          fill: "#fffdf4",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
      },
    );
  });
  // son bol de pop-corn
  const BW = [LX - 270, GY - 20];
  [0, 1, 2, 3].forEach((i) =>
    popcorn(BW[0] - 60 + i * 40, BW[1] - 70 - (i % 2) * 16, {
      s: 0.6,
      seed: i + 50,
      jmp: 0,
      lift: 3,
    }),
  );
  P({
    pts: [
      [BW[0] - 100, BW[1] - 60],
      [BW[0] + 100, BW[1] - 60],
      [BW[0] + 70, BW[1] + 14],
      [BW[0] - 70, BW[1] + 14],
    ],
    smooth: false,
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 18l14 -12 14 12 14 -12 14 12 14 -12 14 12 14 -12 14 12 14 -12 14 12 14 -12 14 12 14 -12 14 12" stroke="#f2b134" stroke-width="6" fill="none"/>`,
  });
  // le pop-corn que le lama gobe
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const u = lin(t, tMiam - 0.5, tMiam);
        if (u <= 0 || u >= 1) return { o: 0 };
        return {
          x: lerp(BW[0], LX - 320, u),
          y: lerp(BW[1] - 90, LY - 440, u) - 260 * u * (1 - u),
          r: 400 * u,
        };
      },
    },
    () => popcorn(0, 0, { s: 0.55, seed: 77, jmp: 0, lift: 8 }),
  );
  // --- là-haut : la station spatiale et le pop-corn qui flotte ---
  group(
    {
      pivot: [960, SKYY],
      flow: true,
      anim: (t) => ({
        x: -700 + 110 * (t - Z0),
        y: 20 * Math.sin(t * 0.6),
        r: -6 + 2 * Math.sin(t * 0.5),
      }),
    },
    () => {
      for (const d of [-1, 1])
        for (const k of [0, 1])
          P({
            pts: rect(960 + d * 96 - (d < 0 ? 150 : 0), SKYY - 110 + k * 130, 150, 90, 2, 1),
            fill: "#2f5bd3",
            stock: "sugar",
            lift: 5,
            jmp: 0,
            extra: (w, h) =>
              `<path d="M${w / 3} 0V${h}M${(2 * w) / 3} 0V${h}M0 ${h / 2}H${w}" stroke="#8fd3ff" stroke-width="4"/>`,
          });
      P({ pts: rect(960 - 100, SKYY - 8, 200, 16), fill: "#a7afba", lift: 3, jmp: 0 });
      P({
        pts: rrect(960 - 70, SKYY - 44, 140, 88, 30),
        fill: "#f4f6fa",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({ pts: oval(960, SKYY, 22, 22, 14), smooth: true, fill: "#8fd3ff", lift: 1, jmp: 0 });
      P({
        pts: rrect(960 - 26, SKYY + 44, 52, 60, 14),
        fill: "#d3dae6",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
    },
  );
  for (let i = 0; i < 11; i++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const u = EASES.out(lin(t, tHaut - 0.6 + i * 0.1, tHaut + 0.6 + i * 0.1));
          if (u <= 0) return { o: 0 };
          const a = (i / 11) * TAU + 0.4,
            rr = 180 + (i % 4) * 110;
          return {
            x: 960 + 100 * (t - Z0 - 5) * 0.6 + Math.cos(a + t * 0.1) * rr * u,
            y: SKYY + Math.sin(a + t * 0.1) * rr * 0.62 * u + 14 * Math.sin(t * 0.9 + i),
            r: t * (20 + i * 6) * (i % 2 ? 1 : -1),
            s: 0.5 + 0.5 * u,
          };
        },
      },
      () => popcorn(0, 0, { s: 0.7 + (i % 3) * 0.16, seed: i + 60, jmp: 0, lift: 6 }),
    );
  // devant, flou : des rochers
  P({
    layer: "front",
    pts: blob(60, 1100, 360, 200, 10, 3, 0.2),
    smooth: true,
    fill: "#3a2d33",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(1900, 1130, 300, 180, 10, 8, 0.2),
    smooth: true,
    fill: "#3a2d33",
    lift: 0,
    jmp: 0,
  });
  // --- étiquettes ---
  label(150, 150, "au Pérou, il y a plus de 6 000 ans", {
    tin: tPerou + 0.1,
    tout: tSix2 - 0.1,
    fs: 52,
    rot: -2,
    fill: "#fff3a0",
  });
  label(520, 890, "La prochaine fois : les astronautes !", {
    tin: tProch + 0.2,
    fs: 56,
    rot: -1.5,
    from: [0, 90, -4],
  });
}
