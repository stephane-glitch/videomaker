/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 64, refonte du 28/12/2026 : les décors ajoutés
// (la pompe à vélo, le cube et les cinquante Terres, l'Égypte, Pasteur, les deux bouteilles)
const mur64 = (fill, x0 = -500, w = 2920) =>
  P({ pts: rect(x0, -700, w, 2500), fill, stock: "coton", lift: 0, pad: 0, jmp: 0, res: 0.5 });
const txt64 = (w, h, t, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
const carte64 = (x, y, w, h, t, o = {}) =>
  P({
    pts: rect(x, y, w, h, 3, 3),
    fill: o.fill || "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...o,
    over: (W, H) => txt64(W, H, t, o.fs ?? 44, o.ink || INK),
  });
const signe64 = (x, y, r, s, o = {}) =>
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
    over: (w, h) => txt64(w, h, s, r * 1.4, o.ink || INK),
  });
// une palme : feuille allongée qui part de (x, y), tournée de deg degrés
const feuillePalme = (x, y, len, deg) =>
  tourne(
    [
      [x, y],
      [x + len * 0.3, y - 34],
      [x + len * 0.7, y - 30],
      [x + len, y + 10],
      [x + len * 0.7, y + 30],
      [x + len * 0.3, y + 26],
    ],
    x,
    y,
    deg,
  );
// le cadre de nuages : ce que Zoé imagine
function cadreNuages64() {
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
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
}
// ===== Décor Q : la fausse piste, la pompe à vélo =====
{
  const S = set(
    "Q",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    Q0 = T("b"),
    tAvoue = cue("f-1", "Avoue"),
    tSouffle = cue("f-1", "soufflé"),
    tPompe = cue("f-1", "pompe"),
    tPas = cue("f-2", "Pas"),
    tCoup = cue("f-2", "coupables"),
    tPetitsQ = cue("f-2", "petits"),
    GY = 820,
    DX = 760, // la boule de pâte
    PX = 1360, // la pompe
    // les coups de pompe : un toutes les 0,6 s, jusqu'au « Pas du tout ! »
    ph = (t) => (t > Q0 + 0.3 && t < tPas ? (t - Q0 - 0.3) / 0.6 : 0),
    coup = (t) => (t > Q0 + 0.3 && t < tPas ? 0.5 - 0.5 * Math.cos(ph(t) * TAU) : 0),
    gonfle = (t) => 1 + 0.1 * Math.min(Math.floor(ph(t) + 0.5), 7) + 0.05 * coup(t);
  mur64("#e9e2f5");
  P({
    pts: rect(-500, GY, 2920, 800),
    fill: "#d9cfee",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // le saladier et la pâte qui gonfle à chaque coup de pompe
  P({
    pts: blob(DX, GY - 150, 230, 190, 14, 3, 0.08),
    smooth: true,
    fill: "#f3e0ae",
    stock: "coton",
    lift: 5,
    jmp: 0,
    pivot: [DX, GY - 20],
    flow: true,
    anim: (t) => ({
      s: gonfle(t) - 0.5 * E(t, tPas, tPas + 0.4) * (gonfle(tPas - 0.01) - 1),
      r: 3 * wob(t, tPas, 5, 7),
    }),
    over: (w, h) =>
      `<g transform="translate(${w * 0.3} ${h * 0.24})">${frimousse(w * 0.4, h * 0.4, 2.4, { bouche: "o" })}</g>`,
  });
  P({
    pts: [
      [DX - 300, GY - 150],
      [DX + 300, GY - 150],
      [DX + 230, GY],
      [DX - 230, GY],
    ],
    smooth: false,
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="22" fill="#fbf8f0" opacity=".8"/>`,
  });
  // le tuyau, la pompe, sa poignée
  P({
    pts: strip(
      [
        [DX + 200, GY - 200],
        [DX + 360, GY - 60],
        [PX - 120, GY - 20],
        [PX - 40, GY - 30],
      ],
      22,
    ),
    smooth: true,
    fill: "#3a3a44",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: rrect(PX - 46, GY - 360, 92, 360, 16, 4),
    fill: "#e4572e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(PX - 110, GY - 20, 220, 26, 2, 2),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  group({ pivot: [PX, GY - 360], flow: true, anim: (t) => ({ y: -150 + 150 * coup(t) }) }, () => {
    P({ pts: rect(PX - 10, GY - 380, 20, 200), fill: "#c9ccd2", stock: "sugar", lift: 2, jmp: 0 });
    P({
      pts: rrect(PX - 120, GY - 410, 240, 40, 18, 4),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  });
  for (let k = 0; k < 9; k++) {
    const tk = Q0 + 0.3 + 0.3 + k * 0.6;
    if (tk < tPas) sfx(tk, "souffle", 0.26);
  }
  // la souris pompe de toutes ses forces
  souris(PX + 210, GY, {
    s: 1.3,
    bras: (t, d) => (t < tPas ? 130 - 90 * coup(t) : 30),
    peur: (t) => t > tPas,
    anim: (t) => ({
      y: 30 * coup(t) - 30 * wob(t, tPas, 4, 6),
      x: 200 * E(t, tPas + 0.2, tPas + 0.7),
    }),
  });
  // « Pas du tout ! »
  verdict(DX + 40, GY - 560, false, { r: 110, tin: tPas - 0.05, tout: tPetitsQ - 0.2 });
  // les vrais coupables : trois points minuscules, sous la loupe
  const LX = DX + 60,
    LY = GY - 190;
  P({
    pts: rect(LX + 110, LY + 110, 190, 30),
    fill: "#8a5a2b",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    rot: 40,
    pivot: [LX + 110, LY + 110],
    tin: tCoup - 0.2,
    from: [300, 300, 20],
    snd: false,
  });
  P({
    pts: oval(LX, LY, 150, 150, 30),
    smooth: true,
    fill: "#f7ebc4",
    stock: "coton",
    lift: 0,
    jmp: 0,
    tin: tCoup - 0.2,
    from: [300, 300, 20],
    snd: "pop",
  });
  for (let i = 0; i < 3; i++)
    levure(LX - 70 + i * 70, LY + (i % 2) * 40 - 10, {
      s: 0.36,
      etats: ["eveil"],
      show: (t) => t > tPetitsQ - 0.2 + i * 0.08,
      anim: (t) => ({
        y: -14 * Math.abs(Math.sin(t * 5 + i)),
        s: E(t, tPetitsQ - 0.2 + i * 0.08, tPetitsQ + i * 0.08),
      }),
    });
  P({
    pts: anneau(LX, LY, 160, 30),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tCoup - 0.2,
    from: [300, 300, 20],
    snd: false,
  });
  sfx(tPetitsQ, "chime", 0.3);
  cadreNuages64();
  S.cam = camKeys([
    [Q0 - 0.2, { x: 1060, y: 520, z: 1.1 }],
    [tPompe, { x: 1040, y: 520, z: 1.16 }, "lin"],
    [tPas - 0.2, { x: 1040, y: 516, z: 1.2 }, "lin"],
    [tPas + 0.2, { x: 900, y: 480, z: 1.3 }, "io"],
    [tCoup, { x: 890, y: 480, z: 1.34 }, "lin"],
    [tPetitsQ, { x: LX + 20, y: LY, z: 2.2 }, "io"],
    [C.B1 + 0.3, { x: LX + 20, y: LY, z: 2.3 }, "lin"],
  ]);
}
// ===== Décor N : dans un petit cube, cinquante fois plus de levures que d'humains sur la Terre =====
{
  const S = set("N", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    N0 = C.CUBE1,
    tSiPetit = cue("n-1", "petit"),
    tCinq = cue("n-2", "Cinquante"),
    tHum = cue("n-2", "d'humains"),
    tTerre = cue("n-2", "Terre"),
    GY = 860;
  mur64("#dfeefa");
  P({
    pts: rect(-500, GY, 2920, 70, 3, 2),
    fill: "#b0763a",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-500, GY + 66, 2920, 800),
    fill: "#cfb38a",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(400, 300, 800, 600, "#fff6c8", { a: 0.5 });
  // le cube de levure
  cubeLevure(430, GY, {
    s: 2.6,
    anim: (t) => ({
      y: -30 * wob(t, tSiPetit, 4, 6) - 24 * wob(t, tTerre, 4, 6),
      r: 3 * Math.sin(t * 2),
    }),
  });
  signe64(430, GY - 400, 70, "?", { tin: tSiPetit - 0.2, tout: tCinq - 0.1 });
  // les cinquante Terres : dix par rangée
  for (let i = 0; i < 50; i++) {
    const c = i % 10,
      r = Math.floor(i / 10),
      x = 880 + c * 94,
      y = 210 + r * 110,
      t0 = tCinq - 0.1 + (i / 50) * (tHum + 0.5 - tCinq);
    P({
      pts: oval(x, y, 40, 40, 16),
      smooth: true,
      fill: "#4aa8e0",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      show: (t) => t > t0,
      anim: (t) => ({
        s: E(t, t0, t0 + 0.1) + 0.3 * wob(t, t0 + 0.1, 5, 7),
        r: 20 * Math.sin(t * 1.5 + i),
      }),
      extra: (w, h) =>
        `<path d="M${w * 0.2} ${h * 0.3}q${w * 0.14} ${-h * 0.16} ${w * 0.3} 0q${-w * 0.04} ${h * 0.24} ${-w * 0.2} ${h * 0.2}ZM${w * 0.5} ${h * 0.56}q${w * 0.2} ${-h * 0.08} ${w * 0.28} ${h * 0.1}q${-w * 0.1} ${h * 0.2} ${-w * 0.24} ${h * 0.1}Z" fill="#6fbf5a"/>`,
    });
    if (i % 5 === 0) sfx(t0, "tic", 0.2);
  }
  carte64(1110, 770, 380, 80, "LES HUMAINS × 50", {
    tin: tHum,
    from: [0, 100, 0],
    snd: false,
    fs: 38,
  });
  P({
    pts: oval(740, 500, 64, 64, 18),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTerre - 0.2,
    from: [0, 60, -20],
    snd: "chime",
    over: (w, h) => txt64(w, h, "=", 90, "#fff"),
  });
  S.cam = camKeys([
    [N0 - 0.2, { x: 560, y: 560, z: 1.6 }],
    [tSiPetit + 0.3, { x: 540, y: 560, z: 1.7 }, "lin"],
    [tCinq + 0.2, { x: 1000, y: 520, z: 1.06 }, "io"],
    [C.MANGE1 + 0.3, { x: 1010, y: 510, z: 1.12 }, "lin"],
  ]);
}
// ===== Décor E : en Égypte, il y a plus de trois mille ans =====
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    E0 = C.EGYPTE1,
    tInv = cue("p-1", "inventé"),
    tPers = cue("p-2", "Personne"),
    tTroisM = cue("p-2", "trois"),
    tEgypt = cue("p-2", "Égyptiens"),
    tLever = cue("p-2", "lever"),
    tSans = cue("p-2", "Sans"),
    tPourq = cue("p-2", "pourquoi"),
    tTrois3 = cue("p-3", "Trois"),
    tOuiP = cue("p-4", "Oui"),
    GY = 860,
    leve = (t) => E(t, tEgypt, tSans);
  mur64("#f6dfa8");
  lueur(1500, 160, 900, 600, "#fff6c0", { a: 0.7 });
  P({
    pts: oval(1500, 170, 100, 100, 24),
    smooth: true,
    fill: "#ffb52e",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // les pyramides
  for (const [x, w, h, c] of [
    [520, 900, 560, "#e0b96a"],
    [1250, 620, 380, "#d4aa58"],
  ])
    P({
      pts: [
        [x - w / 2, GY - 150],
        [x, GY - 150 - h],
        [x + w / 2, GY - 150],
      ],
      fill: c,
      stock: "roche",
      lift: 2,
      jmp: 0,
      res: 0.6,
      extra: (W, H) =>
        Array.from(
          { length: 7 },
          (_, i) =>
            `<path d="M0 ${H * (0.2 + i * 0.12)}H${W}" stroke="#000" stroke-opacity=".08" stroke-width="6"/>`,
        ).join(""),
    });
  // le Nil et son palmier
  P({
    pts: band(-500, 2420, GY - 170, GY - 90, 4, 8, 200),
    fill: "#6fb8d8",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: strip(
      [
        [1700, GY - 100],
        [1680, GY - 320],
        [1720, GY - 520],
      ],
      44,
      26,
    ),
    smooth: true,
    fill: "#8a5a2b",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: feuillePalme(1720, GY - 520, 260, -150 + i * 60),
      smooth: true,
      fill: i % 2 ? "#4f9a44" : "#5fae4c",
      stock: "coton",
      lift: 4,
      jmp: 0,
      flow: true,
      pivot: [1720, GY - 520],
      anim: (t) => ({ r: 3 * Math.sin(t * 1.6 + i) }),
    });
  P({
    pts: band(-500, 2420, GY - 110, GY + 800, 7, 12, 150),
    fill: "#e8c988",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // la table du boulanger : la jatte de pâte qui lève, les pains en cône
  P({ pts: rect(520, GY - 120, 900, 50, 3, 2), fill: "#b0763a", stock: "kraft", lift: 6, jmp: 0 });
  for (const dx of [560, 1340])
    P({ pts: rect(dx, GY - 74, 40, 190), fill: "#8a5a2b", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: blob(820, GY - 200, 150, 110, 12, 3, 0.1),
    smooth: true,
    fill: "#f3e0ae",
    stock: "coton",
    lift: 4,
    jmp: 0,
    pivot: [820, GY - 130],
    flow: true,
    anim: (t) => ({ s: 0.6 + 0.5 * leve(t) + 0.04 * Math.sin(t * 3), y: -30 * leve(t) }),
  });
  P({
    pts: [
      [640, GY - 220],
      [1000, GY - 220],
      [950, GY - 120],
      [690, GY - 120],
    ],
    fill: "#c9762c",
    stock: "roche",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.3}H${w}" stroke="#fbf8f0" stroke-width="8" stroke-dasharray="20 14" opacity=".7"/>`,
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: [
        [1090 + i * 100, GY - 120],
        [1130 + i * 100, GY - 290],
        [1170 + i * 100, GY - 120],
      ],
      smooth: false,
      fill: i % 2 ? "#d9a05a" : "#c98f48",
      stock: "roche",
      lift: 4,
      jmp: 0,
      tin: tLever + 0.1 + i * 0.15,
      from: [0, 80, 0],
      snd: "pop",
    });
  // la souris boulangère, coiffée à l'égyptienne
  souris(360, GY, {
    s: 1.5,
    bras: (t, d) =>
      t < tSans
        ? 70 + 40 * Math.sin(t * 6 + (d > 0 ? 1.5 : 0))
        : kf(t, [
            [tSans, 70],
            [tSans + 0.3, 120],
          ]),
    peur: (t) => t > tSans + 0.2,
    anim: (t) => ({ y: -20 * wob(t, tPourq, 4, 6) }),
    more: (q, b) => {
      P({
        ...b,
        pts: [
          q(-70, -250),
          q(0, -300),
          q(70, -250),
          q(84, -120),
          q(54, -120),
          q(50, -200),
          q(-50, -200),
          q(-54, -120),
          q(-84, -120),
        ],
        fill: "#3f7fb0",
        stock: "sugar",
        lift: 4,
        extra: (w, h) =>
          Array.from(
            { length: 6 },
            (_, i) =>
              `<rect x="0" y="${i * h * 0.18}" width="${w}" height="${h * 0.07}" fill="#ffd84a"/>`,
          ).join(""),
      });
    },
  });
  // le chat du boulanger
  chat(1560, GY - 10, {
    s: 0.9,
    pose: "assis",
    fill: "#c98f48",
    tail: (t) => 20 * Math.sin(t * 2),
  });
  signe64(560, GY - 520, 70, "?", { tin: tSans + 0.3 });
  signe64(1500, 420, 80, "?", { tin: tInv - 0.2, tout: tPers + 0.3 });
  label(120, 100, "IL Y A PLUS DE 3 000 ANS", { tin: tTroisM - 0.1, tout: tSans - 0.2 });
  // la frise du temps, fixe à l'écran : trois mille ans sans comprendre
  const fr = { layer: "hud", tin: tTrois3 - 0.3, from: [0, -160, 0], jmp: 0, snd: false };
  P({ ...fr, pts: rrect(300, 80, 1320, 34, 16, 4), fill: "#3a3a44", stock: "sugar", lift: 6 });
  P({
    ...fr,
    pts: rrect(300, 80, 1320, 34, 16, 4),
    fill: "#ffd84a",
    stock: "none",
    lift: 0,
    pivot: [300, 97],
    flow: true,
    anim: (t) => ({ sx: 0.02 + 0.98 * E(t, tTrois3, C.PASTEUR1 + 0.2) }),
  });
  carte64(90, 60, 190, 74, "− 1400", { ...fr, fs: 40 });
  carte64(1640, 60, 190, 74, "1860", { ...fr, fs: 40, fill: "#ffd84a" });
  sfx(tTrois3, "compteur", 0.3);
  S.cam = camKeys([
    [E0 - 0.2, { x: 1100, y: 480, z: 1.2 }],
    [tPers, { x: 1080, y: 480, z: 1.1 }, "lin"],
    [tEgypt, { x: 960, y: 520, z: 1.0 }, "io"],
    [tLever - 0.2, { x: 960, y: 520, z: 1.04 }, "lin"],
    [tLever + 0.3, { x: 900, y: 600, z: 1.5 }, "io"],
    [tSans - 0.2, { x: 900, y: 600, z: 1.56 }, "lin"],
    [tSans + 0.3, { x: 520, y: 560, z: 1.5 }, "io"],
    [tTrois3 - 0.2, { x: 530, y: 560, z: 1.56 }, "lin"],
    [tTrois3 + 0.3, { x: 960, y: 520, z: 1.0 }, "io"],
    [C.PASTEUR1 + 0.3, { x: 980, y: 520, z: 1.06 }, "lin"],
  ]);
}
// ===== Décor R : Louis Pasteur, vers 1860 : la levure est vivante =====
{
  const S = set("R", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    R0 = C.PASTEUR1,
    tLouis = cue("p-4", "Louis"),
    tTrouve = cue("p-4", "trouvé"),
    t1860 = cue("p-4", "1860"),
    tVivante = cue("p-4", "vivante"),
    GY = 860,
    OX = 1330, // la vue dans le microscope
    OY = 470;
  P({
    pts: rect(-500, -700, 2920, 2500),
    fill: "#7a5a4a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".12"/>`,
  });
  lueur(500, 300, 900, 700, "#ffe9b0", { a: 0.5 });
  // une étagère de flacons
  P({ pts: rect(80, 250, 520, 26, 2, 2), fill: "#4a3020", stock: "kraft", lift: 4, jmp: 0 });
  [
    [130, "#9fd3ee", 110],
    [250, "#e8cf7a", 150],
    [390, "#c9a3d8", 120],
    [500, "#9fd8a8", 90],
  ].forEach(([x, c, h]) =>
    P({
      pts: rrect(x, 250 - h, 70, h, 14, 3),
      fill: c,
      alpha: 0.9,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w) => `<rect x="${w * 0.3}" y="-16" width="${w * 0.4}" height="20" fill="#8a5a2b"/>`,
    }),
  );
  // Pasteur à son bureau
  savant(430, 1030, {
    s: 1.1,
    moustache: true,
    hair: "#4a3a2e",
    tie: "#3a3a44",
    pose: (t) => ({
      aR: kf(t, [
        [tTrouve - 0.2, 40],
        [tTrouve + 0.1, 130],
        [tVivante - 0.3, 130],
        [tVivante, 150],
      ]),
      aL: 20,
      head: 6 * Math.sin(t * 2),
      brows: t > tTrouve ? 1 : 0,
      eyes: t > tVivante ? 2 : 0,
      mouth: t > tVivante ? 1 : 0,
    }),
  });
  P({
    pts: rect(-500, GY, 2920, 60, 3, 2),
    fill: "#5a3a22",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-500, GY + 56, 2920, 800),
    fill: "#4a3020",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // le microscope
  P({ pts: rrect(690, GY - 40, 260, 40, 12, 3), fill: "#3a3a44", stock: "sugar", lift: 5, jmp: 0 });
  P({
    pts: strip(
      [
        [900, GY - 40],
        [930, GY - 260],
        [820, GY - 400],
      ],
      36,
    ),
    smooth: true,
    fill: "#d4a640",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(720, GY - 470, 80, 300, 16, 3),
    fill: "#d4a640",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -14,
    pivot: [760, GY - 320],
  });
  P({ pts: rect(700, GY - 130, 200, 20, 2, 2), fill: "#3a3a44", stock: "sugar", lift: 3, jmp: 0 });
  // ce qu'il voit : les levures, bien vivantes
  P({
    pts: oval(OX, OY, 380, 380, 44),
    smooth: true,
    fill: "#2e1c12",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: oval(OX, OY, 340, 340, 44),
    smooth: true,
    fill: "#f7ebc4",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  [
    [-150, -90, 0.8],
    [90, -140, 0.7],
    [170, 70, 0.85],
    [-60, 110, 0.9],
    [-210, 80, 0.6],
    [10, -20, 0.6],
  ].forEach(([dx, dy, s], i) =>
    levure(OX + dx, OY + dy, {
      s,
      etats: ["dort", "eveil"],
      etat: (t) => (t > tVivante - 0.2 + i * 0.06 ? "eveil" : "dort"),
      anim: (t) => ({
        y:
          -40 * wob(t, tVivante - 0.2 + i * 0.06, 4, 6) -
          10 * Math.abs(Math.sin(t * 4 + i)) * E(t, tVivante, tVivante + 0.3),
        r: 6 * Math.sin(t * 2 + i),
        x: 12 * Math.sin(t * 1.3 + i * 2),
      }),
    }),
  );
  sfx(tVivante - 0.2, "chime", 0.34);
  for (let i = 0; i < 3; i++) sfx(tVivante + i * 0.12, "pop", 0.2);
  label(120, 100, "LOUIS PASTEUR, 1860", { tin: tLouis - 0.1, tout: tVivante - 0.3 });
  S.cam = camKeys([
    [R0 - 0.2, { x: 700, y: 560, z: 1.3 }],
    [tTrouve, { x: 720, y: 560, z: 1.36 }, "lin"],
    [tTrouve + 0.5, { x: 960, y: 520, z: 1.0 }, "io"],
    [tVivante - 0.4, { x: 970, y: 520, z: 1.04 }, "lin"],
    [tVivante + 0.1, { x: OX - 40, y: OY + 10, z: 1.5 }, "io"],
    [C.FOUR1 + 0.3, { x: OX - 40, y: OY + 10, z: 1.58 }, "lin"],
  ]);
}
// ===== Décor Y : deux bouteilles, avec sucre et sans sucre =====
{
  const S = set("Y", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    Y0 = C.SANS1,
    tDeux = cue("x-2", "deux"),
    tSansS = cue("x-2", "Sans"),
    tRien = cue("x-2", "rien"),
    tManger = cue("x-2", "manger"),
    tReste = cue("x-2", "reste"),
    tPlat = cue("x-2", "plat"),
    GY = 820,
    AX = 560, // avec sucre
    SX = 1360; // sans sucre
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#cfe6c4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".1"/>`,
  });
  lueur(300, 200, 900, 600, "#fff6c8", { a: 0.4 });
  const bout = (x, sucre, t0) => {
    const g = { tin: t0, from: [0, -700, 0], snd: "tic", jmp: 0 };
    // le liquide et ses levures
    P({
      ...g,
      snd: false,
      pts: rect(x - 92, GY - 200, 184, 192),
      fill: "#e6cf9a",
      alpha: 0.9,
      stock: "none",
      lift: 0,
    });
    for (let i = 0; i < 2; i++)
      levure(x - 44 + i * 88, GY - 90 - i * 30, {
        s: 0.5,
        etats: sucre ? ["miam", "plein"] : ["faim", "dort"],
        etat: (t) =>
          sucre ? (Math.floor(t * 1.5 + i) % 2 ? "miam" : "plein") : t > tManger ? "dort" : "faim",
        show: (t) => t > t0 + 0.3,
        anim: (t) => ({
          y: sucre || t < tManger ? -14 * Math.abs(Math.sin(t * 6 + i)) : 4 * Math.sin(t * 1.5 + i),
          r: sucre ? 0 : 8 * Math.sin(t * 5 + i) * (t < tManger ? 1 : 0),
        }),
      });
    if (sucre)
      bubbles(x - 70, GY - 190, 140, 170, 10, {
        r: 9,
        fill: "#fbf8f0",
        speed: 110,
        jmp: 0,
        show: (t) => t > t0 + 0.3,
      });
    P({
      ...g,
      snd: "tic",
      pts: [
        [x - 100, GY],
        [x - 100, GY - 360],
        [x - 96, GY - 400],
        [x - 44, GY - 460],
        [x - 38, GY - 520],
        [x + 38, GY - 520],
        [x + 44, GY - 460],
        [x + 96, GY - 400],
        [x + 100, GY - 360],
        [x + 100, GY],
      ],
      fill: "#d4ecf4",
      alpha: 0.42,
      stock: "none",
      lift: 6,
      extra: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.4}V${h * 0.92}" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".8"/><rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="16" fill="#fff" opacity=".7"/>`,
    });
    // le ballon : gonflé d'un côté, tout plat de l'autre
    P({
      pts: rrect(x - 46, GY - 534, 92, 44, 10, 3),
      fill: sucre ? "#c9432a" : "#2f6a96",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      show: (t) => t > t0 + 0.4,
    });
    if (sucre)
      P({
        pts: oval(x, GY - 560 - 190, 170, 190, 24),
        smooth: true,
        fill: "#e4572e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        pivot: [x, GY - 540],
        flow: true,
        show: (t) => t > t0 + 0.4,
        anim: (t) => ({
          s: 0.2 + 0.8 * E(t, t0 + 0.4, tSansS) + 0.04 * Math.sin(t * 3),
          r: 4 * Math.sin(t * 2.4),
        }),
        extra: (w, h) =>
          `<ellipse cx="${w * 0.32}" cy="${h * 0.26}" rx="${w * 0.12}" ry="${h * 0.16}" fill="#fff" opacity=".6" transform="rotate(28 ${w * 0.32} ${h * 0.26})"/>`,
      });
    else
      P({
        pts: [
          [-36, 0],
          [-30, -40],
          [-10, -70],
          [40, -76],
          [100, -50],
          [150, -10],
          [120, 10],
          [60, -10],
          [20, -8],
          [30, -30],
          [36, 0],
        ].map(([u, v]) => [x + u, GY - 530 + v]),
        smooth: true,
        fill: "#3f7fb0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        pivot: [x, GY - 530],
        flow: true,
        show: (t) => t > t0 + 0.4,
        anim: (t) => ({
          r: 6 * Math.sin(t * 1.6) + 14 * wob(t, tPlat, 4, 6),
          sy: 1 - 0.2 * wob(t, tPlat, 4, 6),
        }),
      });
    carte64(x - 420, GY - 330, 290, 76, sucre ? "AVEC SUCRE" : "SANS SUCRE", {
      tin: t0 + 0.5,
      from: [0, -120, 0],
      snd: false,
      rot: -4,
      fs: 38,
      fill: sucre ? "#f4c9d0" : "#fbf8f0",
    });
  };
  bout(AX, true, Y0 - 0.7);
  bout(SX, false, tDeux - 0.3);
  sfx(tSansS - 0.6, "gonfle", 0.4);
  // pas de sucre : le morceau barré
  P({
    pts: rrect(SX + 150, GY - 80, 76, 76, 10, 3),
    fill: "#ffffff",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 8,
    tin: tSansS - 0.2,
    from: [0, -200, 30],
    snd: "tic",
  });
  interdit(SX + 188, GY - 44, 74, { tin: tSansS + 0.05, tout: tReste + 0.2 });
  // la souris montre le ballon tout plat
  souris(SX + 330, GY, {
    s: 1.2,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [tReste - 0.2, 14],
            [tReste + 0.1, 140],
          ])
        : 14,
    peur: (t) => t > tPlat - 0.2,
    anim: (t) => ({ y: -20 * wob(t, tPlat, 4, 6) }),
  });
  verdict(SX + 200, GY - 640, false, { r: 80, tin: tPlat - 0.1 });
  verdict(AX - 250, GY - 700, true, { r: 80, tin: tSansS - 0.4 });
  P({
    pts: rect(-500, GY, 2920, 70, 3, 2),
    fill: "#b0763a",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="14" fill="#cf9a5e"/>`,
  });
  P({
    pts: rect(-500, GY + 66, 2920, 500),
    fill: "#e4572e",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".3"/>`,
  });
  S.cam = camKeys([
    [Y0 - 0.2, { x: 780, y: 440, z: 1.16 }],
    [tDeux, { x: 820, y: 440, z: 1.1 }, "lin"],
    [tDeux + 0.4, { x: 960, y: 440, z: 1.0 }, "io"],
    [tSansS - 0.1, { x: 960, y: 436, z: 1.04 }, "lin"],
    [tSansS + 0.4, { x: SX + 40, y: GY - 120, z: 2.1 }, "io"],
    [tManger + 0.2, { x: SX + 40, y: GY - 124, z: 2.2 }, "lin"],
    [tReste + 0.2, { x: SX + 80, y: 400, z: 1.4 }, "io"],
    [C.TROP1 + 0.3, { x: SX + 90, y: 390, z: 1.46 }, "lin"],
  ]);
}
