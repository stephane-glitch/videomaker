/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : comment on le sait. Dans la cabane des chercheurs : une balise minuscule posée sur le dos d'une barge rousse,
//           aussi légère qu'un trombone (la balance). Puis, au-dessus de l'océan : onze jours de vol sans se poser.
{
  const S = set(
    "B",
    [
      ["sky", 0],
      ["world", 1],
      ["front", 1.25, 4],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.BAL1,
    tBalise = cue("e-3", "balise"),
    tMinus = cue("e-3", "minuscule"),
    tLegere = cue("e-3", "légère"),
    tTrombone = cue("e-3", "trombone"),
    tCest = cue("e-3", "C'est"),
    tBarge = cue("e-3", "barge"),
    tOnze = cue("e-3", "onze"),
    tSans = cue("e-3", "sans"),
    tFois = cue("e-3", "fois"),
    FIN = COUPE.AVANT1,
    Z2 = tCest - 0.1,
    OX = 9000;
  // ===== le ciel (pour l'océan) =====
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#8fd0f0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gCielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9fe0"/><stop offset=".62" stop-color="#bfe6f6"/><stop offset="1" stop-color="#ffe9c0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gCielB)"/>`,
  });
  // ===== zone 1 : la cabane des chercheurs =====
  // le mur en planches claires
  P({
    pts: rect(-700, -500, 3700, 1500),
    fill: "#e9d9b8",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    extra: (w, h) => {
      let s = "";
      for (let x = 0; x < w; x += 150)
        s += `<rect x="${x}" y="0" width="5" height="${h}" fill="#b89a6a" opacity=".55"/>`;
      return s;
    },
  });
  lueur(700, 360, 900, 620, "#fff3c8", { a: 0.6 });
  // la carte du monde punaisée, avec une route en pointillé
  {
    const x = 120,
      y = 90;
    P({
      pts: rect(x, y, 520, 330, 3, 5),
      fill: "#bfe1f2",
      stock: "sugar",
      lift: 6,
      rot: -2,
      jmp: 0,
      extra: (w, h) =>
        `<path d="${smoothD(blob(w * 0.22, h * 0.36, w * 0.13, h * 0.2, 9, 3, 0.3))}" fill="#8cc56a"/><path d="${smoothD(blob(w * 0.3, h * 0.72, w * 0.07, h * 0.17, 8, 5, 0.3))}" fill="#8cc56a"/><path d="${smoothD(blob(w * 0.56, h * 0.5, w * 0.09, h * 0.22, 9, 7, 0.3))}" fill="#d9c070"/><path d="${smoothD(blob(w * 0.72, h * 0.3, w * 0.17, h * 0.15, 10, 9, 0.3))}" fill="#8cc56a"/><path d="${smoothD(blob(w * 0.86, h * 0.74, w * 0.07, h * 0.08, 8, 11, 0.3))}" fill="#d9c070"/><path d="M${w * 0.14} ${h * 0.2}Q${w * 0.5} ${h * 0.98} ${w * 0.88} ${h * 0.82}" fill="none" stroke="#d9342b" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><circle cx="${w * 0.14}" cy="${h * 0.2}" r="9" fill="#d9342b"/><circle cx="${w * 0.88}" cy="${h * 0.82}" r="9" fill="#d9342b"/>`,
    });
    for (const [dx, dy] of [
      [18, 14],
      [498, 6],
    ])
      P({
        pts: oval(x + dx, y + dy, 11, 11, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "none",
        lift: 5,
        jmp: 0,
      });
  }
  // l'étagère : livres, jumelles
  {
    const y = 300;
    P({
      pts: rect(1120, y, 620, 26, 2, 2),
      fill: "#8a5f3a",
      stock: "board",
      lift: 8,
      jmp: 0,
    });
    [
      ["#2f6f8f", 50, 170],
      ["#d9342b", 38, 150],
      ["#f2b134", 46, 184],
      ["#5a9a5a", 34, 140],
      ["#7a4f8f", 44, 160],
    ].forEach(([c, w, h], i) =>
      P({
        pts: rect(1150 + i * 52, y - h, w, h, i + 2, 2),
        fill: c,
        stock: "sugar",
        lift: 4,
        rot: i === 4 ? 9 : 0,
        jmp: 0,
        extra: (W, H) =>
          `<rect x="${W * 0.2}" y="${H * 0.14}" width="${W * 0.6}" height="${H * 0.1}" fill="#fff6e0" opacity=".8"/>`,
      }),
    );
    // les jumelles
    for (const d of [0, 1])
      P({
        pts: rect(1500 + d * 66, y - 104, 54, 104, d + 4, 2),
        fill: "#2a2d3a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (W, H) =>
          `<rect width="${W}" height="${H * 0.2}" fill="#4a5068"/><rect y="${H * 0.82}" width="${W}" height="${H * 0.18}" fill="#4a5068"/>`,
      });
    P({ pts: rect(1540, y - 78, 40, 30), fill: "#3a3f52", stock: "none", lift: 3, jmp: 0 });
  }
  // la table
  P({
    pts: rect(-700, 800, 3700, 500, 2, 3),
    fill: "#a8743f",
    stock: "board",
    lift: 12,
    pad: 0,
    jmp: 0,
    res: 0.75,
    extra: (w, h) =>
      `<rect width="${w}" height="16" fill="#c79256"/><rect y="16" width="${w}" height="10" fill="#7d5229" opacity=".5"/>`,
  });
  // --- la barge rousse, debout sur la table ---
  const BX = 760,
    BY = 800,
    DOS = [BX - 30, BY - 250]; // là où l'on pose la balise
  const tPose = tBalise + 0.1;
  ombreSol(BX, BY + 4, 150, 16, { a: 0.28 });
  group(
    {
      pivot: [BX, BY],
      flow: true,
      anim: (t) => ({
        sy: 1 - 0.06 * wob(t, tPose, 3, 5) + 0.012 * Math.sin(t * 2.4),
        sx: 1 + 0.05 * wob(t, tPose, 3, 5),
      }),
    },
    () => {
      for (const d of [-22, 16])
        P({
          pts: rect(BX + d - 4, BY - 150, 8, 152),
          fill: "#4a4a58",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
      for (const d of [-22, 16])
        P({
          pts: [
            [BX + d - 6, BY - 6],
            [BX + d + 34, BY - 2],
            [BX + d + 34, BY + 4],
            [BX + d - 6, BY + 4],
          ],
          fill: "#4a4a58",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
      // la queue
      P({
        pts: [
          [BX - 110, BY - 214],
          [BX - 196, BY - 176],
          [BX - 110, BY - 170],
        ],
        fill: "#6f5238",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      // le corps : ventre roux, dos brun tacheté
      P({
        pts: blob(BX - 10, BY - 196, 128, 74, 22, 0, 0),
        smooth: true,
        fill: "#c8643a",
        stock: "sugar",
        lift: 6,
        rot: -8,
        jmp: 0,
        art:
          `<path d="M${BX - 150} ${BY - 290}H${BX + 130}V${BY - 214}Q${BX} ${BY - 176} ${BX - 150} ${BY - 196}Z" fill="#8a6a4a"/>` +
          Array.from({ length: 16 }, (_, i) => {
            const x = BX - 110 + ((i * 53) % 210),
              y = BY - 262 + ((i * 29) % 52);
            return `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="${i % 2 ? "#5f4630" : "#b89a72"}"/>`;
          }).join(""),
      });
      // l'aile repliée
      P({
        pts: [
          [BX - 60, BY - 246],
          [BX + 40, BY - 240],
          [BX + 10, BY - 196],
          [BX - 70, BY - 176],
          [BX - 150, BY - 180],
        ],
        smooth: true,
        fill: "#6f5238",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          [0.25, 0.45, 0.65]
            .map(
              (u) =>
                `<path d="M${w * u} ${h * 0.2}Q${w * (u + 0.1)} ${h * 0.6} ${w * (u - 0.08)} ${h * 0.9}" stroke="#4e3826" stroke-width="4" fill="none"/>`,
            )
            .join(""),
      });
      // le cou et la tête : elle se retourne pour regarder ce qu'on lui a mis sur le dos
      group(
        {
          pivot: [BX + 86, BY - 226],
          flow: true,
          anim: (t) => ({
            r:
              -4 * Math.sin(t * 1.7) -
              24 * (E(t, tPose + 0.15, tPose + 0.5) - E(t, tMinus + 0.6, tMinus + 1.0)) +
              10 * wob(t, tPose, 3, 5),
          }),
        },
        () => {
          P({
            pts: [
              [BX + 60, BY - 214],
              [BX + 100, BY - 330],
              [BX + 150, BY - 322],
              [BX + 118, BY - 200],
            ],
            smooth: true,
            fill: "#c8643a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
          });
          // le long bec, un peu retroussé : rose à la base, sombre au bout
          P({
            pts: [
              [BX + 150, BY - 346],
              [BX + 240, BY - 352],
              [BX + 336, BY - 372],
              [BX + 240, BY - 340],
              [BX + 150, BY - 330],
            ],
            fill: "#3a2a2a",
            stock: "none",
            lift: 3,
            jmp: 0,
            extra: (w, h) => `<rect width="${w * 0.5}" height="${h}" fill="#e79a8c"/>`,
          });
          P({
            pts: oval(BX + 128, BY - 340, 40, 36, 20),
            smooth: true,
            fill: "#c8643a",
            stock: "sugar",
            lift: 6,
            jmp: 0,
            extra: (w, h) =>
              `<path d="M0 0H${w}V${h * 0.34}Q${w * 0.5} ${h * 0.5} 0 ${h * 0.3}Z" fill="#8a6a4a"/>`,
          });
          P({
            pts: oval(BX + 140, BY - 346, 9, 9, 12),
            smooth: true,
            fill: "#fff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
          P({
            pts: oval(BX + 142, BY - 346, 5, 5, 10),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            show: (t) => modulo(t, 2.3) > 0.12,
          });
        },
      );
    },
  );
  // une balise : petit boîtier noir, antenne, voyant vert qui clignote. (x, y) = le dessous du boîtier
  const balise = (x, y, k, o = {}) =>
    group({ pivot: [x, y], flow: true, ...o }, () => {
      P({
        pts: strip(
          curve(
            [
              [x - 8 * k, y - 12 * k],
              [x - 26 * k, y - 34 * k],
              [x - 52 * k, y - 46 * k],
            ],
            5,
          ),
          2.6 * k,
        ),
        fill: "#2a2d3a",
        stock: "none",
        lift: 1,
        jmp: 0,
        layer: o.layer,
      });
      P({
        pts: rect(x - 17 * k, y - 15 * k, 34 * k, 16 * k, 2, 1.2 * k),
        fill: "#2a2d3a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        layer: o.layer,
        extra: (w, h) => `<rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#f2b134"/>`,
      });
      P({
        pts: oval(x + 8 * k, y - 9 * k, 3.4 * k, 3.4 * k, 10),
        smooth: true,
        fill: "#7dff8a",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        layer: o.layer,
        flow: true,
        show: (t) => modulo(t, 0.7) < 0.4,
      });
    });
  // la pince qui pose la balise sur son dos
  {
    const yIn = (t) => -620 * (1 - E(t, t0 + 0.15, tPose)) - 700 * E(t, tPose + 0.12, tPose + 0.6);
    group(
      {
        pivot: DOS,
        flow: true,
        show: (t) => t < tPose + 0.65,
        anim: (t) => ({ y: yIn(t), r: 3 * Math.sin(t * 5) * (1 - E(t, tPose - 0.3, tPose)) }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            pts: [
              [DOS[0] + d * 20, DOS[1] - 10],
              [DOS[0] + d * 52, DOS[1] - 560],
              [DOS[0] + d * 30, DOS[1] - 560],
            ],
            fill: "#aeb6c4",
            stock: "sugar",
            lift: 7,
            jmp: 0,
          });
        P({
          pts: rect(DOS[0] - 60, DOS[1] - 620, 120, 70, 2, 3),
          fill: "#8a94a6",
          stock: "sugar",
          lift: 8,
          jmp: 0,
        });
      },
    );
    balise(DOS[0], DOS[1], 1.5, { show: (t) => t < tPose, anim: (t) => ({ y: yIn(t) }) });
    balise(DOS[0], DOS[1], 1.5, {
      show: (t) => t >= tPose,
      anim: (t) => ({ r: 12 * wob(t, tPose, 4, 4), sy: 1 - 0.3 * wob(t, tPose, 4, 6) }),
    });
    sfx(tPose, "tic", 0.5);
  }
  // la loupe : « minuscule »
  {
    const lx = DOS[0] - 80,
      ly = DOS[1] - 70,
      R = 150,
      tin = tMinus - 0.25,
      tout = tLegere - 0.5;
    group(
      {
        pivot: [lx, ly],
        flow: true,
        show: (t) => t > tin && t < tout + 0.4,
        anim: (t) => ({
          x: 900 * (1 - E(t, tin, tin + 0.4)) - 1100 * E(t, tout, tout + 0.35),
          y: -500 * (1 - E(t, tin, tin + 0.4)) - 700 * E(t, tout, tout + 0.35),
          r: 5 * Math.sin(t * 2.6) + 14 * wob(t, tin + 0.4, 2.5, 4),
        }),
      },
      () => {
        P({
          pts: [
            [lx + R * 0.66, ly + R * 0.74],
            [lx + R * 0.82, ly + R * 0.6],
            [lx + R * 1.9, ly + R * 1.7],
            [lx + R * 1.7, ly + R * 1.9],
          ],
          fill: "#3a2a20",
          stock: "sugar",
          lift: 12,
          jmp: 0,
        });
        P({
          pts: oval(lx, ly, R + 20, R + 20, 40),
          smooth: true,
          fill: "#f2b134",
          stock: "sugar",
          lift: 14,
          jmp: 0,
        });
        P({
          pts: oval(lx, ly, R, R, 40),
          smooth: true,
          fill: "#b5593a",
          stock: "sugar",
          lift: 0,
          rim: false,
          jmp: 0,
          art:
            `<rect x="${lx - R}" y="${ly + 60}" width="${2 * R}" height="${R}" fill="#8a6a4a"/>` +
            Array.from({ length: 9 }, (_, i) => {
              const x = lx - 140 + i * 36,
                y = ly + 96 + (i % 2) * 34;
              return `<ellipse cx="${x}" cy="${y}" rx="24" ry="12" fill="${i % 2 ? "#5f4630" : "#b89a72"}"/>`;
            }).join("") +
            `<path d="M${lx - 30} ${ly - 20}Q${lx - 90} ${ly - 100} ${lx - 150} ${ly - 120}" stroke="#2a2d3a" stroke-width="9" fill="none" stroke-linecap="round"/>` +
            `<rect x="${lx - 66}" y="${ly - 24}" width="132" height="86" rx="12" fill="#2a2d3a"/><rect x="${lx - 66}" y="${ly + 40}" width="132" height="22" fill="#f2b134"/><circle cx="${lx + 30}" cy="${ly + 6}" r="13" fill="#7dff8a"/>` +
            `<path d="M${lx - R * 0.7} ${ly - R * 0.3}Q${lx - R * 0.6} ${ly - R * 0.72} ${lx - R * 0.1} ${ly - R * 0.84}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/>`,
        });
      },
    );
    sfx(tin + 0.1, "whoosh", 0.3);
  }
  // --- la balance : la balise d'un côté, un trombone de l'autre ---
  {
    const QX = 1960,
      QY = 380,
      L = 250,
      tClip = tTrombone - 0.3;
    const ang = (t) => -11 * (1 - E(t, tClip, tClip + 0.25)) + 7 * wob(t, tClip + 0.05, 1.6, 2.6);
    const dy = (d) => (t) => d * L * Math.sin((ang(t) * Math.PI) / 180);
    ombreSol(QX, 806, 230, 18, { a: 0.26 });
    P({
      pts: [
        [QX - 150, 800],
        [QX - 110, 752],
        [QX + 110, 752],
        [QX + 150, 800],
      ],
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    P({ pts: rect(QX - 16, QY, 32, 380, 2, 2), fill: "#2f6f8f", stock: "sugar", lift: 5, jmp: 0 });
    // le fléau
    P({
      pts: rect(QX - L - 20, QY - 12, 2 * L + 40, 24, 3, 2),
      fill: "#f2b134",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      pivot: [QX, QY],
      flow: true,
      anim: (t) => ({ r: ang(t) }),
    });
    P({
      pts: oval(QX, QY, 26, 26, 16),
      smooth: true,
      fill: "#d9342b",
      stock: "sugar",
      lift: 9,
      jmp: 0,
    });
    // les deux plateaux, pendus au fléau
    for (const d of [-1, 1]) {
      const px = QX + d * L,
        py = QY + 250;
      group({ pivot: [px, QY], flow: true, anim: (t) => ({ y: dy(d)(t) }) }, () => {
        for (const e of [-1, 1])
          P({
            pts: strip(
              [
                [px, QY],
                [px + e * 96, py],
              ],
              4,
            ),
            fill: "#5d6b80",
            stock: "none",
            lift: 1,
            jmp: 0,
          });
        if (d < 0) balise(px, py + 2, 1.5);
        else {
          // le trombone, qui tombe dans le plateau
          P({
            pts: rect(px - 44, py - 96, 88, 100),
            fill: "none",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            tin: tClip - 0.25,
            from: [0, -520, -40],
            snd: false,
            over: (w, h) =>
              `<g transform="rotate(64 ${w / 2} ${h * 0.7})"><path d="M${w * 0.3} ${h * 0.34}V${h * 0.82}A${w * 0.17} ${w * 0.17} 0 0 0 ${w * 0.64} ${h * 0.82}V${h * 0.22}A${w * 0.24} ${w * 0.24} 0 0 0 ${w * 0.16} ${h * 0.22}V${h * 0.86}A${w * 0.32} ${w * 0.32} 0 0 0 ${w * 0.8} ${h * 0.86}V${h * 0.4}" fill="none" stroke="#7d8798" stroke-width="7" stroke-linecap="round"/><path d="M${w * 0.3} ${h * 0.34}V${h * 0.82}A${w * 0.17} ${w * 0.17} 0 0 0 ${w * 0.64} ${h * 0.82}V${h * 0.22}A${w * 0.24} ${w * 0.24} 0 0 0 ${w * 0.16} ${h * 0.22}V${h * 0.86}A${w * 0.32} ${w * 0.32} 0 0 0 ${w * 0.8} ${h * 0.86}V${h * 0.4}" fill="none" stroke="#e3e8f0" stroke-width="3" stroke-linecap="round"/></g>`,
          });
        }
        P({
          pts: [
            [px - 110, py],
            [px + 110, py],
            [px + 84, py + 34],
            [px - 84, py + 34],
          ],
          smooth: false,
          fill: "#d3dae6",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
      });
    }
    sfx(tClip + 0.05, "chime", 0.45);
    // le signe « = » au-dessus, quand la balance est à plat
    P({
      pts: rect(QX - 70, QY - 190, 140, 110, 3, 3),
      fill: "#7ac77a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tClip + 0.75,
      from: [0, 70, -14],
      snd: "pop",
      flow: true,
      pivot: [QX, QY - 135],
      anim: (t) => ({ s: 1 + 0.25 * wob(t, tClip + 0.8, 3, 5), r: 3 * Math.sin(t * 3) }),
      over: (w, h) =>
        `<rect x="${w * 0.22}" y="${h * 0.3}" width="${w * 0.56}" height="${h * 0.13}" rx="5" fill="#fff"/><rect x="${w * 0.22}" y="${h * 0.57}" width="${w * 0.56}" height="${h * 0.13}" rx="5" fill="#fff"/>`,
    });
  }
  label(110, 70, "légère comme un trombone", { tin: tLegere + 0.25, tout: Z2 - 0.1 });
  // ===== zone 2 : au-dessus de l'océan =====
  {
    // le soleil
    lueur(OX + 1560, 640, 520, 420, "#fff0b0", { a: 0.8 });
    P({
      pts: oval(OX + 1560, 640, 96, 96, 30),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      flow: true,
      pivot: [OX + 1560, 640],
      anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2) }),
    });
    // les nuages qui défilent
    for (let i = 0; i < 6; i++)
      cloud(OX - 500, 130 + ((i * 97) % 330), 150 + ((i * 53) % 110), {
        seed: i + 3,
        fill: "#ffffff",
        anim: (t) => ({ x: 3200 - modulo((t - Z2) * (70 + i * 16) + i * 560, 3400) }),
        flow: true,
        jmp: 0,
      });
    // le satellite qui écoute la balise
    const SX = OX + 1500,
      SY = 170;
    group(
      {
        pivot: [SX, SY],
        flow: true,
        anim: (t) => ({ y: 10 * Math.sin(t * 1.4), r: -14 + 3 * Math.sin(t * 1.1) }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            pts: rect(SX + (d < 0 ? -190 : 50), SY - 34, 140, 68, 2, 2),
            fill: "#2f6fc4",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            extra: (w, h) =>
              [0.25, 0.5, 0.75]
                .map(
                  (u) =>
                    `<rect x="${w * u - 2}" width="4" height="${h}" fill="#bfe1ff" opacity=".7"/>`,
                )
                .join("") +
              `<rect y="${h / 2 - 2}" width="${w}" height="4" fill="#bfe1ff" opacity=".7"/>`,
          });
        P({
          pts: rect(SX - 50, SY - 50, 100, 100, 3, 3),
          fill: "#e3e8f0",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: [
            [SX - 36, SY + 50],
            [SX + 36, SY + 50],
            [SX + 60, SY + 96],
            [SX - 60, SY + 96],
          ],
          smooth: true,
          fill: "#aeb6c4",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: oval(SX + 18, SY - 14, 13, 13, 12),
          smooth: true,
          fill: "#7dff8a",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          flow: true,
          show: (t) => modulo(t - Z2 - 0.45, 1.1) < 0.4,
        });
      },
    );
    // --- la barge en vol ---
    const VX = OX + 880,
      VY = 450;
    const yeuxBas = (t) => t > tSans + 0.9 && t < tFois + 0.2;
    oiseauVol(VX, VY, {
      s: 1.9,
      dos: "#7a5c40",
      ventre: "#e0763c",
      aile: "#5f4630",
      bec: "#3a2a2a",
      becLong: 3.4,
      queue: "courte",
      bat: (t) => t * 3.6,
      anim: (t) => ({
        y: 18 * Math.sin(t * 2.2) + 26 * wob(t, tSans + 1.0, 1.4, 2.4),
        r:
          3 * Math.sin(t * 2.2 + 1) +
          9 * (E(t, tSans + 0.9, tSans + 1.3) - E(t, tFois, tFois + 0.4)),
      }),
      more: (q, b) => {
        balise(q(-16, -24)[0], q(-16, -24)[1], 1.5);
        // les ondes de la balise : bip… bip…
        for (let i = 0; i < 3; i++)
          P({
            pts: strip(
              curve(
                [-130, -110, -90, -70, -50].map((a) => [
                  q(-50, -56)[0] + (46 + i * 34) * Math.cos((a * Math.PI) / 180),
                  q(-50, -56)[1] + (46 + i * 34) * Math.sin((a * Math.PI) / 180),
                ]),
                3,
              ),
              9,
            ),
            fill: "#ffffff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            show: (t) => {
              const u = modulo(t - Z2, 1.1);
              return u > i * 0.13 && u < 0.34 + i * 0.13;
            },
          });
      },
    });
    for (let k = 0; k < 6; k++) sfx(Z2 + 0.05 + k * 1.1, "bip", 0.22);
    // --- la mer : trois rangées de vagues qui défilent ---
    const W = 2700;
    const vagues = (y, c, sp, amp, h, layer, per = 90) => {
      for (const j of [0, 1]) {
        const pts = [];
        for (let x = -45; x <= W + 45; x += 15)
          pts.push([OX - 500 + x, y - amp * Math.abs(Math.sin((x / per) * Math.PI))]);
        pts.push([OX - 500 + W + 45, y + h], [OX - 545, y + h]);
        P({
          layer,
          pts,
          fill: c,
          stock: "coton",
          lift: 3,
          rim: false,
          deckle: false,
          shade: 0,
          jmp: 0,
          res: 1,
          flow: true,
          anim: (t) => ({ x: j * W - modulo((t - Z2) * sp, W), y: 5 * Math.sin(t * 2 + y) }),
        });
      }
    };
    vagues(760, "#5fb0dc", 150, 12, 500, "world", 90);
    // l'île de repos : un palmier, un transat, un panneau. La barge ne s'arrête pas.
    {
      const IX = OX + 960,
        IY = 800,
        dx = (t) => 1250 - 560 * (t - (tSans - 0.5));
      group(
        { pivot: [IX, IY], flow: true, show: (t) => t > tSans - 0.6, anim: (t) => ({ x: dx(t) }) },
        () => {
          // le palmier
          P({
            pts: strip(
              curve(
                [
                  [IX - 150, IY + 10],
                  [IX - 170, IY - 120],
                  [IX - 140, IY - 250],
                ],
                6,
              ),
              34,
              20,
            ),
            fill: "#9a6a3a",
            stock: "kraft",
            lift: 4,
            jmp: 0,
          });
          for (let i = 0; i < 6; i++) {
            const a = -200 + i * 44;
            P({
              pts: [
                [IX - 140, IY - 250],
                [
                  IX - 140 + 90 * Math.cos((a * Math.PI) / 180),
                  IY - 250 + 90 * Math.sin((a * Math.PI) / 180) - 30,
                ],
                [
                  IX - 140 + 190 * Math.cos((a * Math.PI) / 180),
                  IY - 250 + 190 * Math.sin((a * Math.PI) / 180) + 30,
                ],
                [
                  IX - 140 + 80 * Math.cos((a * Math.PI) / 180),
                  IY - 250 + 80 * Math.sin((a * Math.PI) / 180) + 14,
                ],
              ],
              smooth: true,
              fill: i % 2 ? "#3f9a52" : "#57b368",
              stock: "sugar",
              lift: 5,
              jmp: 0,
              pivot: [IX - 140, IY - 250],
              flow: true,
              anim: (t) => ({ r: 5 * Math.sin(t * 2.6 + i) }),
            });
          }
          // le panneau
          P({
            pts: rect(IX + 196, IY - 150, 12, 170),
            fill: "#8a5f3a",
            stock: "none",
            lift: 3,
            jmp: 0,
          });
          P({
            pts: rect(IX + 90, IY - 250, 230, 110, 4, 4),
            fill: "#fff6e0",
            stock: "sugar",
            lift: 6,
            rot: -4,
            jmp: 0,
            over: (w, h) =>
              `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#d9342b">PAUSE ?</text>`,
          });
          // le transat rayé
          P({
            pts: [
              [IX - 60, IY - 96],
              [IX - 30, IY - 104],
              [IX + 70, IY - 4],
              [IX + 40, IY + 6],
            ],
            fill: "#f2b134",
            stock: "sugar",
            lift: 5,
            jmp: 0,
            extra: (w, h) =>
              [0.2, 0.5, 0.8]
                .map(
                  (u) =>
                    `<path d="M${w * u - 14} 0L${w * u + 14} 0L${w * u + 40} ${h}L${w * u + 12} ${h}Z" fill="#fff6e0" transform="skewX(38) translate(${-h * 0.5} 0)"/>`,
                )
                .join(""),
          });
          for (const [a, b] of [
            [
              [IX - 66, IY - 20],
              [IX + 76, IY - 20],
            ],
            [
              [IX - 20, IY - 60],
              [IX - 50, IY + 12],
            ],
          ])
            P({ pts: strip([a, b], 9), fill: "#8a5f3a", stock: "none", lift: 3, jmp: 0 });
          // le sable
          P({
            pts: [
              [IX - 330, IY + 40],
              [IX - 240, IY - 4],
              [IX - 60, IY - 26],
              [IX + 140, IY - 22],
              [IX + 300, IY + 4],
              [IX + 380, IY + 40],
            ],
            smooth: true,
            fill: "#f3d590",
            stock: "kraft",
            lift: 6,
            jmp: 0,
          });
        },
      );
    }
    vagues(830, "#3f93cc", 560, 16, 500, "world", 100);
    vagues(960, "#2a76b4", 760, 22, 400, "world", 135);
    // le regard vers l'île… et non merci : une goutte de sueur
    P({
      pts: gouttePts(VX + 190, VY - 130, 20),
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      lift: 2,
      jmp: 0,
      tin: tSans + 1.0,
      tout: tFois + 0.5,
      from: [0, 20, 0],
      to: [20, 80, 0],
      snd: false,
    });
    // --- le compteur des jours ---
    const cx = 96,
      cy = 60,
      jours = (t) => 1 + Math.round(10 * lin(t, tOnze - 0.35, tSans + 0.7)),
      g = { layer: "hud", jmp: 0, tin: tOnze - 0.5, from: [0, -280, -6], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 470, 250, 5, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: -2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 470, 70, 5, 3),
      fill: "#d9342b",
      stock: "sugar",
      lift: 11,
      rot: -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#fff6e0">jours sans se poser</text>`,
    });
    compteur(cx + 140, cy + 96, 2, jours, {
      layer: "hud",
      w: 86,
      h: 124,
      gap: 12,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tOnze - 0.45, from: [0, -280, -6] },
    });
    sfx(tOnze - 0.3, "compteur", 0.35);
    sfx(tSans + 0.7, "chime", 0.4);
  }
  label(110, 70, "la barge rousse", { tin: tBarge - 0.35, tout: tOnze - 0.75 });
  S.cam = camKeys([
    [t0 - 0.2, { x: BX + 60, y: 500, z: 1.2 }],
    [tPose, { x: BX + 50, y: 510, z: 1.3 }, "lin"],
    [tMinus + 0.2, { x: BX - 10, y: 500, z: 1.62 }, "io"],
    [tLegere - 0.25, { x: BX - 20, y: 500, z: 1.68 }, "lin"],
    [tLegere + 0.4, { x: 1900, y: 520, z: 1.3 }, "io"],
    [Z2 - 0.01, { x: 1930, y: 510, z: 1.4 }, "lin"],
    [Z2, { x: OX + 900, y: 540, z: 1.12 }, "hold"],
    [tOnze, { x: OX + 940, y: 540, z: 1.0 }, "out"],
    [FIN + 0.2, { x: OX + 990, y: 548, z: 1.05 }, "lin"],
  ]);
}
