/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : le laboratoire de Percy Spencer, en 1945. Le chocolat qui fond dans la poche, le maïs qui éclate,
//           l'œuf qui explose à la figure d'un collègue.
{
  const S = set(
    "E",
    [
      ["board", 0.92],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 1.8 },
  );
  const E0 = T("e"),
    tSais = cue("e-1", "sais"),
    tChoco = cue("e-1", "chocolat"),
    tEn = cue("e-1", "1945") - 0.15,
    t1945 = cue("e-1", "1945"),
    tIng = cue("e-1", "ingénieur"),
    tPercy = cue("e-1", "Percy"),
    tTrav = cue("e-1", "travaillait"),
    tRadars = cue("e-1", "radars"),
    tUn = cue("e-1", "Un", 1),
    tBarre = cue("e-1", "barre"),
    tPoche = cue("e-1", "poche"),
    tFondu = cue("e-1", "fondu"),
    E2 = cue("e-2"),
    tMais = cue("e-2", "maïs"),
    POPS = [cue("e-2", "pop", 0), cue("e-2", "pop", 1), cue("e-2", "pop", 2)],
    tPopcorn = cue("e-2", "pop", 3),
    tPuis = cue("e-2", "Puis"),
    tOeuf = cue("e-2", "œuf"),
    tExplose = cue("e-2", "explosé"),
    tFigure = cue("e-2", "figure"),
    tCollegue = cue("e-2", "collègue"),
    E3 = cue("e-3") - 0.3;
  const PX = 1340,
    PY = 930,
    PS = 1.05,
    POCHE = [PX - 62 * PS, PY - 404 * PS],
    TABLE = 650,
    MG = [960, 560], // le magnétron du radar, sur l'établi
    GR = [800, TABLE], // là où on pose le maïs, puis l'œuf
    CX = 500; // le collègue
  const fond = (t) => E(t, tFondu - 0.35, tFondu + 1.4); // le chocolat fond
  const tBoum = tExplose + 0.12;
  // d'autres grains éclatent après les trois premiers
  const GRAINS = [
    [-70, POPS[0]],
    [0, POPS[1]],
    [70, POPS[2]],
    [-36, tPopcorn - 0.3],
    [34, tPopcorn - 0.12],
    [-104, tPopcorn + 0.08],
    [104, tPopcorn + 0.25],
  ];
  S.ones = (t) =>
    GRAINS.some(([, p]) => t > p - 0.08 && t < p + 0.5) ||
    (t > tBoum - 0.5 && t < tBoum + 0.9) ||
    (t > tFondu - 0.4 && t < tFondu + 0.3);
  S.jump = jumpAt([...POPS.map((p) => [p, 0.4]), [tBoum, 1]]);
  sfx(E0 + 0.3, "chime", 0.25);
  sfx(t1945 - 0.05, "pop", 0.4);
  sfx(tRadars - 0.2, "vibreur", 0.25);
  sfx(tFondu - 0.2, "bulles", 0.35);
  sfx(tFondu + 0.9, "goutte", 0.5);
  sfx(tMais - 0.3, "tic", 0.4);
  GRAINS.forEach(([, p], i) => sfx(p, "pop-gros", i < 3 ? 0.45 : 0.3));
  sfx(tOeuf - 0.3, "tic", 0.4);
  sfx(tOeuf + 0.35, "craque", 0.4);
  sfx(tBoum, "plouf", 0.55);
  sfx(tBoum + 0.02, "pop-gros", 0.5);
  S.cam = camKeys([
    [E0, { x: POCHE[0] + 6, y: POCHE[1] - 30, z: 3.0 }],
    [tChoco + 0.7, { x: POCHE[0] + 10, y: POCHE[1] - 44, z: 2.65 }, "lin"],
    [tEn + 0.95, { x: 960, y: 540, z: 1.0 }],
    [tPercy - 0.05, { x: 1000, y: 532, z: 1.05 }, "lin"],
    [tPercy + 0.65, { x: 1320, y: 440, z: 1.75 }],
    [tTrav - 0.05, { x: 1326, y: 436, z: 1.82 }, "lin"],
    [tTrav + 0.7, { x: 760, y: 470, z: 1.32 }],
    [tUn, { x: 800, y: 474, z: 1.38 }, "lin"],
    [tBarre + 0.3, { x: 1296, y: 470, z: 2.3 }],
    [tFondu, { x: 1290, y: 500, z: 2.55 }, "lin"],
    [E2 - 0.1, { x: 1286, y: 520, z: 2.7 }, "lin"],
    [tMais - 0.1, { x: 1020, y: 540, z: 1.5 }],
    [tPuis - 0.1, { x: 1030, y: 520, z: 1.56 }, "lin"],
    [tPuis + 0.6, { x: 830, y: 520, z: 1.55 }],
    [tBoum - 0.05, { x: 820, y: 505, z: 1.7 }, "lin"],
    [tBoum + 0.55, { x: 760, y: 420, z: 2.2 }],
    [E3, { x: 766, y: 416, z: 2.32 }, "lin"],
  ]);

  // --- les murs, le sol en damier ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 1420),
    fill: "#9bb08a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 0.8),
  });
  lueur(420, 380, 900, 620, "#fff6cf", { layer: "board", a: 0.5 });
  P({
    layer: "board",
    pts: rect(-700, 700, 3320, 190),
    fill: "#7a8c6a",
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-700, 880, 3320, 700),
    fill: "#e3d2a8",
    stock: "fine",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-damier", 1),
  });
  P({ pts: rect(-700, 862, 3320, 26), fill: "#6d4a2a", stock: "kraft", lift: 5, pad: 0, jmp: 0 });
  // la fenêtre : dehors, une antenne de radar qui tourne
  {
    const fx = 80,
      fy = 110,
      fw = 400,
      fh = 420;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#bfe0ee",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 90, fy + 90, 170, { into: box, drift: 12, wrap: 640, lift: 2 });
    P({
      into: box,
      pts: band(fx - 40, fx + fw + 40, fy + 330, fy + 460, 3, 18, 110),
      smooth: true,
      fill: "#8fb37a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: [
        [fx + 236, fy + 380],
        [fx + 252, fy + 190],
        [fx + 268, fy + 190],
        [fx + 284, fy + 380],
      ],
      fill: "#6c7a80",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: [
        [fx + 140, fy + 110],
        [fx + 380, fy + 110],
        [fx + 350, fy + 180],
        [fx + 260, fy + 206],
        [fx + 170, fy + 180],
      ],
      smooth: true,
      fill: "#c3cdd2",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [fx + 260, fy + 150],
      flow: true,
      over: (w, h) =>
        `<path d="M${w * 0.14} ${h * 0.2}H${w * 0.86}M${w * 0.5} ${h * 0.05}V${h * 0.9}M${w * 0.3} ${h * 0.1}V${h * 0.75}M${w * 0.7} ${h * 0.1}V${h * 0.75}" stroke="#8f9ba3" stroke-width="4" fill="none"/>`,
      anim: (t) => ({ sx: Math.cos(t * 1.4), r: -6 }),
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#efe6d0", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#efe6d0", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx, fy + fh * 0.5, fw, 16), fill: "#efe6d0", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 28, 4, 2), fill: "#d9cdb4", lift: 9, jmp: 0.3 });
  }
  // le tableau noir et ses ondes à la craie
  P({
    pts: rect(1500, 110, 380, 300, 5, 3),
    fill: "#2f4a3c",
    stock: "sugar",
    lift: 4,
    jmp: 0.3,
    over: (w, h) =>
      `<path d="M30 ${h * 0.3}q30 -60 60 0t60 0t60 0t60 0t60 0" stroke="#f3efe0" stroke-width="5" fill="none" opacity=".85"/><path d="M30 ${h * 0.62}q15 -40 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0" stroke="#f6d9e8" stroke-width="5" fill="none" opacity=".85"/><path d="M40 ${h * 0.86}h90M150 ${h * 0.86}h60" stroke="#f3efe0" stroke-width="5" opacity=".6"/>`,
  });
  P({ pts: cadre(1500, 110, 380, 300, 4, 22), fill: "#8a5a32", stock: "kraft", lift: 7, jmp: 0.3 });
  // l'affiche au mur
  P({
    pts: rect(600, 150, 190, 250, 7, 4),
    fill: "#f2e3bd",
    stock: "fine",
    lift: 5,
    jmp: 0.4,
    rot: -2,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.42}" r="52" fill="none" stroke="#2f6f8f" stroke-width="8"/><circle cx="${w / 2}" cy="${h * 0.42}" r="26" fill="none" stroke="#2f6f8f" stroke-width="6"/><path d="M${w / 2} ${h * 0.42}l40 -34" stroke="#d9342b" stroke-width="7" stroke-linecap="round"/><rect x="30" y="${h * 0.76}" width="${w - 60}" height="12" rx="6" fill="#8a7a5a"/>`,
  });
  pin(695, 162, "world");
  // « 1945 » en lettres découpées
  letters("1945", 880, 96, {
    size: 120,
    tin: t1945 - 0.05,
    shift: 1,
    jmp: 0.6,
    anim: (t, st, i) => ({ y: -10 * Math.max(0, wob(t, t1945 + 0.35 + i * 0.07, 3, 6)) }),
  });

  // --- le collègue (il arrive pour voir l'œuf… de trop près) ---
  savant(CX, PY - 10, {
    s: 1.0,
    hair: "#c9a35a",
    tie: "#2f6f8f",
    lunettes: false,
    moustache: true,
    show: (t) => t > tPuis - 0.5,
    anim: (t) => {
      const u = EASES.out(lin(t, tPuis - 0.45, tPuis + 0.35)),
        lean = E(t, tOeuf - 0.1, tOeuf + 0.5),
        back = EASES.out(lin(t, tBoum, tBoum + 0.18));
      return {
        x: -700 * (1 - u),
        r: 27 * lean - 22 * back + 5 * wob(t, tBoum + 0.18, 3, 5),
        y: -14 * Math.abs(Math.sin((t - tPuis) * 11)) * (1 - u),
      };
    },
    pose: (t) => ({
      aL: 14,
      aR: t > tBoum ? 70 : 20 + 30 * E(t, tOeuf, tOeuf + 0.4),
      head: t > tBoum ? -8 + 4 * Math.sin((t - tBoum) * 7) : 6 * E(t, tOeuf, tOeuf + 0.4),
      eyes: t > tBoum ? 1 : t > tOeuf ? 2 : 0,
      brows: t > tOeuf ? 1 : 0,
      mouth: t > tBoum ? 2 : t > tOeuf ? 1 : 0,
      look: [5, 6],
    }),
    // le jaune d'œuf sur la figure
    tete: (q, base) => {
      P({
        ...base,
        pts: blob(q(6, -600)[0], q(6, -600)[1], 76, 60, 12, 4, 0.22),
        smooth: true,
        fill: "#fbf6e6",
        stock: "fine",
        lift: 3,
        show: (t) => t > tBoum + 0.06,
      });
      P({
        ...base,
        pts: oval(q(14, -606)[0], q(14, -606)[1], 30, 28, 14),
        smooth: true,
        fill: "#f6b21a",
        stock: "sugar",
        lift: 3,
        flow: true,
        show: (t) => t > tBoum + 0.06,
        anim: (t) => ({ y: 30 * E(t, tBoum + 0.3, tBoum + 2) }),
        over: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="7" ry="5" fill="#fff" opacity=".7"/>`,
      });
      P({
        ...base,
        pts: gouttePts(q(-40, -548)[0], q(-40, -548)[1], 14),
        smooth: true,
        fill: "#fbf6e6",
        lift: 2,
        rot: 180,
        flow: true,
        show: (t) => t > tBoum + 0.3,
        anim: (t) => ({
          y: 70 * EASES.in(lin(t, tBoum + 0.3, tBoum + 1.6)),
          sy: 1 + 0.6 * lin(t, tBoum + 0.3, tBoum + 1.6),
        }),
      });
    },
  });

  // --- l'établi et ses appareils ---
  for (const dx of [500, 1070])
    P({
      pts: rect(dx, TABLE + 30, 34, 240, 3, 2),
      fill: "#6d4a2a",
      stock: "kraft",
      lift: 4,
      jmp: 0.2,
    });
  P({
    pts: rect(470, TABLE + 60, 660, 30, 3, 2),
    fill: "#7d5632",
    stock: "kraft",
    lift: 3,
    jmp: 0.2,
  });
  P({
    pts: rect(440, TABLE, 720, 40, 4, 2),
    fill: "#a8743f",
    stock: "kraft",
    lift: 10,
    jmp: 0.2,
    extra: (w, h) => `<rect width="${w}" height="8" fill="#e7c08a" opacity=".5"/>`,
  });
  // la boîte à cadrans
  P({
    pts: rrect(1040, TABLE - 150, 110, 150, 10),
    fill: "#5f6b70",
    stock: "sugar",
    lift: 6,
    jmp: 0.3,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.3}" r="30" fill="#f3efe0"/><rect x="${w * 0.2}" y="${h * 0.62}" width="${w * 0.6}" height="10" rx="5" fill="#2b2622"/><circle cx="${w * 0.3}" cy="${h * 0.84}" r="8" fill="#d9342b"/><circle cx="${w * 0.7}" cy="${h * 0.84}" r="8" fill="#f2b134"/>`,
  });
  P({
    pts: rrect(1090, TABLE - 132, 7, 30, 3, 2),
    fill: "#d9342b",
    lift: 1,
    jmp: 0.3,
    pivot: [1093, TABLE - 105],
    flow: true,
    anim: (t) => ({
      r:
        -40 +
        70 * E(t, tRadars - 0.3, tRadars + 0.3) +
        8 * Math.sin(t * 9) * E(t, tRadars - 0.3, tRadars),
    }),
  });
  // le magnétron du radar : un bloc de cuivre à ailettes, son antenne
  group(
    {
      pivot: MG,
      flow: true,
      anim: (t) =>
        t > tRadars - 0.3 ? { r: 0.6 * Math.sin(t * 36), s: 1 + 0.012 * Math.sin(t * 40) } : null,
    },
    () => {
      P({
        pts: strip(
          curve(
            [
              [MG[0] + 60, MG[1] + 40],
              [MG[0] + 90, MG[1] + 86],
              [1060, TABLE - 40],
            ],
            6,
          ),
          10,
        ),
        fill: "#2b2622",
        lift: 2,
        jmp: 0.3,
      });
      for (let i = 0; i < 5; i++)
        P({
          pts: rrect(MG[0] - 94, MG[1] - 44 + i * 24, 188, 12, 5, 2),
          fill: i % 2 ? "#aebac0" : "#c3cdd2",
          lift: 3,
          jmp: 0.3,
        });
      P({
        pts: rrect(MG[0] - 56, MG[1] - 60, 112, 150, 20),
        fill: "#c9773a",
        stock: "sugar",
        lift: 7,
        jmp: 0.3,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h * 0.42}" r="30" fill="#8a4a1e"/><circle cx="${w / 2}" cy="${h * 0.42}" r="11" fill="#ffd23f"/>`,
      });
      P({
        pts: rrect(MG[0] - 14, MG[1] - 120, 28, 66, 10),
        fill: "#e9b8e6",
        stock: "sugar",
        lift: 4,
        jmp: 0.3,
      });
      P({
        pts: oval(MG[0], MG[1] - 126, 22, 20, 14),
        smooth: true,
        fill: ROSE,
        stock: "sugar",
        lift: 5,
        jmp: 0.3,
      });
    },
  );
  lueur(MG[0], MG[1] - 126, 100, 90, "#ff7af5", {
    a: 0.9,
    flow: true,
    show: (t) => t > tRadars - 0.3,
    anim: (t) => ({ a: 0.5 + 0.5 * Math.sin(t * 16), s: 1 + 0.1 * Math.sin(t * 16) }),
  });
  // ses ondes : vers la poche de Percy, puis vers le maïs et l'œuf
  for (let k = 0; k < 4; k++) {
    const a = [MG[0] + 20, MG[1] - 126],
      b = [POCHE[0] - 10, POCHE[1] - 30];
    paquet({
      len: 110,
      amp: 16,
      lambda: 38,
      w: 9,
      show: (t) => t > tRadars - 0.25 && t < E2 + 0.3,
      anim: (t) => {
        const u = (((t * 1.5 + k * 0.25) % 1) + 1) % 1;
        return {
          x: lerp(a[0], b[0], u),
          y: lerp(a[1], b[1], u),
          r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
          a: Math.sin(Math.PI * u),
        };
      },
    });
    const c = [MG[0] - 30, MG[1] - 110],
      d = [GR[0] + 20, GR[1] - 50];
    paquet({
      len: 110,
      amp: 16,
      lambda: 38,
      w: 9,
      show: (t) => t > tMais - 0.1 && t < tBoum,
      anim: (t) => {
        const u = (((t * 1.7 + k * 0.25) % 1) + 1) % 1;
        return {
          x: lerp(c[0], d[0], u),
          y: lerp(c[1], d[1], u),
          r: (Math.atan2(d[1] - c[1], d[0] - c[0]) * 180) / Math.PI,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  }
  // le maïs : chaque grain éclate en pop-corn et saute
  GRAINS.forEach(([dx, p], i) => {
    const x = GR[0] + dx * 0.9,
      vx = (rnd(i * 5 + 1) - 0.5) * 420,
      land = 0.75;
    mais(x, TABLE - 26, {
      s: 0.6,
      jmp: 0.6,
      tin: tMais - 0.35 + i * 0.05,
      from: [0, -160, 20],
      snd: false,
      show: (t) => t < p,
      anim: (t) => ({
        r: 10 * Math.sin(t * 40 + i) * E(t, p - 0.35, p),
        s: 1 + 0.18 * E(t, p - 0.2, p),
      }),
    });
    P({
      pts: starPts(x, TABLE - 30, 60, 26, 8, 0.2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t >= p && t < p + 0.16,
      anim: (t) => ({ s: 0.5 + 4 * (t - p), r: 80 * (t - p) }),
    });
    popcorn(x, TABLE - 34, {
      s: 0.62,
      seed: i + 2,
      jmp: 0,
      flow: true,
      show: (t) => t >= p && t < tOeuf - 0.45,
      anim: (t) => {
        const u = t - p,
          k = Math.min(u, land);
        return {
          x: vx * k,
          y: -760 * k + 1010 * k * k + (u > land ? -10 * Math.abs(wob(u, land, 3, 6)) : 0),
          r: 300 * k * (i % 2 ? 1 : -1),
          s: 1 + 0.25 * Math.max(0, wob(t, p, 4, 9)),
        };
      },
    });
  });
  // l'œuf : il tremble, se fissure… et explose
  group(
    {
      pivot: [GR[0], TABLE],
      flow: true,
      show: (t) => t > tOeuf - 0.45 && t < tBoum,
      anim: (t) => ({
        r: 6 * Math.sin(t * 55) * E(t, tOeuf + 0.2, tBoum),
        s: 1 + 0.16 * E(t, tOeuf + 0.2, tBoum) + 0.05 * Math.sin(t * 34) * E(t, tOeuf + 0.2, tBoum),
      }),
    },
    () => {
      const g = { tin: tOeuf - 0.4, from: [0, -200, 14], jmp: 0.5, snd: false };
      P({
        ...g,
        pts: blob(GR[0], TABLE - 58, 46, 60, 20, 0, 0),
        smooth: true,
        fill: "#fbf1dc",
        stock: "fine",
        lift: 6,
        over: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="9" ry="14" fill="#fff" opacity=".8"/>`,
      });
      P({
        ...g,
        pts: strip(
          [
            [GR[0] - 26, TABLE - 70],
            [GR[0] - 8, TABLE - 52],
            [GR[0] + 6, TABLE - 72],
            [GR[0] + 24, TABLE - 50],
          ],
          5,
        ),
        fill: INK,
        lift: 0,
        rim: false,
        show: (t) => t > tOeuf + 0.35,
      });
    },
  );
  P({
    pts: starPts(GR[0], TABLE - 70, 190, 90, 12, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t >= tBoum && t < tBoum + 0.3,
    anim: (t) => ({ s: 0.4 + 3 * (t - tBoum), r: 60 * (t - tBoum) }),
  });
  eclabousse(tBoum, GR[0], TABLE - 70, 14, {
    fill: "#f6b21a",
    v: 760,
    r: 13,
    spread: 2.6,
    seed: 3,
  });
  eclabousse(tBoum, GR[0], TABLE - 70, 12, {
    fill: "#fbf6e6",
    v: 640,
    r: 15,
    spread: 2.9,
    seed: 9,
  });
  // les morceaux de coquille qui restent sur l'établi
  [-40, 6, 44].forEach((dx, i) =>
    P({
      pts: [
        [GR[0] + dx - 22, TABLE],
        [GR[0] + dx - 16, TABLE - 26],
        [GR[0] + dx - 2, TABLE - 14],
        [GR[0] + dx + 10, TABLE - 30],
        [GR[0] + dx + 22, TABLE],
      ],
      fill: "#fbf1dc",
      stock: "fine",
      lift: 4,
      jmp: 0.4,
      rot: (i - 1) * 14,
      show: (t) => t > tBoum + 0.1,
    }),
  );

  // --- Percy Spencer ---
  savant(PX, PY, {
    s: PS,
    hair: "#4a3324",
    tie: "#d9342b",
    anim: (t) => ({
      r:
        1.2 * Math.sin(t * 1.3) -
        5 * EASES.out(lin(t, tBoum, tBoum + 0.2)) * (1 - E(t, tBoum + 0.8, tBoum + 1.4)),
      y:
        -16 *
        Math.abs(Math.sin((t - tPopcorn) * 9)) *
        E(t, tPopcorn - 0.2, tPopcorn) *
        (1 - E(t, tPuis - 0.5, tPuis - 0.2)),
    }),
    pose: (t) => {
      const radar = E(t, tTrav - 0.1, tTrav + 0.3) - E(t, tUn - 0.2, tUn + 0.2),
        oups = E(t, tFondu - 0.3, tFondu) - E(t, E2, E2 + 0.4),
        joie = E(t, POPS[0], POPS[0] + 0.2) - E(t, tPuis - 0.5, tPuis - 0.2),
        peur = t > tBoum ? 1 : 0;
      return {
        aL:
          8 +
          72 * radar +
          20 * oups +
          120 * joie +
          30 * E(t, tMais - 0.3, tMais) * (1 - joie) * (1 - peur) +
          132 * peur +
          5 * peur * Math.sin(t * 13),
        aR:
          8 +
          36 * oups +
          124 * joie +
          4 * Math.sin(t * 9) * joie +
          132 * peur -
          5 * peur * Math.sin(t * 13),
        head: -6 * radar + 9 * oups - 5 * peur + 2 * Math.sin(t * 9) * joie,
        brows: Math.max(oups, peur, 0.4 * joie),
        eyes: oups > 0.5 || peur ? 2 : joie > 0.5 ? 1 : Math.floor(t * 15) % 52 < 2 ? 1 : 0,
        mouth: oups > 0.5 ? 1 : peur ? 2 : 0,
        look: oups > 0.5 ? [-7, 9] : radar > 0.5 || t > tMais ? [-8, 2] : [0, 0],
      };
    },
    // la poche de poitrine, la barre de chocolat qui dépasse… et qui fond
    more: (q, base) => {
      const [x, y] = q(-62, -404);
      // la tache qui s'étale et la goutte qui coule
      P({
        ...base,
        pts: blob(x + 2, y + 66, 44, 56, 12, 6, 0.2),
        smooth: true,
        fill: "#6b3a1f",
        lift: 0,
        rim: false,
        pivot: [x, y + 20],
        flow: true,
        show: (t) => fond(t) > 0.02,
        anim: (t) => ({ s: 0.2 + 0.8 * fond(t), sy: 0.6 + 0.7 * fond(t) }),
      });
      P({
        ...base,
        pts: gouttePts(x + 6, y + 100, 13),
        smooth: true,
        fill: "#6b3a1f",
        lift: 2,
        rot: 180,
        flow: true,
        show: (t) => t > tFondu + 0.5,
        anim: (t) => ({
          y: 150 * EASES.in(lin(t, tFondu + 0.5, tFondu + 1.5)),
          a: 1 - lin(t, tFondu + 1.35, tFondu + 1.5),
        }),
      });
      // la barre (elle s'affaisse en fondant)
      group(
        {
          pivot: [x, y + 10],
          flow: true,
          anim: (t) => ({
            sy: 1 - 0.55 * fond(t),
            sx: 1 + 0.18 * fond(t),
            r: 6 * Math.sin((t - E0) * 2.2) * (1 - fond(t)) + 12 * fond(t),
            y: -14 * Math.max(0, wob(t, tChoco - 0.15, 3, 5)),
          }),
        },
        () => {
          P({
            ...base,
            pts: rrect(x - 24, y - 64, 48, 80, 8),
            fill: "#6b3a1f",
            stock: "sugar",
            lift: 3,
            over: (w, h) =>
              `<path d="M0 ${h * 0.3}H${w}M0 ${h * 0.6}H${w}M${w / 2} 0V${h}" stroke="#4a2612" stroke-width="3"/><rect x="6" y="5" width="${w * 0.3}" height="5" rx="2" fill="#b07a52" opacity=".8"/>`,
          });
          P({
            ...base,
            pts: rrect(x - 27, y - 24, 54, 44, 4, 2),
            fill: "#d9342b",
            stock: "sugar",
            lift: 4,
            over: (w, h) =>
              `<rect x="5" y="${h * 0.3}" width="${w - 10}" height="6" fill="#f6d23a"/>`,
          });
        },
      );
      P({
        ...base,
        pts: [
          [x - 36, y],
          [x + 36, y],
          [x + 34, y + 62],
          [x, y + 74],
          [x - 34, y + 62],
        ],
        fill: "#f1ecdf",
        stock: "fine",
        lift: 5,
        over: (w, h) => `<path d="M3 4H${w - 3}" stroke="#cfc8b4" stroke-width="5"/>`,
      });
    },
  });
  // l'étoile qui brille sur le chocolat, tout au début
  P({
    pts: starPts(POCHE[0] + 34, POCHE[1] - 76, 34, 10, 4, 0),
    fill: "#fff6b0",
    lift: 3,
    jmp: 0,
    pivot: [POCHE[0] + 34, POCHE[1] - 76],
    flow: true,
    show: (t) => t < tEn + 0.6,
    anim: (t) => ({ s: 0.6 + 0.5 * Math.abs(Math.sin(t * 4)), r: t * 60 }),
  });

  // --- premier plan flou : une lampe de bureau et des fioles ---
  P({
    layer: "front",
    pts: rrect(1700, 820, 90, 320, 30),
    fill: "#2f6f8f",
    alpha: 0.9,
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: rrect(1722, 760, 46, 80, 10),
    fill: "#5f93ad",
    alpha: 0.9,
    lift: 4,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(1880, 1010, 110, 130, 20),
    smooth: true,
    fill: "#d9683c",
    alpha: 0.9,
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: rect(-80, 960, 420, 240, 3, 4),
    fill: "#6d4a2a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    rot: -4,
  });

  label(110, 70, "Percy Spencer, ingénieur", { tin: tPercy - 0.05, tout: tTrav + 0.35 });
  label(110, 70, "il fabriquait des radars", { tin: tRadars - 0.25, tout: tUn + 0.3 });
  label(110, 70, "le chocolat a fondu dans sa poche !", {
    tin: tFondu - 0.15,
    tout: E2 + 0.1,
    fs: 50,
  });
  label(110, 70, "du pop-corn !", { tin: tPopcorn - 0.1, tout: tPuis - 0.15 });
  onomato("SPLAF !", tBoum + 0.05, 620, 820, { size: 96, dur: 1.3, k: 1, halo: 1.45 });
}
