/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor I : l'idée de Zoé, dans un cadre de nuages. Du goudron, comme sur la route ?
//       Un rouleau compresseur étale le goudron tout noir sur une route en travaux. =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  cadreNuages("hud");
  const R0 = COUPE.ROUTE,
    tGoudron = cue("b-6", "goudron"),
    tRoute = cue("b-6", "route"),
    R1 = COUPE.DEPOSE,
    RY = 800, // le dessus de la route
    rx = (t) => 700 + 210 * (t - R0); // le rouleau avance
  P({
    pts: rect(-600, -500, 3200, 2100),
    fill: "#cfe8f7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  cloud(400, 220, 260, { fill: "#fff", lift: 1, drift: 10, wrap: 2400 });
  cloud(1500, 320, 220, { fill: "#fff", lift: 1, drift: 7, wrap: 2400 });
  P({
    pts: band(-600, 2600, 560, 1300, 5, 36, 300),
    smooth: true,
    fill: "#a8d68a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (const [x, sc] of [
    [250, 0.7],
    [1350, 0.8],
    [1800, 0.65],
  ])
    arbre(x, 700, { s: sc });
  // la route : en gravier clair à droite, en goudron tout frais derrière le rouleau
  P({
    pts: rect(-600, RY, 3200, 400, 3, 1),
    fill: "#c9c0b0",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rect(-600, RY - 6, 3200, 60, 3, 1),
    fill: GOUD,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [-600, RY],
    flow: true,
    anim: (t) => ({ sx: clamp((rx(t) + 190 + 600) / 3200, 0.001, 1) }),
    over: (w, h) =>
      `<rect y="${h * 0.14}" width="${w}" height="${h * 0.2}" fill="#fff" opacity=".12"/>`,
  });
  // les cônes de chantier
  for (const x of [1500, 1680, 1860])
    P({
      pts: [
        [x - 30, RY],
        [x - 8, RY - 90],
        [x + 8, RY - 90],
        [x + 30, RY],
      ],
      fill: "#ff7a2a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      over: (w, h) => `<rect y="${h * 0.4}" width="${w}" height="${h * 0.2}" fill="#fff"/>`,
    });
  // le rouleau compresseur
  group(
    { pivot: [0, RY], flow: true, anim: (t) => ({ x: rx(t), y: -3 * Math.abs(Math.sin(t * 11)) }) },
    () => {
      const b = { jmp: 0 };
      vapeur(-150, RY - 330, 2, { h: 150, fill: "#b9b4c4" });
      // la cabine, le capot
      P({
        ...b,
        pts: [
          [-190, RY - 130],
          [-190, RY - 330],
          [-30, RY - 330],
          [-10, RY - 220],
          [150, RY - 220],
          [170, RY - 130],
        ],
        fill: "#ffd23f",
        stock: "sugar",
        lift: 5,
        over: (w, h) =>
          `<rect x="${w * 0.08}" y="${h * 0.08}" width="${w * 0.3}" height="${h * 0.42}" rx="8" fill="#bfe3f7"/><circle cx="${w * 0.22}" cy="${h * 0.34}" r="${h * 0.1}" fill="#b9814a"/>`,
      });
      P({
        ...b,
        pts: rect(-170, RY - 350, 130, 24, 2, 1),
        fill: "#3a3f4a",
        stock: "sugar",
        lift: 6,
      });
      // la roue arrière, le gros rouleau de devant
      P({
        ...b,
        pts: oval(-130, RY - 70, 72, 72, 22),
        smooth: true,
        fill: "#2a2a30",
        stock: "roche",
        lift: 7,
        pivot: [-130, RY - 70],
        flow: true,
        anim: (t) => ({ r: (t - R0) * 170 }),
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.22}" fill="#c9d0dc"/><path d="M${w / 2} ${h * 0.3}v${h * 0.4}M${w * 0.3} ${h / 2}h${w * 0.4}" stroke="#6a7080" stroke-width="8"/>`,
      });
      P({
        ...b,
        pts: oval(110, RY - 92, 96, 96, 26),
        smooth: true,
        fill: "#8a94a8",
        stock: "sugar",
        lift: 8,
        pivot: [110, RY - 92],
        flow: true,
        anim: (t) => ({ r: (t - R0) * 130 }),
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.12}" fill="#5a657a"/><path d="M${w / 2} ${h * 0.1}v${h * 0.26}M${w / 2} ${h * 0.64}v${h * 0.26}M${w * 0.1} ${h / 2}h${w * 0.26}M${w * 0.64} ${h / 2}h${w * 0.26}" stroke="#6a7080" stroke-width="8"/>`,
      });
    },
  );
  signe(1560, 330, "?", { tin: tRoute - 0.1, tout: R1 + 0.3 });
  sfx(R0 + 0.1, "vibreur", 0.22);
  S.cam = camKeys([
    [R0 - 0.3, { x: 900, y: 600, z: 1.1 }],
    [tRoute, { x: 1000, y: 620, z: 1.2 }, "lin"],
    [R1 + 0.3, { x: 1100, y: 620, z: 1.26 }, "lin"],
  ]);
  S.ones = () => false;
}
