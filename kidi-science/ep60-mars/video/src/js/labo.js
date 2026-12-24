/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le laboratoire, sur Terre. Le savant regarde la roche tachetée de très près, à la loupe
//           (son œil devient énorme)… mais pour l'instant, personne ne sait : des points d'interrogation partout.
{
  const S = set(
    "B",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.2, 3],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.LAB1,
    tSavants = cue("d-3", "savants"),
    tTres = cue("d-3", "très"),
    tPres = cue("d-3", "près"),
    tMais = cue("d-3", "Mais"),
    tAucune = cue("d-3", "aucune"),
    tPreuve = cue("d-3", "preuve"),
    tPersonne = cue("d-3", "Personne"),
    tSait = cue("d-3", "sait"),
    tEncore = cue("d-3", "encore"),
    FIN = COUPE.SOL4;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // --- le mur ---
  P({
    layer: "board",
    pts: rect(-400, -300, 2720, 1700),
    fill: "#cfe0dc",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-raies", 0.5),
    defs: `<linearGradient id="gMurB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a2a" stop-opacity=".22"/><stop offset=".3" stop-color="#0b2a2a" stop-opacity="0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gMurB)"/>`,
  });
  P({
    layer: "board",
    pts: rect(-400, 690, 2720, 600),
    fill: "#8fb0ac",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 0.5),
  });
  P({
    layer: "board",
    pts: rect(-400, 672, 2720, 30, 3, 2),
    fill: "#f4f0e4",
    stock: "fine",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  // --- le grand écran : la photo de la roche envoyée par le robot ---
  const EX = 520,
    EY = 370,
    EW = 760,
    EH = 470;
  P({
    layer: "board",
    pts: rrect(EX - EW / 2 - 26, EY - EH / 2 - 26, EW + 52, EH + 52, 24),
    fill: "#2a2c33",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(EX - EW / 2, EY - EH / 2, EW, EH),
    fill: "#b0563a",
    stock: "roche",
    lift: 0,
    rim: false,
    jmp: 0,
    defs: `<radialGradient id="gRocB" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#c4683f"/><stop offset="1" stop-color="#8f3f26"/></radialGradient>`,
    extra: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gRocB)"/><path d="M0 ${h * 0.1}Q${w * 0.4} ${h * 0.2} ${w} ${h * 0.02}V${h * 0.16}Q${w * 0.4} ${h * 0.34} 0 ${h * 0.22}Z" fill="#f3ead8"/><path d="M0 ${h * 0.84}Q${w * 0.5} ${h * 0.74} ${w} ${h * 0.88}V${h}H0Z" fill="#f3ead8"/>`;
      for (const [u, v, r] of [
        [0.2, 0.44, 30],
        [0.36, 0.6, 22],
        [0.46, 0.4, 34],
        [0.6, 0.58, 26],
        [0.72, 0.42, 24],
        [0.84, 0.62, 30],
        [0.12, 0.66, 18],
        [0.3, 0.3, 16],
      ])
        d += `<ellipse cx="${w * u}" cy="${h * v}" rx="${r}" ry="${r * 0.84}" fill="#f1e0c8" stroke="#2f1f1c" stroke-width="7"/>`;
      return d;
    },
  });
  lueur(EX, EY, 620, 420, "#ffd9b0", { layer: "board", a: 0.3, mid: 0.6 });
  // le grand point d'interrogation, sur l'écran (« aucune preuve de vie »)
  P({
    layer: "board",
    pts: oval(EX, EY, 150, 150, 36),
    smooth: true,
    fill: "#f7f0dc",
    stock: "coton",
    lift: 10,
    jmp: 0,
    tin: tAucune - 0.12,
    from: [0, -120, -20],
    snd: "pop",
    flow: true,
    anim: (t) => ({
      r: 8 * wob(t, tAucune + 0.1, 2.6, 4) + 4 * Math.sin(t * 2.4),
      s: 1 + 0.06 * Math.sin(t * 5),
    }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="250" fill="#d9342b">?</text>`,
  });
  // --- l'étagère : des classeurs, un globe de Mars, la maquette du robot ---
  P({
    layer: "board",
    pts: rect(1340, 330, 620, 26, 3, 2),
    fill: "#8a6a5a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    extra: dots("p-planches", 0.8),
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: rect(1370 + i * 46, 330 - 150 - (i % 3) * 14, 40, 150 + (i % 3) * 14, i, 2),
      fill: ["#2f6f8f", "#e4572e", "#f2b134", "#3a9d6e", "#d9486e", "#6a7fd0"][i],
      stock: "sugar",
      lift: 4,
      jmp: 0,
      rot: i === 5 ? 8 : 0,
      over: (w, h) =>
        `<rect x="8" y="${h * 0.16}" width="${w - 16}" height="${h * 0.2}" fill="#fff6e0" opacity=".85"/>`,
    });
  planeteMars(1760, 250, 74, { layer: "board", spin: 14 });
  P({
    layer: "board",
    pts: rrect(1736, 318, 48, 16, 5),
    fill: "#4d5157",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // une affiche : la fusée
  P({
    layer: "board",
    pts: rect(1420, 430, 200, 220, 4, 3),
    fill: "#1c2050",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -2,
  });
  fusee(1520, 540, { s: 0.42, layer: "board" });
  // l'horloge
  horloge(1200, 150, 62, { layer: "board" });
  // --- le savant ---
  const SXs = 1210,
    SYs = 1090,
    SS = 0.92,
    loupe = (t) => E(t, tSavants - 0.1, tTres - 0.1) - E(t, tMais - 0.25, tMais + 0.2), // la loupe devant l'œil
    hausse = (t) => bump(t, tPersonne - 0.2, FIN + 1); // il hausse les épaules
  savant(SXs, SYs, {
    s: SS,
    hair: "#8a8f98",
    tie: "#2f6f8f",
    moustache: true,
    anim: (t) => ({
      y:
        14 * loupe(t) -
        12 * Math.abs(Math.sin((t - tPersonne) * 7)) * bump(t, tPersonne - 0.1, tPersonne + 0.8),
      r: -3 * loupe(t),
    }),
    pose: (t) => ({
      aL: 8 + 96 * hausse(t),
      aR: 8 + 120 * loupe(t) + 96 * hausse(t),
      head:
        -6 * loupe(t) +
        9 * Math.sin((t - tMais) * 9) * bump(t, tAucune - 0.3, tPersonne - 0.2) +
        5 * hausse(t) * Math.sin(t * 3),
      brows: 0.9 * loupe(t) + hausse(t),
      eyes: hausse(t) > 0.5 ? 2 : modulo(t, 2.9) < 0.12 ? 1 : 0,
      mouth: loupe(t) > 0.5 ? 1 : hausse(t) > 0.5 ? 1 : t > tMais && t < tPersonne ? 2 : 0,
      look: loupe(t) > 0.5 ? [0, 4] : [5 * Math.sin(t * 1.3), 2],
    }),
  });
  // la loupe : elle monte devant son œil, qui devient énorme
  {
    const tete = [SXs + 32 * SS, SYs - 590 * SS],
      bas = [SXs + 250, SYs - 300],
      R = 104;
    group(
      {
        pivot: tete,
        flow: true,
        show: (t) => t > tSavants - 0.3 && t < tMais + 0.35,
        anim: (t) => {
          const u = loupe(t);
          return {
            x: (bas[0] - tete[0]) * (1 - u),
            y: (bas[1] - tete[1]) * (1 - u) + 14 * u - 3 * u * Math.sin(t * 2),
            r: 20 * (1 - u) + 3 * Math.sin(t * 1.7),
            s: 0.6 + 0.4 * u,
          };
        },
      },
      () => {
        // le manche
        P({
          pts: strip(
            [
              [tete[0] + R * 0.66, tete[1] + R * 0.66],
              [tete[0] + R * 1.7, tete[1] + R * 1.7],
            ],
            30,
          ),
          fill: "#8a6a5a",
          stock: "sugar",
          lift: 12,
          jmp: 0,
        });
        // le verre, et l'œil grossi
        P({
          pts: oval(tete[0], tete[1], R, R, 36),
          smooth: true,
          fill: "#eaf7fb",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
        const voit = (t) => loupe(t) > 0.6;
        P({
          pts: oval(tete[0], tete[1], R * 0.78, R * 0.66, 30),
          smooth: true,
          fill: "#ffffff",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => voit(t) && !(modulo(t, 1.3) < 0.1),
        });
        P({
          pts: oval(tete[0], tete[1], R * 0.42, R * 0.42, 24),
          smooth: true,
          fill: "#5a8f6a",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          flow: true,
          show: (t) => voit(t) && !(modulo(t, 1.3) < 0.1),
          anim: (t) => ({
            x: 22 * Math.sin((t - tTres) * 4.4),
            y: 6 * Math.cos((t - tTres) * 3.1),
          }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.22}" fill="#1c1d22"/><circle cx="${w * 0.38}" cy="${h * 0.36}" r="${w * 0.1}" fill="#fff"/>`,
        });
        // la paupière, quand il cligne
        P({
          pts: strip(
            curve(
              [
                [tete[0] - R * 0.7, tete[1]],
                [tete[0], tete[1] + R * 0.2],
                [tete[0] + R * 0.7, tete[1]],
              ],
              5,
            ),
            12,
          ),
          fill: "#5a3a26",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => voit(t) && modulo(t, 1.3) < 0.1,
        });
        P({
          pts: bague(tete[0], tete[1], R, 20, 48),
          fill: "#2a2c33",
          stock: "sugar",
          lift: 12,
          jmp: 0,
        });
        P({
          pts: strip(
            Array.from({ length: 9 }, (_, i) => [
              tete[0] + R * 0.74 * Math.cos(-2.6 + i * 0.09),
              tete[1] + R * 0.74 * Math.sin(-2.6 + i * 0.09),
            ]),
            10,
            3,
          ),
          fill: "#ffffff",
          stock: "none",
          alpha: 0.8,
          lift: 0,
          rim: false,
          jmp: 0,
        });
      },
    );
    sfx(tTres - 0.2, "pop", 0.35);
  }
  // --- le bureau, devant lui : le clavier, la tasse, la roche sur son plateau, la lampe ---
  const DY = 800;
  P({
    pts: rect(-400, DY + 24, 2720, 700),
    fill: "#6f5648",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 0.7),
  });
  P({
    pts: rect(-400, DY - 10, 2720, 44, 3, 3),
    fill: "#a8826a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 0.6),
  });
  // le plateau et le morceau de roche
  P({
    pts: rrect(SXs - 190, DY - 34, 380, 30, 10),
    fill: "#f4f0e4",
    stock: "fine",
    lift: 9,
    jmp: 0,
  });
  P({
    pts: [
      [SXs - 130, DY - 30],
      [SXs - 110, DY - 96],
      [SXs - 30, DY - 120],
      [SXs + 80, DY - 106],
      [SXs + 130, DY - 30],
    ],
    fill: "#b0563a",
    stock: "roche",
    lift: 10,
    jmp: 0,
    extra: (w, h) =>
      [
        [0.3, 0.5, 13],
        [0.5, 0.36, 15],
        [0.68, 0.56, 12],
        [0.46, 0.72, 9],
      ]
        .map(
          ([u, v, r]) =>
            `<ellipse cx="${w * u}" cy="${h * v}" rx="${r}" ry="${r * 0.84}" fill="#f1e0c8" stroke="#2f1f1c" stroke-width="5"/>`,
        )
        .join(""),
  });
  // la lumière chaude d'une lampe, sur le bureau
  lueur(SXs - 60, DY - 120, 420, 260, "#ffe9a0", { a: 0.4, mid: 0.5 });
  // le clavier, la tasse qui fume
  P({
    pts: rrect(560, DY - 30, 330, 26, 8),
    fill: "#e9e4d6",
    stock: "fine",
    lift: 9,
    jmp: 0,
    extra: dots("p-mesh", 0.25),
  });
  P({ pts: anneau(1010, DY - 50, 17, 7), fill: "#2f6f8f", stock: "sugar", lift: 8, jmp: 0 });
  P({
    pts: rrect(936, DY - 84, 70, 72, 10),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="15" fill="#cf6a30"/>`,
  });
  vapeur(970, DY - 90, 3, { h: 130, fill: "#ffffff" });
  // des feuilles de notes
  for (const [x, r] of [
    [330, -6],
    [410, 5],
  ])
    P({
      pts: rect(x, DY - 26, 150, 22, x, 2),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 7,
      jmp: 0,
      rot: r,
    });
  // --- les points d'interrogation, autour de sa tête (« personne ne sait encore ») ---
  for (const [i, dx, dy, sz, col] of [
    [0, -230, -640, 150, "#e4572e"],
    [1, 220, -700, 190, "#2f6f8f"],
    [2, 30, -820, 130, "#f2b134"],
    [3, 330, -520, 110, "#3a9d6e"],
  ])
    P({
      pts: rect(SXs + dx - sz * 0.4, SYs * 1 + dy - sz * 0.5, sz * 0.8, sz, i, 4),
      fill: col,
      stock: "sugar",
      lift: 12,
      jmp: 0,
      rot: (i % 2 ? 1 : -1) * 10,
      tin: tPersonne - 0.1 + i * 0.22,
      from: [0, 80, 30 * (i % 2 ? 1 : -1)],
      snd: "pop",
      flow: true,
      anim: (t) => ({ y: 10 * Math.sin(t * 3 + i * 1.7), r: 7 * Math.sin(t * 2.2 + i) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.82}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${sz * 0.9}" fill="#fff6e0">?</text>`,
    });
  // --- premier plan flou : une plante, le bord d'un microscope ---
  feuillage(-60, 1140, 6, { layer: "front", s: 1.3, fill: "#3a7a5a", seed: 4, vent: 0.3 });
  P({
    layer: "front",
    pts: rrect(1700, 820, 320, 400, 40),
    fill: "#2a2c33",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  S.cam = camKeys([
    [t0 - 0.2, { x: 860, y: 540, z: 1.05 }],
    [tSavants + 0.1, { x: 980, y: 540, z: 1.1 }, "out"],
    [tTres + 0.15, { x: SXs + 20, y: SYs - 590 * SS + 40, z: 2.0 }, "io"],
    [tMais - 0.3, { x: SXs + 24, y: SYs - 590 * SS + 44, z: 2.1 }, "lin"],
    [tAucune - 0.2, { x: 900, y: 500, z: 1.12 }, "io"],
    [tPersonne - 0.2, { x: 880, y: 500, z: 1.16 }, "lin"],
    [tSait, { x: SXs - 60, y: 470, z: 1.42 }, "io"],
    [FIN + 0.2, { x: SXs - 50, y: 466, z: 1.5 }, "lin"],
  ]);
  S.ones = (t) =>
    (t > tSavants - 0.2 && t < tTres + 0.3) ||
    (t > tMais - 0.3 && t < tAucune + 0.6) ||
    (t > tPersonne - 0.2 && t < tPersonne + 1.2);
}
