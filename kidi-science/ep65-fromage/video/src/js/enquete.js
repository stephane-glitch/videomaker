/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 65 : pourquoi le fromage a des trous ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  FROM1: cue("b-3", "Au") - 0.3, // la fromagerie : le lait, le caillé, la presse, la meule
  PLEINE1: cue("b-3", "moment") - 0.55, // la meule coupée : pas un trou
  MILLE: cue("b-5", "lourde") - 0.5, // mille litres de lait : les bidons
  BAINS: cue("b-7", "Mille") - 0.3, // cinq baignoires
  TOUJOURS: cue("b-8", "toujours") - 0.4, // retour à la meule pleine
  CUILLERE: cue("f-2", "fromager") - 0.5, // la fausse piste : le fromager et sa cuillère
  VIENNENT: cue("f-3", "trous") - 0.5, // « les trous viennent… »
  PAIN: cue("c-2", "comme") - 0.3, // comme les levures du pain
  CAVES: cue("k-1", "Elle") - 0.3, // de la cave chaude à la cave froide
  ICI: cue("d-1", "Mais") - 0.3, // retour à la meule en coupe
  RARES: cue("h-2", "Pendant") - 0.3, // les trous se faisaient rares
  MACHINE: cue("h-2", "machines") - 0.5, // la machine à traire
  PINCEE: cue("h-4", "Alors") - 0.3, // la pincée de poudre de foin
  CAVE1: cue("c-1", "On") - 0.3, // la cave chaude
  REGAL1: cue("c-1", "bactéries", 1) - 0.75, // dans la pâte : les bactéries se régalent
  COINCE1: cue("c-3", "Mais") - 0.3, // la meule en coupe : le gaz est coincé
  LABO1: cue("d-2", "Des") - 0.3, // les chercheurs suisses
  GRAIN1: cue("d-2", "Chaque") - 0.3, // dans la pâte : la poussière de foin
  ETABLE1: cue("d-2", "tombée") - 0.3, // l'étable : la traite
  FOIN1: cue("d-3", "De") - 0.3, // la cuisine : la loupe sur le fromage
  DEUX1: cue("d-4", "Quelques") - 0.3, // deux meules : des yeux, ou aveugle
  TAPE1: cue("e-1", "Et") - 0.3, // la cave : le petit marteau
  SODA1: cue("z-1", "Dis") - 0.3, // la cuisine : le soda
};
// ===== pièces communes à l'épisode =====
const JAUNE = "#f4d35a", // la pâte de l'emmental
  CROUTE = "#d9a033";
// le mur et le carrelage de la cuisine
function fondCuisine(x0, w) {
  P({
    pts: rect(x0, -500, w, 1100),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(x0, 480, w, 300),
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (W, H) =>
      `<rect width="${W}" height="${H}" fill="url(#p-tiles)" opacity=".9"/><rect width="${W}" height="12" fill="#f7f0dc"/>`,
  });
}
function planTravail(x0, w, gy) {
  P({
    pts: rect(x0, gy, w, 60, 3, 2),
    fill: "#c98f52",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (W, H) => `<rect width="${W}" height="14" fill="#e0ad72"/>`,
  });
  P({
    pts: rect(x0, gy + 56, w, 700),
    fill: "#e7d6b4",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from(
        { length: Math.ceil(W / 370) },
        (_, i) =>
          `<rect x="${40 + i * 370}" y="40" width="330" height="${H - 80}" rx="14" fill="none" stroke="#cdb98e" stroke-width="10"/><circle cx="${40 + i * 370 + 290}" cy="110" r="16" fill="#b0763a"/>`,
      ).join(""),
  });
}
// les trous d'une tranche : [u, v, r] en parts de la largeur et de la hauteur
const TROUS_COIN = [
  [0.2, 0.5, 26],
  [0.45, 0.72, 20],
  [0.62, 0.42, 30],
  [0.84, 0.74, 17],
  [0.32, 0.86, 12],
  [0.1, 0.86, 10],
  [0.8, 0.46, 11],
];
const trousSvg = (w, h, liste, k = 1) =>
  liste
    .map(
      ([u, v, r]) =>
        `<ellipse cx="${w * u}" cy="${h * v}" rx="${r * k}" ry="${r * 0.85 * k}" fill="#c99a1c"/><ellipse cx="${w * u + 3 * k}" cy="${h * v + 4 * k}" rx="${r * 0.8 * k}" ry="${r * 0.66 * k}" fill="#e2b530"/>`,
    )
    .join("");
// un coin d'emmental posé sur (x, gy) ; o : s, anim, show, layer
function coinFromage(x, gy, o = {}) {
  const s = o.s ?? 1;
  return P({
    layer: o.layer,
    jmp: 0,
    pts: [
      [x, gy - 10 * s],
      [x + 30 * s, gy - 150 * s],
      [x + 320 * s, gy - 96 * s],
      [x + 330 * s, gy - 10 * s],
    ],
    fill: JAUNE,
    stock: "coton",
    lift: 6,
    flow: true,
    pivot: [x + 165 * s, gy],
    anim: o.anim,
    show: o.show,
    extra: (w, h) =>
      trousSvg(w, h, TROUS_COIN, s) +
      `<rect width="${w}" height="${14 * s}" fill="#f8e28a" opacity=".8"/>`,
  });
}
// la casquette du détective ; (x, y) = le milieu du bas
function casquette(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1])
      P({
        jmp: 0,
        pts: [q(d * 30, -6), q(d * 78, 2), q(d * 74, 14), q(d * 30, 12)],
        smooth: true,
        fill: "#7a5a34",
        stock: "kraft",
        lift: 3,
      });
    P({
      jmp: 0,
      pts: [q(-58, 6), q(-60, -30), q(-36, -62), q(0, -72), q(36, -62), q(60, -30), q(58, 6)],
      smooth: true,
      fill: "#a8804a",
      stock: "coton",
      lift: 5,
      extra: (w, h) =>
        `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".28"/><path d="M${w / 2} 0V${h}" stroke="#7a5a34" stroke-width="${5 * s}"/>`,
    });
    P({
      jmp: 0,
      pts: oval(x, y - 72 * s, 11 * s, 9 * s, 10),
      smooth: true,
      fill: "#7a5a34",
      lift: 3,
    });
  });
}
// une loupe : manche, verre (masque rond), cercle. o : rot (angle du manche), show, fond, dedans(boite) ; renvoie la boîte
function loupeP(LX, LY, R, o = {}) {
  const vis = o.show || (() => true);
  P({
    layer: o.layer,
    pts: rect(LX + R * 0.65, LY - 13, R * 1.4, 26),
    fill: "#8a5a2b",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    rot: o.rot ?? 24,
    pivot: [LX, LY],
    show: vis,
  });
  const lb = clipbox(LX - R, LY - R, 2 * R, 2 * R, o.layer || "world", true);
  P({
    into: lb,
    pts: oval(LX, LY, R + 4, R + 4, 20),
    smooth: true,
    fill: o.fond || "#eef4ee",
    stock: "coton",
    lift: 0,
    jmp: 0,
    show: vis,
  });
  if (o.dedans) o.dedans(lb);
  P({
    layer: o.layer,
    pts: bague(LX, LY, R + 13, 22),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    show: vis,
  });
  lueur(LX - R * 0.32, LY - R * 0.38, R * 0.56, R * 0.38, "#ffffff", {
    a: 0.5,
    show: vis,
    layer: o.layer,
  });
  return lb;
}
// la meule vue en coupe : contour (bas à by), b = gonflement (0 = à plat, 1 = bombée), d = retrait (pour l'intérieur)
function meulePts(cx, by, w, h, b = 0, d = 0) {
  const hw = w / 2 - d,
    top = by - h + d,
    bot = by - d,
    r = Math.min(80 - d * 0.6, (bot - top) * 0.36),
    pts = [],
    arc = (ax, ay, a0, a1) => {
      for (let i = 0; i <= 5; i++) {
        const a = a0 + ((a1 - a0) * i) / 5;
        pts.push([ax + Math.cos(a) * r, ay + Math.sin(a) * r]);
      }
    };
  arc(cx - hw + r, top + r, Math.PI, 1.5 * Math.PI);
  for (let i = 1; i < 10; i++) {
    const u = i / 10;
    pts.push([cx - hw + r + (2 * hw - 2 * r) * u, top - b * 110 * Math.sin(Math.PI * u)]);
  }
  arc(cx + hw - r, top + r, 1.5 * Math.PI, 2 * Math.PI);
  arc(cx + hw - r, bot - r, 0, 0.5 * Math.PI);
  for (let i = 1; i < 6; i++) {
    const u = i / 6;
    pts.push([cx + hw - r - (2 * hw - 2 * r) * u, bot + b * 26 * Math.sin(Math.PI * u)]);
  }
  arc(cx - hw + r, bot - r, 0.5 * Math.PI, Math.PI);
  // les flancs se bombent aussi un peu
  return pts.map(([x, y]) => [
    x +
      (Math.abs(x - cx) > hw - r
        ? Math.sign(x - cx) * b * 24 * Math.sin(Math.PI * clamp((y - top) / (bot - top)))
        : 0),
    y,
  ]);
}
// une meule entière, vue de côté ; (x, y) = le milieu du bas. o : s, b (gonflée : 0 ou 1), anim, show, layer
function meule(x, y, o = {}) {
  const s = o.s ?? 1;
  return P({
    layer: o.layer,
    jmp: 0,
    pts: meulePts(x, y, 520 * s, 170 * s, o.b ?? 0),
    smooth: true,
    fill: CROUTE,
    stock: "roche",
    lift: o.lift ?? 6,
    flow: true,
    pivot: [x, y],
    anim: o.anim,
    show: o.show,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.24}" rx="${w * 0.3}" ry="${h * 0.14}" fill="#f0c65e" opacity=".7"/><rect x="${w * 0.36}" y="${h * 0.44}" width="${w * 0.28}" height="${h * 0.3}" rx="${8 * s}" fill="none" stroke="#b9801c" stroke-width="${5 * s}"/><text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${30 * s}" fill="#b9801c">EMMENTAL</text>`,
  });
}
// ===== Décor K : la cuisine, où l'on mène l'enquête =====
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
    G0 = T("g"),
    B0 = T("b"),
    END = SCHED.total,
    tPlein = cue("a-1", "plein"),
    tCest = cue("a-1", "C'est"),
    tSouris = cue("a-1", "souris"),
    tGrig = cue("a-1", "grignoté"),
    tInno = cue("b-1", "innocente"),
    tCes = cue("b-1", "Ces"),
    tSeul = cue("b-1", "seul"),
    tTout = cue("b-2", "Tout"),
    tComment = cue("b-2", "Comment"),
    tFoin = cue("d-3", "foin"),
    tDans = cue("d-3", "Dans"),
    tSoda = cue("z-1", "soda"),
    tQui = cue("z-1", "qui"),
    tCa = cue("z-2", "Ça"),
    tFois = cue("z-2", "fois"),
    GY = 760,
    FX = 300, // le fromage
    SX = 900, // la souris
    NX = 1380,
    NY = 860; // le nounours
  const foin = (t) => t > C.FOIN1 - 0.5 && t < C.DEUX1 + 0.5,
    soda = (t) => t > C.SODA1 - 0.5,
    debut = (t) => t < C.FROM1 + 0.5;
  fondCuisine(-700, 3400);
  // la fenêtre, les rideaux
  const WX = 80,
    WY = 80,
    WW = 380,
    WH = 330;
  fenetre(WX, WY, WW, WH, {
    sky: "#a9dcf5",
    inside: (bx, x, y, w, h) => {
      P({
        into: bx,
        pts: [
          [x, y + h],
          [x, y + h * 0.7],
          [x + w * 0.3, y + h * 0.56],
          [x + w * 0.6, y + h * 0.74],
          [x + w, y + h * 0.62],
          [x + w, y + h],
        ],
        smooth: true,
        fill: "#8fcf6a",
        lift: 0,
        jmp: 0,
      });
      cloud(x + w * 0.6, y + h * 0.26, 130, { into: bx });
    },
  });
  lueur(WX + WW / 2, WY + WH / 2 + 60, 560, 480, "#fff3c4", { a: 0.4 });
  for (const d of [-1, 1])
    P({
      pts: [
        [WX + WW / 2 + d * (WW / 2 + 40), WY - 40],
        [WX + WW / 2 + d * (WW / 2 - 70), WY - 40],
        [WX + WW / 2 + d * (WW / 2 - 40), WY + WH * 0.5],
        [WX + WW / 2 + d * (WW / 2 - 16), WY + WH * 0.84],
        [WX + WW / 2 + d * (WW / 2 + 46), WY + WH * 0.9],
      ],
      smooth: true,
      fill: "#3f7fb0",
      stock: "coton",
      lift: 6,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".3"/>`,
    });
  P({ pts: rect(WX - 70, WY - 60, WW + 140, 22, 4, 2), fill: "#8a5a2b", stock: "kraft", lift: 7 });
  // une étagère : pots et cloche à fromage
  const EX = 1560,
    EY = 360;
  P({ pts: rect(EX, EY, 400, 24, 6, 2), fill: "#8a5a2b", stock: "kraft", lift: 8, jmp: 0 });
  for (const [dx, nom, col] of [
    [20, "LAIT", "#fbf8f0"],
    [150, "SEL", "#cfe6f4"],
  ])
    P({
      pts: rrect(EX + dx, EY - 132, 104, 132, 14, 3),
      fill: col,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="22" fill="#b0763a"/><rect x="10" y="${h * 0.42}" width="${w - 20}" height="40" fill="#fff" opacity=".8"/><text x="${w / 2}" y="${h * 0.42 + 29}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="${INK}">${nom}</text>`,
    });
  // ===== le nounours détective =====
  const bras = (t, d) => {
    if (debut(t))
      return d < 0
        ? kf(t, [
            [tCest - 0.2, 14],
            [tCest + 0.1, 86],
            [tInno, 84],
            [tInno + 0.4, 16],
            [tSeul, 16],
          ])
        : kf(t, [
            [tTout - 0.1, 12],
            [tTout + 0.25, 168],
            [tComment + 0.6, 164],
          ]);
    if (foin(t)) return d < 0 ? 20 : 14;
    return d < 0
      ? kf(t, [
          [tFois + 0.25, 16],
          [tFois + 0.5, 130],
        ])
      : kf(t, [
          [tFois + 0.25, 12],
          [tFois + 0.5, 134],
        ]);
  };
  const peurN = (t) => (foin(t) && t > tFoin) || t > tFois + 0.25,
    sautN = (t) => -24 * wob(t, tFois + 0.3, 3.5, 5) - 12 * wob(t, tFoin, 4, 6);
  nounours(NX, NY, {
    s: 2,
    bras,
    peur: peurN,
    anim: (t) => ({
      y: sautN(t),
      r: debut(t) ? -4 * E(t, tCest, tCest + 0.2) * (1 - E(t, tInno, tInno + 0.4)) : 0,
      x: soda(t) ? -40 : 0,
    }),
  });
  casquette(NX, NY - 440, {
    s: 2.1,
    anim: (t) => ({
      y: sautN(t) - 60 * wob(t, tFois + 0.36, 2.6, 4),
      r: 8 * wob(t, tFois + 0.36, 3, 4),
      x: soda(t) ? -40 : 0,
    }),
  });
  // ===== le fromage sur sa planche =====
  P({
    pts: rrect(FX - 40, GY - 26, 430, 30, 12, 3),
    fill: "#b0763a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  coinFromage(FX, GY - 20, {
    anim: (t) => ({ y: -30 * wob(t, tSeul, 4, 6), sy: 1 + 0.08 * wob(t, tCes + 0.25, 5, 7) }),
  });
  // ===== la souris : accusée, puis innocente, puis enquêtrice =====
  const brasS = (t, d) => {
    if (debut(t))
      return kf(t, [
        [tCest - 0.05, 14],
        [tCest + 0.12, 158],
        [tInno + 0.1, 154],
        [tInno + 0.4, 14],
        [tComment - 0.1, 14],
        [tComment + 0.15, 70],
        [tComment + 0.7, 64],
      ]);
    if (foin(t)) return d < 0 ? 96 : 14;
    return d > 0 ? 70 + 16 * Math.sin(t * 9) : 14;
  };
  souris(SX, GY, {
    s: 1.1,
    bras: brasS,
    peur: (t) => debut(t) && t > tCest && t < tInno + 0.1,
    anim: (t) => ({
      x: foin(t) ? -150 : soda(t) ? -250 : 0,
      y: -26 * wob(t, tCest + 0.05, 4, 6) - 16 * wob(t, tInno + 0.2, 4, 6),
      sy: 1 + 0.06 * wob(t, tInno + 0.3, 3, 5),
    }),
    more: (q, b) => {
      // le morceau de fromage qu'elle mange à la fin
      P({
        ...b,
        pts: [q(40, -150), q(90, -170), q(96, -120)],
        fill: JAUNE,
        stock: "coton",
        lift: 7,
        show: soda,
        anim: (t) => ({ y: 6 * Math.sin(t * 9) }),
      });
    },
  });
  // le tampon « INNOCENTE »
  P({
    pts: rect(SX + 70, GY - 330, 330, 96, 3, 3),
    fill: "#eaf7e0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -9,
    tin: tInno,
    tout: C.FROM1 + 0.5,
    from: [0, -140, 20],
    snd: "pop-gros",
    over: (w, h) =>
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="#3a9d6e" stroke-width="8"/><text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#3a9d6e">INNOCENTE</text>`,
  });
  // le « ? » du nounours
  P({
    pts: oval(NX + 250, NY - 520, 60, 60, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tTout + 0.2,
    tout: C.FROM1 + 0.5,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="86" fill="${INK}">?</text>`,
  });
  // ===== le verre de soda (à la fin) =====
  {
    const VX = 1080;
    P({
      pts: [
        [VX - 58, GY - 250],
        [VX + 58, GY - 250],
        [VX + 46, GY - 6],
        [VX - 46, GY - 6],
      ],
      fill: "#7a3b1e",
      stock: "none",
      lift: 0,
      jmp: 0,
      show: soda,
    });
    P({
      pts: rect(VX - 60, GY - 268, 120, 26),
      fill: "#f3e3c8",
      stock: "none",
      lift: 0,
      jmp: 0,
      show: soda,
      anim: (t) => ({ sy: 1 + 0.3 * Math.sin(t * 6) }),
      pivot: [VX, GY - 244],
      flow: true,
    });
    bubbles(VX - 44, GY - 250, 88, 230, 14, {
      r: 8,
      fill: "#f6d9b0",
      speed: 150,
      show: soda,
      jmp: 0,
    });
    // la paille
    P({
      pts: rect(VX + 10, GY - 400, 16, 380),
      fill: "#e4572e",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      rot: 9,
      pivot: [VX + 18, GY - 20],
      show: soda,
      extra: (w, h) =>
        Array.from(
          { length: 8 },
          (_, i) => `<rect x="0" y="${i * 50}" width="${w}" height="22" fill="#fbf8f0"/>`,
        ).join(""),
    });
    P({
      pts: [
        [VX - 70, GY - 290],
        [VX + 70, GY - 290],
        [VX + 54, GY],
        [VX - 54, GY],
      ],
      fill: "#d4ecf4",
      alpha: 0.4,
      stock: "none",
      lift: 5,
      jmp: 0,
      show: soda,
      extra: (w, h) =>
        `<path d="M${w * 0.16} ${h * 0.1}L${w * 0.24} ${h * 0.9}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>`,
    });
    // la bulle qui monte jusqu'au nez du nounours
    bulleGaz(VX, GY - 290, 30, {
      flow: true,
      lift: 3,
      show: (t) => t > tCa && t < tFois + 0.3,
      anim: (t) => {
        const u = E(t, tCa, tFois + 0.25);
        return {
          x: (NX - 40 - VX) * u + 20 * Math.sin(u * 12),
          y: -(GY - 290 - (NY - 300)) * u - 80 * Math.sin(Math.PI * u),
          s: 0.5 + 0.7 * u,
        };
      },
    });
    eclat(NX - 40, NY - 300, tFois + 0.28, { n: 7, r: 70 });
    sfx(tFois + 0.28, "pop-gros", 0.4);
    sfx(C.SODA1 + 0.2, "bulles", 0.36);
    // le « ? » dans une bulle
    P({
      pts: oval(VX + 160, GY - 420, 58, 58, 16),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tQui,
      tout: tCa + 0.1,
      from: [0, 60, -20],
      anim: (t) => ({ r: 8 * Math.sin(t * 5), y: -8 * Math.abs(Math.sin(t * 5)) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 28}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="82" fill="${INK}">?</text>`,
    });
  }
  planTravail(-700, 3400, GY);
  // ===== le projecteur sur la suspecte, puis la loupe du détective =====
  const accuse = (t) => debut(t) && t > tCest - 0.02 && t < tInno + 0.05;
  P({
    pts: trouRond(-700, -500, 3400, 2000, SX, GY - 110, 250),
    fill: "#1a1430",
    alpha: 0.5,
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    show: accuse,
  });
  loupeP(881, 554, 108, {
    rot: 8,
    show: accuse,
    fond: "#bfe3dc",
    dedans: (lb) =>
      souris(881, 554 + 160 * 2.3, {
        s: 2.3,
        into: lb,
        show: accuse,
        peur: () => true,
        bras: () => 158,
        anim: (t) => ({ x: 4 * Math.sin(t * 22) }),
      }),
  });
  sfx(tCest - 0.02, "pop-gros", 0.34);
  // la loupe de la souris sur le fromage : un trou, et dedans une poussière de foin
  loupeP(FX + 250, GY - 150, 120, {
    rot: 20,
    show: foin,
    fond: "#e2b530",
    dedans: (lb) => {
      P({
        into: lb,
        pts: oval(FX + 250, GY - 150, 86, 76, 18),
        smooth: true,
        fill: "#c99a1c",
        stock: "coton",
        lift: 0,
        jmp: 0,
        show: foin,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.52}" cy="${h * 0.58}" rx="${w * 0.42}" ry="${h * 0.38}" fill="#f1cf4e"/>`,
      });
      P({
        into: lb,
        pts: [
          [FX + 236, GY - 140],
          [FX + 262, GY - 162],
          [FX + 268, GY - 154],
          [FX + 242, GY - 132],
        ],
        fill: "#8a6a1c",
        stock: "kraft",
        lift: 2,
        jmp: 0,
        show: foin,
        anim: (t) => ({ r: 10 * Math.sin(t * 5), s: 1 + 0.3 * wob(t, tFoin, 4, 6) }),
      });
      for (let k = 0; k < 4; k++)
        P({
          into: lb,
          pts: starPts(
            FX + 252 + Math.cos(k * 1.57) * 44,
            GY - 147 + Math.sin(k * 1.57) * 40,
            13,
            5,
            4,
          ),
          fill: "#fff6c8",
          stock: "none",
          lift: 0,
          jmp: 0,
          show: (t) => foin(t) && Math.floor(t * 6 + k) % 3 === 0,
        });
    },
  });
  // ===== la caméra =====
  S.cam = (t) =>
    t < G0 + 0.5
      ? camKeys([
          [0, { x: 470, y: 640, z: 2.0 }],
          [tPlein + 0.5, { x: 480, y: 644, z: 2.3 }, "lin"],
          [tCest - 0.12, { x: 484, y: 646, z: 2.36 }, "lin"],
          [tCest + 0.12, { x: 1010, y: 560, z: 1.46 }, "io"],
          [tGrig + 0.4, { x: 960, y: 566, z: 1.7 }, "lin"],
          [G0 + 0.3, { x: 950, y: 566, z: 1.76 }, "lin"],
        ])(t)
      : t < C.FROM1 + 0.5
        ? camKeys([
            [B0 - 0.2, { x: 1000, y: 560, z: 1.5 }],
            [tInno + 0.6, { x: 1010, y: 550, z: 1.6 }, "lin"],
            [tCes + 0.3, { x: 480, y: 640, z: 2.2 }, "io"],
            [tSeul + 0.4, { x: 490, y: 636, z: 2.34 }, "lin"],
            [tTout + 0.3, { x: 1060, y: 520, z: 1.32 }, "io"],
            [C.FROM1 + 0.3, { x: 1080, y: 510, z: 1.4 }, "lin"],
          ])(t)
        : t < C.DEUX1 + 0.5
          ? camKeys([
              [C.FOIN1 - 0.2, { x: 640, y: 600, z: 1.7 }],
              [tFoin, { x: 600, y: 610, z: 2.0 }, "lin"],
              [tDans, { x: 780, y: 560, z: 1.5 }, "io"],
              [C.DEUX1 + 0.3, { x: 800, y: 550, z: 1.56 }, "lin"],
            ])(t)
          : camKeys([
              [C.SODA1 - 0.2, { x: 1090, y: 560, z: 2.3 }],
              [tSoda, { x: 1100, y: 540, z: 2.1 }, "lin"],
              [tCa, { x: 1110, y: 520, z: 1.9 }, "lin"],
              [tCa + 0.6, { x: 1000, y: 500, z: 1.3 }, "io"],
              [END + 1, { x: 1010, y: 490, z: 1.36 }, "lin"],
            ])(t);
  S.ones = (t) => (t > tCest - 0.2 && t < tCest + 0.5) || t > tFois;
}
