/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : en pleine mer, la houle passe sous un canard en plastique. Il monte, il descend, il fait un petit rond… et il
// reste sur place : l'eau ne voyage presque pas, c'est la forme de la vague qui avance.
// Décor O : la ola dans un stade (les gens se lèvent et se rassoient, c'est la vague qui fait le tour).
{
  const S = set("C", [
    ["board", 0.8],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const C0 = T("c"),
    tTempete = cue("c-1", "tempête"),
    tPieds = cue("c-1", "pieds"),
    C2 = cue("c-2"),
    tPiege = cue("c-2", "piège"),
    tVoyage = cue("c-2", "voyage"),
    tCanard = cue("c-2", "canard"),
    tPasse = cue("c-2", "passe"),
    tMonte = cue("c-2", "monte"),
    tDescend = cue("c-2", "descend"),
    tRond = cue("c-2", "rond"),
    tPlace = cue("c-2", "place"),
    O0 = cue("c-3") - 0.25;
  const SEA = 560,
    A = 62, // la hauteur de la houle
    LAM = 520, // sa longueur
    SPD = 230, // sa vitesse (px/s)
    K = TAU / LAM;
  const ph = (x, t) => K * (x - SPD * t); // la phase de la vague en x à l'instant t
  const surf = (x, t) => SEA - A * Math.cos(ph(x, t)); // la surface (crête quand la phase vaut 0)
  // une particule d'eau (ou le canard) : elle tourne en rond, de moins en moins large en profondeur
  const orbit = (x0, depth, t) => {
    const r = A * Math.exp(-depth / 190),
      p = ph(x0, t);
    return [x0 - r * Math.sin(p), SEA + depth - r * Math.cos(p)];
  };
  const DX = 960; // le canard
  sfx(C0 + 0.2, "vent", 0.2);
  sfx(tTempete, "goutte", 0.5);
  sfx(tPiege - 0.3, "pop", 0.6);
  sfx(tCanard - 0.2, "pop", 0.5);
  sfx(tRond, "tic", 0.6);
  sfx(tPlace, "chime", 0.4);
  S.cam = camKeys([
    [C0, { x: 800, y: 520, z: 1.0 }, "hold"],
    [tPieds, { x: 1200, y: 520, z: 1.05 }, "lin"],
    [tPiege, { x: 1250, y: 520, z: 1.1 }, "lin"],
    [tVoyage + 0.3, { x: 960, y: 560, z: 1.0 }],
    [tCanard, { x: 960, y: 500, z: 1.3 }],
    [tMonte, { x: 960, y: 480, z: 1.5 }, "lin"],
    [tRond - 0.3, { x: 960, y: 500, z: 1.7 }],
    [tPlace, { x: 960, y: 520, z: 1.4 }],
    [O0, { x: 960, y: 524, z: 1.46 }, "lin"],
  ]);
  // --- le ciel et l'horizon ---
  P({
    layer: "board",
    pts: rect(-900, -700, 4200, 2600),
    fill: "#bfe3f7",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  cloud(400, 140, 300, { layer: "board", drift: 9, wrap: 2800, seed: 4, jmp: 0 });
  cloud(1400, 90, 260, { layer: "board", drift: 6, wrap: 2800, seed: 8, jmp: 0 });
  P({
    layer: "board",
    pts: band(-900, 3300, SEA - 80, 1500, 6, 3, 300),
    fill: "#6fb0e0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // --- la houle : une forme qui glisse (c'est elle qui avance, pas l'eau) ---
  const top = [];
  for (let x = -1200; x <= 3200; x += 13) top.push([x, SEA - A * Math.cos(K * x)]);
  top.push([3200, 1800], [-1200, 1800]);
  P({
    pts: top,
    fill: MER,
    stock: "sugar",
    lift: 0,
    pad: 4,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ x: (((SPD * t) % LAM) + LAM) % LAM }),
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.16}" width="${w}" height="${h}" fill="#1f5f96" opacity=".3"/>`,
  });
  // les grains d'eau : chacun tourne en rond, sur place
  for (let c = 0; c < 9; c++)
    for (let r = 0; r < 4; r++) {
      const x0 = 240 + c * 180 + (r % 2) * 90,
        depth = 70 + r * 95;
      P({
        pts: oval(0, 0, 11, 11, 10),
        smooth: true,
        fill: "#bfe6ff",
        alpha: 0.85,
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => t > tVoyage - 0.2,
        anim: (t) => {
          const [x, y] = orbit(x0, depth, t);
          return { x, y, a: E(t, tVoyage - 0.2, tVoyage + 0.4) };
        },
      });
    }
  // --- l'idée de Zoé : une goutte « de la tempête » qui voyagerait avec la vague jusqu'à la plage ---
  const tGo = tTempete - 0.4;
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tGo && t < tVoyage + 0.2,
      anim: (t) => {
        // elle reste perchée sur la même crête, qui avance
        const xc = Math.round((300 - SPD * tGo) / LAM) * LAM + SPD * t;
        return {
          x: xc,
          y: surf(xc, t) - 100,
          s: 1.9 * Math.min(1, (t - tGo) * 4) * (1 - E(t, tPiege + 0.3, tVoyage + 0.2)),
          r: 6 * Math.sin(t * 5),
        };
      },
    },
    () => {
      P({
        pts: [
          [0, -60],
          [34, 0],
          [26, 34],
          [0, 46],
          [-26, 34],
          [-34, 0],
        ],
        smooth: true,
        fill: "#8fd0f5",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.56}" r="5" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.56}" r="5" fill="${INK}"/><path d="M${w * 0.36} ${h * 0.74}q${w * 0.14} 12 ${w * 0.28} 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      });
      // sa petite valise : elle « voyage »
      P({
        pts: rrect(30, 10, 44, 34, 8),
        fill: "#c98a4a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<rect x="${w / 2 - 8}" y="-8" width="16" height="10" rx="4" fill="none" stroke="#8a5a3a" stroke-width="4"/>`,
      });
    },
  );
  verdict(1500, 300, false, {
    layer: "fixed",
    res: 1,
    r: 80,
    tin: tPiege - 0.3,
    tout: tVoyage + 0.4,
    jmp: 0,
  });
  // --- le canard en plastique ---
  // le rond qu'il décrit (pointillés) et le repère « sur place »
  P({
    pts: oval(DX, SEA - 46, A, A, 30),
    smooth: true,
    fill: "none",
    lift: 0,
    pad: 10,
    jmp: 0,
    tin: tRond - 0.3,
    from: [0, 0, 0],
    snd: false,
    free: `<circle cx="${DX}" cy="${SEA - 46}" r="${A}" fill="none" stroke="#fbf8f0" stroke-width="7" stroke-dasharray="16 12"/>`,
  });
  P({
    pts: rect(DX - 4, SEA - 300, 8, 900),
    fill: "none",
    lift: 0,
    pad: 4,
    jmp: 0,
    tin: tPlace - 0.3,
    from: [0, 0, 0],
    snd: false,
    free: `<path d="M${DX} ${SEA - 300}V${SEA + 600}" stroke="#ffd84a" stroke-width="6" stroke-dasharray="18 14" fill="none"/>`,
  });
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tCanard - 0.4,
      anim: (t) => {
        const [x, y] = orbit(DX, 0, t),
          slope = A * K * Math.sin(ph(DX, t)); // la pente de la surface, pour qu'il penche avec la vague
        return {
          x,
          y: y - 46 - 500 * (1 - EASES.out(lin(t, tCanard - 0.4, tCanard))),
          r: (Math.atan(slope) * 180) / Math.PI,
        };
      },
    },
    () => {
      P({
        pts: blob(0, 0, 80, 54, 10, 2, 0.06),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(56, -70, 44, 42, 16),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        over: (w, h) => `<circle cx="${w * 0.62}" cy="${h * 0.4}" r="7" fill="${INK}"/>`,
      });
      P({
        pts: [
          [90, -76],
          [134, -64],
          [92, -48],
        ],
        fill: "#f2812e",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: [
          [-44, -14],
          [-88, -36],
          [-68, 10],
        ],
        fill: "#f2b134",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    },
  );
  // la flèche « la vague passe »
  force(700, SEA - 230, 260, 0, "#fbf8f0", {
    tin: tPasse - 0.2,
    tout: tDescend,
    w: 40,
    snd: false,
    from: [-80, 0, 0],
    to: [200, 0, 0],
  });
  label(110, 930, "l'eau de la tempête voyage jusqu'à la plage ?", {
    tin: tPieds - 0.6,
    tout: tPiege - 0.2,
    fs: 50,
  });
  label(110, 930, "l'eau ne voyage presque pas", {
    tin: tVoyage + 0.4,
    tout: tCanard - 0.1,
    fs: 54,
  });
  label(110, 930, "il monte, il descend, il fait un petit rond…", {
    tin: tMonte,
    tout: tPlace - 0.4,
    fs: 52,
  });
  label(110, 930, "…et il reste sur place", { tin: tPlace, tout: O0 - 0.2, fs: 56 });
}
{
  const S = set("O", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const O0 = cue("c-3") - 0.25,
    tOla = cue("c-3", "ola"),
    tStade = cue("c-3", "stade"),
    tLevent = cue("c-3", "lèvent"),
    tRassoient = cue("c-3", "rassoient"),
    tVague = cue("c-3", "vague"),
    tTour = cue("c-3", "tour"),
    C4 = cue("c-4"),
    tBosse = cue("c-4", "bosse"),
    tAvance = cue("c-4", "avance"),
    D0 = T("d");
  const COLS = 15,
    ROWS = 3,
    X0 = 150,
    DXc = 116,
    SPDc = 5.2; // colonnes par seconde
  // la vague des supporters : chaque colonne se lève quand la ola passe
  const up = (c, t) => {
    const p = ((((t - O0 - 0.6) * SPDc - c) % (COLS + 5)) + (COLS + 5)) % (COLS + 5);
    return p < 3 ? Math.sin((p / 3) * Math.PI) : 0;
  };
  S.ones = (t) => t > O0 && t < D0;
  sfx(O0 + 0.3, "vent", 0.3);
  sfx(tOla, "whoosh", 0.3);
  sfx(tTour, "whoosh", 0.3);
  sfx(tBosse, "pop", 0.5);
  S.cam = camKeys([
    [O0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tStade, { x: 960, y: 556, z: 1.05 }, "lin"],
    [tLevent, { x: 760, y: 560, z: 1.5 }],
    [tRassoient + 0.5, { x: 780, y: 560, z: 1.56 }, "lin"],
    [tVague, { x: 960, y: 540, z: 1.05 }],
    [C4, { x: 960, y: 536, z: 1.1 }, "lin"],
    [tBosse, { x: 960, y: 500, z: 1.2 }],
    [D0, { x: 965, y: 496, z: 1.26 }, "lin"],
  ]);
  // --- le stade : le ciel, les projecteurs, les gradins ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#24306a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [260, 1660].forEach((x) => {
    P({ layer: "board", pts: rect(x - 8, 60, 16, 320), fill: "#8b95a6", lift: 3, jmp: 0 });
    P({
      layer: "board",
      pts: rrect(x - 90, 30, 180, 80, 14),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        [0, 1, 2, 3]
          .map((i) => `<circle cx="${28 + i * 42}" cy="${h / 2}" r="15" fill="#ffe98a"/>`)
          .join(""),
    });
    P({
      layer: "board",
      pts: [
        [x - 80, 110],
        [x + 80, 110],
        [x + 420, 1000],
        [x - 420, 1000],
      ],
      fill: "#ffe98a",
      alpha: 0.12,
      lift: 0,
      jmp: 0,
      res: 1,
    });
  });
  for (let r = 0; r < ROWS; r++)
    P({
      pts: rect(-500, 430 + r * 190, 2920, 210),
      fill: r % 2 ? "#3a4252" : "#46506a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      res: 1,
    });
  P({
    pts: band(-500, 2420, 990, 1500, 4, 4, 240),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  // --- les supporters ---
  const SHIRTS = ["#e4572e", "#ffd84a", "#4a7fd0", "#fbf8f0", "#d9486e", "#3a9d6e", "#f2812e"];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const x = X0 + c * DXc + (r % 2) * 40,
        y = 560 + r * 190,
        star = r === 1 && c === 5, // celle qu'on suit : elle reste à sa place
        shirt = star ? "#fbf8f0" : SHIRTS[(c * 3 + r * 2) % SHIRTS.length],
        skin = ["#f2c9a0", "#e0a878", "#c98f6a", "#f7d9b8"][(c + r) % 4];
      group({ pivot: [x, y], flow: true, anim: (t) => ({ y: -70 * up(c, t) }) }, () => {
        // les bras : baissés, ou levés quand la vague passe
        [-1, 1].forEach((d) => {
          P({
            pts: rrect(x + d * 34 - 9, y - 60, 18, 66, 9),
            fill: skin,
            stock: "sugar",
            lift: 2,
            jmp: 0,
            rot: d * 12,
            pivot: [x + d * 34, y - 56],
            show: (t) => up(c, t) < 0.35,
          });
          P({
            pts: rrect(x + d * 34 - 9, y - 150, 18, 96, 9),
            fill: skin,
            stock: "sugar",
            lift: 2,
            jmp: 0,
            rot: d * 16,
            pivot: [x + d * 34, y - 56],
            show: (t) => up(c, t) >= 0.35,
          });
        });
        P({
          pts: rrect(x - 36, y - 70, 72, 110, 22),
          fill: shirt,
          stock: "sugar",
          lift: 3,
          jmp: 0,
          over: star
            ? (w, h) => `<rect x="0" y="${h * 0.3}" width="${w}" height="16" fill="#d9482f"/>`
            : undefined,
        });
        P({
          pts: oval(x, y - 100, 30, 32, 14),
          smooth: true,
          fill: skin,
          stock: "sugar",
          lift: 4,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.48}" r="3.5" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.48}" r="3.5" fill="${INK}"/><path d="M${w * 0.36} ${h * 0.66}q${w * 0.14} 9 ${w * 0.28} 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
        });
        P({
          pts: blob(x, y - 124, 32, 16, 8, c + r * 5, 0.2),
          smooth: true,
          fill: ["#5a3a26", "#2a2320", "#c98a4a", "#8a5a3a"][(c * 2 + r) % 4],
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
      });
    }
  // le repère jaune : la supportrice suivie ne change pas de place
  const SXs = X0 + 5 * DXc + 40;
  P({
    pts: rect(SXs - 60, 560 + 190 - 240, 120, 320),
    fill: "none",
    lift: 0,
    pad: 10,
    jmp: 0,
    tin: tLevent - 0.2,
    tout: tVague,
    from: [0, 0, 0],
    snd: false,
    free: `<rect x="${SXs - 60}" y="${560 + 190 - 240}" width="120" height="320" rx="24" fill="none" stroke="#ffd84a" stroke-width="7" stroke-dasharray="18 12"/>`,
  });
  // la bosse qui avance (jaune) : c'est elle, la vague
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tVague - 0.3,
      anim: (t) => {
        const p = ((((t - O0 - 0.6) * SPDc) % (COLS + 5)) + (COLS + 5)) % (COLS + 5);
        return { x: X0 + (p - 1.5) * DXc, y: 0, a: E(t, tVague - 0.3, tVague) };
      },
    },
    () => {
      const hump = [];
      for (let i = 0; i <= 20; i++)
        hump.push([-220 + i * 22, 380 - 110 * Math.sin((i / 20) * Math.PI)]);
      P({ pts: strip(hump, 16), fill: "#ffd84a", stock: "sugar", lift: 6, jmp: 0, pad: 10 });
      P({ pts: arrowPts(120, 250, 150, 0, 32), fill: "#ffd84a", stock: "sugar", lift: 6, jmp: 0 });
    },
  );
  label(110, 930, "les gens se lèvent et se rassoient, sur place", {
    tin: tLevent + 0.2,
    tout: tVague - 0.2,
    fs: 50,
  });
  label(110, 930, "c'est la vague qui fait le tour", { tin: tVague + 0.2, tout: C4 + 0.3, fs: 54 });
  label(110, 930, "une vague : une bosse qui avance", { tin: tBosse, tout: D0 - 0.3, fs: 54 });
}
