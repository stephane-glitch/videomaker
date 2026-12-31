/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor R : le bureau, le jour. L'expérience de la règle : la souris, perchée sur une pile de livres, tient la règle
//       par le haut ; le nounours, la patte ouverte en bas, doit l'attraper. Elle lâche sans prévenir : vingt centimètres ! =====
{
  const S = set(
    "R",
    [
      ["world", 1],
      ["front", 1.25, 3],
      ["hud", 0],
    ],
    { res: 1.6 },
  );
  const R0 = COUPE.REGLE,
    R1 = COUPE.TRAJET,
    tTiens = cue("r-2", "tiens"),
    tRegle = cue("r-2", "règle"),
    tDoigts = cue("r-2", "doigts"),
    tLache = cue("r-2", "lâche"),
    tPrevenir = cue("r-2", "prévenir"),
    tAttrapes = cue("r-2", "attrapes"),
    tFacile = cue("r-3", "Facile"),
    tHe = cue("r-3", "Hé"),
    D0 = COUPE.DOIGTS,
    tVingt = cue("r-3", "vingt"),
    tChute = cue("r-4", "chute"),
    tDeux = cue("r-4", "deux"),
    TABLE = 850,
    NX = 640, // le nounours, assis sur le bureau
    NS = 1.9,
    PATTE = [NX + (56 + 92) * NS, TABLE - 118 * NS], // le bout de sa patte tendue
    RX = PATTE[0] + 26, // l'axe de la règle
    CM = 12.6, // pixels par centimètre
    tGo = tHe - 0.28, // la souris lâche
    // la chute : libre pendant deux dixièmes de seconde (20 cm), puis la patte se referme
    tombe = (t) => (t < tGo ? 0 : 20 * CM * Math.min(1, ((t - tGo) / 0.2) ** 2)),
    prise = (t) => t > tGo + 0.2;
  // ---------- la pièce : le mur, la fenêtre, le bureau ----------
  P({
    pts: rect(-600, -500, 3600, 1500),
    fill: "#f6e3c0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".18"/>`,
  });
  lueur(1500, 260, 1300, 800, "#fff6dc", { a: 0.5 });
  const fb = fenetre(1480, 70, 540, 440, { sky: "#a8d5ee" });
  cloud(1640, 200, 140, { into: fb, lift: 2, drift: 10, wrap: 600 });
  P({
    into: fb,
    pts: band(1480, 2040, 400, 560, 3, 20, 140),
    smooth: true,
    fill: "#8fc070",
    stock: "coton",
    lift: 2,
    jmp: 0,
  });
  // une étagère avec un globe et des livres
  P({ pts: rect(60, 330, 520, 26, 3, 2), fill: "#a8683a", stock: "kraft", lift: 8, jmp: 0 });
  P({
    pts: oval(160, 250, 70, 70, 22),
    smooth: true,
    fill: "#5aa3d0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 4 * Math.sin(t * 0.8) }),
    extra: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.3}q${w * 0.2} ${-h * 0.1} ${w * 0.3} ${h * 0.1}t${w * 0.2} ${h * 0.3}q${-w * 0.3} ${h * 0.1} ${-w * 0.4} ${-h * 0.1}Z" fill="#7fbf62"/>`,
  });
  P({ pts: rect(140, 314, 40, 18, 2, 1), fill: "#6f4520", stock: "kraft", lift: 4, jmp: 0 });
  [
    ["#c7503f", 46, 180],
    ["#e0a23a", 38, 150],
    ["#5f9a4c", 52, 196],
    ["#7a5aa0", 42, 164],
  ].reduce((x, [c, w, h], i) => {
    P({
      pts: rect(x, 330 - h, w, h, i, 2),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (W, H) =>
        `<rect y="${H * 0.16}" width="${W}" height="${H * 0.08}" fill="#fff" opacity=".6"/>`,
    });
    return x + w + 6;
  }, 290);
  // le bureau : le plateau, le devant
  P({
    pts: rect(-600, TABLE, 3600, 60, 2, 2),
    fill: "#b98a52",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-600, TABLE + 50, 3600, 600),
    fill: "#9a6f3e",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  // sur le bureau : un pot à crayons, une lampe
  P({
    pts: rrect(1560, TABLE - 150, 130, 154, 14, 3),
    fill: "#3d7fb8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: dots("p-pois", 0.5),
  });
  [
    ["#e0473a", -20, -8],
    ["#f2b134", 10, 4],
    ["#5f9a4c", 40, 12],
  ].forEach(([c, dx, r]) =>
    P({
      pts: rect(1610 + dx, TABLE - 290, 20, 160, dx, 1),
      fill: c,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: r,
      pivot: [1620 + dx, TABLE - 130],
      over: (w, h) => `<path d="M0 0L${w / 2} ${-h * 0.14}L${w} 0Z" fill="#f2d9a8"/>`,
    }),
  );
  P({
    pts: rrect(1840, TABLE - 36, 220, 40, 16, 3),
    fill: "#d9503f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(1936, TABLE - 300, 26, 270, 3, 2),
    fill: "#d9503f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: [
      [1790, TABLE - 300],
      [1850, TABLE - 430],
      [2050, TABLE - 430],
      [2110, TABLE - 300],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  lueur(1950, TABLE - 180, 380, 300, "#fff3c8", { a: 0.5 });
  // ---------- la pile de livres où grimpe la souris ----------
  const PILE = RX + 200,
    LIVRES = [
      ["#3d7fb8", 300, 62],
      ["#e0a23a", 270, 54],
      ["#5f9a4c", 290, 60],
      ["#c7503f", 250, 56],
      ["#7a5aa0", 280, 62],
      ["#e86a8a", 240, 52],
    ];
  let hy = TABLE;
  LIVRES.forEach(([c, w, h], k) => {
    hy -= h;
    P({
      pts: rrect(PILE - w / 2 + 16 * (rnd(k) - 0.5), hy, w, h, 8, 3),
      fill: c,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      extra: (W, H) =>
        `<rect x="${W * 0.06}" y="${H * 0.2}" width="${W * 0.88}" height="${H * 0.6}" fill="#fbf6e6" opacity=".85"/><rect width="${W * 0.08}" height="${H}" fill="#000" opacity=".15"/>`,
    });
  });
  const HAUT = hy; // le dessus de la pile
  // ---------- la règle : graduée de 0 (en bas) à 30 ----------
  const RH = 30 * CM + 40, // sa longueur
    ZERO = PATTE[1]; // au départ, le zéro est à la hauteur de la patte
  P({
    pts: rect(RX - 28, ZERO + 20 - RH, 56, RH, 3, 1),
    fill: "#f6d77a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: tombe(t) + 6 * wob(t, tGo + 0.2, 6, 7), r: 1.5 * wob(t, tGo + 0.2, 5, 5) }),
    over: (w, h) =>
      Array.from(
        { length: 31 },
        (_, k) =>
          `<path d="M0 ${f1(h - 20 - k * CM)}h${k % 5 ? 15 : 27}" stroke="${INK}" stroke-width="${k % 5 ? 2.5 : 4}"/>` +
          (k % 10 === 0
            ? `<text x="${w - 5}" y="${f1(h - 20 - k * CM + 9)}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="25" fill="${INK}">${k}</text>`
            : ""),
      ).join(""),
  });
  // ---------- le nounours : la patte tendue, grande ouverte… puis refermée (trop tard de vingt centimètres) ----------
  nounours(NX, TABLE + 6, {
    s: NS,
    visage: (t) => (t < tGo + 0.05 ? (t > tFacile - 0.2 ? 0 : 4) : t < tVingt + 0.9 ? 1 : 4),
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [R0, 20],
            [tDoigts - 0.5, 20],
            [tDoigts - 0.1, 93, "back"],
            [tGo + 0.2, 93],
            [tGo + 0.28, 88, "out"],
            [R1 + 1, 90, "io"],
          ])
        : kf(t, [
            [tFacile - 0.2, 14],
            [tFacile + 0.1, 70, "back"],
            [tGo, 60],
            [tGo + 0.25, 150, "back"],
            [tVingt, 150],
            [tVingt + 0.5, 30],
          ]),
    anim: (t) => ({
      r: 2 * Math.sin(t * 2.2) - 4 * E(t, tGo + 0.15, tGo + 0.3) * (1 - E(t, tVingt, tVingt + 0.5)),
      y: -22 * Math.max(0, wob(t, tGo + 0.2, 2.6, 4)) + 3 * Math.sin(t * 2.2),
    }),
  });
  // le pouce de la patte : écarté tant qu'il attend, serré sur la règle quand il l'attrape
  P({
    pts: oval(PATTE[0] + 14, PATTE[1] - 54, 24, 30, 12),
    smooth: true,
    fill: "#a8743f",
    stock: "kraft",
    lift: 9,
    jmp: 0,
    pivot: [PATTE[0] - 10, PATTE[1] - 30],
    flow: true,
    show: (t) => t > tDoigts - 0.1,
    anim: (t) => ({
      r: prise(t) ? 34 : -6,
      x: prise(t) ? 10 : 0,
      y: prise(t) ? 30 : 0,
    }),
  });
  // ---------- la souris : debout sur la pile, elle tient la règle par le haut, regarde ailleurs… et lâche ----------
  const SX = RX + 150;
  souris(SX, HAUT + 4, {
    s: 1.05,
    peur: (t) => t > tGo && t < tVingt,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [R0, 20],
            [tTiens - 0.3, 20],
            [tTiens, 128, "back"],
            [tGo, 128],
            [tGo + 0.12, 160, "out"],
            [tVingt, 150],
            [tVingt + 0.4, 20],
          ])
        : 14 + 60 * E(t, tPrevenir - 0.2, tPrevenir + 0.2) * (1 - E(t, tGo, tGo + 0.2)),
    anim: (t) => ({
      r:
        3 * Math.sin(t * 2) +
        6 * E(t, tPrevenir - 0.2, tPrevenir + 0.2) * (1 - E(t, tGo, tGo + 0.2)),
      y: -26 * Math.max(0, wob(t, tGo, 2.6, 4)),
    }),
  });
  // elle sifflote, l'air de rien (« sans prévenir »)
  for (let k = 0; k < 3; k++) {
    const t0 = tLache - 0.2 + k * 0.5;
    P({
      pts: rect(SX + 70, HAUT - 260, 30, 40),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 1.0 && t < tGo,
      anim: (t) => ({
        x: 70 * lin(t, t0, t0 + 1.0) + 8 * Math.sin(t * 9),
        y: -100 * lin(t, t0, t0 + 1.0),
      }),
      free: `<circle cx="${SX + 78}" cy="${HAUT - 230}" r="8" fill="${INK}"/><path d="M${SX + 85} ${HAUT - 230}v-28l14 5" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    });
  }
  sfx(tGo, "glisse", 0.3);
  sfx(tGo + 0.2, "tic", 0.4);
  // ---------- de près : l'accolade des vingt centimètres, de l'ancien zéro au nouveau ----------
  const Y0 = ZERO, // la patte (là où était le zéro)
    Y20 = ZERO + 20 * CM; // là où le zéro est descendu
  P({
    pts: [
      [RX + 52, Y0],
      [RX + 96, Y0],
      [RX + 96, Y0 + 8],
      [RX + 66, Y0 + 8],
      [RX + 66, Y20 - 8],
      [RX + 96, Y20 - 8],
      [RX + 96, Y20],
      [RX + 52, Y20],
    ],
    fill: ROUGE,
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tVingt - 0.25,
    from: [60, 0, 0],
    snd: "pop",
  });
  carte(RX + 300, (Y0 + Y20) / 2, "20 cm", {
    fs: 74,
    w: 300,
    rot: -3,
    fill: "#ffe0d8",
    tin: tVingt - 0.1,
    tout: tDeux - 0.3,
    to: [60, 0, 6],
    anim: (t) => ({ s: 1 + 0.06 * Math.max(0, wob(t, tVingt - 0.05, 3, 5)) }),
  });
  // « c'est deux dixièmes de seconde » : le chronomètre
  group(
    {
      pivot: [RX + 320, (Y0 + Y20) / 2],
      flow: true,
      show: (t) => t > tDeux - 0.3,
      anim: (t) => ({
        s: kf(t, [
          [tDeux - 0.3, 0.1],
          [tDeux - 0.05, 1.12, "out"],
          [tDeux + 0.1, 1, "io"],
        ]),
        r: 4 * Math.sin(t * 3),
      }),
    },
    () => {
      const cx = RX + 320,
        cy = (Y0 + Y20) / 2;
      P({
        pts: rrect(cx - 20, cy - 170, 40, 50, 10, 3),
        fill: "#8a94a0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(cx, cy, 136, 136, 28),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 9}" fill="none" stroke="#2f3a5a" stroke-width="14"/>` +
          // la part de camembert des deux dixièmes de seconde
          `<path d="M${w / 2} ${h / 2}V${h * 0.14}A${w * 0.36} ${h * 0.36} 0 0 1 ${f1(w / 2 + w * 0.36 * Math.sin(1.257))} ${f1(h / 2 - h * 0.36 * Math.cos(1.257))}Z" fill="${ROUGE}" opacity=".85"/>` +
          `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">0,2 s</text>`,
      });
      // l'aiguille : elle balaie les deux dixièmes, encore et encore
      P({
        pts: rrect(cx - 5, cy - 100, 10, 108, 5, 2),
        fill: "#2f3a5a",
        stock: "none",
        lift: 2,
        jmp: 0,
        pivot: [cx, cy],
        flow: true,
        anim: (t) => ({ r: 72 * EASES.out(((((t - tDeux) * 0.9) % 1) + 1) % 1) }),
      });
    },
  );
  sfx(tDeux - 0.25, "pop", 0.3);
  for (let k = 0; k < 2; k++) sfx(tDeux + 0.1 + k * 1.1, "tic", 0.2);
  // premier plan flou : un coin de cahier, une gomme
  P({
    layer: "front",
    pts: rrect(-520, 880, 620, 420, 30, 4),
    fill: "#3d6fa0",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    rot: -8,
  });
  P({
    layer: "front",
    pts: rrect(2300, 960, 380, 220, 40, 4),
    fill: "#e86a8a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    rot: 10,
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    [R0 - 0.3, { x: 1060, y: 520, z: 1.0 }],
    [tTiens, { x: 1080, y: 520, z: 1.04 }, "lin"],
    [tDoigts, { x: RX - 60, y: PATTE[1] + 10, z: 1.9 }, "io"],
    [tLache - 0.3, { x: RX - 50, y: PATTE[1], z: 2.0 }, "lin"],
    [tLache + 0.4, { x: SX - 40, y: HAUT - 150, z: 1.9 }, "io"],
    [tAttrapes - 0.2, { x: SX - 40, y: HAUT - 150, z: 2.0 }, "lin"],
    [tAttrapes + 0.5, { x: 1080, y: 500, z: 1.08 }, "io"],
    [tGo, { x: 1085, y: 500, z: 1.12 }, "lin"],
    [D0 - 0.02, { x: 1085, y: 505, z: 1.14 }, "lin"],
    // de près : la patte, la règle, les vingt centimètres
    [D0, { x: RX + 120, y: Y0 + 110, z: 2.2 }, "hold"],
    [tChute, { x: RX + 130, y: Y0 + 120, z: 2.35 }, "lin"],
    [tDeux + 0.2, { x: RX + 170, y: Y0 + 124, z: 2.2 }, "io"],
    [R1 + 0.3, { x: RX + 180, y: Y0 + 124, z: 2.3 }, "lin"],
  ]);
  S.jump = jumpAt([[tGo + 0.2, 0.5]]);
  S.ones = (t) => t > tGo - 0.2 && t < tGo + 0.9;
}
