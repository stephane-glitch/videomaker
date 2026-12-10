/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : dans le congélateur. La bouteille d'eau oubliée gèle, la glace gonfle, pousse… et crac !
{
  const S = set("D", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const D0 = T("d"),
    tBouteille = cue("d-1", "bouteille"),
    tCraque = cue("d-1", "craqué"),
    D2 = cue("d-2"),
    tPousse = cue("d-2", "poussé"),
    tForces = cue("d-2", "forces"),
    tOut = cue("d-2", "taille") - 0.7;
  const fr = (t) => E(t, D0 + 0.1, tCraque - 0.15); // l'eau gèle, des bords vers le milieu
  const pushK = (t) => EASES.out(lin(t, tCraque - 0.05, tCraque + 0.5)); // la glace sort par le goulot
  S.ones = (t) => t > tCraque - 0.2 && t < tCraque + 0.8;
  S.jump = jumpAt([[tCraque, 0.9]]);
  sfx(D0 + 0.2, "vent", 0.25);
  sfx(D0 + 0.4, "glacons", 0.4);
  sfx(tCraque, "craque", 0.8);
  sfx(tCraque + 0.02, "pop-gros", 0.5);
  S.cam = camKeys([
    [D0, { x: 960, y: 560, z: 1.12 }, "hold"],
    [tBouteille, { x: 960, y: 560, z: 1.2 }, "lin"],
    [tCraque - 0.15, { x: 960, y: 540, z: 1.55 }],
    [tCraque + 0.45, { x: 960, y: 500, z: 1.25 }, "out"],
    [D2, { x: 962, y: 498, z: 1.3 }, "lin"],
    [tPousse + 0.3, { x: 960, y: 520, z: 1.5 }],
    [tOut, { x: 958, y: 522, z: 1.58 }, "lin"],
  ]);
  // --- l'intérieur du congélateur ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#8fc0e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // les parois (en perspective) et le fond
  P({
    layer: "board",
    pts: [
      [-500, -400],
      [250, 120],
      [250, 860],
      [-500, 1480],
    ],
    fill: "#74aad0",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: [
      [2420, -400],
      [1670, 120],
      [1670, 860],
      [2420, 1480],
    ],
    fill: "#74aad0",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: [
      [-500, -400],
      [2420, -400],
      [1670, 120],
      [250, 120],
    ],
    fill: "#a6d2ec",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  // le givre : des plaques blanches déchirées, et des stalactites au plafond
  [
    [330, 190, 210, 90],
    [1560, 210, 230, 100],
    [300, 800, 190, 80],
    [1600, 790, 210, 90],
    [960, 150, 330, 70],
  ].forEach(([x, y, w, h], i) =>
    P({
      layer: "board",
      pts: blob(x, y, w, h, 11, i + 7, 0.25),
      fill: "#fbfdff",
      torn: 2,
      deckle: false,
      alpha: 0.9,
      lift: 2,
      jmp: 0,
    }),
  );
  for (let i = 0; i < 9; i++) {
    const x = 330 + i * 160 + (rnd(i * 3 + 2) - 0.5) * 60,
      h = 60 + rnd(i * 5 + 1) * 90;
    P({
      layer: "board",
      pts: [
        [x - 22, 118],
        [x + 22, 118],
        [x + 3, 118 + h],
      ],
      fill: "#f2fbff",
      stock: "sugar",
      lift: 3,
      jmp: 0.6,
    });
  }
  // l'afficheur : −18 °C
  P({
    layer: "board",
    pts: rrect(330, 300, 230, 100, 16),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -2,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="#8fd3ff">−18 °C</text>`,
  });
  // la clayette
  const SH = 850;
  P({
    pts: rect(-500, SH, 2920, 30, 3, 2),
    fill: "#eef6fb",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, SH + 30, 2920, 700),
    fill: "#9cc7e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // le bac à glaçons, à gauche
  P({ pts: rrect(330, SH - 90, 330, 92, 14), fill: "#4a7fd0", stock: "sugar", lift: 5, jmp: 0.4 });
  for (let i = 0; i < 4; i++)
    P({
      pts: rrect(346 + i * 77, SH - 118, 66, 60, 12),
      fill: GLACE,
      stock: "sugar",
      lift: 4,
      jmp: 0.8,
      rot: i % 2 ? 3 : -3,
      over: (w, h) =>
        `<path d="M10 14L${w - 20} 9" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    });
  // le sachet de petits pois et le pot de glace, à droite
  P({
    pts: [
      [1290, SH],
      [1270, SH - 240],
      [1330, SH - 270],
      [1470, SH - 262],
      [1520, SH - 230],
      [1500, SH],
    ],
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 5,
    jmp: 0.5,
    over: (w, h) =>
      `<rect x="40" y="${h * 0.34}" width="${w - 80}" height="${h * 0.34}" rx="12" fill="#fbf8f0"/>` +
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `<circle cx="${70 + i * 32}" cy="${h * 0.51 + (i % 2) * 14 - 7}" r="13" fill="#8cc56a"/>`,
        )
        .join(""),
  });
  P({
    pts: rrect(1540, SH - 150, 200, 150, 18),
    fill: "#d9486e",
    stock: "sugar",
    lift: 5,
    jmp: 0.5,
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="34" fill="#fbf8f0"/><circle cx="${w / 2}" cy="${h * 0.62}" r="36" fill="#fbe3c0"/>`,
  });
  // --- la bouteille oubliée ---
  const BX = 960,
    BW = 210,
    BY0 = 430,
    NW = 78,
    NY0 = 290;
  const bulge = (t) => 1 + 0.05 * pushK(t) + 0.03 * Math.max(0, wob(t, tCraque, 3, 6));
  // l'eau, puis la glace (blanche) qui la remplace
  [
    [EAU, (t) => 1 - fr(t), 0],
    [GLACE, (t) => fr(t), 1],
  ].forEach(([fill, al, ice]) => {
    P({
      pts: rrect(BX - BW / 2 + 8, BY0 + 8, BW - 16, SH - BY0 - 14, 26),
      fill,
      stock: "sugar",
      lift: 0,
      jmp: 0.3,
      pivot: [BX, SH],
      flow: true,
      anim: (t) => ({ a: al(t), s: ice ? bulge(t) : 1 }),
      over: ice
        ? (w, h) =>
            `<path d="M20 40L60 30M${w - 70} ${h * 0.4}l40 -12M30 ${h * 0.7}l50 10" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`
        : undefined,
    });
    P({
      pts: rect(BX - NW / 2 + 8, NY0 + 30, NW - 16, BY0 - NY0),
      fill,
      stock: "sugar",
      lift: 0,
      jmp: 0.3,
      flow: true,
      anim: (t) => ({ a: al(t), y: ice ? -110 * pushK(t) : 0 }),
    });
  });
  // le bouchon : il saute
  P({
    pts: rrect(BX - NW / 2 - 8, NY0 - 34, NW + 16, 56, 14),
    fill: "#e4572e",
    stock: "sugar",
    lift: 6,
    jmp: 0.4,
    flow: true,
    anim: (t) => {
      const u = Math.max(0, t - tCraque + 0.03);
      return u <= 0
        ? { y: 2 * Math.sin(t * 30) * E(t, tCraque - 0.6, tCraque) }
        : { x: 260 * u, y: -900 * u + 1100 * u * u, r: 520 * u, o: u > 1.6 ? 0 : 1 };
    },
  });
  // le verre de la bouteille
  P({
    pts: rect(BX - BW / 2 - 10, NY0 - 10, BW + 20, SH - NY0 + 12),
    fill: "none",
    lift: 6,
    jmp: 0.3,
    pad: 20,
    free: `<path d="M${BX - NW / 2} ${NY0}V${BY0 - 60}Q${BX - NW / 2} ${BY0} ${BX - BW / 2} ${BY0 + 40}V${SH - 30}Q${BX - BW / 2} ${SH - 4} ${BX - BW / 2 + 26} ${SH - 4}H${BX + BW / 2 - 26}Q${BX + BW / 2} ${SH - 4} ${BX + BW / 2} ${SH - 30}V${BY0 + 40}Q${BX + NW / 2} ${BY0} ${BX + NW / 2} ${BY0 - 60}V${NY0}" fill="#ffffff" fill-opacity=".16" stroke="#e9f6ff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M${BX - BW / 2 + 30} ${BY0 + 80}V${SH - 90}" stroke="#ffffff" stroke-opacity=".6" stroke-width="11" stroke-linecap="round"/>`,
  });
  // les fissures
  [
    `M${BX - 70} ${BY0 + 70}l40 50l-30 40l50 60l-20 50l36 60`,
    `M${BX + 60} ${BY0 + 40}l-30 60l40 40l-46 70l30 50`,
    `M${BX - 10} ${BY0 + 250}l50 30l-20 50l44 40`,
  ].forEach((d, i) =>
    P({
      pts: rect(BX - BW / 2, BY0, BW, SH - BY0),
      fill: "none",
      lift: 1,
      jmp: 0.3,
      pad: 10,
      tin: tCraque + i * 0.05,
      from: [0, 0, 0],
      snd: false,
      free: `<path d="${d}" fill="none" stroke="#2a2f3b" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" transform="translate(4 -3)"/>`,
    }),
  );
  eclabousse(tCraque, BX, BY0 + 200, 12, { seed: 31, fill: "#f2fbff", v: 620, spread: 5.5, r: 11 });
  // « de toutes ses forces » : la glace pousse dans tous les sens
  [
    [BX - BW / 2 - 30, BY0 + 220, 180],
    [BX + BW / 2 + 30, BY0 + 220, 0],
    [BX + 120, NY0 - 40, -90],
  ].forEach(([x, y, deg], i) =>
    force(x, y, 130, deg, "#1f5f96", {
      tin: tPousse - 0.1 + i * 0.08,
      tout: tOut - 0.1,
      w: 40,
      snd: i ? false : "pop",
    }),
  );
  onomato("CRAC !", tCraque + 0.03, 1120, 170, { size: 120, dur: 1.2, k: 1, fill: "#8fd3ff" });
  // la brume froide
  for (let i = 0; i < 5; i++)
    cloud(0, 0, 200 + (i % 3) * 60, {
      seed: i + 51,
      fill: "#ffffff",
      alpha: 0.45,
      torn: 1,
      lift: 0,
      jmp: 0,
      anim: (t) => {
        const u = (((t * 0.12 + i / 5) % 1) + 1) % 1;
        return {
          x: -300 + 2500 * u,
          y: 640 + i * 46 + 20 * Math.sin(t + i),
          a: Math.sin(u * Math.PI) * 0.8,
        };
      },
    });
  // premier plan flou : le joint de la porte
  P({
    layer: "front",
    pts: rect(-700, -500, 560, 2100),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "front",
    pts: rect(2060, -500, 560, 2100),
    fill: "#eef2f6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "en gelant, l'eau gonfle : la bouteille craque", {
    tin: tCraque + 0.7,
    tout: tOut - 0.25,
    fs: 52,
  });
}
