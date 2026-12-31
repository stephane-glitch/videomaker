/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor A : la chambre, la nuit, vue de côté. L'accroche (le nounours marche sur une brique), le ralenti
//       (« j'ai eu le temps de me dire… »), le pied levé et le panneau « raccourci », la fin (les chaussons, l'étoile filante) =====
{
  const S = set(
    "A",
    [
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const SOL = 880,
    XB = 1040, // la brique traîtresse
    BH = 40, // sa hauteur (plots compris)
    NS = 1.7, // l'échelle du nounours
    NX = XB - 46 * NS, // le nounours, quand son pied droit est sur la brique
    tAie = cue("a-1", "Aïe"),
    tPose = tAie - 0.1,
    tBrique = COUPE.BRIQUE,
    tQuestion = COUPE.QUESTION,
    tPied = cue("a-1", "pied"),
    tTete = cue("a-1", "tête"),
    tVite = cue("a-1", "vite"),
    FIN1 = T("g"),
    // le ralenti
    R0 = COUPE.RALENTI,
    R1 = COUPE.BOUT,
    tTemps = cue("c-7", "temps"),
    tDire = cue("c-7", "dire"),
    tChocR = tTemps - 0.15, // le pied touche la brique
    tAieR = lineEnd("c-7") + 0.05,
    // le raccourci
    E0 = COUPE.RACCOURCI,
    E1 = COUPE.MOELLE,
    tLever = cue("e-1", "lever"),
    tRacc = cue("e-1", "raccourci"),
    tRacc2 = lineStart("e-2"),
    // la fin
    Z0 = COUPE.FIN,
    tAppris = cue("z-1", "appris"),
    tChaussons = lineStart("z-2"),
    tEsperais = lineStart("z-3"),
    tRanger = cue("z-3", "ranger"),
    tChemin = lineStart("z-4"),
    tHerbe = cue("z-4", "herbe"),
    tOh = cue("z-4", "Oh"),
    tFilante = cue("z-4", "filante"),
    TOT = SCHED.total;
  // ---------- la chambre : le mur, la plinthe, le plancher ----------
  P({
    pts: rect(-900, -700, 4400, 1600),
    fill: "#2b3259",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    // un papier peint à petites étoiles
    extra: (w, h) =>
      Array.from({ length: 150 }, (_, k) => {
        const x = rnd(k * 3 + 1) * w,
          y = rnd(k * 7 + 2) * h * 0.98,
          r = 7 + 6 * rnd(k);
        return `<path d="M${f1(x)} ${f1(y - r)}L${f1(x + r * 0.3)} ${f1(y - r * 0.3)}L${f1(x + r)} ${f1(y)}L${f1(x + r * 0.3)} ${f1(y + r * 0.3)}L${f1(x)} ${f1(y + r)}L${f1(x - r * 0.3)} ${f1(y + r * 0.3)}L${f1(x - r)} ${f1(y)}L${f1(x - r * 0.3)} ${f1(y - r * 0.3)}Z" fill="#8a93c8" opacity="${f1(0.18 + 0.2 * rnd(k * 5))}"/>`;
      }).join(""),
  });
  P({
    pts: rect(-900, SOL - 58, 4400, 64, 2, 2),
    fill: "#4a5285",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-900, SOL, 4400, 900),
    fill: "#4b3a4a",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".45"/>`,
  });
  // ---------- la fenêtre : la nuit, la lune, les étoiles… et l'étoile filante de la fin ----------
  const WX = 1180,
    WY = 90,
    WW = 500,
    WH = 440;
  const fb = fenetre(WX, WY, WW, WH, { sky: "#141b3d" });
  for (let k = 0; k < 16; k++) {
    const sx = WX + 40 + rnd(k * 3) * (WW - 80),
      sy = WY + 40 + rnd(k * 5 + 1) * (WH - 120);
    P({
      into: fb,
      pts: starPts(sx, sy, 7 + 5 * rnd(k), 3, 4, 0.4),
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.8 + 0.3 * Math.sin(t * (1.5 + rnd(k)) + k) }),
    });
  }
  // la lune (un croissant : un disque clair, un disque de nuit décalé)
  P({
    into: fb,
    pts: oval(WX + 370, WY + 130, 56, 56, 22),
    smooth: true,
    fill: "#fbf3cf",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({
    into: fb,
    pts: oval(WX + 394, WY + 116, 50, 50, 22),
    smooth: true,
    fill: "#141b3d",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  // des toits, au loin
  P({
    into: fb,
    pts: [
      [WX, WY + WH],
      [WX, WY + 350],
      [WX + 70, WY + 300],
      [WX + 140, WY + 350],
      [WX + 140, WY + 380],
      [WX + 260, WY + 380],
      [WX + 300, WY + 330],
      [WX + 340, WY + 380],
      [WX + WW, WY + 370],
      [WX + WW, WY + WH],
    ],
    fill: "#0c1128",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  // l'étoile filante : une tête claire et sa traînée, qui traversent la fenêtre
  const filante = (t0, y0, dur, k) => {
    const u = (t) => lin(t, t0, t0 + dur);
    group(
      {
        pivot: [WX, WY + y0],
        flow: true,
        show: (t) => t > t0 && t < t0 + dur,
        anim: (t) => ({ x: -80 + (WW + 240) * u(t), y: 150 * u(t) * k }),
      },
      () => {
        P({
          into: fb,
          pts: [
            [WX - 190, WY + y0 - 52 * k],
            [WX, WY + y0 - 7],
            [WX, WY + y0 + 7],
          ],
          fill: "#fff6c8",
          stock: "none",
          lift: 0,
          jmp: 0,
          alpha: 0.7,
        });
        P({
          into: fb,
          pts: starPts(WX, WY + y0, 20, 8, 4, 0.3),
          fill: "#fffdf0",
          stock: "none",
          lift: 0,
          jmp: 0,
        });
      },
    );
  };
  filante(tOh - 0.2, 60, 1.1, 1);
  filante(tFilante + 1.5, 150, 0.9, 0.6);
  sfx(tOh - 0.15, "chime", 0.3);
  // la clarté de la lune sur le mur et sur le plancher
  lueur(WX + WW / 2, WY + WH / 2, 560, 480, "#8fa4e8", { a: 0.32 });
  P({
    pts: [
      [WX + 60, SOL + 6],
      [WX + WW - 40, SOL + 6],
      [WX + WW + 260, SOL + 220],
      [WX + 260, SOL + 220],
    ],
    fill: "#9fb0ee",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.16,
    rim: false,
  });
  // les rideaux et leur tringle
  for (const d of [0, 1])
    P({
      pts: [
        [WX - 70 + d * (WW + 60), WY - 50],
        [WX + 10 + d * (WW + 60), WY - 50],
        [WX + 26 + d * (WW + 20), WY + WH + 60],
        [WX - 96 + d * (WW + 100), WY + WH + 60],
      ],
      fill: "#5a4b8c",
      stock: "coton",
      lift: 7,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".25"/>`,
    });
  P({
    pts: rrect(WX - 110, WY - 76, WW + 220, 30, 12, 3),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  // ---------- le lit, à gauche ----------
  P({
    pts: rrect(-330, SOL - 520, 90, 530, 24, 3),
    fill: "#6e4a34",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(-270, SOL - 260, 760, 200, 20, 3),
    fill: "#d9d6e6",
    stock: "coton",
    lift: 4,
    jmp: 0,
  });
  // la couverture, rejetée
  P({
    pts: [
      [-100, SOL - 310],
      [330, SOL - 330],
      [470, SOL - 250],
      [500, SOL - 40],
      [-60, SOL - 60],
    ],
    smooth: true,
    fill: "#3f6fae",
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".3"/>`,
  });
  P({
    pts: rrect(-250, SOL - 370, 230, 110, 46, 4),
    fill: "#f4f1fa",
    stock: "coton",
    lift: 6,
    jmp: 0,
    rot: -4,
  });
  P({
    pts: rrect(470, SOL - 340, 64, 350, 16, 3),
    fill: "#6e4a34",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  for (const x of [-320, 476])
    P({ pts: rect(x, SOL - 66, 52, 70, 2, 2), fill: "#553622", stock: "kraft", lift: 3, jmp: 0 });
  // ---------- la table de nuit et la veilleuse (un champignon lumineux) ----------
  const VX = 650,
    VY = SOL - 250;
  P({
    pts: rrect(VX - 90, SOL - 240, 180, 246, 12, 3),
    fill: "#7a5a44",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.12}" y="${h * 0.14}" width="${w * 0.76}" height="${h * 0.3}" rx="8" fill="none" stroke="#553622" stroke-width="6" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.29}" r="9" fill="#e6c36a"/><rect x="${w * 0.12}" y="${h * 0.54}" width="${w * 0.76}" height="${h * 0.3}" rx="8" fill="none" stroke="#553622" stroke-width="6" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.69}" r="9" fill="#e6c36a"/>`,
  });
  P({
    pts: rrect(VX - 22, VY - 60, 44, 66, 14, 3),
    fill: "#fff3d0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [VX - 78, VY - 50],
      [VX - 60, VY - 104],
      [VX, VY - 130],
      [VX + 60, VY - 104],
      [VX + 78, VY - 50],
    ],
    smooth: true,
    fill: "#ff9a5a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.3}" cy="${h * 0.45}" r="11" fill="#fff6dc"/><circle cx="${w * 0.6}" cy="${h * 0.3}" r="14" fill="#fff6dc"/><circle cx="${w * 0.76}" cy="${h * 0.62}" r="8" fill="#fff6dc"/>`,
  });
  lueur(VX, VY - 80, 620, 520, "#ffcf8a", {
    a: 0.5,
    flow: true,
    anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 1.7) }),
  });
  lueur(VX, VY - 80, 170, 150, "#fff3c8", { a: 0.75 });
  // un réveil sur la table de nuit
  P({
    pts: oval(VX + 52, VY - 34, 30, 30, 16),
    smooth: true,
    fill: "#d9503f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="#fff6e6"/><path d="M${w / 2} ${h / 2}v${-h * 0.24}M${w / 2} ${h / 2}h${w * 0.16}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  });
  // ---------- l'étagère, ses livres, la fusée ----------
  P({ pts: rect(1790, 320, 470, 26, 3, 2), fill: "#7a5a44", stock: "kraft", lift: 8, jmp: 0 });
  [
    ["#a8483f", 44, 170],
    ["#c79a3a", 36, 150],
    ["#3d6fa8", 50, 196],
    ["#4f8a4c", 40, 160],
    ["#7a5aa0", 46, 182],
  ].reduce((x, [c, w, h], i) => {
    P({
      pts: rect(x, 320 - h, w, h, i, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: i === 4 ? 9 : 0,
      pivot: [x, 320],
      extra: (W, H) =>
        `<rect y="${H * 0.16}" width="${W}" height="${H * 0.08}" fill="#fff" opacity=".5"/>`,
    });
    return x + w + 6;
  }, 1810);
  // la fusée
  P({
    pts: [
      [2150, 320],
      [2150, 220],
      [2180, 160],
      [2210, 220],
      [2210, 320],
    ],
    fill: "#e8e4f2",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.5}" r="13" fill="#5aa3d0"/><path d="M0 ${h}l${w * 0.5} ${-h * 0.12}l${w * 0.5} ${h * 0.12}Z" fill="#d9503f"/><path d="M${w * 0.12} ${h * 0.34}L${w / 2} 0L${w * 0.88} ${h * 0.34}Z" fill="#d9503f"/>`,
  });
  // un dessin punaisé : un cerveau au feutre
  P({
    pts: rect(750, 240, 230, 190, 3, 3),
    fill: "#f4eedc",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -4,
    over: (w, h) =>
      `<path d="M${w * 0.28} ${h * 0.6}q${-w * 0.14} ${-h * 0.1} ${-w * 0.04} ${-h * 0.26}q${-w * 0.02} ${-h * 0.2} ${w * 0.2} ${-h * 0.16}q${w * 0.12} ${-h * 0.14} ${w * 0.28} ${-h * 0.02}q${w * 0.18} ${-h * 0.02} ${w * 0.16} ${h * 0.2}q${w * 0.1} ${h * 0.16} ${-w * 0.1} ${h * 0.26}q${-w * 0.2} ${h * 0.1} ${-w * 0.5} ${-h * 0.02}Z" fill="#f0a6b4" stroke="#b9506a" stroke-width="5"/><path d="M${w * 0.36} ${h * 0.34}q${w * 0.1} ${h * 0.08} ${w * 0.04} ${h * 0.2}M${w * 0.56} ${h * 0.24}q${-w * 0.06} ${h * 0.12} ${w * 0.06} ${h * 0.22}M${w * 0.7} ${h * 0.36}q${-w * 0.06} ${h * 0.08} 0 ${h * 0.16}" stroke="#b9506a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${w * 0.5} ${h * 0.66}v${h * 0.16}" stroke="#b9506a" stroke-width="7" stroke-linecap="round"/>` +
      `<circle cx="${w / 2}" cy="12" r="8" fill="#d9503f"/>`,
  });
  // ---------- le coffre à jouets, ouvert, d'où les briques ont débordé ----------
  const CX = 1880;
  P({
    pts: rrect(CX - 30, SOL - 470, 420, 240, 18, 3),
    fill: "#b9862e",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    rot: -4,
    pivot: [CX + 180, SOL - 230],
    extra: (w, h) =>
      `<rect y="${h * 0.84}" width="${w}" height="${h * 0.16}" fill="#000" opacity=".15"/>`,
  });
  // les briques empilées qui dépassent du coffre
  [
    [CX + 60, SOL - 236, 100, "#d9503f"],
    [CX + 180, SOL - 232, 120, "#3d7fb8"],
    [CX + 300, SOL - 236, 90, "#e0a23a"],
    [CX + 120, SOL - 278, 100, "#5f9a4c"],
    [CX + 250, SOL - 282, 110, "#d9503f"],
  ].forEach(([x, y, w, c], k) => brique(x, y, w, c, { rot: (rnd(k) - 0.5) * 14 }));
  P({
    pts: rrect(CX, SOL - 232, 400, 240, 18, 3),
    fill: "#d09a36",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect y="${h * 0.3}" width="${w}" height="10" fill="#7a5a2c" opacity=".6"/><circle cx="${w / 2}" cy="${h * 0.52}" r="16" fill="#7a5a2c"/>` +
      `<path d="M${w * 0.16} ${h * 0.74}l${w * 0.05} ${-h * 0.1}l${w * 0.05} ${h * 0.1}Z" fill="#fff6c8" opacity=".7"/>`,
  });
  // ---------- la porte entrouverte, tout à droite, et la lumière du couloir ----------
  P({
    pts: rect(2440, SOL - 730, 330, 736, 3, 3),
    fill: "#ffe2a6",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  lueur(2520, SOL - 360, 420, 620, "#ffd590", { a: 0.5 });
  P({
    pts: [
      [2490, SOL - 716],
      [2770, SOL - 730],
      [2770, SOL + 6],
      [2490, SOL - 8],
    ],
    fill: "#6a5a80",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.2}" y="${h * 0.1}" width="${w * 0.6}" height="${h * 0.32}" fill="none" stroke="#4a3d60" stroke-width="8" opacity=".6"/><rect x="${w * 0.2}" y="${h * 0.5}" width="${w * 0.6}" height="${h * 0.38}" fill="none" stroke="#4a3d60" stroke-width="8" opacity=".6"/><circle cx="${w * 0.12}" cy="${h * 0.5}" r="15" fill="#e6c36a"/>`,
  });
  P({
    pts: [
      [2440, SOL + 4],
      [2490, SOL + 4],
      [2300, SOL + 230],
      [2040, SOL + 230],
    ],
    fill: "#ffd590",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.2,
    rim: false,
  });
  // ---------- le tapis ----------
  P({
    pts: rrect(760, SOL - 6, 900, 22, 10, 3),
    fill: "#8a4a5a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".5"/>`,
  });
  // ---------- les briques qui traînent (et un ballon) ----------
  const COLS = ["#d9503f", "#3d7fb8", "#e0a23a", "#5f9a4c", "#7a5aa0", "#e86a8a"];
  const TAS = [
    [790, 70, 2],
    [905, 96, 3],
    [1190, 80, 2],
    [1290, 110, 3],
    [1420, 70, 2],
    [1530, 90, 3],
    [1640, 76, 2],
    [1750, 104, 3],
    [2290, 86, 2],
    [2380, 70, 2],
    [560, 84, 2],
  ];
  TAS.forEach(([x, w, n], k) =>
    brique(x, SOL + 2 + 10 * rnd(k * 3), w, COLS[(k + 1) % COLS.length], {
      n,
      rot: k % 4 === 1 ? 10 : k % 4 === 3 ? -8 : 0,
    }),
  );
  // deux briques posées sur d'autres
  brique(1296, SOL - 44, 70, "#e86a8a", { n: 2, rot: -6 });
  brique(1746, SOL - 42, 60, "#3d7fb8", { n: 2, rot: 5 });
  P({
    pts: oval(2240, SOL - 52, 56, 56, 20),
    smooth: true,
    fill: "#e0a23a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.5}Q${w / 2} ${h * 0.2} ${w} ${h * 0.5}" stroke="#fff" stroke-width="9" fill="none" opacity=".8"/><path d="M0 ${h * 0.5}Q${w / 2} ${h * 0.8} ${w} ${h * 0.5}" stroke="#d9503f" stroke-width="9" fill="none"/>`,
  });
  // ---------- le nounours ----------
  // l'accroche : il traverse la chambre à moitié endormi, pose le pied droit sur la brique, bondit, sautille, s'assoit
  const pas = (t) => 3.5 * lin(t, 0, tPose), // trois pas et demi jusqu'à la brique
    x1 = (t) =>
      t < tBrique
        ? NX - 330 * (1 - lin(t, -0.2, tPose)) + 150 * E(t, tAie + 0.25, tBrique) // il avance, bondit, sautille
        : t < tQuestion
          ? NX + 900 // gros plan sur la brique : il est sorti du cadre
          : NX + 260, // puis il s'est assis un peu plus loin
    saut = (t) => (t > tAie + 0.25 && t < tBrique ? Math.abs(Math.sin((t - tAie - 0.25) * 7)) : 0),
    assis = (t) => (t < tQuestion ? 0 : 1),
    leve = (t) => E(t, tAie + 0.04, tAie + 0.22);
  nounours(0, SOL + 4, {
    s: NS,
    piedsDevant: true,
    show: (t) => t < FIN1 + 0.5,
    visage: (t) => (t < tAie - 0.02 ? 3 : t < tQuestion ? 2 : t < tVite ? 4 : 1),
    bras: (t, d) =>
      t < tAie
        ? 14 + 10 * Math.sin(pas(t) * Math.PI + (d > 0 ? 0 : Math.PI))
        : d > 0
          ? kf(t, [
              [tAie, 14],
              [tAie + 0.14, 160, "back"],
              [tAie + 0.5, 150],
              [tQuestion - 0.3, 40],
              [tQuestion, 24],
              [tTete - 0.2, 24],
              [tTete + 0.1, 130, "back"],
              [tVite + 0.3, 130],
            ])
          : kf(t, [
              [tAie, 14],
              [tAie + 0.14, 160, "back"],
              [tAie + 0.6, 70],
              [tQuestion, 20],
            ]),
    pied: (t, d) => {
      if (t < tPose) {
        // la marche : chaque pied se lève à son tour ; le dernier pas du pied droit finit SUR la brique
        const ph = pas(t) * Math.PI + (d > 0 ? Math.PI : 0),
          up = Math.max(0, Math.sin(ph)),
          fin = d > 0 ? E(t, tPose - 0.2, tPose) : 0;
        return { y: -30 * up * (1 - fin) - (BH - 6) * fin - 50 * Math.sin(Math.PI * fin) };
      }
      if (d < 0) return null;
      // après : le pied droit reste en l'air, il le tient
      return {
        y: -BH + 6 - (110 - 60 * assis(t)) * leve(t),
        x: -24 * leve(t),
        r: -28 * leve(t) + 8 * Math.sin(t * 9) * (1 - assis(t)) * leve(t),
      };
    },
    anim: (t) => ({
      x: x1(t),
      y:
        (t < tPose ? -9 * Math.abs(Math.sin(pas(t) * Math.PI)) : 0) -
        70 * Math.max(0, wob(t, tAie + 0.02, 2.2, 3.5)) -
        34 * saut(t) +
        10 * assis(t),
      r:
        (t < tPose ? 3 * Math.sin(pas(t) * Math.PI) : 0) -
        9 * E(t, tAie + 0.1, tAie + 0.4) * (1 - assis(t)) +
        3 * Math.sin(t * 2.4) * assis(t),
    }),
  });
  for (let k = 0; k < 3; k++) sfx(0.25 + k * 0.4, "tic", 0.16);
  sfx(tAie - 0.02, "pop-gros", 0.4);
  aie(XB, SOL - 60, tAie, { n: 7, R: 190 });
  onomato("AÏE !", tAie + 0.02, 1180, 150, { size: 150, dur: 0.95 });
  // « comment mon pied a prévenu ma tête ? » : un trait d'étincelle file du pied à la tête
  const NQ = NX + 260,
    trajet = chemin([
      [NQ + 56, SOL - 108],
      [NQ + 120, SOL - 200],
      [NQ + 70, SOL - 300],
      [NQ, SOL - 340],
    ]);
  [tPied - 0.1, tTete - 0.25, tVite - 0.1].forEach((t0) => {
    etincelle(
      (t) => {
        if (t < t0 || t > t0 + 0.42) return null;
        const p = trajet(EASES.io(lin(t, t0, t0 + 0.4)));
        return [p[0], p[1]];
      },
      { r: 21 },
    );
    sfx(t0, "zap", 0.2);
  });
  signe(NQ + 150, SOL - 440, "?", { tin: tVite - 0.25, tout: FIN1 + 0.4 });
  // le ralenti : le pied descend lentement vers la brique, la touche… puis seulement après : aïe
  const descente = (t) => E(t, R0 - 0.2, tChocR);
  nounours(NX, SOL + 4, {
    s: NS,
    piedsDevant: true,
    show: (t) => t > R0 - 0.5 && t < R1 + 0.5,
    visage: (t) => (t < tChocR + 0.1 ? 0 : t < tAieR ? 1 : 2),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [R0, 30],
            [tChocR, 20],
            [tChocR + 0.3, 60],
            [tAieR, 70],
            [tAieR + 0.15, 160, "back"],
          ])
        : kf(t, [
            [R0, 20],
            [tChocR + 0.3, 50],
            [tAieR, 60],
            [tAieR + 0.15, 160, "back"],
          ]),
    pied: (t, d) =>
      d > 0
        ? {
            y: -BH + 6 - 150 * (1 - descente(t)) - 90 * E(t, tAieR + 0.02, tAieR + 0.2),
            r: -10 * (1 - descente(t)),
          }
        : null,
    anim: (t) => ({
      y: -10 * (1 - descente(t)) - 60 * Math.max(0, wob(t, tAieR + 0.02, 2.2, 3.5)),
      r:
        -3 * (1 - descente(t)) +
        2 * Math.sin(t * 5) * E(t, tChocR, tChocR + 0.3) * (1 - E(t, tAieR, tAieR + 0.1)),
    }),
  });
  // la pensée du nounours, à côté de sa tête
  carte(NX + 310, SOL - 520, "ça va faire mal…", {
    fs: 50,
    tin: tDire + 0.25,
    tout: tAieR + 0.05,
    to: [0, -60, 10],
    rot: -3,
  });
  for (let k = 0; k < 2; k++)
    P({
      pts: oval(NX + 170 - k * 30, SOL - 452 + k * 30, 16 - k * 5, 16 - k * 5, 12),
      smooth: true,
      fill: "#fbf6e6",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tDire + 0.1 + (1 - k) * 0.08,
      tout: tAieR + 0.05,
      snd: false,
    });
  // la carte « AU RALENTI », fixe à l'écran
  carte(250, 110, "AU RALENTI", {
    layer: "hud",
    fs: 46,
    fill: "#2f5bd3",
    ink: "#fff6e0",
    plain: true,
    tin: R0 + 0.15,
    tout: R1 - 0.1,
    rot: -3,
    res: 1,
    anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 6) }),
  });
  // le pied levé : « ton corps a pris un raccourci »
  nounours(NX, SOL + 4, {
    s: NS,
    piedsDevant: true,
    show: (t) => t > E0 - 0.5 && t < E1 + 0.5,
    visage: (t) => (t < tRacc2 - 0.1 ? 2 : 4),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [E0, 150],
            [tRacc2 - 0.1, 140],
            [tRacc2 + 0.2, 40, "io"],
          ])
        : kf(t, [
            [E0, 70],
            [tRacc2, 70],
            [tRacc2 + 0.25, 130, "back"],
          ]),
    pied: (t, d) =>
      d > 0
        ? { y: -BH + 6 - 110 - 14 * Math.sin(t * 6), x: -24, r: -28 + 6 * Math.sin(t * 6) }
        : null,
    anim: (t) => ({ y: -12 * Math.abs(Math.sin(t * 3.4)), r: -6 + 3 * Math.sin(t * 3.4) }),
  });
  // la flèche « lever le pied » : elle part du pied
  P({
    pts: arrowPts(XB + 100, SOL - 60, 130, -90, 30),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tLever - 0.1,
    tout: tRacc - 0.2,
    from: [0, 50, 0],
    to: [0, -60, 0],
    flow: true,
    anim: (t) => ({ y: -12 * Math.abs(Math.sin(t * 6)) }),
  });
  // le panneau « RACCOURCI » planté à côté de lui
  group(
    {
      pivot: [NX + 430, SOL],
      flow: true,
      show: (t) => t > tRacc - 0.3 && t < E1 + 0.5,
      anim: (t) => ({
        sy: kf(t, [
          [tRacc - 0.3, 0.02],
          [tRacc - 0.05, 1.08, "out"],
          [tRacc + 0.1, 1, "io"],
        ]),
        r: 5 * wob(t, tRacc - 0.05, 3, 4) + 4 * wob(t, tRacc2, 3, 4),
      }),
    },
    () => {
      P({
        pts: rect(NX + 418, SOL - 420, 24, 424, 3, 2),
        fill: "#8a6a4a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [NX + 250, SOL - 470],
          [NX + 600, SOL - 470],
          [NX + 660, SOL - 410],
          [NX + 600, SOL - 350],
          [NX + 250, SOL - 350],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        over: (w, h) =>
          `<text x="${w * 0.45}" y="${h / 2 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">RACCOURCI</text>`,
      });
    },
  );
  sfx(tRacc - 0.25, "pop", 0.3);
  signe(NX + 120, SOL - 470, "?", { tin: tRacc2 + 0.1, tout: E1 + 0.4 });
  // la fin. z-1 : le nounours, assis, regarde la brique
  nounours(NX + 560, SOL + 14, {
    s: NS,
    piedsDevant: true,
    show: (t) => t > Z0 - 0.5 && t < tChaussons - 0.12,
    visage: () => 4,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [tAppris - 0.3, 20],
            [tAppris, 120, "back"],
          ])
        : 20,
    anim: (t) => ({ r: -4 + 2 * Math.sin(t * 2.2), y: 3 * Math.sin(t * 2.2) }),
  });
  // z-2 → fin : en chaussons, il marche sur les briques sans rien sentir, puis court à la fenêtre
  const pasZ = (t) => (t - tChaussons) * 2.6,
    enMarche = (t) =>
      (t > tChaussons && t < tEsperais + 0.2) || (t > tOh + 0.3 && t < tOh + 1.4) ? 1 : 0,
    xz = (t) =>
      NX +
      560 -
      560 * E(t, tChaussons - 0.1, tChaussons + 0.7) +
      200 * E(t, tChaussons + 1.0, tEsperais + 0.2) +
      240 * E(t, tOh + 0.3, tOh + 1.4),
    versFenetre = (t) => t > tOh + 0.35;
  for (const dos of [0, 1])
    nounours(0, SOL + 4, {
      s: NS,
      piedsDevant: true,
      dos: !!dos,
      chaussons: "#f29ac0",
      show: (t) => t > tChaussons - 0.12 && versFenetre(t) === !!dos,
      visage: (t) => (t < tEsperais + 0.3 ? 0 : t < tRanger + 0.5 ? 4 : t < tHerbe + 0.6 ? 0 : 1),
      bras: (t, d) =>
        kf(t, [
          [tChaussons - 0.1, 20],
          [tChaussons + 0.15, 150, "back"],
          [tEsperais - 0.1, 150],
          [tEsperais + 0.3, 20],
          [tRanger + 0.2, 20],
          [tRanger + 0.5, 100, "back"],
          [tChemin, 90],
          [tChemin + 0.3, 20],
          [tOh, 20],
          [tOh + 0.2, d > 0 ? 150 : 40, "back"],
          [tOh + 1.5, d > 0 ? 150 : 40],
          [tOh + 1.9, 110],
        ]),
      pied: (t, d) => ({
        y: -34 * enMarche(t) * Math.max(0, Math.sin(pasZ(t) * Math.PI + (d > 0 ? 0 : Math.PI))),
      }),
      anim: (t) => ({
        x: xz(t),
        y:
          -46 * Math.max(0, wob(t, tChaussons - 0.1, 2.4, 4)) -
          8 * Math.abs(Math.sin(pasZ(t) * Math.PI)) * enMarche(t) -
          40 * Math.max(0, wob(t, tOh + 0.05, 2.4, 4)),
        r: 3 * Math.sin(t * 2) + 4 * Math.sin(pasZ(t) * Math.PI) * enMarche(t),
      }),
    });
  for (let k = 0; k < 5; k++) sfx(tChaussons + 0.2 + k * 0.38, "craque", 0.16);
  // ---------- LA brique : elle a un visage (elle regarde ailleurs, l'air de rien). Posée après le nounours : elle passe devant son pied ----------
  const regard = (t) => Math.round(1.2 * Math.sin(t * 2.6));
  brique(XB, SOL + 2, 86, "#e0473a", {
    n: 3,
    h: 34,
    lift: 4,
    anim: (t) => ({
      sy:
        1 -
        0.18 * E(t, tPose - 0.03, tPose + 0.05) * (1 - E(t, tAie + 0.05, tAie + 0.2)) -
        0.14 * E(t, tChocR, tChocR + 0.2) * (1 - E(t, tAieR + 0.1, tAieR + 0.3)),
    }),
  });
  // ses yeux et sa bouche (trois regards de rechange)
  [-1, 0, 1].forEach((dir) =>
    P({
      pts: rect(XB - 30, SOL - 26, 60, 24),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show: (t) => regard(t) === dir,
      free: `<circle cx="${XB - 15}" cy="${SOL - 18}" r="7" fill="#fff"/><circle cx="${XB + 15}" cy="${SOL - 18}" r="7" fill="#fff"/><circle cx="${XB - 15 + dir * 3.5}" cy="${SOL - 18}" r="3.6" fill="${INK}"/><circle cx="${XB + 15 + dir * 3.5}" cy="${SOL - 18}" r="3.6" fill="${INK}"/><circle cx="${XB + dir * 2}" cy="${SOL - 6}" r="3" fill="${INK}"/>`,
    }),
  );
  // elle sifflote : de petites notes s'envolent (gros plan)
  for (let k = 0; k < 3; k++) {
    const t0 = tBrique + 0.4 + k * 0.6;
    P({
      pts: rect(XB + 56, SOL - 70, 30, 40),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 1.1 && t < tQuestion,
      anim: (t) => ({
        x: 50 * lin(t, t0, t0 + 1.1) + 8 * Math.sin(t * 9),
        y: -90 * lin(t, t0, t0 + 1.1),
      }),
      free: `<circle cx="${XB + 64}" cy="${SOL - 40}" r="7" fill="#fff6c8"/><path d="M${XB + 70} ${SOL - 40}v-24l12 4" stroke="#fff6c8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    });
  }
  // le choc du ralenti : des ronds bleus autour du pied
  for (let k = 0; k < 3; k++) {
    const t0 = tChocR + k * 0.16;
    P({
      pts: oval(XB, SOL - 44, 60, 22, 20),
      smooth: true,
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.7,
      anim: (t) => ({ s: 1 + 2.2 * lin(t, t0, t0 + 0.7), a: 1 - lin(t, t0, t0 + 0.7) }),
      free: `<ellipse cx="${XB}" cy="${SOL - 44}" rx="60" ry="22" fill="none" stroke="#9fd8ff" stroke-width="7"/>`,
    });
  }
  sfx(tChocR, "tic", 0.3);
  aie(XB, SOL - 60, tAieR, { n: 6, R: 170 });
  sfx(tAieR, "pop-gros", 0.32);
  // « l'herbe a déjà repoussé dessus » : des touffes d'herbe poussent entre les briques
  for (let k = 0; k < 9; k++) {
    const gx = 800 + k * 170 + 60 * rnd(k),
      t0 = tHerbe - 0.25 + k * 0.09;
    P({
      pts: [
        [gx - 34, SOL + 4],
        [gx - 30, SOL - 40 - 20 * rnd(k)],
        [gx - 16, SOL - 8],
        [gx - 6, SOL - 66 - 20 * rnd(k + 2)],
        [gx + 6, SOL - 10],
        [gx + 22, SOL - 50 - 20 * rnd(k + 4)],
        [gx + 30, SOL + 4],
      ],
      fill: k % 2 ? "#5fae5a" : "#7fc46a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [gx, SOL + 4],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({
        sy: kf(t, [
          [t0, 0.02],
          [t0 + 0.22, 1.2, "out"],
          [t0 + 0.4, 1, "io"],
        ]),
        r: 4 * Math.sin(t * 2 + k),
      }),
    });
    if (k % 2 === 0) sfx(t0, "pop", 0.2);
  }
  // ---------- premier plan flou : le pied du lit, une brique géante ----------
  P({
    layer: "front",
    pts: rrect(-420, 520, 150, 900, 40, 4),
    fill: "#3a2a26",
    stock: "kraft",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: rrect(2380, 960, 520, 300, 30, 4),
    fill: "#7a3030",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    [0, { x: 800, y: 600, z: 1.22 }],
    [tPose, { x: 960, y: 610, z: 1.34 }, "lin"],
    [tAie + 0.5, { x: 1010, y: 560, z: 1.24 }, "out"],
    [tBrique - 0.01, { x: 1060, y: 560, z: 1.26 }, "lin"],
    [tBrique, { x: XB + 30, y: SOL - 60, z: 3.3 }, "hold"],
    [tQuestion - 0.01, { x: XB + 60, y: SOL - 70, z: 3.7 }, "lin"],
    [tQuestion, { x: NQ + 60, y: 650, z: 1.5 }, "hold"],
    [tTete, { x: NQ + 60, y: 600, z: 1.75 }, "io"],
    [FIN1 + 0.3, { x: NQ + 60, y: 590, z: 1.85 }, "lin"],
    // le ralenti : sur le pied, puis on monte vers le visage
    [R0 - 0.3, { x: XB - 30, y: SOL - 70, z: 2.5 }, "hold"],
    [tChocR, { x: XB - 20, y: SOL - 64, z: 2.9 }, "lin"],
    [tDire, { x: NX + 190, y: SOL - 330, z: 1.8 }, "io"],
    [tAieR, { x: NX + 190, y: SOL - 340, z: 1.88 }, "lin"],
    [R1 + 0.3, { x: NX + 150, y: SOL - 320, z: 1.6 }, "out"],
    // le raccourci
    [E0 - 0.3, { x: NX + 40, y: 640, z: 1.5 }, "hold"],
    [tRacc - 0.3, { x: NX + 60, y: 630, z: 1.6 }, "lin"],
    [tRacc + 0.3, { x: NX + 220, y: 600, z: 1.38 }, "io"],
    [E1 + 0.3, { x: NX + 240, y: 590, z: 1.48 }, "lin"],
    // la fin : la brique, le nounours en chaussons, toute la chambre, la fenêtre
    [Z0 - 0.3, { x: XB + 40, y: SOL - 80, z: 2.9 }, "hold"],
    [tAppris - 0.4, { x: XB + 60, y: SOL - 90, z: 3.1 }, "lin"],
    [tAppris + 0.3, { x: NX + 420, y: 640, z: 1.5 }, "io"],
    [tChaussons - 0.1, { x: NX + 430, y: 640, z: 1.56 }, "lin"],
    [tChaussons + 0.5, { x: NX + 60, y: 680, z: 1.9 }, "io"],
    [tEsperais - 0.1, { x: NX + 120, y: 690, z: 2.0 }, "lin"],
    [tEsperais + 0.9, { x: 1330, y: 560, z: 0.82 }, "io"],
    [tChemin, { x: 1340, y: 560, z: 0.86 }, "lin"],
    [tHerbe + 0.2, { x: 1300, y: 640, z: 1.12 }, "io"],
    [tOh - 0.1, { x: 1300, y: 640, z: 1.16 }, "lin"],
    [tOh + 0.7, { x: 1400, y: 400, z: 1.5 }, "io"],
    [TOT, { x: 1420, y: 380, z: 1.72 }, "lin"],
  ]);
  S.jump = jumpAt([tAie, [tAieR, 0.6], [tChaussons - 0.05, 0.4]]);
  S.ones = (t) =>
    (t > tPose - 0.3 && t < tAie + 1.2) ||
    (t > tAieR - 0.1 && t < tAieR + 0.6) ||
    (t > tOh - 0.3 && t < tOh + 1.2);
}
