/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor G2 : une ville du Japon. Le sol tremble, mais les immeubles sont souples : ils se balancent sans casser.
{
  const S = set(
    "V",
    [
      ["sky", 0.25],
      ["far", 0.6],
      ["world", 1],
      ["front", 1.16, 2.4],
    ],
    { res: 2 },
  );
  const tConstruit = cue("e-2", "construit"),
    tImmeubles = cue("e-2", "immeubles"),
    tBalancent = cue("e-2", "balancent"),
    tCasser = cue("e-2", "casser");
  const GY = 860,
    force = (t) => E(t, COUPE.G1 + 0.2, tConstruit) * (1 - 0.5 * E(t, tCasser, tCasser + 0.6)),
    bal = (t, ph) => 1.7 * force(t) * Math.sin(t * 3.3 + ph),
    sol = (t) => force(t) * Math.sin(t * 36);
  S.ones = (t) => t > COUPE.G1 && t < COUPE.A4;
  const sec = [];
  for (let t = COUPE.G1 + 0.3; t < COUPE.A4; t += 0.3) sec.push([t, 0.3]);
  S.jump = jumpAt(sec);
  sfx(COUPE.G1 + 0.1, "seisme", 0.45);
  sfx(tBalancent, "whoosh", 0.25);
  sfx(tCasser + 0.1, "chime", 0.35);
  S.cam = camKeys([
    [COUPE.G1, { x: 960, y: 560, z: 1.0 }],
    [tImmeubles, { x: 960, y: 540, z: 1.08 }, "lin"],
    [tBalancent + 0.3, { x: 1000, y: 430, z: 1.3 }],
    [COUPE.A4, { x: 1004, y: 420, z: 1.38 }, "lin"],
  ]);
  // --- le ciel du soir, le mont Fuji ---
  P({
    layer: "sky",
    pts: rect(-500, -500, 2920, 1700),
    fill: "#f6c39a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="soirV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa8dc"/><stop offset=".45" stop-color="#f3b5a0"/><stop offset=".75" stop-color="#fbd9a4"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#soirV)"/>`,
  });
  lueur(1500, 520, 520, 520, "#fff3b8", { layer: "sky", a: 0.8 });
  P({
    layer: "sky",
    pts: oval(1500, 520, 110, 110, 24),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  cloud(300, 210, 230, { layer: "sky", drift: 12, wrap: 2700, seed: 4, fill: "#fde6d6" });
  cloud(1700, 130, 190, {
    layer: "sky",
    drift: 9,
    wrap: 2700,
    seed: 12,
    fill: "#fde6d6",
    alpha: 0.85,
  });
  P({
    layer: "far",
    pts: [
      [140, 900],
      [520, 420],
      [600, 350],
      [700, 344],
      [780, 420],
      [1180, 900],
    ],
    smooth: false,
    fill: "#6f7fb0",
    stock: "sugar",
    torn: 2,
    deckle: false,
    lift: 4,
    jmp: 0,
  });
  P({
    layer: "far",
    pts: [
      [520, 420],
      [600, 350],
      [700, 344],
      [780, 420],
      [730, 452],
      [690, 420],
      [650, 462],
      [610, 424],
      [566, 456],
    ],
    fill: "#fdfcf6",
    stock: "fine",
    lift: 3,
    jmp: 0,
  });
  {
    const pts = [];
    for (let x = -500; x <= 2440; x += 80)
      pts.push([x, 740 - 40 * Math.sin(x / 300 + 2) - 20 * Math.sin(x / 110)]);
    pts.push([2440, 1000], [-500, 1000]);
    P({
      layer: "far",
      pts,
      fill: "#8a86b8",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 3,
      jmp: 0,
    });
  }
  // --- le sol ---
  P({ pts: rect(-500, GY, 2920, 700), fill: "#5f6a78", stock: "sugar", lift: 0, pad: 0, jmp: 0 });
  P({
    pts: rect(-500, GY + 60, 2920, 16),
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    over: (w, h) =>
      `<path d="M0 ${h / 2}H${w}" stroke="#fdfcf6" stroke-width="8" stroke-dasharray="70 50"/>`,
  });
  // --- les immeubles souples : chaque étage penche un peu plus que celui du dessous ---
  const tour = (x, w, h, c, c2, ph, n = 4) => {
    const hs = h / n;
    const etage = (j) =>
      group(
        {
          pivot: [x, GY - j * hs],
          flow: true,
          anim: (t) => ({ r: bal(t, ph), x: j ? 0 : 5 * sol(t) }),
        },
        () => {
          P({
            pts: rect(x - w / 2, GY - (j + 1) * hs - 3, w, hs + 6),
            fill: c,
            stock: "fine",
            lift: 5,
            jmp: 0,
            over: (W, H) =>
              Array.from({ length: Math.floor(w / 46) * Math.floor(hs / 50) }, (_, i) => {
                const cols = Math.floor(w / 46),
                  cx = 14 + (i % cols) * ((W - 20) / cols),
                  cy = 14 + Math.floor(i / cols) * 50;
                return `<rect x="${f1(cx)}" y="${cy}" width="24" height="30" rx="3" fill="${rnd(i + j * 7 + x) > 0.4 ? "#ffe9a0" : c2}"/>`;
              }).join(""),
          });
          if (j < n - 1) etage(j + 1);
          else {
            P({
              pts: rect(x - w / 2 - 8, GY - n * hs - 18, w + 16, 20),
              fill: c2,
              stock: "fine",
              lift: 7,
              jmp: 0,
            });
            P({ pts: rect(x - 4, GY - n * hs - 90, 8, 76), fill: "#3d4a5c", lift: 3, jmp: 0 });
            P({
              pts: oval(x, GY - n * hs - 94, 9, 9, 10),
              smooth: true,
              fill: "#e4342b",
              lift: 4,
              jmp: 0,
            });
          }
        },
      );
    etage(0);
  };
  tour(420, 200, 430, "#8fa3c8", "#6f84ad", 0.4);
  tour(700, 170, 620, "#f2c9a0", "#d9a878", 1.3, 5);
  tour(980, 230, 520, "#9fd0c4", "#77b3a5", 2.1);
  tour(1270, 180, 700, "#f08aa8", "#d06c8c", 0.9, 5);
  tour(1540, 210, 400, "#c7b8e8", "#a394cf", 1.8, 3);
  // la pagode, toute petite à côté
  for (let k = 0; k < 3; k++) {
    P({
      pts: rect(150 + k * 14, GY - 80 - k * 80, 140 - k * 28, 84),
      fill: "#d9342b",
      stock: "sugar",
      lift: 4,
      jmp: 0.5,
    });
    P({
      pts: [
        [110 + k * 14, GY - 76 - k * 80],
        [220, GY - 130 - k * 80],
        [330 - k * 14, GY - 76 - k * 80],
      ],
      fill: "#3d4a5c",
      stock: "sugar",
      lift: 6,
      jmp: 0.5,
    });
  }
  // les cerisiers en fleurs
  for (const [x, s] of [
    [840, 0.9],
    [1130, 0.8],
    [1760, 1.1],
    [-40, 1.0],
  ]) {
    P({
      pts: rect(x - 12 * s, GY - 130 * s, 24 * s, 134 * s),
      fill: "#6e4428",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: blob(x, GY - 200 * s, 110 * s, 96 * s, 12, x, 0.12),
      smooth: true,
      fill: "#f6a8c0",
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 7,
      jmp: 0,
      pivot: [x, GY - 130 * s],
      flow: true,
      anim: (t) => ({ r: 4 * sol(t * 0.2 + x) + 2 * Math.sin(t * 1.3 + x) }),
    });
  }
  // des pétales qui tombent
  for (let i = 0; i < 12; i++)
    P({
      pts: oval(0, 0, 9, 6, 8),
      smooth: true,
      fill: "#fbd0de",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = boucle(t * 0.22 + i * 0.083, 1);
        return { x: 100 + i * 150 + 60 * Math.sin(u * 9 + i), y: 300 + u * 620, r: u * 500 };
      },
    });
  verdict(1560, 250, true, { tin: tCasser + 0.1, r: 76 });
  P({
    layer: "front",
    pts: blob(1900, 1090, 330, 220, 12, 4, 0.16),
    smooth: true,
    fill: "#d06c8c",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "des immeubles souples : ils plient sans casser", {
    tin: tImmeubles + 0.1,
    tout: COUPE.A4 - 0.25,
    fs: 52,
  });
}
