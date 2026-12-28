/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor O : le four, vu de la cuisine puis de l'intérieur =====
{
  const S = set(
    "O",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    F0 = C.FOUR1,
    tFour = cue("d-1", "four"),
    tCont = cue("d-1", "continuent"),
    tOui = cue("d-2", "oui"),
    tDilate = cue("d-2", "dilate"),
    tGross = cue("d-2", "grossissent"),
    tGonfle = cue("d-2", "gonfle"),
    tCoup = cue("d-2", "coup"),
    tPuis = cue("d-2", "Puis"),
    tTrop = cue("d-2", "trop"),
    tLev = cue("d-2", "levures"),
    tDurcit = cue("d-2", "durcit"),
    tCroute = cue("d-2", "croûte"),
    tDore = cue("d-2", "dore"),
    GY = 900,
    OX = 1250, // le milieu du four
    tIn = tFour + 0.25, // le pain est posé dans le four
    tPorte = tCont + 0.75; // la porte se ferme
  // --- la cuisine autour du four ---
  P({
    pts: rect(-500, -500, 2920, 1500),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-500, 420, 2920, 500),
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/><rect width="${w}" height="12" fill="#f7f0dc"/>`,
  });
  // le sol en damier
  P({
    pts: rect(-500, GY, 2920, 500),
    fill: "#e9dcc0",
    stock: "sugar",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.7,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".22"/>`,
  });
  // une étagère avec des moules
  P({ pts: rect(60, 250, 520, 22, 4, 2), fill: "#8a5a2b", stock: "kraft", lift: 7, jmp: 0 });
  for (const [x, w, h, col] of [
    [100, 150, 70, "#b9bcc4"],
    [280, 120, 110, "#d9482f"],
    [430, 120, 56, "#f2b134"],
  ])
    P({
      pts: [
        [x, 250 - h],
        [x + w, 250 - h],
        [x + w - 16, 250],
        [x + 16, 250],
      ],
      fill: col,
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  // le four : le corps, la cavité
  P({
    pts: rrect(OX - 430, 250, 860, 660, 26, 4),
    fill: "#56616e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="26" fill="#7c8794"/>` +
      [0.2, 0.4, 0.6, 0.8]
        .map(
          (u) =>
            `<circle cx="${w * u}" cy="86" r="30" fill="#2b2f36"/><rect x="${w * u - 4}" y="60" width="8" height="26" fill="#f7f0dc"/>`,
        )
        .join(""),
  });
  P({
    pts: rrect(OX - 340, 420, 680, 400, 18, 4),
    fill: "#3a1e14",
    stock: "none",
    lift: 0,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.78}" width="${w}" height="8" fill="#8a8f98"/><rect x="0" y="${h * 0.3}" width="${w}" height="5" fill="#6a4a3c"/>`,
  });
  // la lueur du four qui chauffe
  lueur(OX, 630, 420, 260, "#ff9a3c", {
    a: 0.75,
    anim: (t) => ({ a: 0.35 + 0.65 * E(t, tPorte, tPorte + 0.8) + 0.06 * Math.sin(t * 9) }),
  });
  // le pain cru, posé dans le four
  const painCru = (x, y, o = {}) =>
    P({
      jmp: 0,
      ...o,
      pts: (() => {
        const p = [];
        for (let i = 0; i <= 20; i++) {
          const a = Math.PI + (i / 20) * Math.PI;
          p.push([x + Math.cos(a) * 170, y + Math.sin(a) * 120]);
        }
        return p;
      })(),
      smooth: true,
      fill: "#f0dba8",
      stock: "coton",
      lift: 5,
      extra: (w, h) =>
        [0.3, 0.5, 0.7]
          .map(
            (u) =>
              `<path d="M${w * u - 22} ${h * 0.62}Q${w * u} ${h * 0.3} ${w * u + 26} ${h * 0.2}" stroke="#d9b978" stroke-width="9" fill="none" stroke-linecap="round"/>`,
          )
          .join(""),
    });
  painCru(OX, 730, { show: (t) => t >= tIn && t < C.DEDANS1 + 0.5, lift: 2 });
  // la porte vitrée : ouverte (rabattue), puis fermée
  P({
    pts: rrect(OX - 370, 830, 740, 46, 12, 3),
    fill: "#454e59",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    show: (t) => t < tPorte,
  });
  P({
    pts: rrect(OX - 370, 390, 740, 460, 20, 4),
    fill: "#454e59",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    show: (t) => t >= tPorte,
    pivot: [OX, 850],
    flow: true,
    anim: (t) => ({
      sy: 0.12 + 0.88 * E(t, tPorte, tPorte + 0.16),
      y: 8 * wob(t, tPorte + 0.16, 5, 9),
    }),
    over: (w, h) =>
      `<rect x="${w * 0.09}" y="${h * 0.2}" width="${w * 0.82}" height="${h * 0.66}" rx="16" fill="#ff9a3c" opacity=".3"/><rect x="${w * 0.09}" y="${h * 0.2}" width="${w * 0.82}" height="${h * 0.66}" rx="16" fill="none" stroke="#2b2f36" stroke-width="10"/><path d="M${w * 0.16} ${h * 0.3}l${w * 0.12} ${h * 0.2}M${w * 0.24} ${h * 0.28}l${w * 0.07} ${h * 0.12}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/><rect x="${w * 0.12}" y="${h * 0.06}" width="${w * 0.76}" height="20" rx="10" fill="#c9ccd2"/>`,
  });
  sfx(tPorte, "porte", 0.4);
  sfx(tPorte + 0.4, "feu", 0.25);
  // le pain derrière la vitre (on le devine)
  painCru(OX, 730, {
    show: (t) => t >= tPorte + 0.16 && t < C.DEDANS1 + 0.5,
    alpha: 0.55,
    lift: 0,
  });
  // --- le nounours et sa pelle à pain ---
  const NX = 200,
    avance = (t) => 230 * E(t, F0 + 0.2, tIn) - 150 * E(t, tIn + 0.15, tPorte - 0.1);
  nounours(NX, GY + 10, {
    s: 2,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tIn + 0.2, 84],
            [tPorte, 60],
            [tOui - 0.2, 20],
            [tOui, 140],
          ])
        : kf(t, [
            [tOui - 0.2, 12],
            [tOui, 140],
          ]),
    anim: (t) => ({ x: avance(t), y: -16 * wob(t, tOui, 3.5, 5) }),
  });
  toque(NX, GY - 436, {
    s: 1.75,
    anim: (t) => ({ x: avance(t), y: -16 * wob(t, tOui, 3.5, 5) - 30 * wob(t, tOui + 0.05, 3, 5) }),
  });
  // la pelle : un long manche, une planche, le pain dessus
  group(
    {
      pivot: [NX + 290, 700],
      show: (t) => t < tPorte,
      anim: (t) => ({
        x: 590 * E(t, F0 + 0.2, tIn) - 520 * E(t, tIn + 0.15, tPorte - 0.1),
        r: -3 * E(t, tIn + 0.15, tIn + 0.4),
      }),
    },
    () => {
      P({ pts: rect(NX - 70, 722, 410, 22), fill: "#b0763a", stock: "kraft", lift: 5, jmp: 0 });
      P({
        pts: rrect(NX + 330, 716, 260, 34, 12, 3),
        fill: "#d9a86c",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
    },
  );
  // la manique, sur la patte
  P({
    pts: oval(NX + 290, 716, 50, 42, 14),
    smooth: true,
    fill: "#d9482f",
    stock: "coton",
    lift: 7,
    jmp: 0,
    flow: true,
    show: (t) => t < tPorte,
    anim: (t) => ({ x: avance(t) }),
  });
  painCru(NX + 460, 716, {
    show: (t) => t < tIn,
    flow: true,
    anim: (t) => ({ x: 590 * E(t, F0 + 0.2, tIn), y: 14 * E(t, tIn - 0.1, tIn) }),
  });
  sfx(tIn, "tic", 0.3);
  // ===== dans le four : le pain en coupe =====
  const IX = 6000,
    CX = IX + 900,
    BY = 860,
    RX = 560;
  P({
    pts: rect(IX - 500, -500, 2920, 2100),
    fill: "#4a2416",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".12"/>`,
  });
  // les résistances qui rougissent, en haut et en bas
  for (const y of [60, 990])
    P({
      pts: rrect(IX + 40, y, 1840, 36, 18, 4),
      fill: "#ff6a2a",
      stock: "none",
      lift: 3,
      jmp: 0,
      anim: (t) => ({ a: 0.75 + 0.25 * Math.sin(t * 6 + y) }),
    });
  lueur(CX, 80, 1100, 420, "#ff8a3c", {
    a: 0.8,
    anim: (t) => ({ a: 0.8 + 0.2 * Math.sin(t * 5) }),
  });
  lueur(CX, 1010, 1100, 360, "#ff8a3c", { a: 0.7 });
  // les vagues de chaleur
  for (let i = 0; i < 6; i++) {
    const x = IX + 150 + i * 330;
    P({
      pts: strip(
        Array.from({ length: 12 }, (_, k) => [x + 26 * Math.sin(k * 0.9 + i), 900 - k * 60]),
        14,
        4,
      ),
      smooth: true,
      fill: "#ffb06a",
      alpha: 0.5,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.5 + i * 0.23, 1);
        return { y: -260 * u + 130, a: Math.sin(Math.PI * u) };
      },
    });
  }
  // la plaque
  P({
    pts: rrect(IX + 200, BY - 6, 1400, 34, 12, 3),
    fill: "#8a8f98",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // la hauteur du pain : il gonfle un peu, puis d'un coup
  const NH = 6,
    hMin = 330,
    hMax = 520,
    haut = (t) =>
      hMin +
      50 * E(t, tDilate, tGonfle) +
      140 * E(t, tGonfle + 0.1, tCoup) +
      60 * wob(t, tCoup, 3.2, 4.5),
    idx = (t) => Math.round(clamp((haut(t) - hMin) / (hMax - hMin)) * (NH - 1)),
    cuit = (t) => t >= tDurcit,
    dore = (t) => (t < tCroute ? 0 : t < tCroute + 0.3 ? 1 : t < tDore ? 2 : 3),
    PEAU = ["#e3c684", "#dba75a", "#c98a3c", "#a8651f"];
  const dome = (h, dr = 0) => {
    const pts = [];
    for (let i = 0; i <= 30; i++) {
      const a = Math.PI + (i / 30) * Math.PI;
      pts.push([
        CX + Math.cos(a) * (RX - dr) * (1 + 0.05 * Math.sin(a * 2)),
        BY - 6 - dr * 0.5 + Math.sin(a) * (h - dr),
      ]);
    }
    return pts;
  };
  for (let i = 0; i < NH; i++) {
    const h = lerp(hMin, hMax, i / (NH - 1)),
      fin = i === NH - 1;
    for (let k = 0; k < (fin ? 4 : 1); k++)
      P({
        pts: dome(h),
        smooth: true,
        fill: PEAU[k],
        stock: k > 1 ? "roche" : "coton",
        lift: 6,
        jmp: 0,
        flow: true,
        show: (t) => idx(t) === i && (!fin || dore(t) === k),
      });
    for (let k = 0; k < (fin ? 2 : 1); k++)
      P({
        pts: dome(h, k ? 54 : 36),
        smooth: true,
        fill: k ? "#fbf0d4" : "#f6e6b8",
        stock: "coton",
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => idx(t) === i && (!fin || (cuit(t) ? 1 : 0) === k),
      });
  }
  // les bulles : elles grossissent avec la chaleur, puis laissent des trous
  const yy = (u, v, h) => BY - 70 - v * (h - 190) * Math.sqrt(Math.max(0.05, 1 - u * u * 0.9));
  [
    [-0.7, 0.2, 40],
    [-0.5, 0.56, 46],
    [-0.36, 0.16, 34],
    [-0.2, 0.8, 50],
    [-0.1, 0.4, 44],
    [0.08, 0.96, 40],
    [0.14, 0.62, 52],
    [0.2, 0.2, 38],
    [0.38, 0.8, 42],
    [0.46, 0.42, 48],
    [0.66, 0.6, 36],
    [0.7, 0.22, 42],
    [-0.62, 0.84, 30],
  ].forEach(([u, v, r], i) => {
    const x = CX + u * (RX - 120),
      gros = (t) =>
        0.8 +
        0.3 * E(t, tDilate, tGonfle) +
        0.5 * E(t, tGonfle + 0.1, tCoup) +
        0.12 * wob(t, tCoup, 3.2, 4.5);
    bulleGaz(x, yy(u, v, hMin), r, {
      yeux: true,
      flow: true,
      show: (t) => !cuit(t),
      anim: (t) => ({
        y: yy(u, v, haut(t)) - yy(u, v, hMin),
        s: gros(t),
        x: 4 * Math.sin(t * 3 + i),
      }),
    });
    P({
      pts: blob(x, yy(u, v, hMax), r * 1.5, r * 1.36, 10, i, 0.12),
      smooth: true,
      fill: "#e3cd9c",
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: cuit,
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.6}" rx="${w * 0.44}" ry="${h * 0.38}" fill="#f1e0b6"/>`,
    });
  });
  // quatre levures entre les bulles : elles s'activent, puis il fait trop chaud
  [
    [-0.56, 0.3, 0.62],
    [-0.02, 0.2, 0.7],
    [0.3, 0.52, 0.6],
    [0.58, 0.3, 0.56],
  ].forEach(([u, v, s], i) => {
    const x = CX + u * (RX - 120),
      t1 = tTrop - 0.35 + i * 0.1,
      t2 = tLev + 0.35 + i * 0.12,
      etat = (t) => (t < t1 ? "plein" : t < t2 ? "chaud" : "dort");
    levure(x, yy(u, v, hMin) - 40, {
      s,
      etats: ["plein", "chaud", "dort"],
      etat,
      toque: true,
      toqueAnim: (t) => ({
        r: 70 * E(t, t2, t2 + 0.3),
        x: 46 * s * E(t, t2, t2 + 0.3),
        y: 80 * s * E(t, t2, t2 + 0.3) ** 2,
      }),
      show: (t) => t < tDurcit + 0.4,
      anim: (t) => {
        const e = etat(t);
        return {
          y: yy(u, v, haut(t)) - yy(u, v, hMin) + (e === "plein" ? 9 * Math.sin(t * 13 + i) : 0),
          r:
            e === "plein" ? 9 * Math.sin(t * 9 + i) : e === "chaud" ? 5 * Math.sin(t * 22 + i) : 16,
          s: 1 - 0.3 * E(t, t2, t2 + 0.5),
          a: 1 - 0.75 * E(t, t2 + 0.2, tDurcit + 0.4),
        };
      },
    });
  });
  // la température dans la pâte
  P({
    layer: "hud",
    pts: rrect(1500, 60, 360, 150, 22, 4),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: C.DEDANS1 + 0.3,
    snd: false,
    from: [0, -200, 4],
    over: (w, h) =>
      `<text x="${w - 30}" y="${h * 0.7}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="76" fill="${INK}">°C</text>`,
  });
  const temp = (t) =>
    kf(t, [
      [C.DEDANS1, 26],
      [tTrop, 55],
      [tDurcit, 78],
      [tDore + 0.3, 97],
    ]);
  compteur(1530, 82, 2, temp, {
    layer: "hud",
    w: 80,
    h: 106,
    fill: "#ffd84a",
    g: { tin: C.DEDANS1 + 0.35, from: [0, -200, 4] },
  });
  label(560, 930, "TROP CHAUD !", { tin: tTrop - 0.1, tout: tDurcit - 0.3, fill: "#ffd0b0" });
  sfx(tCoup - 0.6, "gonfle", 0.4);
  sfx(tDurcit, "craque", 0.3);
  sfx(tDore, "chime", 0.3);
  S.cam = (t) =>
    t < C.DEDANS1
      ? camKeys([
          [F0 - 0.2, { x: 900, y: 600, z: 1.1 }],
          [tIn, { x: 980, y: 610, z: 1.16 }, "lin"],
          [tPorte + 0.3, { x: 1200, y: 620, z: 1.5 }, "io"],
          [tOui, { x: 1010, y: 600, z: 1.2 }, "io"],
          [C.DEDANS1 - 0.2, { x: 1060, y: 620, z: 1.3 }, "lin"],
          [C.DEDANS1, { x: OX, y: 660, z: 4.5 }, "in"],
        ])(t)
      : camKeys([
          [C.DEDANS1, { x: CX, y: 620, z: 2.0 }],
          [C.DEDANS1 + 0.5, { x: CX, y: 560, z: 1.08 }, "out"],
          [tGross, { x: CX, y: 600, z: 1.3 }, "lin"],
          [tGonfle, { x: CX, y: 600, z: 1.36 }, "lin"],
          [tCoup + 0.2, { x: CX, y: 540, z: 1.04 }, "out"],
          [tPuis, { x: CX, y: 540, z: 1.06 }, "lin"],
          [tTrop, { x: CX - 60, y: 640, z: 1.6 }, "io"],
          [tLev + 0.6, { x: CX + 40, y: 640, z: 1.66 }, "lin"],
          [tDurcit + 0.3, { x: CX, y: 560, z: 1.16 }, "io"],
          [C.MIE1 + 0.3, { x: CX, y: 540, z: 1.06 }, "lin"],
        ])(t);
  S.ones = (t) => t > tGonfle && t < tCoup + 0.8;
}
// ===== Décor M : la mie de très près, puis l'empreinte =====
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tBulles = cue("d-4", "bulles"),
    tRest = cue("d-4", "restent"),
    tFig = cue("d-4", "figées"),
    tComme = cue("d-4", "comme"),
    tEmp = cue("d-4", "empreintes"),
    ZE = tComme - 0.12; // on passe à l'empreinte
  // la mie, et la croûte tout autour
  P({
    pts: rect(-600, -500, 3200, 2100),
    fill: "#a8651f",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: blob(960, 600, 1240, 900, 22, 4, 0.03),
    smooth: true,
    fill: "#fbf0d4",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.8,
    extra: (w, h) =>
      Array.from({ length: 70 }, (_, i) => {
        const cx = f1(rnd(i * 3 + 1) * w),
          cy = f1(rnd(i * 5 + 2) * h);
        return `<ellipse cx="${cx}" cy="${cy}" rx="${f1(8 + rnd(i) * 14)}" ry="${f1(6 + rnd(i + 9) * 9)}" fill="#ead7a8" opacity=".8"/>`;
      }).join(""),
  });
  const TROUS = [
    [420, 330, 120],
    [760, 250, 84],
    [1080, 360, 150],
    [1480, 280, 100],
    [300, 700, 96],
    [640, 620, 134],
    [980, 760, 104],
    [1340, 660, 128],
    [1660, 600, 80],
    [520, 930, 70],
    [1560, 900, 92],
    [1220, 110, 60],
  ];
  TROUS.forEach(([x, y, r], i) => {
    const tp = tRest - 0.15 + i * 0.13; // la bulle s'en va, le trou reste
    P({
      pts: blob(x, y, r * 1.08, r, 12, i * 3, 0.1),
      smooth: true,
      fill: "#dcc391",
      stock: "coton",
      lift: 0,
      jmp: 0,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.5}" cy="${h * 0.62}" rx="${w * 0.46}" ry="${h * 0.4}" fill="#efdcae"/><ellipse cx="${w * 0.5}" cy="${h * 0.2}" rx="${w * 0.4}" ry="${h * 0.14}" fill="#b89858" opacity=".5"/>`,
    });
    bulleGaz(x, y, r * 0.86, {
      yeux: true,
      flow: true,
      show: (t) => t < tp + 0.3,
      anim: (t) => ({
        s: 1 + 0.12 * wob(t, tBulles + i * 0.04, 4, 6) + 0.2 * E(t, tp, tp + 0.3),
        y: -8 * Math.abs(Math.sin(t * 4 + i)) - 60 * E(t, tp, tp + 0.3),
        a: 1 - E(t, tp, tp + 0.3),
      }),
    });
    if (i % 2 === 0) sfx(tp, "pop", 0.16);
  });
  sfx(tBulles, "chime", 0.3);
  // ===== l'empreinte : la patte dans la farine =====
  const EX = 6000;
  P({
    pts: rect(EX - 500, -500, 2920, 2100),
    fill: "#c98f52",
    stock: "board",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".5"/>`,
  });
  // la farine étalée, avec l'empreinte en creux
  P({
    pts: blob(EX + 960, 560, 760, 430, 20, 8, 0.1),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 30 },
        (_, i) =>
          `<circle cx="${f1(rnd(i + 1) * w)}" cy="${f1(rnd(i * 3 + 2) * h)}" r="${4 + (i % 4) * 2}" fill="#e9e0cc"/>`,
      ).join(""),
  });
  const empreinte = [
    [0, 60, 150, 124],
    [-170, -110, 58, 70],
    [-58, -176, 60, 74],
    [62, -176, 60, 74],
    [172, -108, 58, 70],
  ];
  empreinte.forEach(([dx, dy, rx, ry], i) =>
    P({
      pts: oval(EX + 960 + dx, 560 + dy, rx, ry, 16),
      smooth: true,
      fill: "#b9793a",
      stock: "kraft",
      lift: 0,
      jmp: 0,
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.22}" rx="${w * 0.5}" ry="${h * 0.2}" fill="#000" opacity=".22"/>`,
    }),
  );
  // la patte du nounours : elle appuie, puis elle se lève
  group(
    {
      pivot: [EX + 960, 560],
      anim: (t) => {
        const u = E(t, tEmp - 0.05, tEmp + 0.35);
        return {
          y: -240 * Math.sin(Math.PI * u) + 60 * u + 10 * E(t, tEmp - 0.3, tEmp - 0.05) * (1 - u),
          x: 840 * u,
          r: 22 * u + 6 * Math.sin(t * 7) * u,
          s: 1 + 0.1 * u,
        };
      },
    },
    () => {
      P({
        pts: rrect(EX + 960 - 150, 560 + 60, 300, 900, 120, 6),
        fill: "#a8743f",
        stock: "kraft",
        lift: 9,
        jmp: 0,
      });
      empreinte.forEach(([dx, dy, rx, ry], i) =>
        P({
          pts: oval(EX + 960 + dx, 560 + dy, rx + (i ? 12 : 30), ry + (i ? 12 : 34), 16),
          smooth: true,
          fill: i ? "#a8743f" : "#b9814a",
          stock: "kraft",
          lift: 10,
          jmp: 0,
        }),
      );
    },
  );
  sfx(tEmp, "pop-gros", 0.3);
  S.cam = (t) =>
    t < ZE
      ? camKeys([
          [C.TROUS1 - 0.1, { x: 1000, y: 560, z: 1.5 }],
          [tBulles + 0.3, { x: 960, y: 550, z: 1.06 }, "out"],
          [tRest, { x: 960, y: 545, z: 1.1 }, "lin"],
          [tFig + 0.5, { x: 900, y: 500, z: 1.5 }, "io"],
          [ZE, { x: 890, y: 496, z: 1.56 }, "lin"],
        ])(t)
      : camKeys([
          [ZE, { x: EX + 960, y: 560, z: 1.3 }],
          [tEmp, { x: EX + 960, y: 556, z: 1.36 }, "lin"],
          [tEmp + 0.5, { x: EX + 1000, y: 540, z: 1.16 }, "io"],
          [C.OUBLI1 + 0.3, { x: EX + 1010, y: 536, z: 1.2 }, "lin"],
        ])(t);
}
// ===== Décor X : l'expérience de la bouteille =====
{
  const S = set(
    "X",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    X0 = C.EXP1,
    END = SCHED.total,
    tVoir = cue("e-3", "voir"),
    tOui = cue("e-4", "Oui"),
    tBout = cue("e-4", "bouteille"),
    tVerse = cue("e-4", "verse"),
    tTiede = cue("e-4", "tiède"),
    tSucre = cue("e-4", "sucre"),
    tLev = cue("e-4", "levure"),
    tPose = cue("e-4", "Pose"),
    tBal = cue("e-4", "ballon"),
    tGoulot = cue("e-4", "goulot"),
    tAtt = cue("e-4", "attends"),
    tGonf = cue("e-4", "gonfle"),
    tSeul = cue("e-4", "seul"),
    tTrop = cue("z-1", "Trop"),
    tSiJe = cue("x-1", "si"),
    tPasSucre = cue("x-1", "sucre"),
    GY = 820,
    BX = 900, // la bouteille
    COL = BX,
    HAUT = 300; // le haut du goulot
  // le mur, une affiche, la pendule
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
  P({
    pts: rect(120, 110, 420, 300, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -3,
    over: (w, h) =>
      `<text x="${w / 2}" y="62" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#d9482f">EXPÉRIENCE</text>` +
      `<rect x="${w * 0.4}" y="130" width="${w * 0.2}" height="130" rx="12" fill="#bfe0ee"/><rect x="${w * 0.46}" y="104" width="${w * 0.08}" height="34" fill="#bfe0ee"/><ellipse cx="${w * 0.5}" cy="84" rx="34" ry="28" fill="#e4572e"/>`,
  });
  tape(330, 100, -4);
  const heure = (t) => 2 + 1.5 * E(t, tAtt - 0.1, tSeul + 0.3);
  pendule(1250, 210, 92, heure);
  // le nounours derrière la table
  const NX = 1590,
    A1 = tGonf + 0.2;
  nounours(NX, GY + 100, {
    s: 2,
    peur: (t) => t > tGonf && t < END,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [X0, 86],
            [tOui - 0.2, 84],
            [tOui + 0.1, 20],
            [A1, 20],
            [A1 + 0.3, 130],
            [tTrop, 124],
            [tTrop + 0.2, 150],
          ])
        : kf(t, [
            [A1, 14],
            [A1 + 0.3, 132],
            [tTrop, 126],
            [tTrop + 0.2, 150],
          ]),
    anim: (t) => ({ y: -22 * wob(t, tTrop, 3.4, 4) - 10 * wob(t, tOui, 4, 6) }),
  });
  toque(NX, GY - 346, {
    s: 1.75,
    anim: (t) => ({
      y: -22 * wob(t, tTrop, 3.4, 4) - 10 * wob(t, tOui, 4, 6) - 40 * wob(t, tTrop + 0.06, 3, 4),
    }),
  });
  // la loupe du début : on ne voit rien
  {
    const LX = 1150,
      LY = 558,
      R = 96,
      vis = (t) => t < tOui + 0.1;
    P({
      pts: rect(LX + 66, LY + 46, 130, 24),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      rot: 26,
      pivot: [LX, LY],
      show: vis,
    });
    P({
      pts: oval(LX, LY, R, R, 20),
      smooth: true,
      fill: "#e6f4ea",
      alpha: 0.6,
      stock: "none",
      lift: 0,
      jmp: 0,
      show: vis,
    });
    P({
      pts: bague(LX, LY, R + 12, 20),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      show: vis,
    });
    P({
      pts: oval(LX + 10, LY - 220, 56, 56, 16),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tVoir,
      tout: tOui + 0.1,
      from: [0, 50, -20],
      anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 28}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="80" fill="${INK}">?</text>`,
    });
  }
  // --- la bouteille : le liquide, puis le verre ---
  const niveau = (t) => 0.02 + 0.5 * E(t, tVerse + 0.25, tTiede + 0.4),
    leve = (t) => t > tLev + 0.3;
  for (const k of [0, 1])
    P({
      pts: rect(BX - 92, GY - 330, 184, 322),
      fill: k ? "#e6cf9a" : "#a9d8f0",
      alpha: 0.9,
      stock: "none",
      lift: 0,
      jmp: 0,
      pivot: [BX, GY - 8],
      flow: true,
      show: (t) => t > tVerse + 0.2 && (leve(t) ? 1 : 0) === k,
      anim: (t) => ({ sy: niveau(t) + 0.05 * E(t, tAtt, tSeul) }),
    });
  // la mousse et les bulles qui montent
  P({
    pts: blob(BX, GY - 180, 96, 26, 12, 3, 0.2),
    smooth: true,
    fill: "#fbf3dc",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tGoulot,
    anim: (t) => ({
      y: -16 * E(t, tAtt, tSeul),
      sy: 0.3 + 0.9 * E(t, tGoulot, tGonf),
      a: E(t, tGoulot, tGoulot + 0.5),
    }),
  });
  bubbles(BX - 70, GY - 180, 140, 160, 12, {
    r: 9,
    fill: "#fbf8f0",
    speed: 110,
    show: (t) => t > tLev + 0.5,
    jmp: 0,
  });
  sfx(tLev + 0.5, "bulles", 0.3);
  sfx(tAtt, "bulles", 0.34);
  const bouteille = [
    [BX - 100, GY],
    [BX - 100, GY - 360],
    [BX - 96, GY - 400],
    [BX - 44, GY - 460],
    [BX - 38, HAUT],
    [BX + 38, HAUT],
    [BX + 44, GY - 460],
    [BX + 96, GY - 400],
    [BX + 100, GY - 360],
    [BX + 100, GY],
  ];
  P({
    pts: bouteille,
    fill: "#d4ecf4",
    alpha: 0.42,
    stock: "none",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [BX, GY],
    anim: (t) => ({ y: -40 * wob(t, tBout, 3.6, 6), sy: 1 + 0.05 * wob(t, tBout, 3.6, 6) }),
    extra: (w, h) =>
      `<path d="M${w * 0.14} ${h * 0.4}V${h * 0.92}" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".8"/><path d="M${w * 0.84} ${h * 0.5}V${h * 0.8}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/><rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="16" fill="#fff" opacity=".7"/>`,
  });
  // --- le pichet d'eau tiède ---
  {
    const JX = 520,
      versE = (t) => E(t, tVerse - 0.15, tVerse + 0.15) * (1 - E(t, tTiede + 0.45, tTiede + 0.7));
    P({
      pts: [
        [BX - 12, HAUT - 40],
        [BX + 10, HAUT - 40],
        [BX + 12, GY - 30],
        [BX - 12, GY - 30],
      ],
      fill: "#9fd3ee",
      alpha: 0.85,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tVerse + 0.2 && t < tTiede + 0.45,
      anim: (t, st) => ({ sx: [1, 0.7][st % 2] }),
    });
    group(
      {
        pivot: [JX + 70, GY],
        anim: (t) => ({ r: 76 * versE(t), x: 86 * versE(t), y: -500 * versE(t) }),
      },
      () => {
        P({
          pts: [
            [JX - 60, GY - 150],
            [JX - 118, GY - 140],
            [JX - 118, GY - 50],
            [JX - 60, GY - 40],
            [JX - 60, GY - 62],
            [JX - 96, GY - 68],
            [JX - 96, GY - 124],
            [JX - 60, GY - 128],
          ],
          fill: "#3f7fb0",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: [
            [JX + 70, GY],
            [JX + 78, GY - 180],
            [JX + 104, GY - 200],
            [JX - 70, GY - 196],
            [JX - 70, GY],
          ],
          fill: "#4f93c4",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<rect x="0" y="${h * 0.36}" width="${w}" height="20" fill="#fbf8f0" opacity=".85"/><rect x="0" y="${h * 0.56}" width="${w}" height="8" fill="#fbf8f0" opacity=".85"/>`,
        });
      },
    );
    vapeur(JX + 10, GY - 200, 2, { on: (t) => t < tVerse - 0.2, h: 150, gap: 60 });
    sfx(tVerse + 0.2, "plouf", 0.3);
  }
  // --- le sucre : le pot, la cuillère ---
  {
    const PX = 250,
      va = (t) => E(t, tSucre - 0.45, tSucre) * (1 - E(t, tSucre + 0.5, tSucre + 0.8));
    P({
      pts: rrect(PX - 70, GY - 150, 140, 150, 16, 3),
      fill: "#f4c9d0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        `<rect x="12" y="${h * 0.4}" width="${w - 24}" height="46" fill="#fff" opacity=".85"/><text x="${w / 2}" y="${h * 0.4 + 34}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">SUCRE</text>`,
    });
    group(
      {
        pivot: [PX + 150, GY - 190],
        anim: (t) => ({
          x: (BX - 150 - PX - 150) * va(t),
          y: (HAUT - 60 - (GY - 190)) * va(t) - 120 * Math.sin(Math.PI * va(t)) * 0.4,
          r: 50 * E(t, tSucre, tSucre + 0.2) * (1 - E(t, tSucre + 0.5, tSucre + 0.7)),
        }),
      },
      () => {
        P({
          pts: rrect(PX + 10, GY - 200, 150, 16, 8, 3),
          fill: "#c9ccd2",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: oval(PX + 180, GY - 192, 42, 26, 14),
          smooth: true,
          fill: "#dfe2e8",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: blob(PX + 180, GY - 206, 32, 18, 9, 2, 0.2),
          smooth: true,
          fill: "#fff",
          stock: "coton",
          lift: 2,
          jmp: 0,
          show: (t) => t < tSucre + 0.15,
        });
      },
    );
    for (let i = 0; i < 6; i++) {
      const t0 = tSucre + 0.12 + i * 0.05;
      P({
        pts: rect(BX - 10 + (i % 3) * 8, HAUT - 40, 12, 12),
        fill: "#fff",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        flow: true,
        show: (t) => t > t0 && t < t0 + 0.4,
        anim: (t) => ({ y: 420 * lin(t, t0, t0 + 0.4) ** 2, r: t * 300 }),
      });
    }
    sfx(tSucre + 0.15, "tic", 0.28);
  }
  P({
    pts: oval(250, GY - 290, 70, 70, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPasSucre - 0.3,
    tout: C.SANS1 + 0.5,
    from: [0, 50, -20],
    snd: "pop",
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 34}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${INK}">?</text>`,
  });
  // --- la levure : le cube, ses miettes ---
  cubeLevure(BX + 300, GY, {
    s: 1.0,
    anim: (t) => ({ y: -34 * wob(t, tLev - 0.25, 4, 6), r: -6 * wob(t, tLev - 0.25, 4, 6) }),
  });
  for (let i = 0; i < 4; i++) {
    const t0 = tLev - 0.15 + i * 0.1,
      x0 = BX + 270,
      y0 = GY - 110;
    P({
      pts: blob(x0, y0, 18, 14, 8, i, 0.16),
      smooth: true,
      fill: "#e8d2a2",
      stock: "coton",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.62,
      anim: (t) => {
        const u = lin(t, t0, t0 + 0.4),
          v = lin(t, t0 + 0.4, t0 + 0.62);
        return {
          x: (COL - x0) * u,
          y: (HAUT - 30 - y0) * u - 200 * Math.sin(Math.PI * u) + 300 * v * v,
          r: t * 400,
        };
      },
    });
    if (i % 2 === 0) sfx(t0 + 0.4, "tic", 0.22);
  }
  // --- le ballon : à plat sur la table, puis sur le goulot, puis il se gonfle ---
  {
    const RB = 190,
      pose = (t) => E(t, tPose - 0.1, tBal + 0.1),
      gonfle = (t) =>
        0.16 +
        0.5 * E(t, tAtt + 0.2, tSeul + 0.2) +
        0.3 * E(t, tSeul + 0.2, END) +
        0.07 * wob(t, tSeul + 0.2, 3, 4),
      mou = (t) => t < tAtt + 0.2;
    // le ballon mou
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
      ].map(([u, v]) => [COL + u, HAUT + v]),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [COL, HAUT],
      flow: true,
      show: mou,
      anim: (t) => {
        const u = pose(t);
        return {
          x: (BX + 415 - COL) * (1 - u),
          y: (GY - 20 - HAUT) * (1 - u) - 240 * Math.sin(Math.PI * u),
          r: 24 * (1 - u) + 10 * wob(t, tBal + 0.1, 4, 6),
          sy: 1 + 0.16 * wob(t, tBal + 0.1, 4, 6),
        };
      },
    });
    // le col du ballon sur le goulot
    P({
      pts: rrect(COL - 46, HAUT - 14, 92, 44, 10, 3),
      fill: "#c9432a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      show: (t) => t > tBal + 0.1,
    });
    group(
      {
        pivot: [COL, HAUT - 6],
        show: (t) => !mou(t),
        anim: (t) => ({ s: gonfle(t), r: 5 * Math.sin(t * 2.6) }),
      },
      () => {
        P({
          pts: [
            [COL - 34, HAUT],
            [COL - 26, HAUT - 60],
            [COL + 26, HAUT - 60],
            [COL + 34, HAUT],
          ],
          fill: "#e4572e",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: oval(COL, HAUT - 40 - RB * 1.1, RB, RB * 1.14, 24),
          smooth: true,
          fill: "#e4572e",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<ellipse cx="${w * 0.32}" cy="${h * 0.26}" rx="${w * 0.12}" ry="${h * 0.16}" fill="#fff" opacity=".6" transform="rotate(28 ${w * 0.32} ${h * 0.26})"/><ellipse cx="${w * 0.6}" cy="${h * 0.7}" rx="${w * 0.36}" ry="${h * 0.26}" fill="#000" opacity=".08"/>`,
        });
      },
    );
    sfx(tBal + 0.1, "boing", 0.34);
    sfx(tAtt + 0.3, "gonfle", 0.45);
  }
  // la table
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
    [X0 - 0.2, { x: 1240, y: 520, z: 1.5 }],
    [tOui, { x: 1230, y: 520, z: 1.6 }, "lin"],
    [tOui + 0.5, { x: 940, y: 520, z: 1.08 }, "io"],
    [tVerse, { x: 900, y: 520, z: 1.2 }, "lin"],
    [tSucre - 0.3, { x: 880, y: 500, z: 1.4 }, "lin"],
    [tLev + 0.5, { x: 940, y: 500, z: 1.44 }, "lin"],
    [tPose, { x: 980, y: 480, z: 1.34 }, "io"],
    [tGoulot + 0.4, { x: 920, y: 400, z: 1.7 }, "io"],
    [tAtt, { x: 920, y: 400, z: 1.74 }, "lin"],
    [tAtt + 0.5, { x: 1160, y: 440, z: 1.16 }, "io"],
    [tSeul + 0.3, { x: 1150, y: 400, z: 1.12 }, "lin"],
    [tSiJe - 0.2, { x: 1150, y: 396, z: 1.14 }, "lin"],
    [tSiJe + 0.3, { x: 640, y: 560, z: 1.5 }, "io"],
    [C.SANS1 + 0.3, { x: 620, y: 560, z: 1.56 }, "lin"],
    [C.TROP1 - 0.1, { x: 1150, y: 400, z: 1.12 }, "hold"],
    [C.FROM1 + 0.3, { x: 1140, y: 380, z: 1.2 }, "lin"],
  ]);
}
