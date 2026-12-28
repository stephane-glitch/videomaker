/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 66, refonte du 28/12/2026 : les décors ajoutés
// (le pneu, le laboratoire danois, l'attente, le bonbon à la menthe, le chaud et le froid, le raisin de très près)
const mur66 = (fill, x0 = -500, w = 2920) =>
  P({ pts: rect(x0, -700, w, 2500), fill, stock: "coton", lift: 0, pad: 0, jmp: 0, res: 0.5 });
const txt66 = (w, h, t, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
// un panneau en carton avec un texte
const panneau = (x, y, w, h, t, o = {}) =>
  P({
    pts: rect(x, y, w, h, 3, 3),
    fill: o.fill || "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...o,
    over: (W, H) => txt66(W, H, t, o.fs ?? 44, o.ink || INK),
  });
// ===== Décor N : aussi fort que dans un pneu de voiture =====
{
  const S = set("N", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    N0 = C.PNEU1,
    tComme = cue("p-2", "comme"),
    tPneu = cue("p-2", "pneu"),
    niv = (t) => 0.72 * E(t, N0 + 0.1, tPneu + 0.1);
  mur66("#d5dde2");
  P({
    pts: rect(-500, 880, 2920, 800),
    fill: "#8f99a3",
    stock: "roche",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(960, 200, 1200, 600, "#ffffff", { a: 0.4 });
  // le pneu
  group(
    { pivot: [620, 880], flow: true, anim: (t) => ({ sy: 1 + 0.05 * wob(t, tPneu, 5, 7) }) },
    () => {
      P({
        pts: oval(620, 600, 290, 290, 40),
        smooth: true,
        fill: "#2e2e36",
        stock: "roche",
        lift: 6,
        jmp: 0,
        extra: (w, h) =>
          Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * TAU;
            return `<path d="M${f1(w / 2 + Math.cos(a) * 250)} ${f1(h / 2 + Math.sin(a) * 250)}L${f1(w / 2 + Math.cos(a + 0.1) * 288)} ${f1(h / 2 + Math.sin(a + 0.1) * 288)}" stroke="#55555f" stroke-width="12"/>`;
          }).join(""),
      });
      P({
        pts: oval(620, 600, 160, 160, 30),
        smooth: true,
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4]
            .map((i) => {
              const a = (i / 5) * TAU;
              return `<circle cx="${f1(w / 2 + Math.cos(a) * 90)}" cy="${f1(h / 2 + Math.sin(a) * 90)}" r="30" fill="#8a939c"/>`;
            })
            .join("") + `<circle cx="${w / 2}" cy="${h / 2}" r="34" fill="#8a939c"/>`,
      });
    },
  );
  // la canette, sur un tabouret
  P({ pts: rect(1150, 700, 300, 40, 2, 2), fill: "#b0763a", stock: "kraft", lift: 5, jmp: 0 });
  for (const dx of [20, 250])
    P({ pts: rect(1150 + dx, 736, 30, 150), fill: "#8a5a2b", stock: "kraft", lift: 3, jmp: 0 });
  canette(1300, 700, { s: 1.5, anim: (t) => ({ sy: 1 + 0.04 * wob(t, tPneu, 5, 7) }) });
  // les deux cadrans montent ensemble, au même niveau
  cadran(620, 170, 120, niv);
  cadran(1300, 170, 120, niv);
  P({
    pts: oval(960, 170, 70, 70, 18),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPneu + 0.1,
    from: [0, 60, -20],
    snd: "chime",
    over: (w, h) => txt66(w, h, "=", 96, "#fff"),
  });
  sfx(N0 + 0.1, "gonfle", 0.3);
  S.cam = camKeys([
    [N0 - 0.2, { x: 960, y: 520, z: 1.12 }],
    [tPneu, { x: 960, y: 500, z: 1.02 }, "lin"],
    [C.TRIO1 + 0.3, { x: 960, y: 470, z: 1.1 }, "io"],
  ]);
}
// ===== Décor D : le laboratoire danois (zone 1 : la table qui secoue ; zone 2 : le résultat) =====
{
  const S = set(
    "D",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    D0 = C.LABO1,
    tDanois = cue("t-2", "danois"),
    tEssaye = cue("t-2", "essayé"),
    tMille = cue("t-2", "mille"),
    tSecD = cue("t-2", "secouées"),
    tRes = cue("t-2", "Résultat"),
    tTapoter = cue("t-2", "tapoter"),
    tRien = cue("t-2", "rien"),
    ZC = tRes - 0.25, // on passe au résultat
    X2 = 3200,
    GY = 800;
  // ---------- zone 1 ----------
  mur66("#e3ecef", -500, 2900);
  P({
    pts: rect(-500, GY + 60, 2900, 900),
    fill: "#b9c7cf",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(960, 200, 1200, 600, "#ffffff", { a: 0.4 });
  // le drapeau danois, punaisé au mur
  P({
    pts: rect(140, 120, 300, 200, 3, 3),
    fill: "#c8102e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -4,
    extra: (w, h) =>
      `<rect x="${w * 0.3}" y="0" width="${w * 0.13}" height="${h}" fill="#fff"/><rect x="0" y="${h * 0.42}" width="${w}" height="${h * 0.16}" fill="#fff"/>`,
  });
  savant(330, 1010, {
    s: 1.05,
    lunettes: true,
    pose: (t) => ({
      aR: kf(t, [
        [tEssaye - 0.2, 10],
        [tEssaye + 0.1, 110],
      ]),
      aL: 10,
      brows: t > tMille ? 1 : 0,
      mouth: t > tMille && t < tSecD + 0.6 ? 1 : 0,
      head: 4 * Math.sin(t * 2),
    }),
  });
  // la table qui secoue, couverte de canettes
  const secoueD = (t) => E(t, tEssaye, tEssaye + 0.3);
  group(
    {
      pivot: [1180, GY],
      flow: true,
      anim: (t) => ({
        x: 18 * Math.sin(t * 42) * secoueD(t),
        y: 6 * Math.cos(t * 36) * secoueD(t),
      }),
    },
    () => {
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 9; c++)
          canette(640 + c * 132 + r * 30, GY - r * 150 + 20, {
            s: 0.62,
            fill: [ROUGE, "#3a9d6e", "#3f7fb0"][(r + c) % 3],
            anim: (t) => ({ r: 5 * Math.sin(t * 40 + c * 2 + r) * secoueD(t) }),
          });
      P({
        pts: rect(560, GY + 14, 1340, 56, 3, 2),
        fill: "#56616e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) => txt66(w, h, "SECOUEUSE", 34, "#fbf8f0"),
      });
    },
  );
  for (const dx of [640, 1760])
    P({ pts: rect(dx, GY + 66, 60, 300), fill: "#3a3a44", stock: "sugar", lift: 3, jmp: 0 });
  sfx(tEssaye, "vibreur", 0.3);
  sfx(tMille, "vibreur", 0.3);
  // le compteur, fixe à l'écran
  const g = { tin: tMille - 0.5, tout: ZC - 0.05, from: [0, -200, 0] };
  compteur(760, 60, 4, (t) => Math.round(1000 * E(t, tMille - 0.3, tMille + 0.5)), {
    layer: "hud",
    sep: 18,
    pad: false,
    g,
  });
  panneau(1110, 76, 330, 84, "CANETTES", { layer: "hud", ...g, snd: false, fs: 50 });
  sfx(tMille - 0.3, "compteur", 0.3);
  // ---------- zone 2 : tapotée ou pas, le même geyser ----------
  mur66("#e3ecef", X2 - 600, 3200);
  P({
    pts: rect(X2 - 600, GY + 60, 3200, 900),
    fill: "#b9c7cf",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({ pts: rect(X2 + 200, GY, 1520, 64, 3, 2), fill: "#c98f52", stock: "kraft", lift: 6, jmp: 0 });
  const CA = X2 + 560,
    CB = X2 + 1360;
  canette(CA, GY, { s: 1.3 });
  canette(CB, GY, { s: 1.3, fill: "#3f7fb0" });
  // le doigt qui tapote la canette de gauche
  group(
    {
      pivot: [CA - 300, GY - 200],
      flow: true,
      show: (t) => t > ZC && t < tTapoter + 0.3,
      anim: (t) => ({
        x: 60 * Math.max(0, Math.sin((t - ZC) * 18)) - 500 * E(t, tTapoter - 0.1, tTapoter + 0.3),
      }),
    },
    () => {
      P({
        pts: rect(CA - 900, GY - 260, 560, 120, 2, 2),
        fill: "#fbf8f0",
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(CA - 360, GY - 250, 150, 100, 44, 5),
        smooth: true,
        fill: "#e8b890",
        stock: "coton",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rrect(CA - 250, GY - 226, 96, 44, 20, 4),
        smooth: true,
        fill: "#e8b890",
        stock: "coton",
        lift: 4,
        jmp: 0,
      });
    },
  );
  for (let k = 0; k < 4; k++) sfx(ZC + 0.09 + k * 0.35, "tic", 0.3);
  panneau(CA - 190, GY + 68, 380, 84, "TAPOTÉE", { tin: ZC + 0.2, from: [0, 100, 0], snd: false });
  panneau(CB - 200, GY + 68, 400, 84, "PAS TAPOTÉE", {
    tin: ZC + 0.3,
    from: [0, 100, 0],
    snd: false,
    fs: 40,
  });
  geyser(CA, GY - 364, tTapoter + 0.25, 420, { dur: 1.3, n: 14, vol: 0.4 });
  geyser(CB, GY - 364, tTapoter + 0.3, 420, { dur: 1.3, n: 14, vol: 0.3 });
  P({
    pts: oval(X2 + 960, GY - 560, 90, 90, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTapoter + 0.75,
    from: [0, 80, -20],
    snd: "chime",
    over: (w, h) => txt66(w, h, "=", 120, "#fff"),
  });
  S.cam = camKeys([
    [D0 - 0.2, { x: 800, y: 540, z: 1.1 }],
    [tEssaye, { x: 820, y: 540, z: 1.14 }, "lin"],
    [tMille, { x: 1160, y: 560, z: 1.3 }, "io"],
    [ZC - 0.02, { x: 1200, y: 560, z: 1.4 }, "lin"],
    [ZC, { x: X2 + 960, y: 560, z: 1.1 }, "hold"],
    [tTapoter + 0.2, { x: X2 + 960, y: 540, z: 1.14 }, "lin"],
    [tTapoter + 0.6, { x: X2 + 960, y: 500, z: 1.0 }, "io"],
    [C.QUOI1 + 0.3, { x: X2 + 960, y: 496, z: 1.04 }, "lin"],
  ]);
}
// ===== Décor A : on attend, les petites bulles remontent toutes seules =====
{
  const S = set("A", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    A0 = C.ATTEND1,
    tAttend = cue("t-4", "attend"),
    tPetites = cue("t-4", "petites"),
    tRemontent = cue("t-4", "remontent"),
    tSeules = cue("t-4", "seules"),
    GY = 800,
    CX = 900;
  fondCuisine(-700, 3400);
  // la canette, vue en coupe
  P({
    pts: rrect(CX - 230, GY - 640, 460, 640, 40, 6),
    fill: "#aab3bc",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(CX - 200, GY - 600, 400, 570, 24, 5),
    fill: SODA,
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  // la poche de gaz, en haut : elle grandit à mesure que les bulles arrivent
  P({
    pts: rrect(CX - 200, GY - 600, 400, 110, 24, 5),
    fill: "#f7fbe6",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [CX, GY - 600],
    flow: true,
    anim: (t) => ({ sy: 0.3 + 0.7 * E(t, tPetites, tSeules + 0.8) }),
  });
  for (let i = 0; i < 30; i++) {
    const x = CX - 170 + rnd(i * 3 + 1) * 340,
      y0 = GY - 60 - rnd(i * 5 + 2) * 380,
      t0 = tPetites - 0.3 + rnd(i * 7 + 3) * 1.6,
      r = 10 + rnd(i) * 10;
    bulleGaz(x, y0, r, {
      flow: true,
      lift: 1,
      show: (t) => t < t0 + 1.3,
      anim: (t) => {
        const u = E(t, t0, t0 + 1.3);
        return {
          y: (GY - 540 - y0) * u + 5 * Math.sin(t * 6 + i),
          x: 10 * Math.sin(t * 5 + i) * u,
          a: 1 - E(u, 0.85, 1),
        };
      },
    });
    if (i % 6 === 0) sfx(t0 + 1.2, "pop", 0.14);
  }
  sfx(tPetites, "bulles", 0.3);
  // la souris attend, et l'horloge tourne
  souris(400, GY, {
    s: 1.2,
    bras: (t, d) => (d > 0 ? 14 : 30),
    anim: (t) => ({ r: 3 * Math.sin(t * 2.5), y: -6 * Math.abs(Math.sin(t * 5)) }),
  });
  horloge(1500, 330, 130);
  planTravail(-700, 3400, GY);
  label(1130, 590, "PATIENCE !", { tin: tAttend - 0.1, tout: C.BONBON1 - 0.15 });
  S.cam = camKeys([
    [A0 - 0.2, { x: 960, y: 500, z: 1.1 }],
    [tPetites - 0.2, { x: 960, y: 490, z: 1.16 }, "lin"],
    [tPetites + 0.3, { x: CX + 40, y: 480, z: 1.6 }, "io"],
    [C.BONBON1 + 0.3, { x: CX + 40, y: 440, z: 1.7 }, "lin"],
  ]);
}
// ===== Décor M : le bonbon à la menthe (zone 1 : le geyser géant ; zone 2 : la peau du bonbon) =====
{
  const S = set("M", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    M0 = C.BONBON1,
    tBonbon = cue("m-1", "bonbon"),
    tBout = cue("m-1", "bouteille"),
    tGeyM = cue("m-1", "geyser"),
    tGeant = cue("m-1", "géant"),
    Z2 = C.PEAU1,
    tPeau = cue("m-2", "peau"),
    tRug = cue("m-2", "rugueuse"),
    tCreux = cue("m-2", "creux"),
    tPoints = cue("m-2", "points"),
    tToutes = cue("m-2", "Toutes"),
    tMeme = cue("m-2", "même"),
    GY = 900,
    BX = 900, // la bouteille
    NX = 1400,
    X2 = 3400,
    tJet = tBout + 0.5; // le geyser part
  // ---------- zone 1 : au jardin ----------
  P({
    pts: rect(-600, -2600, 3100, 4400),
    fill: "#bfe3f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(300, 100, 900, 600, "#fff6c0", { a: 0.6 });
  cloud(1300, 80, 220, { drift: 12, wrap: 2400 });
  cloud(500, -700, 260, { drift: 18, wrap: 2400 });
  cloud(1300, -1300, 200, { drift: 10, wrap: 2400 });
  P({
    pts: band(-600, 2500, GY - 150, GY + 20, 5, 60, 220),
    fill: "#a9d46a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-600, 2500, GY - 20, GY + 800, 9, 14, 120),
    fill: "#7fbf4e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // un oiseau très surpris, tout là-haut
  oiseauVol(0, 0, {
    s: 0.9,
    bat: (t) => t * 3,
    show: (t) => t > tJet,
    anim: (t) => ({ x: 300 + 500 * lin(t, tJet, Z2 + 0.5), y: -1350 - 60 * Math.sin(t * 3) }),
  });
  // la bouteille
  P({
    pts: [
      [BX - 100, GY],
      [BX - 100, GY - 360],
      [BX - 40, GY - 470],
      [BX - 40, GY - 540],
      [BX + 40, GY - 540],
      [BX + 40, GY - 470],
      [BX + 100, GY - 360],
      [BX + 100, GY],
    ],
    fill: SODA,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [BX, GY],
    anim: (t) => ({
      x: 8 * Math.sin(t * 50) * E(t, tJet - 0.1, tJet) * (1 - E(t, tJet + 1.6, tJet + 2)),
    }),
    over: (w, h) =>
      `<rect x="0" y="${h * 0.5}" width="${w}" height="${h * 0.22}" fill="${ROUGE}"/>${txt66(w, h * 1.22, "SODA", 44, "#fbf8f0")}<rect x="${w * 0.12}" y="${h * 0.34}" width="12" height="${h * 0.6}" rx="6" fill="#fff" opacity=".5"/>`,
  });
  // le nounours lâche le bonbon, la souris file
  nounours(NX, GY + 40, {
    s: 2,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [M0, 30],
            [tBonbon, 150],
            [tJet, 150],
            [tJet + 0.2, 60],
          ])
        : kf(t, [
            [tJet, 14],
            [tJet + 0.15, 150],
          ]),
    peur: (t) => t > tJet - 0.05,
    anim: (t) => ({ y: -30 * wob(t, tJet, 3.5, 5), x: 60 * E(t, tJet, tJet + 0.3) }),
  });
  souris(520, GY, {
    s: 1.1,
    peur: (t) => t > tBout,
    bras: (t, d) => (t > tJet ? 150 : 14),
    anim: (t) => ({
      x: -260 * E(t, tJet, tJet + 0.5),
      y: -30 * Math.abs(Math.sin((t - tJet) * 14)) * E(t, tJet, tJet + 0.1),
    }),
  });
  // le bonbon : de la patte au goulot
  P({
    pts: oval(0, 0, 30, 30, 16),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    show: (t) => t > tBonbon - 0.2 && t < tJet,
    anim: (t) => {
      const u = E(t, tBout - 0.2, tJet - 0.05);
      return {
        x: lerp(NX - 300, BX, u),
        y: lerp(GY - 520, GY - 520, u) - 220 * Math.sin(Math.PI * u) + 40 * u,
        r: 400 * u,
        s: E(t, tBonbon - 0.2, tBonbon),
      };
    },
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="12" fill="none" stroke="#9fd8c8" stroke-width="6"/>`,
  });
  sfx(tJet - 0.05, "plouf", 0.3);
  // le geyser géant : une colonne qui monte bien plus haut que l'image
  P({
    pts: [
      [BX - 40, GY - 540],
      [BX - 70, GY - 1300],
      [BX - 190, GY - 2150],
      [BX - 60, GY - 2300],
      [BX + 80, GY - 2320],
      [BX + 200, GY - 2140],
      [BX + 70, GY - 1300],
      [BX + 40, GY - 540],
    ],
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 4,
    jmp: 0,
    pivot: [BX, GY - 540],
    flow: true,
    show: (t) => t > tJet && t < Z2 + 0.6,
    anim: (t) => ({
      sy: 0.03 + 0.97 * E(t, tJet, tJet + 0.5) + 0.04 * Math.sin(t * 26),
      sx: 0.8 + 0.2 * Math.abs(Math.sin(t * 30)),
    }),
  });
  for (let i = 0; i < 26; i++) {
    const ti = tJet + 0.1 + rnd(i * 5 + 2) * 1.2,
      a = -Math.PI / 2 + (rnd(i * 3 + 7) - 0.5) * 1.6,
      v = 900 + rnd(i * 7 + 1) * 900;
    bulleGaz(BX, GY - 600, 22 + rnd(i) * 26, {
      flow: true,
      lift: 3,
      show: (t) => t > ti && t < ti + 1.6,
      anim: (t) => {
        const u = t - ti;
        return {
          x: Math.cos(a) * v * u * 0.7,
          y: Math.sin(a) * v * u + 420 * u * u,
          a: 1 - E(u, 1.2, 1.6),
        };
      },
    });
  }
  sfx(tJet, "pschitt", 0.6);
  onomato("PSCHIIITT !", tJet + 0.1, 140, 120, { size: 100, dur: 1.5 });
  // ---------- zone 2 : la peau du bonbon, de très près ----------
  fondSoda(X2 - 700, -700, 3400, 2500);
  bubbles(X2 - 200, -400, 2300, 1900, 26, { r: 10, fill: "#fbf8f0", speed: 130, jmp: 0 });
  const QX = X2 + 960,
    QY = 600,
    part = (t) => E(t, tToutes + 0.1, tMeme + 0.3); // toutes les bulles partent en même temps
  P({
    pts: oval(QX, QY, 620, 460, 44),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [QX, QY],
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.2), y: 10 * Math.sin(t * 1.7) }),
    extra: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.2}" ry="${h * 0.2}" fill="none" stroke="#9fd8c8" stroke-width="34"/>` +
      Array.from({ length: 70 }, (_, i) => {
        const a = rnd(i * 3 + 1) * TAU,
          d = 0.42 + rnd(i * 5 + 2) * 0.5;
        return `<ellipse cx="${f1(w / 2 + Math.cos(a) * w * 0.46 * d)}" cy="${f1(h / 2 + Math.sin(a) * h * 0.46 * d)}" rx="${12 + (i % 4) * 6}" ry="${8 + (i % 3) * 4}" fill="#000" opacity=".2"/>`;
      }).join(""),
    over: (w, h) =>
      `<g transform="translate(${w * 0.36} ${h * 0.36})">${frimousse(w * 0.28, h * 0.28, 3)}</g>`,
  });
  // les creux, puis une bulle dans chacun
  const CREUX = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + 0.2,
      d = i % 2 ? 0.86 : 0.62;
    CREUX.push([QX + Math.cos(a) * 560 * d, QY + Math.sin(a) * 400 * d]);
  }
  CREUX.forEach(([x, y], i) => {
    const tc = tCreux - 0.4 + i * 0.05,
      tb = tPoints - 0.2 + (i % 8) * 0.06;
    P({
      pts: oval(x, y, 44, 30, 14),
      smooth: true,
      fill: "#cfc9ba",
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      show: (t) => t > tc,
      anim: (t) => ({ s: E(t, tc, tc + 0.12) + 0.3 * wob(t, tc + 0.12, 5, 7) }),
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.6}" rx="${w * 0.34}" ry="${h * 0.26}" fill="#8f897a"/>`,
    });
    for (let k = 0; k < 2; k++) {
      const t1 = k ? tMeme + 0.5 + (i % 5) * 0.12 : tb;
      bulleGaz(x, y - 10, 34, {
        flow: true,
        lift: 2,
        yeux: i % 3 === 0,
        show: (t) => t > t1 && (k ? true : t < tMeme + 0.9),
        anim: (t) => {
          const p = k ? modulo((t - t1) * 0.9, 1) : part(t),
            ang = Math.atan2(y - QY, x - QX);
          return {
            s: k ? 0.4 + 0.8 * p : 0.25 + 0.75 * E(t, t1, tToutes),
            x: Math.cos(ang) * 260 * p,
            y: Math.sin(ang) * 120 * p - 620 * p * p,
            a: 1 - E(p, 0.8, 1),
          };
        },
      });
    }
    if (i % 4 === 0) sfx(tb, "pop", 0.2);
  });
  sfx(tCreux - 0.4, "tic", 0.3);
  sfx(tToutes + 0.1, "pschitt", 0.5);
  sfx(tPoints, "bulles", 0.3);
  label(120, 100, "DES MILLIERS DE CREUX", { tin: tCreux - 0.2, tout: tToutes - 0.2 });
  S.cam = (t) =>
    t < Z2
      ? camKeys([
          [M0 - 0.2, { x: 1100, y: 560, z: 1.2 }],
          [tBout, { x: 1080, y: 540, z: 1.26 }, "lin"],
          [tJet, { x: 960, y: 500, z: 1.1 }, "io"],
          [tJet + 0.7, { x: 940, y: -300, z: 0.8 }, "io"],
          [tGeant + 0.3, { x: 940, y: -700, z: 0.72 }, "lin"],
          [Z2, { x: 940, y: -760, z: 0.74 }, "lin"],
        ])(t)
      : camKeys([
          [Z2, { x: QX, y: QY - 40, z: 0.9 }],
          [tRug - 0.3, { x: QX, y: QY - 40, z: 0.94 }, "lin"],
          [tRug + 0.2, { x: QX + 380, y: QY - 200, z: 1.7 }, "io"],
          [tCreux - 0.3, { x: QX + 390, y: QY - 200, z: 1.76 }, "lin"],
          [tCreux + 0.2, { x: QX - 300, y: QY + 140, z: 1.6 }, "io"],
          [tPoints - 0.3, { x: QX - 310, y: QY + 140, z: 1.66 }, "lin"],
          [tPoints + 0.3, { x: QX, y: QY - 20, z: 1.0 }, "io"],
          [tToutes, { x: QX, y: QY - 30, z: 1.04 }, "lin"],
          [tMeme + 0.3, { x: QX, y: QY - 260, z: 0.86 }, "io"],
          [C.PIQUE1 + 0.3, { x: QX, y: QY - 280, z: 0.9 }, "lin"],
        ])(t);
  S.ones = (t) => t > tJet - 0.2 && t < tJet + 1.2;
}
// ===== Décor F : le chaud et le froid (zone 1 : les deux verres ; zone 2 : le frigo) =====
{
  const S = set("F", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    F0 = C.CHAUD1,
    tChaud = cue("f-1", "chaud"),
    tPlat = cue("f-1", "plat"),
    tFroide = cue("f-2", "froide"),
    tGarde = cue("f-2", "garde"),
    tChaude = cue("f-2", "chaude"),
    tFiler = cue("f-2", "filer"),
    tVoila = cue("f-2", "Voilà"),
    tRange = cue("f-2", "range"),
    tFrais = cue("f-2", "frais"),
    ZC = tVoila - 0.25,
    GY = 840,
    LX = 520, // le verre au frais
    RX = 1400, // le verre au soleil
    X2 = 3400;
  // ---------- zone 1 ----------
  P({
    pts: rect(-600, -700, 1560, 2500),
    fill: "#cfe6f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(960, -700, 1700, 2500),
    fill: "#fbe2bd",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(RX + 200, 120, 800, 560, "#fff0a0", { a: 0.7 });
  // le soleil, côté chaud
  group({ pivot: [RX + 300, 150], anim: (t) => ({ r: t * 14 }) }, () => {
    P({
      pts: starPts(RX + 300, 150, 190, 120, 12),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  });
  P({
    pts: oval(RX + 300, 150, 110, 110, 22),
    smooth: true,
    fill: "#ffb52e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) => frimousse(w, h, 1.6),
  });
  // la neige, côté froid
  for (let i = 0; i < 12; i++)
    P({
      pts: starPts(0, 0, 16, 6, 6),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * (0.12 + 0.03 * (i % 3)) + rnd(i * 7 + 1), 1);
        return {
          x: -200 + rnd(i * 3 + 2) * 1100 + 30 * Math.sin(t + i),
          y: -100 + 900 * u,
          r: t * 40 + i * 30,
        };
      },
    });
  P({
    pts: rect(-600, GY, 3300, 60, 3, 2),
    fill: "#c98f52",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-600, GY + 56, 3300, 900),
    fill: "#e7d6b4",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  const verre66 = (x, froid) => {
    const W = 320,
      H = 460,
      haut = GY - H + 70;
    P({
      pts: [
        [x - W / 2 + 8, haut],
        [x + W / 2 - 8, haut],
        [x + W / 2 - 28, GY - 10],
        [x - W / 2 + 28, GY - 10],
      ],
      fill: SODA,
      stock: "none",
      lift: 0,
      jmp: 0,
    });
    // les bulles : au frais elles restent, au chaud elles filent
    for (let i = 0; i < 9; i++) {
      const bx = x - 100 + (i % 3) * 100 + (i > 5 ? 20 : 0),
        by = GY - 80 - Math.floor(i / 3) * 110,
        tf = i < 4 ? tChaud + 0.2 + i * 0.4 : tChaude + 0.1 + (i - 4) * 0.22; // au chaud : l'instant où elle s'en va
      bulleGaz(bx, by, 30, {
        flow: true,
        lift: 1,
        yeux: true,
        show: (t) => froid || t < tf + 1.1,
        anim: (t) => {
          const u = froid ? 0 : E(t, tf, tf + 1.1);
          return {
            y: 8 * Math.sin(t * 2.4 + i) - (by - haut + 400) * u,
            x: 6 * Math.sin(t * 1.9 + i * 2) + 60 * Math.sin(u * 6 + i) * u,
            s: 1 + (froid ? 0.12 * wob(t, tGarde + i * 0.04, 5, 7) : 0.3 * u),
            a: 1 - E(u, 0.85, 1),
          };
        },
      });
      if (!froid && i % 3 === 0) sfx(tf, "pop", 0.16);
    }
    if (froid)
      for (let k = 0; k < 3; k++)
        P({
          pts: rrect(x - 110 + k * 80, haut - 30 + (k % 2) * 16, 70, 70, 12, 3),
          fill: "#e2f4fc",
          alpha: 0.85,
          stock: "sugar",
          lift: 2,
          jmp: 0,
          rot: k * 14 - 12,
          flow: true,
          anim: (t) => ({ y: 6 * Math.sin(t * 2 + k), r: 4 * Math.sin(t * 1.4 + k) }),
        });
    P({
      pts: [
        [x - W / 2, GY - H],
        [x + W / 2, GY - H],
        [x + W / 2 - 24, GY],
        [x - W / 2 + 24, GY],
      ],
      fill: "#d4ecf4",
      alpha: 0.36,
      stock: "none",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.08}L${w * 0.2} ${h * 0.9}" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".8"/><rect x="0" y="0" width="${w}" height="10" fill="#fff" opacity=".7"/>`,
    });
  };
  verre66(LX, true);
  verre66(RX, false);
  thermometre(LX - 330, GY - 260, { h: 380, niveau: () => 0.22, fill: "#3f7fb0" });
  thermometre(RX + 330, GY - 260, {
    h: 380,
    niveau: (t) => 0.5 + 0.38 * E(t, F0, tChaud + 0.4),
    fill: "#e4572e",
  });
  // le verre chaud est tout plat : un visage déçu
  panneau(RX - 130, 250, 260, 84, "TOUT PLAT", {
    tin: tChaude + 0.3,
    from: [0, 100, 0],
    snd: "pop",
    fs: 40,
  });
  panneau(LX - 150, 250, 300, 84, "ÇA PÉTILLE", {
    tin: tGarde,
    from: [0, 100, 0],
    snd: "pop",
    fs: 40,
  });
  pastilleQ(RX - 320, 300, tPlat - 0.2, tFroide - 0.2);
  // ---------- zone 2 : le frigo ----------
  mur66("#f4e4bf", X2 - 600, 3200);
  P({
    pts: rect(X2 - 600, 880, 3200, 800),
    fill: "#c9b48e",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  const FX = X2 + 960;
  P({
    pts: rrect(FX - 330, 60, 660, 840, 36, 6),
    fill: "#e8edf0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rrect(FX - 290, 100, 580, 760, 20, 5),
    fill: "#bfe3f5",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  lueur(FX, 300, 500, 500, "#ffffff", { a: 0.6 });
  for (const y of [360, 620])
    P({ pts: rect(FX - 290, y, 580, 20), fill: "#8fb7cc", stock: "sugar", lift: 2, jmp: 0 });
  // les canettes au frais, chacune avec son bonnet
  [
    [-170, 360, ROUGE],
    [40, 360, "#3a9d6e"],
    [-60, 620, "#3f7fb0"],
    [160, 620, ROUGE],
    [-180, 860, "#3a9d6e"],
    [60, 860, "#3f7fb0"],
  ].forEach(([dx, y, c], i) => {
    canette(FX + dx, y, {
      s: 0.72,
      fill: c,
      anim: (t) => ({
        y: -10 * wob(t, tFrais + i * 0.06, 4, 6),
        r: 2 * Math.sin(t * 20 + i) * E(t, tFrais, tFrais + 0.2),
      }),
      more: (b) =>
        P({
          ...b,
          pts: [
            [FX + dx - 50, y - 190],
            [FX + dx, y - 262],
            [FX + dx + 50, y - 190],
          ],
          smooth: true,
          fill: i % 2 ? "#5a6ab0" : "#e4572e",
          stock: "coton",
          lift: 3,
          extra: (w, h) => `<circle cx="${w / 2}" cy="12" r="14" fill="#fbf8f0"/>`,
        }),
    });
  });
  // la porte : elle s'ouvre
  P({
    pts: rrect(FX - 330, 60, 660, 840, 36, 6),
    fill: "#f4f7f8",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [FX - 330, 480],
    flow: true,
    anim: (t) => ({ sx: 1 - 0.86 * E(t, tRange - 0.3, tRange + 0.3) }),
    extra: (w, h) =>
      `<rect x="${w - 70}" y="${h * 0.34}" width="26" height="${h * 0.3}" rx="12" fill="#aab3bc"/>`,
  });
  sfx(tRange - 0.3, "porte", 0.3);
  sfx(tFrais, "chime", 0.3);
  nounours(X2 + 1560, 940, {
    s: 1.9,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [tRange - 0.2, 30],
            [tRange + 0.2, 110],
          ])
        : 14,
    anim: (t) => ({ y: -16 * wob(t, tFrais, 4, 6) }),
  });
  label(120, 100, "AU FRAIS !", { tin: tFrais - 0.1, tout: C.IDEE1 - 0.15 });
  S.cam = camKeys([
    [F0 - 0.2, { x: RX + 40, y: 520, z: 1.3 }],
    [tPlat, { x: RX + 20, y: 520, z: 1.36 }, "lin"],
    [tFroide - 0.2, { x: 960, y: 520, z: 1.0 }, "io"],
    [tFroide + 0.2, { x: LX + 80, y: 540, z: 1.4 }, "io"],
    [tChaude - 0.3, { x: LX + 90, y: 540, z: 1.46 }, "lin"],
    [tChaude + 0.2, { x: RX + 30, y: 500, z: 1.3 }, "io"],
    [ZC - 0.02, { x: RX + 20, y: 470, z: 1.36 }, "lin"],
    [ZC, { x: FX + 160, y: 520, z: 1.0 }, "hold"],
    [tRange, { x: FX + 150, y: 520, z: 1.04 }, "lin"],
    [tFrais + 0.2, { x: FX + 40, y: 500, z: 1.3 }, "io"],
    [C.IDEE1 + 0.3, { x: FX + 40, y: 500, z: 1.36 }, "lin"],
  ]);
}
// ===== Décor R : le raisin sec de très près ; ses rides, ses bouées =====
{
  const S = set("R", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    R0 = C.RIDES1,
    tRides = cue("y-1", "rides"),
    tPointsR = cue("y-1", "points"),
    tAccr = cue("y-1", "s'y"),
    tBoueesR = cue("y-1", "bouées"),
    tSoul = cue("y-1", "soulèvent"),
    tHaut = cue("y-1", "haut"),
    tEclat = cue("y-1", "éclatent"),
    tRepl = cue("y-1", "replonge"),
    RX = 960,
    FOND = 1500, // là où le raisin repose
    SURF = 0, // la surface du soda
    course = FOND - 240 - SURF,
    // la hauteur du raisin : 0 au fond, 1 à la surface
    niv = (t) => E(t, tSoul - 0.1, tHaut + 0.2) * (1 - E(t, tRepl - 0.3, tRepl + 1.3)),
    ry = (t) => FOND - 170 - course * niv(t);
  // au-dessus de la surface : le mur de la cuisine ; dessous : le soda
  P({
    pts: rect(-700, -1500, 3400, 1500),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  fondSoda(-700, SURF, 3400, 2300);
  P({
    pts: band(-700, 2700, SURF - 26, SURF + 20, 4, 10, 160),
    fill: "#fbf8f0",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: 30 * Math.sin(t * 1.4) }),
  });
  bubbles(-100, SURF + 20, 2100, FOND + 100, 34, { r: 12, fill: "#fbf8f0", speed: 170, jmp: 0 });
  // le fond du verre
  P({
    pts: rect(-700, FOND, 3400, 800),
    fill: "#d4ecf4",
    alpha: 0.7,
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // le raisin, ses rides, et les bulles qui s'y accrochent
  const BU = [
    [-200, -90, 60],
    [-70, -170, 70],
    [90, -165, 64],
    [215, -80, 58],
    [-250, 40, 46],
    [255, 50, 48],
    [0, -60, 40],
  ];
  group(
    {
      pivot: [RX, FOND - 170],
      flow: true,
      anim: (t) => ({
        y: -course * niv(t),
        x: 40 * Math.sin(t * 1.8) * niv(t),
        r: 5 * Math.sin(t * 2.2) + 8 * wob(t, tEclat, 4, 6),
      }),
    },
    () => {
      P({
        pts: blob(RX, FOND - 170, 250, 180, 14, 5, 0.2),
        smooth: true,
        fill: "#6b3a2e",
        stock: "roche",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.12} ${h * 0.4}q${w * 0.14} ${h * 0.16} ${w * 0.3} 0M${w * 0.56} ${h * 0.3}q${w * 0.14} ${h * 0.16} ${w * 0.3} 0M${w * 0.2} ${h * 0.74}q${w * 0.16} ${-h * 0.14} ${w * 0.3} 0M${w * 0.58} ${h * 0.78}q${w * 0.12} ${-h * 0.12} ${w * 0.24} 0M${w * 0.3} ${h * 0.16}q${w * 0.1} ${h * 0.1} ${w * 0.22} 0" stroke="#4a241c" stroke-width="14" fill="none" stroke-linecap="round"/>`,
        over: (w, h) =>
          `<g transform="translate(${w * 0.3} ${h * 0.34})">${frimousse(w * 0.4, h * 0.44, 3.4)}</g>`,
      });
      BU.forEach(([dx, dy, r], i) => {
        const tb = tPointsR - 0.3 + i * 0.12,
          te = tEclat + i * 0.07;
        // la bouée rayée, autour de la bulle
        P({
          pts: anneau(RX + dx, FOND - 170 + dy, r + 8, 22),
          fill: i % 2 ? "#e4572e" : "#fbf8f0",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          flow: true,
          pivot: [RX + dx, FOND - 170 + dy],
          show: (t) => t > tBoueesR - 0.15 + i * 0.04 && t < te,
          anim: (t) => ({
            s:
              E(t, tBoueesR - 0.15 + i * 0.04, tBoueesR + i * 0.04) +
              0.25 * wob(t, tBoueesR + i * 0.04, 5, 7),
          }),
          extra: (w, h) =>
            [0, 1, 2, 3]
              .map(
                (k) =>
                  `<path d="M${w / 2} ${h / 2}L${f1(w / 2 + Math.cos(k * 1.57 + 0.4) * w)} ${f1(h / 2 + Math.sin(k * 1.57 + 0.4) * h)}L${f1(w / 2 + Math.cos(k * 1.57 + 0.9) * w)} ${f1(h / 2 + Math.sin(k * 1.57 + 0.9) * h)}Z" fill="${i % 2 ? "#fbf8f0" : "#e4572e"}"/>`,
              )
              .join(""),
        });
        bulleGaz(RX + dx, FOND - 170 + dy, r, {
          flow: true,
          lift: 2,
          show: (t) => t > tb && t < te,
          anim: (t) => ({
            s: 0.15 + 0.85 * E(t, tb, tAccr + 0.3 + i * 0.05) + 0.06 * Math.sin(t * 5 + i),
          }),
        });
        if (i % 2 === 0) sfx(tb, "pop", 0.2);
        sfx(te, "pop", 0.26);
      });
    },
  );
  // en haut, les bulles éclatent
  BU.forEach(([dx, dy], i) =>
    eclat(RX + dx, FOND - 170 + dy - course, tEclat + i * 0.07, { n: 6, r: 70 }),
  );
  sfx(tRepl, "plouf", 0.3);
  sfx(R0 + 0.2, "bulles", 0.3);
  label(120, 100, "LES RIDES", { tin: tRides - 0.1, tout: tAccr - 0.2 });
  // la caméra suit le raisin
  const suit = camKeys([
    [R0 - 0.2, { x: RX, y: 0, z: 1.5 }],
    [tRides, { x: RX + 60, y: -60, z: 1.9 }, "io"],
    [tPointsR, { x: RX + 60, y: -60, z: 1.96 }, "lin"],
    [tAccr, { x: RX, y: -40, z: 1.5 }, "io"],
    [tBoueesR + 0.4, { x: RX, y: -40, z: 1.56 }, "lin"],
    [tSoul, { x: RX, y: -60, z: 1.2 }, "io"],
    [tHaut + 0.2, { x: RX, y: -40, z: 1.1 }, "lin"],
    [tEclat + 0.5, { x: RX, y: -120, z: 1.3 }, "io"],
    [tRepl, { x: RX, y: -100, z: 1.2 }, "lin"],
    [C.BAL1 + 0.3, { x: RX, y: -40, z: 1.1 }, "lin"],
  ]);
  S.cam = (t) => {
    const k = suit(t);
    return { x: k.x, y: ry(t) + k.y, z: k.z };
  };
  S.ones = (t) => t > tEclat - 0.2 && t < tEclat + 0.8;
}
