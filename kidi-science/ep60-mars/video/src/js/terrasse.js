/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor T : la terrasse, la nuit. La lunette pointée sur Mars, le nounours assis sur le muret (l'accroche) ;
//           à la fin : le nounours, bonnet vert à antennes sur la tête, devant la lunette ; les oiseaux passent devant la Lune.
// Décor O : ce que l'on voit dans la lunette. Mars, toute petite… et le petit bonhomme vert qui se cache derrière.
// un bonnet vert à antennes (celui du nounours) ; (x, y) = milieu du bas, s = échelle
function bonnetVert(x, y, s, o = {}) {
  const b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s];
  for (const d of [-1, 1])
    group(
      {
        pivot: q(d * 30, -44),
        flow: true,
        anim: (t) => ({ r: d * 7 * Math.sin(t * 5.2 + d) * (o.vif ? o.vif(t) : 0.4) }),
      },
      () => {
        P({
          ...b,
          pts: strip(curve([q(d * 30, -44), q(d * 44, -84), q(d * 62, -108)], 5), 9 * s),
          fill: "#3f9a3a",
          stock: "sugar",
          lift: 3,
        });
        P({
          ...b,
          pts: oval(x + d * 64 * s, y - 112 * s, 15 * s, 15 * s, 16),
          smooth: true,
          fill: "#f2b134",
          stock: "sugar",
          lift: 5,
        });
      },
    );
  P({
    ...b,
    pts: [
      q(-74, 4),
      q(-70, -30),
      q(-44, -56),
      q(0, -66),
      q(44, -56),
      q(70, -30),
      q(74, 4),
      q(40, 10),
      q(0, 6),
      q(-40, 10),
    ],
    smooth: true,
    fill: "#6cc24a",
    stock: "sugar",
    lift: 6,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.74}" width="${w}" height="${h * 0.3}" fill="#3f9a3a"/>`,
  });
}
{
  const S = set(
    "T",
    [
      ["sky", 0.06],
      ["far", 0.2],
      ["mid", 0.5],
      ["world", 1],
      ["front", 1.25, 3],
    ],
    { res: 1.5 },
  );
  const Z0 = COUPE.TER2,
    tNounours = cue("z-1", "nounours"),
    tTiens = cue("z-1", "Tiens"),
    tOiseaux = cue("z-1", "oiseaux"),
    tMaxZ = cue("z-1", "Max"),
    tProch = cue("z-2", "Ça"),
    FINZ = lineEnd("z-2"),
    END = SCHED.total;
  const WY = 690, // le dessus du muret
    FY = 836; // le plancher
  // --- le ciel ---
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#141b4a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090d2a"/><stop offset=".42" stop-color="#18205a"/><stop offset=".64" stop-color="#3a3880"/><stop offset=".74" stop-color="#6d5590"/><stop offset="1" stop-color="#6d5590"/></linearGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#cielT)"/>` +
      Array.from(
        { length: 260 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) ** 1.4 * h * 0.66)}" r="${f1(1.2 + 2.2 * rnd(i))}" fill="${i % 6 ? "#fff6dc" : "#bfe3ff"}" opacity="${f1(0.35 + 0.6 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  // la Voie lactée, en travers
  lueur(1150, 240, 1100, 150, "#8f9be0", { layer: "sky", a: 0.34, mid: 0.6, rot: -22, res: 0.5 });
  lueur(1180, 250, 620, 60, "#e6dcff", { layer: "sky", a: 0.3, mid: 0.6, rot: -22, res: 0.5 });
  // les étoiles qui scintillent
  for (let i = 0; i < 46; i++) {
    const r = 5 + rnd(i * 2 + 1) * 9;
    P({
      layer: "sky",
      pts: starPts(
        rnd(i * 3 + 4) * 2100 - 100,
        rnd(i * 5 + 2) ** 1.3 * 560 - 60,
        r,
        r * 0.36,
        4,
        i,
      ),
      fill: i % 5 ? "#ffffff" : "#ffe9a0",
      stock: "none",
      lift: 0,
      rim: false,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.75 + 0.45 * Math.sin(t * (1.3 + (i % 5) * 0.5) + i) }),
    });
  }
  // la Lune
  const LUX = 470,
    LUY = 250;
  lueur(LUX, LUY, 360, 360, "#dfe6ff", { layer: "sky", a: 0.5, mid: 0.42 });
  P({
    layer: "sky",
    pts: oval(LUX, LUY, 112, 112, 40),
    smooth: true,
    fill: "#f6f1dc",
    stock: "roche",
    lift: 4,
    jmp: 0,
    defs: `<radialGradient id="gLune" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#fffdf2"/><stop offset=".7" stop-color="#efe8cf"/><stop offset="1" stop-color="#c9c3b6"/></radialGradient>`,
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gLune)"/>` +
      [
        [0.3, 0.34, 0.12],
        [0.62, 0.3, 0.08],
        [0.56, 0.62, 0.15],
        [0.3, 0.68, 0.07],
        [0.76, 0.52, 0.06],
        [0.44, 0.48, 0.05],
      ]
        .map(
          ([u, v, r]) =>
            `<ellipse cx="${w * u}" cy="${h * v}" rx="${w * r}" ry="${w * r * 0.9}" fill="#d3cdb9" opacity=".8"/><ellipse cx="${w * u + 3}" cy="${h * v + 3}" rx="${w * r * 0.8}" ry="${w * r * 0.7}" fill="#e6e0cb"/>`,
        )
        .join(""),
  });
  // Mars : un point orange qui brille, là où pointe la lunette
  const MAX = 1770,
    MAY = 388;
  lueur(MAX, MAY, 90, 90, "#ff8a4c", {
    layer: "sky",
    a: 0.8,
    mid: 0.4,
    flow: true,
    anim: (t) => ({ s: 0.9 + 0.14 * Math.sin(t * 3.3) }),
  });
  P({
    layer: "sky",
    pts: oval(MAX, MAY, 12, 12, 14),
    smooth: true,
    fill: "#ff9a5c",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  // les étoiles filantes
  for (const [ts, x, y] of [
    [0.25, 1300, 60],
    [END - 2.6, 1100, 90],
  ])
    P({
      layer: "sky",
      pts: [
        [x, y],
        [x + 170, y - 62],
        [x + 176, y - 56],
      ],
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > ts && t < ts + 0.55,
      anim: (t) => {
        const u = lin(t, ts, ts + 0.55);
        return { x: -520 * u, y: 190 * u, a: Math.sin(u * Math.PI) };
      },
    });
  // --- la ville, au loin ---
  {
    let art = "";
    const pts = [[-300, 1100]];
    let x = -300;
    for (let i = 0; x < 2500; i++) {
      const w = 60 + rnd(i * 3) * 110,
        h = 40 + rnd(i * 7 + 1) * 130 + (i % 7 === 3 ? 90 : 0),
        y = 690 - h;
      pts.push([x, y], [x + w, y]);
      for (let k = 0; k < 9; k++)
        if (rnd(i * 13 + k) > 0.5)
          art += `<rect x="${f1(x + 10 + (k % 3) * ((w - 26) / 3))}" y="${f1(y + 14 + Math.floor(k / 3) * 30)}" width="9" height="12" fill="${rnd(i + k) > 0.3 ? "#ffd98a" : "#bfe3ff"}" opacity="${f1(0.5 + 0.5 * rnd(i * 5 + k))}"/>`;
      x += w;
    }
    pts.push([2500, 1100]);
    P({
      layer: "far",
      pts,
      fill: "#1c2050",
      stock: "coton",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      art,
    });
    lueur(1000, 700, 1500, 110, "#b98ad0", { layer: "far", a: 0.4, mid: 0.6, res: 0.5 });
  }
  // --- les toits voisins, un arbre ---
  P({
    layer: "mid",
    pts: [
      [-300, 1200],
      [-300, 650],
      [-90, 560],
      [130, 650],
      [150, 610],
      [200, 610],
      [210, 660],
      [430, 660],
      [640, 590],
      [860, 664],
      [1500, 664],
      [1700, 600],
      [1760, 600],
      [1770, 560],
      [1820, 560],
      [1826, 610],
      [2010, 664],
      [2500, 664],
      [2500, 1200],
    ],
    fill: "#131640",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 1,
    art: `<rect x="-40" y="640" width="46" height="50" fill="#ffc46a"/><path d="M-17 640v50M-40 664h46" stroke="#131640" stroke-width="5"/><rect x="1880" y="640" width="40" height="44" fill="#ffd98a" opacity=".8"/>`,
  });
  lueur(-17, 664, 150, 120, "#ffb04a", { layer: "mid", a: 0.45 });
  for (const [dx, dy, r] of [
    [0, 0, 120],
    [-90, 50, 86],
    [96, 44, 90],
  ])
    P({
      layer: "mid",
      pts: blob(1180 + dx, 590 + dy, r, r * 0.86, 12, dx + 5, 0.14),
      smooth: true,
      fill: "#0f1236",
      stock: "coton",
      lift: 1,
      jmp: 0,
      flow: true,
      pivot: [1180, 720],
      anim: (t) => ({ r: 1.2 * Math.sin(t * 0.9 + dx) }),
    });
  // --- le plancher de la terrasse et le muret ---
  P({
    pts: rect(-400, FY - 6, 2800, 500),
    fill: "#5b4a66",
    stock: "sugar",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 1),
    defs: `<linearGradient id="gPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0d2a" stop-opacity=".5"/><stop offset=".5" stop-color="#0b0d2a" stop-opacity="0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gPl)"/>`,
  });
  P({
    pts: rect(-400, WY + 14, 2800, FY - WY - 8),
    fill: "#4b4d86",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 1,
    extra: dots("p-briques", 0.5),
  });
  P({
    pts: rect(-400, WY - 14, 2800, 34, 3, 3),
    fill: "#7577b8",
    stock: "roche",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  lueur(1300, WY, 700, 60, "#dfe6ff", { a: 0.22, mid: 0.6 });
  // --- la guirlande de lampions ---
  {
    const fil = curve(
      [
        [-200, 60],
        [300, 190],
        [820, 110],
        [1380, 210],
        [1900, 100],
        [2300, 170],
      ],
      10,
    );
    P({ pts: strip(fil, 4), fill: "#0b0d2a", stock: "none", lift: 0, rim: false, jmp: 0 });
    for (let i = 0; i < 15; i++) {
      const [x, y] = along(fil, 0.04 + i * 0.066),
        col = ["#ffd98a", "#ff9a6a", "#ffe9a0", "#9fe0c0"][i % 4];
      lueur(x, y + 26, 90, 90, col, {
        a: 0.5,
        mid: 0.4,
        flow: true,
        anim: (t) => ({ a: 0.82 + 0.18 * Math.sin(t * 2.1 + i * 1.7) }),
      });
      P({
        pts: oval(x, y + 26, 15, 19, 14),
        smooth: true,
        fill: col,
        stock: "none",
        lift: 3,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ r: 5 * Math.sin(t * 1.4 + i * 0.8) }),
      });
      P({ pts: rect(x - 6, y, 12, 10), fill: "#2a2c4a", stock: "none", lift: 1, jmp: 0 });
    }
  }
  // --- la petite table : le chocolat chaud qui fume, le carnet d'étoiles, la lampe rouge ---
  {
    const x = 250,
      y = 800;
    ombreSol(x + 20, FY + 150, 200, 26, { a: 0.5, color: "#0b0d2a" });
    for (const d of [-1, 1])
      P({
        pts: strip(
          [
            [x + d * 120, y + 16],
            [x + d * 150, FY + 150],
          ],
          14,
        ),
        fill: "#3a2f4a",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
    P({
      pts: rrect(x - 190, y - 6, 380, 26, 8),
      fill: "#8a6a5a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      extra: dots("p-planches", 0.8),
    });
    // le carnet, avec sa carte du ciel
    P({
      pts: rect(x - 160, y - 30, 150, 24, 3, 2),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 4,
      jmp: 0,
      rot: -3,
    });
    P({
      pts: [
        [x - 172, y - 36],
        [x - 20, y - 46],
        [x - 6, y - 30],
        [x - 160, y - 20],
      ],
      fill: "#1c2050",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="3" fill="#ffe9a0"/><circle cx="${w * 0.52}" cy="${h * 0.36}" r="3" fill="#ffe9a0"/><circle cx="${w * 0.7}" cy="${h * 0.56}" r="4" fill="#ff8a4c"/>`,
    });
    // la tasse
    P({ pts: anneau(x + 122, y - 34, 16, 7), fill: "#d9486e", stock: "sugar", lift: 4, jmp: 0 });
    P({
      pts: rrect(x + 56, y - 62, 62, 58, 10),
      fill: "#d9486e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      over: (w, h) =>
        `<rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.16}" fill="#fff6e0"/>`,
    });
    vapeur(x + 86, y - 66, 3, { h: 130, fill: "#dfe6ff" });
  }
  // le tabouret et son coussin, près de l'œil de la lunette
  {
    const x = 520;
    ombreSol(x + 10, FY + 150, 130, 20, { a: 0.5, color: "#0b0d2a" });
    for (const d of [-1, 1])
      P({
        pts: strip(
          [
            [x + d * 66, FY - 40],
            [x + d * 86, FY + 150],
          ],
          15,
        ),
        fill: "#3a2f4a",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
    P({
      pts: rrect(x - 96, FY - 60, 192, 24, 8),
      fill: "#8a6a5a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rrect(x - 88, FY - 96, 176, 42, 20),
      fill: "#d9486e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      extra: dots("p-pois", 0.9),
    });
  }
  // --- la lunette sur son trépied ---
  const LX = 900,
    LY = 590,
    ANG = -13,
    ca = Math.cos((ANG * Math.PI) / 180),
    sa = Math.sin((ANG * Math.PI) / 180),
    surAxe = (d, n = 0) => [LX + d * ca - n * sa, LY + d * sa + n * ca];
  ombreSol(LX + 20, FY + 170, 260, 30, { a: 0.5, color: "#0b0d2a" });
  for (const dx of [-170, 30, 190])
    P({
      pts: strip(
        [
          [LX + dx * 0.08, LY + 50],
          [LX + dx, FY + 170 - Math.abs(dx) * 0.12],
        ],
        20,
        13,
      ),
      fill: dx === 30 ? "#5a4a5a" : "#7a5f58",
      stock: "sugar",
      lift: dx === 30 ? 2 : 5,
      jmp: 0,
    });
  P({ pts: rrect(LX - 34, LY + 6, 68, 64, 14), fill: "#2a2c4a", stock: "sugar", lift: 6, jmp: 0 });
  group(
    {
      pivot: [LX, LY],
      flow: true,
      anim: (t) => ({
        r:
          ANG +
          5 * (1 - EASES.out(lin(t, 0, 0.9))) +
          1.2 * wob(t, 0.9, 2.6, 5) -
          3 * wob(t, Z0 + 1.2, 3, 5),
      }),
    },
    () => {
      // (la lunette est dessinée à plat ; le groupe l'incline)
      // le chercheur, sur le dessus
      P({
        pts: rrect(LX - 150, LY - 78, 190, 26, 10),
        fill: "#2a2c4a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (const dx of [-110, 0])
        P({ pts: rect(LX + dx - 5, LY - 56, 10, 22), fill: "#8b9097", lift: 3, jmp: 0 });
      // le tube
      P({
        pts: rrect(LX - 290, LY - 40, 560, 80, 12),
        fill: "#f4f0e4",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<rect x="0" y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="#b9b3c6" opacity=".6"/><rect x="${w * 0.26}" y="0" width="14" height="${h}" fill="#e2a93b"/><rect x="${w * 0.72}" y="0" width="14" height="${h}" fill="#e2a93b"/>`,
      });
      // le pare-buée (côté ciel) et le porte-oculaire (côté œil)
      P({
        pts: rrect(LX + 250, LY - 50, 120, 100, 12),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        over: (w, h) => `<rect x="${w - 16}" y="0" width="16" height="${h}" fill="#1c4a66"/>`,
      });
      P({
        pts: rrect(LX - 350, LY - 24, 70, 48, 8),
        fill: "#e2a93b",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: rrect(LX - 400, LY - 16, 56, 32, 8),
        fill: "#2a2c4a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(LX - 318, LY + 34, 15, 15, 14),
        smooth: true,
        fill: "#2a2c4a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
    },
  );
  // --- le nounours, assis sur le muret ; son bonnet vert à antennes est posé à côté de lui (puis sur sa tête) ---
  const NX = 1440,
    NS = 0.92,
    devant = (t) => (t > Z0 - 0.5 ? 1 : 0), // à la fin, il est juste devant la lunette
    coucou = (t) =>
      t > Z0
        ? E(t, tNounours - 0.5, tNounours - 0.2) -
          E(t, tTiens - 0.2, tTiens + 0.2) +
          E(t, tProch - 0.1, tProch + 0.3)
        : 0;
  group(
    {
      pivot: [NX, WY - 12],
      flow: true,
      anim: (t) => ({
        x: -175 * devant(t),
        y:
          -12 *
          Math.abs(Math.sin(t * 7)) *
          (t > Z0 ? E(t, Z0, Z0 + 0.2) - E(t, Z0 + 0.9, Z0 + 1.1) : 0),
        r: 2 * Math.sin(t * 1.1) + (t < 2.4 ? 4 * wob(t, 0.5, 2, 3) : 0),
      }),
    },
    () => {
      nounours(NX, WY - 12, {
        s: NS,
        bras: (t, d) =>
          d > 0
            ? 12 + 130 * coucou(t) + 16 * Math.sin(t * 13) * coucou(t)
            : 12 + 26 * (t < 2.4 ? Math.max(0, Math.sin(t * 3)) : 0),
      });
      group({ show: (t) => devant(t) > 0 }, () =>
        bonnetVert(NX, WY - 12 - 210 * NS, NS, { vif: (t) => 0.5 + 0.8 * coucou(t) }),
      );
    },
  );
  // le bonnet posé sur le muret, au début
  group({ show: (t) => devant(t) === 0 }, () => bonnetVert(NX + 170, WY - 16, 0.86));
  // --- les plantes en pot, la lanterne ---
  for (const [x, sd, sc] of [
    [1800, 3, 1],
    [-60, 8, 1.1],
  ]) {
    ombreSol(x + 10, FY + 96, 110, 18, { a: 0.5, color: "#0b0d2a" });
    feuillage(x, FY - 20, 7, { s: 0.75 * sc, fill: "#2f6a5a", seed: sd, vent: 0.5 });
    P({
      pts: [
        [x - 70 * sc, FY - 30],
        [x + 70 * sc, FY - 30],
        [x + 52 * sc, FY + 96],
        [x - 52 * sc, FY + 96],
      ],
      fill: "#b8603a",
      stock: "roche",
      lift: 6,
      jmp: 0,
      over: (w, h) => `<rect x="0" y="0" width="${w}" height="${h * 0.2}" fill="#d98148"/>`,
    });
  }
  {
    const x = 1630,
      y = FY + 120;
    lueur(x, y - 40, 300, 230, "#ffb04a", {
      a: 0.55,
      mid: 0.4,
      flow: true,
      anim: (t) => ({ a: 0.86 + 0.14 * Math.sin(t * 5.3) * Math.sin(t * 1.7) }),
    });
    P({
      pts: rrect(x - 34, y - 100, 68, 100, 8),
      fill: "#2a2c4a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rrect(x - 24, y - 88, 48, 70, 6),
      fill: "#ffd98a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
    });
    P({
      pts: gouttePts(x, y - 44, 13),
      smooth: true,
      fill: "#ff8a1f",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, y - 30],
      flow: true,
      anim: (t) => ({ sx: 1 + 0.12 * Math.sin(t * 11), sy: 1 + 0.1 * Math.sin(t * 7 + 1) }),
    });
    P({ pts: anneau(x, y - 112, 16, 5), fill: "#2a2c4a", stock: "none", lift: 3, jmp: 0 });
  }
  // --- premier plan flou : des feuilles ---
  feuillage(-40, 1120, 6, { layer: "front", s: 1.5, fill: "#16304a", seed: 21, vent: 0.4 });
  feuillage(2010, 1140, 5, { layer: "front", s: 1.4, fill: "#16304a", seed: 33, vent: 0.4 });
  // --- les oiseaux : ils passent en V devant la Lune ---
  {
    const t0 = tTiens - 0.45,
      vx = -220; // px/s
    for (let i = 0; i < 9; i++) {
      const rang = Math.ceil(i / 2),
        cote = i % 2 ? 1 : -1,
        bx = 1500 + rang * 92,
        by = 262 + cote * rang * 46 + (i === 0 ? 0 : 8);
      for (let k = 0; k < 3; k++) {
        const up = [-22, 2, 20][k]; // les ailes : en haut, à plat, en bas
        P({
          layer: "sky",
          pts: [
            [bx - 50, by + up * 1.3],
            [bx - 24, by + up * 0.4 - 7],
            [bx, by - 4],
            [bx + 24, by + up * 0.4 - 7],
            [bx + 50, by + up * 1.3],
            [bx + 24, by + up * 0.4 + 6],
            [bx + 6, by + 10],
            [bx - 22, by + 4],
            [bx - 24, by + up * 0.4 + 6],
          ],
          smooth: true,
          fill: "#7d86d6",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          res: 2,
          flow: true,
          show: (t) => t > t0 && [0, 1, 2, 1][Math.floor((t * 7 + i * 0.37) % 4)] === k,
          anim: (t) => ({ x: vx * (t - t0), y: -3 * (t - t0) + 6 * Math.sin(t * 2 + i) }),
        });
      }
    }
    sfx(tTiens, "vent", 0.3);
  }
  letters("À BIENTÔT !", 700, 96, { layer: "fixed", size: 86, tin: FINZ + 0.25, tout: END + 1 });
  sfx(0.25, "chime", 0.3);
  sfx(0.05, "gratte", 0.25);
  sfx(Z0 + 0.1, "pop", 0.4);
  sfx(FINZ + 0.25, "chime", 0.35);
  S.cam = (t) =>
    t < 10
      ? camKeys([
          [0, { x: 1010, y: 530, z: 1.0 }],
          [1.6, { x: 950, y: 560, z: 1.12 }, "lin"],
          [COUPE.OC1 + 0.1, { x: surAxe(-380)[0] + 30, y: surAxe(-380)[1] - 10, z: 3.4 }, "in"],
        ])(t)
      : camKeys([
          [Z0, { x: 1270, y: 520, z: 1.9 }],
          [tNounours + 0.2, { x: 1250, y: 530, z: 1.62 }, "out"],
          [tTiens - 0.15, { x: 1230, y: 536, z: 1.56 }, "lin"],
          [tOiseaux, { x: 1000, y: 400, z: 1.16 }, "io"],
          [tMaxZ, { x: 960, y: 390, z: 1.2 }, "lin"],
          [tProch - 0.3, { x: 900, y: 380, z: 1.26 }, "lin"],
          [tProch + 0.9, { x: 980, y: 530, z: 1.0 }, "io"],
          [END, { x: 960, y: 520, z: 1.06 }, "lin"],
        ])(t);
  S.ones = (t) => t < 1.2 || (t > COUPE.OC1 - 0.6 && t < 10) || (t > Z0 && t < Z0 + 1.2);
}
{
  // --- Décor O : dans l'oculaire ---
  const S = set(
    "O",
    [
      ["space", 1],
      ["flou", 1, 18],
      ["mask", 0],
    ],
    { res: 2 },
  );
  const t0 = COUPE.OC1,
    tHeure = cue("a-1", "heure"),
    tSeul = cue("a-1", "seul"),
    tPetit = cue("a-1", "petit"),
    tVert = cue("a-1", "vert"),
    tEst = cue("a-1", "Est-ce"),
    tVie = cue("a-1", "vie"),
    G0 = T("g"),
    Z0 = COUPE.OC2,
    tJen = cue("z-1", "j'en"),
    tTout = cue("z-1", "Tout"),
    tAnt = cue("z-1", "antennes");
  const CXo = 960,
    CYo = 540,
    MR = 150;
  P({
    layer: "space",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#10163c",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<radialGradient id="gOc" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#27316a"/><stop offset="1" stop-color="#0b1030"/></radialGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gOc)"/>` +
      Array.from(
        { length: 150 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(1.6 + 3 * rnd(i))}" fill="${i % 6 ? "#fff6dc" : "#bfe3ff"}" opacity="${f1(0.4 + 0.6 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  for (let i = 0; i < 14; i++) {
    const a = rnd(i * 3 + 1) * TAU,
      d = 220 + rnd(i * 5 + 2) * 420,
      r = 7 + rnd(i) * 9;
    P({
      layer: "space",
      pts: starPts(CXo + d * Math.cos(a), CYo + d * 0.8 * Math.sin(a), r, r * 0.36, 4, i),
      fill: i % 4 ? "#ffffff" : "#ffe9a0",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.75 + 0.45 * Math.sin(t * (1.6 + (i % 5) * 0.5) + i) }),
    });
  }
  // le petit bonhomme vert : caché derrière la planète, il sort la tête, fait coucou, et replonge
  const tSort = tPetit - 0.3,
    tCache = tVert + 0.22,
    haut = (t) =>
      kf(t, [
        [tSeul - 0.35, 240],
        [tSeul - 0.15, 150, "out"], // les antennes dépassent
        [tSort, 150],
        [tSort + 0.18, -14, "out"], // il saute
        [tSort + 0.3, 0, "io"],
        [tCache, 0],
        [tCache + 0.14, 250, "in"],
      ]);
  alienVert(CXo + 30, CYo - MR + 26, {
    layer: "space",
    s: 0.6,
    show: (t) => t > tSeul - 0.4 && t < tCache + 0.2,
    anim: (t) => ({ y: haut(t), r: 5 * Math.sin(t * 9) * (t > tSort + 0.3 ? 1 : 0) }),
    bras: (t, d) => (d > 0 ? 150 + 26 * Math.sin((t - tSort) * 24) : 20),
    yeux: (t) => (t > tCache - 0.1 ? 1 : 0),
  });
  planeteMars(CXo, CYo, MR, { layer: "space", spin: 12 });
  sfx(tSeul - 0.3, "tic", 0.4);
  sfx(tSort, "pop", 0.5);
  sfx(tCache, "whoosh", 0.3);
  // à la fin : une grosse chose verte, toute floue, passe devant la lunette…
  {
    const bx = CXo + 80,
      by = CYo + 620,
      entre = (t) =>
        kf(t, [
          [tJen - 0.6, 1],
          [tJen - 0.1, 0.28, "out"],
          [tTout - 0.1, 0.2, "io"],
          [tAnt, 0.05, "io"],
          [COUPE.TER2 + 0.2, 0, "lin"],
        ]);
    group(
      {
        pivot: [bx, by],
        flow: true,
        show: (t) => t > Z0 + 0.5,
        anim: (t) => ({
          x: 900 * entre(t) + 34 * Math.sin(t * 3.1),
          y: 700 * entre(t) + 16 * Math.sin(t * 4.3),
          r: 7 * Math.sin(t * 2.3),
        }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            layer: "flou",
            pts: oval(bx + d * 250, by - 250, 120, 120, 20),
            smooth: true,
            fill: "#a8743f",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            res: 0.5,
          });
        P({
          layer: "flou",
          pts: oval(bx, by, 330, 300, 30),
          smooth: true,
          fill: "#b9814a",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          res: 0.5,
        });
        bonnetVert(bx, by - 150, 4.6, { layer: "flou", res: 0.5, vif: () => 1.6 });
      },
    );
    sfx(tJen - 0.5, "whoosh", 0.3);
  }
  // le rond de l'oculaire : tout le reste est noir
  P({
    layer: "mask",
    pts: trouRond(-120, -120, 2160, 1320, CXo, CYo, 486),
    fill: "#07080f",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "mask",
    pts: bague(CXo, CYo, 494, 22),
    fill: "#1b2247",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "mask",
    pts: oval(CXo, CYo, 500, 500, 40),
    smooth: true,
    fill: "url(#gVig)",
    defs: `<radialGradient id="gVig"><stop offset=".78" stop-color="#07080f" stop-opacity="0"/><stop offset="1" stop-color="#07080f" stop-opacity=".8"/></radialGradient>`,
    stock: "none",
    shade: 0,
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "mask",
    pts: strip(
      Array.from({ length: 12 }, (_, i) => [
        CXo + 452 * Math.cos(-2.5 + i * 0.05),
        CYo + 452 * Math.sin(-2.5 + i * 0.05),
      ]),
      10,
      3,
    ),
    fill: "#bfe3ff",
    stock: "none",
    alpha: 0.4,
    lift: 0,
    rim: false,
    jmp: 0,
  });
  letters("DE LA VIE SUR MARS ?", (1920 - lettersW("DE LA VIE SUR MARS ?", 74)) / 2, 900, {
    layer: "fixed",
    size: 74,
    dt: 0.045,
    tin: tEst + 0.15,
    tout: G0 - 0.12,
    to: [0, 90, 10],
  });
  S.cam = (t) =>
    t < 20
      ? camKeys([
          [t0, { x: CXo, y: CYo, z: 0.8 }],
          [t0 + 0.4, { x: CXo - 16, y: CYo, z: 1.0 }, "out"],
          [tHeure + 0.1, { x: CXo - 70, y: CYo + 6, z: 1.0 }, "lin"],
          [tHeure + 0.32, { x: CXo + 8, y: CYo - 20, z: 1.0 }, "back"],
          [tSeul - 0.1, { x: CXo + 14, y: CYo - 30, z: 1.06 }, "lin"],
          [tPetit, { x: CXo + 20, y: CYo - 90, z: 1.34 }, "io"],
          [tEst, { x: CXo + 20, y: CYo - 84, z: 1.38 }, "lin"],
          [tVie + 0.3, { x: CXo, y: CYo - 30, z: 1.7 }, "io"],
          [G0, { x: CXo, y: CYo - 24, z: 1.82 }, "lin"],
        ])(t)
      : camKeys([
          [Z0, { x: CXo - 10, y: CYo, z: 1.1 }],
          [tJen - 0.2, { x: CXo + 10, y: CYo + 4, z: 1.0 }, "lin"],
          [COUPE.TER2, { x: CXo + 30, y: CYo + 10, z: 1.08 }, "lin"],
        ])(t);
  S.ones = (t) =>
    (t > tSeul - 0.5 && t < tCache + 0.3) ||
    (t > t0 - 0.1 && t < t0 + 0.5) ||
    (t > tHeure && t < tHeure + 0.5);
}
