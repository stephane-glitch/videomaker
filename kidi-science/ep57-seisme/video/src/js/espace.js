/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : l'œuf dur fêlé et la Terre (vue côté océan Pacifique), découpée en plaques ; à droite, l'ongle qui pousse
//           le long d'une règle, aussi lentement qu'une plaque avance. Plus tard : le Japon et le Chili, au bord des plaques.
{
  const S = set(
    "B",
    [
      ["sky", 0.3],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const tSous = cue("b-1", "sous"),
    tCasse = cue("b-1", "cassé"),
    tMorceaux = cue("b-1", "morceaux"),
    tImagine = cue("b-1", "Imagine"),
    tCoquille = cue("b-1", "coquille"),
    tFelee = cue("b-1", "fêlée"),
    tSurface = cue("b-1", "surface"),
    tPareil = cue("b-1", "pareil"),
    B2L = cue("b-2"),
    tOui = cue("b-3", "Oui"),
    tDouzaine = cue("b-3", "douzaine"),
    tPlaques = cue("b-3", "plaques"),
    tBougent = cue("b-3", "bougent"),
    tCenti = cue("b-3", "centimètres"),
    tOngles = cue("b-3", "ongles"),
    C1 = cue("c-1"),
    tSecoue = cue("c-1", "secoue"),
    tOu = cue("e-2", "où"),
    tTouchent = cue("e-2", "touchent"),
    tJapon = cue("e-2", "Japon"),
    tChili = cue("e-2", "Chili");
  const OX = 560, // l'œuf
    OY = 520,
    TX = 1380, // la Terre
    TY = 520,
    R = 250,
    NX = 3000, // le panneau de l'ongle
    tard = (t) => t > COUPE.B2 - 1;
  const g = (u, v) => [TX + u * R, TY + v * R];
  S.ones = (t) =>
    (t > tCasse - 0.1 && t < tMorceaux + 0.5) ||
    (t > tCoquille - 0.2 && t < tFelee + 0.6) ||
    (t > tCenti - 0.5 && t < tCenti + 0.3);
  S.jump = jumpAt([
    [tCasse, 0.5],
    [tMorceaux, 0.4],
    [tCoquille, 0.35],
    [tFelee, 0.5],
  ]);
  sfx(tSous, "pop", 0.35);
  sfx(tCasse - 0.02, "crac", 0.5);
  sfx(tMorceaux, "craque", 0.35);
  sfx(tImagine - 0.25, "whoosh", 0.3);
  sfx(tCoquille, "tic", 0.5);
  sfx(tCoquille + 0.35, "tic", 0.5);
  sfx(tFelee - 0.05, "craque", 0.4);
  sfx(tSurface, "whoosh", 0.25);
  sfx(tBougent, "whoosh", 0.25);
  sfx(tCenti - 0.5, "whoosh", 0.35);
  sfx(tOngles, "pop", 0.35);
  sfx(tSecoue - 0.6, "pop", 0.3);
  sfx(tOu, "chime", 0.3);
  S.cam = camKeys([
    [COUPE.B1, { x: TX, y: 430, z: 1.56 }],
    [tCasse - 0.1, { x: TX, y: 436, z: 1.66 }, "lin"],
    [tMorceaux + 0.6, { x: TX, y: TY, z: 1.26 }],
    [tImagine - 0.3, { x: TX - 6, y: TY, z: 1.3 }, "lin"],
    [tImagine + 0.5, { x: OX + 20, y: OY + 30, z: 1.5 }],
    [tFelee + 0.5, { x: OX + 14, y: OY + 20, z: 1.62 }, "lin"],
    [tSurface + 0.4, { x: 970, y: 540, z: 0.98 }],
    [B2L - 0.1, { x: 980, y: 540, z: 1.02 }, "lin"],
    [B2L + 0.5, { x: TX, y: TY, z: 1.52 }],
    [tDouzaine - 0.2, { x: TX, y: TY, z: 1.58 }, "lin"],
    [tDouzaine + 0.5, { x: TX - 30, y: TY + 10, z: 1.36 }],
    [tCenti - 0.55, { x: TX - 26, y: TY + 10, z: 1.42 }, "lin"],
    [tCenti + 0.15, { x: NX, y: 540, z: 1.08 }],
    [COUPE.A2, { x: NX + 20, y: 548, z: 1.2 }, "lin"],
    [COUPE.B2, { x: TX, y: TY, z: 1.3 }, "hold"],
    [tTouchent, { x: TX, y: TY, z: 1.38 }, "lin"],
    [tJapon + 0.1, { x: TX - 20, y: TY - 20, z: 1.62 }],
    [COUPE.G1, { x: TX + 20, y: TY + 20, z: 1.7 }, "lin"],
  ]);
  // --- le fond : la nuit, les étoiles, une planète ---
  P({
    layer: "sky",
    pts: rect(-700, -500, 5300, 2100),
    fill: "#1b2550",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.8,
    defs: `<radialGradient id="nuitB" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#2c3a78"/><stop offset="1" stop-color="#141b3d"/></radialGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#nuitB)"/>` +
      Array.from({ length: 150 }, (_, i) => {
        const r = 2 + (i % 4);
        return `<circle cx="${f1(rnd(i * 3) * w)}" cy="${f1(rnd(i * 7 + 1) * h)}" r="${r}" fill="${i % 5 ? "#fff6c8" : "#bfe3ff"}" opacity="${0.5 + 0.5 * rnd(i)}"/>`;
      }).join(""),
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "sky",
      pts: starPts(200 + i * 390 + rnd(i) * 150, 120 + rnd(i + 3) * 760, 16, 6, 4, 0),
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 0.7 + 0.4 * Math.sin(t * 2.2 + i * 1.7), r: t * 20 }),
    });
  P({
    layer: "sky",
    pts: oval(2050, 190, 70, 70, 20),
    smooth: true,
    fill: "#e9a45a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.4}" rx="${w * 0.5}" ry="8" fill="#c9783a"/><ellipse cx="${w / 2}" cy="${h * 0.66}" rx="${w * 0.46}" ry="6" fill="#f6c98a"/>`,
  });
  P({
    layer: "sky",
    pts: strip(
      [
        [1950, 214],
        [2150, 166],
      ],
      10,
    ),
    fill: "#f6e7c2",
    stock: "fine",
    lift: 6,
    jmp: 0,
  });
  // --- la Terre, côté Pacifique ---
  lueur(TX, TY, R * 1.5, R * 1.5, "#8fd3ff", { a: 0.5, mid: 0.66 });
  P({
    pts: oval(TX, TY, R, R, 40),
    smooth: true,
    fill: "#3f8fc4",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    defs: `<radialGradient id="merB" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#6fb7e0"/><stop offset=".7" stop-color="#3f8fc4"/><stop offset="1" stop-color="#2a6a9c"/></radialGradient>`,
    over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2}" fill="url(#merB)"/>`,
  });
  const globe = clipbox(TX - R, TY - R, 2 * R, 2 * R, "world", true);
  const terreP = (pts, fill, o = {}) =>
    P({ into: globe, pts, smooth: true, fill, stock: "sugar", lift: 2, jmp: 0, ...o });
  // l'Asie, le Japon, l'Australie
  terreP(
    [
      g(-1.1, -1),
      g(-0.5, -0.98),
      g(-0.42, -0.7),
      g(-0.56, -0.5),
      g(-0.6, -0.2),
      g(-0.74, 0),
      g(-0.7, 0.16),
      g(-1.1, 0.2),
    ],
    "#6fb167",
  );
  for (const [u, v, r] of [
    [-0.4, -0.56, 0.05],
    [-0.42, -0.46, 0.06],
    [-0.47, -0.37, 0.045],
  ])
    terreP(oval(...g(u, v), r * R, r * R * 1.3, 10), "#7fc070");
  terreP(blob(...g(-0.58, 0.5), 0.26 * R, 0.19 * R, 10, 4, 0.14), "#d9b56a");
  terreP(blob(...g(-0.3, 0.74), 0.05 * R, 0.09 * R, 8, 2, 0.1), "#7fc070");
  // l'Amérique du Nord, l'Amérique du Sud
  terreP(
    [
      g(0.46, -1),
      g(1.1, -1),
      g(1.1, -0.1),
      g(0.84, -0.06),
      g(0.7, -0.2),
      g(0.62, -0.44),
      g(0.44, -0.62),
      g(0.36, -0.82),
    ],
    "#6fb167",
  );
  terreP([g(0.7, -0.08), g(0.9, -0.02), g(0.8, 0.06), g(0.7, 0.02)], "#7fc070");
  terreP(
    [
      g(0.68, 0.06),
      g(1.1, 0.04),
      g(1.1, 0.6),
      g(0.82, 0.8),
      g(0.72, 0.9),
      g(0.66, 0.6),
      g(0.6, 0.3),
    ],
    "#7fc070",
  );
  // les pôles
  terreP(
    [g(-1.1, 0.86), g(-0.3, 0.9), g(0.3, 0.86), g(1.1, 0.92), g(1.1, 1.2), g(-1.1, 1.2)],
    "#fdfcf6",
  );
  terreP([g(-0.3, -1.2), g(0.34, -1.2), g(0.3, -0.92), g(0, -0.88), g(-0.26, -0.93)], "#fdfcf6");
  // les plaques, en couleurs
  const PLAQUES = [
    [
      [
        g(-0.36, -0.94),
        g(0.4, -0.84),
        g(0.46, -0.3),
        g(0.3, 0.1),
        g(0.26, 0.62),
        g(0.04, 0.82),
        g(-0.22, 0.52),
        g(-0.44, 0.2),
        g(-0.3, -0.12),
        g(-0.36, -0.5),
      ],
      "#9fe6ff",
    ],
    [
      [
        g(-1.1, -1.1),
        g(-0.36, -0.94),
        g(-0.36, -0.5),
        g(-0.3, -0.12),
        g(-0.44, 0.2),
        g(-1.1, 0.16),
      ],
      "#f08aa8",
    ],
    [[g(-1.1, 0.16), g(-0.44, 0.2), g(-0.22, 0.52), g(0.04, 0.82), g(-1.1, 0.84)], "#f29a2e"],
    [[g(0.4, -0.84), g(1.1, -1.1), g(1.1, -0.04), g(0.58, 0.02), g(0.46, -0.3)], "#d8e86a"],
    [[g(0.3, 0.1), g(0.58, 0.02), g(0.62, 0.72), g(0.26, 0.62)], "#e4572e"],
    [[g(0.58, 0.02), g(1.1, -0.04), g(1.1, 0.84), g(0.62, 0.72)], "#b78fe0"],
    [
      [
        g(-1.1, 0.84),
        g(0.04, 0.82),
        g(0.26, 0.62),
        g(0.62, 0.72),
        g(1.1, 0.84),
        g(1.1, 1.2),
        g(-1.1, 1.2),
      ],
      "#bfe3ff",
    ],
  ];
  PLAQUES.forEach(([pts, fill], i) =>
    P({
      into: globe,
      pts,
      fill,
      stock: "sugar",
      alpha: 0.5,
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      tin: tDouzaine + i * 0.24,
      from: [0, 0, 0],
      snd: i % 2 ? false : "pop",
      flow: true,
      anim: (t) => {
        const k = E(t, tBougent - 0.1, tBougent + 0.5);
        return {
          x: k * 7 * Math.sin(t * 1.4 + i * 1.9),
          y: k * 7 * Math.cos(t * 1.2 + i * 2.3),
          a: 0.75 + 0.25 * Math.sin(t * 3 + i),
        };
      },
    }),
  );
  // les fêlures : le bord des plaques
  const FELURES = [
    [
      g(-0.36, -0.94),
      g(-0.4, -0.7),
      g(-0.33, -0.5),
      g(-0.36, -0.3),
      g(-0.3, -0.12),
      g(-0.4, 0.06),
      g(-0.44, 0.2),
    ],
    [g(-0.44, 0.2), g(-0.3, 0.34), g(-0.22, 0.52), g(-0.08, 0.66), g(0.04, 0.82)],
    [g(0.4, -0.84), g(0.48, -0.6), g(0.42, -0.42), g(0.46, -0.3), g(0.36, -0.1), g(0.3, 0.1)],
    [g(0.3, 0.1), g(0.24, 0.3), g(0.3, 0.46), g(0.26, 0.62), g(0.14, 0.74), g(0.04, 0.82)],
    [g(0.3, 0.1), g(0.44, 0.04), g(0.58, 0.02), g(0.62, 0.2), g(0.58, 0.44), g(0.62, 0.72)],
    [g(-1, 0.18), g(-0.7, 0.2), g(-0.44, 0.2)],
    [g(0.58, 0.02), g(0.8, -0.04), g(1, -0.02)],
    [g(-0.36, -0.94), g(0, -0.86), g(0.4, -0.84)],
  ];
  const tFel = [
    tCasse,
    tCasse + 0.1,
    tCasse + 0.2,
    tMorceaux - 0.1,
    tMorceaux,
    tMorceaux + 0.1,
    tMorceaux + 0.2,
    tCasse + 0.3,
  ];
  FELURES.forEach((cl, i) => {
    P({
      into: globe,
      pts: strip(cl, 9, 6),
      fill: "#2a2320",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      tin: tFel[i],
      from: [0, 0, 0],
      snd: false,
    });
    // le bord des plaques s'allume : c'est là que ça tremble
    P({
      into: globe,
      pts: strip(cl, 20, 16),
      fill: "#ff5a3c",
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tOu - 0.1,
      anim: (t) => ({ a: E(t, tOu - 0.1, tOu + 0.3) * (0.55 + 0.35 * Math.sin(t * 6 + i)) }),
    });
  });
  // le bord du globe, et un reflet
  P({ pts: anneau(TX, TY, R + 3, 10), fill: "#2a6a9c", stock: "sugar", lift: 9, jmp: 0 });
  lueur(TX - 90, TY - 100, 150, 120, "#ffffff", { a: 0.4 });
  // la maison et le nounours, tout en haut : « sous tes pieds »
  group(
    {
      pivot: [TX, TY - R],
      flow: true,
      show: (t) => !tard(t),
      anim: (t) => ({
        y: -14 * Math.abs(wob(t, tCasse, 3, 4)) - 9 * Math.abs(wob(t, tMorceaux, 3, 4)),
        r: 3 * wob(t, tCasse, 4, 4),
      }),
    },
    () => {
      P({
        pts: rect(TX + 30, TY - R - 64, 70, 60),
        fill: "#fbf1dc",
        stock: "fine",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [TX + 20, TY - R - 62],
          [TX + 65, TY - R - 104],
          [TX + 110, TY - R - 62],
        ],
        fill: "#d9642f",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      nounours(TX - 40, TY - R + 2, {
        s: 0.34,
        res: 3,
        peur: (t) => t > tCasse - 0.1,
        bras: (t) => (t > tCasse ? 120 + 20 * Math.sin(t * 14) : 12),
      });
    },
  );
  // les épingles : le Japon, le Chili
  for (const [u, v, tin] of [
    [-0.43, -0.47, tJapon],
    [0.61, 0.44, tChili],
  ]) {
    P({
      pts: anneau(...g(u, v), 34, 9),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 10,
      jmp: 0,
      tin,
      snd: "pop",
      flow: true,
      anim: (t) => ({ s: 1 + 0.2 * Math.sin((t - tin) * 7) }),
    });
    P({
      pts: oval(...g(u, v), 14, 14, 12),
      smooth: true,
      fill: "#e4342b",
      stock: "sugar",
      lift: 11,
      jmp: 0,
      tin,
      snd: false,
    });
  }
  // --- l'œuf dur, dans son coquetier ---
  lueur(OX, OY + 40, 380, 420, "#fff6cf", { a: 0.35 });
  P({
    pts: rrect(OX - 150, OY + 330, 300, 30, 12),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({ pts: rect(OX - 26, OY + 250, 52, 90), fill: "#3f8fc4", stock: "sugar", lift: 5, jmp: 0 });
  group(
    {
      pivot: [OX, OY + 190],
      flow: true,
      anim: (t) => ({
        r:
          2.5 * wob(t, tCoquille, 4, 5) +
          3 * wob(t, tCoquille + 0.35, 4, 5) +
          4 * wob(t, tFelee, 4, 5),
      }),
    },
    () => {
      P({
        pts: oval(OX, OY, 150, 196, 30),
        smooth: true,
        fill: "#f6e3c8",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w * 0.34}" cy="${h * 0.28}" rx="34" ry="52" fill="#fff" opacity=".5" transform="rotate(20 ${w * 0.34} ${h * 0.28})"/>`,
      });
      const e = (u, v) => [OX + u * 150, OY + v * 196];
      [
        [
          [e(-0.3, -0.5), e(-0.16, -0.36), e(-0.24, -0.16), e(-0.06, -0.04), e(-0.12, 0.2)],
          tCoquille,
        ],
        [[e(-0.16, -0.36), e(0.1, -0.44), e(0.26, -0.28), e(0.5, -0.34)], tCoquille + 0.35],
        [[e(-0.06, -0.04), e(0.2, 0.04), e(0.34, 0.26), e(0.56, 0.24)], tFelee],
        [[e(-0.24, -0.16), e(-0.5, -0.06), e(-0.66, 0.12)], tFelee + 0.08],
        [[e(0.2, 0.04), e(0.14, 0.3), e(0.24, 0.5)], tFelee + 0.16],
      ].forEach(([cl, tin]) =>
        P({
          pts: strip(cl, 9, 5),
          fill: "#2a2320",
          stock: "none",
          lift: 0,
          rim: false,
          shade: 0,
          jmp: 0,
          tin,
          from: [0, 0, 0],
          snd: false,
        }),
      );
    },
  );
  P({
    pts: [
      [OX - 140, OY + 110],
      [OX + 140, OY + 110],
      [OX + 96, OY + 262],
      [OX - 96, OY + 262],
    ],
    fill: "#3f8fc4",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    extra: dots("p-pois", 0.6),
  });
  // la petite cuillère qui tape sur la coquille
  group(
    {
      pivot: [OX - 330, OY - 60],
      flow: true,
      show: (t) => t > tImagine + 0.2 && t < tSurface + 0.6,
      anim: (t) => {
        let k = 0;
        for (const c of [tCoquille, tCoquille + 0.35, tFelee])
          k = Math.max(k, 1 - Math.abs(t - c) / 0.12);
        return {
          r: -24 + 24 * clamp(k),
          x:
            -400 * (1 - E(t, tImagine + 0.2, tImagine + 0.7)) -
            500 * E(t, tSurface, tSurface + 0.5),
        };
      },
    },
    () => {
      P({
        pts: strip(
          [
            [OX - 520, OY - 90],
            [OX - 250, OY - 86],
          ],
          20,
          14,
        ),
        fill: "#c3cdd2",
        stock: "fine",
        lift: 12,
        jmp: 0,
      });
      P({
        pts: oval(OX - 200, OY - 86, 56, 36, 16),
        smooth: true,
        fill: "#dfe8e3",
        stock: "fine",
        lift: 13,
        jmp: 0,
      });
    },
  );
  // --- le panneau de l'ongle : une règle, un doigt, une plaque ---
  {
    const y0 = 770, // le haut de la règle
      X0 = NX - 400, // le zéro de la règle
      CM = 65,
      pousse = (t) => E(t, tCenti, C1 + 2.6),
      front = (t) => 3.6 * CM * pousse(t); // 3,6 cm en douze mois
    P({
      pts: rrect(NX - 560, 150, 1120, 800, 30),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 7,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".4"/>`,
    });
    tapeG(NX, 138, -3, null, "world");
    // la règle : 13 centimètres
    P({
      pts: rect(X0 - 40, y0, 940, 96, 3, 2),
      fill: "#f2b134",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      over: (w, h) =>
        Array.from(
          { length: 131 },
          (_, i) =>
            `<rect x="${f1(40 + i * 6.5 - 1)}" width="2" height="${i % 10 === 0 ? 42 : i % 5 === 0 ? 30 : 18}" fill="${INK}"/>`,
        ).join("") +
        Array.from(
          { length: 14 },
          (_, i) =>
            `<text x="${40 + i * 65}" y="${h - 14}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">${i}</text>`,
        ).join(""),
    });
    // le doigt, couché : l'ongle pousse vers la droite
    P({
      pts: rrect(X0 - 420, y0 - 440, 440, 150, 70),
      fill: "#f2c9a0",
      stock: "fine",
      lift: 10,
      jmp: 0,
    });
    P({
      pts: rrect(X0 - 150, y0 - 428, 160, 126, 44),
      fill: "#fbe3d0",
      stock: "fine",
      lift: 3,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w * 0.2} ${h * 0.14}q-${w * 0.16} ${h * 0.36} 0 ${h * 0.72}" stroke="#eab98c" stroke-width="5" fill="none"/>`,
    });
    P({
      pts: rrect(X0 - 26, y0 - 424, 260, 118, 30),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 4,
      jmp: 0,
      pivot: [X0 - 26, y0 - 365],
      flow: true,
      anim: (t) => ({ sx: 0.1 + 0.9 * pousse(t) }),
    });
    // la plaque, avec sa maison : elle avance au même rythme
    group({ pivot: [X0, y0 - 20], flow: true, anim: (t) => ({ x: front(t) }) }, () => {
      P({
        pts: rrect(X0 - 440, y0 - 88, 440, 76, 16),
        fill: "#a8743f",
        stock: "kraft",
        lift: 8,
        jmp: 0,
        extra: dots("p-hach", 0.5),
      });
      P({
        pts: rrect(X0 - 440, y0 - 104, 440, 28, 12),
        fill: "#74b95a",
        stock: "sugar",
        lift: 9,
        jmp: 0,
      });
      P({
        pts: rect(X0 - 150, y0 - 162, 64, 60),
        fill: "#fbf1dc",
        stock: "fine",
        lift: 10,
        jmp: 0,
      });
      P({
        pts: [
          [X0 - 162, y0 - 160],
          [X0 - 118, y0 - 202],
          [X0 - 74, y0 - 160],
        ],
        fill: "#d9642f",
        stock: "sugar",
        lift: 11,
        jmp: 0,
      });
      arbre(X0 - 300, y0 - 102, { s: 0.36, jmp: 0 });
    });
    // le trait rouge : l'ongle et la plaque avancent ensemble
    P({
      pts: rect(X0 - 4, y0 - 450, 8, 500),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: front(t) }),
      over: (w, h) =>
        `<path d="M${w / 2} 0V${h}" stroke="#e4342b" stroke-width="6" stroke-dasharray="18 12" stroke-linecap="round"/>`,
    });
    // les mois qui passent
    P({ pts: rrect(NX + 250, 210, 250, 200, 16), fill: "#fdfcf6", stock: "fine", lift: 8, jmp: 0 });
    P({
      pts: rrect(NX + 250, 210, 250, 60, 16),
      fill: "#d9342b",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="#fff6e0">mois</text>`,
    });
    compteur(NX + 296, 284, 2, (t) => 12 * pousse(t), { w: 72, h: 110, lift: 10, jmp: 0 });
    // l'escargot, qui les double tous les deux
    escargot(NX - 760, y0 + 168, {
      s: 0.8,
      res: 2,
      show: (t) => t > tSecoue - 1.4,
      anim: (t) => ({ sx: -1, x: (t - (tSecoue - 1.4)) * 360 }),
    });
  }
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: oval(-60, 1100, 330, 330, 20),
    smooth: true,
    fill: "#e9a45a",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "la coquille est fêlée", { tin: tFelee + 0.2, tout: tSurface + 0.2 });
  label(110, 70, "la Terre aussi : une douzaine de plaques", {
    tin: tPlaques - 0.3,
    tout: tCenti - 0.6,
  });
  label(110, 70, "quelques centimètres par an", { tin: tCenti + 0.4, tout: COUPE.A2 - 0.25 });
  label(110, 70, "Japon, Chili : au bord des plaques", {
    tin: tJapon + 0.1,
    tout: COUPE.G1 - 0.25,
  });
}
