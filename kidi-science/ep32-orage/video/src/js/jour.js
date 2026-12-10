/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor J : la même campagne, un après-midi d'été. L'air chaud monte, un nuage naît, puis il grandit jusqu'à
// dix kilomètres de haut (la caméra le suit, puis recule pour le comparer à l'Everest).
{
  const S = set("J", [
    ["board", 0.85],
    ["far", 0.92],
    ["world", 1],
    ["front", 1.12, 2.6],
  ]);
  const B0 = T("b"),
    tChaleur = cue("b-1", "chaleur"),
    tEau = cue("b-1", "l'eau"),
    tAir = cue("b-1", "l'air"),
    tSoleil = cue("b-2", "soleil"),
    tSol = cue("b-2", "sol"),
    tLeger = cue("b-2", "léger"),
    tEnvole = cue("b-2", "s'envole"),
    tMont = cue("b-3", "montgolfière"),
    tFroid = cue("b-4", "froid"),
    tVapeur = cue("b-4", "vapeur"),
    tGoutt = cue("b-4", "gouttelettes"),
    tNe = cue("b-4", "né"),
    C0 = T("c"),
    tPousse = cue("c-1", "pousse"),
    tGrandit = cue("c-1", "grandit"),
    tDix = cue("c-1", "dix"),
    tEverest = cue("c-2", "Everest"),
    tBien = cue("c-3", "Bien"),
    tCumulo = cue("c-3", "cumulonimbus"),
    tRoi = cue("c-3", "roi"),
    tPlate = cue("c-4", "plate"),
    CEND = scn("c").end;
  const Y = (km) => SOL - km * KM; // hauteur (en km) → position dans l'image
  const TOP = Y(10.6);
  S.ones = (t) => (t > tNe - 0.2 && t < tNe + 0.6) || (t > tRoi - 0.3 && t < tRoi + 0.5);
  S.jump = jumpAt([[tRoi, 0.4]]);
  S.cam = camKeys([
    [B0, { x: 960, y: 540, z: 1.0 }],
    [tChaleur - 0.3, { x: 950, y: 530, z: 1.04 }, "lin"],
    [tChaleur + 0.4, { x: 620, y: 360, z: 1.4 }],
    [tEau - 0.3, { x: 615, y: 365, z: 1.44 }, "lin"],
    [tEau + 0.4, { x: 640, y: 740, z: 1.5 }],
    [tAir - 0.3, { x: 645, y: 735, z: 1.54 }, "lin"],
    [tAir + 0.5, { x: 900, y: 520, z: 1.06 }],
    [tSoleil, { x: 900, y: 515, z: 1.1 }, "lin"],
    [tSol + 0.3, { x: 860, y: 620, z: 1.3 }],
    [tLeger, { x: 860, y: 615, z: 1.34 }, "lin"],
    [tEnvole + 0.8, { x: 900, y: 420, z: 1.12 }],
    [tMont, { x: 960, y: 400, z: 1.14 }, "lin"],
    [tFroid - 0.2, { x: 1000, y: 340, z: 1.16 }, "lin"],
    [tFroid + 0.6, { x: 930, y: 250, z: 1.22 }],
    [tVapeur, { x: 925, y: 250, z: 1.25 }, "lin"],
    [tGoutt, { x: 900, y: 330, z: 1.7 }],
    [tNe - 0.2, { x: 900, y: 335, z: 1.76 }, "lin"],
    [tNe + 0.5, { x: 900, y: 380, z: 1.26 }, "out"],
    [tPousse, { x: 900, y: 400, z: 1.22 }, "lin"],
    [tGrandit, { x: 910, y: 300, z: 1.12 }],
    [tDix + 0.5, { x: 940, y: TOP + 260, z: 1.0 }],
    [tEverest - 0.4, { x: 940, y: TOP + 240, z: 1.04 }, "lin"],
    [tEverest + 0.5, { x: 1160, y: -150, z: 0.62 }],
    [tBien + 0.3, { x: 1150, y: -160, z: 0.64 }, "lin"],
    [tCumulo + 0.3, { x: 1000, y: -260, z: 0.76 }],
    [tRoi - 0.5, { x: 1000, y: -270, z: 0.78 }, "lin"],
    [tRoi + 0.1, { x: 960, y: TOP + 40, z: 1.3 }],
    [tPlate - 0.6, { x: 960, y: TOP + 50, z: 1.34 }, "lin"],
    [tPlate, { x: 960, y: TOP + 80, z: 0.95 }],
    [CEND, { x: 960, y: TOP + 90, z: 0.98 }, "lin"],
  ]);
  // --- le ciel : plus on monte, plus il est bleu foncé ---
  P({
    layer: "board",
    pts: rect(-1100, -2500, 4120, 4000),
    fill: PAL.jour.sky,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f79c4"/><stop offset="0.45" stop-color="#7db6e6"/><stop offset="0.8" stop-color="#cfeaf7"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#skyg)"/>`,
  });
  // le soleil et ses rayons
  group(
    {
      pivot: [330, 170],
      flow: true,
      anim: (t) => ({
        r: (t - B0) * 6,
        s: 1 + 0.08 * wob(t, tChaleur, 2.5, 3) + 0.06 * wob(t, tSoleil, 2.5, 3),
      }),
    },
    () => {
      P({
        layer: "far",
        pts: starPts(330, 170, 190, 120, 14, 0),
        fill: "#ffd23f",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    },
  );
  P({
    layer: "far",
    pts: oval(330, 170, 104, 104, 30),
    smooth: true,
    fill: "#ff8a1f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // deux petits nuages de beau temps
  cloud(1500, 150, 120, { layer: "far", seed: 4, drift: 9, wrap: 900, jmp: 0 });
  cloud(-100, 300, 90, { layer: "far", seed: 14, drift: 6, wrap: 900, torn: 1, jmp: 0 });
  // l'Everest, pour comparer : 8 849 m
  const EV = [2100, Y(8.849)];
  group(
    {
      pivot: [EV[0], 700],
      anim: (t) => {
        if (t < tEverest - 0.5) return { o: 0 };
        const u = EASES.out(lin(t, tEverest - 0.5, tEverest + 0.3));
        return { y: 1500 * (1 - u), sy: 1 + 0.03 * wob(t, tEverest + 0.3, 3, 4) };
      },
    },
    () => {
      P({
        layer: "far",
        pts: [
          [EV[0] - 640, 720],
          [EV[0] - 260, EV[1] + 560],
          [EV[0] - 170, EV[1] + 620],
          [EV[0], EV[1]],
          [EV[0] + 200, EV[1] + 480],
          [EV[0] + 300, EV[1] + 430],
          [EV[0] + 700, 720],
        ],
        fill: "#9aa6b2",
        stock: "sugar",
        lift: 8,
        res: 1,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.48} 0L${w * 0.2} ${h}L${w * 0.48} ${h}Z" fill="#7d8996" opacity=".7"/>`,
      });
      P({
        layer: "far",
        pts: [
          [EV[0], EV[1]],
          [EV[0] + 120, EV[1] + 290],
          [EV[0] + 50, EV[1] + 250],
          [EV[0] + 10, EV[1] + 330],
          [EV[0] - 50, EV[1] + 240],
          [EV[0] - 110, EV[1] + 300],
        ],
        fill: "#ffffff",
        stock: "sugar",
        lift: 3,
        res: 1,
        jmp: 0,
      });
    },
  );
  // --- la règle des altitudes ---
  P({
    pts: rect(170, TOP - 120, 130, SOL - TOP + 150, 3, 3),
    fill: "#fdf6d8",
    lift: 8,
    res: 1.25,
    jmp: 0,
    tin: tGrandit - 0.6,
    from: [-260, 0, -4],
    snd: "whoosh",
    over: (w, h) => {
      let s = "";
      for (let km = 0; km <= 10; km++) {
        const y = h - 30 - km * KM;
        s += `<rect x="0" y="${y - 3}" width="${km % 2 ? 34 : 54}" height="6" fill="${INK}"/>`;
        if (km && km % 2 === 0)
          s += `<text x="${w - 6}" y="${y + 13}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="${km === 10 ? 40 : 34}" fill="${km === 10 ? "#d9482f" : INK}">${km} km</text>`;
      }
      return s;
    },
  });
  const land = terrain(false);
  // --- les rayons du soleil qui chauffent le sol ---
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [400 + i * 24, 250 + i * 10],
        [430 + i * 24, 240 + i * 10],
        [640 + i * 200, 700],
        [560 + i * 200, 700],
      ],
      fill: "#ffe98a",
      alpha: 0.38,
      lift: 0,
      jmp: 0,
      tin: tSoleil - 0.1 + i * 0.1,
      tout: tEnvole + 0.6 + i * 0.05,
      from: [-60, -120, 0],
      to: [0, 0, 0],
      snd: false,
    });
  // la chaleur qui tremble au-dessus du champ (trois formes de rechange)
  [0, 1, 2].forEach((k) =>
    [0, 1, 2, 3].forEach((i) =>
      P({
        pts: strip(
          curve(
            [
              [620 + i * 210, 650],
              [640 + i * 210 + (k - 1) * 14, 610],
              [612 + i * 210 - (k - 1) * 12, 570],
              [636 + i * 210, 530],
            ],
            6,
          ),
          12,
          4,
        ),
        fill: "#ff8a1f",
        alpha: 0.7,
        lift: 0,
        jmp: 0,
        show: (t, st) => t > tSol - 0.2 && t < tFroid && Math.floor(st / 3) % 3 === k,
      }),
    ),
  );
  // --- les bulles d'air chaud et humide : orange près du sol, bleu clair quand il fait froid là-haut ---
  const parcels = [
    [560, 0, 54],
    [760, 0.9, 62],
    [980, 0.4, 50],
    [660, 1.7, 46],
    [880, 2.4, 58],
    [1040, 1.2, 44],
  ];
  const rise = (i, t) => {
    const [x, d] = parcels[i];
    const u = (((t - tLeger - d) / 5.2) % 1) + (t - tLeger - d < 0 ? -1 : 0);
    return u; // 0 = au sol, 1 = à la hauteur du nuage
  };
  parcels.forEach(([x, d, r], i) => {
    const pos = (t) => {
      const u = rise(i, t);
      if (u < 0 || t > tGrandit + 3 + d) return null;
      const y = lerp(700, 400, ease(u));
      return { x: x + 40 * Math.sin(u * 5 + i) + (900 - x) * u * u * 0.8, y, u };
    };
    for (const warm of [true, false])
      P({
        pts: blob(0, 0, r, r * 0.9, 12, i * 3 + 1, 0.12),
        smooth: true,
        fill: warm ? "#ff8a1f" : "#8fd3ff",
        alpha: 0.6,
        lift: 3,
        pivot: [0, 0],
        jmp: 0,
        flow: true,
        anim: (t) => {
          const q = pos(t);
          if (!q) return { o: 0 };
          const cold = lin(q.u, 0.55, 0.85);
          return {
            x: q.x,
            y: q.y,
            s: 0.5 + 0.7 * Math.min(1, q.u * 4) - 0.25 * lin(q.u, 0.85, 1),
            a: warm ? 1 - cold : cold,
          };
        },
      });
    // les gouttes d'eau invisibles (la vapeur) emportées par l'air
    for (let k = 0; k < 3; k++)
      P({
        pts: oval(0, 0, 8, 10, 8),
        smooth: true,
        fill: "#ffffff",
        lift: 1,
        pivot: [0, 0],
        jmp: 0,
        flow: true,
        anim: (t) => {
          const q = pos(t);
          if (!q) return { o: 0 };
          const a = k * 2.1 + t * 1.5 + i;
          return {
            x: q.x + Math.cos(a) * r * 0.45,
            y: q.y + Math.sin(a) * r * 0.4,
            s: 0.8 + 0.8 * lin(q.u, 0.6, 1),
          };
        },
      });
  });
  // les flèches de l'air qui monte
  for (let i = 0; i < 5; i++)
    P({
      pts: arrowPts(0, 40, 90, -90, 30),
      fill: "#ff8a1f",
      stock: "sugar",
      lift: 5,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tAir - 0.1 || t > tDix + 1) return { o: 0 };
        const u = ((((t - tAir) * 0.42 + i / 5) % 1) + 1) % 1;
        return {
          x: 520 + i * 150 + (900 - (520 + i * 150)) * u * 0.6,
          y: lerp(690, 440, u),
          s: 0.7 + 0.4 * Math.sin(Math.PI * u),
          a: Math.sin(Math.PI * u),
        };
      },
    });
  sfx(tAir, "souffle", 0.3);
  // --- la montgolfière de Zoé ---
  group(
    {
      pivot: [1260, 380],
      flow: true,
      anim: (t) => {
        if (t < tMont - 0.7) return { o: 0 };
        const u = (t - (tMont - 0.7)) / 9;
        return { x: -60 * u, y: 420 - 900 * u, r: 4 * Math.sin(t * 1.4) };
      },
    },
    () => {
      for (const dx of [-34, 34])
        P({ pts: rect(1260 + dx - 2, 430, 4, 90), fill: "#5a3a26", lift: 0, jmp: 0 });
      P({ pts: rrect(1226, 510, 68, 50, 8), fill: "#b98a55", stock: "kraft", lift: 4, jmp: 0 });
      P({
        pts: [
          [1260, 250],
          [1340, 270],
          [1380, 340],
          [1350, 410],
          [1290, 450],
          [1230, 450],
          [1170, 410],
          [1140, 340],
          [1180, 270],
        ],
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="${w * 0.2}" y="0" width="${w * 0.2}" height="${h}" fill="#f2b134"/><rect x="${w * 0.6}" y="0" width="${w * 0.2}" height="${h}" fill="#2f6f8f"/>`,
      });
    },
  );
  // --- le nuage naît : les gouttelettes se rassemblent, puis un petit cumulus apparaît ---
  for (let i = 0; i < 14; i++)
    P({
      pts: oval(0, 0, 7, 7, 8),
      smooth: true,
      fill: "#ffffff",
      lift: 1,
      pivot: [0, 0],
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = lin(t, tGoutt - 0.5 + (i % 5) * 0.1, tNe);
        if (u <= 0 || t > tNe + 0.1) return { o: 0 };
        const a = i * 2.4,
          rr = 200 * (1 - ease(u)) + 30;
        return { x: 900 + Math.cos(a + u * 2) * rr * 1.3, y: 380 + Math.sin(a + u * 2) * rr * 0.6 };
      },
    });
  // --- le cumulonimbus : des paquets de nuage qui s'empilent, du bas vers le haut ---
  // [x, y, rx, ry, couleur, ordre d'arrivée]
  const W = "#ffffff",
    G1 = "#e3e9f4",
    G2 = "#b8c4da",
    G3 = "#8f9bb5";
  const puffs = [
    [900, 400, 150, 70, W, 0],
    [780, 420, 130, 60, G1, 0.3],
    [1040, 420, 140, 62, G1, 0.5],
    [900, 440, 250, 44, G2, 1.4],
    [880, 330, 170, 90, W, 1.2],
    [1010, 250, 160, 100, G1, 1.7],
    [860, 160, 180, 110, W, 2.2],
    [1000, 50, 170, 110, G1, 2.7],
    [880, -60, 190, 110, W, 3.2],
    [1010, -170, 180, 110, G1, 3.7],
    [880, -290, 200, 115, W, 4.2],
    [1020, -400, 190, 110, G1, 4.7],
    [890, -520, 210, 120, W, 5.2],
    [1010, -640, 210, 115, G1, 5.7],
    [900, -760, 240, 120, W, 6.2],
    [980, TOP + 60, 300, 110, W, 6.8],
  ];
  const growT = (o) =>
    o < 1 ? tNe - 0.05 + o * 0.5 : lerp(tGrandit - 0.2, tDix + 0.3, (o - 1) / 5.8);
  puffs.forEach(([x, y, rx, ry, fill, o], i) =>
    P({
      pts: blob(x, y, rx, ry, 14, i * 5 + 2, 0.16),
      smooth: true,
      fill,
      stock: "sugar",
      torn: i % 2 ? 1 : 2,
      deckle: false,
      lift: 6 + (i % 3) * 2,
      jmp: 0.5,
      tin: growT(o),
      from: [0, 110, i % 2 ? 8 : -8],
      snd: i % 3 === 0 ? "pop" : false,
      flow: true,
      pivot: [x, y + ry],
      anim: (t) => ({
        sx: 1 + 0.025 * Math.sin(t * 1.1 + i),
        sy: 1 + 0.035 * Math.sin(t * 0.9 + i * 2),
      }),
    }),
  );
  // l'enclume : la tête toute plate, qui s'étale
  for (const d of [-1, 1])
    P({
      pts: blob(960 + d * 330, TOP + 30, 380, 62, 16, d + 7, 0.12),
      smooth: true,
      fill: d < 0 ? W : G1,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 9,
      jmp: 0.5,
      flow: true,
      pivot: [960, TOP + 30],
      anim: (t) => {
        const u = EASES.out(lin(t, tDix + 0.2, tDix + 1.2)),
          v = EASES.out(lin(t, tPlate - 0.3, tPlate + 0.4));
        if (u <= 0) return { o: 0 };
        return {
          sx: 0.3 + 0.5 * u + 0.45 * v,
          x: -d * 150 * (1 - u) + d * 90 * v,
          sy: 1 + 0.03 * Math.sin(t * 1.2 + d),
        };
      },
    });
  // la couronne du roi des nuages
  group(
    {
      pivot: [960, TOP - 40],
      anim: (t) => {
        if (t < tRoi - 0.25) return { o: 0 };
        const u = lin(t, tRoi - 0.25, tRoi);
        return {
          y: -700 * (1 - u) * (1 - u),
          r: 8 * wob(t, tRoi, 3, 4) + 6 * wob(t, tPlate, 3, 4),
          sy: 1 - 0.12 * Math.max(0, wob(t, tRoi, 5, 8)),
        };
      },
    },
    () => {
      P({
        pts: [
          [860, TOP - 40],
          [840, TOP - 170],
          [900, TOP - 110],
          [960, TOP - 200],
          [1020, TOP - 110],
          [1080, TOP - 170],
          [1060, TOP - 40],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 10,
        jmp: 0.6,
      });
      P({ pts: rect(858, TOP - 66, 204, 30, 2, 2), fill: "#d9482f", lift: 2, jmp: 0.6 });
      for (const [dx, c] of [
        [-60, "#2f6f8f"],
        [0, "#fff6e0"],
        [60, "#3a9d6e"],
      ])
        P({ pts: oval(960 + dx, TOP - 51, 11, 11, 10), smooth: true, fill: c, lift: 1, jmp: 0.6 });
    },
  );
  sfx(tRoi, "chime", 0.35);
  // un avion, tout petit, qui passe à dix kilomètres
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const u = lin(t, tEverest, CEND);
        return u <= 0 ? { o: 0 } : { x: -500 + 1500 * u, y: Y(10.9) };
      },
    },
    () => {
      P({ layer: "far", pts: rrect(-60, -12, 130, 24, 12), fill: "#fbf8f0", lift: 3, jmp: 0 });
      P({
        layer: "far",
        pts: [
          [-10, 0],
          [30, 0],
          [-20, 44],
          [-40, 44],
        ],
        fill: "#d9482f",
        lift: 2,
        jmp: 0,
      });
      P({
        layer: "far",
        pts: [
          [-60, -10],
          [-36, -10],
          [-66, -44],
          [-76, -44],
        ],
        fill: "#d9482f",
        lift: 2,
        jmp: 0,
      });
    },
  );
  // devant, flou : des herbes et des coquelicots
  for (let i = 0; i < 8; i++)
    P({
      layer: "front",
      pts: [
        [-60 + i * 290, 1130],
        [-30 + i * 290, 950 - (i % 3) * 30],
        [20 + i * 290, 1130],
      ],
      fill: i % 3 === 1 ? "#e4572e" : "#4f9a5a",
      lift: 10,
      pivot: [-20 + i * 290, 1130],
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.3 + i) }),
    });
  // --- étiquettes ---
  label(1080, 790, "1. de la chaleur", {
    tin: tChaleur,
    tout: tEau - 0.3,
    fs: 58,
    fill: "#ffe9b8",
  });
  label(1100, 250, "2. de l'eau", { tin: tEau, tout: tAir - 0.3, fs: 58, rot: 2, fill: "#d8efff" });
  label(1000, 800, "3. de l'air qui monte", {
    tin: tAir + 0.05,
    tout: tSoleil - 0.2,
    fs: 56,
    rot: -3,
  });
  label(1140, 760, "l'air chaud est léger", { tin: tLeger, tout: tMont - 0.1, fs: 52 });
  label(1130, 790, "là-haut, il fait froid", {
    tin: tFroid,
    tout: tGoutt - 0.2,
    fs: 52,
    rot: 2,
    fill: "#d8efff",
  });
  label(1150, 800, "un nuage est né !", { tin: tNe + 0.05, tout: tPousse + 0.3, fs: 58, rot: -2 });
  label(1140, 180, "plus de 10 km de haut", { tin: tDix, tout: tEverest - 0.3, fs: 54, rot: 2 });
  label(1040, 860, "l'Everest : 8 849 m", {
    tin: tEverest + 0.4,
    tout: tCumulo - 0.3,
    fs: 54,
    rot: -2,
  });
  label(250, 860, "le cumulonimbus", { tin: tCumulo, tout: tPlate - 0.4, fs: 64, fill: "#fff3a0" });
}
