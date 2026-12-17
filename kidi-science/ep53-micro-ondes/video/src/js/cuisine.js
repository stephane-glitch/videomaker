/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la cuisine. L'accroche (la pizza sort brûlante, l'assiette à peine tiède, pas de feu dans le four)
//           et la fin (« Ding ! », la part trop chaude, la dent de lait qui bouge).
const ROSE = "#d13ad6"; // la couleur des micro-ondes dans tout l'épisode
// cadre creux (bord d'une porte, d'une fenêtre) : un ruban d'épaisseur th autour du rectangle
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
{
  const S = set(
    "A",
    [
      ["board", 0.9],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const OX = 560,
    OY = 330,
    OW = 660,
    OH = 370,
    WX = 600,
    WY = 372,
    WW = 430,
    WH = 290,
    PX = 815,
    PY = 632,
    LAND = [1520, 690];
  const G0 = T("g"),
    Z0 = T("z"),
    END = SCHED.total,
    tDingZ = cue("z-1", "Ding"),
    QA = { ding: 0.95, open: 1.05, out: 1.5, land: 2.4, from: 0 },
    QZ = { ding: tDingZ, open: tDingZ + 0.13, out: tDingZ + 0.45, land: tDingZ + 1.25, from: Z0 },
    Q = (t) => (t < 60 ? QA : QZ);
  const tBrul = cue("a-1", "brûlante"),
    tMais = cue("a-1", "Mais"),
    tTiede = cue("a-1", "tiède"),
    tEt = cue("a-1", "Et"),
    tFeu = cue("a-1", "feu"),
    tMax = cue("a-1", "Max"),
    tComment = cue("a-1", "comment"),
    tMicro = cue("a-1", "micro"),
    tAie = cue("z-1", "Aïe"),
    tChaud = cue("z-1", "chaud"),
    tOh = cue("z-1", "Oh"),
    tDent = cue("z-1", "dent"),
    tBouge = cue("z-1", "bouge"),
    tDis = cue("z-1", "Dis"),
    tTombent = cue("z-1", "tombent"),
    tLait = cue("z-1", "lait"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine");
  const tClose = tMax + 0.1; // la porte se referme
  const open = (t) =>
    t < 60
      ? E(t, QA.open, QA.open + 0.4) - E(t, tClose, tClose + 0.32)
      : E(t, QZ.open, QZ.open + 0.4);
  const tourne = (t) =>
    2.6 * (Math.min(t, Q(t).ding) - Q(t).from) + 0.5 * wob(t, Q(t).ding, 1.6, 5);
  // le trajet de l'assiette : du plateau du four jusqu'au plan de travail, à droite
  const sortie = (t) => {
    const q = Q(t),
      u = EASES.io(lin(t, q.out, q.land));
    return {
      x: (LAND[0] - PX) * u,
      y:
        (LAND[1] - PY) * u - 120 * Math.sin(Math.PI * u) - 14 * E(t, q.out - 0.25, q.out) * (1 - u),
      s: lerp(0.8, 1.12, u) / 0.8,
      sy: 1 - 0.1 * wob(t, q.land, 4.5, 8),
      sx: 1 + 0.06 * wob(t, q.land, 4.5, 8),
    };
  };
  S.ones = (t) =>
    (t > Q(t).open - 0.05 && t < Q(t).land + 0.4) ||
    (t > tClose && t < tClose + 0.5) ||
    (t > tAie - 0.5 && t < tChaud + 0.6) ||
    (t > tTombent - 0.1 && t < tTombent + 0.9);
  S.jump = jumpAt([
    [QA.ding, 0.35],
    [tClose + 0.3, 0.5],
    [QZ.ding, 0.35],
  ]);
  sfx(0.05, "vibreur", 0.22);
  sfx(QA.ding - 0.05, "chime", 0.5);
  sfx(QA.open, "porte", 0.4);
  sfx(QA.out + 0.1, "whoosh", 0.3);
  sfx(QA.land, "tic", 0.5);
  sfx(tBrul - 0.1, "gresille", 0.3);
  sfx(tFeu + 0.25, "pop", 0.45);
  sfx(tClose + 0.28, "porte", 0.45);
  sfx(tMicro - 0.1, "chime", 0.3);
  sfx(Z0 + 0.1, "vibreur", 0.2);
  sfx(QZ.ding - 0.05, "chime", 0.55);
  sfx(QZ.open, "porte", 0.4);
  sfx(QZ.out + 0.1, "whoosh", 0.3);
  sfx(QZ.land, "tic", 0.5);
  sfx(tAie - 0.05, "gresille", 0.35);
  sfx(tBouge, "tic", 0.4);
  sfx(tBouge + 0.3, "tic", 0.4);
  sfx(tTombent + 0.35, "pop-gros", 0.35);
  S.cam = camKeys([
    [0, { x: 815, y: 520, z: 2.25 }],
    [QA.ding, { x: 818, y: 520, z: 2.42 }, "lin"],
    [1.55, { x: 930, y: 530, z: 1.62 }],
    [2.55, { x: 1400, y: 590, z: 1.78 }],
    [tMais - 0.1, { x: 1430, y: 580, z: 1.9 }, "lin"],
    [tMais + 0.55, { x: 1515, y: 672, z: 2.7 }],
    [tEt - 0.15, { x: 1522, y: 676, z: 2.85 }, "lin"],
    [tEt + 0.5, { x: 815, y: 520, z: 2.15 }],
    [tMax - 0.1, { x: 815, y: 524, z: 2.35 }, "lin"],
    [tMax + 0.75, { x: 930, y: 520, z: 1.14 }],
    [G0, { x: 940, y: 524, z: 1.22 }, "lin"],
    [Z0, { x: 815, y: 520, z: 2.25 }, "hold"],
    [QZ.ding, { x: 818, y: 520, z: 2.4 }, "lin"],
    [QZ.ding + 0.6, { x: 960, y: 540, z: 1.55 }],
    [QZ.land + 0.2, { x: 1420, y: 590, z: 1.8 }],
    [tAie, { x: 1480, y: 560, z: 2.0 }],
    [tOh, { x: 1500, y: 556, z: 2.06 }, "lin"],
    [tOh + 0.6, { x: 1690, y: 590, z: 2.1 }],
    [tDis, { x: 1700, y: 590, z: 2.16 }, "lin"],
    [tDis + 0.7, { x: 1770, y: 600, z: 2.75 }],
    [Z2 - 0.2, { x: 1775, y: 602, z: 2.85 }, "lin"],
    [Z2 + 0.7, { x: 1560, y: 590, z: 1.7 }],
    [END, { x: 1300, y: 560, z: 1.3 }, "lin"],
  ]);

  // --- le mur ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 1300),
    fill: "#efd6a2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 1),
  });
  lueur(560, 250, 900, 520, "#fff6cf", { layer: "board", a: 0.5 });
  // la fenêtre : ciel, nuage qui passe, plante sur le rebord
  {
    const fx = 70,
      fy = 70,
      fw = 380,
      fh = 330;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 120, fy + 110, 190, { into: box, drift: 14, wrap: 620, lift: 2 });
    cloud(fx + 420, fy + 210, 130, { into: box, drift: 9, wrap: 620, lift: 2 });
    P({ pts: cadre(fx, fy, fw, fh, 6, 26), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 7, fy, 14, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx, fy + fh * 0.48, fw, 14), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 26, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
    // petit rideau à carreaux
    P({
      pts: [
        [fx - 26, fy - 30],
        [fx + fw + 26, fy - 30],
        [fx + fw + 26, fy + 64],
        [fx + fw * 0.75, fy + 44],
        [fx + fw * 0.5, fy + 66],
        [fx + fw * 0.25, fy + 44],
        [fx - 26, fy + 64],
      ],
      fill: "#fbf3e2",
      stock: "sugar",
      lift: 10,
      extra: dots("p-ging", 1),
      pivot: [fx + fw / 2, fy - 30],
      flow: true,
      anim: (t) => ({ r: 0.5 * Math.sin(t * 1.3), sy: 1 + 0.015 * Math.sin(t * 1.7) }),
    });
    // la plante
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.42,
        bx = fx + 300,
        by = fy + fh - 34;
      P({
        pts: [
          [bx, by],
          [bx + Math.cos(a - 0.35) * 60, by + Math.sin(a - 0.35) * 60],
          [bx + Math.cos(a) * 118, by + Math.sin(a) * 118],
          [bx + Math.cos(a + 0.35) * 60, by + Math.sin(a + 0.35) * 60],
        ],
        smooth: true,
        fill: i % 2 ? "#3f9a5a" : "#2f7d4a",
        stock: "sugar",
        lift: 4,
        pivot: [bx, by],
        flow: true,
        anim: (t) => ({ r: 2.2 * Math.sin(t * 1.1 + i) }),
      });
    }
    P({
      pts: [
        [fx + 262, fy + fh - 44],
        [fx + 338, fy + fh - 44],
        [fx + 328, fy + fh + 8],
        [fx + 272, fy + fh + 8],
      ],
      fill: "#d9683c",
      stock: "sugar",
      lift: 6,
    });
  }
  // l'horloge au-dessus du four
  horloge(700, 190, 76, {});
  // l'étagère et ses bocaux
  {
    const ey = 268;
    [
      [1330, 96, 128, "#e9c46a", "#d9482f"],
      [1450, 80, 106, "#f4a261", "#2f6f8f"],
      [1552, 104, 142, "#8ecae6", "#f2b134"],
    ].forEach(([x, w, h, fill, lid], i) => {
      P({
        pts: rrect(x, ey - h, w, h, 16),
        fill,
        stock: "sugar",
        lift: 5,
        jmp: 0.5,
        over: (W, H) =>
          `<rect x="${W * 0.16}" y="${H * 0.36}" width="${W * 0.68}" height="${H * 0.34}" rx="6" fill="#fbf6ea"/><path d="M${W * 0.28} ${H * 0.5}h${W * 0.44}M${W * 0.28} ${H * 0.6}h${W * 0.3}" stroke="${INK}" stroke-width="4" opacity=".55" stroke-linecap="round"/><rect x="${W * 0.08}" y="8" width="7" height="${H - 16}" rx="3" fill="#fff" opacity=".35"/>`,
      });
      P({
        pts: rrect(x - 5, ey - h - 20, w + 10, 26, 8),
        fill: lid,
        stock: "sugar",
        lift: 6,
        jmp: 0.6,
      });
    });
    // deux livres de cuisine et un petit cactus
    P({
      pts: rect(1688, ey - 44, 150, 44, 2, 2),
      fill: "#d9486e",
      stock: "sugar",
      lift: 4,
      jmp: 0.4,
    });
    P({
      pts: rect(1700, ey - 82, 126, 38, 3, 2),
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 4,
      jmp: 0.4,
      rot: -2,
    });
    P({
      pts: blob(1762, ey - 128, 26, 44, 12, 4, 0.05),
      smooth: true,
      fill: "#4fae63",
      stock: "sugar",
      lift: 4,
      jmp: 0.5,
    });
    P({ pts: rect(1736, ey - 100, 52, 22, 5, 1), fill: "#d9683c", lift: 5, jmp: 0.5 });
    P({ pts: rect(1290, ey, 600, 24, 6, 2), fill: "#a8743f", stock: "kraft", lift: 9, jmp: 0.3 });
    for (const bx of [1330, 1840])
      P({
        pts: [
          [bx, ey + 24],
          [bx + 16, ey + 24],
          [bx + 16, ey + 40],
          [bx + 4, ey + 74],
          [bx, ey + 74],
        ],
        fill: "#7a5230",
        lift: 5,
        jmp: 0.3,
      });
  }
  // le carrelage au-dessus du plan de travail
  P({
    pts: rect(-700, 452, 3320, 250),
    fill: "#58b0a8",
    stock: "fine",
    lift: 3,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 1),
  });
  // la barre à ustensiles
  {
    const ry = 492;
    P({ pts: rrect(1300, ry, 600, 12, 6, 2), fill: "#8f989f", lift: 6, jmp: 0.3 });
    const tool = (x, i, draw) =>
      group(
        {
          pivot: [x, ry + 8],
          flow: true,
          anim: (t) => ({
            r:
              1.6 * Math.sin(t * 1.4 + i * 1.7) +
              7 * wob(t, QA.land, 2.2, 3) +
              7 * wob(t, QZ.land, 2.2, 3),
          }),
        },
        draw,
      );
    tool(1640, 0, () => {
      P({ pts: rrect(1632, ry + 4, 16, 110, 8, 2), fill: "#d9482f", lift: 5 });
      P({
        pts: rrect(1612, ry + 108, 56, 74, 12, 3),
        fill: "#3d3a36",
        stock: "sugar",
        lift: 5,
        over: (w, h) =>
          `<path d="M${w * 0.3} ${h * 0.2}v${h * 0.6}M${w * 0.5} ${h * 0.2}v${h * 0.6}M${w * 0.7} ${h * 0.2}v${h * 0.6}" stroke="#efd6a2" stroke-width="6" stroke-linecap="round"/>`,
      });
    });
    tool(1740, 1, () => {
      P({ pts: rrect(1732, ry + 4, 16, 120, 8, 2), fill: "#f2b134", lift: 5 });
      P({
        pts: oval(1740, ry + 152, 38, 34, 16),
        smooth: true,
        fill: "#b9c2c9",
        stock: "fine",
        lift: 5,
        over: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.42}" rx="${w * 0.3}" ry="${h * 0.2}" fill="#8f989f" opacity=".7"/>`,
      });
    });
    tool(1846, 2, () => {
      // le gant de cuisine
      P({
        pts: [
          [1810, ry + 30],
          [1884, ry + 30],
          [1890, ry + 120],
          [1880, ry + 176],
          [1836, ry + 186],
          [1806, ry + 150],
          [1790, ry + 150],
          [1778, ry + 118],
          [1800, ry + 96],
        ],
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 6,
        extra: dots("p-pois", 1),
      });
      P({ pts: rrect(1808, ry + 14, 80, 30, 8, 2), fill: "#fbf3e2", stock: "sugar", lift: 7 });
    });
  }
  // le plan de travail et les placards
  P({
    pts: rect(-700, 742, 3320, 760),
    fill: "#7a9a88",
    stock: "sugar",
    lift: 4,
    pad: 0,
    jmp: 0,
  });
  for (let i = -1; i < 6; i++) {
    const x = 60 + i * 420;
    P({
      pts: rrect(x, 790, 380, 420, 14),
      fill: "#8db09c",
      stock: "sugar",
      lift: 5,
      jmp: 0.1,
      over: (w, h) =>
        `<rect x="26" y="26" width="${w - 52}" height="${h - 52}" rx="8" fill="none" stroke="#5f7f6d" stroke-width="5" opacity=".55"/>`,
    });
    brass(x + 330, 836, "world", 15);
  }
  P({
    pts: rect(-700, 698, 3320, 48, 2, 2),
    fill: "#b98752",
    stock: "kraft",
    lift: 10,
    pad: 0,
    jmp: 0.1,
    extra: (w, h) => `<rect width="${w}" height="9" fill="#e7c08a" opacity=".55"/>`,
  });
  // la coupe de fruits
  {
    const bx = 300,
      by = 698;
    P({
      pts: oval(bx - 52, by - 96, 44, 42, 16),
      smooth: true,
      fill: "#f08a2e",
      stock: "sugar",
      lift: 4,
      jmp: 0.7,
      over: (w, h) =>
        `<circle cx="${w * 0.36}" cy="${h * 0.3}" r="7" fill="#ffd9a0" opacity=".8"/>`,
    });
    P({
      pts: oval(bx + 36, by - 100, 46, 44, 16),
      smooth: true,
      fill: "#d9342b",
      stock: "sugar",
      lift: 4,
      jmp: 0.8,
      over: (w, h) =>
        `<ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="9" ry="6" fill="#ffb4a8" opacity=".8"/><path d="M${w / 2} ${h * 0.12}q6 -16 18 -20" stroke="#5a3a1a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    });
    P({
      pts: oval(bx - 8, by - 124, 34, 28, 14),
      smooth: true,
      fill: "#f6d23a",
      stock: "sugar",
      lift: 4,
      jmp: 0.9,
      rot: -18,
    });
    P({
      pts: blob(bx + 96, by - 84, 30, 40, 12, 3, 0.05),
      smooth: true,
      fill: "#9bc53d",
      stock: "sugar",
      lift: 4,
      jmp: 0.7,
      rot: 14,
    });
    P({
      pts: [
        [bx - 130, by - 62],
        [bx + 130, by - 62],
        [bx + 106, by - 14],
        [bx + 60, by],
        [bx - 60, by],
        [bx - 106, by - 14],
      ],
      smooth: true,
      fill: "#3f6fb5",
      stock: "sugar",
      lift: 7,
      jmp: 0.4,
      extra: dots("p-pois", 1),
    });
  }

  // --- le four à micro-ondes ---
  for (const dx of [70, OW - 110])
    P({ pts: rrect(OX + dx, 690, 40, 14, 5, 2), fill: "#3d3a36", lift: 2, jmp: 0.3 });
  P({
    pts: rrect(OX, OY, OW, OH, 30),
    fill: "#f3e8d2",
    stock: "fine",
    lift: 12,
    jmp: 0.25,
    over: (w, h) =>
      Array.from(
        { length: 7 },
        (_, i) =>
          `<rect x="${w - 150 + i * 16}" y="14" width="8" height="12" rx="3" fill="#b9ad94"/>`,
      ).join("") +
      `<rect x="14" y="${h - 22}" width="${w - 28}" height="8" rx="4" fill="#d9cdb4"/>`,
  });
  // l'intérieur : le fond sombre, la lampe, les parois
  P({
    pts: rrect(WX, WY, WW, WH, 16),
    fill: "#4b3b30",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0.25,
    over: (w, h) =>
      `<path d="M0 0L52 40H${w - 52}L${w} 0M0 ${h}L52 ${h - 50}H${w - 52}L${w} ${h}M52 40V${h - 50}M${w - 52} 40V${h - 50}" stroke="#2c211a" stroke-width="5" fill="none" opacity=".8"/><rect x="52" y="40" width="${w - 104}" height="${h - 90}" fill="#5c4a3c" opacity=".7"/>`,
  });
  lueur(PX, 500, 260, 180, "#ffc94d", {
    a: 1,
    flow: true,
    anim: (t) => ({
      a: 0.75 + 0.25 * Math.max(0, wob(t, Q(t).ding, 3, 4)) + 0.04 * Math.sin(t * 9),
    }),
  });
  P({
    pts: oval(PX, PY + 14, 178, 22, 22),
    smooth: true,
    fill: "#bfd3da",
    alpha: 0.75,
    lift: 2,
    jmp: 0.25,
  });
  // la pizza quand elle est dans le four (derrière la porte)
  pizzaFace(PX, PY, { s: 0.8, tourne, show: (t) => t < Q(t).open + 0.2 });
  // « pas de feu là-dedans » : une flamme, vite barrée
  for (let k = 0; k < 3; k++)
    for (const [c, sc] of [
      ["#ff8a1f", 1],
      ["#ffd23f", 0.55],
    ]) {
      const ln = [-26, 20, -6][k] * sc;
      P({
        pts: [
          [PX - 78 * sc, 648],
          [PX - 92 * sc, 648 - 70 * sc],
          [PX - 44 * sc, 648 - 130 * sc],
          [PX + ln, 648 - (200 + 16 * k) * sc],
          [PX + 30 * sc, 648 - 120 * sc],
          [PX + 86 * sc, 648 - 76 * sc],
          [PX + 74 * sc, 648],
        ],
        smooth: true,
        fill: c,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        show: (t, st) => t > tFeu - 0.25 && t < tMax - 0.1 && Math.floor(st / 2) % 3 === k,
      });
    }
  interdit(PX, 530, 120, { tin: tFeu + 0.3, tout: tMax - 0.1, to: [0, -80, 20] });
  // la porte (charnières à gauche) : son cadre, sa vitre grillagée, sa poignée
  group(
    {
      pivot: [WX - 26, 517],
      flow: true,
      anim: (t) => {
        const o = open(t);
        return { sx: 1 - 0.9 * o + 0.05 * wob(t, Q(t).open + 0.4, 3, 6), lift: 16 * o };
      },
    },
    () => {
      P({
        pts: rrect(WX, WY, WW, WH, 16),
        fill: "#1c2b30",
        alpha: 0.42,
        lift: 0,
        rim: false,
        jmp: 0.25,
        extra: (w, h) =>
          `<rect width="${w}" height="${h}" fill="url(#p-mesh)" opacity=".5"/><path d="M${w * 0.1} ${h * 0.9}L${w * 0.36} ${h * 0.08}h${w * 0.09}L${w * 0.28} ${h * 0.9}Z" fill="#fff" opacity=".16"/><path d="M${w * 0.42} ${h * 0.9}L${w * 0.6} ${h * 0.08}h${w * 0.04}L${w * 0.47} ${h * 0.9}Z" fill="#fff" opacity=".12"/>`,
      });
      P({
        pts: cadre(WX - 6, WY - 6, WW + 12, WH + 12, 22, 34),
        fill: "#2e3438",
        stock: "fine",
        lift: 5,
        jmp: 0.25,
      });
      P({
        pts: rrect(WX + WW - 4, WY + 50, 18, WH - 100, 9, 3),
        fill: "#c9c2b3",
        lift: 5,
        jmp: 0.25,
      });
    },
  );
  // le tableau de bord : l'écran et son compte à rebours, la molette, les boutons
  {
    const dx = 1066,
      dy = 372;
    for (let n = 0; n <= 3; n++)
      P({
        pts: rrect(dx, dy, 126, 62, 10),
        fill: "#16241f",
        lift: 1,
        jmp: 0.25,
        flow: true,
        show: (t) => clamp(Math.ceil(Q(t).ding - t), 0, 3) === n,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${n ? "#7dffb0" : "#ffe14d"}">0:0${n}</text>`,
        anim: (t) => ({ s: n === 0 ? 1 + 0.1 * Math.max(0, wob(t, Q(t).ding, 4, 6)) : 1 }),
      });
    group(
      {
        pivot: [dx + 63, dy + 150],
        flow: true,
        anim: (t) => ({ r: -50 * lin(Q(t).ding - t, 0, 3) }),
      },
      () => {
        P({
          pts: oval(dx + 63, dy + 150, 44, 44, 22),
          smooth: true,
          fill: "#e4572e",
          stock: "sugar",
          lift: 5,
          jmp: 0.25,
          over: (w, h) =>
            `<rect x="${w / 2 - 5}" y="8" width="10" height="26" rx="5" fill="#fff6e0"/>`,
        });
      },
    );
    P({
      pts: rrect(dx + 4, dy + 222, 118, 38, 12),
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 4,
      jmp: 0.25,
    });
    for (let i = 0; i < 3; i++)
      P({
        pts: oval(dx + 22 + i * 41, dy + 290, 13, 13, 12),
        smooth: true,
        fill: ["#f2b134", "#2f6f8f", "#d9486e"][i],
        lift: 3,
        jmp: 0.25,
      });
  }

  // --- la pizza sortie du four : elle glisse jusqu'au plan de travail ---
  lueur(LAND[0], LAND[1] - 30, 300, 150, "#ff7a2a", {
    a: 0.55,
    flow: true,
    show: (t) => t > Q(t).land,
    anim: (t) => ({ a: E(t, Q(t).land, Q(t).land + 0.5) * (0.7 + 0.3 * Math.sin(t * 5)) }),
  });
  pizzaFace(PX, PY, { s: 0.8, tourne, anim: sortie, show: (t) => t >= Q(t).open + 0.2 });
  // la part qu'on soulève à la fin… trop chaude !
  {
    const [lx, ly] = LAND,
      t0 = tAie - 0.45,
      t1 = tOh - 0.35; // elle retombe
    group(
      {
        pivot: [lx, ly - 30],
        flow: true,
        show: (t) => t > t0 && t < END + 1,
        anim: (t) => {
          const up = E(t, t0, t0 + 0.3) - EASES.in(lin(t, t1, t1 + 0.22)),
            hot = t > tAie && t < t1 ? 1 : 0;
          return {
            x: 14 * up + hot * 7 * Math.sin(t * 60),
            y: -150 * up + 8 * wob(t, t1 + 0.22, 4, 8),
            r: -14 * up + hot * 5 * Math.sin(t * 47),
          };
        },
      },
      () => {
        P({
          pts: [
            [lx - 16, ly - 34],
            [lx + 112, ly - 62],
            [lx + 126, ly - 30],
            [lx + 108, ly - 2],
          ],
          smooth: false,
          fill: "#f6d466",
          stock: "sugar",
          lift: 9,
          jmp: 0,
          over: (w, h) =>
            `<ellipse cx="${w * 0.56}" cy="${h * 0.5}" rx="15" ry="8" fill="#b3301f"/><ellipse cx="${w * 0.36}" cy="${h * 0.45}" rx="8" ry="5" fill="#3f9a4a"/>`,
        });
        P({
          pts: rrect(lx + 104, ly - 68, 30, 72, 14, 3),
          fill: "#dba24a",
          stock: "sugar",
          lift: 9,
          jmp: 0,
          rot: 8,
        });
      },
    );
    // les fils de fromage
    for (const dx of [20, 60])
      P({
        pts: rrect(lx + dx, ly - 170, 7, 150, 3, 2),
        fill: "#f9e08a",
        lift: 0,
        rim: false,
        jmp: 0,
        pivot: [lx + dx, ly - 20],
        flow: true,
        show: (t) => t > t0 + 0.1 && t < t1 + 0.2,
        anim: (t) => ({
          sy: clamp(E(t, t0, t0 + 0.3) - EASES.in(lin(t, t1, t1 + 0.22)), 0.02, 1),
          sx: 1 - 0.5 * E(t, t0, t0 + 0.3),
        }),
      });
  }
  vapeur(LAND[0], LAND[1] - 60, 3, { on: (t) => t > Q(t).land + 0.1, h: 240, gap: 76 });
  // la dent de lait qui bouge (fin)
  dentLait(1790, 700, {
    s: 0.8,
    tin: tOh + 0.15,
    yeux: (t) =>
      t > tTombent + 0.4 && t < Z2 + 1.2
        ? 1
        : t > tBouge - 0.3 && t < tTombent + 0.4
          ? 2
          : Math.floor(t * 15) % 46 < 2
            ? 1
            : 0,
    anim: (t) => {
      const amp = 4 + 12 * E(t, tDent, tBouge + 0.4),
        fall = EASES.in(lin(t, tTombent, tTombent + 0.38)),
        up = EASES.back(lin(t, Z2 + 1.2, Z2 + 1.6));
      return {
        r:
          (t < tTombent ? amp * Math.sin((t - tOh) * 11) : 0) +
          88 * (fall - up) +
          9 * wob(t, tTombent + 0.38, 4, 7),
        y:
          -30 * Math.sin(Math.PI * lin(t, Z2 + 1.2, Z2 + 1.6)) -
          26 *
            Math.abs(Math.sin((t - Z2 - 1.7) * 6)) *
            E(t, Z2 + 1.7, Z2 + 1.9) *
            (1 - E(t, END - 1.2, END - 0.6)),
        x: 30 * (fall - up),
      };
    },
  });
  letters("?", 1846, 420, {
    size: 120,
    tin: tDis + 0.5,
    tout: Z2 + 0.3,
    to: [0, -70, 20],
    jmp: 0,
    shift: 2,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  });
  // le grand point d'interrogation de l'accroche
  letters("?", 1010, 80, {
    size: 170,
    tin: tMicro - 0.15,
    jmp: 0,
    shift: 0,
    anim: (t) => ({ r: 5 * Math.sin(t * 4.5), y: -12 * Math.abs(Math.sin(t * 4.5)) }),
  });

  // --- premier plan flou : la suspension et un bouquet ---
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.3,
      bx = -30,
      by = 1150,
      L = 420 + 80 * rnd(i);
    P({
      layer: "front",
      pts: [
        [bx, by],
        [bx + Math.cos(a - 0.2) * L * 0.5, by + Math.sin(a - 0.2) * L * 0.5],
        [bx + Math.cos(a) * L, by + Math.sin(a) * L],
        [bx + Math.cos(a + 0.2) * L * 0.5, by + Math.sin(a + 0.2) * L * 0.5],
      ],
      smooth: true,
      fill: i % 2 ? "#2f7d4a" : "#256b3e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      pivot: [bx, by],
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 0.9 + i) }),
    });
  }

  // --- les étiquettes (une seule à la fois) ---
  label(250, 880, "la pizza : brûlante !", { tin: tBrul - 0.15, tout: tMais - 0.05 });
  label(250, 880, "l'assiette : à peine tiède", { tin: tMais + 0.5, tout: tEt - 0.1 });
  label(250, 880, "pas de feu là-dedans", { tin: tFeu + 0.2, tout: tMax - 0.15 });
  label(250, 880, "comment il chauffe ?", { tin: tComment + 0.3, tout: G0 - 0.25 });
  label(250, 880, "la prochaine fois : les dents de lait", { tin: tProch - 0.3, fs: 50 });
}
