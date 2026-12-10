/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : la peau en coupe, autour de la coupure. La fuite du petit tuyau, les plaquettes (avec leurs casques de
// chantier) qui bouchent le trou, les fils qui tissent le filet, le caillot, la croûte ; puis les microbes avalés par
// les globules blancs, les cellules de la peau qui referment la brèche, et la croûte qui tombe toute seule.
const PEAU = "#f2c9a0",
  SANG = "#d9482f",
  CHAIR = "#f7b3a2",
  AIR = "#cfe9e4";
{
  const S = set("B", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const B0 = T("b"),
    tTuyaux = cue("b-1", "tuyaux"),
    tCoupe = cue("b-1", "coupé"),
    tFuite = cue("b-1", "fuite"),
    B2 = cue("b-2"),
    tResserre = cue("b-2", "resserre"),
    tOuvrieres = cue("b-2", "ouvrières"),
    tPlaquettes = cue("b-2", "plaquettes"),
    tCollent = cue("b-2", "collent"),
    tBouchent = cue("b-2", "bouchent"),
    B3 = cue("b-3"),
    tPlombiers = cue("b-3", "plombiers"),
    C0 = T("c"),
    tFils = cue("c-1", "fils"),
    tFilet = cue("c-1", "filet"),
    tGlobules = cue("c-1", "globules"),
    tCoinces = cue("c-1", "coincés"),
    tCaillot = cue("c-1", "caillot"),
    C2 = cue("c-2"),
    tSechant = cue("c-2", "séchant"),
    tDurcit = cue("c-2", "durcit"),
    tCroute = cue("c-2", "croûte"),
    tPansement = cue("c-2", "pansement"),
    D0 = T("d"),
    tMicrobes = cue("d-1", "microbes"),
    D2 = cue("d-2"),
    tBlancs = cue("d-2", "blancs"),
    tAvalent = cue("d-2", "avalent"),
    tRouge = cue("d-2", "rouge"),
    tChaude = cue("d-2", "chaude"),
    D3 = cue("d-3"),
    tBeurk = cue("d-3", "beurk"),
    E0 = T("e"),
    tSous = cue("e-1", "sous"),
    tMultiplient = cue("e-1", "multiplient"),
    tAvancent = cue("e-1", "avancent"),
    tMilieu = cue("e-1", "milieu"),
    E2 = cue("e-2") - 0.25,
    E4 = cue("e-4") - 0.25,
    tSemaine = cue("e-4", "semaine"),
    tPrete = cue("e-4", "prête"),
    tTombe = cue("e-4", "tombe"),
    E5 = cue("e-5") - 0.2;
  const TOP = 330, // la surface de la peau
    DERM = 440, // sous l'épiderme
    VY = 585, // le petit tuyau coupé
    MY = 840; // le gros tuyau, plus profond
  // la brèche : une entaille en V arrondi
  const WEDGE = [
    [872, TOP - 4],
    [1048, TOP - 4],
    [1004, 646],
    [960, 672],
    [916, 646],
  ];
  const halfW = (y) => lerp(88, 44, clamp((y - TOP) / (646 - TOP))); // demi-largeur de la brèche à la hauteur y
  const tPlug = tBouchent + 0.3; // le trou est bouché : la fuite s'arrête
  const leak = (t) =>
    t < B0 ? 0 : (1 - 0.5 * E(t, tResserre, tResserre + 0.8)) * (1 - E(t, tPlug - 0.5, tPlug));
  const clot = (t) => E(t, tCoinces, tCaillot + 0.6);
  const scab = (t) => E(t, tSechant, tCroute + 0.2);
  const heal = (t) => E(t, tSous, tMilieu + 0.6); // les cellules de la peau referment la brèche
  const tFall = tTombe + 0.15;
  S.ones = (t) =>
    (t > B2 - 0.1 && t < B2 + 0.6) ||
    (t > tFall - 0.1 && t < tFall + 0.9) ||
    (t > tAvalent - 0.2 && t < tAvalent + 1.6);
  S.jump = jumpAt([[B2 + 0.25, 0.5]]);
  sfx(B0 + 0.2, "goutte", 0.5);
  sfx(tFuite, "goutte", 0.5);
  sfx(B2 + 0.2, "zap", 0.35);
  sfx(tResserre, "gonfle", 0.35);
  sfx(tPlaquettes, "bulles", 0.4);
  for (let i = 0; i < 5; i++) sfx(tCollent + i * 0.3, "tic", 0.45);
  sfx(tPlug, "pop-gros", 0.5);
  sfx(tCaillot, "pop", 0.5);
  sfx(tDurcit, "craque", 0.35);
  sfx(tCroute, "chime", 0.4);
  sfx(tAvalent, "pop", 0.6);
  sfx(tAvalent + 0.6, "pop", 0.6);
  sfx(tAvalent + 1.2, "pop", 0.6);
  sfx(tBeurk - 0.2, "bulles", 0.4);
  sfx(tMultiplient, "compteur", 0.3);
  sfx(tFall, "pop", 0.6);
  sfx(tFall + 0.6, "chime", 0.45);
  S.cam = camKeys([
    [B0, { x: 960, y: 600, z: 1.0 }, "hold"],
    [tTuyaux, { x: 960, y: 640, z: 1.08 }, "lin"],
    [tCoupe - 0.3, { x: 960, y: 650, z: 1.12 }, "lin"],
    [tCoupe + 0.5, { x: 960, y: 500, z: 1.7 }],
    [B2, { x: 962, y: 496, z: 1.78 }, "lin"],
    [tResserre + 0.4, { x: 900, y: 580, z: 2.3 }],
    [tOuvrieres, { x: 896, y: 582, z: 2.36 }, "lin"],
    [tPlaquettes + 0.3, { x: 800, y: 585, z: 2.5 }],
    [tCollent, { x: 940, y: 588, z: 2.9 }],
    [B3, { x: 955, y: 590, z: 3.1 }, "lin"],
    [C0, { x: 960, y: 590, z: 3.3 }, "lin"],
    [C0 + 0.8, { x: 960, y: 500, z: 1.9 }],
    [tFilet, { x: 960, y: 496, z: 2.0 }, "lin"],
    [tCaillot + 0.3, { x: 960, y: 480, z: 1.7 }],
    [C2, { x: 960, y: 474, z: 1.74 }, "lin"],
    [tDurcit, { x: 965, y: 360, z: 2.1 }],
    [tPansement, { x: 1010, y: 320, z: 2.2 }],
    [D0, { x: 1016, y: 316, z: 2.26 }, "lin"],
    // d : les microbes et les globules blancs
    [D0 + 0.7, { x: 960, y: 500, z: 1.5 }],
    [D2, { x: 960, y: 510, z: 1.56 }, "lin"],
    [tBlancs + 0.4, { x: 960, y: 640, z: 1.3 }],
    [tAvalent, { x: 960, y: 560, z: 1.5 }],
    [tRouge, { x: 960, y: 556, z: 1.56 }, "lin"],
    [tChaude, { x: 960, y: 430, z: 1.25 }],
    [D3, { x: 960, y: 436, z: 1.3 }, "lin"],
    [D3 + 0.6, { x: 800, y: 520, z: 2.3 }],
    [E0, { x: 804, y: 518, z: 2.4 }, "lin"],
    // e-1 : la peau repousse sous la croûte
    [E0 + 0.7, { x: 960, y: 480, z: 1.9 }],
    [tMultiplient, { x: 960, y: 486, z: 2.0 }, "lin"],
    [tMilieu, { x: 960, y: 470, z: 2.4 }],
    [E2, { x: 960, y: 466, z: 2.5 }, "lin"],
    // e-4 : une semaine après, la croûte tombe
    [E4, { x: 960, y: 420, z: 1.5 }, "hold"],
    [tPrete, { x: 960, y: 410, z: 1.6 }, "lin"],
    [tTombe, { x: 980, y: 350, z: 1.9 }],
    [E5, { x: 986, y: 346, z: 2.0 }, "lin"],
  ]);
  // --- l'air, au-dessus de la peau ---
  P({
    layer: "board",
    pts: rect(-800, -700, 3520, 2600),
    fill: AIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.18),
  });
  // --- la peau : l'épiderme (clair), le derme (rose) ---
  P({
    pts: rect(-800, DERM - 6, 3520, 1500),
    fill: CHAIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-800, 2720, TOP, DERM + 4, 5, 3, 160),
    fill: PEAU,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 60 },
        (_, i) =>
          `<rect x="${i * 60 + (i % 2) * 8}" y="26" width="4" height="${h}" fill="#e3b489" opacity=".6"/>`,
      ).join("") + `<rect x="0" y="0" width="${w}" height="16" fill="#e3b489"/>`,
  });
  // le halo rouge : la peau devient rouge et chaude autour de la plaie
  P({
    pts: oval(960, 470, 330, 210, 26).map(([x, y]) => [x, Math.max(y, TOP + 8)]),
    fill: "#e4572e",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tRouge - 0.4 && t < E5,
    anim: (t) => ({
      a:
        0.34 *
        E(t, tRouge - 0.4, tRouge + 0.4) *
        (1 - 0.75 * heal(t)) *
        (0.85 + 0.15 * Math.sin(t * 4)),
    }),
  });
  // --- le gros tuyau, en profondeur, et le sang qui y circule ---
  const MAIN = curve(
    [
      [-800, MY + 10],
      [300, MY],
      [960, MY - 14],
      [1620, MY],
      [2720, MY + 10],
    ],
    10,
  );
  P({ pts: strip(MAIN, 120), fill: SANG, stock: "sugar", lift: 2, jmp: 0, res: 1 });
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 22, 17, 12),
      smooth: true,
      fill: "#f08a78",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 0.07 + i / 16) % 1) + 1) % 1,
          p = along(MAIN, u);
        return { x: p[0], y: p[1] + 26 * Math.sin(i * 2.4), r: 40 * Math.sin(t + i) };
      },
      over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="9" ry="6" fill="#d9644f"/>`,
    });
  // --- le petit tuyau : la page l'a coupé en deux ---
  const squeezeK = (t) => E(t, tResserre, tResserre + 0.7) * (1 - E(t, tMilieu, tMilieu + 0.8));
  [-1, 1].forEach((k) => {
    const c = curve(
      k < 0
        ? [
            [-800, VY + 40],
            [300, VY + 6],
            [700, VY],
            [960 - halfW(VY) + 4, VY],
          ]
        : [
            [960 + halfW(VY) - 4, VY],
            [1220, VY],
            [1620, VY + 6],
            [2720, VY + 40],
          ],
      8,
    );
    P({ pts: strip(c, 50), fill: SANG, stock: "sugar", lift: 2, jmp: 0, res: 1 });
    // les petits muscles qui resserrent le tuyau près de la coupure
    [150, 260].forEach((dx, i) =>
      [-1, 1].forEach((d) =>
        P({
          pts: rrect(960 + k * dx - 8, VY + d * 26 - 10, 16, 20, 7),
          fill: "#8f2a1c",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          flow: true,
          show: (t) => t > tResserre - 0.2 && t < tMilieu + 1,
          anim: (t) => ({
            y: -d * 12 * squeezeK(t),
            a: E(t, tResserre - 0.2, tResserre) * (1 - E(t, tMilieu, tMilieu + 0.8)),
          }),
        }),
      ),
    );
  });
  // le sang qui circule dans le petit tuyau, et celui qui fuit par la brèche
  const FEED = [
    [300, VY + 6],
    [700, VY],
    [960 - halfW(VY) - 6, VY],
  ];
  const OUT = curve(
    [
      [960 - halfW(VY) - 6, VY],
      [935, VY - 30],
      [950, 470],
      [965, 380],
      [985, TOP - 30],
      [1060, TOP - 46],
      [1130, TOP - 16],
    ],
    8,
  );
  // la brèche (l'air), puis le sang qui la remplit, puis le caillot
  P({ pts: WEDGE, fill: AIR, stock: "sugar", lift: 0, jmp: 0 });
  P({
    pts: WEDGE,
    fill: "#c23a2a",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ a: 0.95 * E(t, B0 - 0.5, B0 + 0.4) }),
  });
  for (let i = 0; i < 12; i++)
    P({
      pts: oval(0, 0, 15, 12, 12),
      smooth: true,
      fill: "#f08a78",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t < tPlug + 0.3 && (i % 2 === 0 || leak(t) > 0.7),
      anim: (t) => {
        const u = (((t * 0.32 + i / 12) % 1) + 1) % 1;
        const p = u < 0.4 ? along(FEED, u / 0.4) : along(OUT, (u - 0.4) / 0.6);
        return {
          x: p[0],
          y: p[1],
          a: leak(t) > 0.02 ? Math.min(1, (1 - u) * 6) : 0,
          s: 0.8 + 0.4 * leak(t),
        };
      },
      over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="6" ry="4" fill="#d9644f"/>`,
    });
  P({
    pts: WEDGE,
    fill: "#a52a1e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => clot(t) > 0.02,
    anim: (t) => ({ a: clot(t) }),
  });
  // la chair réparée, à la fin
  P({
    pts: WEDGE,
    fill: CHAIR,
    stock: "sugar",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => heal(t) > 0.02,
    anim: (t) => ({ a: heal(t) }),
  });
  // la flaque de sang sur la peau
  P({
    pts: blob(1120, TOP - 8, 110, 26, 10, 3, 0.12),
    smooth: true,
    fill: SANG,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [1020, TOP],
    flow: true,
    show: (t) => t < tFall,
    anim: (t) => ({
      sx: 0.3 + 0.7 * E(t, B0, tPlug),
      sy: 0.5 + 0.5 * E(t, B0, tPlug),
      a: 1 - 0.5 * scab(t),
    }),
  });
  // --- les globules rouges coincés dans le filet ---
  for (let i = 0; i < 13; i++) {
    const y = 400 + ((i * 53) % 230),
      x = 960 + (rnd(i * 3 + 2) - 0.5) * 2 * (halfW(y) - 22);
    P({
      pts: oval(x, y, 15, 12, 12),
      smooth: true,
      fill: "#f08a78",
      lift: 1,
      jmp: 0,
      rot: i * 40,
      tin: tGlobules - 0.1 + i * 0.09,
      from: [0, -80, 60],
      snd: false,
      show: (t) => heal(t) < 0.9,
      over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="6" ry="4" fill="#d9644f"/>`,
    });
  }
  // --- les plaquettes : de petites ouvrières casquées qui arrivent par le tuyau et bouchent le trou ---
  const NP = 12;
  for (let i = 0; i < NP; i++) {
    const row = i % 3,
      col = Math.floor(i / 3),
      ty = VY - 24 + row * 24,
      tx = 960 - halfW(ty) + 16 + (col + 0.3 * (row % 2)) * ((2 * halfW(ty) - 40) / 3),
      side = i % 2 ? 1 : -1,
      t0 = tOuvrieres - 0.2 + i * 0.3;
    P({
      pts: oval(0, 0, 13, 11, 12),
      smooth: true,
      fill: "#fbf3dc",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      res: 3,
      flow: true,
      show: (t) => t > t0 && heal(t) < 0.6,
      anim: (t) => {
        const u = EASES.out(lin(t, t0, t0 + 1.5)),
          x0 = 960 + side * 760,
          stuck = E(t, tCollent, tCollent + 0.8);
        return {
          x: lerp(x0, tx, u) + (1 - stuck) * 5 * Math.sin(t * 7 + i),
          y:
            lerp(VY + 10 * Math.sin(i), ty, u) +
            (1 - u) * 14 * Math.sin(t * 5 + i) +
            (1 - stuck) * 3 * Math.cos(t * 6 + i),
          r: (1 - stuck) * 20 * Math.sin(t * 3 + i),
          s: 1 + 0.25 * Math.max(0, wob(t, tCollent + (i % 5) * 0.3, 3, 6)),
        };
      },
      // le casque de chantier (orange) et deux petits yeux
      over: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.46}q${w * 0.36} ${-h * 0.62} ${w * 0.72} 0z" fill="#f2812e"/><rect x="${w * 0.08}" y="${h * 0.42}" width="${w * 0.84}" height="${h * 0.12}" rx="1.5" fill="#d9622a"/><circle cx="${w * 0.38}" cy="${h * 0.68}" r="1.6" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.68}" r="1.6" fill="${INK}"/>`,
    });
  }
  // la clé à molette de la plombière (pour la blague de Zoé)
  P({
    pts: rect(984, VY - 56, 9, 30),
    fill: "#8b95a6",
    lift: 4,
    jmp: 0,
    res: 3,
    pivot: [988, VY - 26],
    tin: tPlombiers - 0.1,
    tout: C0 + 0.6,
    from: [0, -30, -60],
    snd: "tic",
    flow: true,
    anim: (t) => ({ r: 24 * Math.sin(t * 9) }),
    over: (w, h) => `<rect x="-3" y="0" width="${w + 6}" height="9" rx="2" fill="#8b95a6"/>`,
  });
  // --- les fils (la fibrine) qui tissent le filet ---
  const NET = [
    [0.08, 0.3, 0.92, 0.42],
    [0.92, 0.16, 0.1, 0.52],
    [0.1, 0.56, 0.9, 0.66],
    [0.9, 0.44, 0.12, 0.78],
    [0.14, 0.84, 0.86, 0.9],
    [0.3, 0.12, 0.42, 0.96],
    [0.7, 0.1, 0.56, 0.98],
    [0.86, 0.72, 0.2, 0.98],
    [0.5, 0.08, 0.52, 0.96],
  ];
  NET.forEach(([u1, v1, u2, v2], i) => {
    const y1 = lerp(TOP + 20, 660, v1),
      y2 = lerp(TOP + 20, 660, v2),
      x1 = 960 + (u1 - 0.5) * 2 * (halfW(y1) - 4),
      x2 = 960 + (u2 - 0.5) * 2 * (halfW(y2) - 4),
      t0 = tFils - 0.2 + (i * (tFilet - tFils + 0.6)) / NET.length;
    P({
      pts: strip(
        [
          [x1, y1],
          [x2, y2],
        ],
        7,
      ),
      fill: "#fbf3dc",
      lift: 2,
      jmp: 0,
      pad: 6,
      pivot: [x1, y1],
      flow: true,
      show: (t) => t > t0 && heal(t) < 0.75,
      anim: (t) => ({ s: Math.max(0.02, EASES.out(lin(t, t0, t0 + 0.4))) }),
    });
  });
  // --- la peau neuve : des cellules qui avancent des deux bords et se rejoignent au milieu ---
  for (let r = 0; r < 7; r++) {
    const y = 650 - r * 46,
      hw = halfW(y - 23),
      n = Math.max(1, Math.round((2 * hw) / 44)),
      cw = (2 * hw) / n;
    for (let c = 0; c < n; c++) {
      const edge = Math.min(c, n - 1 - c), // 0 = contre le bord
        t0 = lerp(tSous, tMilieu - 0.2, (edge / Math.max(1, (n - 1) / 2)) * 0.8 + (r / 7) * 0.2);
      P({
        pts: rrect(960 - hw + c * cw + 2, y - 44, cw - 4, 42, 10),
        fill: r >= 6 ? "#f6d2b0" : r >= 5 ? "#f7c0a4" : "#f9bfb0",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        flow: true,
        show: (t) => t > t0,
        anim: (t) => ({ s: EASES.back(lin(t, t0, t0 + 0.35)) }),
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="5" fill="#e79a86" opacity=".8"/>`,
      });
    }
  }
  // le petit tuyau se ressoude
  P({
    pts: rect(960 - halfW(VY) - 2, VY - 25, 2 * halfW(VY) + 4, 50),
    fill: SANG,
    stock: "sugar",
    lift: 1,
    jmp: 0,
    pivot: [960 - halfW(VY), VY],
    flow: true,
    show: (t) => t > tMilieu - 0.2,
    anim: (t) => ({ sx: Math.max(0.02, E(t, tMilieu - 0.2, tMilieu + 0.6)) }),
  });
  // --- les microbes entrés par le trou, et les globules blancs qui les avalent ---
  const GERMS = [
    [800, 500, 0],
    [1110, 470, 1],
    [760, 620, 2],
    [1150, 600, 0],
    [860, 400, 1],
    [1080, 380, 2],
  ];
  const eatT = (g) => tAvalent + (g % 3) * 0.6 + (g > 2 ? 0.3 : 0);
  GERMS.forEach(([x, y], g) =>
    P({
      pts: starPts(x, y, 30, 20, 9, g),
      smooth: true,
      fill: g % 2 ? "#6fae3a" : "#4f9a3a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      tin: tMicrobes - 0.3 + g * 0.1,
      from: [0, -120, 40],
      snd: g ? false : "pop",
      flow: true,
      show: (t) => t < eatT(g) + 0.12,
      anim: (t) => ({
        r: 14 * Math.sin(t * 5 + g),
        x: 6 * Math.sin(t * 3 + g * 2),
        s: 1 - EASES.in(lin(t, eatT(g) - 0.08, eatT(g) + 0.12)),
      }),
      over: (w, h) =>
        `<circle cx="${w * 0.38}" cy="${h * 0.45}" r="5" fill="#fff"/><circle cx="${w * 0.62}" cy="${h * 0.45}" r="5" fill="#fff"/><circle cx="${w * 0.4}" cy="${h * 0.46}" r="2.4" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.46}" r="2.4" fill="${INK}"/><path d="M${w * 0.3} ${h * 0.34}l${w * 0.14} ${h * 0.06}M${w * 0.7} ${h * 0.34}l${-w * 0.14} ${h * 0.06}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${w * 0.38} ${h * 0.68}q${w * 0.12} ${-h * 0.1} ${w * 0.24} 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    }),
  );
  // trois globules blancs : chacun sort du gros tuyau, puis va avaler deux microbes
  [
    [0, 3, 700],
    [1, 4, 1230],
    [2, 5, 960],
  ].forEach(([g1, g2, x0], w) => {
    const tOutV = tBlancs - 0.2 + w * 0.2,
      a = GERMS[g1],
      b = GERMS[g2];
    const pos = (t) => {
      if (t < eatT(g1)) {
        const u = EASES.io(lin(t, tOutV, eatT(g1)));
        return [lerp(x0, a[0], u), lerp(MY - 30, a[1], u)];
      }
      if (t < eatT(g2)) {
        const u = EASES.io(lin(t, eatT(g1), eatT(g2)));
        return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
      }
      const u = EASES.io(lin(t, eatT(g2) + 0.4, eatT(g2) + 2.2));
      return [lerp(b[0], b[0] + (w - 1) * 40, u), lerp(b[1], b[1] + 60, u)];
    };
    const open = (t) => {
      const d = Math.min(Math.abs(t - eatT(g1) + 0.12), Math.abs(t - eatT(g2) + 0.12));
      return d < 0.2;
    };
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: (t) => t > tOutV && t < E4 - 0.2,
        anim: (t) => {
          const [x, y] = pos(t);
          return {
            x,
            y: y + 4 * Math.sin(t * 3 + w),
            s:
              Math.min(1, (t - tOutV) * 3) *
              (1 +
                0.16 * Math.max(0, wob(t, eatT(g1), 3, 5)) +
                0.16 * Math.max(0, wob(t, eatT(g2), 3, 5))) *
              (1 - 0.3 * heal(t)),
            a: 1 - E(t, tMultiplient, tMilieu),
          };
        },
      },
      () => {
        P({
          pts: blob(0, 0, 60, 54, 11, w + 3, 0.1),
          smooth: true,
          fill: "#fbfdff",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          flow: true,
          anim: (t) => ({ r: 6 * Math.sin(t * 2 + w), sx: 1 + 0.05 * Math.sin(t * 4 + w) }),
        });
        P({
          pts: blob(4, 4, 22, 18, 8, w + 9, 0.2),
          smooth: true,
          fill: "#b9a7e6",
          lift: 0,
          jmp: 0,
        });
        [-1, 1].forEach((d) =>
          P({ pts: oval(d * 20, -20, 9, 10, 10), smooth: true, fill: INK, lift: 0, jmp: 0 }),
        );
        // la bouche : fermée (un sourire), ou grande ouverte quand il avale
        P({
          pts: rect(-20, 14, 40, 14),
          fill: "none",
          lift: 0,
          jmp: 0,
          pad: 6,
          show: (t) => !open(t),
          free: `<path d="M-18 16q18 16 36 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
        P({
          pts: oval(0, 22, 26, 22, 14),
          smooth: true,
          fill: "#5a2a3a",
          lift: 0,
          jmp: 0,
          show: open,
        });
      },
    );
  });
  // la chaleur au-dessus de la plaie
  for (let i = 0; i < 4; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [14, -26],
          [-14, -52],
          [0, -78],
        ],
        12,
      ),
      fill: "#ff8a1f",
      lift: 4,
      jmp: 0,
      flow: true,
      show: (t) => t > tChaude - 0.4 && heal(t) < 0.5,
      anim: (t) => {
        const u = (((t * 0.5 + i * 0.25) % 1) + 1) % 1;
        return {
          x: 800 + i * 110,
          y: TOP - 40 - 130 * u,
          a: Math.sin(u * Math.PI) * E(t, tChaude - 0.4, tChaude) * (1 - heal(t) * 2),
          s: 0.8 + 0.4 * u,
        };
      },
    });
  // la peau neuve, toute rose, là où était la croûte
  P({
    pts: rrect(872, TOP - 6, 176, 22, 10),
    fill: "#f7b9a6",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    show: (t) => t > tMilieu,
  });
  // --- la croûte : le dessus du caillot sèche et durcit ---
  const crust = [];
  for (let i = 0; i <= 10; i++)
    crust.push([858 + i * 20.4, TOP - 22 - 10 * Math.sin((i / 10) * Math.PI) - (i % 2) * 6]);
  crust.push([1052, TOP + 30], [1010, TOP + 52], [910, TOP + 52], [868, TOP + 30]);
  P({
    pts: crust,
    smooth: true,
    fill: "#8a4a2a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    res: 3,
    pivot: [1052, TOP],
    flow: true,
    show: (t) => scab(t) > 0.02 && t < tFall + 1.3,
    anim: (t) => {
      const u = t - tFall;
      return u < 0
        ? {
            a: scab(t),
            s: 1 + 0.12 * Math.max(0, wob(t, tCroute, 3, 5)),
            r: -3 * E(t, tFall - 0.8, tFall) * Math.abs(Math.sin(t * 9)),
          }
        : { x: 220 * u, y: -520 * u + 1100 * u * u, r: 300 * u };
    },
    over: (w, h) =>
      `<path d="M30 30l26 14l-10 20M${w - 60} 26l-22 18l12 16M${w / 2} 20l6 30" stroke="#6b3418" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  });
  // le vrai pansement, pour comparer
  group(
    {
      pivot: [1250, 230],
      flow: true,
      show: (t) => t > tPansement - 0.2 && t < D0 + 0.4,
      anim: (t) => ({
        s: EASES.back(lin(t, tPansement - 0.15, tPansement + 0.2)) * (1 - E(t, D0, D0 + 0.4)),
        r: -14 + 3 * Math.sin(t * 3),
      }),
    },
    () => {
      P({ pts: rrect(1130, 198, 240, 64, 30), fill: "#f2c9a0", stock: "sugar", lift: 8, jmp: 0 });
      P({ pts: rrect(1212, 204, 76, 52, 8), fill: "#fbf8f0", stock: "fine", lift: 2, jmp: 0 });
    },
  );
  // --- le calendrier : jour 1… jour 7 ---
  const day = (t) => (t < E4 ? 2 : 2 + Math.round(5 * E(t, tSemaine - 0.4, tPrete - 0.2)));
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1520, 70, 300, 60, 12),
    fill: "#d9482f",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: E4 + 0.1,
    tout: E5 - 0.25,
    from: [360, 0, 4],
    to: [400, 0, 4],
    snd: "pop",
  });
  for (let d = 2; d <= 7; d++)
    P({
      layer: "fixed",
      res: 1,
      pts: rrect(1520, 120, 300, 170, 14),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 9,
      jmp: 0,
      tin: E4 + 0.1,
      tout: E5 - 0.25,
      from: [360, 0, 4],
      to: [400, 0, 4],
      snd: false,
      show: (t) => day(t) === d,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="${INK}">jour ${d}</text>`,
    });
  label(110, 930, "une fuite dans un tout petit tuyau", {
    tin: tFuite - 0.2,
    tout: B2 + 0.2,
    fs: 54,
  });
  label(110, 930, "les plaquettes bouchent le trou", {
    tin: tCollent + 0.3,
    tout: C0 - 0.1,
    fs: 54,
  });
  label(110, 930, "le filet retient les globules rouges : le caillot", {
    tin: tCoinces + 0.2,
    tout: C2 + 0.2,
    fs: 50,
  });
  label(110, 930, "la croûte : le pansement du corps", {
    tin: tCroute + 0.2,
    tout: D0 - 0.1,
    fs: 54,
  });
  label(110, 930, "les globules blancs avalent les microbes", {
    tin: tAvalent + 0.3,
    tout: tRouge + 0.3,
    fs: 52,
  });
  label(110, 930, "rouge et chaud autour : c'est normal", {
    tin: tChaude - 0.1,
    tout: D3 + 0.9,
    fs: 52,
  });
  label(110, 930, "sous la croûte, la peau repousse", {
    tin: tMultiplient + 0.2,
    tout: E2 - 0.2,
    fs: 54,
  });
  label(110, 930, "la croûte tombe toute seule", { tin: tTombe + 0.5, tout: E5 - 0.3, fs: 54 });
}
