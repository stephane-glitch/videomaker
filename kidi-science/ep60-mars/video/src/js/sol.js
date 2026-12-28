/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S : le sol de Mars, au fond du cratère. Aujourd'hui (désert glacé, presque pas d'air, de la glace sous le sol),
//           il y a trois milliards d'années (la rivière coule, le lac se remplit), l'atterrissage du robot,
//           puis la plaine des robots.
// les instants où l'on change de décor
const COUPE = {
  OC1: 2.3, // l'oculaire de la lunette
  ESP1: T("b"), // Mars vue de l'espace
  SOL1: cue("b-1", "Mars") - 0.2, // le désert
  GAL1: cue("c-1", "galets") - 0.35, // les galets, de tout près
  ESP2: T("p") + 2.55, // le vent du Soleil
  SOL2: T("m"), // le lac d'autrefois
  EAU1: cue("m-1", "vie") - 0.1, // sous l'eau
  VOY1: T("d"), // le voyage
  SOL3: cue("d-1", "L'un") - 0.15, // l'atterrissage
  FOR1: cue("d-1", "Il") - 0.2, // le forage
  LAB1: cue("d-3", "que") - 0.15, // le laboratoire
  SOL4: T("e"), // la plaine des robots
  OC2: T("z"), // l'oculaire, de nouveau
  TER2: cue("z-1", "Ah") - 0.1, // la terrasse
  RX1: cue("r-1", "Et") - 0.3, // Mars est rouillée
  KX1: cue("k-1", "Pourtant") - 0.3, // les canaux des Martiens
  BX2: cue("b-2", "Et") - 0.3, // retour au désert : et de l'eau ?
  TUB1: cue("s-1", "Et") - 0.3, // les tubes attendent une autre fusée
  HX1: cue("h-1", "Un") - 0.3, // le petit hélicoptère
};
// le temps qui recule : 0 = aujourd'hui, 1 = il y a trois milliards d'années
const tAvait = cue("c-1", "avait"),
  tTraces = cue("c-1", "On"),
  tRecul = cue("c-1", "Il") - 0.7;
const autrefois = (t) =>
  t < COUPE.GAL1
    ? E(t, tRecul, tRecul + 1.9) - E(t, tTraces + 0.25, tTraces + 1.25)
    : t >= COUPE.SOL2 - 0.3 && t < COUPE.EAU1 + 0.4
      ? 1
      : 0;
// l'eau d'autrefois : 0 = tout est sec, 1 = la rivière coule et le lac est plein
const eauSol = (t) =>
  t < COUPE.GAL1
    ? E(t, tAvait - 1.35, tAvait + 0.65) - E(t, tTraces + 0.25, tTraces + 1.25)
    : t >= COUPE.SOL2 - 0.3 && t < COUPE.EAU1 + 0.4
      ? 1
      : 0;
let SOLK;
{
  const S = set(
    "S",
    [
      ["sky", 0.08],
      ["far", 0.25],
      ["mid", 0.5],
      ["world", 1],
      ["front", 1.3, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const GY = 650; // l'horizon du sol
  const BX = 1300, // le bassin (l'ancien lac)
    BY = 842;
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-260, -420, 2700, 1800),
    fill: "#e2ae84",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6248"/><stop offset=".3" stop-color="#c88f6a"/><stop offset=".52" stop-color="#ecc199"/><stop offset=".64" stop-color="#f8e3c6"/><stop offset="1" stop-color="#f8e3c6"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielS)"/>`,
  });
  // le ciel d'autrefois : plus d'air, donc plus bleu (il se pose par-dessus)
  P({
    layer: "sky",
    pts: rect(-260, -420, 2700, 1800),
    fill: "#9cc7e6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => eauSol(t) > 0.01,
    anim: (t) => ({ a: eauSol(t) }),
    defs: `<linearGradient id="cielS2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f93c8"/><stop offset=".36" stop-color="#9ccbe8"/><stop offset=".58" stop-color="#eee6d6"/><stop offset="1" stop-color="#f3e6d2"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielS2)"/>`,
  });
  // le Soleil, plus petit que vu de la Terre, et son halo
  const soleil = (t) => {
    const a = -0.7716 - TAU * 3 * autrefois(t);
    return { x: 1100 + 660 * Math.sin(a) - 640, y: 720 - 660 * Math.cos(a) - 247 };
  };
  lueur(640, 250, 460, 460, "#fff6e6", {
    layer: "sky",
    a: 0.8,
    mid: 0.36,
    flow: true,
    anim: soleil,
  });
  P({
    layer: "sky",
    pts: oval(640, 250, 34, 34, 24),
    smooth: true,
    fill: "#fffaf0",
    stock: "none",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: soleil,
  });
  // de fins voiles de poussière, très haut
  for (let i = 0; i < 5; i++)
    lueur(
      200 + i * 520,
      90 + (i % 2) * 170 + (i % 3) * 30,
      520 + i * 30,
      40 + (i % 3) * 14,
      "#fbe6cc",
      {
        layer: "sky",
        a: 0.5,
        mid: 0.55,
        res: 0.5,
        flow: true,
        anim: (t) => ({ x: 18 * Math.sin(t * 0.12 + i * 2) + t * 2.5 }),
      },
    );
  // les nuages d'autrefois
  for (let i = 0; i < 4; i++)
    cloud(
      190 + i * 640 + (i === 1 ? 160 : 0),
      110 + (i % 2) * 30 + (i === 2 ? 150 : 0),
      200 + (i % 3) * 50,
      {
        layer: "sky",
        fill: "#fdfaf2",
        flat: 0.3,
        seed: i * 9 + 2,
        show: (t) => eauSol(t) > 0.05,
        anim: (t) => ({
          x: -260 * (1 - eauSol(t)) * (i % 2 ? 1 : -1) + 16 * (t - tAvait),
          a: Math.min(1, eauSol(t) * 1.5),
        }),
      },
    );
  // --- le rempart du cratère, au loin (voilé par la poussière) ---
  const crete = (x0, x1, step, f, yb) => {
    const pts = [];
    for (let x = x0; x <= x1; x += step) pts.push([x, f(x)]);
    pts.push([x1, yb], [x0, yb]);
    return pts;
  };
  P({
    layer: "far",
    pts: crete(
      -400,
      3000,
      60,
      (x) =>
        520 -
        90 * Math.abs(Math.sin(x / 410 + 0.4)) -
        36 * Math.sin(x / 130) -
        14 * Math.sin(x / 47),
      1400,
    ),
    fill: "#e6bb98",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "far",
    pts: crete(
      -400,
      3000,
      50,
      (x) =>
        578 -
        70 * Math.abs(Math.sin(x / 300 + 2)) -
        22 * Math.sin(x / 90 + 1) -
        8 * Math.sin(x / 31),
      1400,
    ),
    fill: "#d8a07a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  lueur(1200, 650, 2000, 130, "#f8e3c6", { layer: "far", a: 0.8, mid: 0.6, res: 0.5 });
  // --- les falaises du delta et les buttes (plan moyen) ---
  // une butte : falaise en gradins, couches de roche, éboulis au pied, face droite dans l'ombre
  const butte = (x, w, h, o = {}) => {
    const base = o.base ?? 672,
      top = base - h,
      sd = o.seed ?? x,
      j = (i, a) => (rnd(sd + i) - 0.5) * 2 * a,
      xl = x - w / 2,
      xr = x + w / 2;
    const pts = [
      [xl - h * 0.42, 1400],
      [xl - h * 0.42, base],
      [xl - h * 0.16, base - h * 0.3 + j(1, 8)],
      [xl - h * 0.1, base - h * 0.36],
      [xl - h * 0.04 + j(2, 6), base - h * 0.66],
      [xl + h * 0.05, base - h * 0.7],
      [xl + h * 0.09 + j(3, 5), top + 10],
    ];
    const n = Math.max(3, Math.round(w / 110));
    for (let i = 0; i <= n; i++)
      pts.push([lerp(xl + h * 0.14, xr - h * 0.14, i / n), top + j(10 + i, 9)]);
    pts.push(
      [xr - h * 0.09 + j(4, 5), top + 12],
      [xr - h * 0.03, base - h * 0.62],
      [xr + h * 0.08 + j(5, 6), base - h * 0.56],
      [xr + h * 0.12, base - h * 0.32],
      [xr + h * 0.2, base - h * 0.27 + j(6, 8)],
      [xr + h * 0.5, base],
      [xr + h * 0.5, 1400],
    );
    const col = o.fill || "#bd6c42",
      band = o.band || "#a05631",
      light = o.light || "#d98f62";
    let art = "";
    // les couches, de plus en plus serrées vers le haut
    for (let k = 0; k < 7; k++) {
      const y = top + h * (0.08 + 0.085 * k) + j(20 + k, 4),
        th = 7 + (k % 3) * 5;
      art += `<path d="M${f1(xl - h)} ${f1(y)}q${f1(w * 0.3)} ${f1(j(30 + k, 9))} ${f1(w * 0.6 + h)} ${f1(j(40 + k, 6))}t${f1(w * 0.6 + h)} 0" stroke="${k % 2 ? band : light}" stroke-width="${th}" fill="none" opacity="${k % 2 ? 0.7 : 0.5}"/>`;
    }
    // l'éboulis au pied (plus clair), puis l'ombre de la face droite
    art += `<path d="M${f1(xl - h * 0.6)} ${base + 30}L${f1(xl - h * 0.12)} ${f1(base - h * 0.3)}L${f1(xr + h * 0.16)} ${f1(base - h * 0.27)}L${f1(xr + h * 0.7)} ${base + 30}Z" fill="${light}" opacity=".5"/>`;
    for (let i = 0; i < 16; i++)
      art += `<ellipse cx="${f1(lerp(xl - h * 0.3, xr + h * 0.4, rnd(sd + 60 + i)))}" cy="${f1(base - h * 0.24 * rnd(sd + 80 + i))}" rx="${f1(5 + 9 * rnd(sd + i))}" ry="${f1(3 + 5 * rnd(sd + i + 1))}" fill="${band}" opacity=".7"/>`;
    art += `<path d="M${f1(xr - h * 0.42)} ${top - 20}L${f1(xr - h * 0.2)} ${f1(base - h * 0.5)}L${f1(xr - h * 0.3)} ${base + 30}L${f1(xr + h)} ${base + 30}L${f1(xr + h)} ${top - 20}Z" fill="#5a2410" opacity=".3"/>`;
    return P({ layer: "mid", pts, fill: col, stock: "roche", lift: 4, jmp: 0, art, ...o.p });
  };
  // le fond du canyon, dans l'ombre, d'où sortait la rivière
  P({
    layer: "mid",
    pts: [
      [430, 1400],
      [470, 600],
      [540, 548],
      [640, 540],
      [740, 590],
      [760, 1400],
    ],
    fill: "#7d3c1f",
    stock: "roche",
    lift: 1,
    jmp: 0,
  });
  butte(150, 560, 236, { seed: 3 });
  butte(1030, 520, 204, { seed: 8, fill: "#c57648", band: "#a65a34" });
  butte(1890, 250, 150, { seed: 13 });
  butte(2290, 150, 92, { seed: 21, fill: "#c57648", band: "#a65a34" });
  butte(2760, 360, 196, { seed: 34 });
  butte(3230, 200, 124, { seed: 55, fill: "#c57648", band: "#a65a34" });
  lueur(1300, 700, 2600, 90, "#f6d2ac", { layer: "mid", a: 0.7, mid: 0.6, res: 0.5 });
  // --- le sol : trois bandes, de la plus lointaine à la plus proche ---
  const sol = (f, yb, fill, o = {}) =>
    P({
      pts: crete(-520, 4420, 76, f, yb),
      fill,
      stock: "roche",
      lift: o.lift ?? 3,
      jmp: 0,
      ...o,
    });
  sol((x) => GY + 8 * Math.sin(x / 210) + 4 * Math.sin(x / 67), 1184, "#d98148", {
    lift: 2,
    defs: `<linearGradient id="gSol1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a06a"/><stop offset=".3" stop-color="#d98148"/><stop offset="1" stop-color="#c26a34"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gSol1)"/>`,
  });
  // de grandes taches plus sombres ou plus claires, pour que le sol ne soit pas uni
  for (const [x, y, rx, ry, c, a, bl] of [
    [420, 760, 520, 60, "#7d3618", 0.3, "multiply"],
    [2300, 800, 700, 70, "#7d3618", 0.28, "multiply"],
    [3500, 740, 520, 50, "#f6d2ac", 0.4, "screen"],
    [1900, 700, 600, 40, "#f6d2ac", 0.35, "screen"],
    [3000, 880, 640, 60, "#7d3618", 0.25, "multiply"],
  ])
    lueur(x, y, rx, ry, c, { a, mid: 0.6, blend: bl, res: 0.5 });
  // un petit cratère, au loin
  P({
    pts: oval(2620, 712, 130, 22, 20),
    smooth: true,
    fill: "#b96a3c",
    stock: "roche",
    lift: 0,
    rim: false,
    jmp: 0,
    over: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${w * 0.44}" ry="${h * 0.36}" fill="#e6b184"/><ellipse cx="${w / 2}" cy="${h * 0.44}" rx="${w * 0.44}" ry="${h * 0.3}" fill="#9c5230" opacity=".55"/>`,
  });
  // des dunes : un côté au soleil, un côté à l'ombre, séparés par la crête
  for (const [x, y, k] of [
    [3330, 806, 1],
    [3760, 776, 0.7],
    [2960, 772, 0.5],
    [1980, 744, 0.42],
  ]) {
    ombreSol(x + 50 * k, y + 14 * k, 280 * k, 26 * k, { a: 0.4 });
    P({
      pts: [
        [x - 270 * k, y + 12 * k],
        [x - 180 * k, y - 22 * k],
        [x - 70 * k, y - 58 * k],
        [x + 10 * k, y - 70 * k],
        [x + 80 * k, y - 52 * k],
        [x + 180 * k, y - 14 * k],
        [x + 270 * k, y + 12 * k],
        [x + 100 * k, y + 20 * k],
        [x - 100 * k, y + 20 * k],
      ],
      smooth: true,
      fill: "#eab07a",
      stock: "coton",
      lift: 3,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.5} ${-h * 0.1}C${w * 0.62} ${h * 0.3} ${w * 0.4} ${h * 0.6} ${w * 0.56} ${h * 1.1}L${w * 1.1} ${h * 1.1}L${w * 1.1} ${-h * 0.1}Z" fill="#9c4a1c" opacity=".5"/>`,
    });
  }
  // le lit de la rivière, à sec : il serpente du canyon jusqu'au bassin
  const LIT = curve(
    [
      [660, GY + 6],
      [740, 676],
      [850, 694],
      [800, 724],
      [690, 750],
      [740, 786],
      [880, 802],
      [1000, 826],
    ],
    7,
  );
  P({
    pts: strip(LIT, 26, 96),
    fill: "#b96a3c",
    stock: "roche",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  P({
    pts: strip(LIT, 18, 76),
    fill: "#e6b184",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    art: Array.from({ length: 34 }, (_, i) => {
      const [x, y] = along(LIT, 0.08 + 0.9 * rnd(i * 3)),
        k = 0.4 + (y - GY) / 190;
      return `<ellipse cx="${f1(x + (rnd(i) - 0.5) * 50 * k)}" cy="${f1(y + (rnd(i + 5) - 0.5) * 12)}" rx="${f1(8 * k)}" ry="${f1(4.5 * k)}" fill="${i % 3 ? "#c98556" : "#f3d2ae"}"/>`;
    }).join(""),
  });
  // le bassin : le fond de l'ancien lac, plus clair, craquelé comme de la boue sèche
  const bassin = (k) => blob(BX + 10, BY + 12, 580 * k, 106 * k, 22, 5, 0.06);
  P({
    pts: blob(BX, BY, 606, 120, 22, 5, 0.06),
    smooth: true,
    fill: "#a9562a",
    stock: "roche",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  P({
    pts: bassin(1),
    smooth: true,
    fill: "#e6b184",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    defs: `<radialGradient id="gBassin" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#f1c79c"/><stop offset="1" stop-color="#dba272"/></radialGradient>`,
    extra: (w, h) => {
      // un réseau de fentes : une grille bousculée, écrasée par la perspective
      const nx = 26,
        ny = 7,
        pt = (i, j) => [
          (w * (i + 0.5 * (j % 2) + (rnd(i * 7 + j * 13) - 0.5) * 0.7)) / nx,
          h * (0.06 + 0.9 * clamp((j + (rnd(i * 3 + j * 5 + 1) - 0.5) * 0.6) / ny, 0, 1.2) ** 1.25),
        ];
      let d = "";
      for (let j = 0; j <= ny; j++)
        for (let i = -1; i <= nx; i++) {
          const a = pt(i, j),
            b2 = pt(i + 1, j),
            c = pt(i + (j % 2), j + 1);
          if (rnd(i * 11 + j * 17) > 0.25)
            d += `M${f1(a[0])} ${f1(a[1])}L${f1(b2[0])} ${f1(b2[1])}`;
          if (rnd(i * 5 + j * 23) > 0.2) d += `M${f1(a[0])} ${f1(a[1])}L${f1(c[0])} ${f1(c[1])}`;
        }
      return `<rect width="${w}" height="${h}" fill="url(#gBassin)"/><path d="${d}" stroke="#b9774a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>`;
    },
  });
  // l'ombre du bord, sous la rive du fond
  lueur(BX - 40, BY - 86, 560, 36, "#6e2f14", { a: 0.55, mid: 0.6, blend: "multiply" });
  // --- l'eau d'autrefois : la rivière (elle avance), puis le lac (il grandit) ---
  const NSEG = 12;
  for (let i = 1; i <= NSEG; i++) {
    const seg = [];
    for (let k = 0; k <= i * 5; k++) seg.push(along(LIT, k / (NSEG * 5)).slice(0, 2));
    const lvl = (t) => clamp(Math.ceil((eauSol(t) / 0.42) * NSEG), 0, NSEG);
    P({
      pts: strip(seg, 16, lerp(16, 72, i / NSEG)),
      fill: "#3f8fc4",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => lvl(t) === i,
      art: Array.from({ length: 10 }, (_, k) => {
        const [x, y, a] = along(LIT, 0.1 + 0.085 * k);
        return `<path d="M${f1(x - 16)} ${f1(y)}q16 -7 32 0" stroke="#bfe3ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
      }).join(""),
    });
  }
  // le lac : il grandit depuis le milieu du bassin
  for (const [k, col, st] of [
    [1, "#eaf5fa", "none"],
    [0.972, "#3f8fc4", "fine"],
    [0.72, "#5aa8d6", "fine"],
    [0.4, "#74b9e0", "fine"],
  ])
    P({
      pts: bassin(k),
      smooth: true,
      fill: col,
      stock: st,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      pivot: [BX + 60, BY + 20],
      show: (t) => eauSol(t) > 0.2,
      anim: (t) => ({ s: clamp((eauSol(t) - 0.2) / 0.7) ** 0.7 }),
    });
  // les reflets qui dansent sur le lac
  for (let i = 0; i < 18; i++) {
    const px = BX - 430 + ((i * 197) % 860),
      py = BY - 46 + ((i * 61) % 124),
      wd = 46 + (i % 3) * 26;
    P({
      pts: [
        [px, py],
        [px + wd * 0.5, py - 3.5],
        [px + wd, py],
        [px + wd * 0.5, py + 3.5],
      ],
      smooth: true,
      fill: "#f2fafd",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => eauSol(t) > 0.92 && Math.sin(t * 2.3 + i * 1.9) > -0.2,
      anim: (t) => ({ x: 26 * Math.sin(t * 1.1 + i), sx: 0.5 + 0.5 * Math.sin(t * 2.3 + i * 1.9) }),
    });
  }
  // --- la bande proche (plus sombre) ---
  sol(
    (x) =>
      944 +
      14 * Math.sin(x / 260 + 1) +
      6 * Math.sin(x / 83) -
      40 * Math.exp(-(((x - 2500) / 520) ** 2)),
    1190,
    "#c2632e",
    {
      lift: 4,
      defs: `<linearGradient id="gSol2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d27a40"/><stop offset=".5" stop-color="#bd5e2a"/><stop offset="1" stop-color="#a34d20"/></linearGradient>`,
      over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gSol2)"/>`,
    },
  );
  // les rides de sable
  for (let i = 0; i < 30; i++) {
    const x = -300 + i * 156 + rnd(i) * 60,
      y = 982 + rnd(i + 5) * 76;
    P({
      pts: strip(
        curve(
          [
            [x, y],
            [x + 90, y - 9],
            [x + 190, y + 2],
          ],
          4,
        ),
        9,
        3,
      ),
      fill: i % 2 ? "#96461a" : "#e09a62",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      alpha: 0.55,
    });
  }
  // les rochers : des blocs anguleux, une face au soleil, une face à l'ombre, et leur ombre au sol
  const rocher = (x, y, r, sd, o = {}) => {
    ombreSol(x + r * 0.34, y + r * 0.44, r * 1.3, r * 0.34, { layer: o.layer, a: 0.55 });
    return P({
      pts: blob(x, y, r, r * 0.7, 8, sd, 0.26),
      fill: ["#96502a", "#a85a2e", "#84421f", "#b96a3c"][sd % 4],
      stock: "roche",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.5} ${h * 0.3}L${w * 1.1} ${h * 0.2}L${w * 1.1} ${h * 1.1}L${w * 0.3} ${h * 1.1}L${w * 0.42} ${h * 0.62}Z" fill="#4a1f0c" opacity=".34"/><path d="M${w * 0.5} ${h * 0.3}L${w * 0.42} ${h * 0.62}L${-w * 0.1} ${h * 0.7}L${-w * 0.1} ${-h * 0.1}L${w * 0.6} ${-h * 0.1}Z" fill="#ffd9b0" opacity=".2"/>`,
      ...o,
    });
  };
  for (const [x, y, r, sd] of [
    [300, 716, 22, 1],
    [352, 722, 12, 31],
    [1010, 696, 15, 2],
    [1720, 704, 26, 3],
    [1764, 712, 13, 33],
    [2130, 706, 18, 5],
    [2440, 760, 30, 6],
    [2860, 716, 20, 7],
    [3460, 716, 22, 8],
    [3900, 760, 36, 9],
    [150, 860, 44, 10],
    [226, 880, 20, 40],
    [420, 800, 26, 11],
    [2140, 880, 46, 12],
    [2210, 900, 22, 42],
    [2740, 856, 30, 13],
    [3140, 900, 48, 14],
    [3210, 916, 20, 44],
    [3660, 880, 34, 15],
    [540, 1014, 56, 16],
    [628, 1034, 24, 46],
    [1040, 1036, 30, 17],
    [1716, 1012, 50, 18],
    [1790, 1034, 22, 48],
    [2500, 1034, 40, 20],
    [2900, 1020, 26, 22],
    [3380, 1040, 58, 21],
    [3470, 1052, 24, 50],
    [260, 1100, 34, 52],
    [1380, 1110, 40, 54],
    [2230, 1104, 30, 56],
    [3020, 1112, 36, 58],
  ])
    rocher(x, y, r, sd);
  // des gravillons, un peu partout
  for (let i = 0; i < 90; i++) {
    const x = -200 + rnd(i * 3 + 1) * 4300,
      y = 690 + rnd(i * 7 + 2) * 380,
      r = 3 + 6 * rnd(i) * (0.5 + (y - 690) / 380);
    if (Math.hypot((x - BX) / 620, (y - BY) / 130) < 1) continue;
    if (
      y > 730 &&
      y < 830 &&
      (Math.abs(x - 3330) < 300 || Math.abs(x - 3760) < 220 || Math.abs(x - 2960) < 160)
    )
      continue;
    P({
      pts: blob(x, y, r * 1.5, r, 6, i, 0.25),
      smooth: true,
      fill: i % 2 ? "#84421f" : "#a85a2e",
      stock: "none",
      lift: 1,
      jmp: 0,
    });
  }
  // --- la coupe du sous-sol : la terre, puis la glace, puis la roche ---
  const CY = 1180;
  P({
    pts: rect(-520, CY - 6, 4940, 760),
    fill: "#5e2a12",
    stock: "roche",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: dots("p-hach", 0.16),
    over: (w, h) => {
      let d = "";
      for (let i = 0; i < 60; i++)
        d += `<path d="M${f1(rnd(i * 3) * w)} ${f1(h * (0.66 + 0.3 * rnd(i * 5 + 1)))}l${f1(30 + 60 * rnd(i))} ${f1(-20 + 40 * rnd(i + 2))}l${f1(40 * rnd(i + 3))} ${f1(30 * rnd(i + 4))}Z" fill="#7d3c1f" opacity=".8"/>`;
      return d;
    },
  });
  const haut = (x) => CY + 200 + 18 * Math.sin(x / 150) + 10 * Math.sin(x / 47),
    bas = (x) => CY + 470 + 22 * Math.sin(x / 190 + 2) + 9 * Math.sin(x / 61);
  // la couche de glace, bleutée, aux bords irréguliers
  P({
    pts: crete(-520, 4420, 64, haut, 0)
      .slice(0, -2)
      .concat(crete(-520, 4420, 64, bas, 0).slice(0, -2).reverse()),
    fill: "#cfe9f6",
    stock: "fine",
    lift: 3,
    jmp: 0,
    defs: `<linearGradient id="gGlace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset=".5" stop-color="#c3e2f3"/><stop offset="1" stop-color="#8fc3e2"/></linearGradient>`,
    over: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gGlace)"/>`;
      // des facettes de glaçon et des fêlures
      for (let i = 0; i < 44; i++) {
        const x = rnd(i * 3 + 4) * w,
          y = h * (0.14 + 0.66 * rnd(i * 7 + 1)),
          a = 60 + 80 * rnd(i),
          b2 = 30 + 50 * rnd(i + 1);
        d += `<path d="M${f1(x)} ${f1(y)}l${f1(a * 0.5)} ${f1(-b2 * 0.6)}l${f1(a * 0.5)} ${f1(b2 * 0.4)}l${f1(-a * 0.3)} ${f1(b2)}l${f1(-a * 0.6)} ${f1(-b2 * 0.2)}Z" fill="${i % 2 ? "#ffffff" : "#9fd0ea"}" opacity="${i % 2 ? 0.55 : 0.45}"/>`;
      }
      for (let i = 0; i < 26; i++) {
        const x = rnd(i * 5 + 2) * w,
          y = h * (0.2 + 0.6 * rnd(i * 9 + 3));
        d += `<path d="M${f1(x)} ${f1(y)}l${f1(40 + 50 * rnd(i))} ${f1(-34 * rnd(i + 2) + 10)}l${f1(30)} ${f1(40 * rnd(i + 4))}" stroke="#ffffff" stroke-width="4" fill="none" opacity=".8" stroke-linejoin="round"/>`;
      }
      return d;
    },
  });
  // la terre du dessus, avec ses petits cailloux
  P({
    pts: crete(-520, 4420, 64, (x) => CY - 8, 0)
      .slice(0, -2)
      .concat(
        crete(-520, 4420, 64, (x) => haut(x) + 8, 0)
          .slice(0, -2)
          .reverse(),
      ),
    fill: "#a9521f",
    stock: "roche",
    lift: 4,
    jmp: 0,
    defs: `<linearGradient id="gTerre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bd5e2a"/><stop offset="1" stop-color="#8f421c"/></linearGradient>`,
    over: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gTerre)"/>`;
      for (let i = 0; i < 150; i++)
        d += `<ellipse cx="${f1(rnd(i * 3 + 9) * w)}" cy="${f1(h * (0.14 + 0.62 * rnd(i * 5)))}" rx="${f1(7 + 15 * rnd(i))}" ry="${f1(5 + 8 * rnd(i + 1))}" fill="${i % 3 ? "#6e3216" : "#d08a56"}" opacity=".8"/>`;
      return d;
    },
  });
  // la lèvre du sol, au bord de la coupe
  P({
    pts: rect(-520, CY - 24, 4940, 28, 4, 3),
    fill: "#7d3618",
    stock: "roche",
    lift: 5,
    jmp: 0,
  });
  // les éclats de la glace
  for (let i = 0; i < 12; i++)
    P({
      pts: starPts(360 + i * 170 + rnd(i) * 80, CY + 270 + rnd(i + 3) * 150, 24, 6, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: Math.max(0, Math.sin(t * 3.1 + i * 1.7)), r: t * 40 }),
    });
  // --- premier plan flou ---
  for (const [x, y, r, sd] of [
    [-330, 1060, 190, 31],
    [4250, 1070, 200, 33],
  ])
    P({
      layer: "front",
      pts: blob(x, y, r, r * 0.62, 9, sd, 0.16),
      smooth: true,
      fill: "#4f2210",
      stock: "roche",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  SOLK = { S, GY, BX, BY, CY, LIT, rocher, bassin };
}
