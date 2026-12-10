/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor M : dans la station, près du grand hublot. L'accroche (la boule d'eau qui flotte jusqu'au nez de l'astronaute,
// puis « gloup ») et la fin (le résumé de Zoé, la boule d'eau qui revient, le bâillement qui annonce l'épisode suivant).
{
  const S = set("M", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tOh = cue("a-1", "Oh"),
    tGoutte = cue("a-1", "goutte"),
    tFlotte = cue("a-1", "flotte"),
    tDis = cue("a-1", "Dis"),
    tVivent = cue("a-1", "vivent"),
    A1 = lineEnd("a-1"),
    G0 = T("g"),
    Z0 = T("z"),
    tDormir = cue("z-1", "dormir"),
    tBoire = cue("z-1", "boire"),
    tCourir = cue("z-1", "courir"),
    tRefl = cue("z-1", "réfléchir"),
    Z1 = lineEnd("z-1"),
    tBaille = cue("z-2"),
    tPardon = cue("z-2", "pardon"),
    tTiens = cue("z-3"),
    tProch = cue("z-3", "prochaine"),
    END = SCHED.total;
  // l'astronaute : torse en (AX, AY), taille 1,6 → le nez est en (AX, AY − 224)
  const AX = 800,
    AY = 730,
    K = 1.6;
  const NEZ = [AX, AY - 140 * K],
    BOUCHE = [AX, AY - 112 * K];
  const MAIN = [AX + 60 * K + 137 * K, AY - 60 * K + 37 * K]; // la main droite, bras levé à 75°
  const PAILLE = [MAIN[0] - 70, MAIN[1] - 150];
  const tBlop = 0.75,
    tBoop = tFlotte + 0.15,
    tGloup = A1 + 0.32,
    tRetour = Z1 - 1.5, // la boule d'eau revient à la fin
    tGloup2 = tBaille - 0.42;
  S.ones = (t) =>
    (t > tBlop - 0.2 && t < tBlop + 0.5) ||
    (t > tBoop - 0.3 && t < tBoop + 0.5) ||
    (t > tGloup - 0.5 && t < tGloup + 0.6) ||
    (t > tGloup2 - 0.4 && t < tGloup2 + 0.5);
  S.jump = jumpAt([
    [tGloup, 0.5],
    [tGloup2, 0.4],
  ]);
  sfx(tBlop, "bulles", 0.5);
  sfx(tBoop, "pop", 0.5);
  sfx(tGloup, "gloup", 0.7);
  sfx(tGloup2, "gloup", 0.6);
  S.cam = camKeys([
    [0, { x: MAIN[0] - 60, y: MAIN[1] - 90, z: 2.3 }],
    [tBlop + 0.5, { x: MAIN[0] - 90, y: MAIN[1] - 130, z: 2.2 }, "lin"],
    [tGoutte + 0.5, { x: AX + 110, y: NEZ[1] + 10, z: 2.3 }],
    [tBoop + 0.5, { x: AX + 40, y: NEZ[1], z: 2.6 }, "lin"],
    [tDis + 0.1, { x: AX + 30, y: NEZ[1], z: 2.66 }, "lin"],
    [tVivent + 0.6, { x: 960, y: 540, z: 1.0 }],
    [A1 - 0.25, { x: 955, y: 538, z: 1.03 }, "lin"],
    [tGloup - 0.08, { x: AX + 60, y: NEZ[1] + 40, z: 1.7 }],
    [G0, { x: AX + 60, y: NEZ[1] + 40, z: 1.78 }, "lin"],
    // la fin
    [Z0, { x: 1000, y: 540, z: 1.06 }, "hold"],
    [tRefl, { x: 960, y: 540, z: 1.0 }, "lin"],
    [Z1 + 0.1, { x: AX + 80, y: NEZ[1] + 60, z: 1.5 }],
    [tBaille + 0.1, { x: AX + 70, y: NEZ[1] + 50, z: 1.62 }, "lin"],
    [tPardon + 0.6, { x: AX + 50, y: NEZ[1] + 40, z: 1.9 }],
    [tTiens + 0.6, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 975, y: 535, z: 1.06 }, "lin"],
  ]);
  const hub = moduleISS({
    accent: "#2f6f8f",
    hublot: [1500, 400, 200],
    seed: 2,
    keep: (cx, cy) => !(cx > 1100 && cy < 600),
    rails: [
      [240, 940],
      [1380, 880],
    ],
  });
  // un ordinateur fixé à la paroi, et une photo de famille
  P({
    layer: "board",
    pts: rect(150, 330, 250, 170, 3, 2),
    fill: "#3a4252",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: -3,
  });
  P({
    layer: "board",
    pts: rect(166, 344, 218, 128, 4, 1),
    fill: "#8fd3ff",
    lift: 0,
    jmp: 0,
    rot: -3,
    pivot: [275, 415],
    extra: (w, h) =>
      `<path d="M10 ${h * 0.7}L${w * 0.25} ${h * 0.4}L${w * 0.45} ${h * 0.6}L${w * 0.7} ${h * 0.25}L${w - 10} ${h * 0.5}" stroke="#2f5bd3" stroke-width="7" fill="none"/>`,
  });
  P({
    layer: "board",
    pts: rect(470, 300, 110, 130, 8, 2),
    fill: "#fbf8f0",
    lift: 3,
    jmp: 0,
    rot: 5,
    extra: (w, h) =>
      `<rect x="10" y="10" width="${w - 20}" height="${h - 34}" fill="#f2b134"/><circle cx="${w * 0.36}" cy="${h * 0.42}" r="14" fill="#f2c9a0"/><circle cx="${w * 0.64}" cy="${h * 0.48}" r="11" fill="#f2c9a0"/>`,
  });
  // --- ce qui flotte dans le module : une cuillère, un crayon, une banane, la mascotte ---
  const drift =
    (i, ax = 26, ay = 18) =>
    (t) => ({
      x: ax * Math.sin(t * 0.31 + i * 2.1),
      y: ay * Math.sin(t * 0.43 + i),
      r: (t * (8 + i * 3) + i * 60) * (i % 2 ? 1 : -1),
    });
  P({
    pts: rrect(300, 640, 120, 16, 8),
    fill: "#f2b134",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: drift(1),
    extra: (w, h) =>
      `<rect x="0" y="0" width="22" height="${h}" fill="#e4572e"/><path d="M${w - 20} 0L${w} ${h / 2}L${w - 20} ${h}Z" fill="#fbe9c8"/>`,
  });
  group({ pivot: [1180, 250], flow: true, anim: drift(2, 30, 22) }, () => {
    P({ pts: rrect(1150, 244, 90, 12, 6), fill: "#c5ccd8", lift: 7, jmp: 0 });
    P({
      pts: oval(1140, 250, 26, 18, 12),
      smooth: true,
      fill: "#dfe4ec",
      stock: "fine",
      lift: 7,
      jmp: 0,
    });
  });
  P({
    pts: curveStrip(
      [
        [1700, 760],
        [1740, 800],
        [1800, 806],
        [1850, 770],
      ],
      30,
      5,
    ),
    smooth: true,
    fill: "#f6d04a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    anim: drift(3, 20, 26),
  });
  // la mascotte : un petit ours en peluche attaché par une ficelle
  const OX = 420,
    OY = 740;
  P({
    pts: curveStrip(
      [
        [360, 930],
        [380, 850],
        [OX, OY + 40],
      ],
      4,
    ),
    fill: "#8b95a6",
    lift: 1,
    jmp: 0,
  });
  // des sacs de rangement sanglés à la paroi, une grille d'aération
  for (let i = 0; i < 3; i++)
    P({
      layer: "board",
      pts: rrect(1130 + i * 150, 760 - (i % 2) * 14, 136, 170, 18),
      fill: i === 1 ? "#dfe4ec" : "#f4f6fa",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: (i - 1) * 2,
      extra: (w, h) =>
        `<rect x="0" y="${h * 0.3}" width="${w}" height="16" fill="#2f5bd3"/><rect x="${w * 0.34}" y="${h * 0.56}" width="${w * 0.32}" height="${h * 0.2}" fill="${["#f2b134", "#e4572e", "#3a9d6e"][i]}"/>`,
    });
  P({
    layer: "board",
    pts: rrect(640, 150, 200, 120, 14),
    fill: "#aab3c2",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      [0, 1, 2, 3, 4]
        .map(
          (k) =>
            `<rect x="16" y="${16 + k * 20}" width="${w - 32}" height="9" rx="4" fill="#5d6b80"/>`,
        )
        .join(""),
  });
  for (let i = 0; i < 4; i++)
    P({
      layer: "board",
      pts: rect(60 + i * 64, 620 + (i % 2) * 8, 52, 52, i, 2),
      fill: ["#f2b134", "#d9486e", "#3a9d6e", "#8fd3ff"][i],
      lift: 2,
      jmp: 0,
      rot: (i - 2) * 4,
    });
  group(
    {
      pivot: [OX, OY],
      flow: true,
      anim: (t) => ({
        x: 10 * Math.sin(t * 0.5),
        y: 8 * Math.sin(t * 0.7),
        r: 14 * Math.sin(t * 0.4) + 30 * wob(t, tGloup, 2, 2.5),
      }),
    },
    () => {
      for (const d of [-1, 1]) {
        P({
          pts: oval(OX + d * 30, OY - 78, 16, 16, 10),
          smooth: true,
          fill: "#a8703f",
          lift: 2,
          jmp: 0,
        });
        P({
          pts: oval(OX + d * 40, OY + 6, 16, 22, 10),
          smooth: true,
          fill: "#a8703f",
          lift: 2,
          jmp: 0,
        });
        P({
          pts: oval(OX + d * 22, OY + 58, 18, 20, 10),
          smooth: true,
          fill: "#a8703f",
          lift: 2,
          jmp: 0,
        });
      }
      P({
        pts: oval(OX, OY + 12, 38, 46, 14),
        smooth: true,
        fill: "#bd8450",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(OX, OY - 50, 40, 36, 14),
        smooth: true,
        fill: "#bd8450",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({ pts: oval(OX, OY - 40, 16, 12, 10), smooth: true, fill: "#f0d9b5", lift: 0, jmp: 0 });
      for (const d of [-1, 1])
        P({
          pts: oval(OX + d * 15, OY - 58, 5, 6, 8),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          anim: (t) => ({ sy: t > tBaille + 0.5 && t < tPardon + 0.4 ? 0.15 : 1 }),
        });
      P({ pts: oval(OX, OY - 44, 5, 4, 8), smooth: true, fill: INK, lift: 0, jmp: 0 });
      // elle bâille aussi, à la fin
      P({
        pts: oval(OX, OY - 32, 8, 10, 10),
        smooth: true,
        fill: "#7a2a2a",
        lift: 0,
        jmp: 0,
        show: (t) => t > tBaille + 0.5 && t < tPardon + 0.4,
      });
    },
  );
  // --- l'astronaute ---
  const yawn = (t) => t > tBaille + 0.05 && t < tBaille + 1.25;
  astronaute(AX, AY, {
    s: K,
    res: 2.6,
    coiffe: "queue",
    suit: "#e4572e",
    anim: (t) => {
      const dodo = E(t, tTiens + 1.3, END); // à la fin elle s'endort en flottant… sans s'attacher
      return {
        x: 240 * dodo,
        y:
          12 * Math.sin(t * 0.8) -
          16 * Math.max(0, wob(t, tGloup, 1.6, 3)) -
          14 * Math.max(0, wob(t, tGloup2, 1.6, 3)) -
          60 * dodo,
        r: 2.5 * Math.sin(t * 0.5) + 24 * dodo,
      };
    },
    pose: (t) => {
      const end = t > Z0 - 1;
      const gl = end ? tGloup2 : tGloup;
      // la boule approche : les yeux la suivent, puis louchent quand elle touche le nez
      const near = end ? lin(t, tRetour + 0.6, tGloup2 - 0.3) : lin(t, tGoutte, tBoop);
      const open = t > gl - 0.38 && t < gl + 0.04;
      const happy = t > gl + 0.04 && t < gl + 1.3;
      const y = yawn(t);
      const shrug = E(t, tRefl - 0.1, tRefl + 0.25) * (1 - E(t, Z1, Z1 + 0.4));
      return {
        aR: end
          ? 14 +
            30 * shrug +
            (y ? 120 * E(t, tBaille, tBaille + 0.4) * (1 - E(t, tBaille + 0.9, tBaille + 1.3)) : 0)
          : kf(t, [
              [0, 75],
              [tBlop - 0.12, 75],
              [tBlop, 68, "out"],
              [tBlop + 0.3, 75],
              [tVivent, 75],
              [tVivent + 0.6, 30],
            ]),
        aL: end
          ? 14 +
            30 * shrug +
            (y
              ? 135 *
                E(t, tBaille + 0.05, tBaille + 0.45) *
                (1 - E(t, tBaille + 0.9, tBaille + 1.3))
              : 0)
          : 16 + 6 * Math.sin(t * 0.9),
        lL: -8 + 4 * Math.sin(t * 0.7),
        lR: 6 + 4 * Math.sin(t * 0.6 + 1),
        head:
          (end ? 0 : 5 * (1 - lin(t, tGoutte, tGoutte + 0.5))) -
          7 * (open ? 1 : 0) +
          6 * shrug +
          (y ? -8 : 0),
        mouth: y ? 2 : open ? 2 : t > tBoop && t < tBoop + 0.9 && !end ? 1 : 0,
        eyes:
          y || happy || t > tTiens + 1.5
            ? 1
            : (t > tBoop && t < gl - 0.38 && near >= 1) || (end && t > tRefl && t < Z1)
              ? 2
              : 0,
        look:
          open || happy || y
            ? [0, 0]
            : end
              ? near > 0 && near < 1
                ? [6, 2]
                : [0, 0]
              : t < tGoutte
                ? [7, 1]
                : [lerp(7, 5, near), lerp(1, 6, near)],
        cross: !end && near >= 1,
        hairR: 20 * wob(t, gl, 2, 3),
      };
    },
  });
  // le sachet d'eau, dans la main droite (il part avec le bras quand elle le baisse)
  group(
    {
      pivot: [AX + 60 * K, AY - 60 * K],
      flow: true,
      anim: (t) => ({
        y: 12 * Math.sin(t * 0.8),
        r: -kf(t, [
          [0, 0],
          [tBlop - 0.12, 0],
          [tBlop, -7, "out"],
          [tBlop + 0.3, 0],
          [tVivent, 0],
          [tVivent + 0.6, -45],
        ]),
      }),
      show: (t) => t < Z0 - 1,
    },
    () => {
      P({
        pts: rect(PAILLE[0] + 26, PAILLE[1] + 8, 12, 70),
        fill: "#fbf8f0",
        lift: 3,
        jmp: 0,
        rot: -24,
        pivot: [MAIN[0] - 30, MAIN[1] - 70],
        res: 2.6,
      });
      P({
        pts: [
          [MAIN[0] - 62, MAIN[1] - 78],
          [MAIN[0] + 44, MAIN[1] - 92],
          [MAIN[0] + 62, MAIN[1] + 56],
          [MAIN[0] - 50, MAIN[1] + 66],
        ],
        fill: "#cfd6e0",
        stock: "fine",
        lift: 6,
        jmp: 0,
        res: 2.6,
        pivot: [MAIN[0], MAIN[1]],
        anim: (t) => ({ sx: 1 - 0.16 * Math.max(0, wob(t, tBlop - 0.15, 1.2, 4)) }),
        extra: (w, h) =>
          `<rect x="${w * 0.14}" y="${h * 0.3}" width="${w * 0.72}" height="${h * 0.4}" rx="8" fill="#fbf8f0"/><path d="M${w * 0.5} ${h * 0.36}c-14 20 -18 28 -18 36a18 18 0 0 0 36 0c0 -8 -4 -16 -18 -36z" fill="#4aa8e8"/><path d="M0 ${h * 0.1}H${w}M0 ${h * 0.9}H${w}" stroke="#aab3c2" stroke-width="5"/>`,
      });
      P({
        pts: oval(MAIN[0] + 8, MAIN[1] + 6, 26, 22, 10),
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        res: 2.6,
      });
    },
  );
  // --- la boule d'eau : elle sort de la paille, flotte jusqu'au nez, « boing », puis « gloup » ---
  const B0 = [PAILLE[0] + 6, PAILLE[1] - 8];
  const NB = [NEZ[0] + 50, NEZ[1] + 6]; // posée contre le nez
  bouleEau(0, 0, 38, {
    res: 2.6,
    lift: 9,
    anim: (t) => {
      if (t > Z0 - 1) {
        if (t < tRetour || t > tGloup2 + 0.02) return { o: 0 };
        const u = lin(t, tRetour, tGloup2 - 0.3),
          g = EASES.in(lin(t, tGloup2 - 0.3, tGloup2));
        return {
          x: lerp(lerp(2100, NB[0], EASES.out(u)), BOUCHE[0], g),
          y: lerp(lerp(300, NB[1], EASES.out(u)) + 40 * Math.sin(u * 9) * (1 - u), BOUCHE[1], g),
          s: 1 - 0.75 * g,
        };
      }
      if (t < tBlop - 0.1 || t > tGloup + 0.02) return { o: 0 };
      const grow = EASES.back(lin(t, tBlop - 0.1, tBlop + 0.25));
      const g = EASES.in(lin(t, tGloup - 0.3, tGloup));
      const x = kf(t, [
        [0, B0[0]],
        [tBlop + 0.3, B0[0]],
        [tGoutte, B0[0] - 150, "lin"],
        [tBoop, NB[0], "lin"],
        [tBoop + 0.25, NB[0] + 36, "out"],
        [tBoop + 0.9, NB[0] + 10],
        [A1, NB[0] + 26],
      ]);
      const y = kf(t, [
        [0, B0[1]],
        [tBlop + 0.3, B0[1] - 10],
        [tGoutte, B0[1] - 90, "lin"],
        [tBoop, NB[1], "lin"],
        [tBoop + 0.25, NB[1] - 16, "out"],
        [tBoop + 0.9, NB[1]],
        [A1, NB[1] + 10],
      ]);
      const sq = Math.max(0, wob(t, tBoop, 3, 5));
      return {
        x: lerp(x, BOUCHE[0], g),
        y: lerp(y + 6 * Math.sin(t * 2.2), BOUCHE[1], g),
        s: grow * (1 - 0.75 * g),
        sx: 1 - 0.3 * sq,
        sy: 1 + 0.2 * sq,
      };
    },
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: rect(AX + 110, AY - 400, 54, 58, i, 2),
      fill: ["#fbf8f0", "#ffd84a", "#8fd3ff"][i],
      lift: 5,
      jmp: 0,
      flow: true,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 17}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">z</text>`,
      anim: (t) => {
        if (t < tTiens + 1.7) return { o: 0 };
        const u = ((t - tTiens) * 0.5 + i / 3) % 1,
          dodo = E(t, tTiens + 1.3, END);
        return {
          x: 240 * dodo + u * 130 + 14 * Math.sin(u * 9),
          y: -60 * dodo - u * 190,
          s: 0.5 + u * 0.8,
          r: 14 * Math.sin(u * 7 + i),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  onomato("GLOUP !", tGloup + 0.03, 1080, 300, { size: 150, dur: 1.05, k: 1 });
  // --- la fin : trois pastilles qui résument la vie à bord ---
  const jeton = (i, tin, fill, icon) =>
    P({
      pts: oval(1220 + i * 250, 800 + (i % 2) * 40, 104, 104, 24),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin,
      tout: Z1 + 0.2 + i * 0.07,
      to: [0, 90, 20],
      from: [0, 80, -20],
      snd: "pop",
      rot: (i - 1) * 5,
      flow: true,
      anim: (t) => ({
        r: 4 * Math.sin(t * 2 + i) + 14 * wob(t, tRefl + i * 0.08, 2.2, 3),
        y: 6 * Math.sin(t * 1.4 + i * 2),
      }),
      over: (w, h) => `<g transform="translate(${w / 2} ${h / 2})">${icon}</g>`,
    });
  jeton(
    0,
    tDormir,
    "#3a9d6e",
    `<rect x="-44" y="-58" width="88" height="126" rx="40" fill="#fbf8f0"/><circle cx="0" cy="-30" r="24" fill="#f2c9a0"/><path d="M-12 -30q5 5 10 0M4 -30q5 5 10 0" stroke="#2a2320" stroke-width="4" fill="none"/><path d="M-44 0H44M-44 34H44" stroke="#3a9d6e" stroke-width="8"/>`,
  );
  jeton(
    1,
    tBoire,
    "#f2b134",
    `<path d="M-40 -34H40L30 62H-30Z" fill="#fbf8f0"/><rect x="6" y="-74" width="10" height="56" fill="#fbf8f0" transform="rotate(14 10 -40)"/><path d="M0 -14c-16 22 -20 32 -20 40a20 20 0 0 0 40 0c0 -8 -4 -18 -20 -40z" fill="#f6d04a"/>`,
  );
  jeton(
    2,
    tCourir,
    "#2f6f8f",
    `<path d="M-58 30L-50 -6L-14 -22L6 0L50 10Q64 14 62 36H-58Z" fill="#fbf8f0"/><path d="M-58 30H62" stroke="#e4572e" stroke-width="10"/><path d="M-20 -12l12 14M-6 -18l12 14" stroke="#e4572e" stroke-width="6"/>`,
  );
  // la nuit tombe dans la station quand tout le monde bâille
  P({
    layer: "front",
    pts: rect(-300, -200, 2520, 1480),
    fill: "#10142e",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.25,
    flow: true,
    anim: (t) => {
      const a = 0.34 * E(t, tPardon + 0.2, tTiens + 1.2);
      return a < 0.01 ? { o: 0 } : { a };
    },
  });
  label(520, 900, "La prochaine fois : pourquoi on bâille ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, 90, -4],
  });
}
