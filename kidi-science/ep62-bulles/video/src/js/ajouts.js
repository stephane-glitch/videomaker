/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 62, refonte du 28/12/2026 : les décors ajoutés
// (deux bulles collées, la bulle gelée, la plus grosse bulle du monde)
const txt62 = (w, h, t, fs, fill = INK, dy = 0) =>
  `<text x="${w / 2}" y="${h / 2 + fs * 0.35 + dy}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
const signe62 = (x, y, r, s, o = {}) =>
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
    over: (w, h) => txt62(w, h, s, r * 1.4, o.ink || INK),
  });
// le ciel et l'herbe (ou la neige) d'un jardin
function dehors62(ciel, sol, gy = 820, x0 = -600, w = 3200) {
  P({
    pts: rect(x0, -900, w, 2700),
    fill: ciel,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 20, gy + 900, 9, 14, 130),
    fill: sol,
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
}
// ===== Décor D : deux bulles qui se collent partagent un mur =====
{
  const S = set("D", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    D0 = C.DEUX1,
    tCollent = cue("g-1", "collent"),
    tPartagent = cue("g-2", "partagent"),
    tMur = cue("g-2", "mur"),
    tEco = cue("g-2", "économiser"),
    tTaille = cue("g-2", "taille"),
    tPlat = cue("g-2", "plat"),
    R = 250,
    CX = 960,
    CY = 470,
    // les deux bulles se rapprochent jusqu'à se coller (leurs centres sont alors à un rayon l'un de l'autre)
    colle = (t) => E(t, tCollent - 0.5, tCollent + 0.1),
    dx = (t) => lerp(420, R / 2, colle(t)),
    H = R * 0.866; // la demi-hauteur du mur
  dehors62("#cfe6f5", "#8fbf5e");
  lueur(300, 160, 900, 600, "#fff6c8", { a: 0.5 });
  cloud(1400, 130, 220, { drift: 10, wrap: 2400 });
  for (const d of [-1, 1])
    bulleSavon(CX, CY, R, {
      flow: true,
      anim: (t) => ({
        x: d * dx(t) + 6 * Math.sin(t * 1.3 + d),
        y: 10 * Math.sin(t * 1.7 + d) - 30 * wob(t, tCollent + 0.1, 4, 6) * d,
        s: 1 + 0.05 * wob(t, tCollent + 0.1, 5, 7),
      }),
    });
  // le mur commun : tout plat quand les deux bulles ont la même taille
  P({
    pts: rrect(CX - 9, CY - H, 18, 2 * H, 8, 3),
    fill: "#ffffff",
    alpha: 0.9,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [CX, CY],
    flow: true,
    show: (t) => t > tCollent + 0.05,
    anim: (t) => ({
      sy: E(t, tCollent + 0.05, tCollent + 0.3),
      y: 10 * Math.sin(t * 1.7),
      sx: 1 + 1.2 * wob(t, tMur, 4, 6) + 1.2 * wob(t, tPlat, 4, 6),
    }),
  });
  sfx(tCollent + 0.1, "pop", 0.3);
  // la peau économisée : les deux morceaux devenus inutiles tombent
  for (const d of [-1, 1]) {
    const arc = [];
    for (let k = 0; k <= 10; k++) {
      const a2 = ((-60 + k * 12) * Math.PI) / 180;
      arc.push([CX - (d * R) / 2 + d * R * Math.cos(a2), CY + R * Math.sin(a2)]);
    }
    P({
      pts: strip(arc, 16),
      smooth: true,
      fill: d < 0 ? "#f6b0e0" : "#9fe0c0",
      alpha: 0.9,
      stock: "none",
      lift: 0,
      jmp: 0,
      pivot: [CX + (d * R) / 2, CY],
      flow: true,
      show: (t) => t > tEco - 0.3 && t < tEco + 1.6,
      anim: (t) => {
        const u = E(t, tEco, tEco + 1.4);
        return {
          x: d * 260 * u,
          y: 700 * u * u - 80 * Math.sin(Math.PI * u),
          r: d * 160 * u,
          a: E(t, tEco - 0.3, tEco - 0.1) * (1 - E(u, 0.8, 1)),
        };
      },
    });
  }
  sfx(tEco, "whoosh", 0.2);
  // la règle qui vérifie : le mur est bien droit
  P({
    pts: rect(CX + 34, CY - 290, 70, 580, 2, 2),
    fill: "#f2c230",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tTaille + 0.3,
    from: [500, -200, 20],
    snd: "tic",
    extra: (w, h) =>
      Array.from(
        { length: 19 },
        (_, i) =>
          `<rect x="0" y="${20 + i * 30}" width="${i % 5 ? 20 : 36}" height="4" fill="${INK}"/>`,
      ).join(""),
  });
  verdict(CX + 240, CY - 330, true, { r: 80, tin: tPlat });
  // les deux flèches « même taille »
  for (const d of [-1, 1])
    P({
      pts: rect(CX + d * 250 - 150, CY + 300, 300, 70, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tTaille - 0.2 + (d > 0 ? 0.12 : 0),
      tout: tPlat + 0.8,
      from: [0, 120, 0],
      snd: d < 0 ? "pop" : false,
      over: (w, h) => txt62(w, h, "même taille", 38),
    });
  label(110, 70, "un seul mur pour deux", { tin: tMur - 0.1, tout: tTaille - 0.4 });
  nounours(260, 1010, {
    s: 1.7,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tCollent, 14],
            [tCollent + 0.2, 140],
          ])
        : 20,
    peur: (t) => t > tCollent && t < tPartagent,
    anim: (t) => ({ y: -18 * wob(t, tCollent + 0.1, 4, 6) - 14 * wob(t, tPlat, 4, 6) }),
  });
  S.cam = camKeys([
    [D0 - 0.2, { x: 960, y: 520, z: 1.0 }],
    [tCollent, { x: 960, y: 510, z: 1.06 }, "lin"],
    [tCollent + 0.5, { x: 980, y: 480, z: 1.3 }, "io"],
    [tMur - 0.2, { x: 980, y: 476, z: 1.36 }, "lin"],
    [tMur + 0.3, { x: 960, y: 470, z: 1.9 }, "io"],
    [tTaille - 0.3, { x: 960, y: 470, z: 1.96 }, "lin"],
    [tTaille + 0.2, { x: 980, y: 500, z: 1.15 }, "io"],
    [C.COUL1 + 0.3, { x: 990, y: 496, z: 1.2 }, "lin"],
  ]);
}
// ===== Décor W : par grand froid, la bulle gèle =====
{
  const S = set("W", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    W0 = C.GEL1,
    tHiver = cue("h-1", "l'hiver"),
    tFroid = cue("h-2", "froid"),
    tGele2 = cue("h-2", "gèle"),
    tEtoiles = cue("h-2", "étoiles"),
    tDevient = cue("h-2", "devient"),
    tGivre = cue("h-2", "givre"),
    BX = 1000,
    BY = 480,
    R = 270,
    givre = (t) => E(t, tDevient - 0.2, tGivre + 0.4);
  dehors62("#dce8ef", "#ffffff", 800);
  P({
    pts: band(-600, 2600, 520, 830, 3, 70, 260),
    fill: "#eef4f8",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  sapin(330, 830, { s: 1.5 });
  sapin(1720, 800, { s: 1.1 });
  neigeTombe(22, { r: 9 });
  // le thermomètre plonge sous zéro
  thermometre(1560, 360, {
    h: 400,
    niveau: (t) => 0.5 - 0.38 * E(t, W0 + 0.2, tFroid + 0.4),
    fill: "#3f7fb0",
  });
  // la bulle, puis sa peau qui givre
  bulleSavon(BX, BY, R, {
    flow: true,
    anim: (t) => ({
      y: 8 * Math.sin(t * 1.5) * (1 - givre(t)),
      s: 1 + 0.04 * wob(t, tGele2, 5, 7),
    }),
  });
  P({
    pts: oval(BX, BY, R, R, 36),
    smooth: true,
    fill: "#f4fbff",
    stock: "coton",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tDevient - 0.2,
    anim: (t) => ({ a: 0.8 * givre(t) }),
  });
  // les étoiles de glace poussent sur la peau
  [
    [-110, -90, 0.9, 0],
    [90, -120, 0.7, 2],
    [130, 60, 1.0, 1],
    [-60, 110, 0.8, 0],
    [-170, 30, 0.6, 2],
    [10, -10, 0.7, 1],
    [40, 170, 0.6, 0],
  ].forEach(([dx, dy, s, style], i) => {
    const t0 = tEtoiles - 0.4 + i * 0.22;
    flocon(BX + dx, BY + dy, {
      s,
      style,
      pousse: (t) => E(t, t0, t0 + 0.9),
      show: (t) => t > t0,
      anim: (t) => ({ r: 20 * E(t, t0, t0 + 0.9) + i * 12 }),
    });
    sfx(t0, "glacons", 0.16);
  });
  sfx(tGivre + 0.2, "chime", 0.3);
  eclat(BX, BY - R, tGivre + 0.3, { n: 8, r: 120 });
  signe62(BX + 330, BY - 300, 70, "?", { tin: tHiver, tout: tFroid });
  label(110, 70, "par grand froid, la bulle gèle", { tin: tGele2 - 0.2, tout: tDevient - 0.3 });
  S.cam = camKeys([
    [W0 - 0.2, { x: 1000, y: 520, z: 1.05 }],
    [tFroid, { x: 1020, y: 510, z: 1.1 }, "lin"],
    [tFroid + 0.4, { x: 1240, y: 440, z: 1.4 }, "io"],
    [tGele2, { x: 1240, y: 440, z: 1.44 }, "lin"],
    [tEtoiles - 0.3, { x: BX, y: BY, z: 1.5 }, "io"],
    [tDevient - 0.2, { x: BX - 20, y: BY, z: 1.9 }, "lin"],
    [tGivre + 0.3, { x: BX, y: BY + 20, z: 1.2 }, "io"],
    [C.REC1 + 0.3, { x: BX, y: BY + 20, z: 1.25 }, "lin"],
  ]);
}
// ===== Décor X : la plus grosse bulle du monde ; assez grande pour avaler une voiture =====
{
  const S = set("X", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    X0 = C.REC1,
    tGrosse = cue("r-1", "grosse"),
    tGeante = cue("r-2", "Géante"),
    tAvaler = cue("r-2", "avaler"),
    tVoiture = cue("r-2", "voiture"),
    GY = 860,
    grandit = (t) => E(t, X0 + 0.3, tGeante + 0.5),
    VX = 1300; // là où la voiture s'arrête
  dehors62("#bfe3f5", "#8fbf5e", GY);
  lueur(1500, 140, 900, 600, "#fff6c8", { a: 0.5 });
  cloud(400, 120, 240, { drift: 12, wrap: 2600 });
  arbre(200, GY, { s: 1.3 });
  arbre(1850, GY, { s: 1.1 });
  // le souffleur et ses deux longues perches
  nounours(420, GY + 150, {
    s: 1.8,
    bras: (t, d) => 120 + 14 * Math.sin(t * 2 + d),
    peur: (t) => t > tAvaler,
  });
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [420 + d * 190, GY - 240],
          [420 + d * 150, GY - 760],
        ],
        16,
        10,
      ),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      flow: true,
      pivot: [420 + d * 190, GY - 240],
      anim: (t) => ({ r: d * 6 * Math.sin(t * 2) }),
    });
  // la voiture arrive et s'arrête
  group(
    {
      pivot: [0, GY + 60],
      flow: true,
      anim: (t) => ({
        x: 2700 - (2700 - VX) * E(t, tAvaler - 1.1, tAvaler - 0.1),
        y: -8 * Math.abs(Math.sin(t * 9)) * (1 - E(t, tAvaler - 0.3, tAvaler - 0.1)),
      }),
    },
    () => {
      voiture(0, GY + 60, { s: 1.5, jmp: 0 });
    },
  );
  sfx(tAvaler - 1.0, "whoosh", 0.2);
  // la bulle géante : elle grossit, ondule, et avale la voiture
  group(
    {
      pivot: [600, GY - 500],
      flow: true,
      anim: (t) => ({
        x: lerp(0, VX - 620, E(t, tGeante, tVoiture)),
        y: lerp(0, 330, E(t, tGeante + 0.3, tVoiture)),
        s: 0.12 + 0.88 * grandit(t),
        sx: 1 + 0.06 * Math.sin(t * 3.1),
        sy: 1 + 0.06 * Math.cos(t * 2.7),
      }),
    },
    () => {
      bulleP(blob(600, GY - 500, 560, 400, 16, 4, 0.06));
    },
  );
  sfx(X0 + 0.3, "gonfle", 0.4);
  onomato("GÉANTE !", tGeante, 1080, 110, { size: 110, dur: 1.2 });
  signe62(1500, 300, 70, "?", { tin: tGrosse, tout: tGeante - 0.1 });
  sfx(tVoiture, "chime", 0.3);
  S.cam = camKeys([
    [X0 - 0.2, { x: 760, y: 520, z: 1.3 }],
    [tGeante, { x: 800, y: 500, z: 1.1 }, "lin"],
    [tAvaler, { x: 1000, y: 520, z: 1.0 }, "io"],
    [tVoiture + 0.3, { x: 1160, y: 600, z: 1.2 }, "io"],
    [C.JAR3 + 0.3, { x: 1170, y: 600, z: 1.26 }, "lin"],
  ]);
}
