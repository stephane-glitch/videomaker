/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : le laboratoire des séismes. Le sismographe (un stylo qui dessine les secousses sur une bande de papier),
//           le compteur de l'année, puis le calendrier et l'horloge : impossible de savoir le jour et l'heure.
{
  const S = set(
    "F",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const tSismo = cue("d-3", "sismographe"),
    tStylo = cue("d-3", "stylo"),
    tDessine = cue("d-3", "dessine"),
    tSecousses = cue("d-3", "secousses"),
    tAnnee = cue("d-3", "année"),
    tCentaines = cue("d-3", "centaines"),
    tMilliers = cue("d-3", "milliers"),
    tPresque = cue("d-3", "Presque"),
    tPetites = cue("d-3", "petites"),
    E1L = cue("e-1"),
    tQuand = cue("e-1", "quand"),
    tJour = cue("e-2", "jour"),
    tNon = cue("e-2", "non");
  const FL = 880,
    PX = 900, // la pointe du stylo
    PY = 535,
    VP = 230; // vitesse du papier (px/s)
  // ce que le stylo dessine : presque rien, de petites secousses, et une grosse
  const bouffee = (t, t0, a, d) =>
    t < t0 ? 0 : a * Math.exp(-(t - t0) / d) * Math.sin((t - t0) * 17);
  const trace = (t) =>
    2.5 * Math.sin(t * 9) +
    1.5 * Math.sin(t * 15 + 1) +
    bouffee(t, COUPE.F1 + 0.4, 16, 0.5) +
    bouffee(t, tStylo - 0.2, 26, 0.5) +
    bouffee(t, tSecousses - 0.3, 52, 0.7) +
    bouffee(t, tCentaines, 14, 0.4) +
    bouffee(t, tPresque + 0.3, 9, 0.4) +
    bouffee(t, tPetites + 0.2, 7, 0.4) +
    bouffee(t, tQuand, 12, 0.5);
  const an = (t) => 500000 * EASES.out(lin(t, tAnnee - 0.1, tMilliers + 0.5));
  S.ones = (t) => t > tSecousses - 0.4 && t < tSecousses + 0.8;
  sfx(tSismo, "pop", 0.35);
  sfx(COUPE.F1 + 0.3, "gratte", 0.3);
  sfx(tSecousses - 0.3, "gratte", 0.5);
  sfx(tAnnee - 0.1, "compteur", 0.35);
  sfx(tMilliers + 0.5, "chime", 0.35);
  sfx(tQuand, "pop", 0.35);
  sfx(tNon - 0.1, "zap", 0.25);
  S.cam = camKeys([
    [COUPE.F1, { x: 860, y: 540, z: 1.1 }],
    [tStylo - 0.3, { x: 856, y: 544, z: 1.18 }, "lin"],
    [tStylo + 0.4, { x: 740, y: 560, z: 1.7 }],
    [tAnnee - 0.45, { x: 700, y: 558, z: 1.8 }, "lin"],
    [tAnnee + 0.3, { x: 1500, y: 250, z: 1.6 }],
    [tPresque - 0.1, { x: 1506, y: 250, z: 1.7 }, "lin"],
    [tPresque + 0.6, { x: 700, y: 560, z: 1.6 }],
    [E1L - 0.1, { x: 690, y: 560, z: 1.68 }, "lin"],
    [E1L + 0.6, { x: 1500, y: 500, z: 1.26 }],
    [COUPE.B2, { x: 1510, y: 496, z: 1.36 }, "lin"],
  ]);
  // --- le mur, le sol ---
  P({
    layer: "board",
    pts: rect(-800, -500, 3700, 1420),
    fill: "#d9e8ee",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-tiles", 0.5),
  });
  lueur(700, 420, 900, 600, "#ffffff", { layer: "board", a: 0.5 });
  lueur(1600, 300, 700, 520, "#fff6cf", { layer: "board", a: 0.5 });
  P({
    pts: rect(-800, FL - 60, 3700, 64),
    fill: "#8fa9b8",
    stock: "fine",
    lift: 3,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-800, FL, 3700, 800),
    fill: "#cfd6d2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-damier", 0.35),
  });
  // --- la carte du monde, au mur ---
  P({
    pts: rect(140, 90, 640, 300, 4, 3),
    fill: "#8fcfe6",
    stock: "fine",
    lift: 4,
    jmp: 0.3,
    over: (w, h) =>
      `<ellipse cx="${w * 0.2}" cy="${h * 0.36}" rx="${w * 0.12}" ry="${h * 0.2}" fill="#7fc070"/><ellipse cx="${w * 0.27}" cy="${h * 0.72}" rx="${w * 0.06}" ry="${h * 0.2}" fill="#7fc070"/><ellipse cx="${w * 0.53}" cy="${h * 0.56}" rx="${w * 0.08}" ry="${h * 0.26}" fill="#d9b56a"/><ellipse cx="${w * 0.66}" cy="${h * 0.3}" rx="${w * 0.2}" ry="${h * 0.18}" fill="#7fc070"/><ellipse cx="${w * 0.84}" cy="${h * 0.74}" rx="${w * 0.07}" ry="${h * 0.1}" fill="#d9b56a"/>` +
      [
        [0.1, 0.5],
        [0.24, 0.5],
        [0.3, 0.84],
        [0.6, 0.42],
        [0.84, 0.34],
        [0.9, 0.56],
        [0.78, 0.6],
      ]
        .map(([u, v]) => `<circle cx="${w * u}" cy="${h * v}" r="7" fill="#e4342b"/>`)
        .join(""),
  });
  P({ pts: cadre(140, 90, 640, 300, 6, 20), fill: "#fbf6ea", stock: "fine", lift: 6, jmp: 0.3 });
  // les points rouges de la carte clignotent
  for (let i = 0; i < 5; i++)
    P({
      pts: anneau(140 + [64, 154, 384, 538, 576][i], 90 + [150, 150, 126, 102, 168][i], 16, 5),
      fill: "#e4342b",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = boucle(t * 0.7 + i * 0.37, 1);
        return { s: 0.6 + 1.6 * u, a: 1 - u };
      },
    });
  // --- la table et le sismographe ---
  P({ pts: rect(150, 690, 40, 190), fill: "#6c7a80", stock: "fine", lift: 3, jmp: 0.2 });
  P({ pts: rect(1090, 690, 40, 190), fill: "#6c7a80", stock: "fine", lift: 3, jmp: 0.2 });
  P({ pts: rrect(90, 650, 1100, 46, 10), fill: "#b8c4ca", stock: "fine", lift: 8, jmp: 0.2 });
  P({
    pts: rrect(130, 420, 1010, 232, 24),
    fill: "#3f6f8f",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    over: (w, h) =>
      [0, 1, 2]
        .map(
          (i) =>
            `<circle cx="${w - 150 + i * 44}" cy="${h - 28}" r="11" fill="${["#7fe0c0", "#ffd84a", "#e4572e"][i]}"/>`,
        )
        .join("") + `<rect x="30" y="${h - 40}" width="200" height="16" rx="8" fill="#2a4f68"/>`,
  });
  // la bande de papier, qui défile vers la gauche
  P({ pts: rect(170, 456, 790, 160), fill: "#fdfcf6", stock: "fine", lift: 0, rim: false, jmp: 0 });
  const papier = clipbox(170, 456, 790, 160, "world");
  for (const j of [0, 1])
    P({
      into: papier,
      pts: rect(170, 456, 800, 160),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      pad: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: -boucle(t * VP + j * 800, 1600) + 800 }),
      over: (w, h) =>
        Array.from(
          { length: 20 },
          (_, i) => `<rect x="${i * 40}" width="2" height="${h}" fill="#bcd3e0"/>`,
        ).join("") +
        `<rect y="${h / 2 - 1}" width="${w}" height="2" fill="#bcd3e0"/><rect y="${h * 0.2}" width="${w}" height="1.5" fill="#dbe8ef"/><rect y="${h * 0.8}" width="${w}" height="1.5" fill="#dbe8ef"/>`,
    });
  // le tracé : chaque point reste là où le stylo l'a posé, et part avec le papier
  const N = 186,
    DT = 1 / 60;
  for (let i = 0; i < N; i++)
    P({
      into: papier,
      pts: oval(PX, PY, 5, 5, 8),
      smooth: true,
      fill: "#c2231c",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      pad: 2,
      res: 1,
      flow: true,
      anim: (t) => {
        const u = Math.floor(t * 60 + 0.01) / 60 - i * DT;
        return { x: -(t - u) * VP, y: trace(u) };
      },
    });
  // le papier qui sort et retombe
  P({
    pts: strip(
      [
        [176, 536],
        [110, 540],
        [60, 600],
        [40, 760],
        [70, 880],
      ],
      150,
      120,
    ),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.8} ${h * 0.06}Q${w * 0.2} ${h * 0.2} ${w * 0.36} ${h}" stroke="#c2231c" stroke-width="4" fill="none" stroke-dasharray="14 6 4 6"/>`,
  });
  // le cache de la machine, autour du papier
  P({ pts: cadre(170, 456, 790, 160, 8, 22), fill: "#2a4f68", stock: "sugar", lift: 10, jmp: 0 });
  // le poids suspendu à son ressort : lui ne bouge presque pas, c'est tout le reste qui tremble
  P({ pts: rect(1070, 300, 22, 130), fill: "#6c7a80", stock: "fine", lift: 4, jmp: 0 });
  P({ pts: rrect(960, 286, 150, 24, 10), fill: "#6c7a80", stock: "fine", lift: 5, jmp: 0 });
  P({
    pts: rect(990, 306, 24, 120),
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w / 2} 0${Array.from({ length: 8 }, (_, i) => `l${i % 2 ? -18 : 18} ${h / 8}`).join("")}" stroke="#aebac0" stroke-width="6" fill="none"/>`,
  });
  // le bras et le stylo
  group({ pivot: [1090, PY], flow: true, anim: (t) => ({ r: (-trace(t) / 190) * 57.3 }) }, () => {
    P({ pts: rrect(970, 440, 80, 120, 14), fill: "#f2b134", stock: "sugar", lift: 12, jmp: 0 });
    P({
      pts: strip(
        [
          [PX + 6, PY],
          [1090, PY],
        ],
        12,
      ),
      fill: "#dfe8e3",
      stock: "fine",
      lift: 13,
      jmp: 0,
    });
    P({
      pts: [
        [PX - 6, PY + 4],
        [PX + 14, PY - 12],
        [PX + 14, PY + 14],
      ],
      fill: "#c2231c",
      stock: "sugar",
      lift: 14,
      jmp: 0,
    });
  });
  P({
    pts: oval(1090, PY, 20, 20, 12),
    smooth: true,
    fill: "#2a4f68",
    stock: "sugar",
    lift: 14,
    jmp: 0,
  });
  // --- le compteur de l'année ---
  P({ pts: rrect(1200, 110, 610, 250, 18), fill: "#fdfcf6", stock: "fine", lift: 6, jmp: 0.2 });
  P({
    pts: rrect(1200, 110, 610, 64, 18),
    fill: "#d9342b",
    stock: "sugar",
    lift: 7,
    jmp: 0.2,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#fff6e0">séismes cette année</text>`,
  });
  compteur(1250, 204, 6, an, { w: 74, h: 116, sep: 26, lift: 8, jmp: 0, pad: false });
  // --- le calendrier et l'horloge : quel jour ? quelle heure ? ---
  P({ pts: rrect(1330, 420, 230, 250, 14), fill: "#fdfcf6", stock: "fine", lift: 6, jmp: 0.3 });
  P({
    pts: rrect(1330, 420, 230, 60, 14),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 7,
    jmp: 0.3,
    over: (w, h) =>
      [0.25, 0.75]
        .map((k) => `<circle cx="${w * k}" cy="${h * 0.3}" r="9" fill="#fdfcf6"/>`)
        .join(""),
  });
  horloge(1720, 540, 96, {});
  letters("?", 1396, 500, { size: 130, tin: tQuand - 0.3, n0: 1 });
  letters("?", 1676, 386, { size: 100, tin: tQuand, n0: 4 });
  verdict(1560, 440, false, { tin: tNon - 0.1, r: 60 });
  // --- la savante ---
  savant(1180, FL + 14, {
    s: 0.8,
    hair: "#8a4a2a",
    tie: "#3a9d6e",
    lunettes: true,
    res: 2,
    anim: (t) => ({ r: 1.2 * Math.sin(t * 1.3), x: 0 }),
    pose: (t) => {
      const montre = E(t, tSismo - 0.2, tSismo + 0.2) - E(t, tAnnee - 0.4, tAnnee),
        compte = E(t, tAnnee, tAnnee + 0.3) - E(t, tPresque, tPresque + 0.4),
        doute = E(t, tQuand - 0.2, tQuand + 0.2);
      return {
        aL: 14 + 76 * montre + 80 * doute,
        aR: 12 + 120 * compte + 80 * doute,
        head:
          5 * Math.sin(t * 1.5) +
          (t > tJour ? 9 * Math.sin((t - tJour) * 9) * (1 - E(t, tNon + 0.3, tNon + 0.8)) : 0),
        brows: doute > 0.5 ? 1 : 0.3,
        eyes: an(t) > 100 && an(t) < 499000 ? 2 : 0,
        mouth: doute > 0.5 ? 2 : compte > 0.5 ? 1 : 0,
        look: doute > 0.5 ? [5, -2] : compte > 0.5 ? [5, -5] : [-5, 2],
      };
    },
  });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(1700, 930, 520, 500, 30),
    fill: "#3f6f8f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(-80, 1120, 240, 240, 18),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "le sismographe dessine les secousses", {
    tin: tDessine - 0.1,
    tout: tAnnee - 0.4,
  });
  label(110, 70, "des centaines de milliers par an !", {
    tin: tMilliers - 0.2,
    tout: tPresque + 0.3,
  });
  label(110, 70, "presque toutes : trop petites pour être senties", {
    tin: tPetites - 0.3,
    tout: E1L - 0.1,
    fs: 50,
  });
  label(110, 70, "le jour et l'heure ? impossible à savoir", {
    tin: tJour - 0.1,
    tout: COUPE.B2 - 0.25,
  });
}
