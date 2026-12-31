/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor K : là-haut, dans le cerveau. Une forêt de neurones reliés entre eux, où passent des signaux.
//       1) on recule : il y en a partout ; le compteur file jusqu'à 86 milliards
//       2) « chacun est relié à des milliers d'autres » : un neurone s'allume, ses liens partent dans tous les sens
//       3) deux voisins travaillent ensemble : leur lien grossit =====
{
  const S = set(
    "K",
    [
      ["sky", 0.08],
      ["far", 0.35, 2.5],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.2 },
  );
  const K0 = COUPE.FORET,
    K1 = COUPE.COMPTE,
    tQuatre = cue("f-1", "quatre"),
    tMilliards = cue("f-1", "milliards"),
    tNeurones = cue("f-1", "neurones"),
    tF2 = lineStart("f-2"),
    tMilliards2 = cue("f-2", "milliards"),
    L0 = COUPE.RELIE,
    tRelie = cue("f-3", "relié"),
    tMilliers = cue("f-3", "milliers"),
    H0 = T("h"),
    tApprends = cue("h-1", "apprends"),
    tDedans = cue("h-1", "dedans"),
    tTravaillent = cue("h-2", "travaillent"),
    tEnsemble = cue("h-2", "ensemble"),
    tRenforcent = cue("h-2", "renforcent"),
    tLiens = cue("h-2", "liens"),
    K2 = COUPE.PRE;
  fondCorps(-2600, 4600, { n: 16, m: 50, y0: -1500, y1: 2500, front: false });
  // ---------- les neurones : une grille bousculée, de toutes les teintes ----------
  const TEINTES = [
    [NEUR, NEUR2],
    ["#f6d0a0", "#e0a86a"],
    ["#f2b6c4", "#d98aa0"],
    ["#d9c2f0", "#b79ad9"],
    [RECV, RECV2],
    ["#f9e3a0", "#e0c066"],
  ];
  const NEUS = [];
  const GX = 520,
    GY = 430;
  for (let j = -3; j <= 3; j++)
    for (let i = -4; i <= 6; i++) {
      const k = (j + 3) * 11 + (i + 4),
        x = 960 + i * GX + (j % 2 ? GX / 2 : 0) + 150 * (rnd(k * 3 + 1) - 0.5),
        y = 540 + j * GY + 130 * (rnd(k * 7 + 2) - 0.5);
      NEUS.push({ x, y, r: 62 + 30 * rnd(k * 5), k, i, j });
    }
  // les trois vedettes : le héros (au milieu) et deux voisins qui apprennent à travailler ensemble
  const proche = (px, py) =>
    NEUS.reduce((a, b) =>
      Math.hypot(b.x - px, b.y - py) < Math.hypot(a.x - px, a.y - py) ? b : a,
    );
  const HERO = proche(960, 540),
    NA = proche(1560, 760),
    NB = proche(2100, 620);
  HERO.r = 104;
  NA.r = 96;
  NB.r = 96;
  // les liens : chaque neurone est relié à ses voisins de droite et du dessous
  const LIENS = [];
  NEUS.forEach((a) => {
    NEUS.forEach((b) => {
      if (b.k <= a.k) return;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 640 && rnd(a.k * 31 + b.k) < 0.8) LIENS.push([a, b]);
    });
  });
  const estAB = (a, b) => (a === NA && b === NB) || (a === NB && b === NA);
  LIENS.forEach(([a, b], n) => {
    if (estAB(a, b)) return;
    const mid = [(a.x + b.x) / 2 + 50 * (rnd(n) - 0.5), (a.y + b.y) / 2 + 50 * (rnd(n * 3) - 0.5)];
    P({
      pts: strip(curve([[a.x, a.y], mid, [b.x, b.y]], 6), 12, 12),
      fill: "#c9a8c0",
      stock: "none",
      lift: 1,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.75,
    });
  });
  // les signaux qui passent sur les liens, en boucle
  LIENS.forEach(([a, b], n) => {
    if (n % 2 || estAB(a, b)) return;
    const per = 1.6 + 1.8 * rnd(n * 5),
      ph = rnd(n * 11) * per,
      sens = rnd(n * 13) < 0.5;
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: JAUNE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => (((t + ph) % per) + per) % per < per * 0.45,
      anim: (t) => {
        let u = ((((t + ph) % per) + per) % per) / (per * 0.45);
        if (sens) u = 1 - u;
        return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) };
      },
    });
  });
  // « chacun est relié à des milliers d'autres » : les liens du héros s'allument l'un après l'autre, loin dans tous les sens
  const RAYONS = NEUS.filter((b) => b !== HERO)
    .map((b) => ({ b, d: Math.hypot(b.x - HERO.x, b.y - HERO.y) }))
    .filter((e) => e.d < 1900)
    .sort((p, q) => p.d - q.d);
  RAYONS.forEach(({ b, d }, n) => {
    const t0 = tRelie - 0.2 + (n / RAYONS.length) * 1.7;
    P({
      pts: strip(
        curve(
          [
            [HERO.x, HERO.y],
            [
              (HERO.x + b.x) / 2 + 80 * (rnd(n * 3) - 0.5),
              (HERO.y + b.y) / 2 + 80 * (rnd(n * 7) - 0.5),
            ],
            [b.x, b.y],
          ],
          6,
        ),
        14,
        8,
      ),
      fill: JAUNE,
      stock: "none",
      lift: 2,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      show: (t) => t > t0 && t < H0 - 0.3,
      anim: (t) => ({ a: 0.55 + 0.45 * Math.sin(t * 6 + n) }),
    });
    if (n % 6 === 0) sfx(t0, "tic", 0.18);
  });
  // le lien entre les deux voisins : mince, puis plus gros, puis très gros (trois formes de rechange)
  const force = (t) => (t < tEnsemble ? 0 : t < tRenforcent + 0.25 ? 1 : 2);
  [14, 34, 62].forEach((w, k) =>
    P({
      pts: strip(
        curve(
          [
            [NA.x, NA.y],
            [(NA.x + NB.x) / 2, (NA.y + NB.y) / 2 - 50],
            [NB.x, NB.y],
          ],
          8,
        ),
        w,
        w,
      ),
      fill: k ? "#ffd98a" : "#c9a8c0",
      stock: "sugar",
      lift: 2 + k,
      jmp: 0,
      flow: true,
      show: (t) => force(t) === k,
      anim: (t) => ({
        s: 1 + 0.04 * Math.max(0, wob(t, k === 1 ? tEnsemble : tRenforcent + 0.25, 3, 5)),
      }),
    }),
  );
  sfx(tEnsemble, "pop", 0.3);
  sfx(tRenforcent + 0.25, "pop-gros", 0.3);
  // les étincelles qui font l'aller-retour entre les deux voisins
  const AB = chemin(
    [
      [NA.x, NA.y],
      [(NA.x + NB.x) / 2, (NA.y + NB.y) / 2 - 50],
      [NB.x, NB.y],
    ],
    8,
  );
  for (let k = 0; k < 2; k++)
    etincelle(
      (t) => {
        if (t < tTravaillent - 0.3 || t > K2 + 0.5) return null;
        const u = 0.5 - 0.5 * Math.cos((t - tTravaillent) * 5 + k * Math.PI),
          p = AB(u);
        return [p[0], p[1], 1];
      },
      { r: 24, yeux: true },
    );
  for (let k = 0; k < 6; k++) sfx(tTravaillent - 0.2 + k * 0.6, "zap", 0.14);
  // ---------- les neurones eux-mêmes (posés après les liens) ----------
  NEUS.forEach((n) => {
    const vedette = n === HERO || n === NA || n === NB,
      [c1, c2] =
        n === HERO
          ? [NEUR, NEUR2]
          : n === NA
            ? ["#f6d0a0", "#e0a86a"]
            : n === NB
              ? [RECV, RECV2]
              : TEINTES[n.k % TEINTES.length],
      ang = rnd(n.k * 17) * 360;
    neurone(n.x, n.y, {
      r: n.r,
      fill: c1,
      fill2: c2,
      seed: n.k * 1.37,
      yeux: vedette || n.k % 5 === 0,
      fourches: vedette,
      branches: vedette
        ? [0, 1, 2, 3, 4, 5, 6].map((i) => [
            ang + i * 51 + 14 * rnd(n.k + i),
            n.r * (2.0 + 0.8 * rnd(n.k * 3 + i)),
          ])
        : [0, 1, 2, 3].map((i) => [
            ang + i * 90 + 24 * rnd(n.k + i),
            n.r * (2.2 + 1.0 * rnd(n.k * 3 + i)),
          ]),
      visage: (t) =>
        n === HERO
          ? t > tRelie - 0.2 && t < H0
            ? 3
            : t > tMilliards2 - 0.2 && t < tMilliards2 + 1
              ? 1
              : 0
          : n === NA || n === NB
            ? t > tEnsemble
              ? 3
              : 0
            : 0,
      regard: (t) =>
        n === NA
          ? [0.8, -0.2]
          : n === NB
            ? [-0.8, 0.2]
            : [0.6 * Math.sin(t * 0.8 + n.k), 0.3 * Math.cos(t * 0.6 + n.k)],
      anim: (t) => ({
        s:
          1 +
          0.02 * Math.sin(t * 1.6 + n.k) +
          (n === HERO ? 0.12 * Math.max(0, wob(t, tRelie - 0.2, 3, 4)) : 0) +
          (n === NA || n === NB
            ? 0.07 * Math.abs(Math.sin((t - tTravaillent) * 5)) * (t > tTravaillent - 0.3 ? 1 : 0)
            : 0),
      }),
    });
  });
  // le halo du héros quand il s'allume
  lueur(HERO.x, HERO.y, 520, 520, "#fff09a", {
    a: 0.8,
    flow: true,
    show: (t) => t > tRelie - 0.25 && t < H0 - 0.3,
    anim: (t) => ({ s: 0.8 + 0.25 * Math.abs(Math.sin(t * 5)) }),
  });
  sfx(tRelie - 0.2, "chime", 0.3);
  // ---------- le compteur : 86 milliards ----------
  const compte = (t) => 86e9 * EASES.in(lin(t, tQuatre - 0.5, tMilliards + 0.35));
  P({
    layer: "hud",
    pts: rrect(250, 800, 1420, 200, 36, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tQuatre - 0.6,
    tout: K1 - 0.05,
    from: [0, 120, 0],
    to: [0, 120, 0],
    snd: "pop",
  });
  compteur(296, 828, 11, compte, {
    layer: "hud",
    w: 98,
    h: 144,
    gap: 8,
    sep: 30,
    fill: "#fff6e0",
    jmp: 0.3,
    pad: false,
    g: { tin: tQuatre - 0.5, tout: K1 - 0.05, res: 1 },
  });
  sfx(tQuatre - 0.5, "compteur", 0.24);
  sfx(tMilliards + 0.35, "chime", 0.34);
  signe(0, 0, "?", {
    tin: tApprends,
    tout: tTravaillent - 0.2,
    anim: (t) => ({
      x: (NA.x + NB.x) / 2,
      y: (NA.y + NB.y) / 2 - 260 - 8 * Math.abs(Math.sin(t * 2.2)),
      r: 7 * Math.sin(t * 3),
    }),
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // on part de près, on recule : il y en a partout
    [K0 - 0.3, { x: HERO.x + 60, y: HERO.y, z: 1.9 }],
    [tQuatre - 0.3, { x: HERO.x + 60, y: HERO.y + 20, z: 1.6 }, "lin"],
    [tMilliards + 0.4, { x: 1100, y: 620, z: 0.48 }, "io"],
    [tF2, { x: 1110, y: 620, z: 0.46 }, "lin"],
    [K1 + 0.3, { x: 1160, y: 640, z: 0.42 }, "lin"],
    // le héros et tous ses liens
    [L0 - 0.3, { x: HERO.x, y: HERO.y, z: 1.7 }, "hold"],
    [tRelie - 0.2, { x: HERO.x, y: HERO.y, z: 1.8 }, "lin"],
    [tMilliers + 0.6, { x: HERO.x + 80, y: HERO.y + 40, z: 0.44 }, "io"],
    [H0, { x: HERO.x + 100, y: HERO.y + 40, z: 0.42 }, "lin"],
    // les deux voisins
    [tApprends + 0.4, { x: (NA.x + NB.x) / 2, y: (NA.y + NB.y) / 2 - 20, z: 1.15 }, "io"],
    [tTravaillent, { x: (NA.x + NB.x) / 2, y: (NA.y + NB.y) / 2 - 20, z: 1.25 }, "lin"],
    [tRenforcent + 0.3, { x: (NA.x + NB.x) / 2, y: (NA.y + NB.y) / 2 - 30, z: 1.5 }, "io"],
    [K2 + 0.3, { x: (NA.x + NB.x) / 2, y: (NA.y + NB.y) / 2 - 30, z: 1.6 }, "lin"],
  ]);
  S.jump = jumpAt([
    [tMilliards + 0.35, 0.5],
    [tRenforcent + 0.25, 0.4],
  ]);
  S.ones = (t) => t > tTravaillent - 0.3 && t < K2 + 0.5;
}
