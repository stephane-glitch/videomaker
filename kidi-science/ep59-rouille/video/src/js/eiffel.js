/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : la tour Eiffel, repeinte tous les sept ans avec soixante tonnes de peinture.
{
  const S = set(
    "D",
    [
      ["sky", 0.25],
      ["far", 0.6],
      ["world", 1],
      ["front", 1.16, 2.4],
    ],
    { res: 2 },
  );
  const tTour = cue("d-2", "tour"),
    tRepeinte = cue("d-2", "repeinte"),
    tSept = cue("d-2", "sept"),
    tSoixante = cue("d-2", "soixante"),
    tTonnes = cue("d-2", "tonnes");
  const CX = 900,
    GY = 930,
    brun = "#8a6a4a";
  S.ones = (t) => t > tSoixante - 0.2 && t < tTonnes + 0.6;
  sfx(tTour, "chime", 0.3);
  sfx(tRepeinte, "whoosh", 0.3);
  sfx(tSept - 0.2, "compteur", 0.3);
  sfx(tSoixante, "pop-gros", 0.35);
  sfx(tSoixante + 0.3, "pop-gros", 0.3);
  sfx(tTonnes, "pop-gros", 0.3);
  S.cam = camKeys([
    [COUPE.D1, { x: CX + 40, y: 620, z: 1.3 }],
    [tRepeinte, { x: CX + 30, y: 520, z: 1.06 }],
    [tSoixante - 0.3, { x: CX + 34, y: 516, z: 1.12 }, "lin"],
    [tSoixante + 0.4, { x: CX + 220, y: 640, z: 1.26 }],
    [COUPE.E1, { x: CX + 226, y: 640, z: 1.34 }, "lin"],
  ]);
  // --- le ciel de Paris ---
  P({
    layer: "sky",
    pts: rect(-500, -500, 2920, 1800),
    fill: "#a9dcf4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    defs: `<linearGradient id="cielD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ee"/><stop offset=".6" stop-color="#d3eefa"/><stop offset="1" stop-color="#fbf3d0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielD)"/>`,
  });
  lueur(300, 200, 520, 520, "#fff7c2", { layer: "sky", a: 0.8 });
  P({
    layer: "sky",
    pts: oval(300, 200, 84, 84, 22),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  cloud(1300, 180, 230, { layer: "sky", drift: 14, wrap: 2700, seed: 5 });
  cloud(500, 380, 170, { layer: "sky", drift: 9, wrap: 2700, seed: 11, alpha: 0.85 });
  // les toits de Paris, au loin
  for (let i = 0; i < 14; i++) {
    const x = -300 + i * 190,
      h = 120 + rnd(i * 3) * 130;
    P({
      layer: "far",
      pts: [
        [x, 960],
        [x, 960 - h],
        [x + 30, 960 - h - 40],
        [x + 150, 960 - h - 40],
        [x + 180, 960 - h],
        [x + 180, 960],
      ],
      fill: i % 2 ? "#cfd6e0" : "#dfe4ea",
      stock: "fine",
      lift: 3,
      jmp: 0,
      over: (w, hh) =>
        `<rect width="${w}" height="${44}" fill="#8fa3b3"/>` +
        Array.from(
          { length: 6 },
          (_, k) =>
            `<rect x="${24 + (k % 3) * 52}" y="${70 + Math.floor(k / 3) * 60}" width="26" height="36" fill="#8fa3b3" opacity=".7"/>`,
        ).join(""),
    });
  }
  // la Seine, les arbres
  P({
    pts: rect(-500, GY - 10, 2920, 600),
    fill: "#74b95a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-500, GY + 70, 2920, 500),
    fill: "#5fb0e0",
    stock: "fine",
    lift: 0,
    pad: 0,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<path d="M${i * 250 + 40} ${30 + (i % 3) * 36}q40 -16 80 0" stroke="#e6f4fa" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      ).join(""),
  });
  for (const [x, s] of [
    [200, 0.8],
    [420, 0.7],
    [1460, 0.75],
    [1700, 0.9],
    [-80, 0.9],
  ])
    arbre(x, GY + 6, { s, jmp: 0 });
  // --- la tour ---
  const jambe = (d) =>
    curve(
      [
        [CX + d * 300, GY],
        [CX + d * 196, GY - 240],
        [CX + d * 96, GY - 470],
        [CX + d * 36, GY - 690],
        [CX + d * 12, GY - 830],
      ],
      6,
    );
  // l'arche du bas : un vrai trou, on voit le ciel au travers
  const arche = Array.from({ length: 19 }, (_, k) => [
    CX + 248 * Math.cos((k / 18) * Math.PI),
    GY - 200 * Math.sin((k / 18) * Math.PI),
  ]);
  const tour = (cTreillis, cPoutre) => {
    P({
      pts: jambe(-1).concat(jambe(1).reverse(), arche),
      fill: cTreillis,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: dots("p-hach", 0.9),
    });
    for (const d of [-1, 1])
      P({
        pts: strip(jambe(d), 62, 12),
        fill: cPoutre,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        extra: dots("p-mesh", 0.5),
      });
    P({ pts: strip(arche, 26), fill: cPoutre, stock: "sugar", lift: 5, jmp: 0 });
    P({
      pts: rrect(CX - 230, GY - 262, 460, 36, 8),
      fill: cPoutre,
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: rrect(CX - 124, GY - 492, 248, 28, 8),
      fill: cPoutre,
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
    P({ pts: rrect(CX - 34, GY - 800, 68, 34, 8), fill: cPoutre, stock: "sugar", lift: 8, jmp: 0 });
    P({ pts: rect(CX - 5, GY - 900, 10, 80), fill: cPoutre, lift: 5, jmp: 0 });
  };
  // la vieille peinture, terne ; puis la neuve, qui arrive pendant que les peintres travaillent
  tour("#a39a8e", "#857b70");
  group(
    {
      pivot: [CX, GY],
      flow: true,
      show: (t) => t > tRepeinte,
      anim: (t) => ({ a: E(t, tRepeinte + 0.1, tSoixante - 0.2) }),
    },
    () => tour("#b98a5c", brun),
  );
  // le drapeau, tout en haut
  P({
    pts: rect(CX + 5, GY - 900, 60, 36),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 4,
    jmp: 0,
    pivot: [CX + 5, GY - 882],
    flow: true,
    anim: (t) => ({ sx: 1 + 0.12 * Math.sin(t * 6), r: 4 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<rect width="${w / 3}" height="${h}" fill="#2f5fb0"/><rect x="${(w * 2) / 3}" width="${w / 3}" height="${h}" fill="#d9342b"/>`,
  });
  // --- les peintres, suspendus à leurs cordes ---
  for (const [i, dx, y0, amp] of [
    [0, -120, GY - 420, 90],
    [1, 70, GY - 600, 70],
    [2, 150, GY - 330, 60],
  ]) {
    const x = CX + dx;
    P({
      pts: rect(x - 2, GY - 800, 4, 520),
      fill: INK,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => t > tRepeinte - 0.3,
    });
    group(
      {
        pivot: [x, y0],
        flow: true,
        show: (t) => t > tRepeinte - 0.3,
        anim: (t) => ({
          y:
            -300 * (1 - EASES.out(lin(t, tRepeinte - 0.3, tRepeinte + 0.4))) +
            amp * Math.sin(t * 1.6 + i * 2),
          r: 6 * Math.sin(t * 3 + i),
        }),
      },
      () => {
        P({
          pts: rrect(x - 22, y0 - 10, 44, 60, 14),
          fill: ["#2f6f8f", "#e4572e", "#3a9d6e"][i],
          stock: "sugar",
          lift: 9,
          jmp: 0,
        });
        P({
          pts: oval(x, y0 - 30, 20, 20, 12),
          smooth: true,
          fill: "#f2c9a0",
          stock: "fine",
          lift: 10,
          jmp: 0,
        });
        P({
          pts: rrect(x - 24, y0 - 54, 48, 20, 10),
          fill: "#ffd84a",
          stock: "sugar",
          lift: 11,
          jmp: 0,
        });
        // le bras et le pinceau, qui vont et viennent
        group(
          { pivot: [x + 16, y0 + 4], flow: true, anim: (t) => ({ r: 30 * Math.sin(t * 9 + i) }) },
          () => {
            P({
              pts: strip(
                [
                  [x + 16, y0 + 4],
                  [x + 60, y0 - 6],
                ],
                12,
              ),
              fill: "#f2c9a0",
              stock: "fine",
              lift: 10,
              jmp: 0,
            });
            P({
              pts: rrect(x + 54, y0 - 26, 20, 40, 6),
              fill: "#b89468",
              stock: "sugar",
              lift: 11,
              jmp: 0,
            });
          },
        );
      },
    );
  }
  // --- les pots de peinture : soixante tonnes ---
  for (let i = 0; i < 6; i++) {
    const x = CX + 380 + (i % 3) * 130,
      y = GY + 20 - Math.floor(i / 3) * 110;
    P({
      pts: rrect(x - 54, y - 100, 108, 100, 10),
      fill: "#dfe8e3",
      stock: "fine",
      lift: 7,
      jmp: 0.6,
      tin: tSoixante - 0.1 + i * 0.12,
      from: [0, -300, 10],
      snd: false,
      over: (w, h) =>
        `<rect y="${h * 0.3}" width="${w}" height="${h * 0.42}" fill="#b89468"/><rect width="${w}" height="10" fill="#8b979c"/>`,
    });
  }
  // les deux cartons : les années, les tonnes
  const carton = (x, titre, n, val, t0, t1) => {
    P({
      layer: "fixed",
      res: 1,
      pts: rrect(x, 250, 90 + n * 80, 190, 16),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 8,
      jmp: 0,
      tin: t0,
      tout: t1,
      to: [0, -80, 6],
      snd: false,
    });
    P({
      layer: "fixed",
      res: 1,
      pts: rrect(x, 250, 90 + n * 80, 58, 16),
      fill: "#d9342b",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: t0,
      tout: t1,
      to: [0, -80, 6],
      snd: false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="36" fill="#fff6e0">${titre}</text>`,
    });
    compteur(x + 45, 320, n, (t) => (t > t0 + 0.05 && t < t1 ? val(t) : NaN), {
      layer: "fixed",
      w: 72,
      h: 106,
      lift: 10,
      jmp: 0,
    });
  };
  carton(
    110,
    "ans",
    1,
    (t) => 1 + 6 * lin(t, tSept - 0.3, tSept + 0.5),
    tSept - 0.4,
    tSoixante - 0.25,
  );
  carton(
    110,
    "tonnes",
    2,
    (t) => 60 * EASES.out(lin(t, tSoixante - 0.1, tTonnes + 0.4)),
    tSoixante,
    COUPE.E1 - 0.1,
  );
  P({
    layer: "front",
    pts: blob(-60, 1080, 360, 240, 12, 4, 0.16),
    smooth: true,
    fill: "#3b8a44",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "la tour Eiffel : repeinte tous les sept ans", {
    tin: tRepeinte + 0.2,
    tout: COUPE.E1 - 0.25,
    fs: 52,
  });
}
