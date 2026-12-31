/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor S : la synapse. À gauche, le bout du fil du premier neurone (un gros bouton, pêche) ; à droite, le neurone
//       d'en face (vert d'eau). Entre les deux : un vide. L'étincelle ne peut pas sauter ; le bouton lâche des messagers
//       (des clés roses) qui traversent et s'emboîtent dans des serrures ; le courant repart de l'autre côté. =====
{
  const S = set(
    "S",
    [
      ["sky", 0.08],
      ["far", 0.35, 2.5],
      ["world", 1],
      ["front", 1.3, 4],
      ["hud", 0],
    ],
    { res: 2 },
  );
  const AY = 600,
    BORD = 1832, // le bord du bouton (à gauche du vide)
    FACE = 1978, // le bord du neurone d'en face
    S0 = COUPE.BOUT,
    tBranche = cue("d-1", "branche"),
    tSuivant = cue("d-1", "suivant"),
    tNon = cue("d-2", "non"),
    tTouchent = cue("d-2", "touchent"),
    VIDE = COUPE.VIDE,
    tMinuscule = cue("d-2", "minuscule"),
    tMilliers = cue("d-2", "milliers"),
    tCheveu = cue("d-2", "cheveu"),
    tAlors = lineStart("d-3"),
    tSaute = cue("d-3", "saute"),
    tDessus = cue("d-3", "dessus"),
    tPeut = cue("d-4", "peut"),
    tLache = cue("d-4", "lâche"),
    tMessagers = cue("d-4", "messagers"),
    CLES = COUPE.CLES,
    tEmboitent = cue("d-4", "emboîtent"),
    tCles = cue("d-4", "clés"),
    tSerrures = cue("d-4", "serrures"),
    REPART = COUPE.REPART,
    tRepart = cue("d-4", "repart"),
    tRelais = cue("d-4", "relais"),
    tSynapse = cue("d-4", "synapse"),
    S1 = COUPE.VOYAGE;
  fondCorps(-900, 4400, { n: 11, m: 36 });
  // ---------- le premier neurone : son fil, et le gros bouton du bout ----------
  P({
    pts: rect(-900, AY - 58, 2360, 116, 2, 1),
    fill: NEUR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      Array.from(
        { length: Math.floor(w / 46) },
        (_, k) =>
          `<rect x="${f1(20 + k * 46)}" y="${h * 0.38}" width="12" height="${h * 0.24}" rx="5" fill="${NEUR3}" opacity=".4"/>`,
      ).join(""),
  });
  P({
    pts: [
      [1380, AY - 62],
      [1470, AY - 190],
      [1650, AY - 262],
      [1790, AY - 232],
      [BORD, AY - 120],
      [BORD + 6, AY],
      [BORD, AY + 120],
      [1790, AY + 232],
      [1650, AY + 262],
      [1470, AY + 190],
      [1380, AY + 62],
    ],
    smooth: true,
    fill: NEUR,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [1500, AY],
    anim: (t) => ({
      s: 1 + 0.04 * Math.max(0, wob(t, tLache - 0.1, 3, 5)) + 0.008 * Math.sin(t * 2.3),
    }),
  });
  // les yeux du bouton : ils regardent le neurone d'en face
  const regardB = (t) =>
    t > tLache - 0.3 && t < tMessagers + 1 ? [0.2, 0.9] : [0.9, 0.1 * Math.sin(t * 2)];
  for (const d of [-1, 1]) {
    P({
      pts: oval(1600 + d * 56, AY - 150, 34, 37, 14),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 1,
      jmp: 0,
    });
    P({
      pts: oval(1600 + d * 56, AY - 150, 17, 17, 12),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({ x: regardB(t)[0] * 14, y: regardB(t)[1] * 14 }),
    });
  }
  // ---------- le neurone d'en face : la coupe qui reçoit, sa branche, son corps (avec un visage) ----------
  P({
    pts: rect(2270, AY - 52, 560, 104, 2, 1),
    fill: RECV,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  P({
    pts: [
      [FACE, AY - 130],
      [2010, AY - 236],
      [2130, AY - 262],
      [2250, AY - 196],
      [2310, AY - 60],
      [2310, AY + 60],
      [2250, AY + 196],
      [2130, AY + 262],
      [2010, AY + 236],
      [FACE, AY + 130],
      [FACE - 6, AY],
    ],
    smooth: true,
    fill: RECV,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [2200, AY],
    anim: (t) => ({
      s: 1 + 0.05 * Math.max(0, wob(t, REPART + 0.25, 3, 5)) + 0.008 * Math.sin(t * 2.1 + 1),
    }),
  });
  const regardF = (t) => (t > REPART ? [0.9, 0] : [-0.9, 0.1 * Math.sin(t * 1.7)]);
  for (const d of [-1, 1]) {
    P({
      pts: oval(2170 + d * 52, AY - 150, 32, 35, 14),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 1,
      jmp: 0,
    });
    P({
      pts: oval(2170 + d * 52, AY - 150, 16, 16, 12),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({ x: regardF(t)[0] * 13, y: regardF(t)[1] * 13 }),
    });
  }
  neurone(3040, AY, {
    r: 230,
    fill: RECV,
    fill2: RECV2,
    branches: [
      [-62, 520],
      [-20, 560],
      [28, 540],
      [70, 500],
      [-112, 440],
      [116, 430],
    ],
    visage: (t) => (t > tRepart - 0.1 && t < tRepart + 1.2 ? 3 : 0),
    regard: (t) => [t > tRepart + 1 ? 0 : -0.8, 0.1],
    anim: (t) => ({
      s: 1 + 0.06 * Math.max(0, wob(t, tRepart + 0.25, 3, 5)) + 0.01 * Math.sin(t * 2),
    }),
  });
  // ---------- les serrures, sur le bord du neurone d'en face : elles s'allument quand une clé tourne dedans ----------
  const SY = [AY - 96, AY - 32, AY + 32, AY + 96],
    tDock = (j) => tEmboitent - 0.15 + [0, 0.75, 2.6, 3.35][j], // deux clés à « s'emboîtent », deux à « des clés dans des serrures »
    ouverte = (j, t) => t > tDock(j) + 0.34;
  SY.forEach((y, j) => {
    for (const on of [0, 1])
      P({
        pts: rrect(FACE - 4, y - 25, 44, 50, 9, 3),
        fill: on ? JAUNE : RECV2,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        flow: true,
        show: (t) => !!ouverte(j, t) === !!on,
        anim: (t) => ({ s: 1 + 0.3 * Math.max(0, wob(t, tDock(j) + 0.34, 4, 7)) * on }),
        over: (w, h) =>
          `<circle cx="${w * 0.42}" cy="${h * 0.4}" r="7" fill="${INK}"/><path d="M${w * 0.42} ${h * 0.4}l-5 15h10Z" fill="${INK}"/>`,
      });
    lueur(FACE + 20, y, 80, 80, "#fff09a", {
      a: 0.9,
      flow: true,
      show: (t) => ouverte(j, t) && t < REPART + 1.2,
      anim: (t) => ({ s: 0.7 + 0.4 * Math.abs(Math.sin(t * 7 + j)) }),
    });
    sfx(tDock(j) + 0.34, "tic", 0.34);
  });
  // ---------- les petits sacs de messagers, dans le bouton : ils viennent s'ouvrir contre le bord ----------
  const SACS = [
    [1560, AY + 60],
    [1680, AY - 20],
    [1620, AY + 150],
    [1740, AY + 90],
    [1730, AY - 110],
  ];
  const tSac = (k) => tLache - 0.25 + k * 0.28; // il part vers le bord
  SACS.forEach(([x, y], k) => {
    const ty = AY - 110 + k * 55;
    P({
      pts: oval(x, y, 40, 40, 16),
      smooth: true,
      fill: "#ffe2b0",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t < tSac(k) + 0.62,
      anim: (t) => {
        const u = E(t, tSac(k), tSac(k) + 0.45);
        return {
          x: (BORD - 34 - x) * u + 5 * Math.sin(t * 1.6 + k) * (1 - u),
          y: (ty - y) * u + 5 * Math.sin(t * 1.3 + k * 2) * (1 - u),
          s: 1 - 0.7 * E(t, tSac(k) + 0.45, tSac(k) + 0.62),
        };
      },
      over: (w, h) =>
        [0, 1, 2, 3]
          .map(
            (i) =>
              `<circle cx="${f1(w / 2 + 14 * Math.cos(i * 1.6))}" cy="${f1(h / 2 + 14 * Math.sin(i * 1.6))}" r="7" fill="#ff8fb0"/>`,
          )
          .join(""),
    });
    sfx(tSac(k) + 0.5, "pop", 0.24);
  });
  // ---------- les messagers : de petites clés roses. Quatre vont tourner dans une serrure, les autres flottent puis s'effacent ----------
  const cle = (o) =>
    P({
      pts: rect(-26, -13, 52, 26),
      fill: "none",
      stock: "none",
      lift: 3,
      shadow: true,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: o.show,
      anim: o.anim,
      // l'anneau à gauche, la tige, le panneton à droite
      free: `<circle cx="-15" cy="0" r="10" fill="none" stroke="#ff7fa6" stroke-width="6"/><path d="M-5 0H24M14 0v9M22 0v7" stroke="#ff7fa6" stroke-width="6" stroke-linecap="round"/>`,
    });
  // les quatre clés qui trouvent leur serrure
  SY.forEach((y, j) => {
    const k = [0, 1, 3, 4][j],
      t0 = tSac(k) + 0.5,
      y0 = AY - 110 + k * 55,
      mx = BORD + 40 + 30 * rnd(j * 3),
      my = y + 26 * (rnd(j * 5) - 0.5);
    cle({
      show: (t) => t > t0 && t < REPART + 1.6,
      anim: (t) => {
        const a = E(t, t0, t0 + 0.9), // elle sort et dérive au milieu du vide
          b = E(t, tDock(j) - 0.45, tDock(j)), // elle file vers sa serrure
          x = lerp(lerp(BORD - 10, mx, a), FACE - 6, b),
          yy = lerp(lerp(y0, my, a), y, b) + 9 * Math.sin(t * 2.2 + j * 2) * (1 - b);
        return {
          x,
          y: yy,
          r:
            30 * Math.sin(t * 1.4 + j * 1.3) * (1 - b) +
            90 * E(t, tDock(j) + 0.08, tDock(j) + 0.34), // elle tourne dans la serrure
          a: 1 - E(t, REPART + 1.0, REPART + 1.6),
        };
      },
    });
  });
  // les autres : elles flottent dans le vide
  for (let i = 0; i < 11; i++) {
    const k = i % 5,
      t0 = tSac(k) + 0.5 + 0.08 * (i % 3),
      y0 = AY - 110 + k * 55,
      mx = BORD + 26 + 86 * rnd(i * 7 + 2),
      my = AY - 200 + 400 * rnd(i * 3 + 1);
    cle({
      show: (t) => t > t0 && t < REPART + 0.8,
      anim: (t) => {
        const a = E(t, t0, t0 + 1.1);
        return {
          x: lerp(BORD - 10, mx, a) + 10 * Math.sin(t * 1.1 + i),
          y: lerp(y0, my, a) + 12 * Math.sin(t * 1.5 + i * 2),
          r: 40 * Math.sin(t * 1.2 + i * 1.7) + i * 30,
          a: 1 - E(t, REPART - 0.2, REPART + 0.8),
        };
      },
    });
  }
  // ---------- l'étincelle du premier neurone : elle arrive, regarde le vide, veut sauter… et ne peut pas ----------
  etincelle(
    (t) => {
      if (t > tLache + 0.1) return null;
      const x = kf(t, [
          [S0, 300],
          [tBranche + 0.6, 1560, "io"],
          [tSaute - 0.3, 1600, "io"],
          [tSaute + 0.25, 1740, "io"],
          [tDessus + 0.5, 1700, "io"], // elle prend son élan
          [tPeut - 0.25, 1690, "io"],
          [tPeut - 0.05, 1880, "out"], // elle saute…
          [tPeut + 0.3, 1650, "in"], // … et retombe en arrière
          [tLache - 0.1, 1700, "io"],
        ]),
        y =
          AY +
          8 * Math.sin(t * 9) -
          150 * Math.sin(Math.PI * lin(t, tPeut - 0.25, tPeut + 0.3)) -
          30 * Math.abs(wob(t, tPeut + 0.3, 3, 5));
      return [x, y, 1 - 0.9 * E(t, tLache - 0.25, tLache + 0.1)];
    },
    { r: 40, yeux: true },
  );
  sfx(S0 + 0.2, "zap", 0.2);
  sfx(tPeut - 0.2, "boing", 0.3);
  sfx(tPeut + 0.3, "pop", 0.3);
  // un petit mur invisible : l'éclat du choc au milieu du vide
  P({
    pts: starPts(1896, AY - 140, 70, 30, 7),
    fill: "#fff6c8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => t > tPeut - 0.06 && t < tPeut + 0.3,
    anim: (t) => ({
      s: 0.5 + 1.2 * lin(t, tPeut - 0.06, tPeut + 0.3),
      r: 60 * lin(t, tPeut - 0.06, tPeut + 0.3),
    }),
  });
  // ---------- l'étincelle qui repart, de l'autre côté ----------
  etincelle(
    (t) => {
      if (t < REPART + 0.2) return null;
      const x = kf(t, [
        [REPART + 0.2, 2080],
        [tRepart + 0.1, 2140, "io"],
        [tRepart + 1.0, 2820, "in"],
        [tRelais + 0.2, 4600, "lin"],
      ]);
      return [x, AY + 8 * Math.sin(t * 9), E(t, REPART + 0.2, REPART + 0.5)];
    },
    { r: 40, yeux: true },
  );
  sfx(REPART + 0.3, "zap", 0.28);
  // ---------- d-1 : « il se branche ? » : une prise et sa fiche, au-dessus du vide… barrées à « non » ----------
  group(
    {
      pivot: [1905, AY - 400],
      flow: true,
      show: (t) => t > tBranche - 0.2 && t < tTouchent - 0.05,
      anim: (t) => ({
        s: kf(t, [
          [tBranche - 0.2, 0.1],
          [tBranche, 1.12, "out"],
          [tBranche + 0.15, 1, "io"],
        ]),
        r: 5 * Math.sin(t * 3) + 14 * E(t, tNon, tNon + 0.3),
        y: 60 * E(t, tNon + 0.1, tNon + 0.5),
      }),
    },
    () => {
      P({
        pts: rrect(1905 - 190, AY - 500, 380, 200, 40, 5),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      // la fiche
      P({
        pts: rrect(1905 - 160, AY - 440, 110, 80, 18, 3),
        fill: "#3a3a44",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: 26 * Math.abs(Math.sin(t * 5)) }),
        over: (w, h) =>
          `<rect x="${w - 4}" y="${h * 0.24}" width="30" height="9" fill="#c9ced6"/><rect x="${w - 4}" y="${h * 0.64}" width="30" height="9" fill="#c9ced6"/>`,
      });
      // la prise
      P({
        pts: rrect(1905 + 30, AY - 460, 120, 120, 22, 3),
        fill: "#e6e0d2",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.36}" r="9" fill="${INK}"/><circle cx="${w * 0.36}" cy="${h * 0.66}" r="9" fill="${INK}"/>`,
      });
    },
  );
  for (const d of [-1, 1])
    P({
      pts: rrect(1905 - 170, AY - 420, 340, 40, 14, 3),
      fill: ROUGE,
      stock: "sugar",
      lift: 10,
      jmp: 0,
      pivot: [1905, AY - 400],
      rot: d * 28,
      tin: tNon - 0.1 + (d > 0 ? 0.08 : 0),
      tout: tTouchent - 0.05,
      from: [0, -120, d * 24],
      snd: d > 0 ? false : "pop-gros",
      flow: true,
      anim: (t) => ({ y: 60 * E(t, tNon + 0.1, tNon + 0.5) }),
    });
  // ---------- « ils ne se touchent pas » : une double flèche dans le vide ----------
  P({
    pts: [
      [BORD + 14, AY + 330],
      [BORD + 44, AY + 304],
      [BORD + 44, AY + 320],
      [FACE - 44, AY + 320],
      [FACE - 44, AY + 304],
      [FACE - 14, AY + 330],
      [FACE - 44, AY + 356],
      [FACE - 44, AY + 340],
      [BORD + 44, AY + 340],
      [BORD + 44, AY + 356],
    ],
    fill: JAUNE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tTouchent - 0.15,
    tout: tAlors,
    from: [0, 60, 0],
    snd: "pop",
    flow: true,
    anim: (t) => ({ sx: 1 + 0.08 * Math.sin(t * 7) }),
  });
  // ---------- « des milliers de fois plus fin qu'un cheveu » : un cheveu en coupe, énorme, et dedans… le vide, tout petit ----------
  group(
    {
      pivot: [1440, 470],
      flow: true,
      show: (t) => t > tMilliers - 0.3 && t < tAlors - 0.05,
      anim: (t) => ({
        s: kf(t, [
          [tMilliers - 0.3, 0.1],
          [tMilliers, 1.08, "out"],
          [tMilliers + 0.2, 1, "io"],
        ]),
        r: 2 * Math.sin(t * 1.5),
      }),
    },
    () => {
      P({
        layer: "hud",
        pts: oval(1440, 470, 300, 300, 30),
        smooth: true,
        fill: "#6e4a2c",
        stock: "kraft",
        lift: 9,
        jmp: 0,
        res: 1,
        extra: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="#8a6038"/><circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#9a7046"/>`,
      });
      // le vide, à la même échelle : un trait à peine visible
      P({
        layer: "hud",
        pts: rect(1438, 440, 4, 60),
        fill: "#fffdf0",
        stock: "none",
        lift: 0,
        jmp: 0,
        res: 1,
        rim: false,
      });
      P({
        layer: "hud",
        pts: arrowPts(1250, 470, 150, 0, 34),
        fill: JAUNE,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1,
        flow: true,
        show: (t) => t > tCheveu - 0.5,
        anim: (t) => ({ x: 14 * Math.abs(Math.sin(t * 6)) }),
      });
    },
  );
  carte(1440, 130, "un cheveu, vu en coupe", {
    layer: "hud",
    res: 1,
    fs: 54,
    rot: -2,
    tin: tMilliers,
    tout: tAlors - 0.1,
    to: [0, -60, 8],
  });
  sfx(tMilliers - 0.25, "pop", 0.3);
  label(1180, 140, "une synapse", { tin: tSynapse - 0.2, tout: S1 - 0.05 });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // d-1 : on longe le fil jusqu'au bouton
    [S0 - 0.3, { x: 700, y: 560, z: 1.25 }],
    [tBranche + 0.3, { x: 1700, y: 540, z: 1.05 }, "io"],
    [tSuivant + 0.4, { x: 1880, y: 480, z: 0.98 }, "io"],
    [tNon, { x: 1890, y: 470, z: 1.0 }, "lin"],
    // « ils ne se touchent pas » : on s'approche du vide
    [tTouchent + 0.2, { x: 1905, y: 640, z: 1.7 }, "io"],
    [VIDE - 0.02, { x: 1905, y: 640, z: 1.78 }, "lin"],
    // le vide, de très près
    [VIDE, { x: 1905, y: 600, z: 3.4 }, "hold"],
    [tMilliers - 0.4, { x: 1905, y: 600, z: 3.9 }, "lin"],
    [tMilliers + 0.2, { x: 2110, y: 600, z: 2.3 }, "io"],
    [tAlors - 0.05, { x: 2120, y: 600, z: 2.4 }, "lin"],
    // d-3 : l'étincelle veut sauter
    [tAlors, { x: 1840, y: 560, z: 1.5 }, "hold"],
    [tPeut - 0.3, { x: 1850, y: 550, z: 1.62 }, "lin"],
    [tPeut + 0.4, { x: 1820, y: 520, z: 1.4 }, "io"],
    // les sacs de messagers
    [tLache - 0.2, { x: 1760, y: 610, z: 2.0 }, "io"],
    [CLES - 0.02, { x: 1800, y: 610, z: 2.2 }, "lin"],
    // les clés et les serrures, de très près
    [CLES, { x: 1905, y: 600, z: 3.2 }, "hold"],
    [tCles, { x: 1925, y: 600, z: 3.6 }, "lin"],
    [REPART - 0.02, { x: 1930, y: 600, z: 3.7 }, "lin"],
    // le courant repart
    [REPART, { x: 2200, y: 560, z: 1.25 }, "hold"],
    [tRepart + 1.0, { x: 2700, y: 560, z: 1.1 }, "io"],
    [tRelais + 0.5, { x: 2300, y: 560, z: 0.8 }, "io"],
    [S1 + 0.3, { x: 2280, y: 560, z: 0.84 }, "lin"],
  ]);
  S.jump = jumpAt([
    [tPeut - 0.02, 0.4],
    [REPART + 0.25, 0.3],
  ]);
  S.ones = (t) =>
    (t > S0 && t < tBranche + 0.7) ||
    (t > tSaute - 0.3 && t < tPeut + 0.8) ||
    (t > tLache - 0.3 && t < tMessagers + 0.6) ||
    (t > REPART && t < tRelais + 0.3);
}
