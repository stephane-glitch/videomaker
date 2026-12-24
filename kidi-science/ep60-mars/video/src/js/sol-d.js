/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S, fin : l'atterrissage du robot (parachute, grue volante, câbles), puis la plaine des robots
//               (le robot qui roule, l'atterrisseur, le petit robot endormi, l'hélicoptère, le satellite).
{
  const { GY, BX, BY, bassin } = SOLK;
  const LX = 1420, // là où le robot se pose
    LY = 934,
    RS = 0.62;
  const t0 = COUPE.SOL3,
    tSep = t0 + 1.1, // le parachute est lâché
    tTouch = cue("d-1", "posé") + 0.05,
    tLache = tTouch + 0.2, // les câbles sont coupés
    t2021 = cue("d-1", "2021"),
    tFond = cue("d-1", "fond"),
    E0 = COUPE.SOL4,
    tSeuls = cue("e-1", "seuls"),
    tCe = cue("e-1", "ce"),
    tHabitee = cue("e-2", "habitée"),
    tMeme = cue("e-2", "même"),
    tHelico = cue("e-2", "hélicoptère");
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // la grue volante : elle descend, s'arrête au-dessus du sol, puis s'en va
  const grueY = (t) =>
    kf(t, [
      [tSep, -470],
      [tTouch - 0.1, 300, "out"],
      [tLache + 0.1, 292],
      [tLache + 1.0, -700, "in"],
    ]);
  const grueX = (t) => 760 * E(t, tLache + 0.1, tLache + 1.1) ** 2;
  // le robot : pendu sous la grue, il descend au bout de ses câbles jusqu'au sol
  const robotY = (t) =>
    t < tSep
      ? -1e4
      : t < tTouch
        ? Math.min(LY, grueY(t) + 360 + (LY - 300 - 360) * E(t, tSep + 0.3, tTouch))
        : LY;
  // sur la plaine, il roule vers la droite, puis s'arrête pour sa photo
  const robotX = (t) =>
    t < E0 - 0.5
      ? 0
      : kf(t, [
          [E0, 230],
          [tHabitee - 1.6, 880, "out"],
        ]);
  // --- le souvenir du lac : un reflet bleu autour du robot (« au fond d'un ancien lac ») ---
  for (const [k, col, al] of [
    [1, "#eaf5fa", 0.9],
    [0.972, "#4aa3d9", 0.62],
  ])
    P({
      pts: bassin(k),
      smooth: true,
      fill: col,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tFond - 0.3 && t < COUPE.FOR1 + 0.3,
      anim: (t) => ({ a: al * E(t, tFond - 0.3, tFond + 0.4) * (0.85 + 0.15 * Math.sin(t * 6)) }),
    });
  // --- les traces de roues, qui s'allongent derrière le robot ---
  for (let i = 0; i < 24; i++) {
    const x = LX + 60 + i * 40;
    P({
      pts: rect(x, LY - 4, 26, 5),
      fill: "#96461a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      alpha: 0.7,
      show: (t) => t > E0 - 0.4 && LX + robotX(t) - 120 > x,
    });
    P({
      pts: rect(x + 8, LY + 12, 26, 5),
      fill: "#96461a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      alpha: 0.7,
      show: (t) => t > E0 - 0.4 && LX + robotX(t) - 120 > x,
    });
  }
  // --- le parachute et la capsule ---
  group(
    {
      pivot: [LX, -330],
      flow: true,
      show: (t) => t > t0 - 0.4 && t < tSep + 1.2,
      anim: (t) => ({
        y: kf(t, [
          [t0 - 0.4, -700],
          [tSep, 0, "lin"],
          [tSep + 1.2, 90, "out"],
        ]),
        x: -160 * E(t, tSep, tSep + 1.2),
        r: 7 * Math.sin(t * 4.2) + 14 * E(t, tSep, tSep + 1),
      }),
    },
    () => {
      // les suspentes
      for (let i = 0; i < 7; i++)
        P({
          pts: strip(
            [
              [LX - 210 + i * 70, -700],
              [LX - 30 + i * 10, -430],
            ],
            3,
          ),
          fill: "#f4f0e4",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
      // la voile : des quartiers orange et blancs
      P({
        pts: [
          [LX - 250, -700],
          [LX - 236, -790],
          [LX - 170, -872],
          [LX - 70, -918],
          [LX + 70, -918],
          [LX + 170, -872],
          [LX + 236, -790],
          [LX + 250, -700],
          [LX + 165, -716],
          [LX + 84, -700],
          [LX, -716],
          [LX - 84, -700],
          [LX - 165, -716],
        ],
        smooth: true,
        fill: "#f4f0e4",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        flow: true,
        pivot: [LX, -700],
        anim: (t) => ({ sx: 1 + 0.04 * Math.sin(t * 9), sy: 1 - 0.03 * Math.sin(t * 9) }),
        extra: (w, h) =>
          [0, 2, 4]
            .map(
              (i) =>
                `<path d="M${(w * (i + 0.5)) / 6} ${h}L${w * (0.5 + (i - 2.5) * 0.09)} 0L${w * (0.5 + (i - 1.5) * 0.09)} 0L${(w * (i + 1.5)) / 6} ${h}Z" fill="#e4572e"/>`,
            )
            .join("") +
          `<path d="M0 ${h * 0.5}Q${w / 2} ${h * 0.2} ${w} ${h * 0.5}" stroke="#2a2c33" stroke-width="6" fill="none" opacity=".25"/>`,
      });
      // la capsule (le robot est rangé dedans)
      P({
        pts: [
          [LX - 56, -436],
          [LX + 56, -436],
          [LX + 150, -300],
          [LX + 130, -276],
          [LX - 130, -276],
          [LX - 150, -300],
        ],
        fill: "#f4f0e4",
        stock: "fine",
        lift: 9,
        jmp: 0,
        show: (t) => t < tSep + 1.2,
        over: (w, h) =>
          `<path d="M${w * 0.1} ${h * 0.78}H${w * 0.9}" stroke="#b9b3a2" stroke-width="7"/><circle cx="${w * 0.5}" cy="${h * 0.44}" r="14" fill="#2f6f8f"/>`,
      });
    },
  );
  // --- la grue volante : huit moteurs-fusées, trois câbles ---
  const CABLE = 300;
  group(
    {
      pivot: [LX, 0],
      flow: true,
      show: (t) => t >= tSep - 0.05 && t < tLache + 1.1,
      anim: (t) => ({
        x: grueX(t),
        y: grueY(t),
        r: -10 * E(t, tLache + 0.1, tLache + 0.7) + 1.5 * Math.sin(t * 13),
      }),
    },
    () => {
      // les câbles : ils s'allongent jusqu'au robot, puis sont coupés
      for (const dx of [-70, 0, 70])
        P({
          pts: rect(LX + dx - 2, 40, 4, CABLE),
          fill: "#f4f0e4",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          pivot: [LX + dx, 40],
          flow: true,
          show: (t) => t < tLache,
          anim: (t) => ({
            sy: Math.max(0.02, (robotY(t) - 262 * RS - grueY(t) - 40) / CABLE),
            sx: 1,
          }),
        });
      // les flammes des moteurs
      for (const [dx, a] of [
        [-150, 16],
        [-104, 6],
        [104, -6],
        [150, -16],
      ])
        group({ pivot: [LX + dx, 44], anim: () => ({ r: a }) }, () =>
          flammes(LX + dx, 44, 44, -130, { n: 1, jmp: 0, lift: 0 }),
        );
      // le corps : un plateau, quatre réservoirs ronds, les tuyères
      for (const dx of [-150, -104, 104, 150])
        P({
          pts: [
            [LX + dx - 12, 14],
            [LX + dx + 12, 14],
            [LX + dx + 20, 44],
            [LX + dx - 20, 44],
          ],
          fill: "#4d5157",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
      P({
        pts: rrect(LX - 190, -34, 380, 56, 14),
        fill: "#e9e4d6",
        stock: "fine",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<rect x="0" y="${h - 14}" width="${w}" height="14" fill="#b9b3a2"/><rect x="${w * 0.42}" y="10" width="${w * 0.16}" height="22" rx="5" fill="#2f6f8f"/>`,
      });
      for (const dx of [-120, -40, 40, 120])
        P({
          pts: oval(LX + dx, -52, 36, 34, 18),
          smooth: true,
          fill: dx % 80 ? "#e2a93b" : "#f4f0e4",
          stock: "sugar",
          lift: 9,
          jmp: 0,
        });
    },
  );
  // --- le robot ---
  const selfie = (t) => bump(t, tHabitee - 0.5, tMeme + 0.3);
  rover(LX, LY, {
    s: RS,
    show: (t) => t >= tSep - 0.05,
    anim: (t) => ({
      x: robotX(t),
      y:
        robotY(t) -
        LY +
        9 * wob(t, tTouch, 3.2, 6) +
        (t > E0 && robotX(t) < 878 ? 1.6 * Math.sin(t * 17) : 0) -
        16 * Math.abs(Math.sin((t - tCe) * 8)) * bump(t, tCe - 0.05, tCe + 0.75),
      r: t < tTouch ? 2.5 * Math.sin(t * 6) : 0,
    }),
    roule: robotX,
    ombre: false,
    tete: (t) =>
      10 * wob(t, tTouch + 0.1, 2.4, 3) +
      6 * Math.sin(t * 1.7) * (t > tTouch + 0.8 ? 1 : 0) -
      8 * selfie(t),
    regard: (t) =>
      t < E0 - 0.5
        ? [5 * Math.sin((t - tTouch) * 3.4), 2]
        : selfie(t) > 0.3
          ? [6, -3]
          : [4, 1 + 2 * Math.sin(t * 0.9)],
    cligne: (t) => (t > tTouch && t < tTouch + 0.18) || modulo(t, 2.7) < 0.12,
    // il lève le bras : pour saluer, puis pour se prendre en photo
    bras: (t) => [
      -64 * bump(t, tCe - 0.1, tCe + 1.3) - 70 * selfie(t),
      (100 + 26 * Math.sin((t - tCe) * 16)) * bump(t, tCe - 0.1, tCe + 1.3) + 142 * selfie(t),
    ],
  });
  // son ombre au sol (elle grandit quand il approche du sol)
  ombreSol(LX - 6, LY + 4, 205, 21, {
    a: 0.55,
    flow: true,
    show: (t) => t >= tSep,
    anim: (t) => ({
      x: robotX(t),
      s: clamp(1 - (LY - robotY(t)) / 900, 0.2, 1),
      a: clamp(1 - (LY - robotY(t)) / 700, 0, 1),
    }),
  });
  // la poussière soulevée : par les fusées à l'arrivée, puis par les roues
  for (let i = 0; i < 12; i++) {
    const d = i % 2 ? 1 : -1,
      k = Math.floor(i / 2);
    P({
      pts: blob(LX + d * 110, LY - 6, 44 + k * 7, 30 + k * 4, 9, i, 0.2),
      smooth: true,
      fill: i % 3 ? "#f1cfa8" : "#e6b184",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tTouch - 0.55 && t < tTouch + 1.5,
      anim: (t) => {
        const u = lin(t, tTouch - 0.55 + k * 0.05, tTouch + 0.9 + k * 0.1);
        return {
          x: d * (60 + k * 52) * EASES.out(u),
          y: -(16 + k * 13) * EASES.out(u),
          s: 0.4 + 1.2 * u,
          a: 0.85 * (1 - u) ** 1.2,
        };
      },
    });
  }
  for (let i = 0; i < 6; i++)
    P({
      pts: blob(LX - 130, LY - 4, 22, 15, 8, i + 40, 0.2),
      smooth: true,
      fill: "#f1cfa8",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > E0 - 0.4 && robotX(t) < 876,
      anim: (t) => {
        const u = modulo(t * 1.7 + i / 6, 1);
        return { x: robotX(t) - 70 * u, y: -24 * u, s: 0.5 + u, a: 0.7 * (1 - u) };
      },
    });
  // l'éclair de la photo
  P({
    pts: starPts(LX + 880 + 330 * RS, LY - 350 * RS, 90, 22, 8),
    fill: "#ffffff",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    flow: true,
    show: (t) => t > tHabitee + 0.25 && t < tHabitee + 0.6,
    anim: (t) => ({
      s: 0.3 + 1.4 * lin(t, tHabitee + 0.25, tHabitee + 0.45),
      r: 200 * (t - tHabitee),
      a: 1 - lin(t, tHabitee + 0.4, tHabitee + 0.6),
    }),
  });
  sfx(tHabitee + 0.25, "zap", 0.3);
  // --- l'atterrisseur : posé sur ses trois pieds, deux panneaux solaires ronds, un bras qui fait coucou ---
  {
    const x = 3090,
      y = 876,
      b = { jmp: 0 };
    ombreSol(x + 10, y + 6, 250, 24, { a: 0.5 });
    for (const d of [-1, 1])
      P({
        ...b,
        pts: strip(
          [
            [x + d * 50, y - 86],
            [x + d * 104, y - 8],
          ],
          11,
        ),
        fill: "#4d5157",
        stock: "sugar",
        lift: 3,
      });
    for (const d of [-1, 0, 1])
      P({ ...b, pts: rrect(x + d * 104 - 26, y - 12, 52, 14, 6), fill: "#3a3b3f", lift: 4 });
    for (const d of [-1, 1])
      P({
        ...b,
        pts: Array.from({ length: 10 }, (_, i) => [
          x + d * 196 + 96 * Math.cos((i / 10) * TAU),
          y - 136 + 30 * Math.sin((i / 10) * TAU),
        ]),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 6,
        extra: dots("p-grid", 0.55),
        // un peu de poussière dessus
        over: (w, h) =>
          `<ellipse cx="${w * 0.4}" cy="${h * 0.55}" rx="${w * 0.24}" ry="${h * 0.2}" fill="#e6b184" opacity=".55"/>`,
      });
    P({
      ...b,
      pts: rrect(x - 96, y - 150, 192, 70, 14),
      fill: "#f4f0e4",
      stock: "fine",
      lift: 8,
      over: (w, h) =>
        `<rect x="0" y="${h - 16}" width="${w}" height="16" fill="#b9b3a2"/><circle cx="${w * 0.3}" cy="${h * 0.42}" r="13" fill="#2a2c33"/><circle cx="${w * 0.28}" cy="${h * 0.38}" r="4" fill="#fff"/><circle cx="${w * 0.52}" cy="${h * 0.42}" r="13" fill="#2a2c33"/><circle cx="${w * 0.5}" cy="${h * 0.38}" r="4" fill="#fff"/><rect x="${w * 0.72}" y="${h * 0.24}" width="${w * 0.18}" height="${h * 0.3}" rx="4" fill="#e2a93b"/>`,
    });
    // l'antenne et le bras
    P({ ...b, pts: rect(x - 60, y - 208, 8, 60), fill: "#8b9097", lift: 3 });
    P({
      ...b,
      pts: oval(x - 56, y - 216, 32, 14, 14),
      smooth: true,
      fill: "#e9e4d6",
      stock: "fine",
      lift: 5,
    });
    group(
      {
        pivot: [x + 60, y - 150],
        flow: true,
        anim: (t) => ({
          r:
            -20 +
            8 * Math.sin(t * 1.1) -
            50 * bump(t, tCe, tCe + 1.4) +
            16 * Math.sin((t - tCe) * 15) * bump(t, tCe + 0.1, tCe + 1.3),
        }),
      },
      () => {
        P({
          ...b,
          pts: strip(
            [
              [x + 60, y - 150],
              [x + 84, y - 250],
            ],
            12,
          ),
          fill: "#d8d2c2",
          stock: "fine",
          lift: 9,
        });
        P({
          ...b,
          pts: rrect(x + 64, y - 280, 44, 34, 8),
          fill: "#e2a93b",
          stock: "sugar",
          lift: 10,
        });
      },
    );
  }
  // --- le petit robot endormi sous sa poussière : il se réveille quand on parle de lui ---
  {
    const x = 2560,
      y = 1040,
      b = { jmp: 0 },
      dort = (t) => t < tCe - 0.05;
    ombreSol(x + 6, y + 4, 150, 16, { a: 0.5 });
    for (const dx of [-84, -6, 72])
      P({
        ...b,
        pts: oval(x + dx, y - 26, 27, 27, 16),
        smooth: true,
        fill: "#3a3b3f",
        stock: "sugar",
        lift: 5,
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#c3c8cd"/>`,
      });
    group(
      {
        pivot: [x, y - 40],
        flow: true,
        anim: (t) => ({
          y:
            -22 * Math.abs(Math.sin((t - tCe) * 9)) * bump(t, tCe - 0.05, tCe + 0.7) +
            (dort(t) ? 2 * Math.sin(t * 2) : 0),
        }),
      },
      () => {
        P({
          ...b,
          pts: rrect(x - 106, y - 84, 204, 44, 10),
          fill: "#e2a93b",
          stock: "sugar",
          lift: 6,
        });
        P({
          ...b,
          pts: [
            [x - 128, y - 98],
            [x + 118, y - 98],
            [x + 104, y - 80],
            [x - 114, y - 80],
          ],
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 8,
          extra: dots("p-grid", 0.55),
        });
        P({ ...b, pts: rect(x + 44, y - 168, 9, 74), fill: "#c9c3b2", lift: 5 });
        for (const k of [0, 1])
          P({
            ...b,
            pts: rrect(x + 4, y - 200, 92, 42, 10),
            fill: "#f4f0e4",
            stock: "fine",
            lift: 9,
            show: (t) => (dort(t) ? 0 : 1) === k,
            over: (w, h) =>
              k
                ? `<circle cx="${w * 0.3}" cy="${h / 2}" r="11" fill="#2a2c33"/><circle cx="${w * 0.27}" cy="${h * 0.4}" r="3.5" fill="#fff"/><circle cx="${w * 0.7}" cy="${h / 2}" r="11" fill="#2a2c33"/><circle cx="${w * 0.67}" cy="${h * 0.4}" r="3.5" fill="#fff"/>`
                : `<path d="M${w * 0.18} ${h * 0.5}q${w * 0.12} ${h * 0.24} ${w * 0.24} 0M${w * 0.58} ${h * 0.5}q${w * 0.12} ${h * 0.24} ${w * 0.24} 0" stroke="#2a2c33" stroke-width="5" fill="none" stroke-linecap="round"/>`,
          });
      },
    );
    // la poussière qui le recouvre s'envole quand il sursaute
    for (let i = 0; i < 5; i++)
      P({
        ...b,
        pts: blob(x - 90 + i * 44, y - 100, 30, 9, 8, i + 70, 0.2),
        smooth: true,
        fill: "#e6b184",
        stock: "none",
        lift: 1,
        flow: true,
        show: (t) => t < tCe + 0.7,
        anim: (t) => {
          const u = lin(t, tCe, tCe + 0.7);
          return {
            x: (i - 2) * 50 * u,
            y: -110 * EASES.out(u) + 60 * u * u,
            a: 0.8 * (1 - u),
            r: 200 * u * (i % 2 ? 1 : -1),
          };
        },
      });
    // « z z z »
    for (let i = 0; i < 3; i++)
      P({
        ...b,
        pts: rect(x + 110 + i * 30, y - 240 - i * 40, 34 + i * 8, 34 + i * 8),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        flow: true,
        show: (t) => dort(t) && t > E0 - 0.4,
        anim: (t) => {
          const u = modulo(t * 0.6 + i * 0.33, 1);
          return { y: -30 * u, x: 12 * Math.sin(u * 6), a: Math.sin(u * Math.PI) };
        },
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${h}" fill="#fff6e0">z</text>`,
      });
  }
  // --- un autre robot roule au loin, sur la crête ---
  rover(3640, 770, {
    s: 0.27,
    anim: (t) => ({
      x: -12 * (t - E0),
      y: 1.2 * Math.sin(t * 15) - 10 * Math.abs(Math.sin((t - tCe) * 8)) * bump(t, tCe, tCe + 0.7),
      sx: -1,
    }),
    roule: (t) => 12 * (t - E0),
    tete: (t) => 6 * Math.sin(t * 1.3),
    cligne: (t) => modulo(t + 1, 3.1) < 0.12,
    bras: (t) => [
      -60 * bump(t, tCe, tCe + 1.5),
      (100 + 26 * Math.sin((t - tCe) * 14)) * bump(t, tCe, tCe + 1.5),
    ],
  });
  // --- le petit hélicoptère : posé, puis il s'envole ---
  {
    const x = 2760,
      y = 950,
      hs = 0.72,
      tDec = tHelico - 0.35,
      vol = (t) => E(t, tDec, tDec + 1.7);
    ombreSol(x, y + 70, 80, 11, {
      a: 0.5,
      flow: true,
      anim: (t) => ({ a: 1 - vol(t) * 1.4, x: 120 * vol(t), s: 1 - 0.5 * vol(t) }),
    });
    helico(x, y, {
      s: hs,
      pales: (t) => lin(t, tMeme - 0.5, tDec),
      anim: (t) => ({
        x: 220 * vol(t) ** 2 + 60 * Math.max(0, t - tDec - 1.7),
        y: -620 * EASES.io(lin(t, tDec, tDec + 1.9)) + 5 * Math.sin(t * 9) * vol(t),
        r: 9 * vol(t),
      }),
    });
    sfx(tMeme - 0.45, "helico", 0.5);
  }
  // --- un satellite passe dans le ciel ---
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > E0 && t < COUPE.OC2 + 0.4,
      anim: (t) => ({ x: 500 + 62 * (t - E0), y: 150 - 4 * (t - E0), r: -8 }),
    },
    () => {
      P({
        layer: "sky",
        pts: rrect(-16, -12, 32, 24, 5),
        fill: "#f4f0e4",
        stock: "fine",
        lift: 2,
        jmp: 0,
      });
      for (const d of [-1, 1])
        P({
          layer: "sky",
          pts: rect(d * 44 - 24, -9, 48, 18),
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          extra: dots("p-grid", 0.5),
        });
    },
  );
  label(110, 70, "Perseverance, 2021", { tin: t2021 - 0.5, tout: COUPE.FOR1 - 0.25 });
  sfx(t0 + 0.05, "vent", 0.4);
  sfx(tSep, "feu", 0.45);
  sfx(tTouch, "chute", 0.45);
  sfx(tLache + 0.1, "whoosh", 0.35);
  sfx(tCe, "pop-gros", 0.35);
  sfx(tCe + 0.15, "robot", 0.55);
  sfx(tTouch + 0.45, "robot", 0.45);
  sfx(E0 + 0.3, "vent", 0.3);
  // --- la caméra ---
  const cam0 = SOLK.S.cam,
    camD = camKeys([
      [t0 - 0.3, { x: LX - 40, y: -1270, z: 1.0 }],
      [tSep, { x: LX - 10, y: -570, z: 1.0 }, "lin"],
      [tTouch, { x: LX + 30, y: 650, z: 1.3 }, "out"],
      [tLache + 0.9, { x: LX + 40, y: 660, z: 1.34 }, "lin"],
      [tFond + 0.3, { x: 1310, y: 610, z: 1.03 }, "io"],
      [COUPE.FOR1 + 0.3, { x: 1300, y: 606, z: 1.06 }, "lin"],
    ]),
    camE = camKeys([
      [E0 - 0.3, { x: 1700, y: 640, z: 1.32 }],
      [tSeuls + 0.6, { x: 2040, y: 630, z: 1.24 }, "lin"],
      [tCe - 0.05, { x: 2680, y: 570, z: 1.0 }, "io"],
      [tMeme - 0.3, { x: 2760, y: 560, z: 1.07 }, "lin"],
      [tHelico + 0.9, { x: 2880, y: 520, z: 1.5 }, "io"],
      [COUPE.OC2 + 0.3, { x: 2960, y: 380, z: 1.56 }, "lin"],
    ]);
  SOLK.S.cam = (t) => (t < t0 - 0.4 ? cam0(t) : t < E0 - 0.4 ? camD(t) : camE(t));
  SOLK.S.jump = jumpAt([
    [tTouch, 0.5],
    [tCe, 0.4],
  ]);
  const ones0 = SOLK.S.ones;
  SOLK.S.ones = (t) =>
    ones0(t) ||
    (t > t0 - 0.3 && t < tLache + 1.1) ||
    (t > tCe - 0.2 && t < tCe + 1.4) ||
    t > tMeme - 0.5;
}
