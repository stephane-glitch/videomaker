/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : le paquebot vu en coupe, de face. Une énorme coque creuse pleine d'air ; il pèse autant que 20 000 éléphants,
// mais la poussée de l'eau (verte) égale son poids (rose). Quand on le charge, il s'enfonce jusqu'à la ligne de charge.
{
  const S = set("D", [
    ["sky", 0.4],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const D0 = T("d"),
    tCoque = cue("d-1", "coque"),
    tAir = cue("d-1", "d'air"),
    tPese = cue("d-1", "pèse"),
    tVingt = cue("d-1", "vingt"),
    D2 = cue("d-2"),
    D3 = cue("d-3"),
    tEcarte = cue("d-3", "écarte"),
    tPoussee = cue("d-3", "poussée"),
    tExact = cue("d-3", "exactement"),
    tPoids = cue("d-3", "poids"),
    tEgal = cue("d-3", "Égalité"),
    tFlotte = cue("d-3", "flotte"),
    D4 = cue("d-4"),
    tCharge = cue("d-4", "charge"),
    tEnfonce = cue("d-4", "s'enfonce"),
    tLigne = cue("d-4", "ligne"),
    tLimite = cue("d-4", "limite"),
    tDepasser = cue("d-4", "dépasser"),
    E0 = T("e");
  const CX = 960,
    WL = 560; // la surface de la mer
  const HW = 430, // demi-largeur de la coque
    DECK = WL - 150, // le pont, au repos
    KEEL = WL + 250; // le fond de la coque, au repos
  // les conteneurs tombent un par un : le bateau s'enfonce à chaque fois
  const TC = [tCharge - 0.1, tEnfonce - 0.1, tEnfonce + 0.6];
  const sink = (t) =>
    TC.reduce(
      (a, t0) => a + 26 * EASES.out(lin(t, t0, t0 + 0.4)) + 10 * Math.max(0, wob(t, t0, 2.5, 5)),
      0,
    );
  const bob = (t) => 6 * Math.sin(t * 1.2) + sink(t);
  const tNon = tDepasser - 0.2;
  S.ones = (t) =>
    TC.some((x) => t > x - 0.4 && t < x + 0.5) || (t > tEgal - 0.2 && t < tEgal + 0.5);
  S.jump = jumpAt(TC.map((x) => [x, 0.4]).concat([[tEgal + 0.1, 0.3]]));
  TC.forEach((x) => sfx(x, "pop-gros", 0.5));
  sfx(tVingt, "compteur", 0.5);
  sfx(tAir, "souffle", 0.3);
  S.cam = camKeys([
    [D0, { x: 960, y: 520, z: 1.0 }],
    [tCoque, { x: 960, y: 530, z: 1.06 }, "lin"],
    [tAir + 0.3, { x: 960, y: 600, z: 1.3 }],
    [tPese, { x: 960, y: 596, z: 1.34 }, "lin"],
    [tVingt + 0.2, { x: 960, y: 420, z: 1.16 }],
    [D3, { x: 960, y: 430, z: 1.2 }, "lin"],
    [tEcarte + 0.4, { x: 960, y: 640, z: 1.12 }],
    [tExact, { x: 960, y: 640, z: 1.15 }, "lin"],
    [tEgal + 0.3, { x: 960, y: 560, z: 1.0 }],
    [D4, { x: 960, y: 556, z: 1.04 }, "lin"],
    [tCharge + 0.3, { x: 960, y: 480, z: 1.08 }],
    [tLigne - 0.2, { x: 960, y: 490, z: 1.1 }, "lin"],
    [tLigne + 0.5, { x: 620, y: 560, z: 1.9 }],
    [E0, { x: 610, y: 566, z: 2.0 }, "lin"],
  ]);
  P({
    layer: "sky",
    pts: rect(-900, -900, 3720, 2600),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  for (let i = 0; i < 3; i++)
    cloud(0, 100 + i * 110, 200 + (i % 2) * 80, {
      layer: "sky",
      seed: i + 6,
      alpha: 0.9,
      torn: 1,
      anim: (t) => ({ x: ((t * (16 + i * 6) + i * 800) % 2700) - 300 }),
    });
  // la mer derrière le bateau
  mer(WL, { fill: "#3f95d2", amp: 8, speed: 26, houle: 3 });
  P({
    pts: rect(-700, WL + 300, 3320, 900),
    fill: "#1f5f9c",
    alpha: 0.5,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  bubbles(100, WL + 60, 1700, 420, 10, { r: 6 });
  // --- le paquebot en coupe : il monte et descend avec la houle, et s'enfonce quand on le charge ---
  const hull = [
    [CX - HW, DECK],
    [CX + HW, DECK],
    [CX + HW - 30, KEEL - 150],
    [CX + HW - 170, KEEL - 20],
    [CX, KEEL],
    [CX - HW + 170, KEEL - 20],
    [CX - HW + 30, KEEL - 150],
  ];
  const inner = hull.map(([x, y]) => [CX + (x - CX) * 0.93, DECK + 26 + (y - DECK - 26) * 0.93]);
  group(
    { pivot: [CX, WL], flow: true, anim: (t) => ({ y: bob(t), r: 0.6 * Math.sin(t * 0.9) }) },
    () => {
      // les ponts du dessus et la cheminée
      P({
        pts: [
          [CX - 40, DECK - 230],
          [CX - 26, DECK - 320],
          [CX + 66, DECK - 320],
          [CX + 80, DECK - 230],
        ],
        fill: "#d9482f",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        extra: (w, h) => `<rect width="${w}" height="${h * 0.3}" fill="#2a2320"/>`,
      });
      P({
        pts: rrect(CX - 210, DECK - 240, 420, 90, 18),
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5]
            .map(
              (i) =>
                `<rect x="${30 + i * 64}" y="${h * 0.28}" width="36" height="${h * 0.42}" rx="6" fill="#8fd3ff"/>`,
            )
            .join(""),
      });
      P({
        pts: rrect(CX - 320, DECK - 160, 640, 100, 18),
        fill: "#f4f6fa",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) =>
          [0, 1, 2, 3, 4, 5, 6, 7, 8]
            .map(
              (i) =>
                `<rect x="${32 + i * 66}" y="${h * 0.28}" width="36" height="${h * 0.42}" rx="6" fill="#8fd3ff"/>`,
            )
            .join(""),
      });
      P({
        pts: rect(CX - HW - 10, DECK - 64, 2 * HW + 20, 70),
        fill: "#fbfcfe",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      // la coque (acier bleu marine), puis l'intérieur creux
      P({
        pts: hull,
        smooth: false,
        fill: "#24345a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
        extra: (w, h) =>
          `<rect x="0" y="0" width="${w}" height="${h * 0.3}" fill="#fbfcfe"/><rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.045}" fill="#d9482f"/>`,
      });
      P({
        pts: inner,
        fill: "#e9f6ff",
        stock: "fine",
        lift: 0,
        jmp: 0,
        res: 1,
        extra: (w, h) => {
          let d = "";
          for (const k of [0.24, 0.46, 0.68]) d += `M0 ${h * k}H${w}`;
          for (let i = 1; i < 8; i++) d += `M${(w * i) / 8} 0V${h * 0.46}`;
          let c = "";
          for (let i = 0; i < 8; i++)
            c += `<rect x="${(w * i) / 8 + 26}" y="${h * 0.06}" width="34" height="${h * 0.1}" rx="6" fill="#ffe9a0"/><rect x="${(w * i) / 8 + 26}" y="${h * 0.29}" width="34" height="${h * 0.1}" rx="6" fill="#ffe9a0"/>`;
          return `${c}<path d="${d}" stroke="#aab3c2" stroke-width="7" fill="none"/><rect x="${w * 0.36}" y="${h * 0.72}" width="${w * 0.28}" height="${h * 0.16}" rx="14" fill="#8b95a6"/><circle cx="${w * 0.43}" cy="${h * 0.8}" r="18" fill="#5d6b80"/><circle cx="${w * 0.57}" cy="${h * 0.8}" r="18" fill="#5d6b80"/>`;
        },
      });
      // l'air, dedans : de petits tourbillons bleu clair
      for (let i = 0; i < 7; i++)
        P({
          pts: curveStrip(
            [
              [0, 0],
              [26, -16],
              [52, 0],
              [78, -16],
            ],
            9,
          ),
          fill: "#8fd3ff",
          lift: 1,
          jmp: 0,
          tin: tAir - 0.2 + i * 0.06,
          tout: D3 + 0.2 + i * 0.03,
          snd: false,
          flow: true,
          anim: (t) => ({
            x: CX - 330 + i * 96 + 16 * Math.sin(t * 1.4 + i),
            y: WL + 60 + (i % 2) * 70 + 10 * Math.sin(t * 2 + i * 2),
            r: 8 * Math.sin(t * 1.1 + i),
          }),
        });
      // la ligne de charge peinte sur la coque (le cercle barré d'un trait)
      P({
        pts: oval(CX - HW + 76, WL - 62, 30, 30, 16),
        smooth: true,
        fill: "none",
        lift: 0,
        jmp: 0,
        pad: 20,
        res: 3,
        free: `<circle cx="${CX - HW + 76}" cy="${WL - 62}" r="24" fill="none" stroke="#fbfcfe" stroke-width="7"/><path d="M${CX - HW + 30} ${WL - 62}H${CX - HW + 122}" stroke="#fbfcfe" stroke-width="7"/>`,
      });
      // les conteneurs
      TC.forEach((t0, i) =>
        P({
          pts: rect(
            CX - 380 + i * 250 + (i === 2 ? -60 : 0),
            DECK - 60 - 78 - (i === 2 ? 0 : 0),
            190,
            78,
            i + 3,
            2,
          ),
          fill: ["#e4572e", "#3a9d6e", "#f2b134"][i],
          stock: "sugar",
          lift: 7,
          jmp: 0,
          flow: true,
          show: (t) => t > t0 - 0.45,
          anim: (t) => ({ y: -700 * (1 - EASES.in(lin(t, t0 - 0.45, t0))) }),
          extra: (w, h) =>
            [0, 1, 2, 3, 4, 5, 6]
              .map(
                (k) =>
                  `<rect x="${12 + k * 26}" y="8" width="8" height="${h - 16}" fill="#00000022"/>`,
              )
              .join(""),
        }),
      );
    },
  );
  // le conteneur de trop : il reste en l'air, refusé
  P({
    pts: rect(CX + 150, 30, 190, 78, 9, 2),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tLimite - 0.4,
    from: [0, -200, 6],
    snd: false,
    flow: true,
    anim: (t) => ({ y: 10 * Math.sin(t * 3), r: 4 * Math.sin(t * 2.2) }),
  });
  P({
    pts: rect(CX + 240, -400, 10, 440),
    fill: "#5d6b80",
    lift: 2,
    jmp: 0,
    tin: tLimite - 0.4,
    snd: false,
  });
  verdict(CX + 380, 80, false, { r: 50, tin: tNon, jmp: 0 });
  // la mer devant le bas de la coque (transparente : on voit la partie immergée)
  mer(WL + 14, { fill: "#4aa3e6", amp: 10, speed: 44, alpha: 0.42, lift: 2 });
  // l'eau écartée : le contour jaune de la partie de la coque qui est sous l'eau
  P({
    pts: [
      [CX - HW, WL],
      [CX + HW, WL],
      [CX + HW, KEEL + 20],
      [CX - HW, KEEL + 20],
    ],
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 30,
    tin: tEcarte - 0.1,
    tout: D4 + 0.2,
    snd: "pop",
    from: [0, 0, 0],
    flow: true,
    anim: (t) => ({ y: 6 * Math.sin(t * 1.2), a: 0.7 + 0.3 * Math.sin(t * 6) }),
    free: `<path d="M${CX - HW + 12} ${WL + 14}H${CX + HW - 12}L${CX + HW - 30} ${KEEL - 146}L${CX + HW - 170} ${KEEL - 14}L${CX} ${KEEL + 8}L${CX - HW + 170} ${KEEL - 14}L${CX - HW + 30} ${KEEL - 146}Z" fill="none" stroke="#ffd84a" stroke-width="12" stroke-dasharray="22 14" stroke-linejoin="round"/>`,
  });
  // --- les forces : le poids (rose) et la poussée (verte), exactement égales ---
  const fg = { tout: D4 + 0.25 };
  force(CX - 80, WL - 330, 330, 90, POIDS, {
    ...fg,
    tin: tPese - 0.2,
    w: 64,
    lift: 12,
    anim: (t) => ({ y: bob(t), s: 1 + 0.03 * Math.sin(t * 5) }),
  });
  for (const dx of [-250, 80, 250])
    force(CX + dx, KEEL + 240, dx === 80 ? 330 : 210, -90, POUSSEE, {
      ...fg,
      tin: tPoussee - 0.2 + Math.abs(dx) * 0.0004,
      w: dx === 80 ? 64 : 44,
      lift: 12,
      anim: (t) => ({ y: bob(t) + 8 * Math.sin(t * 4 + dx), s: 1 + 0.04 * Math.sin(t * 5 + dx) }),
    });
  P({
    layer: "fixed",
    res: 1,
    pts: rect(1560, 440, 150, 110, 3, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tEgal,
    tout: D4,
    to: [0, -80, 10],
    from: [0, -90, 20],
    snd: "chime",
    over: (w, h) =>
      `<path d="M30 ${h * 0.36}H${w - 30}M30 ${h * 0.66}H${w - 30}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`,
  });
  // --- vingt mille éléphants : ils défilent sur le pont, le compteur s'affole ---
  const eleph = (x, s, i) =>
    group(
      {
        pivot: [x, DECK - 64],
        flow: true,
        show: (t) => t > tVingt - 0.3 + i * 0.12 && t < tEcarte + 0.2 + i * 0.05,
        anim: (t) => ({
          y:
            bob(t) -
            200 * (1 - EASES.out(lin(t, tVingt - 0.3 + i * 0.12, tVingt + 0.1 + i * 0.12))) -
            8 * Math.abs(Math.sin(t * 4 + i)),
          r: 3 * Math.sin(t * 4 + i),
        }),
      },
      () => {
        const y = DECK - 64;
        for (const dx of [-38, 30])
          P({
            pts: rrect(x + dx * s - 16 * s, y - 60 * s, 32 * s, 62 * s, 10 * s),
            fill: "#8b95a6",
            lift: 2,
            jmp: 0,
          });
        P({
          pts: oval(x, y - 96 * s, 78 * s, 54 * s, 16),
          smooth: true,
          fill: "#aab3c2",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: oval(x - 70 * s, y - 120 * s, 44 * s, 42 * s, 14),
          smooth: true,
          fill: "#aab3c2",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: curveStrip(
            [
              [x - 104 * s, y - 110 * s],
              [x - 124 * s, y - 60 * s],
              [x - 104 * s, y - 24 * s],
            ],
            20 * s,
          ),
          fill: "#aab3c2",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          flow: true,
          pivot: [x - 104 * s, y - 110 * s],
          anim: (t) => ({ r: 16 * Math.sin(t * 3 + i) }),
        });
        P({
          pts: oval(x - 44 * s, y - 126 * s, 28 * s, 36 * s, 12),
          smooth: true,
          fill: "#8b95a6",
          stock: "sugar",
          lift: 7,
          jmp: 0,
          flow: true,
          pivot: [x - 30 * s, y - 126 * s],
          anim: (t) => ({ sx: 1 + 0.2 * Math.sin(t * 5 + i) }),
        });
        P({
          pts: oval(x - 84 * s, y - 132 * s, 5 * s, 6 * s, 8),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
        });
      },
    );
  [
    [CX - 300, 0.9],
    [CX - 90, 1.05],
    [CX + 140, 0.95],
    [CX + 340, 0.85],
  ].forEach(([x, s], i) => eleph(x, s, i));
  const cg = { tin: tVingt - 0.15, tout: tEcarte, to: [0, -80, 6], from: [0, -70, -4] };
  P({
    ...cg,
    layer: "fixed",
    res: 1,
    pts: rect(96, 80, 720, 180, 4, 3),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    snd: "pop",
    rot: -2,
    over: (w, h) =>
      `<text x="${w - 28}" y="${h / 2 + 18}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="46" fill="#ffd84a">éléphants</text>`,
  });
  compteur(124, 112, 5, (t) => 20000 * EASES.io(lin(t, tVingt, D2 + 0.2)), {
    layer: "fixed",
    w: 70,
    h: 108,
    gap: 6,
    sep: 16,
    pad: false,
    g: { ...cg, res: 1, rot: -2 },
    jmp: 0,
  });
  label(110, 930, "une coque creuse, pleine d'air", { tin: tAir, tout: tPese - 0.1, fs: 54 });
  label(1010, 60, "poussée = poids : il flotte", {
    tin: tFlotte - 0.3,
    tout: D4 + 0.1,
    fs: 56,
    rot: 2,
  });
  label(110, 930, "la ligne de charge : pas plus bas !", { tin: tLimite, tout: E0 - 0.15, fs: 52 });
}
