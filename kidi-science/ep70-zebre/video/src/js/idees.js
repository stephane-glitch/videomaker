/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor X : le tableau des idées. Trois cartes épinglées ; on barre celles qui ne marchent pas =====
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
    X0 = C.IDEES1,
    X1 = C.FRAIS,
    X2 = C.IDEES2,
    X3 = C.TAON1,
    tRate1 = cue("b-10", "raté"),
    tDeux = cue("b-4", "deuxième"),
    tRate2 = cue("r-4", "raté"),
    tTrois = cue("r-4", "troisième"),
    CX = [420, 960, 1500],
    CY = 500,
    CW = 420,
    CH = 520;
  // le panneau de liège et son cadre
  P({
    pts: rect(-900, -900, 3700, 2900),
    fill: "#6f4a2e",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(60, 90, 1800, 880, 3, 2),
    fill: "#d2a871",
    stock: "roche",
    lift: 3,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".18"/>`,
  });
  // les trois dessins
  const dessins = [
    // se cacher : la tête du lion derrière les herbes, et un œil ouvert
    (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.56}" r="${w * 0.27}" fill="#a8632a"/><circle cx="${w / 2}" cy="${h * 0.58}" r="${w * 0.18}" fill="#e0a24a"/><circle cx="${w * 0.43}" cy="${h * 0.55}" r="9" fill="${INK}"/><circle cx="${w * 0.57}" cy="${h * 0.55}" r="9" fill="${INK}"/><path d="M${w * 0.46} ${h * 0.63}h${w * 0.08}l${-w * 0.04} ${h * 0.03}z" fill="${INK}"/>` +
      Array.from(
        { length: 7 },
        (_, k) =>
          `<path d="M${w * (0.14 + k * 0.12)} ${h * 0.9}l${w * 0.05} ${-h * (0.16 + (k % 3) * 0.05)}l${w * 0.05} ${h * (0.16 + (k % 3) * 0.05)}z" fill="#d9b244"/>`,
      ).join(""),
    // se rafraîchir : le soleil et un thermomètre
    (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.56}" r="${w * 0.16}" fill="#f2b134"/>` +
      Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return `<path d="M${f1(w * 0.36 + w * 0.2 * Math.cos(a))} ${f1(h * 0.56 + w * 0.2 * Math.sin(a))}L${f1(w * 0.36 + w * 0.27 * Math.cos(a))} ${f1(h * 0.56 + w * 0.27 * Math.sin(a))}" stroke="#f2b134" stroke-width="12" stroke-linecap="round"/>`;
      }).join("") +
      `<rect x="${w * 0.68}" y="${h * 0.36}" width="${w * 0.08}" height="${h * 0.4}" rx="${w * 0.04}" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${w * 0.72}" cy="${h * 0.8}" r="${w * 0.075}" fill="#d9482f" stroke="${INK}" stroke-width="6"/><rect x="${w * 0.705}" y="${h * 0.5}" width="${w * 0.03}" height="${h * 0.28}" fill="#d9482f"/>`,
    // les mouches : un gros taon
    (w, h) =>
      `<ellipse cx="${w * 0.38}" cy="${h * 0.48}" rx="${w * 0.2}" ry="${h * 0.07}" fill="#dfe9f2" stroke="${INK}" stroke-width="5" transform="rotate(-24 ${w * 0.38} ${h * 0.48})"/><ellipse cx="${w * 0.62}" cy="${h * 0.48}" rx="${w * 0.2}" ry="${h * 0.07}" fill="#dfe9f2" stroke="${INK}" stroke-width="5" transform="rotate(24 ${w * 0.62} ${h * 0.48})"/><ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${w * 0.15}" ry="${h * 0.17}" fill="#5a4630"/><path d="M${w * 0.37} ${h * 0.6}h${w * 0.26}M${w * 0.36} ${h * 0.67}h${w * 0.28}" stroke="#2a2320" stroke-width="9"/><circle cx="${w * 0.44}" cy="${h * 0.46}" r="${w * 0.055}" fill="#6fb04a"/><circle cx="${w * 0.56}" cy="${h * 0.46}" r="${w * 0.055}" fill="#6fb04a"/>`,
  ];
  const retourne = [null, [tDeux - 0.35, tDeux + 0.15], [tTrois - 0.35, tTrois + 0.15]];
  CX.forEach((x, i) => {
    const u = (t) => (retourne[i] ? lin(t, retourne[i][0], retourne[i][1]) : 1),
      penche = [-3, 2, -2][i];
    // le dos de la carte : un point d'interrogation
    if (retourne[i])
      P({
        pts: rect(x - CW / 2, CY - CH / 2, CW, CH, i + 3, 3),
        fill: "#e9dcc0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        rot: penche,
        flow: true,
        pivot: [x, CY],
        show: (t) => u(t) < 0.5,
        anim: (t) => ({ sx: Math.max(0.02, 1 - 2 * u(t)) }),
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.62}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="260" fill="#b9a988">?</text>`,
      });
    // la face : le numéro de l'idée et son dessin
    P({
      pts: rect(x - CW / 2, CY - CH / 2, CW, CH, i + 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      rot: penche,
      flow: true,
      pivot: [x, CY],
      show: (t) => u(t) >= 0.5,
      anim: (t) => ({
        sx: Math.max(0.02, 2 * u(t) - 1),
        s: 1 + (retourne[i] ? 0.08 * wob(t, retourne[i][1], 4, 6) : 0),
      }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.2}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="${INK}">IDÉE ${i + 1}</text>` +
        dessins[i](w, h),
    });
    pin(x, CY - CH / 2 + 26, undefined, ["#d9482f", "#4a8fd0", "#7fb56a"][i], 16);
    if (retourne[i]) sfx(retourne[i][0] + 0.2, "tic", 0.4);
  });
  // on barre les idées ratées
  interdit(CX[0], CY + 30, 190, { tin: tRate1 - 0.1, snd: "pop-gros" });
  interdit(CX[1], CY + 30, 190, { tin: tRate2 - 0.1, snd: "pop-gros" });
  // le nounours enquête, la souris prend des notes
  nounours(1790, 1090, {
    s: 1.7,
    dos: false,
    bras: (t, d) =>
      d < 0 ? 30 + 90 * (wob(t, tRate1, 3, 4) + wob(t, tRate2, 3, 4)) : 24 + 8 * Math.sin(t * 3),
    peur: (t) => (t > tRate1 - 0.1 && t < tRate1 + 0.8) || (t > tRate2 - 0.1 && t < tRate2 + 0.8),
    anim: (t) => ({
      r: 3 * Math.sin(t * 2),
      y: -16 * (wob(t, tDeux, 4, 6) + wob(t, tTrois, 4, 6)),
    }),
  });
  S.cam = camKeys([
    [X0 - 0.1, { x: 700, y: 520, z: 1.3 }],
    [tRate1, { x: 560, y: 520, z: 1.55 }, "io"],
    [tDeux - 0.5, { x: 600, y: 520, z: 1.5 }, "lin"],
    [tDeux, { x: 960, y: 520, z: 1.6 }, "io"],
    [X1 + 0.3, { x: 970, y: 520, z: 1.7 }, "lin"],
    [X2 - 0.1, { x: 960, y: 520, z: 1.5 }, "hold"],
    [tRate2 + 0.5, { x: 980, y: 520, z: 1.55 }, "lin"],
    [tTrois, { x: 1480, y: 520, z: 1.6 }, "io"],
    [X3 + 0.3, { x: 1490, y: 520, z: 1.72 }, "lin"],
  ]);
}
// ===== Décor L : le lion voit moins net que toi. À plus de cinquante mètres, les rayures se mélangent =====
{
  const S = set(
    "L",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    L0 = C.LOIN,
    FIN = C.FEUILLE,
    GY = 900,
    tNet = cue("b-6", "net"),
    tToi = cue("b-6", "toi"),
    tCinq = cue("b-6", "cinquante"),
    tNoir = cue("b-6", "noir"),
    tMel = cue("b-6", "mélangent"),
    tGris = cue("b-6", "gris"),
    tNimp = cue("b-7", "quoi");
  fondSavane(-900, 3700, GY - 260);
  lueur(1500, 160, 800, 520, "#fff3c8", { a: 0.8 });
  // la piste qui s'éloigne, avec ses piquets
  P({
    pts: [
      [-200, GY + 200],
      [500, GY + 200],
      [1640, GY - 250],
      [1520, GY - 250],
    ],
    fill: "#e9d28a",
    stock: "coton",
    lift: 1,
    jmp: 0,
  });
  const postes = [
    [560, GY - 10, 1.0, "10 m"],
    [1080, GY - 150, 0.62, "30 m"],
    [1470, GY - 236, 0.4, "50 m"],
  ];
  postes.forEach(([x, y, k, txt], i) => {
    P({
      pts: rect(x + 190 * k, y - 250 * k, 18 * k, 250 * k),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
    P({
      pts: rect(x + 120 * k, y - 330 * k, 160 * k, 90 * k, i, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      res: 2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${52 * k}" fill="${INK}">${txt}</text>`,
    });
  });
  // les trois zèbres : net, moins net, et le dernier qui devient gris
  const fondu = (t) => E(t, tNoir - 0.2, tGris);
  equide(postes[0][0] - 60, postes[0][1], { s: 0.86, seed: 4, tete: (t) => 3 * Math.sin(t * 1.4) });
  equide(postes[1][0] - 40, postes[1][1], {
    s: 0.86 * 0.62,
    seed: 9,
    tete: (t) => 3 * Math.sin(t * 1.6 + 1),
  });
  equide(postes[1][0] - 40, postes[1][1], {
    s: 0.86 * 0.62,
    robe: "gris",
    tete: (t) => 3 * Math.sin(t * 1.6 + 1),
    anim: (t) => ({ a: 0.35 * fondu(t) }),
    show: (t) => fondu(t) > 0.01,
  });
  equide(postes[2][0] - 30, postes[2][1], {
    s: 0.86 * 0.4,
    seed: 2,
    tete: (t) => 3 * Math.sin(t * 1.5 + 2),
  });
  equide(postes[2][0] - 30, postes[2][1], {
    s: 0.86 * 0.4,
    robe: "gris",
    tete: (t) => 3 * Math.sin(t * 1.5 + 2),
    anim: (t) => ({ a: fondu(t), s: 1 + 0.1 * wob(t, tGris, 4, 6) }),
    show: (t) => fondu(t) > 0.01,
  });
  // le lion, au premier plan : il plisse les yeux
  lion(170, GY + 250, {
    s: 1.25,
    anim: (t) => ({
      r: 4 * Math.sin(t * 1.6) + 8 * wob(t, tNet, 3, 4),
      y: -20 * wob(t, tCinq, 4, 6),
    }),
  });
  // le tableau de l'opticien : le lion ne lit que la première ligne
  carteTxt(1400, 70, 420, 400, "", {
    tin: tNet - 0.4,
    tout: tCinq - 0.2,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      [
        ["Z", 120, 0.3, 1],
        ["E B", 70, 0.52, 0.5],
        ["R A S", 46, 0.69, 0.22],
        ["L I O N", 30, 0.83, 0.1],
      ]
        .map(
          ([txt, fs, y, op]) =>
            `<text x="${W / 2}" y="${H * y}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${INK}" opacity="${op}">${txt}</text>`,
        )
        .join(""),
  });
  // la flèche sur le zèbre gris
  P({
    pts: arrowPts(postes[2][0] - 60, postes[2][1] - 330, 110, 90, 22),
    fill: "#d9482f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    show: (t) => t > tGris - 0.2,
    anim: (t) => ({ y: 10 * Math.sin(t * 6), a: E(t, tGris - 0.2, tGris) }),
  });
  // le nounours n'y croit pas
  nounours(1180, GY + 330, {
    s: 2,
    bras: (t, d) => 30 + 100 * E(t, tNimp - 0.5, tNimp - 0.2) + 10 * Math.sin(t * 12),
    show: (t) => t > tNimp - 1,
    anim: (t) => ({ y: 700 * (1 - E(t, tNimp - 0.9, tNimp - 0.5)), r: 5 * Math.sin(t * 9) }),
  });
  sfx(tGris, "chime", 0.3);
  S.cam = camKeys([
    [L0 - 0.1, { x: 760, y: 560, z: 1.05 }],
    [tNet, { x: 600, y: 620, z: 1.3 }, "io"],
    [tCinq - 0.4, { x: 620, y: 620, z: 1.34 }, "lin"],
    [tCinq + 0.2, { x: 1300, y: 500, z: 1.7 }, "io"],
    [tMel, { x: 1400, y: 500, z: 2.1 }, "lin"],
    [tGris + 0.3, { x: 1430, y: 500, z: 2.5 }, "lin"],
    [tNimp - 0.6, { x: 960, y: 560, z: 1.0 }, "io"],
    [FIN + 0.3, { x: 980, y: 570, z: 1.06 }, "lin"],
  ]);
}
// ===== Décor H : l'essai à la maison. 1) des traits très fins sur une feuille  2) au fond du couloir, on recule : la feuille devient grise =====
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
    H0 = C.FEUILLE,
    H1 = C.COULOIR,
    FIN = C.IDEES1,
    X2 = 3200,
    tFeuille = cue("b-8", "feuille"),
    tTrace = cue("b-8", "trace"),
    tFins = cue("b-8", "fins"),
    tSerres = cue("b-8", "serrés"),
    tRecule0 = cue("b-8", "recule"),
    tRec1 = cue("b-9", "recule"),
    tRec2 = cue("b-9", "recule", 1),
    tOh = cue("b-9", "Oh"),
    tGrise = cue("b-9", "grise");
  // ---------- 1) le bureau ----------
  P({
    pts: rect(-900, -900, 3400, 2900),
    fill: "#c99a66",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".35"/>`,
  });
  const FX = 760,
    FY = 190,
    FW = 520,
    FH = 700,
    trace = (t) => E(t, tTrace - 0.2, tSerres + 0.5);
  // la feuille
  P({
    pts: rect(FX, FY, FW, FH, 2, 3),
    fill: "#fdfcf7",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -3,
    tin: H0 + 0.15,
    from: [-900, 200, -30],
    snd: "pop",
  });
  // les traits : très fins, très serrés ; un cache blanc se retire à mesure que le crayon avance
  P({
    pts: rect(FX + 50, FY + 70, FW - 100, FH - 140),
    fill: "#fdfcf7",
    stock: "none",
    lift: 0,
    jmp: 0,
    rot: -3,
    pivot: [FX + FW / 2, FY + FH / 2],
    show: (t) => t > tTrace - 0.3,
    extra: (w, h) =>
      Array.from(
        { length: 42 },
        (_, k) =>
          `<path d="M${f1(5 + (k * (w - 10)) / 41)} ${f1(4 + 5 * rnd(k))}V${f1(h - 4 - 5 * rnd(k + 9))}" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>`,
      ).join(""),
  });
  P({
    pts: rect(FX + 44, FY + 60, FW - 88, FH - 120),
    fill: "#fdfcf7",
    stock: "none",
    lift: 0,
    jmp: 0,
    rot: -3,
    flow: true,
    pivot: [FX + FW - 44, FY + FH / 2],
    show: (t) => t > tTrace - 0.3 && trace(t) < 1,
    anim: (t) => ({ sx: 1 - trace(t) }),
  });
  // le crayon
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tTrace - 0.5 && t < H1,
      anim: (t) => ({
        x: FX + 56 + (FW - 110) * trace(t),
        y: FY + FH / 2 + 250 * Math.sin(t * 26) * (trace(t) < 1 ? 1 : 0.1),
        r: 24,
      }),
    },
    () => {
      P({ pts: rect(-14, -330, 28, 290), fill: "#f2b134", stock: "sugar", lift: 6, jmp: 0 });
      P({
        pts: [
          [-14, -40],
          [14, -40],
          [0, 0],
        ],
        fill: "#e9c99a",
        stock: "none",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.3} ${h * 0.7}L${w / 2} ${h}L${w * 0.7} ${h * 0.7}z" fill="${INK}"/>`,
      });
      P({ pts: rect(-14, -360, 28, 34), fill: "#e58a9a", stock: "sugar", lift: 6, jmp: 0 });
    },
  );
  sfx(tTrace, "gratte", 0.3);
  // la souris regarde de près, avec une règle
  souris(1500, 900, {
    s: 1.1,
    bras: (t, d) => (d < 0 ? 60 + 20 * Math.sin(t * 5) : 14),
    anim: (t) => ({
      x: 700 * (1 - E(t, tFins - 0.8, tFins - 0.3)),
      y: -14 * wob(t, tSerres, 4, 6),
    }),
  });
  label(120, 100, "DES TRAITS TRÈS FINS", { tin: tFins - 0.2, tout: H1 - 0.15 });
  // ---------- 2) le couloir ----------
  const VX = X2 + 960,
    VY = 430;
  // le plafond, les murs, le sol : quatre trapèzes autour du mur du fond
  [
    [[X2 - 700, -500], [X2 + 2620, -500], [VX + 300, VY - 230], [VX - 300, VY - 230], "#f3ead8"],
    [[X2 - 700, -500], [VX - 300, VY - 230], [VX - 300, VY + 230], [X2 - 700, 1600], "#e7d8bc"],
    [[X2 + 2620, -500], [VX + 300, VY - 230], [VX + 300, VY + 230], [X2 + 2620, 1600], "#dfcfb0"],
    [[X2 - 700, 1600], [VX - 300, VY + 230], [VX + 300, VY + 230], [X2 + 2620, 1600], "#b98a58"],
  ].forEach(([a, b, c, d, fill], i) =>
    P({
      pts: [a, b, c, d],
      fill,
      stock: i === 3 ? "kraft" : "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.6,
      extra:
        i === 3
          ? (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".3"/>`
          : undefined,
    }),
  );
  // le mur du fond
  P({
    pts: rect(VX - 300, VY - 230, 600, 460),
    fill: "#f6efe0",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 2,
  });
  // un tapis, un cadre et une lampe pour donner la profondeur
  P({
    pts: [
      [VX - 170, VY + 260],
      [VX + 170, VY + 260],
      [VX + 620, 1500],
      [VX - 620, 1500],
    ],
    fill: "#c0554a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.7,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".25"/>`,
  });
  P({
    pts: [
      [X2 + 150, 260],
      [X2 + 380, 300],
      [X2 + 380, 620],
      [X2 + 150, 700],
    ],
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.14}L${w * 0.9} ${h * 0.2}V${h * 0.8}L${w * 0.1} ${h * 0.9}z" fill="#9fd0e0"/><circle cx="${w * 0.6}" cy="${h * 0.42}" r="${w * 0.14}" fill="#f2b134"/>`,
  });
  lueur(VX, VY - 200, 420, 300, "#fff3c8", { a: 0.7 });
  // la feuille, scotchée au fond : les traits… puis du gris
  const SW = 130,
    SH = 176,
    gris = (t) => E(t, tRec2 - 0.3, tOh + 0.1);
  P({
    pts: rect(VX - SW / 2, VY - SH / 2 - 10, SW, SH, 2, 1),
    fill: "#fdfcf7",
    stock: "none",
    lift: 2,
    jmp: 0,
    res: 5,
    extra: (w, h) =>
      Array.from(
        { length: 42 },
        (_, k) =>
          `<path d="M${f1(12 + (k * (w - 24)) / 41)} ${f1(16 + rnd(k))}V${f1(h - 16 - rnd(k + 9))}" stroke="${INK}" stroke-width="1.1" stroke-linecap="round"/>`,
      ).join(""),
  });
  P({
    pts: rect(VX - SW / 2 + 10, VY - SH / 2 + 4, SW - 20, SH - 28),
    fill: "#a9a9a6",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 3,
    flow: true,
    show: (t) => gris(t) > 0.01,
    anim: (t) => ({ a: gris(t) }),
  });
  pin(VX, VY - SH / 2 - 4, undefined, "#d9482f", 7);
  // le nounours, de dos : il recule pas à pas
  const pas = (t) =>
    E(t, tRec1 - 0.2, tRec1 + 0.5) + E(t, tRec2 - 0.2, tRec2 + 0.5) + E(t, tOh - 0.5, tOh);
  nounours(VX, 1360, {
    s: 2.9,
    dos: true,
    bras: (t, d) =>
      24 + 110 * E(t, tOh - 0.1, tOh + 0.2) + 10 * Math.sin(t * 10) * E(t, tOh, tOh + 0.2),
    anim: (t) => ({
      y: 420 * (1 - pas(t) / 3) - 26 * Math.abs(Math.sin(pas(t) * Math.PI * 2)),
      r: 3 * Math.sin(pas(t) * Math.PI * 4),
    }),
  });
  sfx(tRec1, "tic", 0.4);
  sfx(tRec1 + 0.3, "tic", 0.4);
  sfx(tRec2, "tic", 0.4);
  sfx(tRec2 + 0.3, "tic", 0.4);
  sfx(tOh, "chime", 0.3);
  S.cam = camKeys([
    [H0 - 0.1, { x: 960, y: 540, z: 1.0 }],
    [tTrace - 0.3, { x: 980, y: 540, z: 1.06 }, "lin"],
    [tFins, { x: 1010, y: 540, z: 1.5 }, "io"],
    [H1 - 0.02, { x: 1040, y: 540, z: 1.62 }, "lin"],
    [H1, { x: VX, y: VY - 10, z: 5 }, "hold"],
    [tRec1 - 0.3, { x: VX, y: VY - 10, z: 4.7 }, "lin"],
    [tRec1 + 0.5, { x: VX, y: VY + 30, z: 2.9 }, "io"],
    [tRec2 - 0.2, { x: VX, y: VY + 30, z: 2.8 }, "lin"],
    [tRec2 + 0.5, { x: VX, y: VY + 70, z: 1.7 }, "io"],
    [tOh - 0.4, { x: VX, y: VY + 70, z: 1.66 }, "lin"],
    [tOh + 0.1, { x: VX, y: 540, z: 1.0 }, "io"],
    [tGrise, { x: VX, y: 536, z: 1.04 }, "lin"],
    [tGrise + 0.3, { x: VX, y: VY + 20, z: 1.5 }, "io"],
    [FIN + 0.3, { x: VX, y: VY + 20, z: 1.56 }, "lin"],
  ]);
}
