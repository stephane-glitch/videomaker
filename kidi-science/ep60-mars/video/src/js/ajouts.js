/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 60, refonte du 28/12/2026 : les décors ajoutés
// (Mars est rouillée, les canaux des Martiens, les tubes qui attendent, le petit hélicoptère)
const txt60 = (w, h, t, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
const carte60 = (x, y, w, h, t, o = {}) =>
  P({
    pts: rect(x, y, w, h, 3, 3),
    fill: o.fill || "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...o,
    over: (W, H) => txt60(W, H, t, o.fs ?? 44, o.ink || INK),
  });
const signe60 = (x, y, r, s, o = {}) =>
  P({
    pts: oval(x, y, r, r, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) => txt60(w, h, s, r * 1.4, o.ink || INK),
  });
// la nuit étoilée
const nuit60 = (x0 = -600, w = 3200, fill = "#1d2240") =>
  P({
    pts: rect(x0, -700, w, 2500),
    fill,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (W, H) =>
      Array.from(
        { length: 90 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * W)}" cy="${f1(rnd(i * 7 + 2) * H)}" r="${2 + (i % 3) * 1.5}" fill="#fff6d0" opacity="${0.5 + 0.5 * rnd(i)}"/>`,
      ).join(""),
  });
// le sol de Mars : le ciel orangé, les dunes au loin, la plaine et ses cailloux
function solMars60(x0 = -600, w = 3200, gy = 760) {
  P({
    pts: rect(x0, -700, w, 2500),
    fill: "#e2ae84",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(x0 + w * 0.7, 160, 800, 500, "#fff0d0", { a: 0.5 });
  P({
    pts: band(x0, x0 + w, gy - 150, gy + 30, 5, 60, 240),
    fill: "#d08a5a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 20, gy + 900, 9, 12, 130),
    fill: "#c96a3e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: 46 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * W)}" cy="${f1(60 + rnd(i * 5 + 3) * 420)}" rx="${12 + (i % 4) * 8}" ry="${8 + (i % 3) * 5}" fill="#a04e2a" opacity=".8"/>`,
      ).join(""),
  });
}
// ===== Décor R : pourquoi Mars est rouge ? Elle est rouillée =====
{
  const S = set("R", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    R0 = C.RX1,
    tRouge = cue("r-1", "rouge"),
    tRouillee = cue("r-2", "rouillée"),
    tPouss = cue("r-2", "poussière"),
    tFer = cue("r-2", "fer"),
    tClou = cue("r-2", "clou"),
    tPluie = cue("r-2", "pluie"),
    MX = 560,
    MY = 540,
    rouille = (t) => E(t, tClou, tPluie + 0.8);
  nuit60();
  planeteMars(MX, MY, 310, { spin: 26, anim: (t) => ({ s: 1 + 0.06 * wob(t, tRouillee, 4, 6) }) });
  signe60(MX + 330, MY - 300, 70, "?", { tin: tRouge - 0.2, tout: tRouillee - 0.1 });
  onomato("ROUILLÉE !", tRouillee, 930, 110, { size: 100, dur: 1.3 });
  // la poussière pleine de fer : des grains rouges qui tournent autour de la planète
  for (let i = 0; i < 14; i++)
    P({
      pts: oval(0, 0, 9 + (i % 3) * 4, 9 + (i % 3) * 4, 10),
      smooth: true,
      fill: i % 2 ? "#b5532a" : "#d06a3a",
      stock: "none",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tPouss - 0.2 + i * 0.03,
      anim: (t) => {
        const a = t * (0.9 + 0.1 * (i % 4)) + i * 0.45;
        return {
          x: MX + Math.cos(a) * (350 + (i % 3) * 22),
          y: MY + Math.sin(a) * (150 + (i % 4) * 16),
          a: Math.sin(a) > -0.2 ? 1 : 0.25,
        };
      },
    });
  // la carte du vieux clou, oublié sous la pluie
  const KX = 1380,
    KY = 560,
    g = { tin: tClou - 0.6, from: [700, 0, 8], jmp: 0 };
  P({
    ...g,
    pts: rect(KX - 380, KY - 320, 760, 640, 3, 4),
    fill: "#bfe0ee",
    stock: "sugar",
    lift: 8,
    rot: 3,
    snd: "whoosh",
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.72}" width="${w}" height="${h * 0.28}" fill="#7fbf4e"/>`,
  });
  // le nuage et la pluie
  P({
    ...g,
    snd: false,
    pts: blob(KX - 40, KY - 230, 240, 70, 12, 3, 0.14),
    smooth: true,
    fill: "#8f9aa8",
    stock: "coton",
    lift: 3,
    flow: true,
    anim: (t) => ({ x: 14 * Math.sin(t * 1.2) }),
  });
  for (let i = 0; i < 9; i++)
    P({
      pts: gouttePts(0, 0, 12),
      smooth: true,
      fill: "#4aa8e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tClou - 0.1,
      anim: (t) => {
        const u = modulo(t * 1.3 + i / 9, 1);
        return {
          x: KX - 240 + i * 52 + 10 * Math.sin(i),
          y: KY - 170 + 330 * u,
          a: 1 - E(u, 0.85, 1),
        };
      },
    });
  // le clou : gris, puis tout rouillé
  const clou = [
    [KX - 250, KY + 110],
    [KX - 250, KY + 50],
    [KX - 210, KY + 50],
    [KX - 210, KY + 68],
    [KX + 210, KY + 74],
    [KX + 270, KY + 82],
    [KX + 210, KY + 90],
    [KX - 210, KY + 94],
    [KX - 210, KY + 110],
  ];
  for (const k of [0, 1])
    P({
      ...g,
      snd: false,
      pts: clou,
      fill: k ? "#b5532a" : "#aab3bc",
      stock: k ? "roche" : "sugar",
      lift: k ? 0 : 4,
      rot: -6,
      pivot: [KX, KY + 80],
      flow: true,
      show: (t) => !k || t > tClou,
      anim: (t) => ({ a: k ? rouille(t) : 1 }),
    });
  for (let k = 0; k < 4; k++) sfx(tClou + k * 0.3, "goutte", 0.2);
  sfx(tPluie + 0.3, "chime", 0.3);
  carte60(KX - 170, KY + 200, 340, 76, "DE LA ROUILLE", {
    ...g,
    snd: false,
    tin: tPluie,
    from: [0, 100, 0],
    fs: 40,
  });
  S.cam = camKeys([
    [R0 - 0.2, { x: 760, y: 540, z: 1.25 }],
    [tRouillee, { x: 740, y: 540, z: 1.32 }, "lin"],
    [tPouss, { x: 640, y: 560, z: 1.5 }, "io"],
    [tFer + 0.2, { x: 630, y: 560, z: 1.56 }, "lin"],
    [tClou, { x: 1040, y: 540, z: 1.0 }, "io"],
    [tPluie, { x: 1060, y: 540, z: 1.04 }, "lin"],
    [tPluie + 0.5, { x: 1300, y: 560, z: 1.3 }, "io"],
    [C.KX1 + 0.3, { x: 1310, y: 560, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor K : les canaux de Mars (zone 1 : l'observatoire, vers 1900 ; zone 2 : ce que l'on imaginait) =====
{
  const S = set(
    "K",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    K0 = C.KX1,
    tGens = cue("k-1", "gens"),
    tMart1 = cue("k-1", "Martiens"),
    tCent = cue("k-2", "cent"),
    tAstro = cue("k-2", "astronomes"),
    tLignes = cue("k-2", "lignes"),
    tCanaux = cue("k-2", "canaux"),
    tCreuses = cue("k-2", "creusés"),
    tIllusion = cue("k-2", "illusion"),
    Z2 = tCanaux - 0.5, // on passe à ce que l'on imaginait
    Z3 = tIllusion - 0.75, // retour à l'observatoire
    X2 = 3400,
    OX = 1380, // ce que l'astronome voit
    OY = 470,
    imag = (t) => t >= Z2 && t < Z3;
  // ---------- zone 1 : l'observatoire ----------
  P({
    pts: rect(-600, -700, 3100, 2500),
    fill: "#3a2f4a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // la fente de la coupole, ouverte sur le ciel
  P({
    pts: rect(520, -700, 420, 1200, 2, 4),
    fill: "#1d2240",
    stock: "coton",
    lift: 2,
    jmp: 0,
    extra: (W, H) =>
      Array.from(
        { length: 30 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * W)}" cy="${f1(rnd(i * 7 + 2) * H)}" r="${2 + (i % 3)}" fill="#fff6d0"/>`,
      ).join("") + `<circle cx="${W * 0.6}" cy="${H * 0.52}" r="16" fill="#e0703a"/>`,
  });
  P({
    pts: rect(-600, 900, 3100, 800),
    fill: "#2a2036",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // la grande lunette de cuivre
  P({
    pts: strip(
      [
        [420, 800],
        [800, 330],
      ],
      110,
      150,
    ),
    fill: "#d4a640",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".15"/>`,
  });
  P({
    pts: strip(
      [
        [600, 600],
        [640, 920],
      ],
      50,
      90,
    ),
    fill: "#5a3a22",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({ pts: rect(520, 900, 250, 40, 2, 2), fill: "#5a3a22", stock: "kraft", lift: 5, jmp: 0 });
  savant(250, 1060, {
    s: 1.05,
    moustache: true,
    hair: "#d9d4c8",
    tie: "#7a2f2f",
    pose: (t) => ({
      aR: kf(t, [
        [tLignes - 0.3, 20],
        [tLignes, 120],
      ]),
      aL: 20,
      head: -8 + 3 * Math.sin(t * 2),
      brows: t > tLignes ? 1 : 0,
      eyes: t > tIllusion ? 2 : 0,
      mouth: t > tIllusion ? 1 : 0,
    }),
  });
  // ce qu'il voit dans la lunette : Mars, et des lignes bien droites… qui n'existent pas
  P({
    pts: oval(OX, OY, 400, 400, 44),
    smooth: true,
    fill: "#2e1c12",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: oval(OX, OY, 360, 360, 44),
    smooth: true,
    fill: "#10142a",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  P({
    pts: oval(OX, OY, 270, 270, 40),
    smooth: true,
    fill: "#e0703a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    flow: true,
    pivot: [OX, OY],
    anim: (t) => ({ r: 2 * Math.sin(t * 0.8) }),
    extra: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.4}" rx="${w * 0.16}" ry="${h * 0.1}" fill="#b5532a" opacity=".7"/><ellipse cx="${w * 0.66}" cy="${h * 0.62}" rx="${w * 0.14}" ry="${h * 0.09}" fill="#b5532a" opacity=".7"/><ellipse cx="${w * 0.5}" cy="${h * 0.06}" rx="${w * 0.16}" ry="${h * 0.06}" fill="#fbf8f0"/>`,
  });
  const LIG = [
    [-200, -100, 190, -60],
    [-180, 60, 200, 110],
    [-120, -180, -60, 190],
    [60, -200, 140, 180],
    [-210, 0, 60, -200],
    [-60, 190, 210, -20],
  ];
  LIG.forEach(([x0, y0, x1, y1], i) => {
    const tl = tLignes - 0.2 + i * 0.14,
      len = Math.hypot(x1 - x0, y1 - y0);
    P({
      pts: strip(
        [
          [OX + x0, OY + y0],
          [OX + x1, OY + y1],
        ],
        9,
      ),
      fill: "#5a2a1a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tl && t < tIllusion + 0.5,
      anim: (t) => ({ a: E(t, tl, tl + 0.2) * (1 - E(t, tIllusion - 0.1, tIllusion + 0.4)) }),
    });
    // la vérité : des taches éparpillées, que l'œil relie tout seul
    for (let k = 0; k < 5; k++) {
      const u = (k + 0.5) / 5 + (rnd(i * 5 + k) - 0.5) * 0.1,
        px = OX + lerp(x0, x1, u) + (rnd(i * 7 + k * 3) - 0.5) * 34,
        py = OY + lerp(y0, y1, u) + (rnd(i * 11 + k) - 0.5) * 34;
      P({
        pts: blob(px, py, 13 + (k % 3) * 5, 10 + (k % 2) * 5, 8, i + k, 0.2),
        smooth: true,
        fill: "#8a4226",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => t > tIllusion - 0.1,
        anim: (t) => ({ a: E(t, tIllusion - 0.1, tIllusion + 0.4) }),
      });
    }
    sfx(tl, "tic", 0.2);
  });
  verdict(OX + 300, OY - 300, false, { r: 90, tin: tIllusion + 0.1 });
  label(110, 90, "VERS 1900", { tin: tCent - 0.1, tout: tLignes - 0.2 });
  signe60(700, 250, 70, "?", { tin: tMart1 - 0.2, tout: tCent - 0.2 });
  // ---------- zone 2 : des Martiens qui creusent des canaux ----------
  solMars60(X2 - 600, 3200, 700);
  // les canaux : de longs rubans d'eau bien droits
  for (const [x0, y0, x1, y1] of [
    [X2 - 200, 1000, X2 + 1100, 720],
    [X2 + 700, 1100, X2 + 2200, 760],
  ])
    P({
      pts: strip(
        [
          [x0, y0],
          [x1, y1],
        ],
        120,
        50,
      ),
      fill: "#4aa8e0",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".12"/>`,
    });
  [
    [X2 + 620, 900, 1.5, 0],
    [X2 + 1250, 880, 1.3, 1.6],
    [X2 + 1640, 960, 1.6, 3.1],
  ].forEach(([x, y, s, ph], i) => {
    const pelle = (t) => 60 + 50 * Math.sin(t * 7 + ph);
    alienVert(x, y, {
      s,
      bras: (t, d) => (d > 0 ? pelle(t) : 30),
      yeux: (t) => (t > tCreuses + 0.6 && i === 1 ? 1 : 0),
      anim: (t) => ({ y: -10 * Math.abs(Math.sin(t * 7 + ph)) }),
    });
    // la pelle
    P({
      pts: rect(x + 70 * s, y - 250 * s, 14 * s, 170 * s),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 3,
      jmp: 0,
      pivot: [x + 60 * s, y - 150 * s],
      flow: true,
      anim: (t) => ({ r: -40 + 0.6 * pelle(t), y: -10 * Math.abs(Math.sin(t * 7 + ph)) }),
      extra: (w, h) =>
        `<rect x="${-w}" y="${h - 46 * s}" width="${w * 3}" height="${46 * s}" rx="8" fill="#aab3bc"/>`,
    });
    // les mottes de terre qui volent
    for (let k = 0; k < 3; k++)
      P({
        pts: blob(0, 0, 18, 14, 8, k + i, 0.2),
        smooth: true,
        fill: "#a04e2a",
        stock: "roche",
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => {
          const u = modulo(t * 1.1 + ph * 0.3 + k / 3, 1);
          return {
            x: x + 120 * s + 160 * u,
            y: y - 60 * s - 220 * Math.sin(Math.PI * u),
            r: 300 * u,
            a: 1 - E(u, 0.8, 1),
          };
        },
      });
  });
  for (let k = 0; k < 6; k++) sfx(Z2 + 0.2 + k * 0.45, "gratte", 0.2);
  // le cadre de nuages : seulement pendant ce que l'on imaginait
  for (let i = 0; i < 26; i++) {
    const per = (i / 26) * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer: "hud",
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      show: imag,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
  S.cam = camKeys([
    [K0 - 0.2, { x: 700, y: 560, z: 1.3 }],
    [tMart1, { x: 720, y: 540, z: 1.36 }, "lin"],
    [tCent, { x: 960, y: 540, z: 1.0 }, "io"],
    [tLignes - 0.3, { x: 980, y: 540, z: 1.04 }, "lin"],
    [tLignes + 0.2, { x: OX - 40, y: OY + 10, z: 1.5 }, "io"],
    [Z2 - 0.02, { x: OX - 40, y: OY + 10, z: 1.58 }, "lin"],
    [Z2, { x: X2 + 900, y: 600, z: 1.1 }, "hold"],
    [tCreuses + 0.3, { x: X2 + 1100, y: 620, z: 1.2 }, "lin"],
    [Z3 - 0.02, { x: X2 + 1200, y: 640, z: 1.3 }, "lin"],
    [Z3, { x: OX - 60, y: OY + 10, z: 1.3 }, "hold"],
    [tIllusion + 0.4, { x: OX - 60, y: OY + 10, z: 1.5 }, "io"],
    [C.BX2 + 0.3, { x: OX - 60, y: OY + 10, z: 1.56 }, "lin"],
  ]);
}
// ===== Décor W : les petits tubes attendent ; il faudra une autre fusée =====
{
  const S = set("W", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    W0 = C.TUB1,
    tTubes = cue("s-1", "tubes"),
    tRestent = cue("s-1", "restent"),
    tInstant = cue("s-2", "l'instant"),
    tFusee = cue("s-2", "fusée"),
    tVenir = cue("s-2", "venir"),
    tChercher = cue("s-2", "chercher"),
    GY = 760,
    FX = 1480,
    pose = (t) => E(t, tFusee - 0.3, tChercher + 0.2);
  solMars60();
  // les tubes, posés sur le sol
  [
    [420, 860, -8],
    [600, 900, 12],
    [790, 850, -3],
    [520, 960, 20],
    [860, 950, -14],
  ].forEach(([x, y, r], i) =>
    P({
      pts: rrect(x - 90, y - 18, 180, 36, 16, 4),
      fill: "#e8edf0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: r,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({
        y: -16 * wob(t, tTubes + i * 0.06, 4, 6),
        r: 3 * wob(t, tChercher + i * 0.05, 4, 6),
      }),
      extra: (w, h) =>
        `<rect x="0" y="0" width="${w * 0.2}" height="${h}" fill="#3a3a44"/><rect x="${w * 0.3}" y="${h * 0.3}" width="${w * 0.5}" height="${h * 0.4}" rx="6" fill="#c96a3e"/>`,
    }),
  );
  // un petit panneau planté à côté
  P({ pts: rect(986, 760, 14, 150), fill: "#8a5a2b", stock: "kraft", lift: 3, jmp: 0 });
  carte60(870, 690, 250, 84, "À EMPORTER", {
    tin: tRestent - 0.2,
    from: [0, -80, -8],
    snd: "pop",
    fs: 34,
    rot: -3,
  });
  // la poussière qui passe
  for (let i = 0; i < 5; i++)
    P({
      pts: rrect(0, 0, 300 - (i % 3) * 70, 12, 6, 2),
      fill: "#f0c8a0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.3 + i / 5, 1);
        return { x: -500 + 2900 * u, y: 600 + i * 70, a: 0.6 * Math.sin(Math.PI * u) };
      },
    });
  // l'autre fusée : elle descend se poser
  fusee(FX, GY + 60, {
    s: 1.5,
    feu: (t) => (t > tFusee - 0.4 && t < tChercher + 0.2 ? 1 : 0),
    show: (t) => t > tFusee - 0.4,
    anim: (t) => ({ y: -1200 * (1 - pose(t)) ** 2, r: 2 * Math.sin(t * 8) * (1 - pose(t)) }),
  });
  sfx(tFusee - 0.3, "feu", 0.3);
  signe60(FX + 260, 300, 80, "?", { tin: tChercher - 0.1 });
  sfx(tTubes, "tic", 0.3);
  S.cam = camKeys([
    [W0 - 0.2, { x: 700, y: 760, z: 1.6 }],
    [tRestent, { x: 720, y: 760, z: 1.66 }, "lin"],
    [tInstant, { x: 800, y: 700, z: 1.3 }, "io"],
    [tFusee - 0.4, { x: 820, y: 690, z: 1.34 }, "lin"],
    [tFusee + 0.2, { x: 1100, y: 520, z: 1.0 }, "io"],
    [C.SOL4 + 0.3, { x: 1120, y: 510, z: 1.06 }, "lin"],
  ]);
}
// ===== Décor H : le petit hélicoptère ; cinq vols prévus, soixante-douze réussis =====
{
  const S = set(
    "H",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    H0 = C.HX1,
    tHel = cue("h-1", "hélicoptère"),
    tDevait = cue("h-2", "devait"),
    tCinq = cue("h-2", "cinq"),
    tVole = cue("h-2", "Il", 1) + 0.3, // « Il a volé » (le mot « volé » se confond avec « voler »)
    tSoix = cue("h-2", "soixante"),
    tFois2 = cue("h-2", "fois", 1),
    GY = 780,
    vols = (t) =>
      t < tVole
        ? Math.round(5 * E(t, tDevait, tCinq + 0.1))
        : 5 + Math.round(67 * lin(t, tVole, tSoix + 0.45));
  solMars60(-600, 3200, GY);
  rover(430, GY + 150, {
    s: 1.0,
    tete: (t) => -14 + 8 * Math.sin(t * 1.4),
    regard: () => [3, -4],
    cligne: (t) => modulo(t, 2.4) < 0.12,
  });
  helico(0, 0, {
    s: 2.0,
    pales: () => 1,
    anim: (t) => {
      const a = (t - H0) * 1.5;
      return {
        x: 1180 + 330 * Math.sin(a) + 120 * E(t, tVole, tFois2),
        y: 430 + 110 * Math.sin(a * 2) - 60 * wob(t, tFois2, 3, 4),
        r: 9 * Math.cos(a),
      };
    },
  });
  // son ombre, au sol
  P({
    pts: oval(0, 0, 110, 22, 16),
    smooth: true,
    fill: "#7a3a20",
    alpha: 0.4,
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: 1180 + 330 * Math.sin((t - H0) * 1.5) + 120 * E(t, tVole, tFois2),
      y: GY + 150,
    }),
  });
  sfx(H0 + 0.1, "helico", 0.3);
  sfx(tVole, "helico", 0.3);
  signe60(1500, 230, 70, "?", { tin: tHel + 0.1, tout: tDevait });
  // le compteur de vols, fixe à l'écran
  const g = { tin: tDevait - 0.3, from: [0, -200, 0] };
  compteur(1420, 70, 2, vols, { layer: "hud", pad: false, g });
  carte60(1150, 86, 250, 84, "VOLS", {
    layer: "hud",
    ...g,
    snd: false,
    fs: 52,
    fill: "#3f7fb0",
    ink: "#fff",
  });
  carte60(1130, 200, 440, 70, "PRÉVUS : 5", {
    layer: "hud",
    tin: tCinq,
    tout: tSoix + 0.2,
    from: [0, -80, 0],
    snd: "pop",
    fs: 40,
  });
  sfx(tVole, "compteur", 0.3);
  for (const [dx, dy] of [
    [-120, 40],
    [140, 10],
    [0, 110],
  ])
    eclat(1480 + dx, 120 + dy, tSoix + 0.5, { n: 8, r: 110 });
  sfx(tSoix + 0.5, "chime", 0.36);
  S.cam = camKeys([
    [H0 - 0.2, { x: 1100, y: 480, z: 1.3 }],
    [tDevait, { x: 1080, y: 490, z: 1.2 }, "lin"],
    [tCinq + 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [tVole, { x: 960, y: 540, z: 1.03 }, "lin"],
    [tFois2, { x: 1040, y: 500, z: 1.14 }, "io"],
    [C.OC2 + 0.3, { x: 1050, y: 496, z: 1.18 }, "lin"],
  ]);
}
