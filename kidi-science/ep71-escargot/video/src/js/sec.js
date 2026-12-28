/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor D : le potager. Il pleut : les escargots sortent. Il fait sec : ils rentrent et ferment la porte =====
{
  const S = set(
    "D",
    [
      ["sky", 0.1],
      ["far", 0.35, 4],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.6 },
  );
  const D0 = COUPE.SEC,
    GY = 880,
    tPourquoi = cue("c-8", "pourquoi"),
    tPleut = cue("c-8", "pleut"),
    tBave = cue("c-9", "bave"),
    tPresque = cue("c-9", "presque"),
    tEau = cue("c-9", "l'eau"),
    tQuand = cue("c-9", "Quand"),
    tSec = cue("c-9", "sec"),
    tRentre = cue("c-9", "rentre"),
    tCoquille = cue("c-9", "coquille"),
    tFerme = cue("c-9", "ferme"),
    tPorte = cue("c-9", "porte"),
    tAvec = cue("c-9", "avec"),
    tBouchon = cue("c-9", "bouchon"),
    tSechee = cue("c-9", "séchée"),
    tUne = cue("c-10", "porte"),
    tBeurk = cue("c-10", "Beurk"),
    tMalin = cue("c-10", "malin"),
    FIN = COUPE.COURSE,
    sec = (t) => E(t, tQuand - 0.2, tSec + 0.5), // 0 : il pleut ; 1 : grand soleil
    cache = (t) => E(t, tRentre - 0.1, tCoquille + 0.3),
    ferme = (t) => E(t, tBouchon - 0.2, tBouchon + 0.35),
    HX = 760; // le héros
  // ----- le ciel : gris de pluie, puis bleu ; le soleil arrive -----
  P({
    layer: "sky",
    pts: rect(-600, -600, 3200, 2400),
    fill: "#8fc9ee",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    layer: "sky",
    pts: rect(-600, -600, 3200, 2400),
    fill: "#b9c9d4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    flow: true,
    anim: (t) => ({ a: 1 - sec(t) }),
  });
  group(
    { pivot: [1500, 230], flow: true, anim: (t) => ({ y: -620 * (1 - sec(t)), r: t * 14 }) },
    () => {
      P({
        layer: "sky",
        pts: starPts(1500, 230, 250, 170, 14),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
      P({
        layer: "sky",
        pts: oval(1500, 230, 150, 150, 30),
        smooth: true,
        fill: "#fff0a0",
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
    },
  );
  for (const [x, y, w] of [
    [300, 200, 420],
    [1100, 140, 520],
    [1700, 260, 380],
  ])
    P({
      layer: "sky",
      pts: blob(x, y, w / 2, 80, 14, x, 0.2),
      smooth: true,
      fill: "#9fb2c0",
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: -10 * (t - D0) - 1900 * sec(t) * (x > 800 ? -1 : 1),
        a: 1 - 0.6 * sec(t),
      }),
    });
  // ----- le fond : la haie, la serre -----
  P({
    layer: "far",
    pts: band(-800, 3000, 430, 1400, 4, 30, 180),
    fill: "#5d8a4a",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    layer: "far",
    pts: [
      [1500, 700],
      [1500, 380],
      [1750, 250],
      [2000, 380],
      [2000, 700],
    ],
    fill: "#dff0f0",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.8,
  });
  // ----- le potager : la terre, les rangs de salades, la bordure en bois -----
  P({
    pts: band(-800, 3000, GY, 1700, 5, 6, 150),
    fill: "#8a6238",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // la terre qui pâlit et se fendille quand il fait sec
  P({
    pts: band(-800, 3000, GY, 1700, 5, 6, 150),
    fill: "#c9a878",
    stock: "roche",
    lift: 0,
    jmp: 0,
    res: 0.6,
    flow: true,
    anim: (t) => ({ a: 0.85 * sec(t) }),
  });
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 210 + 60 * rnd(i * 3);
    P({
      pts: rect(x - 60, GY + 20, 120, 110),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: tSec + 0.1 + (i % 4) * 0.12,
      snd: i % 3 ? false : "craque",
      from: [0, 0, 0],
      free: `<path d="M${x - 50} ${GY + 30}l34 26l-10 30l40 20M${x - 16} ${GY + 56}l46 -14l30 20" stroke="#6f4d2a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    });
  }
  for (let i = 0; i < 4; i++)
    salade(-160 + i * 250 - (i > 1 ? 80 : 0), GY + 6 + (i % 2) * 10, {
      s: 1.1,
      seed: i * 5,
      layer: "world",
    });
  // les flaques : elles rétrécissent au soleil
  for (const [x, w] of [
    [420, 300],
    [1650, 240],
  ])
    P({
      pts: blob(x, GY + 60, w / 2, 26, 12, x, 0.12),
      smooth: true,
      fill: "#a9d3e6",
      stock: "none",
      lift: 0,
      jmp: 0,
      pivot: [x, GY + 60],
      flow: true,
      anim: (t) => ({ s: Math.max(0.01, 1 - sec(t)) }),
      extra: (w2, h) =>
        `<ellipse cx="${w2 * 0.36}" cy="${h * 0.4}" rx="${w2 * 0.2}" ry="${h * 0.14}" fill="#fff" opacity=".7"/>`,
    });
  // le grand pot de terre cuite et son géranium
  const PX = 1320;
  P({
    pts: [
      [PX - 200, GY - 330],
      [PX + 200, GY - 330],
      [PX + 150, GY + 10],
      [PX - 150, GY + 10],
    ],
    fill: "#c96a3c",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(PX - 226, GY - 396, 452, 76, 16, 3),
    fill: "#d9794a",
    stock: "kraft",
    lift: 7,
    jmp: 0,
  });
  for (let i = 0; i < 7; i++) {
    const a = -2.6 + i * 0.35,
      x = PX + Math.cos(a) * 170,
      y = GY - 420 + Math.sin(a) * 180;
    P({
      pts: strip(
        [
          [PX, GY - 400],
          [x, y],
        ],
        12,
      ),
      fill: "#4f8a44",
      stock: "roche",
      lift: 2,
      jmp: 0,
    });
    P({
      pts: starPts(x, y, 62, 44, 6, i),
      smooth: true,
      fill: i % 2 ? "#e0473a" : "#f06a5a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 1.3 + i), s: 1 - 0.14 * sec(t) }),
    });
  }
  // ----- les petits escargots du fond : ils se promènent sous la pluie, puis ils rentrent eux aussi -----
  [
    [1230, GY - 396, 0.42, -1, "#b8683a"],
    [1900, GY - 4, 0.5, 1, "#d08a4a"],
    [240, GY - 4, 0.46, 1, "#a85f2c"],
  ].forEach(([x, y, s, d, c], i) =>
    escargot(x, y, {
      s,
      d,
      coquille: c,
      cache: (t) => E(t, tRentre + 0.2 + i * 0.15, tCoquille + 0.5 + i * 0.15),
      coqAnim: (t) => {
        const k = E(t, tRentre + 0.3 + i * 0.15, tCoquille + 0.6 + i * 0.15);
        return { y: 62 * k, r: 26 * k, fixe: k > 0.5 };
      },
      anim: (t) => ({ x: d * 9 * Math.min(t - D0, tRentre - D0) }),
    }),
  );
  // ----- le héros : il avance sous la pluie, s'arrête quand le soleil tape, rentre dans sa coquille et ferme la porte -----
  traceBave(HX - 700, HX - 240, GY - 4, {
    h: 18,
    grandit: (t) =>
      clamp(0.6 + (16 * Math.min(t - D0, tQuand - D0)) / 460) * (1 - 0.7 * E(t, tSec, tSec + 1.2)),
  });
  const pose = (t) => E(t, tRentre + 0.15, tCoquille + 0.45);
  escargot(HX, GY - 6, {
    s: 1.5,
    cache,
    vagues: (t) => 1 - sec(t),
    coqAnim: (t) => ({
      y: 58 * pose(t) - 10 * Math.abs(wob(t, tCoquille + 0.45, 4, 6)),
      r:
        24 * pose(t) +
        3 * wob(t, tBouchon + 0.3, 6, 6) +
        5 * wob(t, tUne + 0.5, 7, 5) +
        5 * wob(t, tUne + 0.8, 7, 5),
      fixe: pose(t) > 0.5,
    }),
    rentre: (t, i) => E(t, tSec + 0.2 + i * 0.1, tSec + 0.5 + i * 0.1) * (i < 2 ? 0.6 : 0),
    anim: (t) => ({ x: 16 * Math.min(t - D0, tQuand - D0) }),
    coqMore: (bb, q) => {
      // l'ouverture de la coquille, sombre, puis la porte : une peau de bave séchée
      P({
        ...bb,
        pts: oval(...q(28, -118), 58, 70, 20),
        smooth: true,
        fill: "#4a2a14",
        stock: "kraft",
        lift: 0,
        rot: -24,
        show: (t) => cache(t) > 0.9,
      });
      P({
        ...bb,
        pts: oval(...q(28, -118), 53, 65, 20),
        smooth: true,
        fill: "#fbf6e6",
        stock: "sugar",
        lift: 2,
        rot: -24,
        pivot: q(28, -118),
        flow: true,
        show: (t) => t > tBouchon - 0.2,
        anim: (t) => ({ s: ferme(t) * (1 + 0.12 * wob(t, tBouchon + 0.35, 5, 7)) }),
        extra: (w, h) =>
          `<path d="M${w * 0.28} ${h * 0.5}L${w * 0.5} ${h * 0.2}M${w * 0.42} ${h * 0.62}L${w * 0.6} ${h * 0.36}" stroke="#fff" stroke-width="8" stroke-linecap="round"/><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.42}" ry="${h * 0.44}" fill="none" stroke="#d9cfae" stroke-width="4"/>`,
      });
    },
  });
  // la goutte de sueur du héros quand le soleil tape
  P({
    pts: gouttePts(HX + 400, GY - 420, 16),
    smooth: true,
    fill: "#a9d3e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tSec - 0.1 && t < tRentre + 0.2,
    anim: (t) => ({
      x: 16 * (tQuand - D0),
      y: 60 * modulo((t - tSec) * 1.6, 1),
      a: 1 - modulo((t - tSec) * 1.6, 1),
    }),
  });
  // ----- la pluie (tant qu'il pleut) -----
  pluie(-200, -200, 2400, 1150, 46, { show: (t) => sec(t) < 0.4, alpha: 0.8 });
  // ----- le nounours sous son parapluie, puis sans ; la souris frappe à la porte -----
  souris(250, GY + 2, {
    s: 1.0,
    bras: (t, d) => (d > 0 ? 100 - 80 * E(t, tSec, tSec + 0.4) : 14),
    peur: (t) => t > tSec - 0.1 && t < tSec + 1.2,
    show: (t) => t < tSechee - 0.3,
    anim: (t) => ({
      y: -14 * Math.abs(wob(t, tPleut, 3, 5)),
      x: -700 * E(t, tRentre - 0.2, tRentre + 0.6),
    }),
  });
  group(
    {
      pivot: [340, GY - 110],
      flow: true,
      show: (t) => t < tRentre + 0.6,
      anim: (t) => ({
        r: -6 + 4 * Math.sin(t * 2) - 60 * E(t, tSec, tSec + 0.4),
        y: -900 * E(t, tSec + 0.05, tSec + 0.7) ** 2,
        x: -300 * E(t, tSec + 0.05, tSec + 0.7),
      }),
    },
    () => {
      P({ pts: rect(335, GY - 400, 10, 300), fill: "#6f4520", stock: "kraft", lift: 4, jmp: 0 });
      P({
        pts: Array.from({ length: 13 }, (_, k) => [
          340 - 190 + k * 31.7,
          GY - 400 - 120 * Math.sin((Math.PI * k) / 12) ** 0.7,
        ]),
        smooth: true,
        fill: "#e0473a",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        extra: (w, h) =>
          `<path d="M${w * 0.33} ${h}Q${w * 0.36} ${h * 0.3} ${w / 2} 0Q${w * 0.64} ${h * 0.3} ${w * 0.67} ${h}" stroke="#fff" stroke-width="8" fill="none" opacity=".6"/>`,
      });
    },
  );
  const toc = (t) =>
    Math.max(0, Math.sin((t - tUne - 0.35) * 21)) * (t > tUne + 0.35 && t < tUne + 0.95 ? 1 : 0);
  souris(HX + 16 * (tQuand - D0) + 330, GY + 2, {
    s: 1.0,
    show: (t) => t > tSechee - 0.2,
    bras: (t, d) =>
      d < 0
        ? 60 + 50 * toc(t) + 90 * E(t, tMalin - 0.1, tMalin + 0.15)
        : 14 + 120 * E(t, tBeurk - 0.1, tBeurk + 0.15) * (1 - E(t, tMalin - 0.3, tMalin)),
    peur: (t) => t > tBeurk - 0.1 && t < tMalin - 0.3,
    anim: (t) => ({
      x:
        700 * (1 - E(t, tSechee - 0.2, tSechee + 0.5)) +
        90 * E(t, tBeurk - 0.1, tBeurk + 0.2) * (1 - E(t, tMalin - 0.3, tMalin)),
      y:
        -18 * Math.abs(Math.sin(t * 9)) * (1 - E(t, tSechee + 0.3, tSechee + 0.5)) -
        30 * Math.abs(wob(t, tMalin, 3, 5)),
      r: 10 * E(t, tBeurk - 0.1, tBeurk + 0.2) * (1 - E(t, tMalin - 0.3, tMalin)),
    }),
  });
  for (const k of [0.4, 0.7]) sfx(tUne + k, "toc-creux", 0.4);
  sfx(tBouchon + 0.2, "porte", 0.34);
  sfx(tSec, "chime", 0.24);
  // la petite pancarte plantée devant la coquille
  group(
    {
      pivot: [HX + 16 * (tQuand - D0) - 330, GY],
      flow: true,
      show: (t) => t > tSechee + 0.1,
      anim: (t) => ({
        sy: E(t, tSechee + 0.1, tSechee + 0.35),
        r: 4 * wob(t, tSechee + 0.35, 4, 6),
      }),
    },
    () => {
      const x = HX + 16 * (tQuand - D0) - 330;
      P({ pts: rect(x - 7, GY - 200, 14, 204), fill: "#8a5a2c", stock: "kraft", lift: 3, jmp: 0 });
      P({
        pts: rect(x - 120, GY - 300, 240, 110, 3, 3),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        rot: -3,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#d9482f">FERMÉ</text>`,
      });
    },
  );
  // ----- les cartes -----
  pointInt(1640, 240, { layer: "hud", tin: tPourquoi, tout: D0 + 2.3 });
  // le verre de bave : presque que de l'eau, et un tout petit peu de colle
  carteTxt(1400, 70, 400, 400, "", {
    tin: tBave - 0.2,
    tout: tQuand - 0.3,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<path d="M${W * 0.28} ${H * 0.16}L${W * 0.34} ${H * 0.88}H${W * 0.66}L${W * 0.72} ${H * 0.16}Z" fill="#eaf6fb" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M${W * 0.295} ${H * 0.3}L${W * 0.338} ${H * 0.8}H${W * 0.662}L${W * 0.705} ${H * 0.3}Z" fill="#6fbfe0"/><path d="M${W * 0.338} ${H * 0.8}L${W * 0.343} ${H * 0.86}H${W * 0.657}L${W * 0.662} ${H * 0.8}Z" fill="#f2d24a"/><text x="${W / 2}" y="${H * 0.6}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="54" fill="#fff">EAU</text>`,
  });
  label(130, 90, "PRESQUE QUE DE L'EAU", { tin: tPresque - 0.1, tout: tQuand - 0.2, fs: 50 });
  S.cam = camKeys([
    [D0 - 0.2, { x: 900, y: 560, z: 1.0 }],
    [tPleut + 0.3, { x: 940, y: 570, z: 1.08 }, "lin"],
    [tBave + 0.2, { x: 560, y: 740, z: 1.7 }, "io"],
    [tQuand - 0.3, { x: 600, y: 740, z: 1.76 }, "lin"],
    [tQuand + 0.3, { x: 1000, y: 480, z: 1.0 }, "io"],
    [tRentre - 0.3, { x: 1010, y: 490, z: 1.04 }, "lin"],
    [tRentre + 0.3, { x: 900, y: 660, z: 1.6 }, "io"],
    [tFerme, { x: 910, y: 670, z: 1.66 }, "lin"],
    [tPorte + 0.3, { x: 990, y: 760, z: 2.5 }, "io"],
    [tSechee + 0.3, { x: 1000, y: 764, z: 2.64 }, "lin"],
    [tUne - 0.2, { x: 1040, y: 680, z: 1.5 }, "io"],
    [tBeurk, { x: 1060, y: 680, z: 1.56 }, "lin"],
    [tBeurk + 0.4, { x: 1150, y: 700, z: 1.8 }, "io"],
    [tMalin, { x: 1160, y: 700, z: 1.84 }, "lin"],
    [tMalin + 0.4, { x: 960, y: 600, z: 1.2 }, "io"],
    [FIN + 0.3, { x: 980, y: 600, z: 1.26 }, "lin"],
  ]);
}
