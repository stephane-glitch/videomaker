/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor V : un village anglais, le jour du championnat du monde de course d'escargots =====
{
  const S = set(
    "V",
    [
      ["sky", 0.08],
      ["far", 0.3, 2],
      ["mid", 0.6],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const V0 = COUPE.COURSE,
    GY = 900,
    tTrop = cue("c-2", "Trop"),
    tVite = cue("c-2", "vite"),
    tAngl = cue("v-1", "Angleterre"),
    tExiste = cue("v-1", "existe"),
    tChamp = cue("v-1", "championnat"),
    tCourse = cue("v-1", "course"),
    FIN = COUPE.TABLE;
  // le ciel et ses nuages
  P({
    layer: "sky",
    pts: rect(-600, -600, 3200, 2400),
    fill: "#bfe0f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  cloud(300, 160, 300, { layer: "sky", drift: 6, wrap: 2600 });
  cloud(1300, 240, 240, { layer: "sky", drift: 4, wrap: 2600 });
  // les collines, l'église, les maisons
  P({
    layer: "far",
    pts: band(-800, 3000, 560, 1500, 3, 60, 320),
    smooth: true,
    fill: "#a8cf82",
    stock: "roche",
    lift: 0,
    jmp: 0,
    res: 0.6,
  });
  // l'église : la nef, le clocher, son toit pointu, l'horloge
  P({
    layer: "far",
    pts: rect(1340, 420, 330, 230, 3, 2),
    fill: "#d9c9a6",
    stock: "roche",
    lift: 2,
    jmp: 0,
  });
  P({
    layer: "far",
    pts: [
      [1320, 430],
      [1505, 320],
      [1690, 430],
    ],
    fill: "#8a6a5a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    layer: "far",
    pts: rect(1220, 250, 140, 400, 3, 2),
    fill: "#e2d5b4",
    stock: "roche",
    lift: 3,
    jmp: 0,
  });
  P({
    layer: "far",
    pts: [
      [1205, 260],
      [1290, 90],
      [1375, 260],
    ],
    fill: "#7d5a4a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({
    layer: "far",
    pts: oval(1290, 340, 34, 34, 16),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w / 2} ${h / 2}V${h * 0.22}M${w / 2} ${h / 2}H${w * 0.7}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  });
  for (const x of [1400, 1500, 1600])
    P({
      layer: "far",
      pts: rrect(x, 500, 40, 100, 18, 3),
      fill: "#5a7f9a",
      stock: "sugar",
      lift: 0,
      jmp: 0,
    });
  maison(420, 660, { layer: "far", s: 0.9, jmp: 0 });
  maison(820, 640, { layer: "far", s: 0.7, jmp: 0 });
  arbre(120, 700, { layer: "far" });
  arbre(1820, 700, { layer: "far" });
  arbre(1050, 660, { layer: "far" });
  // le pré de la fête
  P({
    layer: "mid",
    pts: band(-800, 3000, 700, 1500, 7, 14, 200),
    fill: "#8fbf62",
    stock: "roche",
    lift: 2,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".22"/>`,
  });
  // le barnum rayé, à gauche
  P({
    layer: "mid",
    pts: rect(-60, 480, 520, 330, 3, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-stripe)" opacity=".5"/>`,
  });
  P({
    layer: "mid",
    pts: [
      [-110, 490],
      [200, 330],
      [510, 490],
    ],
    fill: "#d9503f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // les fanions : deux guirlandes en travers du ciel
  for (const [x0, y0, x1, y1, n] of [
    [-200, 150, 1000, 110, 13],
    [900, 100, 2150, 190, 14],
  ])
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n,
        x = lerp(x0, x1, u),
        y = lerp(y0, y1, u) + 90 * Math.sin(Math.PI * u);
      P({
        layer: "mid",
        pts: [
          [x - 34, y],
          [x + 34, y],
          [x, y + 74],
        ],
        fill: ["#d9503f", "#fbf8f0", "#2c5fa8", "#f2b134"][k % 4],
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ r: 9 * Math.sin(t * 2.4 + k * 0.8) }),
      });
    }
  // le drapeau du pays, sur son mât
  P({ pts: rect(1700, 250, 16, 660, 2, 2), fill: "#8a5a2c", stock: "kraft", lift: 4, jmp: 0 });
  P({
    pts: rect(1716, 260, 270, 170, 3, 3),
    fill: "#2c4f9a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [1716, 345],
    tin: tAngl - 0.15,
    from: [0, 260, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ sx: 1 + 0.04 * Math.sin(t * 4), r: 2 * Math.sin(t * 3) }),
    over: (w, h) =>
      `<path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#fff" stroke-width="30"/><path d="M0 0L${w} ${h}M${w} 0L0 ${h}" stroke="#d9503f" stroke-width="11"/><path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fff" stroke-width="50"/><path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#d9503f" stroke-width="28"/>`,
  });
  // la banderole, entre deux poteaux
  for (const x of [520, 1420])
    P({ pts: rect(x - 9, 300, 18, 620, 2, 2), fill: "#8a5a2c", stock: "kraft", lift: 4, jmp: 0 });
  P({
    pts: rect(500, 300, 940, 190, 4, 4),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tChamp - 0.2,
    from: [0, -260, -4],
    snd: "pop",
    flow: true,
    anim: (t) => ({ r: 0.8 * Math.sin(t * 1.7) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#d9503f">CHAMPIONNAT DU MONDE</text><text x="${w / 2}" y="${h * 0.82}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#2c4f9a">DE COURSE D'ESCARGOTS</text>`,
  });
  // la table ronde et sa nappe blanche, vue de côté ; dessus, les coureurs attendent
  P({ pts: rect(940, 820, 40, 100), fill: "#8a5a2c", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: [
      [640, 720],
      [1280, 720],
      [1310, 850],
      [610, 850],
    ],
    fill: "#fffdf6",
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect y="${h * 0.34}" width="${w}" height="12" fill="#d9503f" opacity=".8"/><rect y="${h * 0.6}" width="${w}" height="8" fill="#d9503f" opacity=".5"/>`,
  });
  P({ pts: rrect(620, 700, 680, 34, 16, 3), fill: "#fffdf6", stock: "coton", lift: 7, jmp: 0 });
  [
    [760, 1, "#c8763a", "3"],
    [880, 1, "#a85a2a", "7"],
    [1010, -1, "#d9924a", "1"],
    [1140, -1, "#b8683a", "5"],
  ].forEach(([x, d, c, n], i) =>
    escargot(x, 702, {
      s: 0.3,
      d,
      coquille: c,
      dossard: n,
      anim: (t) => ({ y: -5 * Math.abs(Math.sin(t * 5 + i)) }),
    }),
  );
  // le public : le nounours et des souris, qui sautent d'impatience
  nounours(330, GY + 20, {
    s: 1.5,
    bras: (t, d) => 120 + 30 * Math.sin(t * 7 + d),
    anim: (t) => ({ y: -24 * Math.abs(Math.sin(t * 4.2)) }),
  });
  [
    [560, 0.9, 0],
    [1400, 1.0, 1.3],
    [1560, 0.8, 2.2],
  ].forEach(([x, s, ph]) =>
    souris(x, GY + 16, {
      s,
      bras: (t, d) => 110 + 40 * Math.sin(t * 8 + ph + d),
      anim: (t) => ({ y: -30 * Math.abs(Math.sin(t * 5 + ph)) }),
    }),
  );

  S.cam = camKeys([
    [V0 - 0.2, { x: 900, y: 500, z: 1.0 }],
    [tAngl, { x: 940, y: 510, z: 1.05 }, "lin"],
    [tAngl + 0.5, { x: 1500, y: 430, z: 1.5 }, "io"],
    [tExiste, { x: 1480, y: 430, z: 1.54 }, "lin"],
    [tChamp + 0.2, { x: 970, y: 440, z: 1.34 }, "io"],
    [tCourse, { x: 970, y: 470, z: 1.4 }, "lin"],
    [tCourse + 0.5, { x: 960, y: 700, z: 2.2 }, "io"],
    [FIN + 0.3, { x: 960, y: 706, z: 2.34 }, "lin"],
  ]);
}
// ===== Décor W : la table de course vue de dessus. Les coureurs partent du centre et filent (lentement) vers le grand cercle =====
{
  const S = set(
    "W",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const W0 = COUPE.TABLE,
    CX = 960,
    CY = 560,
    RF = 450, // le rayon du grand cercle : 33 centimètres
    tDepart = cue("v-1", "départ"),
    tCriant = cue("v-1", "criant"),
    tMarques = cue("v-1", "marques"),
    tPrets = cue("v-1", "prêts"),
    tLent = cue("v-1", "lentement"),
    tGo = lineEnd("v-1") - 0.1,
    tRecord = cue("v-2", "record"),
    tNomme = cue("v-3", "nommé"),
    tArchie = cue("v-3", "Archie"),
    tTrente = cue("v-3", "trente"),
    tCenti = cue("v-3", "centimètres"),
    tDeux = cue("v-3", "deux"),
    tMin = cue("v-3", "minutes"),
    tRegle = cue("v-4", "règle"),
    tLong = cue("v-4", "longueur"),
    tLui = cue("v-5", "lui"),
    tChampion = cue("v-5", "champion"),
    FIN = COUPE.CHAMBRE,
    tArrive = tArchie + 0.5; // Archie touche le grand cercle
  // l'herbe du pré, autour de la table
  P({
    pts: rect(-900, -900, 3700, 2900),
    fill: "#86b85c",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".3"/>`,
  });
  for (const [x, y, r] of [
    [180, 160, 34],
    [1760, 220, 30],
    [240, 960, 36],
    [1700, 900, 32],
    [80, 560, 28],
    [1860, 600, 30],
  ])
    paquerette(x, y, r);
  // la nappe blanche, ronde, un peu humide ; ses deux cercles rouges
  P({
    pts: oval(CX, CY, 530, 530, 60),
    smooth: true,
    fill: "#fffdf6",
    stock: "coton",
    lift: 9,
    jmp: 0,
  });
  P({ pts: bague(CX, CY, RF + 6, 12), fill: "#d9503f", stock: "sugar", lift: 0, jmp: 0 });
  P({ pts: bague(CX, CY, 150, 9), fill: "#d9503f", stock: "sugar", lift: 0, jmp: 0 });
  // quelques gouttes sur la nappe (on la mouille pour que ça glisse)
  for (let i = 0; i < 14; i++) {
    const a = rnd(i * 3.3) * TAU,
      r = 180 + rnd(i * 7.1) * 300;
    P({
      pts: gouttePts(CX + Math.cos(a) * r, CY + Math.sin(a) * r, 8 + (i % 3) * 3),
      smooth: true,
      fill: "#bfe3f2",
      stock: "none",
      lift: 0,
      jmp: 0,
      alpha: 0.8,
    });
  }
  // ----- les six coureurs : ils partent du centre. dist(t) → la distance de leur milieu au centre -----
  const R0 = 122,
    R1 = RF - 68, // quand la tête touche le grand cercle
    lent = (t) => Math.max(0, t - tGo), // le temps de course
    coureurs = [
      // angle, couleur, dossard, vitesse (part du trajet d'Archie), manie
      [-28, "#d9924a", "1", 1, 0],
      [34, "#c8763a", "3", 0.52, 0],
      [96, "#a85a2a", "7", 0.3, 1], // celui-là s'endort
      [152, "#b8683a", "5", 0.66, 0],
      [214, "#cf8a52", "2", 0.42, 2], // celui-là part de travers
      [272, "#9c5a30", "4", 0.58, 0],
    ],
    avance = (t) => E(t, tGo, tArrive) * 0.4 + 0.6 * lin(t, tGo, tArrive); // le trajet d'Archie, de 0 à 1
  coureurs.forEach(([ang, c, n, v, manie], i) => {
    const a = (ang * Math.PI) / 180,
      dist = (t) =>
        R0 + (R1 - R0) * v * avance(t) * (manie === 1 ? 1 - 0.75 * E(t, tGo + 1.5, tGo + 2.5) : 1);
    // sa trace de bave, qui s'allonge derrière lui depuis le centre
    P({
      pts: rect(CX + R0 - 70, CY - 12, R1 - R0 + 10, 24),
      fill: BAVE,
      stock: "none",
      lift: 0,
      jmp: 0,
      alpha: 0.85,
      pivot: [CX + R0 - 70, CY],
      flow: true,
      show: (t) => t > tGo + 0.2,
      anim: (t) => ({
        x: (R0 - 70) * (Math.cos(a) - 1),
        y: (R0 - 70) * Math.sin(a),
        r: ang,
        sx: Math.max(0.001, (dist(t) - R0 - 20) / (R1 - R0 + 10)),
      }),
    });
    escargotDessus(CX, CY, {
      s: 0.5,
      coquille: c,
      dossard: n,
      dossardInk: i === 0 ? "#d9482f" : "#2c4f9a",
      anim: (t) => {
        const d = dist(t),
          tr = t < tGo ? 3 * Math.sin(t * 30 + i) * E(t, tPrets, tPrets + 0.3) : 0, // ils trépignent
          bias = manie === 2 ? 40 * E(t, tGo + 0.5, tGo + 3) : 0;
        return {
          x: d * Math.cos(a) + tr * Math.cos(a),
          y: d * Math.sin(a) + tr * Math.sin(a),
          r: ang + bias + (manie === 2 ? 0 : 2 * Math.sin(t * 3 + i)),
        };
      },
    });
    if (manie === 1)
      letters("Zzz", CX + (R0 + 60) * Math.cos(a) + 40, CY + (R0 + 60) * Math.sin(a) - 60, {
        size: 40,
        tin: tGo + 2.6,
        tout: FIN,
        dt: 0.25,
        snd: false,
        anim: (t, st, k) => ({ y: -8 * Math.sin(t * 2 + k) }),
      });
  });
  // ----- le record : le mètre ruban se déroule du centre jusqu'au grand cercle, le long de la route d'Archie -----
  const aA = (-28 * Math.PI) / 180;
  group({ pivot: [CX, CY], anim: () => ({ r: -28 }) }, () => {
    P({
      pts: rect(CX, CY + 44, RF, 46, 3, 2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [CX, CY + 67],
      flow: true,
      show: (t) => t > tTrente - 0.3,
      anim: (t) => ({ sx: Math.max(0.001, E(t, tTrente - 0.3, tCenti)) }),
      over: (w, h) =>
        Array.from(
          { length: 34 },
          (_, k) =>
            `<path d="M${(k * w) / 33} 0v${k % 5 ? 14 : 26}" stroke="${INK}" stroke-width="${k % 5 ? 3 : 5}"/>`,
        ).join("") +
        [10, 20, 30]
          .map(
            (k) =>
              `<text x="${(k * w) / 33}" y="${h - 4}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="${INK}">${k}</text>`,
          )
          .join(""),
    });
    // la règle de Zoé : trente centimètres, juste un peu plus courte
    P({
      pts: rect(CX, CY + 110, (RF * 30) / 33, 60, 3, 2),
      fill: "#7fc4e6",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      alpha: 0.95,
      tin: tLong - 0.2,
      from: [0, 300, 8],
      snd: "pop",
      over: (w, h) =>
        Array.from(
          { length: 31 },
          (_, k) =>
            `<path d="M${(k * w) / 30} 0v${k % 5 ? 16 : 30}" stroke="${INK}" stroke-width="${k % 5 ? 3 : 5}"/>`,
        ).join("") +
        [0, 10, 20, 30]
          .map(
            (k) =>
              `<text x="${Math.min(w - 16, Math.max(12, (k * w) / 30))}" y="${h - 6}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="${INK}">${k}</text>`,
          )
          .join(""),
    });
  });
  // la couronne de laurier du champion, autour de sa coquille
  for (let k = 0; k < 12; k++) {
    const b = (k / 12) * TAU,
      px = CX + (R1 - 16) * Math.cos(aA),
      py = CY + (R1 - 16) * Math.sin(aA);
    P({
      pts: oval(px + Math.cos(b) * 74, py + Math.sin(b) * 74, 22, 11, 8),
      smooth: true,
      fill: k % 2 ? "#4f8a44" : "#6fa34c",
      stock: "roche",
      lift: 4,
      jmp: 0,
      rot: (b * 180) / Math.PI + 60,
      tin: tArrive + 0.1 + k * 0.03,
      from: [Math.cos(b) * 90, Math.sin(b) * 90, 40],
      snd: k === 0 ? "chime" : false,
    });
  }
  // les confettis de l'arrivée
  eclabousse(tArrive + 0.05, CX + R1 * Math.cos(aA), CY + R1 * Math.sin(aA), 16, {
    fill: "#f2b134",
    r: 12,
    v: 520,
    spread: TAU,
    seed: 3,
  });
  eclabousse(tArrive + 0.1, CX + R1 * Math.cos(aA), CY + R1 * Math.sin(aA), 14, {
    fill: "#d9503f",
    r: 11,
    v: 460,
    spread: TAU,
    seed: 9,
  });
  eclabousse(tArrive + 0.15, CX + R1 * Math.cos(aA), CY + R1 * Math.sin(aA), 12, {
    fill: "#2c7fb8",
    r: 10,
    v: 400,
    spread: TAU,
    seed: 14,
  });
  // le porte-voix du juge, qui dépasse du bord
  group(
    {
      pivot: [40, 1000],
      flow: true,
      anim: (t) => ({
        r:
          -34 +
          5 *
            Math.sin(t * 20) *
            (E(t, tMarques - 0.1, tMarques + 0.1) * (1 - E(t, tGo, tGo + 0.3))),
        x: -400 * E(t, tGo + 0.4, tGo + 1),
      }),
    },
    () => {
      P({
        pts: [
          [20, 960],
          [330, 880],
          [330, 1120],
          [20, 1040],
        ],
        fill: "#d9503f",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({ pts: rrect(318, 868, 34, 264, 14, 3), fill: "#fbf8f0", stock: "sugar", lift: 9, jmp: 0 });
    },
  );
  // le chronomètre : il tourne en accéléré pendant la course et s'arrête sur deux minutes
  const chrono = (t) => lin(t, tGo, tArrive);
  carteTxt(1470, 70, 340, 360, "", {
    tin: tRecord - 0.3,
    tout: tRegle + 0.6,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<rect x="${W / 2 - 22}" y="${H * 0.06}" width="44" height="40" rx="8" fill="${INK}"/><circle cx="${W / 2}" cy="${H * 0.56}" r="${W * 0.36}" fill="#fff" stroke="${INK}" stroke-width="12"/>` +
      Array.from(
        { length: 12 },
        (_, k) =>
          `<circle cx="${W / 2 + Math.sin((k * Math.PI) / 6) * W * 0.29}" cy="${H * 0.56 - Math.cos((k * Math.PI) / 6) * W * 0.29}" r="5" fill="${INK}"/>`,
      ).join(""),
  });
  P({
    layer: "hud",
    pts: rrect(1634, 190, 12, 86, 6, 2),
    fill: "#d9482f",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [1640, 272],
    tin: tRecord - 0.3,
    tout: tRegle + 0.6,
    snd: false,
    flow: true,
    anim: (t) => ({ r: 720 * chrono(t) + 3 }),
  });
  // ----- les cartes du départ, une à la fois -----
  const cri = (txt, a, b, ink) =>
    carteTxt(480, 70, 960, 180, txt, {
      tin: a,
      tout: b,
      rot: -2,
      from: [0, -200, 6],
      to: [0, -220, -6],
      fs: 104,
      ty: 0.7,
      ink,
    });
  cri("À VOS MARQUES…", tMarques - 0.1, tPrets - 0.15, "#2c4f9a");
  cri("PRÊTS…", tPrets - 0.05, tLent - 0.2, "#e08a1a");
  cri("LENTEMENT !", tLent - 0.05, tGo + 0.9, "#d9482f");
  label(130, 90, "ARCHIE", { tin: tArchie - 0.05, tout: tTrente - 0.3 });
  label(130, 90, "33 CM EN 2 MINUTES", { tin: tDeux - 0.1, tout: tLong - 0.3, fs: 50 });
  sfx(tLent + 0.2, "claquement", 0.3);
  sfx(tArrive, "chime", 0.34);
  sfx(tArrive + 0.1, "foule", 0.34);
  S.cam = camKeys([
    [W0 - 0.2, { x: CX, y: CY, z: 0.98 }],
    [tCriant, { x: CX, y: CY - 10, z: 1.04 }, "lin"],
    [tMarques, { x: CX, y: CY - 30, z: 1.5 }, "io"],
    [tLent, { x: CX, y: CY - 20, z: 1.6 }, "lin"],
    [tGo + 0.3, { x: CX, y: CY, z: 1.06 }, "io"],
    [tRecord, { x: CX + 20, y: CY, z: 1.1 }, "lin"],
    [tNomme, { x: CX + 200, y: CY - 120, z: 1.5 }, "io"],
    [tArrive, { x: CX + 330, y: CY - 180, z: 2.1 }, "io"],
    [tTrente - 0.3, { x: CX + 340, y: CY - 184, z: 2.16 }, "lin"],
    [tCenti, { x: CX + 200, y: CY - 60, z: 1.4 }, "io"],
    [tLong - 0.3, { x: CX + 210, y: CY - 54, z: 1.44 }, "lin"],
    [tRegle, { x: CX + 230, y: CY + 20, z: 1.6 }, "io"],
    [tLui, { x: CX + 240, y: CY + 20, z: 1.64 }, "lin"],
    [tChampion, { x: CX + 330, y: CY - 180, z: 2.3 }, "io"],
    [FIN + 0.3, { x: CX + 336, y: CY - 184, z: 2.4 }, "lin"],
  ]);
  S.ones = (t) => t > tArrive - 0.1 && t < tArrive + 1;
}
