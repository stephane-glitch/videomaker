/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 64 : pourquoi le pain gonfle ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  LEV1: cue("b-1", "petits") - 0.2, // dans la pâte : les levures
  LOUPE1: cue("b-2", "Des") - 0.3, // la cuisine : la loupe
  CHAMP1: cue("b-3", "Des") - 0.3, // la famille des champignons
  FRIGO1: cue("b-3", "Dans") - 0.3, // le frigo : le cube de levure
  MEL1: cue("b-3", "Mais") - 0.3, // la cuisine : le mélange
  REV1: cue("b-3", "elles", 1) - 0.25, // dans la pâte : le réveil
  SOUF1: cue("b-5", "même") - 0.45, // la cuisine : le souffle
  ROT1: cue("c-1", "rots") - 0.15, // dans la pâte : le rot
  PATE1: cue("c-2", "Ces") - 0.3, // la pâte en coupe : les bulles s'échappent
  PETR1: cue("c-2", "Mais") - 0.3, // la cuisine : on pétrit
  FILET1: cue("c-2", "il") - 0.28, // la pâte de très près : le filet
  BALLONS1: cue("c-3", "Et") - 0.3, // la pâte en coupe : les ballons
  HEURE1: cue("c-4", "En") - 0.3, // la cuisine : une heure ou deux
  CHAUD1: cue("c-4", "condition") - 0.5, // au chaud, au froid
  FOUR1: T("d"), // le four
  DEDANS1: cue("d-2", "La") - 0.3, // dans le four
  MIE1: cue("d-3", "Alors") - 0.35, // la cuisine : on coupe le pain
  TROUS1: cue("d-4", "Ce") - 0.2, // la mie de très près
  OUBLI1: T("e"), // la cuisine : la levure oubliée
  GAL1: cue("e-2", "Tu") - 0.2, // la cuisine : la galette
  EXP1: cue("e-3", "Je") - 0.25, // l'expérience de la bouteille
  FROM1: cue("z-1", "Et") - 0.3, // la cuisine : le fromage
  B1: cue("b-1", "Des") - 0.3, // la cuisine : les vrais coupables
  CUBE1: cue("n-1", "Des") - 0.3, // le cube de levure et les cinquante Terres
  MANGE1: cue("b-4", "Et") - 0.3, // dans la pâte : elles mangent quoi ?
  EGYPTE1: cue("p-1", "Et") - 0.3, // l'Égypte, il y a plus de trois mille ans
  PASTEUR1: cue("p-4", "C'est") - 0.3, // le laboratoire de Pasteur, 1860
  SANS1: cue("x-2", "Essaie") - 0.3, // les deux bouteilles : avec sucre, sans sucre
  TROP1: cue("z-1", "Trop") - 0.3, // retour à la bouteille : trop fort
};
// ===== pièces communes à l'épisode =====
// pendule : heure(t) → heure en nombre (8,5 = 8 h 30) ; les deux aiguilles suivent
function pendule(x, y, r, heure, o = {}) {
  const b = { layer: o.layer, jmp: 0 };
  P({ ...b, pts: oval(x, y, r, r, 30), smooth: true, fill: o.fill || "#e4572e", lift: 7 });
  P({
    ...b,
    pts: oval(x, y, r * 0.81, r * 0.81, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 3 ? 10 : 18}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
      ).join(""),
  });
  P({
    ...b,
    pts: rect(x - 6, y - r * 0.42, 12, r * 0.48),
    fill: INK,
    lift: 4,
    pivot: [x, y],
    flow: true,
    anim: (t) => ({ r: heure(t) * 30 }),
  });
  P({
    ...b,
    pts: rect(x - 4, y - r * 0.68, 8, r * 0.75),
    fill: "#d9482f",
    lift: 5,
    pivot: [x, y],
    flow: true,
    anim: (t) => ({ r: heure(t) * 360 }),
  });
  brass(x, y, o.layer, r * 0.085);
}
// la pâte dans le saladier : contour pour g = 0 (petite boule) … 1 (elle déborde)
const BOL_RX = 200,
  BOL_RY = 160;
function patePts(bx, by, g, k = 1) {
  const cy = lerp(92, -6, g),
    R = lerp(72, 262, g),
    over = 62 * clamp((g - 0.72) / 0.28),
    pts = [],
    n = 44;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU,
      c = Math.cos(a),
      s = Math.sin(a);
    let r = R * (s < 0 ? lerp(1, 0.74, g) : 1);
    for (let it = 0; it < 60; it++) {
      const px = c * r,
        py = cy + s * r;
      const ok =
        py <= 0
          ? Math.abs(px) <= BOL_RX - 14 + over
          : (px / (BOL_RX - 9)) ** 2 + (py / (BOL_RY - 9)) ** 2 <= 1;
      if (ok) break;
      r *= 0.965;
    }
    pts.push([bx + c * r * k, by + (cy + s * r) * k]);
  }
  return pts;
}
// saladier en verre ; (bx, by) = le milieu du bord. o : g(t) → taille de la pâte (négatif = pas de pâte), k = échelle,
//   dedans() → ce qui est posé dans le saladier avant le verre, show, layer
function saladier(bx, by, o = {}) {
  const k = o.k ?? 1,
    N = 13,
    b = { layer: o.layer, jmp: 0 },
    vis = o.show || (() => true),
    idx = (t) => Math.round(clamp(o.g(t)) * (N - 1));
  // le fond du verre, derrière la pâte
  P({
    ...b,
    pts: oval(bx, by, BOL_RX * k, 16 * k, 24),
    smooth: true,
    fill: "#cfe6ee",
    alpha: 0.5,
    lift: 0,
    show: vis,
  });
  if (o.g)
    for (let i = 0; i < N; i++)
      P({
        ...b,
        pts: patePts(bx, by, i / (N - 1), k),
        smooth: true,
        fill: o.fill || "#f0dba8",
        stock: "coton",
        lift: 3,
        flow: true,
        show: (t) => vis(t) && o.g(t) >= 0 && idx(t) === i,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.26}" rx="${w * 0.24}" ry="${h * 0.14}" fill="#fff" opacity=".28"/><ellipse cx="${w * 0.62}" cy="${h * 0.8}" rx="${w * 0.4}" ry="${h * 0.2}" fill="#d9b978" opacity=".3"/>`,
      });
  if (o.dedans) o.dedans();
  // le verre, devant
  const verre = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI;
    verre.push([bx + Math.cos(a) * BOL_RX * k, by + Math.sin(a) * BOL_RY * k]);
  }
  P({
    ...b,
    pts: verre,
    fill: "#d4ecf4",
    alpha: 0.4,
    stock: "none",
    lift: 5,
    show: vis,
    extra: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.12}Q${w * 0.14} ${h * 0.6} ${w * 0.34} ${h * 0.86}" stroke="#fff" stroke-width="${14 * k}" fill="none" stroke-linecap="round" opacity=".8"/><path d="M${w * 0.86} ${h * 0.1}Q${w * 0.84} ${h * 0.4} ${w * 0.76} ${h * 0.6}" stroke="#fff" stroke-width="${7 * k}" fill="none" stroke-linecap="round" opacity=".6"/>`,
  });
  // le pied et le bord
  P({
    ...b,
    pts: rrect(bx - 78 * k, by + (BOL_RY - 8) * k, 156 * k, 20 * k, 8 * k, 3),
    fill: "#b9dbe6",
    alpha: 0.75,
    stock: "none",
    lift: 3,
    show: vis,
  });
  const bord = [];
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI;
    bord.push([bx + Math.cos(a) * BOL_RX * k, by + Math.sin(a) * 15 * k]);
  }
  P({
    ...b,
    pts: strip(bord, 9 * k),
    smooth: true,
    fill: "#eef8fb",
    alpha: 0.85,
    stock: "none",
    lift: 2,
    show: (t) => vis(t) && (!o.g || o.g(t) < 0.74),
  });
  // la pâte qui passe par-dessus le bord
  if (o.g)
    for (const [dx, dy, rx, ry, seuil] of [
      [-214, 26, 40, 52, 0.9],
      [200, 34, 36, 60, 0.95],
      [-128, 16, 46, 26, 0.97],
    ])
      P({
        ...b,
        pts: blob(bx + dx * k, by + dy * k, rx * k, ry * k, 12, dx, 0.08),
        smooth: true,
        fill: o.fill || "#f0dba8",
        stock: "coton",
        lift: 1,
        rim: false,
        pivot: [bx + dx * k, by + (dy - ry) * k],
        flow: true,
        show: (t) => vis(t) && o.g(t) >= seuil,
        anim: (t) => ({ sy: 1 + 0.06 * Math.sin(t * 3 + dx) }),
      });
}
// le cube de levure du boulanger ; (x, y) = le milieu du bas. o : s, visage ("triste", "dort" ou rien), layer, anim, show
function cubeLevure(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, into: o.into };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: rrect(x - 60 * s, y - 104 * s, 120 * s, 104 * s, 10 * s, 3),
      fill: "#e8d2a2",
      stock: "coton",
      lift: 5,
      extra: (w, h) =>
        `<rect x="0" y="${h * 0.56}" width="${w}" height="${h * 0.44}" fill="#f7f0dc"/><rect x="0" y="${h * 0.56}" width="${w}" height="${5 * s}" fill="#d9482f"/><text x="${w / 2}" y="${h * 0.88}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${24 * s}" fill="#d9482f">LEVURE</text>` +
        (o.visage === "triste"
          ? `<circle cx="${w * 0.34}" cy="${h * 0.26}" r="${6 * s}" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.26}" r="${6 * s}" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.46}q${w * 0.1} ${-10 * s} ${w * 0.2} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/><path d="M${w * 0.24} ${h * 0.14}l${w * 0.14} ${-6 * s}M${w * 0.76} ${h * 0.14}l${-w * 0.14} ${-6 * s}" stroke="${INK}" stroke-width="${3.5 * s}" stroke-linecap="round"/>`
          : o.visage === "dort"
            ? `<path d="M${w * 0.26} ${h * 0.26}q${w * 0.08} ${8 * s} ${w * 0.16} 0M${w * 0.58} ${h * 0.26}q${w * 0.08} ${8 * s} ${w * 0.16} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.5}" cy="${h * 0.42}" rx="${5 * s}" ry="${6 * s}" fill="${INK}" opacity=".7"/>`
            : ""),
    });
  });
}
// un pain rond (boule) doré ; (x, y) = le milieu du bas. o : s, coupe (vrai : le bout droit est coupé), fill, layer, anim, show
function painRond(x, y, o = {}) {
  const s = o.s ?? 1,
    w = 190 * s,
    h = 200 * s,
    pts = [];
  for (let i = 0; i <= 26; i++) {
    const a = Math.PI + (i / 26) * Math.PI,
      c = Math.cos(a);
    if (o.coupe && c > 0.62) continue;
    pts.push([x + c * w, y - 14 * s + Math.sin(a) * h * (1 - 0.12 * c * c)]);
  }
  if (o.coupe) pts.push([x + 0.62 * w, y - 6 * s]);
  else pts.push([x + w - 8 * s, y - 2 * s]);
  pts.push([x - w + 8 * s, y - 2 * s]);
  return P({
    layer: o.layer,
    jmp: 0,
    pts,
    smooth: !o.coupe,
    fill: o.fill || "#c98a3c",
    stock: "roche",
    lift: 6,
    anim: o.anim,
    show: o.show,
    flow: true,
    pivot: [x, y],
    extra: (W, H) =>
      `<ellipse cx="${W * 0.5}" cy="${H * 0.2}" rx="${W * 0.4}" ry="${H * 0.22}" fill="#e2ab5e" opacity=".7"/>` +
      [-0.5, -0.17, 0.16, 0.5]
        .map(
          (u) =>
            `<path d="M${W * (0.5 + u * 0.62) - 26 * s} ${H * 0.52}Q${W * (0.5 + u * 0.62)} ${H * 0.2} ${W * (0.5 + u * 0.62) + 30 * s} ${H * 0.1}" stroke="#f3dca6" stroke-width="${13 * s}" fill="none" stroke-linecap="round"/>`,
        )
        .join("") +
      `<ellipse cx="${W * 0.5}" cy="${H * 0.98}" rx="${W * 0.5}" ry="${H * 0.16}" fill="#9a5f22" opacity=".45"/>`,
  });
}
// ===== Décor K : la cuisine =====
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
    tMatin = cue("a-1", "matin"),
    tMaint = cue("a-1", "maintenant"),
    tDeb = cue("a-1", "déborde"),
    tQui = cue("a-1", "Qui"),
    tBetes = cue("b-2", "bêtes"),
    tMel = cue("b-3", "mélange"),
    tFar = cue("b-3", "farine"),
    tEau = cue("b-3", "l'eau"),
    tMeme = cue("b-5", "même"),
    tSouf = cue("b-5", "souffle"),
    tDonc = cue("c-1", "Donc"),
    tPlein = cue("c-1", "plein"),
    tPetrit = cue("c-2", "pétrit"),
    tEn = cue("c-4", "En"),
    tDouble = cue("c-4", "double"),
    tTaille = cue("c-4", "taille"),
    tTrous = cue("d-3", "trous"),
    tMie = cue("d-3", "mie"),
    tOublie = cue("e-1", "oublie"),
    tLevE = cue("e-1", "levure"),
    tGal = cue("e-2", "galette"),
    tPlate = cue("e-2", "plate"),
    tBon = cue("e-2", "bon"),
    tFromage = cue("z-1", "fromage"),
    tLevZ = cue("z-1", "levures"),
    tCa = cue("z-2", "Ça"),
    tFois = cue("z-2", "fois");
  const GY = 760, // le dessus du plan de travail
    BX = 860,
    BY = 600, // le saladier
    NX = 1350,
    NY = 860; // le nounours
  // ===== la taille de la pâte au fil de l'épisode =====
  const gK = (t) =>
    t < G0 + 0.5
      ? kf(t, [
          [tMaint - 0.1, 0.05],
          [tDeb - 0.12, 0.86],
          [tDeb + 0.1, 1],
          [tDeb + 0.3, 0.93],
          [tDeb + 0.5, 1],
        ])
      : t < C.MEL1 - 0.5
        ? 1
        : t < C.SOUF1 - 0.5
          ? -1
          : t < C.HEURE1 - 0.5
            ? 1
            : t < C.OUBLI1 - 0.5
              ? kf(t, [
                  [tEn, 0.22],
                  [tTaille, 0.62],
                  [tTaille + 0.2, 0.58],
                  [tTaille + 0.4, 0.62],
                ])
              : t < C.FROM1 - 0.5
                ? 0.16
                : kf(t, [
                    [tCa + 0.3, 0.46],
                    [tFois + 0.3, 0.9],
                    [tFois + 0.55, 1],
                    [tFois + 0.75, 0.93],
                    [tFois + 0.95, 1],
                  ]);
  // l'heure de la pendule : elle file quand le temps passe
  const heure = (t) =>
    t < G0 + 0.5
      ? 8 + 2 * E(t, tMaint - 0.1, tDeb + 0.1)
      : t < C.HEURE1 - 0.5
        ? 10
        : t < C.OUBLI1 - 0.5
          ? 3 + 2 * E(t, tEn, tTaille)
          : t < C.FROM1 - 0.5
            ? 3 + 2 * E(t, tOublie, C.GAL1 - 0.3)
            : 5;
  // ===== le mur, le carrelage =====
  P({
    pts: rect(-700, -500, 3400, 1100),
    fill: "#f4e4bf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from({ length: 40 }, (_, i) => {
        const x = f1(60 + ((i * 331) % (w - 120))),
          y = f1(40 + ((i * 197) % (h - 300)));
        return `<path d="M${x} ${y}q10 -16 20 0q-10 16 -20 0Z" fill="#ecd29c" opacity=".7"/>`;
      }).join(""),
  });
  P({
    pts: rect(-700, 480, 3400, 300),
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/><rect width="${w}" height="12" fill="#f7f0dc"/>`,
  });
  // ===== la fenêtre : le matin =====
  const WX = 110,
    WY = 96,
    WW = 400,
    WH = 340;
  const box = fenetre(WX, WY, WW, WH, {
    sky: "#a9dcf5",
    inside: (bx, x, y, w, h) => {
      P({
        into: bx,
        pts: oval(x + w * 0.3, y + h * 0.6, 50, 50, 18),
        smooth: true,
        fill: "#ffd84a",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: (heure(t) - 8) * 34, y: -(heure(t) - 8) * 52 }),
      });
      P({
        into: bx,
        pts: [
          [x, y + h],
          [x, y + h * 0.74],
          [x + w * 0.3, y + h * 0.62],
          [x + w * 0.6, y + h * 0.78],
          [x + w, y + h * 0.66],
          [x + w, y + h],
        ],
        smooth: true,
        fill: "#8fcf6a",
        lift: 0,
        jmp: 0,
      });
      cloud(x + w * 0.66, y + h * 0.26, 130, { into: bx });
    },
  });
  lueur(WX + WW / 2, WY + WH / 2 + 60, 560, 480, "#fff3c4", { a: 0.4 });
  // les rideaux à carreaux
  for (const d of [-1, 1])
    P({
      pts: [
        [WX + WW / 2 + d * (WW / 2 + 34), WY - 40],
        [WX + WW / 2 + d * (WW / 2 - 60), WY - 40],
        [WX + WW / 2 + d * (WW / 2 - 30), WY + WH * 0.5],
        [WX + WW / 2 + d * (WW / 2 - 10), WY + WH * 0.84],
        [WX + WW / 2 + d * (WW / 2 + 40), WY + WH * 0.9],
      ],
      smooth: true,
      fill: "#e4572e",
      stock: "coton",
      lift: 6,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-damier)" opacity=".25"/>`,
    });
  P({ pts: rect(WX - 60, WY - 60, WW + 120, 22, 4, 2), fill: "#8a5a2b", stock: "kraft", lift: 7 });
  // ===== la pendule =====
  pendule(700, 214, 88, heure);
  // ===== l'étagère : farine, sucre, sel, et le cube de levure =====
  const EX = 1560,
    EY = 372;
  P({ pts: rect(EX, EY, 380, 24, 6, 2), fill: "#8a5a2b", stock: "kraft", lift: 8, jmp: 0 });
  for (const dx of [50, 320])
    P({
      pts: [
        [EX + dx, EY + 24],
        [EX + dx + 16, EY + 24],
        [EX + dx + 16, EY + 80],
      ],
      fill: "#6f4720",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  for (const [dx, nom, col] of [
    [20, "FARINE", "#f7f0dc"],
    [140, "SUCRE", "#f4c9d0"],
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
  cubeLevure(EX + 316, EY, {
    s: 0.8,
    visage: "triste",
    show: (t) => t > C.OUBLI1 - 0.5 && t < C.FROM1 - 0.5,
    anim: (t) => ({ r: 3 * wob(t, tLevE, 4, 5), y: -10 * wob(t, tLevE, 4, 5) }),
  });
  cubeLevure(EX + 316, EY, {
    s: 0.8,
    show: (t) => !(t > C.OUBLI1 - 0.5 && t < C.FROM1 - 0.5),
  });
  // une toile d'araignée sur le cube oublié
  P({
    pts: [
      [EX + 380, EY - 150],
      [EX + 380, EY - 40],
      [EX + 300, EY - 120],
    ],
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    show: (t) => t > C.OUBLI1 - 0.5 && t < C.FROM1 - 0.5,
    free: `<path d="M${EX + 380} ${EY - 150}L${EX + 300} ${EY - 110}M${EX + 380} ${EY - 150}L${EX + 330} ${EY - 60}M${EX + 380} ${EY - 150}L${EX + 372} ${EY - 40}M${EX + 348} ${EY - 134}Q${EX + 344} ${EY - 110} ${EX + 366} ${EY - 96}M${EX + 322} ${EY - 121}Q${EX + 318} ${EY - 86} ${EX + 352} ${EY - 62}" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>`,
  });
  // ===== le nounours en toque =====
  // les bras : d = -1 (côté saladier), d = 1 (côté étagère)
  const bras = (t, d) => {
    if (t < G0 + 0.5)
      return d < 0
        ? kf(t, [
            [0.5, 12],
            [0.9, 96],
            [1.5, 84],
            [tMatin + 1.3, 88],
            [tMaint, 20],
            [tDeb - 0.1, 20],
            [tDeb + 0.15, 130],
            [tQui, 120],
            [tQui + 0.4, 70],
          ])
        : kf(t, [
            [tDeb - 0.1, 10],
            [tDeb + 0.15, 135],
            [tQui, 124],
            [tQui + 0.4, 30],
          ]);
    if (t < C.MEL1 - 0.5) return d < 0 ? 82 + 3 * Math.sin(t * 3) : 14;
    if (t < C.SOUF1 - 0.5)
      return d < 0
        ? kf(t, [
            [C.MEL1, 30],
            [C.MEL1 + 0.35, 118],
            [tMel + 0.2, 112],
            [tMel + 0.5, 30],
          ])
        : kf(t, [
            [tEau + 0.3, 12],
            [tEau + 0.5, 120],
            [tEau + 0.7, 100],
            [tEau + 0.9, 120],
          ]);
    if (t < C.HEURE1 - 0.5)
      return d < 0
        ? 12
        : kf(t, [
            [tDonc - 0.3, 10],
            [tDonc + 0.5, -100],
            [tPlein, -97],
            [tPlein + 0.6, -102],
            [C.ROT1 - 0.2, -76],
          ]);
    if (t < C.OUBLI1 - 0.5)
      return d < 0
        ? kf(t, [
            [tDouble, 14],
            [tDouble + 0.3, 124],
          ])
        : kf(t, [
            [tDouble, 14],
            [tDouble + 0.3, 130],
          ]);
    if (t < C.FROM1 - 0.5) return d < 0 ? 16 : 20 + 16 * Math.abs(Math.sin(t * 7));
    return d < 0
      ? kf(t, [
          [tFromage - 0.2, 14],
          [tFromage + 0.1, 104],
          [tCa, 100],
          [tCa + 0.4, 20],
          [tFois + 0.5, 20],
          [tFois + 0.75, 132],
        ])
      : kf(t, [
          [tFois + 0.5, 12],
          [tFois + 0.75, 136],
        ]);
  };
  const peur = (t) =>
    (t > tDeb - 0.05 && t < G0 + 0.5) ||
    (t > tBetes && t < C.CHAMP1 + 0.5) ||
    (t > C.ROT1 - 0.75 && t < C.ROT1 + 0.5) ||
    (t > tDouble && t < C.CHAUD1 + 0.5) ||
    (t > tLevZ && t < tCa) ||
    t > tFois + 0.5;
  const saut = (t) =>
    -26 * wob(t, tDeb, 3.5, 5) * (t < G0 ? 1 : 0) - 22 * wob(t, tFois + 0.55, 3.5, 5);
  nounours(NX, NY, {
    s: 2,
    bras,
    peur,
    anim: (t) => ({
      y: saut(t) + (t > C.OUBLI1 && t < C.GAL1 ? 3 * Math.sin(t * 2.4) : 0),
      r: t < tQui ? -3 * E(t, 0.5, 0.9) * (1 - E(t, tMaint - 0.2, tMaint + 0.1)) : 0,
    }),
  });
  toque(NX, NY - 446, {
    s: 1.75,
    anim: (t) => ({
      y:
        saut(t) -
        60 * wob(t, tDeb + 0.05, 2.6, 4) * (t < G0 ? 1 : 0) -
        70 * wob(t, tFois + 0.6, 2.6, 4),
      r: 6 * wob(t, tDeb + 0.05, 3, 4) + 8 * wob(t, tFois + 0.6, 3, 4),
    }),
  });
  // la bouche qui souffle
  P({
    pts: oval(NX, NY - 282, 17, 19, 12),
    smooth: true,
    fill: "#7a1f2a",
    lift: 1,
    jmp: 0,
    show: (t) => t > tMeme - 0.1 && t < tSouf + 0.75,
  });
  // la tartine tenue dans la patte (elle suit le bras droit)
  {
    const hx = NX + 124,
      hy = NY - 236 + 190,
      w = 54,
      h = 64,
      base = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI + (i / 14) * Math.PI;
      base.push([hx + Math.cos(a) * w, hy - h * 0.5 + Math.sin(a) * h * 0.72]);
    }
    base.push([hx + w * 0.86, hy + h * 0.7], [hx - w * 0.86, hy + h * 0.7]);
    const trous = [
      [-22, -30, 9],
      [14, -38, 7],
      [26, -6, 10],
      [-8, 2, 8],
      [-30, 22, 6],
      [10, 28, 9],
      [32, 30, 5],
    ];
    group(
      {
        pivot: [NX + 112, NY - 236],
        anim: (t) => ({ r: -bras(t, 1) }),
        show: (t) => t > tDonc - 0.4 && t < C.HEURE1 - 0.5,
      },
      () => {
        P({
          pts: tourne(base, hx, hy, -100),
          smooth: true,
          fill: "#f6e8c6",
          stock: "coton",
          lift: 5,
          jmp: 0,
          art:
            `<g transform="rotate(-100 ${hx} ${hy})"><path d="${smoothD(base)}" fill="none" stroke="#c98a3c" stroke-width="13"/>` +
            trous
              .map(
                ([dx, dy, r]) =>
                  `<ellipse cx="${hx + dx}" cy="${hy + dy}" rx="${r}" ry="${r * 0.8}" fill="#dcc391"/>`,
              )
              .join("") +
            `</g>`,
        });
      },
    );
  }
  // les bulles du souffle : le même gaz que celui des levures
  for (let i = 0; i < 8; i++) {
    const t0 = tMeme + 0.05 + i * 0.17,
      dy = (rnd(i * 3 + 1) - 0.5) * 150;
    bulleGaz(NX - 30, NY - 282, 26 + 14 * rnd(i + 4), {
      flow: true,
      lift: 3,
      show: (t) => t > t0 && t < t0 + 1.5,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.5);
        return {
          x: -40 - 520 * (1 - (1 - u) ** 2),
          y: dy * u - 40 * u * u + 12 * Math.sin(u * 9 + i),
          s: 0.3 + 0.9 * E(u, 0, 0.4),
          a: 1 - E(u, 0.75, 1),
        };
      },
    });
    sfx(t0, "pop", 0.1);
  }
  sfx(tMeme, "souffle", 0.4);
  // ===== le fromage et la souris (à la fin) =====
  {
    const FX = 330,
      vis = (t) => t > C.FROM1 - 0.5;
    P({
      pts: oval(FX + 150, GY - 6, 210, 22, 20),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      show: vis,
    });
    // la souris, derrière le fromage
    group(
      {
        pivot: [FX + 210, GY - 150],
        show: (t) => t > tLevZ - 0.12,
        anim: (t) => ({
          y: 180 - 142 * E(t, tLevZ - 0.1, tLevZ + 0.12) + 14 * wob(t, tLevZ + 0.12, 4, 6),
          r: 5 * Math.sin(t * 2.2) * E(t, tLevZ + 0.5, tLevZ + 1),
        }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            pts: oval(FX + 210 + d * 40, GY - 232, 28, 30, 14),
            smooth: true,
            fill: "#9a9aa6",
            stock: "coton",
            lift: 3,
            jmp: 0,
            over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="15" fill="#f0b4c0"/>`,
          });
        P({
          pts: oval(FX + 210, GY - 180, 50, 46, 18),
          smooth: true,
          fill: "#b4b4c0",
          stock: "coton",
          lift: 4,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.34}" cy="${h * 0.42}" r="6" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.42}" r="6" fill="${INK}"/><ellipse cx="${w * 0.5}" cy="${h * 0.66}" rx="8" ry="6" fill="#e2687a"/><path d="M${w * 0.3} ${h * 0.7}h-26M${w * 0.3} ${h * 0.76}l-24 8M${w * 0.7} ${h * 0.7}h26M${w * 0.7} ${h * 0.76}l24 8" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
        });
        toque(FX + 210, GY - 218, { s: 0.5 });
      },
    );
    P({
      pts: [
        [FX, GY - 10],
        [FX + 30, GY - 150],
        [FX + 320, GY - 96],
        [FX + 330, GY - 10],
      ],
      fill: "#f2c744",
      stock: "coton",
      lift: 6,
      jmp: 0,
      show: vis,
      extra: (w, h) =>
        [
          [0.2, 0.5, 26],
          [0.45, 0.72, 20],
          [0.62, 0.42, 30],
          [0.84, 0.74, 17],
          [0.32, 0.86, 12],
          [0.1, 0.86, 10],
          [0.8, 0.46, 11],
        ]
          .map(
            ([u, v, r]) =>
              `<ellipse cx="${w * u}" cy="${h * v}" rx="${r}" ry="${r * 0.85}" fill="#d9a520"/><ellipse cx="${w * u + 3}" cy="${h * v + 4}" rx="${r * 0.8}" ry="${r * 0.66}" fill="#e6b530"/>`,
          )
          .join("") + `<rect width="${w}" height="14" fill="#f8dc7a" opacity=".8"/>`,
    });
    sfx(tLevZ - 0.05, "pop", 0.3);
  }
  // ===== le saladier (avec ce qu'on y verse) =====
  const melange = (t) => t > C.MEL1 - 0.5 && t < C.SOUF1 - 0.5;
  saladier(BX, BY, {
    g: gK,
    dedans: () => {
      // les miettes de levure tombées au fond
      for (let i = 0; i < 3; i++) {
        const t0 = C.MEL1 + 0.5 + i * 0.14;
        P({
          pts: blob(BX + 60 - i * 46, BY + 130 - (i % 2) * 12, 22, 17, 9, i, 0.14),
          smooth: true,
          fill: "#e8d2a2",
          stock: "coton",
          lift: 2,
          jmp: 0,
          flow: true,
          show: (t) => melange(t) && t > t0,
          anim: (t) => ({ y: -330 * (1 - E(t, t0, t0 + 0.3)) ** 2 - 12 * wob(t, t0 + 0.3, 5, 9) }),
        });
        sfx(t0 + 0.3, "tic", 0.2);
      }
      // la farine : un tas qui monte
      P({
        pts: [
          [BX - 150, BY + 146],
          [BX - 120, BY + 96],
          [BX - 50, BY + 40],
          [BX + 10, BY + 22],
          [BX + 70, BY + 46],
          [BX + 130, BY + 100],
          [BX + 152, BY + 146],
        ],
        smooth: true,
        fill: "#fbf8f0",
        stock: "coton",
        lift: 2,
        jmp: 0,
        pivot: [BX, BY + 148],
        flow: true,
        show: (t) => melange(t) && t > tFar - 0.05,
        anim: (t) => ({
          sy: 0.05 + 0.95 * E(t, tFar - 0.05, tFar + 0.6),
          sx: 0.5 + 0.5 * E(t, tFar - 0.05, tFar + 0.6),
        }),
      });
      // l'eau tiède qui monte autour
      P({
        pts: [
          [BX - 176, BY + 60],
          [BX + 176, BY + 60],
          [BX + 150, BY + 110],
          [BX + 90, BY + 148],
          [BX - 90, BY + 148],
          [BX - 150, BY + 110],
        ],
        smooth: true,
        fill: "#9fd3ee",
        alpha: 0.6,
        stock: "none",
        lift: 0,
        jmp: 0,
        pivot: [BX, BY + 150],
        flow: true,
        show: (t) => melange(t) && t > tEau + 0.2,
        anim: (t) => ({ sy: 0.05 + 0.95 * E(t, tEau + 0.2, tEau + 0.75) }),
      });
    },
  });
  // le repère sur le verre et l'étiquette « × 2 »
  P({
    pts: rect(BX - 150, BY - 22, 300, 7),
    fill: "#d9482f",
    stock: "none",
    lift: 1,
    jmp: 0,
    show: (t) => t > C.HEURE1 - 0.5 && t < C.OUBLI1 - 0.5,
    extra: (w, h) =>
      Array.from(
        { length: 8 },
        (_, i) => `<rect x="${24 + i * 38}" y="0" width="12" height="${h}" fill="#f4e4bf"/>`,
      ).join(""),
  });
  P({
    pts: starPts(BX + 250, BY - 190, 84, 62, 12, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tDouble,
    tout: C.CHAUD1 + 0.5,
    snd: "chime",
    from: [0, 0, -30],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="${INK}">× 2</text>`,
  });
  // le « ? » au-dessus de la pâte
  P({
    pts: oval(BX + 10, BY - 300, 62, 62, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tQui + 0.1,
    tout: G0 + 0.4,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5), y: -8 * Math.abs(Math.sin(t * 5)) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
  });
  // ===== le sac de farine et le pichet d'eau tiède =====
  {
    const SX = 560,
      verse = (t) => E(t, tFar - 0.3, tFar - 0.05) * (1 - E(t, tFar + 0.55, tFar + 0.8));
    // le filet de farine
    P({
      pts: [
        [BX + 14, BY - 120],
        [BX + 46, BY - 120],
        [BX + 30, BY + 120],
        [BX - 30, BY + 120],
      ],
      fill: "#fbf8f0",
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => melange(t) && t > tFar - 0.05 && t < tFar + 0.6,
      anim: (t, st) => ({ sx: [1, 0.8][st % 2] }),
    });
    group(
      {
        pivot: [SX + 80, GY],
        show: melange,
        anim: (t) => ({
          r: 104 * verse(t) - 8 * E(t, tFar - 0.5, tFar - 0.3) * (1 - E(t, tFar - 0.3, tFar - 0.2)),
          x: 0,
          y: -262 * verse(t),
        }),
      },
      () => {
        P({
          pts: [
            [SX - 80, GY],
            [SX - 88, GY - 210],
            [SX - 60, GY - 236],
            [SX + 64, GY - 236],
            [SX + 86, GY - 210],
            [SX + 80, GY],
          ],
          fill: "#d9b98a",
          stock: "kraft",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<rect x="${w * 0.14}" y="${h * 0.34}" width="${w * 0.72}" height="${h * 0.34}" fill="#fbf8f0"/><text x="${w / 2}" y="${h * 0.57}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">FARINE</text><path d="M${w * 0.1} ${h * 0.1}h${w * 0.8}" stroke="#b0905c" stroke-width="5"/>`,
        });
      },
    );
    sfx(tFar - 0.05, "souffle", 0.22);
    // le pichet
    const JX = 1186,
      versE = (t) => E(t, tEau - 0.25, tEau) * (1 - E(t, C.REV1 + 0.2, C.REV1 + 0.4));
    P({
      pts: [
        [BX - 20, BY - 36],
        [BX + 4, BY - 36],
        [BX + 16, BY + 120],
        [BX - 30, BY + 120],
      ],
      fill: "#9fd3ee",
      alpha: 0.85,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => melange(t) && t > tEau + 0.02 && t < C.REV1 + 0.2,
      anim: (t, st) => ({ sx: [1, 0.8][st % 2] }),
    });
    group(
      {
        pivot: [JX - 70, GY],
        show: melange,
        anim: (t) => ({ r: -78 * versE(t), x: -60 * versE(t), y: -190 * versE(t) }),
      },
      () => {
        P({
          pts: [
            [JX + 60, GY - 150],
            [JX + 118, GY - 140],
            [JX + 118, GY - 50],
            [JX + 60, GY - 40],
            [JX + 60, GY - 62],
            [JX + 96, GY - 68],
            [JX + 96, GY - 124],
            [JX + 60, GY - 128],
          ],
          fill: "#3f7fb0",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: [
            [JX - 70, GY],
            [JX - 78, GY - 180],
            [JX - 104, GY - 200],
            [JX + 70, GY - 196],
            [JX + 70, GY],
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
    vapeur(JX - 10, GY - 200, 2, { on: (t) => melange(t) && t < tEau - 0.2, h: 150, gap: 60 });
    sfx(tEau + 0.02, "plouf", 0.3);
  }
  // ===== le plan de travail, les placards =====
  P({
    pts: rect(-700, GY, 3400, 60, 3, 2),
    fill: "#c98f52",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="14" fill="#e0ad72"/>`,
  });
  P({
    pts: rect(-700, GY + 56, 3400, 700),
    fill: "#e7d6b4",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="${40 + i * 370}" y="40" width="330" height="${h - 80}" rx="14" fill="none" stroke="#cdb98e" stroke-width="10"/><circle cx="${40 + i * 370 + 290}" cy="110" r="16" fill="#b0763a"/>`,
      ).join(""),
  });
  // ===== la loupe du nounours : dedans, les levures =====
  {
    const LX = 905,
      LY = 500,
      R = 108,
      vis = (t) => t > C.LOUPE1 - 0.5 && t < C.CHAMP1 + 0.5;
    P({
      pts: rect(LX + 70, LY + 52, 150, 26),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      rot: 24,
      pivot: [LX, LY],
      show: vis,
    });
    const lb = clipbox(LX - R, LY - R, 2 * R, 2 * R, "world", true);
    P({
      into: lb,
      pts: oval(LX, LY, R + 4, R + 4, 20),
      smooth: true,
      fill: "#f6e6b8",
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: vis,
    });
    for (const [dx, dy, s, ph] of [
      [-44, -30, 0.5, 0],
      [42, -44, 0.42, 1],
      [8, 40, 0.56, 2],
      [-62, 52, 0.36, 3],
      [70, 34, 0.4, 4],
    ])
      levure(LX + dx, LY + dy, {
        s,
        into: lb,
        toque: true,
        show: vis,
        anim: (t) => ({ y: 5 * Math.sin(t * 5 + ph), r: 7 * Math.sin(t * 3.4 + ph) }),
      });
    P({
      pts: bague(LX, LY, R + 14, 22),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      show: vis,
    });
    lueur(LX - 34, LY - 40, 60, 40, "#ffffff", { a: 0.5, show: vis });
  }
  // ===== l'autre bout du plan de travail (pétrir, couper, la galette) =====
  const X2 = 5200;
  {
    const MX = X2 + 960,
      petr = (t) => t > C.PETR1 - 0.5 && t < C.FILET1 + 0.5,
      coupe = (t) => t > C.MIE1 - 0.5 && t < C.TROUS1 + 0.5,
      gal = (t) => t > C.GAL1 - 0.5 && t < C.EXP1 + 0.5;
    P({
      pts: rect(X2 - 300, -500, 2520, 1100),
      fill: "#f4e4bf",
      stock: "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.6,
    });
    P({
      pts: rect(X2 - 300, 480, 2520, 300),
      fill: "#8fcdc3",
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.8,
      extra: (w, h) =>
        `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/><rect width="${w}" height="12" fill="#f7f0dc"/>`,
    });
    // des ustensiles pendus au mur
    P({
      pts: rect(X2 + 240, 300, 560, 16, 3, 2),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
    for (const [dx, col, kind] of [
      [300, "#d9482f", 0],
      [420, "#3f7fb0", 1],
      [540, "#f2b134", 2],
      [660, "#3a9d6e", 0],
    ])
      P({
        pts:
          kind === 0
            ? [
                [X2 + dx - 8, 310],
                [X2 + dx + 8, 310],
                [X2 + dx + 8, 420],
                [X2 + dx + 34, 440],
                [X2 + dx + 34, 500],
                [X2 + dx - 34, 500],
                [X2 + dx - 34, 440],
                [X2 + dx - 8, 420],
              ]
            : kind === 1
              ? [
                  [X2 + dx - 7, 310],
                  [X2 + dx + 7, 310],
                  [X2 + dx + 7, 410],
                  [X2 + dx + 30, 430],
                  [X2 + dx + 36, 470],
                  [X2 + dx, 504],
                  [X2 + dx - 36, 470],
                  [X2 + dx - 30, 430],
                  [X2 + dx - 7, 410],
                ]
              : [
                  [X2 + dx - 7, 310],
                  [X2 + dx + 7, 310],
                  [X2 + dx + 9, 400],
                  [X2 + dx + 24, 430],
                  [X2 + dx + 22, 520],
                  [X2 + dx - 22, 520],
                  [X2 + dx - 24, 430],
                  [X2 + dx - 9, 400],
                ],
        smooth: kind === 1,
        fill: col,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        rot: (dx % 7) - 3,
      });
    // le nounours (ses pattes sont posées plus bas, devant le plan de travail)
    nounours(MX, NY, {
      s: 2,
      bras: (t, d) =>
        gal(t) && d > 0
          ? kf(t, [
              [tBon - 0.4, 14],
              [tBon, 135],
              [C.EXP1, 138],
            ])
          : 16,
      anim: (t) =>
        petr(t)
          ? { y: 10 * Math.abs(Math.sin((t - C.PETR1) * 6.3)) }
          : gal(t) && t > tBon + 0.3
            ? { y: 5 * Math.abs(Math.sin((t - tBon) * 9)) }
            : {},
    });
    toque(MX, NY - 446, {
      s: 1.75,
      anim: (t) =>
        petr(t)
          ? { y: 10 * Math.abs(Math.sin((t - C.PETR1) * 6.3 - 0.4)) }
          : gal(t) && t > tBon + 0.3
            ? { y: 5 * Math.abs(Math.sin((t - tBon) * 9 - 0.3)) }
            : {},
    });
    // un cœur quand c'est bon
    P({
      pts: [
        [MX + 190, 330],
        [MX + 222, 296],
        [MX + 256, 318],
        [MX + 250, 360],
        [MX + 190, 420],
        [MX + 130, 360],
        [MX + 124, 318],
        [MX + 158, 296],
      ],
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tBon + 0.5,
      tout: C.EXP1 + 0.5,
      from: [0, 50, -20],
      anim: (t) => ({ s: 1 + 0.12 * Math.sin(t * 8) }),
    });
    // la planche, le plan de travail
    P({
      pts: rect(X2 - 300, GY, 2520, 60, 3, 2),
      fill: "#c98f52",
      stock: "board",
      lift: 6,
      pad: 0,
      jmp: 0,
      res: 0.8,
      extra: (w, h) => `<rect width="${w}" height="14" fill="#e0ad72"/>`,
    });
    P({
      pts: rect(X2 - 300, GY + 56, 2520, 700),
      fill: "#e7d6b4",
      stock: "coton",
      lift: 2,
      pad: 0,
      jmp: 0,
      res: 0.6,
      extra: (w, h) =>
        Array.from(
          { length: 7 },
          (_, i) =>
            `<rect x="${40 + i * 370}" y="40" width="330" height="${h - 80}" rx="14" fill="none" stroke="#cdb98e" stroke-width="10"/><circle cx="${40 + i * 370 + 290}" cy="110" r="16" fill="#b0763a"/>`,
        ).join(""),
    });
    // --- pétrir : la farine, la boule de pâte, le rouleau ---
    P({
      pts: blob(MX, GY - 4, 420, 16, 18, 5, 0.3),
      smooth: true,
      fill: "#fbf8f0",
      stock: "coton",
      lift: 1,
      jmp: 0,
      show: petr,
    });
    group({ pivot: [MX - 470, GY - 34], show: petr }, () => {
      P({
        pts: rrect(MX - 640, GY - 62, 340, 56, 26, 4),
        fill: "#d9a86c",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          pts: rrect(MX - 470 + d * 205 - 35, GY - 48, 70, 28, 12, 3),
          fill: "#b0763a",
          stock: "kraft",
          lift: 3,
          jmp: 0,
        });
    });
    // trois formes de pâte : ronde, écrasée, étirée
    const ph = (t) => (t - C.PETR1) * 2.2,
      pose = (t) => [0, 1, 1, 2][Math.floor(modulo(ph(t), 1) * 4)];
    [
      [220, 100, 0],
      [290, 72, 0],
      [270, 86, 56],
    ].forEach(([rx, ry, dx], i) =>
      P({
        pts: blob(MX + dx, GY - ry * 0.9, rx, ry, 16, i * 7 + 2, 0.06),
        smooth: true,
        fill: "#f0dba8",
        stock: "coton",
        lift: 5,
        jmp: 0,
        flow: true,
        show: (t) => petr(t) && pose(t) === i,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.28}" rx="${w * 0.24}" ry="${h * 0.14}" fill="#fff" opacity=".3"/><ellipse cx="${w * 0.6}" cy="${h * 0.82}" rx="${w * 0.36}" ry="${h * 0.14}" fill="#d9b978" opacity=".35"/>`,
      }),
    );
    // les pattes sur la pâte
    for (const d of [-1, 1])
      P({
        pts: oval(MX + d * 110, GY - 196, 44, 60, 14),
        smooth: true,
        fill: "#a8743f",
        stock: "kraft",
        lift: 7,
        jmp: 0,
        flow: true,
        show: petr,
        anim: (t) => {
          const p = pose(t);
          return { y: [0, 52, 24][p], x: [0, d * 26, 56][p], r: d * [-8, -22, 10][p] };
        },
      });
    for (let i = 0; i < 6; i++) {
      const t0 = C.PETR1 + 0.3 + i * 0.455;
      if (t0 < C.FILET1 - 0.1) {
        sfx(t0, "pop-gros", 0.16);
        for (const d of [-1, 1])
          P({
            pts: blob(MX + d * 330, GY - 40, 30, 22, 9, i + d, 0.2),
            smooth: true,
            fill: "#fbf8f0",
            alpha: 0.85,
            stock: "none",
            lift: 0,
            jmp: 0,
            flow: true,
            show: (t) => t > t0 && t < t0 + 0.5,
            anim: (t) => ({
              x: d * 90 * lin(t, t0, t0 + 0.5),
              y: -50 * lin(t, t0, t0 + 0.5),
              s: 0.6 + lin(t, t0, t0 + 0.5),
              a: 1 - lin(t, t0 + 0.2, t0 + 0.5),
            }),
          });
      }
    }
    // --- couper le pain : la planche, le pain, la tranche, le couteau ---
    const tCoupe = tTrous + 0.35, // la tranche se détache
      scie = (t) => E(t, C.MIE1 + 0.3, tCoupe);
    P({
      pts: rrect(MX - 330, GY - 26, 700, 30, 12, 3),
      fill: "#b0763a",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      show: (t) => coupe(t) || gal(t),
      anim: (t) => (gal(t) ? { x: 330 } : {}),
    });
    painRond(MX, GY - 24, {
      s: 0.9,
      show: (t) => (coupe(t) && t < tCoupe) || gal(t),
      anim: (t) => (gal(t) ? { x: 330 } : {}),
    });
    painRond(MX, GY - 24, { s: 0.9, coupe: true, show: (t) => coupe(t) && t >= tCoupe });
    // la face coupée, claire, avec ses trous
    const tranche = (cx, cy, o) =>
      P({
        pts: oval(cx, cy, 80, 92, 20),
        smooth: true,
        fill: "#f6e8c6",
        stock: "coton",
        lift: 6,
        jmp: 0,
        flow: true,
        ...o,
        extra: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 6}" ry="${h / 2 - 6}" fill="none" stroke="#c98a3c" stroke-width="13"/>` +
          [
            [0.3, 0.3, 15],
            [0.6, 0.24, 11],
            [0.7, 0.5, 17],
            [0.42, 0.52, 12],
            [0.26, 0.68, 10],
            [0.55, 0.76, 15],
            [0.76, 0.74, 8],
            [0.44, 0.36, 6],
          ]
            .map(
              ([u, v, r]) =>
                `<ellipse cx="${w * u}" cy="${h * v}" rx="${r}" ry="${r * 0.82}" fill="#dcc391"/>`,
            )
            .join(""),
      });
    P({
      pts: rect(MX + 0.62 * 171 - 5, GY - 184, 12, 160),
      fill: "#f6e8c6",
      stock: "coton",
      lift: 2,
      jmp: 0,
      show: (t) => coupe(t) && t >= tCoupe,
    });
    tranche(MX + 250, GY - 116, {
      show: (t) => coupe(t) && t >= tCoupe,
      pivot: [MX + 250, GY - 24],
      anim: (t) => {
        const u = E(t, tCoupe, tCoupe + 0.35);
        return {
          sx: 0.12 + 0.88 * u,
          x: -130 * (1 - u),
          r: 9 * u + 5 * wob(t, tCoupe + 0.35, 4, 7),
        };
      },
    });
    sfx(tCoupe + 0.3, "tic", 0.3);
    // le couteau à pain et la patte qui le tient
    group(
      {
        pivot: [MX + 110, GY - 300],
        show: (t) => coupe(t),
        anim: (t) => ({
          y: 30 + 200 * scie(t) - 190 * E(t, tCoupe, tCoupe + 0.3),
          x: t < tCoupe ? 34 * Math.sin((t - C.MIE1) * 22) : 60 * E(t, tCoupe, tCoupe + 0.3),
          r: -4,
        }),
      },
      () => {
        P({
          pts: [
            [MX - 100, GY - 300],
            [MX + 220, GY - 312],
            [MX + 240, GY - 296],
            [MX + 222, GY - 268],
            [MX - 100, GY - 268],
          ],
          fill: "#dfe2e8",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          extra: (w, h) =>
            Array.from(
              { length: 14 },
              (_, i) => `<path d="M${10 + i * 23} ${h}l11 -10l11 10Z" fill="#9aa0aa"/>`,
            ).join(""),
        });
        P({
          pts: rrect(MX + 222, GY - 318, 170, 52, 20, 4),
          fill: "#2b2b2b",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: oval(MX + 310, GY - 292, 62, 46, 14),
          smooth: true,
          fill: "#a8743f",
          stock: "kraft",
          lift: 7,
          jmp: 0,
        });
      },
    );
    for (let i = 0; i < 4; i++) sfx(C.MIE1 + 0.35 + i * 0.29, "gratte", 0.22);
    // --- la galette toute plate ---
    P({
      pts: oval(MX - 220, GY - 8, 250, 22, 22),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      show: gal,
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 16}" ry="${h / 2 - 5}" fill="none" stroke="#3f7fb0" stroke-width="5"/>`,
    });
    const gx = MX - 220,
      gy = GY - 30;
    for (const k of [0, 1])
      P({
        pts: (k
          ? [
              [200, 0],
              [180, -16],
              [0, -24],
              [-96, -20],
              [-80, -6],
              [-104, 6],
              [-84, 14],
              [0, 20],
              [180, 14],
            ]
          : [
              [-200, 0],
              [-180, -16],
              [0, -24],
              [180, -16],
              [200, 0],
              [180, 14],
              [0, 20],
              [-180, 14],
            ]
        ).map(([u, v]) => [gx + u, gy + v]),
        smooth: !k,
        fill: "#ecd29c",
        stock: "roche",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [gx, gy],
        show: (t) => gal(t) && (t > tBon + 0.32 ? 1 : 0) === k,
        anim: (t) => {
          const u = E(t, tBon - 0.35, tBon + 0.05);
          return {
            x: (MX + 118 - gx) * u,
            y: (NY - 330 - gy) * u + 4 * Math.sin(t * 9) * (t > tBon + 0.3 ? 1 : 0),
            r: -28 * u,
            s: 1 - 0.3 * u,
            sy: 1 + 0.3 * wob(t, tPlate, 4, 6),
          };
        },
        extra: (w, h) =>
          [0.16, 0.34, 0.5, 0.68, 0.84]
            .map(
              (u, i) =>
                `<ellipse cx="${w * u}" cy="${h * (0.36 + 0.2 * (i % 2))}" rx="${18 - (i % 3) * 4}" ry="6" fill="#b9793a" opacity=".75"/>`,
            )
            .join(""),
      });
    sfx(tBon + 0.32, "craque", 0.3);
    // la confiture
    P({
      pts: rrect(MX - 560, GY - 140, 110, 140, 16, 3),
      fill: "#c2314a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      show: gal,
      over: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="26" fill="#f2b134"/><rect x="12" y="${h * 0.4}" width="${w - 24}" height="46" fill="#fbf8f0"/><circle cx="${w / 2}" cy="${h * 0.4 + 23}" r="13" fill="#c2314a"/>`,
    });
  }
  // ===== la caméra =====
  S.cam = (t) =>
    t < G0 + 0.5
      ? camKeys([
          [0, { x: 1010, y: 500, z: 1.34 }],
          [1.6, { x: 1000, y: 500, z: 1.4 }, "lin"],
          [tMatin + 0.5, { x: 880, y: 600, z: 2.1 }, "io"],
          [tMaint - 0.2, { x: 876, y: 604, z: 2.2 }, "lin"],
          [tMaint + 0.5, { x: 960, y: 470, z: 1.28 }, "io"],
          [tQui - 0.1, { x: 970, y: 466, z: 1.34 }, "lin"],
          [tQui + 0.5, { x: 880, y: 440, z: 1.9 }, "io"],
          [G0 + 0.3, { x: 876, y: 436, z: 2.0 }, "lin"],
        ])(t)
      : t < C.LEV1 + 0.5
        ? camKeys([
            [C.B1 - 0.2, { x: 940, y: 470, z: 1.4 }],
            [C.B1 + 0.4, { x: 920, y: 470, z: 1.5 }, "lin"],
            [C.LEV1 + 0.05, { x: 860, y: 520, z: 6 }, "in"],
          ])(t)
        : t < C.CHAMP1 + 0.5
          ? camKeys([
              [C.LOUPE1 - 0.2, { x: 1040, y: 520, z: 1.7 }],
              [tBetes, { x: 1010, y: 510, z: 1.86 }, "lin"],
              [tBetes + 0.4, { x: 1120, y: 500, z: 1.7 }, "io"],
              [C.CHAMP1 + 0.3, { x: 1130, y: 500, z: 1.74 }, "lin"],
            ])(t)
          : t < C.REV1 + 0.5
            ? camKeys([
                [C.MEL1 - 0.2, { x: 900, y: 520, z: 1.42 }],
                [tEau, { x: 880, y: 530, z: 1.5 }, "lin"],
                [C.REV1 - 0.25, { x: 870, y: 560, z: 1.6 }, "lin"],
                [C.REV1 + 0.05, { x: 860, y: 680, z: 5 }, "in"],
              ])(t)
            : t < C.ROT1 + 0.5
              ? camKeys([
                  [C.SOUF1 - 0.2, { x: 1200, y: 530, z: 2.0 }],
                  [tSouf + 0.6, { x: 1160, y: 530, z: 2.06 }, "lin"],
                  [tDonc + 0.3, { x: 1370, y: 540, z: 2.0 }, "io"],
                  [tPlein, { x: 1380, y: 536, z: 2.1 }, "lin"],
                  [C.ROT1 + 0.3, { x: 1400, y: 520, z: 2.5 }, "lin"],
                ])(t)
              : t < C.FILET1 + 0.5
                ? camKeys([
                    [C.PETR1 - 0.2, { x: X2 + 960, y: 540, z: 1.5 }],
                    [tPetrit, { x: X2 + 960, y: 580, z: 1.72 }, "lin"],
                    [C.FILET1 - 0.2, { x: X2 + 960, y: 620, z: 1.9 }, "lin"],
                    [C.FILET1 + 0.05, { x: X2 + 960, y: 660, z: 5 }, "in"],
                  ])(t)
                : t < C.CHAUD1 + 0.5
                  ? camKeys([
                      [C.HEURE1 - 0.2, { x: 860, y: 430, z: 1.56 }],
                      [tDouble, { x: 900, y: 440, z: 1.5 }, "lin"],
                      [tDouble + 0.4, { x: 1000, y: 470, z: 1.36 }, "io"],
                      [C.CHAUD1 + 0.3, { x: 1010, y: 470, z: 1.4 }, "lin"],
                    ])(t)
                  : t < C.TROUS1 + 0.5
                    ? camKeys([
                        [C.MIE1 - 0.2, { x: X2 + 1000, y: 520, z: 1.5 }],
                        [tTrous + 0.3, { x: X2 + 1040, y: 540, z: 1.62 }, "lin"],
                        [tMie + 0.3, { x: X2 + 1200, y: 630, z: 2.8 }, "io"],
                        [C.TROUS1 + 0.3, { x: X2 + 1206, y: 634, z: 3.1 }, "lin"],
                      ])(t)
                    : t < C.GAL1 - 0.01
                      ? camKeys([
                          [C.OUBLI1 - 0.2, { x: 1800, y: 320, z: 2.7 }],
                          [tOublie, { x: 1800, y: 316, z: 2.9 }, "lin"],
                          [tOublie + 0.5, { x: 960, y: 480, z: 1.4 }, "io"],
                          [C.GAL1, { x: 940, y: 490, z: 1.5 }, "lin"],
                        ])(t)
                      : t < C.EXP1 + 0.5
                        ? camKeys([
                            [C.GAL1, { x: X2 + 880, y: 560, z: 1.5 }],
                            [tGal, { x: X2 + 800, y: 620, z: 2.0 }, "io"],
                            [tPlate + 0.5, { x: X2 + 790, y: 630, z: 2.1 }, "lin"],
                            [tBon, { x: X2 + 960, y: 520, z: 1.56 }, "io"],
                            [C.EXP1 + 0.3, { x: X2 + 980, y: 510, z: 1.7 }, "lin"],
                          ])(t)
                        : camKeys([
                            [C.FROM1 - 0.2, { x: 620, y: 560, z: 1.9 }],
                            [tLevZ - 0.15, { x: 600, y: 550, z: 2.05 }, "lin"],
                            [tCa, { x: 610, y: 540, z: 2.0 }, "lin"],
                            [tCa + 0.7, { x: 960, y: 490, z: 1.3 }, "io"],
                            [END + 1, { x: 950, y: 480, z: 1.36 }, "lin"],
                          ])(t);
  S.ones = (t) => (t > tMaint - 0.2 && t < tQui) || (t > C.PETR1 && t < C.FILET1) || t > tFois;
}
