/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor P : la pompe à vélo, dans le garage. Le nounours pompe, la souris bouche le tuyau :
//       dans le tube (on voit à travers), les molécules d'air sont écrasées par le piston et le bout devient chaud. =====
{
  const S = set("P", [["world", 1]], { res: 2 });
  const P0 = COUPE.POMPE,
    tPrends = cue("c-5", "Prends"),
    tBouche = cue("c-5", "bouche"),
    tTrou = cue("c-5", "trou"),
    tPompe = cue("c-5", "pompe", 1),
    tFort = cue("c-5", "fort"),
    tBout = cue("c-5", "bout"),
    tChaud = cue("c-5", "chaud"),
    P1 = COUPE.LAHAUT,
    SOL = 900,
    NX = 620, // le nounours, assis sur une caisse
    NY = 790,
    NS = 1.5,
    // où se trouve sa patte droite quand le bras fait l'angle a (0 = le long du corps)
    patte = (a) => {
      const r = (-a * Math.PI) / 180;
      return [
        NX + (56 + 6 * Math.cos(r) - 90 * Math.sin(r)) * NS,
        NY + (-118 + 6 * Math.sin(r) + 90 * Math.cos(r)) * NS,
      ];
    },
    PX = NX + 212, // la pompe
    HAUT = 720, // le haut du tube
    BAS = 890, // le fond du tube
    TIGE = 175,
    // le bras : en haut (110) avant de pomper, puis quatre grands coups, puis il reste en bas
    t0 = tPompe - 0.15,
    COUP = 0.44,
    NB = 4,
    angle = (t) =>
      t < t0
        ? 110 + 3 * Math.sin(t * 3)
        : t < t0 + NB * COUP
          ? 85 + 25 * Math.cos(((t - t0) / COUP) * TAU)
          : kf(t, [
              [t0 + NB * COUP, 110],
              [t0 + NB * COUP + 0.22, 60, "in"],
            ]),
    poignee = (t) => patte(angle(t))[1],
    piston = (t) => poignee(t) + TIGE,
    chaleur = (t) => E(t, t0 + 0.3, tChaud + 0.1);
  // ---------- le garage : le mur, la fenêtre, le panneau à outils, l'étagère ----------
  P({
    pts: rect(-600, -400, 3200, 1400),
    fill: "#e9dcc0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-600, SOL - 6, 3200, 700),
    fill: "#9a9488",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-600, SOL - 26, 3200, 26, 3, 1),
    fill: "#c9b48a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
  });
  // la fenêtre : il fait jour
  const fb = fenetre(1280, 150, 420, 360, { sky: "#bfe3f7" });
  P({
    into: fb,
    pts: oval(1600, 250, 60, 60, 20),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  cloud(1400, 330, 170, { into: fb, fill: "#fff", lift: 1, drift: 10, wrap: 500 });
  P({
    into: fb,
    pts: band(1280, 1700, 440, 520, 3, 14, 80),
    smooth: true,
    fill: "#8fc46a",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  // le panneau à outils
  P({
    pts: rect(170, 110, 760, 400, 4, 3),
    fill: "#b98a5a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      Array.from({ length: 12 }, (_, i) =>
        Array.from(
          { length: 6 },
          (_, j) =>
            `<circle cx="${f1(40 + i * 62)}" cy="${f1(40 + j * 64)}" r="5" fill="#8a6238"/>`,
        ).join(""),
      ).join(""),
  });
  // une clé plate, un marteau, un tournevis, une scie
  P({
    pts: rrect(240, 170, 34, 250, 12, 3),
    fill: "#aab4c4",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -8,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${20}" r="13" fill="#b98a5a"/><circle cx="${w / 2}" cy="${h - 20}" r="10" fill="#b98a5a"/>`,
  });
  P({
    pts: rect(352, 240, 26, 200, 2, 2),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    rot: 6,
  });
  P({
    pts: rrect(310, 190, 120, 60, 10, 3),
    fill: "#5a657a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: 6,
  });
  P({ pts: rrect(470, 180, 30, 110, 12, 3), fill: ROUGE, stock: "sugar", lift: 4, jmp: 0 });
  P({ pts: rect(478, 286, 14, 150, 2, 1), fill: "#aab4c4", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: [
      [560, 200],
      [860, 240],
      [860, 330],
      [560, 250],
    ],
    fill: "#c9d0dc",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 14 },
        (_, i) =>
          `<path d="M${f1(w * (0.06 + i * 0.065))} ${f1(h * (0.4 + i * 0.04))}l8 16l8 -14" fill="#e9dcc0"/>`,
      ).join(""),
  });
  P({ pts: rrect(520, 180, 70, 90, 16, 3), fill: "#e0a23a", stock: "sugar", lift: 5, jmp: 0 });
  // une roue de secours accrochée, un casque
  P({ pts: anneau(1060, 300, 120, 34), fill: "#3a3f4a", stock: "roche", lift: 5, jmp: 0 });
  P({ pts: anneau(1060, 300, 84, 8), fill: "#c9d0dc", stock: "sugar", lift: 3, jmp: 0 });
  // l'étagère : des pots de peinture, un bidon
  P({ pts: rect(1220, 590, 520, 22, 3, 1), fill: "#8a5a2c", stock: "kraft", lift: 5, jmp: 0 });
  [
    [1250, 90, 100, "#d9503f"],
    [1360, 80, 86, "#3d7fb8"],
    [1460, 96, 110, "#5f9a4c"],
    [1580, 120, 140, "#e0a23a"],
  ].forEach(([x, w, h, c]) =>
    P({
      pts: rrect(x, 590 - h, w, h, 8, 3),
      fill: c,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      over: (W, H) =>
        `<rect y="${H * 0.3}" width="${W}" height="${H * 0.34}" fill="#fff" opacity=".8"/>`,
    }),
  );
  // ---------- le vélo, contre le mur ; son pneu avant est tout plat ----------
  velo(300, SOL - 4, { s: 1.15, fill: "#3d9a8a" });
  // ---------- la caisse et le nounours ----------
  P({
    pts: rect(NX - 120, NY - 6, 240, SOL - NY + 6, 3, 2),
    fill: "#c99a5a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<path d="M0 ${h * 0.34}h${w}M0 ${h * 0.68}h${w}" stroke="#8a6238" stroke-width="6"/><path d="M${w * 0.1} 0v${h}M${w * 0.9} 0v${h}" stroke="#8a6238" stroke-width="10"/>`,
  });
  ombreSol(PX + 40, SOL + 4, 300, 26);
  // ---------- la pompe ----------
  // la tige et la poignée (elles suivent la patte)
  P({
    pts: rect(PX - 9, 0, 18, TIGE + 20, 2, 1),
    fill: "#c9d0dc",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [PX, 0],
    flow: true,
    anim: (t) => ({ y: poignee(t) }),
  });
  // le tube : le fond (on voit à travers), les molécules, le piston, la vitre
  P({
    pts: rrect(PX - 62, HAUT, 124, BAS - HAUT, 14, 3),
    fill: "#dfeaf2",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(PX - 48, HAUT + 6, 96, BAS - HAUT - 12),
    fill: "#f6fbff",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
  });
  // le fond du tube rougit
  P({
    pts: rect(PX - 48, BAS - 70, 96, 64),
    fill: "#ff7a2a",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    flow: true,
    anim: (t) => ({ a: 0.75 * chaleur(t) }),
  });
  for (let k = 0; k < 6; k++) {
    const col = k % 2,
      row = Math.floor(k / 2),
      mx = PX - 24 + col * 48;
    molAir(mx, 0, 19, {
      chaud: (t) => chaleur(t) * 1.1,
      anim: (t) => {
        const p = piston(t) + 12,
          gap = BAS - 8 - p,
          y = p + ((row + 0.5) * gap) / 3,
          ec = clamp(gap / 120, 0.36, 1),
          tr = 1 + 3 * chaleur(t);
        return {
          x: tr * Math.sin(t * 43 + k * 2),
          y: y + tr * Math.sin(t * 37 + k),
          sy: ec,
          sx: 1 + (1 - ec) * 0.25,
        };
      },
    });
  }
  // le piston
  P({
    pts: rrect(PX - 48, 0, 96, 22, 6, 2),
    fill: "#4a5468",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [PX, 0],
    flow: true,
    anim: (t) => ({ y: piston(t) - 10 }),
  });
  // le reflet de la vitre, le chapeau du tube, le pied
  P({
    pts: rect(PX - 44, HAUT + 10, 16, BAS - HAUT - 20),
    fill: "#fff",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    alpha: 0.35,
  });
  P({
    pts: rrect(PX - 70, HAUT - 14, 140, 28, 10, 3),
    fill: "#e0473a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(PX - 120, BAS - 4, 240, 22, 8, 3),
    fill: "#4a5468",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // la lueur du bout chaud, les ondes de chaleur
  lueur(PX, BAS - 30, 260, 200, "#ff8a1f", {
    a: 0.8,
    flow: true,
    anim: (t) => ({ a: chaleur(t) * (0.8 + 0.2 * Math.sin(t * 15)) }),
  });
  vapeur(PX - 90, BAS - 60, 2, { on: (t) => t > tBout, h: 150, fill: "#ffb07a" });
  vapeur(PX + 96, BAS - 60, 2, { on: (t) => t > tBout, h: 150, fill: "#ffb07a" });
  // le tuyau : du pied de la pompe jusqu'à la patte de la souris
  const SX = PX + 420,
    BOUT = [PX + 300, SOL - 150];
  P({
    pts: strip(
      curve([[PX + 60, BAS - 16], [PX + 150, BAS + 6], [PX + 240, SOL - 60], BOUT], 8),
      16,
    ),
    fill: "#2a2f3a",
    stock: "none",
    lift: 3,
    jmp: 0,
    shade: 0,
  });
  P({
    pts: rrect(BOUT[0] - 14, BOUT[1] - 26, 28, 34, 6, 2),
    fill: "#c9d0dc",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // avant qu'on le bouche : l'air s'échappe par le bout du tuyau
  vapeur(BOUT[0], BOUT[1] - 30, 2, { on: (t) => t < tTrou, h: 120, fill: "#8fd3ff" });
  // ---------- le nounours : il pompe ----------
  nounours(NX, NY, {
    s: NS,
    piedsDevant: true,
    visage: (t) => (t < t0 ? 0 : t < t0 + NB * COUP + 0.2 ? 2 : 1),
    bras: (t, d) => (d > 0 ? angle(t) : 16 + 8 * Math.sin(t * 2)),
    anim: (t) => ({
      y: t > t0 && t < t0 + NB * COUP ? 10 * Math.cos(((t - t0) / COUP) * TAU) - 10 : 0,
      r:
        t > t0 && t < t0 + NB * COUP
          ? 3 * Math.cos(((t - t0) / COUP) * TAU)
          : 1.5 * Math.sin(t * 1.8),
    }),
  });
  // la poignée, par-dessus sa patte
  P({
    pts: rrect(PX - 70, -16, 140, 32, 14, 3),
    fill: "#2a2f3a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    pivot: [PX, 0],
    flow: true,
    anim: (t) => ({ y: poignee(t) }),
  });
  // ---------- la souris : elle bouche le tuyau avec sa patte, puis touche le bout de la pompe ----------
  souris(SX, SOL - 4, {
    s: 1.1,
    peur: (t) => t > tChaud - 0.1,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [tBouche - 0.3, 14],
            [tTrou - 0.05, 96, "back"],
          ])
        : 14 + 130 * E(t, tChaud - 0.1, tChaud + 0.1),
    anim: (t) => ({
      y: -30 * Math.max(0, wob(t, tChaud - 0.05, 2.6, 4)),
      r: 3 * Math.sin(t * 2.2),
      x: 0,
    }),
  });
  // le bouchon : sa patte, posée sur le bout du tuyau
  P({
    pts: oval(BOUT[0], BOUT[1] - 30, 24, 20, 14),
    smooth: true,
    fill: "#b9b4c4",
    stock: "coton",
    lift: 5,
    jmp: 0,
    tin: tTrou - 0.08,
    from: [60, -30, 0],
    snd: "pop",
  });
  // « chaud ! »
  aie(PX, BAS - 20, tChaud, { n: 5, R: 80, r: 13, dur: 0.7 });
  sfx(t0, "pompe", 0.36);
  sfx(tChaud - 0.05, "gresille", 0.34);
  // ---------- la caméra ----------
  S.cam = camKeys([
    [P0 - 0.3, { x: 800, y: 560, z: 1.0 }],
    [tBouche - 0.3, { x: 820, y: 570, z: 1.06 }, "lin"],
    [tTrou, { x: PX + 150, y: 740, z: 1.7 }, "io"],
    [t0 - 0.1, { x: PX + 140, y: 735, z: 1.76 }, "lin"],
    [t0 + 0.5, { x: PX - 20, y: 700, z: 1.9 }, "io"],
    [tBout - 0.2, { x: PX - 10, y: 720, z: 2.0 }, "lin"],
    [tChaud, { x: PX + 70, y: 806, z: 2.45 }, "io"],
    [P1 + 0.3, { x: PX + 80, y: 808, z: 2.55 }, "lin"],
  ]);
  S.ones = (t) => t > t0 - 0.2 && t < t0 + NB * COUP + 0.4;
}
