/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le jardin, un soir d'hiver. L'accroche (un flocon se pose sur le gant : une étoile à six branches), le silence
//           de la neige, et la fin : le bonhomme de neige qui regarde les étoiles.
const GLACE = "#fbfdff",
  GLACE2 = "#cfe6fb",
  SOIR = "#24406e";
{
  const S = set("A", [
    ["sky", 0.3],
    ["board", 0.8],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const tFlocon = cue("a-1", "flocon"),
    tPose = cue("a-1", "posé"),
    tGant = cue("a-1", "gant"),
    tRegarde = cue("a-1", "Regarde"),
    tEtoile = cue("a-1", "étoile"),
    tSix1 = cue("a-1", "six"),
    tCelui = cue("a-1", "celui-là"),
    tSix2 = cue("a-1", "six", 1),
    tToujours = cue("a-1", "Toujours"),
    tSix3 = cue("a-1", "six", 2),
    tDis = cue("a-1", "Dis"),
    tNeige = cue("a-1", "neige"),
    G0 = T("g"),
    Q0 = cue("e-3", "pour") - 0.5, // « c'est pour ça que tout devient silencieux »
    tSilencieux = cue("e-3", "silencieux"),
    tEtouffe = cue("e-3", "étouffe"),
    tBruits = cue("e-3", "bruits"),
    Q1 = cue("e-4") - 0.25,
    Z0 = T("z"),
    tChut = cue("z-1", "Chut"),
    tSilence = cue("z-1", "silence"),
    tBonhomme = cue("z-1", "bonhomme"),
    tEtoiles = cue("z-1", "étoiles"),
    tReve = cue("z-1", "rêve"),
    tEnvoler = cue("z-1", "s'envoler"),
    tDisZ = cue("z-1", "Dis"),
    tFusee = cue("z-1", "fusée"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const SOL = 860,
    GX = 1160, // le gant
    GY = 800,
    F1 = [1090, 640],
    F2 = [1330, 668],
    F3 = [900, 690],
    BX = 620; // le bonhomme de neige
  const pose = (t, t0, p, d = 1) => {
    // un flocon qui descend en se balançant et se pose en p à l'instant t0
    const u = EASES.out(lin(t, t0 - 2.2, t0));
    return {
      x: (1 - u) * (d * 260 + 120 * Math.sin(t * 1.7)),
      y: -(1 - u) * 760,
      r: (1 - u) * 200 * d + 4 * Math.sin(t * 1.3),
    };
  };
  const etouffe = (t) => 1 - E(t, tSilencieux - 0.3, tBruits); // le bruit du chien s'éteint
  sfx(0.2, "vent", 0.14);
  sfx(tPose, "chime", 0.4);
  [0, 1, 2, 3, 4, 5].forEach((k) => sfx(tSix1 - 0.5 + k * 0.13, "tic", 0.4));
  sfx(tSix2 - 0.5, "chime", 0.35);
  sfx(tSix3 - 0.3, "chime", 0.35);
  sfx(Q0 + 0.25, "ouaf", 0.5);
  sfx(tSilencieux - 0.25, "ouaf", 0.26);
  sfx(tEtouffe - 0.1, "ouaf", 0.09);
  sfx(Z0 + 0.3, "vent", 0.1);
  sfx(tEtoiles, "chime", 0.35);
  sfx(tEnvoler, "whoosh", 0.3);
  S.cam = camKeys([
    [0, { x: 960, y: 520, z: 1.0 }],
    [tFlocon, { x: 1000, y: 540, z: 1.1 }, "lin"],
    [tPose + 0.2, { x: F1[0], y: F1[1], z: 2.4 }],
    [tRegarde, { x: F1[0] + 6, y: F1[1], z: 2.5 }, "lin"],
    [tEtoile, { x: F1[0], y: F1[1], z: 3.4 }],
    [tSix1 + 0.5, { x: F1[0], y: F1[1], z: 3.6 }, "lin"],
    [tCelui + 0.3, { x: F2[0], y: F2[1], z: 3.2 }],
    [tSix2 + 0.3, { x: F2[0], y: F2[1], z: 3.4 }, "lin"],
    [tToujours + 0.3, { x: 1110, y: 680, z: 1.8 }],
    [tDis, { x: 1100, y: 676, z: 1.9 }, "lin"],
    [tDis + 0.9, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 536, z: 1.05 }, "lin"],
    // e-3 : le silence
    [Q0, { x: 1130, y: 600, z: 1.3 }, "hold"],
    [tSilencieux, { x: 1150, y: 600, z: 1.36 }, "lin"],
    [tBruits, { x: 900, y: 540, z: 1.0 }],
    [Q1, { x: 910, y: 536, z: 1.04 }, "lin"],
    // z : le bonhomme de neige
    [Z0, { x: 800, y: 540, z: 1.1 }, "hold"],
    [tSilence, { x: 790, y: 540, z: 1.16 }, "lin"],
    [tBonhomme, { x: BX + 40, y: 520, z: 1.7 }],
    [tEtoiles - 0.3, { x: BX + 46, y: 500, z: 1.76 }, "lin"],
    [tEtoiles + 0.4, { x: BX + 200, y: 330, z: 1.3 }],
    [tDisZ, { x: BX + 210, y: 320, z: 1.36 }, "lin"],
    [Z2 + 0.6, { x: 960, y: 520, z: 1.0 }],
    [END, { x: 960, y: 510, z: 1.05 }, "lin"],
  ]);
  // --- le ciel du soir, les étoiles (elles s'allument à la fin) ---
  P({
    layer: "sky",
    pts: rect(-400, -400, 2800, 1900),
    fill: SOIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "sky",
    pts: oval(960, 900, 1500, 520, 30),
    smooth: true,
    fill: "#4a5f9a",
    alpha: 0.5,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 30; i++) {
    const x = rnd(i * 3 + 1) * 1920,
      y = rnd(i * 5 + 2) * 560,
      r = 7 + rnd(i * 7) * 10;
    P({
      layer: "sky",
      pts: starPts(x, y, r, r * 0.42, 4, i),
      fill: i % 4 ? "#ffffff" : "#ffe9a0",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > Z0 - 1,
      anim: (t) => ({
        s:
          EASES.back(lin(t, tEtoiles - 0.6 + i * 0.05, tEtoiles - 0.3 + i * 0.05)) *
          (1 + 0.3 * Math.sin(t * 3 + i)),
      }),
    });
  }
  // --- au loin : la maison, les sapins ---
  P({
    layer: "board",
    pts: band(-400, 2500, 700, 1400, 4, 30, 240),
    fill: "#c8d8ee",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  [
    [240, 700, 1.5],
    [420, 720, 1.1],
    [1650, 700, 1.7],
    [1830, 730, 1.2],
  ].forEach(([x, y, s]) => sapin(x, y, { s, layer: "board" }));
  P({
    layer: "board",
    pts: rect(1180, 500, 300, 220, 3, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: [
      [1150, 510],
      [1330, 380],
      [1510, 510],
    ],
    fill: GLACE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  [1220, 1370].forEach((x) =>
    P({
      layer: "board",
      pts: rect(x, 570, 70, 80, x, 2),
      fill: "#ffd84a",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: 0.85 + 0.15 * Math.sin(t * 2 + x) }),
    }),
  );
  // --- le sol tout blanc ---
  P({
    pts: band(-400, 2500, SOL, 1500, 7, 22, 160),
    fill: GLACE,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  neigeTombe(22, { layer: "board", r: 7, v: 0.07, alpha: 0.8, seed: 3 });
  // --- le bonhomme de neige ---
  group({ pivot: [BX, SOL], flow: true, anim: (t) => ({ r: 1.5 * Math.sin(t * 1.1) }) }, () => {
    P({
      pts: oval(BX, SOL - 100, 150, 130, 24),
      smooth: true,
      fill: GLACE,
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: oval(BX, SOL - 290, 110, 100, 22),
      smooth: true,
      fill: GLACE,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      over: (w, h) =>
        [0.3, 0.55, 0.8]
          .map((k) => `<circle cx="${w / 2}" cy="${h * k}" r="11" fill="${INK}"/>`)
          .join(""),
    });
    [-1, 1].forEach((d) =>
      P({
        pts: curveStrip(
          [
            [BX + d * 100, SOL - 300],
            [BX + d * 200, SOL - 360],
            [BX + d * 250, SOL - 430],
          ],
          12,
        ),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
        pivot: [BX + d * 100, SOL - 300],
        flow: true,
        anim: (t) => ({ r: d * (4 * Math.sin(t * 1.4) - 16 * E(t, tReve, tEnvoler)) }),
      }),
    );
    // la tête : elle se lève vers les étoiles
    group(
      {
        pivot: [BX, SOL - 400],
        flow: true,
        anim: (t) => ({ r: 14 * E(t, tBonhomme + 0.6, tEtoiles) }),
      },
      () => {
        P({
          pts: oval(BX, SOL - 450, 84, 78, 20),
          smooth: true,
          fill: GLACE,
          stock: "sugar",
          lift: 7,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.42}" cy="${h * 0.4}" r="9" fill="${INK}"/><circle cx="${w * 0.72}" cy="${h * 0.4}" r="9" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.7}q${w * 0.18} ${h * 0.1} ${w * 0.36} ${-h * 0.02}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 9"/>`,
        });
        P({
          pts: [
            [BX + 14, SOL - 452],
            [BX + 110, SOL - 440],
            [BX + 14, SOL - 428],
          ],
          fill: "#f2812e",
          stock: "sugar",
          lift: 8,
          jmp: 0,
        });
        P({
          pts: rrect(BX - 78, SOL - 540, 156, 26, 10),
          fill: "#2a2f3a",
          stock: "sugar",
          lift: 8,
          jmp: 0,
        });
        P({
          pts: rect(BX - 50, SOL - 630, 100, 96, 2, 2),
          fill: "#2a2f3a",
          stock: "sugar",
          lift: 8,
          jmp: 0,
          over: (w, h) =>
            `<rect x="0" y="${h * 0.7}" width="${w}" height="${h * 0.18}" fill="#d9482f"/>`,
        });
      },
    );
    P({
      pts: rrect(BX - 96, SOL - 392, 192, 34, 14),
      fill: "#d9482f",
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: rrect(BX + 40, SOL - 380, 34, 120, 12),
      fill: "#d9482f",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      pivot: [BX + 56, SOL - 380],
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 1.6) }),
    });
  });
  // son rêve : une petite fusée qui monte vers les étoiles
  fusee(BX + 330, 330, {
    s: 0.6,
    show: (t) => t > tReve - 0.2,
    feu: () => 1,
    anim: (t) => ({
      y:
        500 * (1 - EASES.out(lin(t, tReve - 0.2, tEnvoler + 0.4))) -
        60 * lin(t, tEnvoler + 0.4, END) +
        6 * Math.sin(t * 5),
      x: 60 * lin(t, tEnvoler, END),
      r: 14,
      s: EASES.back(lin(t, tReve - 0.2, tReve + 0.2)),
      a: 0.9,
    }),
  });
  [0, 1, 2].forEach((k) =>
    P({
      pts: oval(BX + 150 + k * 50, 470 - k * 50, 12 + k * 6, 12 + k * 6, 12),
      smooth: true,
      fill: GLACE,
      alpha: 0.85,
      lift: 1,
      jmp: 0,
      show: (t) => t > tReve - 0.3 + k * 0.1 && t < Z2 + 0.6,
    }),
  );
  letters("?", 1480, 170, {
    size: 150,
    tin: tFusee - 0.2,
    tout: Z2 + 0.6,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- e-3 : le chien qui aboie… et la neige qui étouffe le bruit ---
  const DX = 1000,
    DY = SOL - 70;
  group(
    {
      pivot: [DX, DY + 70],
      flow: true,
      show: (t) => t > Q0 - 0.5 && t < Z0,
      anim: (t) => ({
        y: -16 * Math.abs(Math.sin(t * 9)) * etouffe(t),
        x: -500 * (1 - EASES.out(lin(t, Q0 - 0.3, Q0 + 0.3))),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [DX - 110, DY - 10],
            [DX - 160, DY - 60],
            [DX - 150, DY - 110],
          ],
          18,
        ),
        fill: "#a8703a",
        stock: "kraft",
        lift: 3,
        jmp: 0,
        pivot: [DX - 110, DY - 10],
        flow: true,
        anim: (t) => ({ r: 16 * Math.sin(t * 12) }),
      });
      [-70, 60].forEach((dx) =>
        P({
          pts: rrect(DX + dx - 16, DY + 20, 32, 60, 12),
          fill: "#a8703a",
          stock: "kraft",
          lift: 3,
          jmp: 0,
        }),
      );
      P({
        pts: oval(DX, DY, 120, 60, 18),
        smooth: true,
        fill: "#b88048",
        stock: "kraft",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(DX + 110, DY - 60, 60, 52, 16),
        smooth: true,
        fill: "#b88048",
        stock: "kraft",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.6}" cy="${h * 0.4}" r="7" fill="${INK}"/><circle cx="${w * 0.94}" cy="${h * 0.56}" r="9" fill="${INK}"/>`,
      });
      P({
        pts: oval(DX + 76, DY - 80, 22, 40, 12),
        smooth: true,
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 7,
        jmp: 0,
        rot: 20,
      });
      // la gueule qui s'ouvre
      P({
        pts: [
          [DX + 130, DY - 44],
          [DX + 190, DY - 36],
          [DX + 136, DY - 14],
        ],
        fill: "#7a1f1a",
        lift: 1,
        jmp: 0,
        pivot: [DX + 130, DY - 30],
        flow: true,
        anim: (t) => ({ sy: 0.3 + 1.2 * Math.abs(Math.sin(t * 9)) * etouffe(t) }),
      });
    },
  );
  ondes(DX + 230, DY - 60, {
    dir: -10,
    r0: 40,
    r1: 520,
    n: 4,
    w: 14,
    period: 0.8,
    fill: "#ffd84a",
    amp: etouffe,
    show: (t) => t > Q0 && t < Z0,
  });
  letters("OUAF !", 1020, 170, {
    size: 110,
    tin: Q0 + 0.2,
    tout: tSilencieux + 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  letters("chut…", 760, 250, {
    size: 70,
    tin: tEtouffe,
    tout: Q1 - 0.5,
    layer: "fixed",
    jmp: 0,
    snd: false,
    col: [[GLACE2, INK]],
  });
  // --- l'accroche : le gant tendu, et les flocons qui s'y posent ---
  const hook = (t) => t < G0 + 0.6;
  group(
    {
      pivot: [GX, GY],
      flow: true,
      show: hook,
      anim: (t) => ({
        y: 500 * (1 - EASES.out(lin(t, 0.2, 1.2))) + 6 * Math.sin(t * 1.6),
        r: -4 + 1.5 * Math.sin(t * 1.2),
      }),
    },
    () => {
      P({
        pts: rrect(GX + 250, GY - 60, 600, 190, 60),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(GX + 200, GY - 86, 110, 240, 30),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        extra: (w, h) =>
          Array.from(
            { length: 7 },
            (_, k) => `<path d="M12 ${18 + k * 32}h${w - 24}" stroke="#d9cdb8" stroke-width="7"/>`,
          ).join(""),
      });
      P({
        pts: oval(GX + 60, GY - 110, 70, 110, 16),
        smooth: true,
        fill: "#c23a24",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        rot: 30,
        pivot: [GX + 90, GY - 40],
      });
      P({
        pts: [
          [GX - 330, GY - 40],
          [GX - 250, GY - 110],
          [GX + 60, GY - 110],
          [GX + 240, GY - 80],
          [GX + 240, GY + 130],
          [GX - 60, GY + 140],
          [GX - 270, GY + 90],
        ],
        smooth: true,
        fill: "#d9482f",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        res: 1,
        extra: (w, h) =>
          Array.from(
            { length: 8 },
            (_, k) =>
              `<path d="M${20 + k * 70} ${h * 0.2}q20 ${h * 0.3} 0 ${h * 0.6}" stroke="#b8301c" stroke-width="6" fill="none" opacity=".7"/>`,
          ).join(""),
      });
    },
  );
  flocon(F1[0], F1[1], {
    s: 0.9,
    style: 0,
    show: hook,
    anim: (t) => ({ ...pose(t, tPose, F1, -1), s: 1 + 0.06 * Math.max(0, wob(t, tPose, 3, 5)) }),
  });
  flocon(F2[0], F2[1], {
    s: 0.8,
    style: 1,
    show: (t) => hook(t) && t > tCelui - 2.6,
    anim: (t) => pose(t, tCelui + 0.2, F2, 1),
  });
  flocon(F3[0], F3[1], {
    s: 0.7,
    style: 2,
    show: (t) => hook(t) && t > tToujours - 2.6,
    anim: (t) => pose(t, tToujours + 0.25, F3, -1),
  });
  // on compte les branches : 1, 2, 3, 4, 5, 6
  [
    [F1, tSix1 - 0.55, 0.9, 0.13, tCelui - 0.1],
    [F2, tSix2 - 0.55, 0.8, 0.07, tToujours + 0.1],
  ].forEach(([f, t0, s, dt, t1]) =>
    [0, 1, 2, 3, 4, 5].forEach((k) => {
      const a = ((k * 60 - 90) * Math.PI) / 180,
        x = f[0] + 138 * s * Math.cos(a),
        y = f[1] + 138 * s * Math.sin(a);
      P({
        pts: oval(x, y, 19, 19, 12),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        show: (t) => t > t0 + k * dt && t < t1,
        anim: (t) => ({ s: EASES.back(lin(t, t0 + k * dt, t0 + k * dt + 0.2)) }),
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="${INK}">${k + 1}</text>`,
      });
    }),
  );
  letters("6", 1500, 150, {
    size: 170,
    tin: tSix3 - 0.2,
    tout: tDis + 0.5,
    shift: 1,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  letters("?", 1500, 150, {
    size: 170,
    tin: tNeige - 0.3,
    tout: G0 + 0.2,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // la neige qui tombe, devant
  neigeTombe(16, { r: 11, v: 0.085, seed: 9 });
  neigeTombe(8, { layer: "front", r: 18, v: 0.11, alpha: 0.9, seed: 20 });
  label(110, 930, "la neige étouffe les bruits", { tin: tEtouffe + 0.2, tout: Q1 - 0.5, fs: 56 });
  label(150, 60, "La prochaine fois : comment décolle une fusée ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
