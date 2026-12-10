/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor H : la galerie des bâilleurs. Quatre tableaux (le lion, le serpent, l'oiseau, le poisson) bâillent chacun leur tour,
// puis un écran d'échographie : le bébé bâille déjà dans le ventre de sa maman (et il a le hoquet, comme dans l'épisode 31).
{
  const S = set("H", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const H0 = T("h"),
    tAnimaux = cue("h-1", "animaux"),
    tLion = cue("h-1", "lions"),
    tSerp = cue("h-1", "serpents"),
    tOis = cue("h-1", "oiseaux"),
    tPois = cue("h-1", "poissons"),
    H2 = cue("h-2"),
    tToi = cue("h-2", "toi"),
    tVentre = cue("h-2", "ventre"),
    tNaitre = cue("h-2", "naître"),
    H3 = cue("h-3"),
    tHoquet = cue("h-3", "hoquet"),
    tOccupee = cue("h-3", "occupée"),
    Z0 = T("z");
  const yawnAt = (t, t0, d = 1.2) =>
    E(t, t0 - 0.18, t0 + 0.18) * (1 - E(t, t0 + d - 0.35, t0 + d + 0.1));
  const TY = [tLion + 0.1, tSerp + 0.1, tOis + 0.1, tPois + 0.1];
  const again = tAnimaux - 0.1; // au début, un premier bâillement général, en vague
  const yw = (k, t) =>
    Math.max(
      yawnAt(t, again + k * 0.12, 0.9),
      yawnAt(t, TY[k], 1.3),
      yawnAt(t, H2 - 0.5 + k * 0.1, 1.0),
    );
  const tHic = tHoquet + 0.3;
  S.ones = (t) => TY.some((x) => t > x - 0.25 && t < x + 0.4) || (t > tHic - 0.2 && t < tHic + 0.5);
  S.jump = jumpAt([[tHic, 0.5]]);
  sfx(TY[0], "rugit", 0.5);
  sfx(TY[1], "siffle", 0.4);
  sfx(TY[2], "piou", 0.4);
  sfx(TY[3], "bulles", 0.5);
  sfx(tHic, "hic-zoe", 0.5);
  const FX = [250, 720, 1190, 1660],
    FYc = 500,
    FW = 400,
    FH = 480;
  S.cam = camKeys([
    [H0, { x: 960, y: 520, z: 1.0 }],
    [tLion - 0.3, { x: 960, y: 515, z: 1.05 }, "lin"],
    [tLion + 0.2, { x: FX[0] + 60, y: FYc, z: 1.7 }],
    [tSerp - 0.2, { x: FX[0] + 80, y: FYc, z: 1.74 }, "lin"],
    [tSerp + 0.25, { x: FX[1], y: FYc, z: 1.7 }],
    [tOis - 0.2, { x: FX[1] + 20, y: FYc, z: 1.74 }, "lin"],
    [tOis + 0.25, { x: FX[2], y: FYc, z: 1.7 }],
    [tPois - 0.2, { x: FX[2] + 20, y: FYc, z: 1.74 }, "lin"],
    [tPois + 0.25, { x: FX[3] - 60, y: FYc, z: 1.7 }],
    [H2 - 0.2, { x: FX[3] - 70, y: FYc, z: 1.74 }, "lin"],
    [H2 + 0.6, { x: 960, y: 540, z: 1.0 }],
    [tVentre, { x: 960, y: 545, z: 1.08 }, "lin"],
    [tVentre + 0.6, { x: 960, y: 560, z: 1.36 }],
    [Z0, { x: 965, y: 560, z: 1.5 }, "lin"],
  ]);
  // --- le mur du musée, la cimaise, le parquet ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#7a2a3a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.16),
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 880, 1480, 4, 6, 200),
    fill: "#b3894f",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(-500, 850, 2920, 34, 3, 2),
    fill: "#e8c36a",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // les spots au-dessus de chaque tableau
  FX.forEach((x, i) =>
    P({
      layer: "board",
      pts: [
        [x - 40, 150],
        [x + 40, 150],
        [x + 260, 800],
        [x - 260, 800],
      ],
      fill: "#f6d9a0",
      alpha: 0.14,
      lift: 0,
      jmp: 0,
      res: 0.6,
    }),
  );
  // les cadres dorés et leur fond
  const BG = ["#f2d79a", "#bfe0b0", "#bfe6ff", "#3a8fc8"];
  const box = FX.map((x, i) => {
    P({
      pts: rect(x - FW / 2 - 26, FYc - FH / 2 - 26, FW + 52, FH + 52, i + 2, 3),
      fill: "#e8b84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      rot: (i % 2 ? 1 : -1) * 1.2,
      extra: (w, h) =>
        `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="none" stroke="#b3802c" stroke-width="8"/>`,
    });
    const b = clipbox(x - FW / 2, FYc - FH / 2, FW, FH, "world");
    P({
      into: b,
      pts: rect(x - FW / 2, FYc - FH / 2, FW, FH),
      fill: BG[i],
      stock: "sugar",
      lift: 0,
      pad: 0,
      jmp: 0,
    });
    P({
      pts: rrect(x - 90, FYc + FH / 2 + 44, 180, 44, 8),
      fill: "#e8c36a",
      stock: "fine",
      lift: 3,
      jmp: 0,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 11}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK}">${["le lion", "le serpent", "l'oiseau", "le poisson"][i]}</text>`,
    });
    return b;
  });
  // --- le lion ---
  {
    const x = FX[0],
      y = FYc + 10,
      b = box[0],
      w0 = (t) => yw(0, t);
    P({
      into: b,
      pts: starPts(x, y, 196, 150, 13, 0.2),
      smooth: true,
      fill: "#c9722a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.2), s: 1 + 0.05 * w0(t) }),
    });
    for (const d of [-1, 1])
      P({
        into: b,
        pts: oval(x + d * 96, y - 110, 34, 34, 12),
        smooth: true,
        fill: "#e8a24a",
        lift: 2,
        jmp: 0,
      });
    P({
      into: b,
      pts: oval(x, y, 126, 130, 22),
      smooth: true,
      fill: "#f2b85a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [x, y - 60],
      anim: (t) => ({ sy: 1 + 0.12 * w0(t) }),
    });
    for (const d of [-1, 1])
      P({
        into: b,
        pts: oval(x + d * 48, y - 40, 12, 15, 10),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        flow: true,
        pivot: [x + d * 48, y - 38],
        anim: (t) => ({ sy: w0(t) > 0.3 ? 0.14 : 1, y: -10 * w0(t) }),
      });
    P({
      into: b,
      pts: [
        [x - 26, y + 2],
        [x + 26, y + 2],
        [x, y + 32],
      ],
      smooth: true,
      fill: "#7a4a2a",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: -12 * w0(t) }),
    });
    P({
      into: b,
      pts: oval(x, y + 80, 70, 76, 18),
      smooth: true,
      fill: "#6e2030",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [x, y + 40],
      anim: (t) => ({ sy: 0.1 + 0.9 * w0(t), sx: 0.6 + 0.4 * w0(t) }),
      extra: (w, h) =>
        `<path d="M${w * 0.2} 0L${w * 0.28} ${h * 0.26}L${w * 0.36} 0M${w * 0.64} 0L${w * 0.72} ${h * 0.26}L${w * 0.8} 0" fill="#fbf8f0"/><ellipse cx="${w / 2}" cy="${h * 0.86}" rx="${w * 0.3}" ry="${h * 0.2}" fill="#e8748a"/>`,
    });
  }
  // --- le serpent ---
  {
    const x = FX[1],
      y = FYc + 40,
      b = box[1],
      w1 = (t) => yw(1, t);
    P({
      into: b,
      pts: oval(x, y + 120, 150, 60, 20),
      smooth: true,
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: b,
      pts: oval(x + 10, y + 70, 116, 50, 20),
      smooth: true,
      fill: "#4fb884",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        [0, 1, 2, 3]
          .map((i) => `<path d="M${30 + i * 56} 6l16 16l-16 16l-16 -16z" fill="#f2b134"/>`)
          .join(""),
    });
    group(
      {
        pivot: [x - 20, y + 40],
        flow: true,
        anim: (t) => ({ r: 4 * Math.sin(t * 1.4) - 10 * w1(t) }),
      },
      () => {
        P({
          into: b,
          pts: curveStrip(
            [
              [x + 30, y + 60],
              [x - 30, y - 20],
              [x - 10, y - 110],
            ],
            62,
          ),
          fill: "#4fb884",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        // la mâchoire du bas, qui s'ouvre très grand ; la langue fourchue
        group({ pivot: [x + 20, y - 120], flow: true, anim: (t) => ({ r: 56 * w1(t) }) }, () => {
          P({
            into: b,
            pts: rrect(x - 110, y - 130, 140, 34, 16),
            fill: "#8fd6a8",
            stock: "sugar",
            lift: 3,
            jmp: 0,
          });
          P({
            into: b,
            pts: [
              [x - 100, y - 136],
              [x - 170, y - 150],
              [x - 150, y - 134],
              [x - 172, y - 118],
              [x - 100, y - 124],
            ],
            fill: "#d9482f",
            lift: 1,
            jmp: 0,
            flow: true,
            anim: (t) => ({ x: 6 * Math.sin(t * 14) }),
          });
        });
        P({
          into: b,
          pts: rrect(x - 104, y - 136, 130, 20, 8),
          fill: "#6e2030",
          lift: 0,
          jmp: 0,
          show: (t) => w1(t) > 0.1,
        });
        P({
          into: b,
          pts: [
            [x - 120, y - 140],
            [x - 90, y - 186],
            [x + 10, y - 196],
            [x + 50, y - 150],
            [x + 30, y - 120],
            [x - 110, y - 126],
          ],
          smooth: true,
          fill: "#4fb884",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          flow: true,
          pivot: [x + 20, y - 130],
          anim: (t) => ({ r: -22 * w1(t) }),
          extra: (w, h) =>
            `<path d="M${w * 0.1} ${h * 0.86}l8 22l8 -22M${w * 0.3} ${h * 0.9}l8 20l8 -20" fill="#fbf8f0"/>`,
        });
        P({
          into: b,
          pts: oval(x - 30, y - 162, 10, 12, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [x - 30, y - 160],
          anim: (t) => ({ sy: w1(t) > 0.3 ? 0.14 : 1, y: -16 * w1(t), x: 6 * w1(t) }),
        });
      },
    );
  }
  // --- l'oiseau sur sa branche ---
  {
    const x = FX[2],
      y = FYc + 30,
      b = box[2],
      w2 = (t) => yw(2, t);
    P({
      into: b,
      pts: rect(x - 220, y + 110, 440, 26, 3, 3),
      fill: "#8a6a4a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      into: b,
      pts: oval(x + 150, y + 96, 40, 22, 10),
      smooth: true,
      fill: "#5fb36a",
      lift: 2,
      jmp: 0,
      rot: -20,
    });
    group(
      {
        pivot: [x, y + 110],
        flow: true,
        anim: (t) => ({ sy: 1 + 0.02 * Math.sin(t * 3) + 0.08 * w2(t), r: 2 * Math.sin(t * 1.1) }),
      },
      () => {
        P({
          into: b,
          pts: [
            [x + 70, y + 40],
            [x + 170, y + 20],
            [x + 150, y + 80],
          ],
          smooth: true,
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
        P({
          into: b,
          pts: oval(x, y, 110, 112, 22),
          smooth: true,
          fill: "#4aa8e8",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          into: b,
          pts: oval(x - 10, y + 40, 70, 60, 16),
          smooth: true,
          fill: "#fbf3dc",
          stock: "sugar",
          lift: 1,
          jmp: 0,
        });
        P({
          into: b,
          pts: [
            [x + 30, y - 10],
            [x + 100, y + 30],
            [x + 40, y + 70],
          ],
          smooth: true,
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          flow: true,
          pivot: [x + 30, y + 20],
          anim: (t) => ({ r: -50 * w2(t) }),
        });
        for (const d of [-1, 1])
          P({
            into: b,
            pts: rect(x + d * 26 - 5, y + 104, 10, 30),
            fill: "#f2812e",
            lift: 1,
            jmp: 0,
          });
        // le bec : deux triangles qui s'écartent
        P({
          into: b,
          pts: [
            [x - 96, y - 26],
            [x - 160, y - 14],
            [x - 96, y - 6],
          ],
          fill: "#f2812e",
          lift: 4,
          jmp: 0,
          flow: true,
          pivot: [x - 96, y - 14],
          anim: (t) => ({ r: 36 * w2(t) }),
        });
        P({
          into: b,
          pts: [
            [x - 96, y - 10],
            [x - 150, y - 6],
            [x - 96, y + 8],
          ],
          fill: "#e4572e",
          lift: 3,
          jmp: 0,
          flow: true,
          pivot: [x - 96, y - 4],
          anim: (t) => ({ r: -34 * w2(t) }),
        });
        P({
          into: b,
          pts: oval(x - 50, y - 36, 11, 13, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [x - 50, y - 34],
          anim: (t) => ({ sy: w2(t) > 0.3 ? 0.14 : (t * 0.4) % 1 < 0.04 ? 0.14 : 1 }),
        });
        P({
          into: b,
          pts: [
            [x - 20, y - 104],
            [x, y - 150],
            [x + 20, y - 106],
          ],
          smooth: true,
          fill: "#2f6f8f",
          lift: 2,
          jmp: 0,
          flow: true,
          pivot: [x, y - 104],
          anim: (t) => ({ r: 10 * Math.sin(t * 2) + 20 * w2(t) }),
        });
      },
    );
  }
  // --- le poisson ---
  {
    const x = FX[3],
      y = FYc,
      b = box[3],
      w3 = (t) => yw(3, t);
    for (let i = 0; i < 3; i++)
      P({
        into: b,
        pts: curveStrip(
          [
            [x - 150 + i * 150, y + 240],
            [x - 170 + i * 150, y + 150],
            [x - 140 + i * 150, y + 70],
          ],
          22,
        ),
        fill: "#3a9d6e",
        lift: 2,
        jmp: 0,
        flow: true,
        pivot: [x - 150 + i * 150, y + 240],
        anim: (t) => ({ r: 6 * Math.sin(t * 1.3 + i) }),
      });
    bubbles(x - 160, y - 200, 320, 380, 7, { into: b, r: 7 });
    group(
      {
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ x: 14 * Math.sin(t * 0.9), y: 10 * Math.sin(t * 1.3) }),
      },
      () => {
        P({
          into: b,
          pts: [
            [x + 90, y],
            [x + 180, y - 70],
            [x + 160, y],
            [x + 180, y + 70],
          ],
          smooth: true,
          fill: "#e4572e",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          flow: true,
          pivot: [x + 90, y],
          anim: (t) => ({ r: 14 * Math.sin(t * 5) }),
        });
        P({
          into: b,
          pts: oval(x, y, 120, 84, 22),
          smooth: true,
          fill: "#f2812e",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.5} ${h * 0.1}Q${w * 0.62} ${h * 0.5} ${w * 0.5} ${h * 0.9}M${w * 0.68} ${h * 0.16}Q${w * 0.8} ${h * 0.5} ${w * 0.68} ${h * 0.84}" stroke="#fbf8f0" stroke-width="12" fill="none"/>`,
        });
        P({
          into: b,
          pts: [
            [x - 20, y - 80],
            [x + 30, y - 130],
            [x + 60, y - 76],
          ],
          smooth: true,
          fill: "#e4572e",
          lift: 2,
          jmp: 0,
        });
        P({
          into: b,
          pts: oval(x - 60, y - 20, 20, 22, 12),
          smooth: true,
          fill: "#fbf8f0",
          lift: 0,
          jmp: 0,
        });
        P({
          into: b,
          pts: oval(x - 64, y - 20, 9, 11, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [x - 64, y - 18],
          anim: (t) => ({ sy: w3(t) > 0.3 ? 0.14 : 1 }),
        });
        P({
          into: b,
          pts: oval(x - 118, y + 14, 12, 12, 12),
          smooth: true,
          fill: "#6e2030",
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [x - 110, y + 14],
          anim: (t) => ({ s: 1 + 2.6 * w3(t) }),
        });
      },
    );
  }
  // --- l'écran d'échographie : le bébé, bien avant de naître ---
  const MX = 960,
    MY = 560;
  const mg = { tin: tToi - 0.1, from: [0, 900, 6], jmp: 0.3 };
  const inM = (t) => t > tToi - 0.05;
  const by = (t) => Math.max(yawnAt(t, tVentre + 0.5, 1.6), yawnAt(t, tOccupee - 0.2, 1.6));
  P({
    ...mg,
    pts: rect(MX - 60, MY + 290, 120, 180),
    fill: "#8b95a6",
    stock: "sugar",
    lift: 6,
    snd: false,
  });
  P({
    ...mg,
    pts: rrect(MX - 480, MY - 350, 960, 660, 50),
    fill: "#dfe4ec",
    stock: "sugar",
    lift: 12,
    snd: "whoosh",
  });
  const mb = clipbox(MX - 430, MY - 300, 860, 560, "world");
  P({
    into: mb,
    pts: rect(MX - 430, MY - 300, 860, 560),
    fill: "#101a2c",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: inM,
  });
  // le ventre : un grand arc clair, comme sur une échographie
  P({
    into: mb,
    pts: oval(MX, MY + 30, 400, 300, 30),
    smooth: true,
    fill: "#1f3350",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    show: inM,
    flow: true,
    anim: (t) => ({ s: 1 + 0.01 * Math.sin(t * 2) }),
  });
  P({
    into: mb,
    pts: oval(MX, MY + 40, 330, 240, 30),
    smooth: true,
    fill: "#2c4a70",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    show: inM,
  });
  group(
    {
      pivot: [MX, MY + 40],
      flow: true,
      show: inM,
      anim: (t) => ({
        r: 4 * Math.sin(t * 0.9),
        y: 8 * Math.sin(t * 1.2) - 26 * Math.max(0, wob(t, tHic, 2.5, 5)),
      }),
    },
    () => {
      const BB = "#bfe0f5";
      // le corps recroquevillé, le bras, la jambe, le cordon
      P({
        into: mb,
        pts: curveStrip(
          [
            [MX + 60, MY + 110],
            [MX + 190, MY + 190],
            [MX + 280, MY + 120],
          ],
          14,
        ),
        fill: "#8fb8d8",
        lift: 0,
        jmp: 0,
      });
      P({
        into: mb,
        pts: blob(MX + 50, MY + 70, 150, 120, 12, 3, 0.06),
        smooth: true,
        fill: BB,
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        into: mb,
        pts: rrect(MX + 60, MY + 120, 170, 56, 26),
        fill: BB,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        rot: 24,
        flow: true,
        pivot: [MX + 80, MY + 150],
        anim: (t) => ({ r: 8 * Math.sin(t * 1.7) }),
      });
      P({
        into: mb,
        pts: rrect(MX - 70, MY + 50, 120, 40, 20),
        fill: BB,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        rot: -30,
        flow: true,
        pivot: [MX + 40, MY + 70],
        anim: (t) => ({ r: -40 * by(t) + 6 * Math.sin(t * 2) }),
      });
      // la tête, de profil
      P({
        into: mb,
        pts: oval(MX - 110, MY - 60, 124, 118, 22),
        smooth: true,
        fill: BB,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        into: mb,
        pts: oval(MX - 226, MY - 30, 20, 16, 10),
        smooth: true,
        fill: BB,
        lift: 1,
        jmp: 0,
      });
      P({
        into: mb,
        pts: curveStrip(
          [
            [MX - 176, MY - 76],
            [MX - 158, MY - 68],
            [MX - 140, MY - 76],
          ],
          7,
        ),
        fill: "#101a2c",
        lift: 0,
        jmp: 0,
      });
      P({
        into: mb,
        pts: oval(MX - 196, MY + 14, 22, 26, 12),
        smooth: true,
        fill: "#101a2c",
        lift: 0,
        jmp: 0,
        flow: true,
        pivot: [MX - 190, MY + 4],
        anim: (t) => ({ s: 0.3 + 1.1 * by(t) }),
      });
    },
  );
  // les petites lignes de balayage de l'écran
  for (let i = 0; i < 2; i++)
    P({
      into: mb,
      pts: rect(MX - 430, MY - 300, 860, 5),
      fill: "#8fd3ff",
      alpha: 0.25,
      lift: 0,
      pad: 0,
      jmp: 0,
      flow: true,
      show: inM,
      anim: (t) => ({ y: (((t * 130 + i * 280) % 560) + 560) % 560 }),
    });
  P({
    ...mg,
    snd: false,
    pts: oval(MX + 400, MY + 282, 12, 12, 10),
    smooth: true,
    fill: "#3a9d6e",
    lift: 1,
    flow: true,
    anim: (t) => ({ s: (t * 1.6) % 1 < 0.5 ? 1.3 : 0.8 }),
  });
  onomato("HIC !", tHic + 0.02, 1280, 190, { size: 130, dur: 0.9, k: 1 });
  label(150, 60, "presque tous les animaux bâillent", {
    tin: tAnimaux,
    tout: tLion - 0.15,
    fs: 54,
  });
  label(480, 950, "on bâille déjà avant de naître", {
    tin: tNaitre - 0.5,
    tout: H3 + 1.2,
    fs: 54,
    rot: -1.5,
  });
}
