/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la salle de bain. Dans le miroir, une dent bouge… et tombe dans le lavabo.
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
// le mur carrelé de la salle de bain (commun aux décors A et K)
function murBain() {
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#9fd0dc",
    stock: "fine",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 1),
  });
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 560),
    fill: "#f6e6c4",
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 0.8),
  });
  P({
    layer: "board",
    pts: rect(-700, 46, 3320, 26),
    fill: "#3f8fa6",
    stock: "sugar",
    lift: 4,
    pad: 0,
    jmp: 0,
  });
  lueur(960, 360, 1100, 640, "#fffbe6", { layer: "board", a: 0.55 });
}
{
  const S = set(
    "A",
    [
      ["board", 0.92],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const tB1 = cue("a-1", "bouge", 0),
    tB2 = cue("a-1", "bouge", 1),
    tOh = cue("a-1", "Oh"),
    tTombee = cue("a-1", "tombée"),
    tMax = cue("a-1", "Max"),
    tPourquoi = cue("a-1", "pourquoi"),
    tLait = cue("a-1", "lait"),
    G0 = T("g");
  const MX = 960,
    MY = 430,
    MR = 340, // le miroir
    DX = 1004, // la dent qui bouge
    DY = 356,
    tChute = tOh - 0.08,
    RIM = 930; // le bord du lavabo
  // la chute : la dent sort de la bouche, tombe sur le bord du lavabo, rebondit deux fois
  const chute = (t) => {
    const u = t - tChute;
    if (u < 0) return { x: DX, y: DY + 46, r: 0 };
    const t1 = 0.52,
      t2 = t1 + 0.36,
      t3 = t2 + 0.22;
    if (u < t1)
      return { x: DX + 40 * u, y: DY + 46 + (RIM - 46 - DY - 46) * (u / t1) ** 2, r: 260 * u };
    if (u < t2) {
      const k = (u - t1) / (t2 - t1);
      return { x: DX + 21 + 90 * k, y: RIM - 46 - 130 * Math.sin(Math.PI * k), r: 135 + 200 * k };
    }
    if (u < t3) {
      const k = (u - t2) / (t3 - t2);
      return { x: DX + 111 + 50 * k, y: RIM - 46 - 44 * Math.sin(Math.PI * k), r: 335 + 25 * k };
    }
    return { x: DX + 161, y: RIM - 46, r: 360 + 8 * wob(u, t3, 4, 7) };
  };
  S.ones = (t) => t > tChute - 0.3 && t < tChute + 1.4;
  S.jump = jumpAt([[tChute + 0.52, 0.3]]);
  sfx(tB1, "tic", 0.35);
  sfx(tB2, "tic", 0.45);
  sfx(tChute, "pop", 0.5);
  sfx(tChute + 0.52, "tic", 0.7);
  sfx(tChute + 0.88, "tic", 0.5);
  sfx(tChute + 1.1, "tic", 0.35);
  sfx(tLait, "chime", 0.3);
  S.cam = camKeys([
    [0, { x: MX, y: 450, z: 1.7 }],
    [tChute - 0.1, { x: 985, y: 440, z: 2.15 }, "lin"],
    [tChute + 0.6, { x: 1050, y: 780, z: 1.55 }, "in"],
    [tMax, { x: 1120, y: 820, z: 1.9 }],
    [tPourquoi - 0.2, { x: 1126, y: 824, z: 2.0 }, "lin"],
    [tPourquoi + 0.5, { x: 960, y: 570, z: 1.05 }],
    [G0, { x: 960, y: 556, z: 1.12 }, "lin"],
  ]);
  murBain();
  // l'applique au-dessus du miroir
  P({ pts: rrect(MX - 150, 14, 300, 50, 24), fill: "#fff6d8", stock: "fine", lift: 6, jmp: 0.3 });
  lueur(MX, 60, 520, 260, "#fff2b0", { a: 0.8 });
  // le porte-serviette
  P({ pts: anneau(190, 330, 62, 12), fill: "#b9c2c9", lift: 5, jmp: 0.3 });
  P({
    pts: [
      [110, 350],
      [270, 350],
      [276, 700],
      [104, 700],
    ],
    fill: "#f08a5d",
    stock: "sugar",
    lift: 8,
    jmp: 0.5,
    pivot: [190, 350],
    flow: true,
    extra: (w, h) =>
      `<rect y="${h - 70}" width="${w}" height="16" fill="#fbf3e2" opacity=".9"/><rect y="${h - 40}" width="${w}" height="10" fill="#fbf3e2" opacity=".9"/>`,
    anim: (t) => ({ r: 1.2 * Math.sin(t * 1.2) }),
  });
  // le miroir : dedans, la bouche de Zoé en très gros plan
  P({
    pts: oval(MX, MY, MR + 34, MR + 34, 40),
    smooth: true,
    fill: "#e9b44c",
    stock: "sugar",
    lift: 10,
    jmp: 0.2,
  });
  P({
    pts: oval(MX, MY, MR, MR, 40),
    smooth: true,
    fill: "#f6cda8",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0.2,
    over: (w, h) =>
      `<ellipse cx="${w * 0.16}" cy="${h * 0.44}" rx="70" ry="46" fill="#f29a8a" opacity=".45"/><ellipse cx="${w * 0.84}" cy="${h * 0.44}" rx="70" ry="46" fill="#f29a8a" opacity=".45"/>`,
  });
  const box = clipbox(MX - MR, MY - MR, 2 * MR, 2 * MR, "world", true);
  const bouche = [
    [640, 372],
    [800, 346],
    [960, 340],
    [1120, 346],
    [1280, 372],
    [1236, 520],
    [1100, 612],
    [960, 640],
    [820, 612],
    [684, 520],
  ];
  P({
    into: box,
    pts: bouche,
    smooth: true,
    fill: "#7a1f2a",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  // la langue (après la chute, elle vient tâter le trou)
  P({
    into: box,
    pts: oval(960, 596, 150, 62, 18),
    smooth: true,
    fill: "#e8707e",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const k = E(t, tTombee + 0.5, tTombee + 0.9) - E(t, tPourquoi - 0.3, tPourquoi);
      return {
        x: 40 * k + 10 * k * Math.sin(t * 9),
        y: -150 * k,
        sx: 1 - 0.45 * k,
        sy: 1 + 0.5 * k,
      };
    },
  });
  // les dents du bas, puis celles du haut
  for (let i = 0; i < 6; i++)
    P({
      into: box,
      pts: rrect(762 + i * 67, 548 - Math.abs(i - 2.5) * 16, 60, 70, 18),
      fill: "#fdfbf3",
      stock: "fine",
      lift: 3,
      jmp: 0,
    });
  for (let i = 0; i < 6; i++) {
    if (i === 3) continue;
    P({
      into: box,
      pts: rrect(706 + i * 86, DY - 4 - Math.abs(i - 2.5) * 3, 80, i === 2 ? 104 : 92, 22),
      fill: "#fdfbf3",
      stock: "fine",
      lift: 4,
      jmp: 0,
    });
  }
  // la dent qui bouge
  P({
    into: box,
    pts: rrect(DX - 40, DY, 80, 92, 22),
    fill: "#fdfbf3",
    stock: "fine",
    lift: 5,
    jmp: 0,
    pivot: [DX, DY + 4],
    flow: true,
    show: (t) => t < tChute,
    anim: (t) => {
      const a =
        5 +
        9 * E(t, tB1 - 0.1, tB1 + 0.2) +
        12 * E(t, tB2 - 0.1, tB2 + 0.2) +
        10 * E(t, tChute - 0.6, tChute);
      return { r: a * Math.sin(t * 12), y: 12 * E(t, tB2, tChute) };
    },
  });
  // les lèvres
  P({
    into: box,
    pts: strip(bouche.concat([bouche[0], bouche[1]]), 34),
    smooth: true,
    fill: "#d9566a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // un reflet sur la glace
  P({
    pts: [
      [MX - 250, MY + 150],
      [MX - 130, MY - 260],
      [MX - 80, MY - 270],
      [MX - 190, MY + 190],
    ],
    fill: "#ffffff",
    alpha: 0.22,
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0.2,
  });
  // l'étagère : le verre et les brosses à dents, le savon
  P({ pts: rect(1380, 760, 420, 22, 4, 2), fill: "#fbf6ea", stock: "fine", lift: 9, jmp: 0.3 });
  for (const [dx, c, r] of [
    [-22, "#3f8fd6", -9],
    [20, "#e4572e", 8],
  ]) {
    P({
      pts: rrect(1530 + dx, 520, 16, 230, 8, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0.5,
      rot: r,
    });
    P({
      pts: rrect(1522 + dx + r * 4, 500, 34, 60, 8, 2),
      fill: "#fbf8f0",
      lift: 5,
      jmp: 0.5,
      rot: r,
      extra: dots("p-raies", 0.9),
    });
  }
  P({
    pts: [
      [1470, 620],
      [1600, 620],
      [1586, 760],
      [1484, 760],
    ],
    fill: "#bfe3ee",
    alpha: 0.75,
    lift: 6,
    jmp: 0.4,
    over: (w, h) =>
      `<rect x="10" y="8" width="8" height="${h - 20}" rx="4" fill="#fff" opacity=".6"/>`,
  });
  P({ pts: rrect(1660, 716, 110, 46, 20), fill: "#f6a5c0", stock: "sugar", lift: 5, jmp: 0.5 });
  // le lavabo et son robinet
  P({ pts: rrect(880, 822, 160, 40, 16), fill: "#b9c2c9", stock: "fine", lift: 6, jmp: 0.2 });
  P({
    pts: strip(
      curve(
        [
          [960, 832],
          [960, 752],
          [900, 732],
          [880, 792],
        ],
        6,
      ),
      34,
    ),
    smooth: true,
    fill: "#c9d2d8",
    stock: "fine",
    lift: 8,
    jmp: 0.2,
  });
  for (const d of [-1, 1])
    P({
      pts: oval(960 + d * 120, 834, 30, 26, 14),
      smooth: true,
      fill: d < 0 ? "#3f8fd6" : "#e4572e",
      stock: "sugar",
      lift: 7,
      jmp: 0.3,
    });
  P({
    pts: rrect(480, RIM, 960, 420, 70),
    fill: "#fdfbf5",
    stock: "fine",
    lift: 12,
    jmp: 0.1,
    over: (w, h) =>
      `<rect x="40" y="26" width="${w - 80}" height="${h}" rx="60" fill="#e3ebee"/><ellipse cx="${w / 2}" cy="150" rx="40" ry="14" fill="#8f989f"/>`,
  });
  // la dent tombée (sans racine)
  dentLait(0, 46, {
    s: 0.52,
    racine: false,
    snd: false,
    show: (t) => t >= tChute,
    yeux: (t) => (t < tChute + 1.1 ? 2 : Math.floor(t * 15) % 40 < 2 ? 1 : 0),
    anim: (t) => {
      const c = chute(t);
      return { x: c.x, y: c.y, r: c.r, s: 1 + 0.3 * E(t, tMax - 0.2, tMax + 0.4) };
    },
  });
  letters("?", 1400, 200, {
    size: 190,
    tin: tLait - 0.5,
    tout: G0 + 0.5,
    jmp: 0,
    shift: 5,
    anim: (t) => ({ r: 5 * Math.sin(t * 4.5), y: -12 * Math.abs(Math.sin(t * 4.5)) }),
  });
  // premier plan flou
  P({
    layer: "front",
    pts: rrect(1720, 760, 150, 420, 50),
    fill: "#6fc3a8",
    alpha: 0.9,
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: rrect(1756, 690, 78, 90, 16),
    fill: "#fbf6ea",
    alpha: 0.9,
    lift: 4,
    jmp: 0,
  });
  label(110, 70, "elle bouge…", { tin: tB1 - 0.05, tout: tOh - 0.3 });
  label(110, 70, "pourquoi elles tombent ?", { tin: tPourquoi, tout: G0 - 0.25 });
}

// Décor K : le brossage. Une grande dent bien brossée, son émail très dur… et les microbes amateurs de sucre.
{
  const S = set(
    "K",
    [
      ["board", 0.92],
      ["world", 1],
    ],
    { res: 1.6 },
  );
  const K0 = cue("e-3") - 0.25,
    tBrosse = cue("e-3", "brosse"),
    tDeux = cue("e-3", "Deux"),
    tJour = cue("e-3", "jour"),
    E4 = cue("e-4"),
    tEmail = cue("e-4", "émail"),
    tDure = cue("e-4", "dure"),
    tMais = cue("e-4", "Mais"),
    tMicrobes = cue("e-4", "microbes"),
    tSucre = cue("e-4", "sucre"),
    tPercer = cue("e-4", "percer"),
    Z0 = T("z");
  const TX = 960,
    TY = 850,
    brosse = (t) => t > K0 + 0.2 && t < E4 + 0.5;
  S.ones = (t) => t > K0 && t < tDeux;
  sfx(K0 + 0.3, "bulles", 0.35);
  sfx(tDeux, "pop", 0.4);
  sfx(tJour - 0.2, "pop", 0.4);
  sfx(tEmail, "chime", 0.35);
  sfx(tMicrobes - 0.2, "tic", 0.4);
  sfx(tPercer - 0.3, "craque", 0.35);
  S.cam = camKeys([
    [K0, { x: TX, y: 560, z: 1.25 }],
    [tDeux, { x: TX, y: 520, z: 1.04 }],
    [E4, { x: TX, y: 516, z: 1.1 }, "lin"],
    [tEmail, { x: TX, y: 560, z: 1.45 }],
    [tMais - 0.1, { x: TX, y: 556, z: 1.52 }, "lin"],
    [tMicrobes, { x: 1100, y: 560, z: 1.3 }],
    [tPercer - 0.3, { x: 1080, y: 520, z: 1.5 }, "lin"],
    [tPercer + 0.3, { x: 1050, y: 500, z: 2.2 }],
    [Z0, { x: 1054, y: 498, z: 2.32 }, "lin"],
  ]);
  murBain();
  P({
    pts: rect(-700, TY - 6, 3320, 700),
    fill: "#fdfbf5",
    stock: "fine",
    lift: 10,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-700, TY + 60, 3320, 700),
    fill: "#e3ebee",
    stock: "fine",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
  });
  // matin et soir
  group({ pivot: [260, 400], flow: true, anim: (t) => ({ r: 4 * Math.sin(t * 2) }) }, () => {
    const g = { tin: tDeux, from: [0, -90, -20], jmp: 0, snd: false };
    P({
      ...g,
      pts: starPts(260, 400, 150, 104, 12, 0.1),
      fill: "#f6b21a",
      stock: "sugar",
      lift: 6,
    });
    P({
      ...g,
      pts: oval(260, 400, 92, 92, 24),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      over: (w, h) => frimousse(w, h, 2.6),
    });
  });
  group({ pivot: [1660, 400], flow: true, anim: (t) => ({ r: -4 * Math.sin(t * 2 + 1) }) }, () => {
    const g = { tin: tJour - 0.2, from: [0, -90, 20], jmp: 0, snd: false };
    P({
      ...g,
      pts: oval(1660, 400, 130, 130, 26),
      smooth: true,
      fill: "#2b3a78",
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        [
          [0.2, 0.26],
          [0.78, 0.2],
          [0.7, 0.8],
          [0.24, 0.74],
        ]
          .map(([a, b]) => `<circle cx="${w * a}" cy="${h * b}" r="5" fill="#fff6b0"/>`)
          .join(""),
    });
    P({
      ...g,
      pts: croissantPts(1660, 400, 78),
      smooth: true,
      fill: "#fff2a8",
      stock: "sugar",
      lift: 8,
      rot: -110,
    });
  });
  // la grande dent
  dentLait(TX, TY, {
    s: 2.5,
    snd: false,
    yeux: (t) => (t > tPercer - 0.5 ? 2 : brosse(t) ? 1 : Math.floor(t * 15) % 44 < 2 ? 1 : 0),
    anim: (t) => ({
      r: brosse(t) ? 2.5 * Math.sin(t * 22) : 3 * wob(t, tEmail, 2.5, 4),
      sy: 1 + 0.04 * wob(t, tEmail, 3, 5) + (t > tPercer - 0.4 ? 0.012 * Math.sin(t * 40) : 0),
    }),
  });
  // l'émail qui brille : un reflet qui passe
  {
    const box = clipbox(TX - 150, TY - 450, 300, 330);
    P({
      into: box,
      pts: [
        [TX - 260, TY - 100],
        [TX - 190, TY - 480],
        [TX - 120, TY - 480],
        [TX - 190, TY - 100],
      ],
      fill: "#ffffff",
      alpha: 0.6,
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tEmail - 0.1 && t < tMais + 0.4,
      anim: (t) => ({ x: 560 * ((((t - tEmail) * 0.9) % 1) + 0) }),
    });
  }
  [
    [-190, -430, tEmail + 0.1],
    [200, -380, tDure - 0.2],
    [-230, -220, tDure + 0.1],
  ].forEach(([dx, dy, t0]) =>
    P({
      pts: starPts(TX + dx, TY + dy, 44, 12, 4, 0),
      fill: "#fff6b0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      tin: t0,
      tout: tMais + 0.3,
      snd: false,
      flow: true,
      pivot: [TX + dx, TY + dy],
      anim: (t) => ({ s: 0.7 + 0.4 * Math.abs(Math.sin(t * 5 + dx)), r: t * 50 }),
    }),
  );
  // la carie qui commence
  P({
    pts: blob(TX + 96, TY - 350, 34, 30, 10, 3, 0.2),
    smooth: true,
    fill: "#4a3324",
    lift: 0,
    rim: false,
    jmp: 0,
    pivot: [TX + 96, TY - 350],
    flow: true,
    show: (t) => t > tPercer - 0.3,
    anim: (t) => ({ s: 0.15 + 0.85 * E(t, tPercer - 0.3, tPercer + 0.9) }),
  });
  // les microbes et leur sucre
  for (let i = 0; i < 4; i++) {
    const t0 = tMicrobes - 0.3 + i * 0.16,
      x1 = TX + 150 + i * 96,
      y1 = [TY - 300, TY - 140, TY - 40, TY - 46][i];
    group(
      {
        pivot: [x1, y1],
        flow: true,
        show: (t) => t > t0,
        anim: (t) => {
          const u = EASES.out(lin(t, t0, t0 + 0.8));
          return {
            x: 900 * (1 - u),
            y: -30 * Math.abs(Math.sin((t - t0) * 9)) * (1 - 0.6 * u),
            r: 8 * Math.sin(t * 8 + i),
          };
        },
      },
      () => {
        P({
          pts: blob(x1, y1, 48, 44, 14, i * 5 + 2, 0.22),
          smooth: true,
          fill: ["#7cc04a", "#5aa83c", "#9acb3c", "#6bb06a"][i],
          stock: "sugar",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="9" fill="#fff"/><circle cx="${w * 0.62}" cy="${h * 0.42}" r="9" fill="#fff"/><circle cx="${w * 0.34}" cy="${h * 0.44}" r="4" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.44}" r="4" fill="${INK}"/><path d="M${w * 0.32} ${h * 0.66}l8 8l8 -8l8 8l8 -8l8 8" stroke="${INK}" stroke-width="4" fill="none"/>`,
        });
        if (i > 1)
          P({
            pts: rrect(x1 - 22, y1 - 84, 44, 44, 6, 2),
            fill: "#fbfbf6",
            stock: "sugar",
            lift: 7,
            jmp: 0,
            rot: 12,
          });
      },
    );
  }
  // la brosse à dents et sa mousse
  group(
    {
      pivot: [TX, TY - 330],
      flow: true,
      show: (t) => t < E4 + 1.2,
      anim: (t) => {
        const on = E(t, K0 + 0.1, K0 + 0.4) - EASES.in(lin(t, E4 + 0.4, E4 + 1.0));
        return {
          x: 130 * Math.sin(t * 13) * (brosse(t) ? 1 : 0) + 1300 * (1 - on),
          y: 40 * Math.sin(t * 2.1) * (brosse(t) ? 1 : 0),
          r: -8 + 3 * Math.sin(t * 13),
        };
      },
    },
    () => {
      P({
        pts: rrect(TX - 60, TY - 392, 760, 44, 22),
        fill: "#3f8fd6",
        stock: "sugar",
        lift: 16,
        jmp: 0,
      });
      P({
        pts: rrect(TX - 130, TY - 400, 230, 60, 20),
        fill: "#2f6fb0",
        stock: "sugar",
        lift: 16,
        jmp: 0,
      });
      P({
        pts: rrect(TX - 118, TY - 350, 206, 64, 10),
        fill: "#fbf8f0",
        stock: "fine",
        lift: 14,
        jmp: 0,
        extra: dots("p-raies", 1),
      });
    },
  );
  bubbles(TX - 260, TY - 520, 520, 420, 14, { show: brosse, fill: "#ffffff" });
  label(110, 70, "deux fois par jour !", { tin: tDeux - 0.1, tout: E4 - 0.1 });
  label(110, 70, "l'émail : très, très dur", { tin: tEmail - 0.1, tout: tMais - 0.1 });
  label(110, 70, "le sucre nourrit les microbes", { tin: tMicrobes, tout: Z0 - 0.2 });
}
