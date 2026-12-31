/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor I : l'idée de Zoé, dans un cadre de nuages. Un câble électrique, de la prise à la lampe.
//       1) « comme un câble électrique ? » : on branche, la lampe s'allume d'un coup
//       2) « il ne coule pas comme dans un câble » : le courant qui coule… barré d'une croix =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.3 },
  );
  const I0 = COUPE.CABLE,
    I1 = COUPE.COURANT,
    tCable = cue("b-2", "câble"),
    tElec = cue("b-2", "électrique"),
    tPresque = cue("b-3", "Presque"),
    J0 = COUPE.PASCABLE,
    J1 = COUPE.DOMINOS,
    tCoule = cue("b-3", "coule"),
    tPas = cue("b-3", "pas"),
    tCable2 = cue("b-3", "câble"),
    tBranche = tCable - 0.12, // la fiche entre dans la prise
    allume = (t) => (t > tBranche + 0.06 && t < tPas + 0.25) || false,
    SOL = 860,
    PX = 330, // la prise
    PY = 600,
    LX = 1450; // la lampe
  // ---------- le fond : un mur bleu ciel, un sol ----------
  P({
    pts: rect(-300, -300, 2600, 1500),
    fill: "#cfe6f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".35"/>`,
  });
  P({
    pts: rect(-300, SOL, 2600, 500, 2, 0),
    fill: "#e8cfa0",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  P({
    pts: rect(-300, SOL - 44, 2600, 50, 2, 2),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // ---------- la prise au mur ----------
  P({
    pts: rrect(PX - 90, PY - 90, 180, 180, 26, 4),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.34}" fill="#e6e0d2"/><circle cx="${w * 0.38}" cy="${h / 2}" r="9" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h / 2}" r="9" fill="${INK}"/>`,
  });
  // ---------- la petite table et la lampe ----------
  P({
    pts: rrect(LX - 230, SOL - 250, 460, 40, 10, 3),
    fill: "#a8683a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(LX + d * 180 - 16, SOL - 214, 32, 216, 3, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  // le pied de la lampe
  P({
    pts: rrect(LX - 90, SOL - 290, 180, 44, 18, 3),
    fill: "#3d7fb8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(LX - 14, SOL - 470, 28, 190, 3, 2),
    fill: "#3d7fb8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // ---------- le câble : de la prise à la lampe, il pend entre les deux ----------
  const CABLE = [
    [PX + 150, PY],
    [PX + 320, PY + 150],
    [700, SOL - 60],
    [960, SOL - 40],
    [1160, SOL - 130],
    [LX - 110, SOL - 266],
  ];
  fil(CABLE, 26, "#3a3a44", { lift: 4, stock: "sugar" });
  // la fiche : elle attend devant la prise, puis elle entre dedans
  P({
    pts: rrect(PX + 60, PY - 44, 120, 88, 22, 4),
    fill: "#3a3a44",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: kf(t, [
        [I0, 150],
        [tBranche - 0.25, 170, "io"],
        [tBranche, 0, "in"],
      ]),
    }),
    over: (w, h) =>
      `<rect x="${w * 0.2}" y="${h * 0.3}" width="${w * 0.5}" height="8" rx="4" fill="#fff" opacity=".2"/>`,
  });
  sfx(tBranche, "tic", 0.34);
  // ---------- l'ampoule : éteinte, puis allumée d'un coup (deux papiers de rechange) ----------
  const BY = SOL - 590;
  lueur(LX, BY, 620, 560, "#ffe98a", {
    a: 0.75,
    flow: true,
    show: (t) => allume(t),
    anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 9) }),
  });
  // les rayons
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * TAU;
    P({
      pts: rrect(LX - 9, BY - 250, 18, 78, 9, 2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [LX, BY],
      rot: (a * 180) / Math.PI,
      flow: true,
      show: (t) => allume(t),
      anim: (t) => ({
        s: kf(t, [
          [tBranche + 0.06, 0.6],
          [tBranche + 0.2, 1.12, "out"],
          [tBranche + 0.34, 1, "io"],
        ]),
        r: 10 * Math.sin(t * 1.4),
      }),
    });
  }
  for (const on of [0, 1])
    P({
      pts: [
        [LX - 60, BY + 120],
        [LX - 70, BY + 60],
        [LX - 130, BY - 20],
        [LX - 110, BY - 110],
        [LX, BY - 150],
        [LX + 110, BY - 110],
        [LX + 130, BY - 20],
        [LX + 70, BY + 60],
        [LX + 60, BY + 120],
      ],
      smooth: true,
      fill: on ? "#ffe14d" : "#e9eef2",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => !!allume(t) === !!on,
      anim: (t) => ({
        s: on ? 1 + 0.1 * Math.max(0, wob(t, tBranche + 0.06, 3, 5)) : 1,
        r: on ? 0 : 5 * E(t, tPas + 0.25, tPas + 0.6),
      }),
      over: (w, h) =>
        // le filament, et un petit visage : ravie quand elle brille, toute triste quand elle s'éteint
        `<path d="M${w * 0.36} ${h * 0.84}V${h * 0.62}l${w * 0.07} ${-h * 0.08}l${w * 0.07} ${h * 0.08}l${w * 0.07} ${-h * 0.08}l${w * 0.07} ${h * 0.08}V${h * 0.84}" stroke="${on ? "#e08a1a" : "#9aa4ae"}" stroke-width="6" fill="none" stroke-linejoin="round"/>` +
        `<circle cx="${w * 0.38}" cy="${h * 0.34}" r="9" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.34}" r="9" fill="${INK}"/>` +
        (on
          ? `<path d="M${w * 0.4} ${h * 0.46}q${w * 0.1} ${h * 0.09} ${w * 0.2} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
          : `<path d="M${w * 0.4} ${h * 0.5}q${w * 0.1} ${-h * 0.07} ${w * 0.2} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`),
    });
  // la douille
  P({
    pts: rrect(LX - 62, BY + 104, 124, 62, 12, 3),
    fill: "#8a94a0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    extra: dots("p-raies", 0.4),
  });
  sfx(tBranche + 0.06, "chime", 0.3);
  // ---------- le courant qui coule dans le câble : une file de gouttes jaunes, sans arrêt ----------
  const dansCable = chemin(CABLE, 10);
  for (let k = 0; k < 16; k++)
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: JAUNE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => allume(t),
      anim: (t) => {
        const p = dansCable((((t * 0.9 + k / 16) % 1) + 1) % 1);
        return { x: p[0], y: p[1] };
      },
    });
  // « coule » : une étiquette de papier le long du câble
  carte(760, SOL - 190, "ça coule…", {
    fs: 56,
    rot: -5,
    tin: tCoule - 0.2,
    tout: tPas + 0.2,
    to: [0, -50, 8],
  });
  // ---------- la grande croix rouge : « pas comme dans un câble » ----------
  for (const d of [-1, 1])
    P({
      pts: rrect(880 - 330, 520 - 34, 660, 68, 20, 4),
      fill: ROUGE,
      stock: "sugar",
      lift: 10,
      jmp: 0,
      pivot: [880, 520],
      rot: d * 34,
      tin: tPas + 0.12 + (d > 0 ? 0.1 : 0),
      from: [0, -160, d * 30],
      snd: d > 0 ? false : "pop-gros",
    });
  // ---------- le point d'interrogation de Zoé, puis le cadre de nuages ----------
  signe(1030, 300, "?", { tin: tElec + 0.1, tout: I1 + 0.4, r: 60 });
  cadreNuages();
  S.cam = camKeys([
    [I0 - 0.3, { x: 700, y: 600, z: 1.3 }],
    [tBranche, { x: 720, y: 600, z: 1.36 }, "lin"],
    [tBranche + 0.5, { x: 1000, y: 500, z: 1.0 }, "out"],
    [I1 + 0.3, { x: 1010, y: 490, z: 1.06 }, "lin"],
    [J0 - 0.3, { x: 900, y: 640, z: 1.36 }, "hold"],
    [tPas, { x: 900, y: 630, z: 1.42 }, "lin"],
    [tPas + 0.5, { x: 960, y: 520, z: 1.0 }, "out"],
    [J1 + 0.3, { x: 965, y: 515, z: 1.05 }, "lin"],
  ]);
  S.jump = jumpAt([
    [tBranche + 0.06, 0.4],
    [tPas + 0.2, 0.5],
  ]);
  S.ones = (t) => (t > tBranche - 0.3 && t < tBranche + 0.6) || (t > tPas && t < tPas + 0.7);
}
