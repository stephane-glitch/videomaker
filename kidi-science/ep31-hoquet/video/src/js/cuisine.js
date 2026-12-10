/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la cuisine. Elle ouvre l'épisode (l'accroche) et le referme (le « Bouh ! », le hoquet de Max, l'orage qui arrive).
{
  const S = set("A", [
    ["board", 0.9],
    ["wall", 0.95],
    ["world", 1],
    ["front", 1.12, 2.4],
  ]);
  const tH1 = cue("a-1", "hic"),
    tH2 = cue("a-1", "hic", 1),
    tBouh = cue("k-2", "Bouh") + 0.05,
    tParti = cue("k-3", "parti"),
    tVois = cue("k-4", "vois"),
    tHm = cue("k-4", "Hic"),
    tHa = cue("k-5", "Ha"),
    Z0 = T("z"),
    tOrage = cue("z-1", "orage"),
    tHz = cue("z-2", "Hic"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const KA = tBouh - 0.1; // retour dans la cuisine, juste avant le « Bouh ! »
  S.jump = jumpAt([tH1, tH2, [tBouh, 1.25], [tHm, 0.85], [tHz, 0.9]]);
  sfx(tH1 - 0.05, "hic-zoe", 0.5);
  sfx(tH2 - 0.05, "hic-zoe", 0.5);
  sfx(tHm - 0.05, "hic-max", 0.55);
  sfx(tHz - 0.05, "hic-max", 0.55);
  S.cam = camKeys([
    [0, { x: 1010, y: 590, z: 1.14 }],
    [tH2 - 0.15, { x: 1030, y: 600, z: 1.2 }, "lin"],
    [tH2 + 0.25, { x: 1150, y: 640, z: 1.42 }, "out"],
    [T("g"), { x: 1170, y: 650, z: 1.5 }, "lin"],
    // retour : plan large qui encaisse le « Bouh ! »
    [KA, { x: 960, y: 560, z: 1.04 }, "hold"],
    [tBouh + 0.13, { x: 960, y: 570, z: 1.2 }, "out"],
    [tBouh + 0.9, { x: 960, y: 560, z: 1.08 }],
    [tVois - 0.4, { x: 950, y: 560, z: 1.1 }, "lin"],
    // la tasse de Max, à gauche
    [tVois + 0.5, { x: 470, y: 690, z: 1.62 }],
    [tHm - 0.1, { x: 480, y: 690, z: 1.7 }, "lin"],
    [tHa + 0.6, { x: 560, y: 660, z: 1.5 }],
    [Z0 + 0.3, { x: 570, y: 650, z: 1.5 }, "lin"],
    // la fenêtre : l'orage arrive
    [Z0 + 1.6, { x: 470, y: 330, z: 1.75 }],
    [tHz - 0.1, { x: 480, y: 330, z: 1.85 }, "lin"],
    [tHz + 0.7, { x: 900, y: 520, z: 1.12 }],
    [END, { x: 940, y: 540, z: 1.18 }, "lin"],
  ]);
  board("board");
  // --- le mur : papier peint, fenêtre, étagère, horloge ---
  P({
    layer: "wall",
    pts: rect(-420, -260, 2760, 960, 3, 7),
    fill: "#f4e4b6",
    stock: "sugar",
    lift: 5,
    extra: dots("p-wall", 1),
    res: 1,
    jmp: 0.1,
  });
  // tache de soleil qui tombe de la fenêtre (disparaît quand l'orage arrive)
  P({
    layer: "wall",
    pts: [
      [650, 110],
      [1010, 150],
      [1250, 700],
      [860, 700],
    ],
    fill: "#fff8d0",
    alpha: 0.34,
    lift: 0,
    jmp: 0.1,
    show: (t) => t < Z0 + 0.9,
  });
  const storm = (t) => E(t, Z0 + 0.4, tOrage + 0.3);
  fenetre(150, 70, 500, 390, {
    layer: "wall",
    inside: (box, x, y, w, h) => {
      // ciel d'orage : un papier gris-bleu qui descend sur le ciel bleu
      P({
        into: box,
        pts: rect(x - 10, y - 10, w + 20, h + 20),
        fill: "#566a8c",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ y: -(h + 30) * (1 - storm(t)) }),
      });
      cloud(x + 110, y + 90, 84, { into: box, seed: 4, drift: 7, wrap: 520, jmp: 0.4 });
      cloud(x + 330, y + 200, 62, { into: box, seed: 14, drift: 5, wrap: 520, torn: 1, jmp: 0.4 });
      // les gros nuages sombres arrivent par la droite
      [
        [520, 60, 150, 0, "#3d4a66"],
        [640, 150, 170, 0.5, "#4a5876"],
        [560, 250, 190, 0.9, "#2f3a54"],
      ].forEach(([cx, cy, cw, d, fill], i) =>
        cloud(x + cx, y + cy, cw, {
          into: box,
          seed: 30 + i,
          fill,
          alpha: 1,
          lift: 5,
          jmp: 0.3,
          anim: (t) => ({
            x: -430 * E(t, Z0 + 0.3 + d * 0.5, tOrage + 0.2 + d * 0.4) - 6 * (t - Z0),
          }),
        }),
      );
      // l'éclair : deux images, puis il s'éteint
      P({
        into: box,
        pts: [
          [x + 250, y + 40],
          [x + 300, y + 40],
          [x + 262, y + 150],
          [x + 312, y + 150],
          [x + 216, y + 330],
          [x + 248, y + 196],
          [x + 204, y + 196],
        ],
        fill: "#ffe14d",
        lift: 3,
        jmp: 0,
        flow: true,
        show: (t) => (t >= tHz - 0.02 && t < tHz + 0.1) || (t >= tHz + 0.2 && t < tHz + 0.3),
      });
    },
  });
  // rideaux
  for (const [cx, dir] of [
    [118, 1],
    [682, -1],
  ]) {
    const pts = [];
    for (let i = 0; i <= 6; i++) pts.push([cx - 62 + i * 21 + (i % 2 ? 6 : -4), 36]);
    for (let i = 6; i >= 0; i--)
      pts.push([cx - 62 + i * 21 + dir * 16 + (i % 2 ? -8 : 8), 500 + (i % 2) * 14]);
    P({
      layer: "wall",
      pts,
      fill: "#e4572e",
      stock: "sugar",
      lift: 8,
      jmp: 0.7,
      pivot: [cx, 40],
      extra: (w, h) =>
        Array.from(
          { length: 6 },
          (_, i) =>
            `<rect x="${i * 24 + 6}" y="0" width="8" height="${h}" fill="#c9401f" opacity=".7"/>`,
        ).join(""),
      anim: (t) => ({
        r: 1.6 * (wob(t, tH1, 3, 4) + wob(t, tH2, 3, 4) + 1.4 * wob(t, tBouh, 3, 3.5)) * dir,
      }),
    });
  }
  P({
    layer: "wall",
    pts: rect(30, 22, 740, 20, 2, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 9,
    jmp: 0.4,
  });
  // l'étagère et ses bocaux
  P({
    layer: "wall",
    pts: rect(820, 330, 470, 26, 4, 2),
    fill: "#b98a55",
    stock: "kraft",
    lift: 10,
    jmp: 0.4,
  });
  for (const sx of [850, 1240])
    P({
      layer: "wall",
      pts: [
        [sx, 356],
        [sx + 22, 356],
        [sx + 22, 372],
        [sx + 8, 400],
        [sx, 400],
      ],
      fill: "#8a5a3a",
      stock: "kraft",
      lift: 6,
      jmp: 0.4,
    });
  // pot de plante
  group(
    {
      pivot: [900, 330],
      anim: (t) => ({ r: 3 * (wob(t, tH1, 4, 5) + wob(t, tH2, 4, 5) + wob(t, tBouh, 4, 4)) }),
    },
    () => {
      [
        [-34, -100, -24],
        [0, -128, 2],
        [36, -96, 26],
        [-14, -70, -50],
        [20, -66, 48],
      ].forEach(([dx, dy, rot], i) =>
        P({
          layer: "wall",
          pts: blob(900 + dx, 330 + dy, 20, 46, 12, i, 0.05),
          smooth: true,
          fill: i % 2 ? "#3a9d6e" : "#5db57f",
          stock: "sugar",
          lift: 5,
          rot,
          over: (w, h) => `<path d="M${w / 2} 6V${h - 6}" stroke="#2c7a55" stroke-width="3"/>`,
        }),
      );
      P({
        layer: "wall",
        pts: [
          [862, 262],
          [938, 262],
          [928, 330],
          [872, 330],
        ],
        fill: "#c96a3c",
        stock: "kraft",
        lift: 6,
      });
      P({
        layer: "wall",
        pts: rect(856, 254, 88, 18, 3, 2),
        fill: "#b3572c",
        stock: "kraft",
        lift: 4,
      });
    },
  );
  // bocal de biscuits
  P({
    layer: "wall",
    pts: rrect(1010, 212, 96, 118, 16),
    fill: "#d6ecf7",
    alpha: 0.6,
    lift: 6,
    jmp: 0.9,
  });
  [
    [1040, 300],
    [1076, 296],
    [1052, 272],
    [1082, 262],
    [1036, 248],
  ].forEach(([bx, by], i) =>
    P({
      layer: "wall",
      pts: oval(bx, by, 17, 13, 10),
      smooth: true,
      fill: "#d9a24f",
      stock: "kraft",
      lift: 2,
      rot: i * 23,
      jmp: 1.3,
    }),
  );
  P({ layer: "wall", pts: rect(1002, 196, 112, 22, 5, 2), fill: "#2f6f8f", lift: 5, jmp: 1 });
  // bols empilés
  [0, 1, 2].forEach((i) =>
    P({
      layer: "wall",
      pts: [
        [1160, 300 - i * 22],
        [1262, 300 - i * 22],
        [1246, 330 - i * 22],
        [1176, 330 - i * 22],
      ],
      fill: ["#f2b134", "#2f6f8f", "#d9486e"][i],
      lift: 5,
      jmp: 0.8 + i * 0.3,
    }),
  );
  horloge(1570, 240, 122, { layer: "wall" });
  // --- la table ---
  P({
    pts: band(-420, 2340, 640, 1500, 11, 10, 90),
    fill: "#f8f1e2",
    torn: 1,
    dw: 10,
    extra: dots("p-ging", 1),
    lift: 7,
    res: 1,
    jmp: 0.2,
  });
  // la tasse de Max (à gauche) et sa fumée
  group(
    { pivot: [300, 880], anim: (t) => ({ r: 5 * wob(t, tHm, 5, 5) + 2 * wob(t, tHz, 5, 5) }) },
    () => {
      [0, 1, 2].forEach((k) =>
        P({
          pts: strip(
            curve(
              [
                [290 + k * 8, 690],
                [270 - k * 10, 640],
                [306 + k * 6, 590],
                [284, 530 - k * 12],
              ],
              6,
            ),
            22,
            6,
          ),
          smooth: true,
          fill: "#ffffff",
          alpha: 0.55,
          lift: 2,
          jmp: 0.3,
          show: (t, st) => Math.floor(st / 4) % 3 === k,
        }),
      );
      P({
        pts: strip(
          curve(
            [
              [372, 750],
              [430, 760],
              [436, 820],
              [372, 836],
            ],
            6,
          ),
          22,
        ),
        fill: "#2f6f8f",
        lift: 5,
      });
      P({
        pts: [
          [214, 706],
          [386, 706],
          [372, 880],
          [228, 880],
        ],
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 7,
        over: (w, h) =>
          `<path d="M${w * 0.5} ${h * 0.3}l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3z" fill="#f2b134"/>`,
      });
      P({ pts: oval(300, 708, 86, 16, 20), smooth: true, fill: "#5a3a26", lift: 2 });
      // la goutte de café qui saute au « hic » de Max
      P({
        pts: oval(300, 700, 13, 16, 10),
        smooth: true,
        fill: "#5a3a26",
        lift: 4,
        flow: true,
        show: (t) => t > tHm && t < tHm + 0.5,
        anim: (t) => {
          const u = (t - tHm) / 0.5;
          return { x: 70 * u, y: -260 * u + 300 * u * u, r: 200 * u };
        },
      });
    },
  );
  // la serviette pliée
  P({
    pts: [
      [470, 800],
      [630, 770],
      [600, 930],
      [454, 950],
    ],
    fill: "#3a9d6e",
    lift: 5,
    rot: -6,
    over: (w, h) =>
      `<path d="M10 ${h * 0.3}L${w - 10} ${h * 0.12}" stroke="#2c7a55" stroke-width="5"/>`,
  });
  // l'assiette et le sandwich (déjà croqué)
  P({ pts: oval(900, 850, 270, 100, 44), smooth: true, fill: "#cfe0ee", lift: 7 });
  P({ pts: oval(900, 842, 214, 76, 40), smooth: true, fill: "#fbfbf6", lift: 2 });
  group(
    { pivot: [880, 850], anim: (t) => ({ r: 2 * (wob(t, tH1, 5, 6) + wob(t, tH2, 5, 6)) }) },
    () => {
      P({
        pts: [
          [730, 860],
          [1040, 842],
          [870, 720],
        ],
        fill: "#e6b86a",
        stock: "kraft",
        lift: 4,
        over: (w, h) =>
          `<path d="M6 ${h - 16}L${w - 6} ${h - 30}" stroke="#b07a32" stroke-width="10" stroke-linecap="round"/>`,
      });
      const lt = [];
      for (let i = 0; i <= 12; i++) lt.push([740 + i * 24, 820 - i * 7 + (i % 2 ? -14 : 8)]);
      P({
        pts: lt.concat([
          [1032, 742],
          [752, 830],
        ]),
        fill: "#74c05a",
        stock: "sugar",
        lift: 3,
        torn: 2,
        deckle: false,
      });
      P({ pts: oval(840, 800, 46, 22, 14), smooth: true, fill: "#e4472a", lift: 3, rot: -12 });
      P({ pts: oval(940, 780, 40, 20, 14), smooth: true, fill: "#e4472a", lift: 3, rot: -14 });
      P({ pts: rect(760, 786, 250, 26, 2, 3), fill: "#f6d86b", lift: 2, rot: -13 });
      // la tranche du dessus, avec la trace de la bouchée
      P({
        pts: [
          [748, 818],
          [960, 766],
          [972, 742],
          [996, 744],
          [1000, 718],
          [1024, 716],
          [1018, 690],
          [880, 640],
        ],
        fill: "#ebc47a",
        stock: "kraft",
        lift: 6,
        over: (w, h) =>
          `<path d="M8 ${h - 12}L${w * 0.72} ${h - 62}" stroke="#b07a32" stroke-width="10" stroke-linecap="round"/>`,
      });
    },
  );
  for (let i = 0; i < 7; i++)
    P({
      pts: blob(640 + rnd(i) * 520, 930 + rnd(i + 7) * 70, 7, 5, 6, i, 0.3),
      fill: "#d9a24f",
      stock: "kraft",
      lift: 2,
      rot: rnd(i) * 90,
      jmp: 1.6,
    });
  // le verre d'eau : l'eau est une forme de rechange qui clapote après chaque « hic »
  const hics = [tH1, tH2, tBouh, tHm, tHz];
  const since = (t) => {
    let d = 99;
    for (const h of hics) if (t >= h && t - h < d) d = t - h;
    return d;
  };
  const slosh = (t, st) => {
    const d = since(t);
    if (d < 0.9) return [0, 4, 1, 3, 2, 3, 1, 2, 2, 3, 2, 1, 2, 2][Math.floor(d * 15)] ?? 2;
    return [2, 2, 3, 2, 2, 1][Math.floor(st / 5) % 6];
  };
  verre(1260, 560, 190, 340, slosh);
  // la paille, qui se balance après chaque hoquet
  P({
    pts: rect(1384, 480, 26, 340, 4, 1),
    fill: "#fbf8f0",
    lift: 3,
    rot: 12,
    pivot: [1397, 820],
    over: (w, h) =>
      Array.from(
        { length: 10 },
        (_, i) => `<rect x="0" y="${i * 34}" width="${w}" height="16" fill="#e4572e"/>`,
      ).join(""),
    anim: (t) => {
      let r = 0;
      for (const h of hics) r += 7 * wob(t, h, 4, 4);
      return { r };
    },
  });
  // la bouteille de limonade, pleine de bulles
  P({
    pts: [
      [1608, 440],
      [1652, 440],
      [1654, 520],
      [1698, 580],
      [1698, 900],
      [1562, 900],
      [1562, 580],
      [1606, 520],
    ],
    fill: "#8fd06e",
    alpha: 0.88,
    lift: 7,
  });
  P({ pts: rect(1600, 416, 60, 34, 2, 2), fill: "#e4572e", lift: 4 });
  bubbles(1574, 560, 110, 320, 7, { r: 6, speed: 95, seed: 20 });
  P({
    pts: rect(1562, 660, 136, 120, 3, 2),
    fill: "#ece7da",
    lift: 3,
    extra: newsprint,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="30" fill="#e4572e"/><text x="${w / 2}" y="${h / 2 + 10}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#fff6e0">psch</text>`,
  });
  // devant, flou : le dossier d'une chaise et les feuilles d'une plante
  P({
    layer: "front",
    pts: rrect(-160, 930, 560, 74, 30),
    fill: "#7a4e30",
    stock: "kraft",
    lift: 14,
    jmp: 0.5,
  });
  P({
    layer: "front",
    pts: rrect(-40, 990, 60, 300, 20),
    fill: "#7a4e30",
    stock: "kraft",
    lift: 12,
    jmp: 0.5,
  });
  P({
    layer: "front",
    pts: rrect(240, 990, 60, 300, 20),
    fill: "#7a4e30",
    stock: "kraft",
    lift: 12,
    jmp: 0.5,
  });
  [
    [1820, 40, 70, 150, 30],
    [1930, 90, 64, 150, -20],
    [1740, -30, 60, 130, 70],
  ].forEach(([x, y, rx, ry, rot], i) =>
    P({
      layer: "front",
      pts: blob(x, y, rx, ry, 12, i, 0.05),
      smooth: true,
      fill: i % 2 ? "#2c7a55" : "#3a9d6e",
      lift: 12,
      rot,
      pivot: [1900, -60],
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 0.9 + i) }),
    }),
  );
  // --- les onomatopées, posées par-dessus (à taille fixe) ---
  const hic = (t0, x, y, k, size = 150) => {
    burst(x + lettersW("HIC !", size) / 2, y + size * 0.6, size * 2.3, {
      layer: "fixed",
      tin: t0 + 0.02,
      tout: t0 + 1.0,
      fill: k % 2 ? "#f2b134" : "#ffd84a",
      n: 14,
    });
    letters("HIC !", x, y, {
      layer: "fixed",
      size,
      tin: t0 + 0.05,
      tout: t0 + 1.0,
      to: [0, -90, 14],
      dt: 0.034,
      shift: k * 2,
      seed: k * 40,
      jmp: 0,
      snd: false,
      from: [0, -120, 30],
    });
  };
  hic(tH1, 500, 150, 0);
  hic(tH2, 250, 330, 1);
  hic(tHm, 1080, 200, 2, 130);
  hic(tHz, 1150, 560, 3, 130);
  // « BOUH ! »
  burst(960, 500, 620, {
    layer: "fixed",
    tin: tBouh,
    tout: tBouh + 0.95,
    fill: "#2b2b2b",
    n: 18,
    inner: 0.7,
  });
  letters("BOUH !", 960 - lettersW("BOUH !", 250) / 2, 370, {
    layer: "fixed",
    size: 250,
    tin: tBouh + 0.02,
    tout: tBouh + 0.95,
    to: [0, 120, -12],
    dt: 0.03,
    shift: 1,
    seed: 7,
    jmp: 0,
    snd: false,
    from: [0, 160, 24],
  });
  // l'éclair illumine toute la pièce (deux images)
  P({
    layer: "fixed",
    pts: rect(-20, -20, 1960, 1120),
    fill: "#fffbe0",
    alpha: 0.6,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: (t) => (t >= tHz - 0.02 && t < tHz + 0.05) || (t >= tHz + 0.2 && t < tHz + 0.25),
  });
  sfx(tHz + 0.25, "tonnerre", 0.5);
  sfx(tOrage - 0.3, "tonnerre", 0.22);
  label(560, 900, "La prochaine fois : l'orage !", {
    tin: tProch + 0.5,
    fs: 60,
    rot: -1.5,
    from: [0, 90, -4],
  });
}
