/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le village, un soir d'automne. Les hirondelles alignées sur les fils attendent le départ (le tableau
//           des départs s'allume), puis s'envolent toutes d'un coup ; une seule reste : elle grelotte sous la neige
//           (l'idée de Zoé), gonfle ses plumes et enfile sa doudoune (la réponse de Max).
// les instants où l'on change de décor
const COUPE = {
  PRE1: cue("b-3", "Leur", 1) - 0.2, // le pré : le garde-manger
  SAV1: cue("b-5", "Afrique") - 0.6, // la savane
  CAR1: T("c"), // la carte du voyage
  CIE1: cue("c-2", "Sans") - 0.45, // le ciel : comment trouver le chemin
  RES1: cue("w-1", "Elles") - 0.3, // les réserves avant le départ
  AVANT1: cue("q-1", "Et") - 0.3, // avant les balises : l'étang, puis la cigogne de 1822
  V1: T("d"), // le vol en V
  TOUR1: cue("d-3", "Comme") - 0.2, // les cyclistes
  GLO1: T("e"), // la Terre et la Lune
  BAL1: cue("e-3", "On") - 0.2, // la balise
  SAV2: T("f"), // retour à la savane
  PRE2: cue("f-2", "printemps") - 0.4, // le pré au printemps
  GRA1: cue("f-2", "l'hirondelle") - 0.45, // la grange et le nid
  FIL2: cue("z-1", "Oh") - 0.3, // le village, de nouveau
};
let FILK;
{
  const S = set(
    "A",
    [
      ["sky", 0.06],
      ["far", 0.22],
      ["mid", 0.5],
      ["world", 1],
      ["front", 1.28, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const tHir = cue("a-1", "hirondelles"),
    tFil = cue("a-1", "fil"),
    tAtt = cue("a-1", "attendent"),
    tDep = cue("a-1", "départ"),
    tOu = cue("a-1", "où", 1),
    tVont = cue("a-1", "s'en"),
    G0 = T("g"),
    B0 = T("b"),
    tAfr = cue("b-1", "Afrique"),
    tAvis = cue("b-1", "ton"),
    tFacile = cue("b-2", "Facile"),
    tFroid = cue("b-2", "froid"),
    tLeFroid = cue("b-3", "froid"),
    tPlumes = cue("b-3", "plumes"),
    tDoud = cue("b-3", "doudoune"),
    Z0 = COUPE.FIL2,
    tBulle = cue("z-1", "bulle"),
    tMaxZ = cue("z-1", "Max"),
    tRondes = cue("z-1", "rondes"),
    FINZ = lineEnd("z-2"),
    END = SCHED.total;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const tEnvol = tVont - 0.35; // l'envol
  const fin = (t) => t > Z0 - 0.5; // à la fin : le printemps est revenu
  // --- le ciel du soir : bleu en haut, orange à l'horizon ---
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#e98a5a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4a8a"/><stop offset=".3" stop-color="#8a6aa0"/><stop offset=".5" stop-color="#e98a6a"/><stop offset=".66" stop-color="#ffc98a"/><stop offset="1" stop-color="#ffe0a8"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielA)"/>`,
  });
  // le ciel du printemps, à la fin
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#8fd3ff",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    show: fin,
    defs: `<linearGradient id="cielA2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9fe0"/><stop offset=".5" stop-color="#a6d8f6"/><stop offset=".7" stop-color="#eaf6f2"/><stop offset="1" stop-color="#eaf6f2"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielA2)"/>`,
  });
  // le Soleil couchant
  lueur(1560, 640, 620, 420, "#fff0c0", { layer: "sky", a: 0.85, mid: 0.4, show: (t) => !fin(t) });
  P({
    layer: "sky",
    pts: oval(1560, 640, 92, 92, 30),
    smooth: true,
    fill: "#ffb23f",
    stock: "none",
    lift: 2,
    jmp: 0,
    show: (t) => !fin(t),
  });
  lueur(1300, 220, 400, 400, "#ffffff", { layer: "sky", a: 0.8, mid: 0.4, show: fin });
  P({
    layer: "sky",
    pts: oval(1300, 220, 60, 60, 30),
    smooth: true,
    fill: "#fff6c8",
    stock: "none",
    lift: 2,
    jmp: 0,
    show: fin,
  });
  for (let i = 0; i < 5; i++)
    cloud(160 + i * 470, 150 + (i % 2) * 150 + (i % 3) * 40, 230 + (i % 3) * 60, {
      layer: "sky",
      fill: "#ffd0b8",
      flat: 0.26,
      seed: i * 7 + 3,
      alpha: 0.9,
      anim: (t) => ({ x: 9 * t - 40, a: fin(t) ? 0 : 1 }),
    });
  for (let i = 0; i < 4; i++)
    cloud(260 + i * 560, 170 + (i % 2) * 130, 220 + (i % 3) * 50, {
      layer: "sky",
      fill: "#ffffff",
      flat: 0.3,
      seed: i * 5 + 11,
      show: fin,
      anim: (t) => ({ x: 12 * (t - Z0) }),
    });
  // --- les collines et le village, au loin ---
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
      2700,
      60,
      (x) => 690 - 80 * Math.sin(x / 520 + 1) - 30 * Math.sin(x / 190),
      1400,
    ),
    fill: "#8a5a7a",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  {
    // le village : des toits, un clocher
    let art = "";
    const pts = [[-400, 1400]];
    let x = -400;
    for (let i = 0; x < 2700; i++) {
      const w = 90 + rnd(i * 3) * 80,
        h = 60 + rnd(i * 7 + 1) * 60,
        y = 770 - h;
      if (i % 9 === 5) pts.push([x, y - 40], [x + 30, y - 190], [x + 60, y - 40]);
      pts.push([x, y], [x + w * 0.5, y - 46], [x + w, y]);
      if (rnd(i * 13) > 0.4)
        art += `<rect x="${f1(x + w * 0.3)}" y="${f1(y + 20)}" width="16" height="20" fill="#ffd98a" opacity=".9"/>`;
      x += w;
    }
    pts.push([2700, 1400]);
    P({
      layer: "far",
      pts,
      fill: "#5f3f6a",
      stock: "coton",
      lift: 2,
      jmp: 0,
      res: 1,
      art,
      show: (t) => !fin(t),
    });
    P({ layer: "far", pts, fill: "#7f9a8a", stock: "coton", lift: 2, jmp: 0, res: 1, show: fin });
  }
  lueur(1300, 760, 1700, 120, "#ffc98a", { layer: "far", a: 0.6, mid: 0.6, res: 0.5 });
  // --- les arbres d'automne et les toits proches ---
  const boule = (x, y, r, col, sd) =>
    P({
      layer: "mid",
      pts: blob(x, y, r, r * 0.88, 12, sd, 0.14),
      smooth: true,
      fill: col,
      stock: "coton",
      lift: 3,
      jmp: 0,
      flow: true,
      pivot: [x, y + r],
      anim: (t) => ({ r: 1.4 * Math.sin(t * 1.1 + sd) }),
    });
  for (const [x, y, sc, sd] of [
    [1250, 900, 1, 2],
    [1850, 930, 1.2, 5],
    [640, 940, 0.9, 9],
  ]) {
    P({
      layer: "mid",
      pts: rect(x - 16 * sc, y - 140 * sc, 32 * sc, 300 * sc),
      fill: "#4a2f2a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
    for (const [dx, dy, r, k] of [
      [0, -230, 130, 0],
      [-96, -170, 96, 1],
      [100, -180, 100, 2],
    ]) {
      boule(
        x + dx * sc,
        y + dy * sc,
        r * sc,
        ["#e4772e", "#f2b134", "#d9482f"][(k + sd) % 3],
        sd + k,
      ).show = (t) => !fin(t);
      boule(
        x + dx * sc,
        y + dy * sc,
        r * sc,
        ["#6fb167", "#8fc97a", "#4f9a5a"][(k + sd) % 3],
        sd + k + 20,
      ).show = fin;
    }
  }
  // le toit de la maison, en bas : des tuiles, une cheminée qui fume
  const RY = 900;
  P({
    layer: "mid",
    pts: rect(1480, RY - 150, 90, 170),
    fill: "#8f4a3a",
    stock: "roche",
    lift: 3,
    jmp: 0,
    extra: dots("p-briques", 0.5),
  });
  P({
    layer: "mid",
    pts: rect(1466, RY - 168, 118, 26, 3, 2),
    fill: "#6a3a30",
    stock: "roche",
    lift: 5,
    jmp: 0,
  });
  vapeur(1525, RY - 176, 3, { layer: "mid", h: 190, fill: "#f6e6d8" });
  P({
    layer: "mid",
    pts: [
      [-400, 1500],
      [-400, RY + 60],
      [300, RY - 40],
      [1000, RY - 10],
      [1700, RY - 40],
      [2500, RY + 50],
      [2500, 1500],
    ],
    fill: "#b5502c",
    stock: "roche",
    lift: 6,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let j = 0; j < 9; j++)
        for (let i = 0; i < 44; i++)
          d += `<path d="M${i * 68 + (j % 2) * 34} ${j * 46 + 30}q34 26 68 0" stroke="#7a2f1c" stroke-width="5" fill="none" opacity=".55"/>`;
      return d;
    },
  });
  // --- le poteau, les fils ---
  const PX = 300;
  P({
    pts: rect(PX - 22, 110, 44, 1100),
    fill: "#5a3f30",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: dots("p-planches", 0.5),
  });
  P({ pts: rect(PX - 150, 250, 300, 30, 3, 2), fill: "#4a3226", stock: "sugar", lift: 8, jmp: 0 });
  P({ pts: rect(PX - 120, 450, 240, 26, 3, 2), fill: "#4a3226", stock: "sugar", lift: 8, jmp: 0 });
  const FILS = [0, 1, 2].map((k) => {
    const y0 = [246, 344, 446][k],
      pts = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      pts.push([PX - 700 + u * 3300, y0 + (90 + k * 14) * 4 * (u - 0.3) * (u - 0.3) - 14]);
    }
    return pts;
  });
  const secousse = (t) =>
    10 * wob(t, 0.42, 3.2, 4) + 16 * wob(t, tEnvol + 0.1, 2.6, 3.4) + 6 * wob(t, tDoud, 3, 5);
  FILS.forEach((f, k) => {
    P({
      pts: rect(PX - 14 + (k === 1 ? -100 : k === 2 ? 80 : 110), f[5][1] - 20, 22, 30),
      fill: "#cfd6dc",
      stock: "fine",
      lift: 9,
      jmp: 0,
    });
    P({
      pts: strip(f, 5),
      fill: "#2a2320",
      stock: "none",
      lift: 2,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ y: secousse(t) * (k === 1 ? 1 : 0.5) }),
    });
  });
  // --- le tableau des départs, pendu au poteau : des petites plaques qui se retournent ---
  {
    const bx = PX + 60,
      by = 520,
      tw = 62,
      th = 82;
    P({
      pts: rect(bx - 24, by - 26, 7 * (tw + 8) + 40, 2 * (th + 12) + 44, 3, 3),
      fill: "#2a2c33",
      stock: "sugar",
      lift: 9,
      jmp: 0,
    });
    for (const dx of [40, 420])
      P({ pts: rect(bx + dx, by - 56, 8, 36), fill: "#8b9097", stock: "none", lift: 3, jmp: 0 });
    const rang = (r, etats) =>
      // etats : [[instant, texte], …] ; chaque plaque bascule un peu après sa voisine
      etats.forEach(([ts, txt], e) => {
        for (let i = 0; i < 7; i++) {
          const ch = txt[i] ?? " ",
            ti = ts + i * 0.05,
            tn = etats[e + 1] ? etats[e + 1][0] + i * 0.05 : 1e9;
          P({
            pts: rect(bx + i * (tw + 8), by + r * (th + 12), tw, th, i + r * 9, 2),
            fill: ch === " " ? "#3d4048" : r ? "#f2b134" : "#f7f0dc",
            stock: "fine",
            lift: 4,
            jmp: 0,
            flow: true,
            show: (t) => t >= ti && t < tn,
            anim: (t) => ({ sy: Math.min(1, Math.abs(t - ti) / 0.09, Math.abs(tn - t) / 0.09) }),
            over: (w, h) =>
              ch === " "
                ? ""
                : `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="${INK}">${ch}</text><path d="M0 ${h / 2}H${w}" stroke="#2a2c33" stroke-width="3" opacity=".5"/>`,
          });
        }
        if (ts > 0) sfx(ts, "compteur", 0.3);
      });
    rang(0, [
      [-1, "       "],
      [tAtt + 0.1, "DÉPART "],
      [Z0 - 0.4, "ARRIVÉE"],
    ]);
    rang(1, [
      [-1, "       "],
      [tOu - 0.25, "  ???  "],
      [tAfr - 0.15, "AFRIQUE"],
      [Z0 - 0.4, " ICI ! "],
    ]);
  }
  // --- les hirondelles sur les fils ---
  const PLACES = [];
  [
    [0, [0.32, 0.37, 0.43, 0.5, 0.56]],
    [1, [0.3, 0.35, 0.41, 0.52, 0.58, 0.63]],
    [2, [0.36, 0.42, 0.48, 0.55]],
  ].forEach(([k, us]) => us.forEach((u) => PLACES.push([k, u])));
  const HERO = 7; // celle qui arrive en retard… et qui reste
  PLACES.forEach(([k, u], i) => {
    const [x, y] = along(FILS[k], u),
      hero = i === HERO,
      vers = i % 3 === 1 ? -1 : 1,
      ti = tEnvol + (i % 5) * 0.07 + (PLACES.length - i) * 0.012, // son envol
      s = 0.66;
    if (hero) FILK = { HX: x, HY: y };
    const grelotte = (t) => (hero ? bump(t, tFacile + 0.2, tLeFroid + 0.9) : 0),
      gonfle = (t) => (hero ? E(t, tPlumes - 0.25, tPlumes + 0.1) : 0);
    hirondelle(x, y, {
      s,
      vers,
      show: (t) => (hero ? t > 0.36 : t < ti || fin(t)),
      anim: (t) => ({
        y:
          secousse(t) * (k === 1 ? 1 : 0.5) -
          26 *
            Math.abs(Math.sin(t * 9 + i)) *
            bump(t, tAtt - 0.1 + (i % 4) * 0.08, tAtt + 0.5 + (i % 4) * 0.08),
        x: 3 * Math.sin(t * 46) * grelotte(t),
        r: 4 * Math.sin(t * 1.7 + i * 2),
      }),
      tete: (t) => 14 * Math.sin(t * 2.3 + i * 1.3) + (hero ? -18 * bump(t, tAvis, tFacile) : 0),
      cligne: (t) => modulo(t + i * 0.37, 2.6) < 0.12,
      gonfle,
      aile: (t) =>
        (hero ? 0 : 0.5 * bump(t, ti - 0.3, ti + 0.05)) + (hero ? 0.6 * bump(t, 0.36, 0.9) : 0),
    });
    // l'envol : la même hirondelle, en vol, qui file vers la droite
    if (!hero)
      oiseauVol(x, y - 60, {
        s: 0.6,
        gorge: "#b5502c",
        show: (t) => t >= ti && t < B0 + 3.2 && !fin(t),
        bat: (t) => (t - ti) * 7 + i * 0.3,
        anim: (t) => {
          const d = t - ti,
            vx = 420 + (i % 4) * 60;
          return t < G0
            ? {
                x: vx * d * d * 1.6 + 80 * d + 30 * Math.sin(d * 3 + i),
                y: -130 * Math.min(1.4, d) - 30 * d + 16 * Math.sin(d * 5 + i),
                r: -18 * Math.exp(-d * 2),
              }
            : // au loin, la troupe s'éloigne vers le soleil
              {
                x: 1250 - x + (i % 5) * 60 + 110 * (t - B0),
                y: 300 - y + ((i * 53) % 190) - 14 * (t - B0) + 8 * Math.sin(t * 3 + i),
                s: 0.6 - 0.1 * (t - B0),
              };
        },
      });
  });
  // l'héroïne arrive en retard : elle se pose (le fil rebondit)
  {
    const { HX, HY } = FILK;
    oiseauVol(HX, HY - 60, {
      s: 0.6,
      gorge: "#b5502c",
      show: (t) => t < 0.36,
      bat: (t) => t * 9,
      anim: (t) => ({
        x: -700 * (1 - EASES.out(lin(t, -0.2, 0.36))),
        y: -260 * (1 - EASES.out(lin(t, -0.2, 0.36))),
        r: 14,
      }),
    });
    // sa doudoune : un gros manteau orange, qui apparaît d'un coup
    const g = { tin: tDoud - 0.12, tout: COUPE.PRE1 + 0.3, from: [0, -70, 0], jmp: 0, res: 3 };
    P({
      ...g,
      pts: [
        [HX - 34, HY - 22],
        [HX - 40, HY - 60],
        [HX - 30, HY - 84],
        [HX + 34, HY - 86],
        [HX + 44, HY - 58],
        [HX + 34, HY - 18],
        [HX, HY - 8],
      ],
      smooth: true,
      fill: "#f2812e",
      stock: "sugar",
      lift: 12,
      snd: "pop",
      extra: (w, h) =>
        [0.26, 0.5, 0.74]
          .map(
            (k) =>
              `<path d="M0 ${h * k}Q${w / 2} ${h * (k + 0.07)} ${w} ${h * k}" stroke="#c9601c" stroke-width="5" fill="none"/>`,
          )
          .join("") +
        `<path d="M${w * 0.62} 0V${h}" stroke="#fff6e0" stroke-width="4" stroke-dasharray="6 5"/>`,
    });
    P({
      ...g,
      snd: false,
      pts: rrect(HX - 26, HY - 96, 60, 18, 8),
      fill: "#fff6e0",
      stock: "sugar",
      lift: 13,
    });
  }
  // --- la neige et le froid (l'idée de Zoé : « parce qu'il fait trop froid ») ---
  const neige = (t) => t > tFacile + 0.1 && t < tLeFroid + 1.0;
  neigeTombe(46, {
    layer: "front",
    x0: 200,
    x1: 2100,
    y0: -100,
    y1: 1100,
    r: 12,
    v: 0.3,
    show: neige,
  });
  P({
    layer: "hud",
    pts: rect(-20, -20, 1960, 1120),
    fill: "#7fb0e6",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    blend: "multiply",
    flow: true,
    show: (t) => t > tFacile - 0.1 && t < tLeFroid + 1.3,
    anim: (t) => ({ a: 0.5 * (E(t, tFacile, tFroid) - E(t, tLeFroid + 0.5, tLeFroid + 1.2)) }),
  });
  // --- les feuilles d'automne qui tombent ---
  for (let i = 0; i < 16; i++)
    P({
      layer: i % 4 ? "world" : "front",
      pts: [
        [0, -13],
        [10, -3],
        [6, 12],
        [-7, 11],
        [-11, -2],
      ],
      smooth: true,
      fill: ["#e4772e", "#f2b134", "#d9482f", "#c9601c"][i % 4],
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => !fin(t),
      anim: (t) => {
        const u = modulo(t * (0.07 + (i % 5) * 0.012) + i / 16, 1);
        return {
          x: -100 + ((i * 263) % 2200) + 90 * Math.sin(u * 9 + i) + 140 * u,
          y: -60 + 1250 * u,
          r: 300 * u + 40 * Math.sin(u * 12 + i),
          s: 1 + (i % 3) * 0.5,
        };
      },
    });
  // --- le nounours aviateur, assis sur le toit : il veut partir aussi ---
  {
    const nx = 1790,
      ny = RY - 40,
      saute = (t) => bump(t, tEnvol + 0.15, tEnvol + 0.95);
    group(
      {
        pivot: [nx, ny],
        flow: true,
        anim: (t) => ({
          y: -60 * Math.abs(Math.sin((t - tEnvol) * 8)) * saute(t),
          r: 3 * Math.sin(t * 1.2) + 6 * saute(t),
        }),
      },
      () => {
        nounours(nx, ny, {
          s: 1.0,
          bras: (t) =>
            14 +
            120 * saute(t) +
            30 * Math.sin(t * 26) * saute(t) +
            (fin(t) ? 110 * bump(t, tBulle - 0.6, FINZ + 2) : 0),
          peur: (t) => saute(t) > 0.4,
        });
        // le bonnet d'aviateur et les lunettes
        P({
          pts: [
            [nx - 70, ny - 168],
            [nx - 62, ny - 216],
            [nx - 30, ny - 240],
            [nx + 30, ny - 240],
            [nx + 62, ny - 216],
            [nx + 70, ny - 168],
            [nx + 52, ny - 196],
            [nx - 52, ny - 196],
          ],
          smooth: true,
          fill: "#6a4a3a",
          stock: "sugar",
          lift: 9,
          jmp: 0,
        });
        for (const d of [-1, 1]) {
          P({
            pts: oval(nx + d * 26, ny - 204, 22, 18, 14),
            smooth: true,
            fill: "#bfe3ff",
            stock: "none",
            lift: 10,
            jmp: 0,
          });
          P({
            pts: anneau(nx + d * 26, ny - 204, 22, 6),
            fill: "#e2a93b",
            stock: "none",
            lift: 11,
            jmp: 0,
          });
        }
        // l'écharpe, qui flotte
        P({
          pts: rrect(nx - 56, ny - 132, 112, 26, 12),
          fill: "#d9342b",
          stock: "sugar",
          lift: 9,
          jmp: 0,
        });
        P({
          pts: [
            [nx - 40, ny - 126],
            [nx - 140, ny - 150],
            [nx - 150, ny - 120],
            [nx - 44, ny - 104],
          ],
          smooth: true,
          fill: "#d9342b",
          stock: "sugar",
          lift: 8,
          jmp: 0,
          pivot: [nx - 40, ny - 116],
          flow: true,
          anim: (t) => ({ r: 10 * Math.sin(t * 4.2), sy: 1 + 0.2 * Math.sin(t * 6) }),
        });
      },
    );
    // sa petite valise
    P({
      layer: "mid",
      pts: rrect(nx + 110, ny - 96, 130, 96, 14),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      over: (w, h) => `<rect x="0" y="${h * 0.42}" width="${w}" height="10" fill="#f2b134"/>`,
    });
    P({
      layer: "mid",
      pts: anneau(nx + 175, ny - 100, 20, 7),
      fill: "#2a2c33",
      stock: "none",
      lift: 6,
      jmp: 0,
    });
  }
  // --- à la fin : les bulles de savon ---
  for (let i = 0; i < 9; i++) {
    const ts = tBulle - 0.7 + i * 0.32;
    bulleSavon(0, 0, 34 + ((i * 37) % 60), {
      layer: i % 3 ? "world" : "front",
      pivot: [0, 0],
      flow: true,
      show: (t) => t > ts,
      anim: (t) => {
        const d = t - ts;
        return {
          x: 1700 - 150 * d - 60 * (i % 4) + 50 * Math.sin(d * 1.3 + i),
          y: 760 - 90 * d - (i % 3) * 40 + 30 * Math.sin(d * 2 + i * 2),
          s: Math.min(1, d * 3) * (1 + 0.04 * Math.sin(d * 7)),
        };
      },
    });
  }
  // la grosse bulle, qui passe tout près
  bulleSavon(0, 0, 210, {
    layer: "front",
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tMaxZ - 0.4,
    anim: (t) => {
      const d = t - tMaxZ + 0.4;
      return {
        x: 2100 - 190 * d,
        y: 640 - 46 * d + 30 * Math.sin(d * 1.4),
        s: 1 + 0.03 * Math.sin(d * 6),
      };
    },
  });
  letters("À BIENTÔT !", 700, 96, { layer: "fixed", size: 86, tin: FINZ + 0.25, tout: END + 1 });
  sfx(0.36, "tic", 0.5);
  sfx(tEnvol, "whoosh", 0.45);
  sfx(tEnvol + 0.1, "vent", 0.4);
  sfx(tFacile + 0.3, "vent", 0.4);
  sfx(tBulle - 0.5, "bulles", 0.4);
  sfx(FINZ + 0.25, "chime", 0.35);
  const { HX, HY } = FILK;
  S.cam = (t) =>
    t < 9
      ? camKeys([
          [0, { x: HX + 40, y: HY - 110, z: 1.7 }],
          [0.9, { x: HX + 10, y: HY - 90, z: 1.6 }, "out"],
          [tFil + 0.5, { x: 1080, y: 400, z: 1.12 }, "io"],
          [tAtt + 0.4, { x: 700, y: 480, z: 1.42 }, "io"],
          [tOu, { x: 720, y: 500, z: 1.46 }, "lin"],
          [tEnvol + 0.1, { x: 1000, y: 500, z: 1.0 }, "io"],
          [G0, { x: 1100, y: 470, z: 1.05 }, "lin"],
        ])(t)
      : t < 60
        ? camKeys([
            [B0, { x: 1160, y: 470, z: 1.0 }],
            [tAfr - 0.4, { x: 1100, y: 480, z: 1.04 }, "lin"],
            [tAfr + 0.2, { x: 720, y: 520, z: 1.5 }, "io"],
            [tAvis - 0.2, { x: 730, y: 524, z: 1.54 }, "lin"],
            [tAvis + 0.7, { x: HX + 20, y: HY - 80, z: 2.3 }, "io"],
            [tLeFroid + 0.6, { x: HX + 26, y: HY - 84, z: 2.5 }, "lin"],
            [tPlumes, { x: HX + 20, y: HY - 80, z: 2.9 }, "io"],
            [COUPE.PRE1 + 0.2, { x: HX + 20, y: HY - 78, z: 3.1 }, "lin"],
          ])(t)
        : camKeys([
            [Z0, { x: 1000, y: 500, z: 1.1 }],
            [tBulle - 0.3, { x: 1040, y: 500, z: 1.05 }, "lin"],
            [tMaxZ, { x: 1300, y: 560, z: 1.3 }, "io"],
            [FINZ, { x: 1200, y: 540, z: 1.16 }, "lin"],
            [END, { x: 1060, y: 520, z: 1.0 }, "io"],
          ])(t);
  S.jump = jumpAt([
    [0.38, 0.35],
    [tEnvol + 0.08, 0.6],
  ]);
  S.ones = (t) =>
    t < 1 ||
    (t > tAtt - 0.2 && t < tAtt + 0.9) ||
    (t > tEnvol - 0.4 && t < 9) ||
    (t > tFacile && t < tLeFroid + 1) ||
    (t > tDoud - 0.3 && t < tDoud + 0.5);
}
