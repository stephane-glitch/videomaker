/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor V : la vitesse. 1) Le grain fonce : il double un avion, puis une fusée, comme s'ils étaient à l'arrêt.
//       2) La carte de France : de Paris à Marseille, le temps de compter jusqu'à dix. =====
{
  const S = set(
    "V",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const V0 = COUPE.VITESSE,
    tFoncait = cue("c-1", "fonçait"),
    tFilent = cue("c-1", "filent"),
    tSoixante = cue("c-1", "soixante"),
    tSeconde = cue("c-1", "seconde"),
    C0 = COUPE.CARTE,
    tParis = cue("c-1", "Paris"),
    tMarseille = cue("c-1", "Marseille"),
    tDix = cue("c-1", "dix", 1),
    V1 = COUPE.ALLUMETTE;
  // ---------- le fond : la nuit, les étoiles ----------
  P({
    layer: "sky",
    pts: rect(-600, -400, 6400, 1900),
    fill: "#0e1230",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(700, 900, 1600, 700, "#3a4a9a", { layer: "sky", a: 0.45 });
  semis(-300, -200, 2300, 1300, 70, { layer: "sky", r: 8, seed: 9 });
  // ================= 1) le grain fonce =================
  // les traits de vitesse (tout défile vers la gauche)
  traitsVitesse(-200, 40, 2200, 1040, 34, 2600, { len: 420, show: (t) => t < C0 });
  // l'avion : le grain le double à « fonçait »
  avion(0, 300, {
    s: 1.25,
    show: (t) => t < C0,
    anim: (t) => ({ x: 2300 - 1900 * (t - (tFoncait - 0.75)), y: 6 * Math.sin(t * 5), r: -2 }),
  });
  // la fusée (couchée) : il la double à « filent »
  fusee(0, 800, {
    s: 0.8,
    show: (t) => t < C0,
    feu: () => 1,
    anim: (t) => ({
      x: 2400 - 1500 * (t - (tFilent - 0.9)),
      y: 800 + 5 * Math.sin(t * 6) - 800,
      r: 90,
    }),
  });
  sfx(tFoncait - 0.2, "whoosh", 0.3);
  sfx(tFilent - 0.25, "whoosh", 0.3);
  // le grain : au milieu, décidé ; il tremble de vitesse, une traînée derrière lui
  const GX = 860,
    GY = 560;
  P({
    pts: [
      [GX - 760, GY],
      [GX - 30, GY - 70],
      [GX - 30, GY + 70],
    ],
    fill: "#fff0a0",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    alpha: 0.8,
    pivot: [GX, GY],
    flow: true,
    show: (t) => t < C0,
    anim: (t) => ({ sx: 0.9 + 0.1 * Math.sin(t * 31), sy: 0.9 + 0.1 * Math.sin(t * 23) }),
  });
  lueur(GX, GY, 330, 330, "#fff0b0", { a: 0.5, show: (t) => t < C0 });
  grain(GX, GY, 130, {
    show: (t) => t < C0,
    visage: () => 1,
    regard: 0.9,
    anim: (t) => ({
      x: 5 * Math.sin(t * 47) + 60 * E(t, V0, V0 + 0.5) - 60,
      y: 5 * Math.sin(t * 39) + 14 * Math.sin(t * 3),
      r: 4 * Math.sin(t * 5),
    }),
  });
  // la carte : « 70 km par seconde »
  carte(960, 930, "70 km par seconde", {
    layer: "hud",
    fs: 84,
    res: 1,
    tin: tSoixante - 0.1,
    tout: C0,
    from: [0, 90, -6],
  });
  // ================= 2) la carte de France =================
  const MX = 3200, // le coin haut gauche de la carte
    MY = 40,
    K = 1.0,
    m = (x, y) => [MX + x * K, MY + y * K],
    PARIS = m(540, 250),
    MARS = m(760, 800);
  // la mer
  P({
    pts: rect(MX - 700, MY - 200, 2400, 1500),
    fill: "#3d7fb8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 40 },
        (_, k) =>
          `<path d="M${f1(w * rnd(k * 3 + 1))} ${f1(h * rnd(k * 5 + 2))}q14 -10 28 0t28 0" stroke="#8fc3e8" stroke-width="5" fill="none" opacity=".6"/>`,
      ).join(""),
  });
  // les pays voisins (plus pâles), puis la France
  P({
    pts: [
      m(560, -260),
      m(1500, -260),
      m(1500, 900),
      m(930, 760),
      m(880, 640),
      m(900, 560),
      m(850, 500),
      m(900, 380),
      m(940, 200),
      m(800, 150),
      m(700, 110),
      m(600, 60),
      m(520, 40),
    ],
    fill: "#c9cfae",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: [
      m(290, 790),
      m(400, 830),
      m(520, 860),
      m(600, 870),
      m(640, 1300),
      m(-200, 1300),
      m(-200, 820),
      m(100, 780),
    ],
    fill: "#c9cfae",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: [m(100, -260), m(520, -260), m(470, -40), m(330, 60), m(60, 80), m(30, -100)],
    smooth: true,
    fill: "#c9cfae",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: [
      m(520, 40),
      m(470, 60),
      m(420, 150),
      m(380, 172),
      m(300, 150),
      m(312, 226),
      m(250, 250),
      m(90, 262),
      m(84, 300),
      m(120, 334),
      m(220, 372),
      m(262, 424),
      m(300, 520),
      m(312, 600),
      m(298, 690),
      m(290, 790),
      m(400, 830),
      m(520, 860),
      m(600, 870),
      m(622, 804),
      m(684, 772),
      m(760, 804),
      m(812, 822),
      m(900, 772),
      m(912, 740),
      m(880, 640),
      m(900, 560),
      m(850, 500),
      m(862, 430),
      m(900, 380),
      m(930, 250),
      m(940, 200),
      m(800, 150),
      m(700, 110),
      m(600, 60),
    ],
    smooth: true,
    fill: "#8fc46a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      // les montagnes (Alpes, Pyrénées, Massif central), les fleuves
      [
        [0.86, 0.66],
        [0.89, 0.6],
        [0.84, 0.72],
        [0.4, 0.93],
        [0.5, 0.95],
        [0.3, 0.9],
        [0.58, 0.62],
        [0.54, 0.68],
      ]
        .map(
          ([u, v]) =>
            `<path d="M${f1(w * u - 22)} ${f1(h * v + 16)}l22 -34l22 34Z" fill="#6f9a5a"/><path d="M${f1(w * u - 8)} ${f1(h * v - 6)}l8 -12l8 12Z" fill="#fff"/>`,
        )
        .join("") +
      `<path d="M${w * 0.5} ${h * 0.27}q${-w * 0.1} ${-h * 0.03} ${-w * 0.2} ${-h * 0.1}" stroke="#5aa0d8" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      `<path d="M${w * 0.66} ${h * 0.5}q${-w * 0.2} ${-h * 0.06} ${-w * 0.42} ${-h * 0.04}" stroke="#5aa0d8" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      `<path d="M${w * 0.76} ${h * 0.5}q${w * 0.04} ${h * 0.2} ${-w * 0.01} ${h * 0.4}" stroke="#5aa0d8" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  });
  // la Corse
  P({
    pts: blob(...m(985, 900), 30, 62, 10, 3, 0.12),
    smooth: true,
    fill: "#8fc46a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // un petit voilier, au large de Marseille
  group(
    {
      pivot: m(700, 930),
      flow: true,
      anim: (t) => ({ r: 7 * Math.sin(t * 2.4), y: 5 * Math.sin(t * 3) }),
    },
    () => {
      P({
        pts: [m(660, 930), m(740, 930), m(724, 954), m(676, 954)],
        fill: "#e0473a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: [m(700, 924), m(700, 856), m(742, 924)],
        fill: "#fffdf6",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  // les deux villes : une tour pour Paris, un phare pour Marseille, leur nom sur une carte
  const ville = (p, nom, dx, dy, t0) => {
    P({
      pts: oval(p[0], p[1], 22, 22, 16),
      smooth: true,
      fill: "#fffdf6",
      stock: "sugar",
      lift: 7,
      jmp: 0,
    });
    P({
      pts: oval(p[0], p[1], 12, 12, 12),
      smooth: true,
      fill: ROUGE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: p,
      flow: true,
      anim: (t) => ({ s: 1 + 1.2 * Math.max(0, wob(t, t0, 3, 5)) }),
    });
    carte(p[0] + dx, p[1] + dy, nom, {
      fs: 58,
      tin: t0 - 0.1,
      plain: true,
      rot: dx > 0 ? 3 : -3,
      snd: "pop",
    });
  };
  // la tour (Paris)
  P({
    pts: [
      [PARIS[0] - 30, PARIS[1] - 22],
      [PARIS[0] - 7, PARIS[1] - 150],
      [PARIS[0] + 7, PARIS[1] - 150],
      [PARIS[0] + 30, PARIS[1] - 22],
      [PARIS[0] + 14, PARIS[1] - 22],
      [PARIS[0], PARIS[1] - 70],
      [PARIS[0] - 14, PARIS[1] - 22],
    ],
    fill: "#5a4a42",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  ville(PARIS, "Paris", -190, -30, tParis);
  ville(MARS, "Marseille", -250, 40, tMarseille);
  // le trait du grain : de Paris à Marseille
  const u = (t) => lin(t, tParis + 0.35, tDix + 0.15),
    dx = MARS[0] - PARIS[0],
    dy = MARS[1] - PARIS[1],
    L = Math.hypot(dx, dy),
    ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  P({
    pts: [
      [PARIS[0], PARIS[1] - 7],
      [PARIS[0] + L, PARIS[1] - 13],
      [PARIS[0] + L, PARIS[1] + 13],
      [PARIS[0], PARIS[1] + 7],
    ],
    fill: "#fff3a0",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    rot: ang,
    pivot: PARIS,
    flow: true,
    show: (t) => t > tParis + 0.35,
    anim: (t) => ({ sx: Math.max(0.001, u(t)), a: 0.9 }),
  });
  group(
    {
      pivot: PARIS,
      flow: true,
      show: (t) => t > tParis + 0.3,
      anim: (t) => ({
        x: dx * u(t),
        y: dy * u(t),
        s: 1 + 0.5 * Math.max(0, wob(t, tDix + 0.15, 3, 5)),
      }),
    },
    () => {
      lueur(PARIS[0], PARIS[1], 120, 120, "#fff6c8", { a: 0.95 });
      grain(PARIS[0], PARIS[1], 34, { visage: (t) => (t > tDix + 0.15 ? 3 : 1), lift: 5 });
    },
  );
  aie(MARS[0], MARS[1] - 20, tDix + 0.15, { n: 7, R: 170, r: 22 });
  sfx(tParis + 0.35, "whoosh", 0.34);
  sfx(tDix + 0.15, "chime", 0.36);
  // le chronomètre : il compte jusqu'à dix
  const chrono = (t) => Math.round(10 * u(t));
  P({
    layer: "hud",
    pts: oval(1560, 300, 210, 210, 30),
    smooth: true,
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    show: (t) => t >= C0,
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 16}" fill="none" stroke="${ROUGE}" stroke-width="14"/>` +
      `<text x="${w / 2}" y="${h * 0.86}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">secondes</text>`,
  });
  P({
    layer: "hud",
    pts: rrect(1530, 62, 60, 44, 10, 3),
    fill: ROUGE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    show: (t) => t >= C0,
  });
  compteur(1452, 204, 2, chrono, {
    layer: "hud",
    w: 100,
    h: 150,
    gap: 10,
    fill: "#fff6e0",
    pad: false,
    g: { tin: C0, res: 1, from: [0, 0, 0] },
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    [V0 - 0.3, { x: 900, y: 540, z: 1.1 }],
    [tSoixante, { x: 960, y: 540, z: 1.0 }, "io"],
    [C0 - 0.02, { x: 975, y: 540, z: 1.03 }, "lin"],
    [C0, { x: MX + 600, y: MY + 450, z: 0.98 }, "hold"],
    [tParis + 0.3, { x: MX + 610, y: MY + 460, z: 1.0 }, "lin"],
    [tDix + 0.2, { x: MX + 640, y: MY + 500, z: 1.06 }, "io"],
    [V1 + 0.3, { x: MX + 650, y: MY + 510, z: 1.1 }, "lin"],
  ]);
  S.ones = (t) => t < C0 || (t > tParis + 0.2 && t < tDix + 0.6);
}
