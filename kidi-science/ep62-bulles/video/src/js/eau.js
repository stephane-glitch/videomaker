/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor M : dans l'eau, vue de très près. Les molécules d'eau se tiennent les unes aux autres ; à la surface, elles se
//           tiennent si fort que l'eau a comme une peau élastique (une coccinelle y rebondit).
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["front", 1.2, 5],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.MOL1,
    tGrains = cue("b-3", "grains"),
    tMol = cue("b-3", "molécules"),
    tAccr = cue("b-3", "s'accrochent"),
    tAutres = cue("b-3", "autres"),
    tSurf = cue("b-3", "surface"),
    tTien = cue("b-3", "tiennent"),
    tPeau = cue("b-3", "peau"),
    tElas = cue("b-3", "élastique"),
    tUne = cue("b-4", "Une"),
    tSur = cue("b-4", "Sur"),
    FIN = COUPE.MARE1;
  const SY = 300; // la surface de l'eau
  // l'air, au-dessus
  P({
    pts: rect(-700, -900, 3400, 1300),
    fill: "#eaf7fb",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  lueur(1500, -100, 700, 500, "#fff6c0", { a: 0.7 });
  // l'eau
  P({
    pts: rect(-700, SY, 3400, 1500),
    fill: "#3f93cc",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    defs: `<linearGradient id="gEauM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63b8e4"/><stop offset="1" stop-color="#1f5f9c"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gEauM)"/>`,
  });
  // des rayons de lumière dans l'eau
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [200 + i * 420, SY],
        [330 + i * 420, SY],
        [80 + i * 420, SY + 1300],
        [-120 + i * 420, SY + 1300],
      ],
      fill: "#ffffff",
      stock: "none",
      alpha: 0.07,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [260 + i * 420, SY],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 0.7 + i * 1.3), o: 0.6 + 0.4 * Math.sin(t * 1.1 + i) }),
    });
  // --- les molécules d'eau : un rond et deux petites oreilles ---
  const R = 46,
    COLS = 14,
    ROWS = 5,
    pos = (c, r) => [-230 + c * 176 + (r % 2) * 88, 366 + r * 152];
  const jig = (i) => (t) => ({
    x: 7 * Math.sin(t * 2.3 + i * 1.7),
    y: 6 * Math.sin(t * 2.9 + i * 0.9),
    r: 9 * Math.sin(t * 1.4 + i),
  });
  // les mains qui se tiennent : un trait entre deux voisines
  const lien = (a, b, top, k) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d],
      p = [a[0] + u[0] * (R - 4), a[1] + u[1] * (R - 4)],
      q = [b[0] - u[0] * (R - 4), b[1] - u[1] * (R - 4)],
      tin = top ? tTien - 0.2 + (k % 7) * 0.04 : tAccr - 0.15 + (k % 9) * 0.05;
    P({
      pts: strip([p, q], top ? 20 : 12),
      fill: top ? "#ffd84a" : "#ffffff",
      stock: "none",
      alpha: top ? 1 : 0.85,
      lift: top ? 2 : 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      flow: true,
      show: (t) => t > tin,
      anim: (t) => ({
        sy:
          (top ? 1 + 0.3 * Math.sin(t * 6 + k) : 0.8 + 0.3 * Math.sin(t * 4 + k)) *
          E(t, tin, tin + 0.2),
        sx: E(t, tin, tin + 0.2),
      }),
    });
  };
  let k = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const a = pos(c, r);
      if (c + 1 < COLS) {
        // sur la rangée du haut, deux traits : l'ordinaire (dessous), puis le fort (dessus)
        lien(a, pos(c + 1, r), false, k++);
        if (r === 0) lien(a, pos(c + 1, r), true, k++);
      }
      if (r + 1 < ROWS) {
        lien(a, pos(c, r + 1), false, k++);
        const c2 = c + (r % 2 ? 1 : -1);
        if (c2 >= 0 && c2 < COLS) lien(a, pos(c2, r + 1), false, k++);
      }
    }
  sfx(tAccr - 0.1, "tic", 0.4);
  sfx(tTien - 0.15, "tic", 0.5);
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const [x, y] = pos(c, r),
        i = r * COLS + c;
      group({ pivot: [x, y], flow: true, anim: jig(i) }, () => {
        for (const d of [-1, 1])
          P({
            pts: oval(x + d * 34, y - 36, 19, 19, 12),
            smooth: true,
            fill: "#ffffff",
            stock: "sugar",
            lift: 2,
            jmp: 0,
          });
        P({
          pts: oval(x, y, R, R, 22),
          smooth: true,
          fill: r === 0 ? "#8fd3f4" : "#6fc4ea",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.44}" r="${w * 0.07}" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.44}" r="${w * 0.07}" fill="${INK}"/><path d="M${w * 0.36} ${h * 0.62}Q${w * 0.5} ${h * 0.78} ${w * 0.64} ${h * 0.62}" stroke="${INK}" stroke-width="${w * 0.05}" fill="none" stroke-linecap="round"/>`,
        });
      });
    }
  // au-dessus de la rangée du haut : personne à qui donner la main
  {
    const x = pos(6, 0)[0] - 30,
      y = SY - 150,
      tin = tSurf + 0.45,
      tout = tPeau - 0.5;
    P({
      pts: rect(x - 250, y - 44, 500, 88, 3, 3),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 8,
      rot: -2,
      jmp: 0,
      tin,
      tout,
      from: [0, -80, 6],
      to: [0, -90, -6],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="48" fill="${INK}">au-dessus : personne !</text>`,
    });
  }
  // --- la peau de l'eau : une bande claire, qui se creuse sous la coccinelle ---
  const LX = 1010;
  // la coccinelle : elle tombe, rebondit, saute encore deux fois
  const lands = [tElas + 0.15, tUne + 0.55, tSur + 0.5],
    jumps = [
      [tUne + 0.05, tUne + 0.55, 190],
      [tSur, tSur + 0.5, 240],
    ];
  const creux = (t) => {
    let d = 0;
    for (const tl of lands)
      if (t >= tl) d += 64 * Math.exp(-(t - tl) * 2.6) * Math.cos((t - tl) * 8);
    return d;
  };
  const LEV = [-26, 0, 26, 56];
  const lvl = (t) => {
    const d = creux(t);
    let best = 0;
    LEV.forEach((v, i) => {
      if (Math.abs(v - d) < Math.abs(LEV[best] - d)) best = i;
    });
    return best;
  };
  LEV.forEach((d, i) => {
    const line = [];
    for (let x = -700; x <= 2700; x += 20)
      line.push([x, SY + d * Math.exp(-(((x - LX) / 190) ** 2))]);
    P({
      pts: strip(line, 22),
      fill: "#dff4ff",
      stock: "none",
      lift: 3,
      jmp: 0,
      snd: false,
      res: 1,
      show: (t) => t > tPeau - 0.35 && lvl(t) === i,
    });
  });
  sfx(tPeau - 0.3, "chime", 0.3);
  {
    const yL = (t) => {
      if (t < lands[0]) return -620 * (1 - lin(t, tElas - 0.35, lands[0]) ** 2);
      for (const [a, b, h] of jumps)
        if (t > a && t < b) return -h * Math.sin(Math.PI * lin(t, a, b));
      return 0;
    };
    group(
      {
        pivot: [LX, SY - 12],
        flow: true,
        show: (t) => t > tElas - 0.35,
        anim: (t) => {
          const sq = Math.max(0, creux(t)) / 64;
          return {
            y: yL(t) + LEV[lvl(t)] * (yL(t) === 0 ? 1 : 0),
            sy: 1 - 0.22 * sq,
            sx: 1 + 0.16 * sq,
            r: yL(t) < -20 ? 12 * Math.sin(t * 9) : 0,
          };
        },
      },
      () => {
        for (const d of [-1, 0, 1])
          P({
            pts: rect(LX + d * 34 - 4, SY - 26, 8, 20),
            fill: INK,
            stock: "none",
            lift: 1,
            jmp: 0,
          });
        P({
          pts: oval(LX + 62, SY - 50, 26, 24, 14),
          smooth: true,
          fill: INK,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: [
            [LX - 74, SY - 22],
            [LX - 62, SY - 74],
            [LX - 10, SY - 104],
            [LX + 42, SY - 86],
            [LX + 64, SY - 22],
          ],
          smooth: true,
          fill: "#e0362c",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="${w * 0.08}" fill="${INK}"/><circle cx="${w * 0.56}" cy="${h * 0.34}" r="${w * 0.07}" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.7}" r="${w * 0.07}" fill="${INK}"/><path d="M${w * 0.46} 0V${h}" stroke="${INK}" stroke-width="4"/>`,
        });
        P({
          pts: oval(LX + 70, SY - 56, 6, 6, 8),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
      },
    );
    for (const tl of lands) sfx(tl, "boing", 0.4);
  }
  // quelques bulles d'air floues, devant
  for (let i = 0; i < 7; i++) {
    const x = 100 + i * 330,
      r = 22 + (i % 3) * 12;
    P({
      layer: "front",
      pts: oval(x, 1200, r, r, 16),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      alpha: 0.35,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        y: -modulo((t - t0) * (70 + i * 14) + i * 190, 1000),
        x: 20 * Math.sin(t * 2 + i),
      }),
    });
  }
  label(110, 70, "les molécules d'eau", { tin: tMol - 0.3, tout: tSurf - 0.5 });
  label(110, 70, "à la surface : une peau élastique", { tin: tPeau - 0.1, tout: FIN - 0.25 });
  const c0 = pos(6, 2);
  S.cam = camKeys([
    [t0 - 0.1, { x: c0[0] + 40, y: c0[1], z: 3.4 }],
    [tGrains + 0.3, { x: c0[0] + 44, y: c0[1], z: 2.4 }, "out"],
    [tAccr - 0.3, { x: c0[0] + 50, y: c0[1], z: 2.3 }, "lin"],
    [tAutres + 0.3, { x: c0[0] + 20, y: c0[1] + 20, z: 1.25 }, "io"],
    [tSurf - 0.25, { x: c0[0] + 10, y: c0[1] + 10, z: 1.3 }, "lin"],
    [tSurf + 0.5, { x: LX - 30, y: SY + 60, z: 1.7 }, "io"],
    [tPeau - 0.3, { x: LX - 10, y: SY + 50, z: 1.8 }, "lin"],
    [tElas, { x: LX, y: SY - 40, z: 1.7 }, "io"],
    [tUne, { x: LX + 10, y: SY - 50, z: 1.76 }, "lin"],
    [tSur + 0.2, { x: LX + 20, y: SY - 90, z: 2.1 }, "io"],
    [FIN + 0.2, { x: LX + 30, y: SY - 80, z: 2.16 }, "lin"],
  ]);
}
// Décor R : la mare. Le gerris marche sur l'eau sans se mouiller les pattes ; une goutte de pluie tombe, en boule.
{
  const S = set(
    "R",
    [
      ["sky", 0],
      ["world", 1],
      ["front", 1.25, 5],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.MARE1,
    tGerris = cue("b-5", "gerris"),
    tInsecte = cue("b-5", "insecte"),
    tMarche = cue("b-5", "marche"),
    tSans = cue("b-5", "sans"),
    tPattes = cue("b-5", "pattes"),
    tEt = lineEnd("b-5") - 2.96,
    tGoutte = cue("b-5", "goutte"),
    tBoule = cue("b-5", "boule"),
    FIN = COUPE.JAR2;
  const WY = 620; // la ligne d'eau, au fond
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#a8d8ee",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gCielR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb6d8"/><stop offset=".6" stop-color="#cfe9f2"/><stop offset="1" stop-color="#e9f3e0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gCielR)"/>`,
  });
  for (let i = 0; i < 4; i++)
    cloud(-300, 90 + i * 70, 190 + i * 40, {
      layer: "sky",
      seed: i + 7,
      fill: i % 2 ? "#e6edf2" : "#f4f7f9",
      jmp: 0,
      anim: (t) => ({ x: modulo(t * (14 + i * 6) + i * 600, 2700) }),
    });
  // la rive du fond et ses arbres
  P({
    pts: [
      [-500, 700],
      [-500, 500],
      [300, 440],
      [1100, 500],
      [1900, 430],
      [2700, 500],
      [2700, 700],
    ],
    smooth: true,
    fill: "#8fc77a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.75,
  });
  arbre(260, 560, { s: 1.1, wind: 1 });
  arbre(1880, 540, { s: 1.3, wind: 1 });
  // l'eau de la mare
  P({
    pts: rect(-500, WY, 3200, 900, 2, 3),
    fill: "#4f9fd0",
    stock: "coton",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<linearGradient id="gEauR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc3e4"/><stop offset="1" stop-color="#2f78b4"/></linearGradient>`,
    extra: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gEauR)"/><rect width="${w}" height="10" fill="#dff4ff" opacity=".8"/>`,
  });
  // les reflets
  for (let i = 0; i < 16; i++) {
    const x = -300 + ((i * 413) % 2800),
      y = WY + 50 + ((i * 127) % 380);
    P({
      pts: strip(
        [
          [x - 60, y],
          [x + 60, y],
        ],
        6,
      ),
      fill: "#dff4ff",
      stock: "none",
      alpha: 0.6,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ sx: 0.6 + 0.4 * Math.sin(t * 1.6 + i), x: 12 * Math.sin(t * 0.9 + i) }),
    });
  }
  // les nénuphars, la fleur, la grenouille
  const pad = (x, y, rx, seed) =>
    P({
      pts: (() => {
        const p = [];
        for (let i = 2; i <= 34; i++) {
          const a = (i / 36) * TAU - 0.4;
          p.push([x + rx * Math.cos(a), y + rx * 0.34 * Math.sin(a)]);
        }
        p.push([x, y]);
        return p;
      })(),
      fill: seed % 2 ? "#57b368" : "#3f9a52",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ y: 3 * Math.sin(t * 1.3 + seed), r: 1.2 * Math.sin(t * 0.9 + seed) }),
    });
  pad(420, 800, 150, 1);
  pad(1560, 900, 190, 2);
  pad(1150, 720, 110, 3);
  pad(170, 930, 130, 4);
  const PADX = 1560,
    PADY = 900; // le nénuphar où tombe la goutte
  // la fleur de nénuphar
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [1150, 716],
        [1150 + (i - 2) * 34 - 14, 716 - 50 - (2 - Math.abs(i - 2)) * 12],
        [1150 + (i - 2) * 34 + 14, 716 - 50 - (2 - Math.abs(i - 2)) * 12],
      ],
      smooth: true,
      fill: i % 2 ? "#ff8fb0" : "#ffb6cc",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  // la grenouille (sur le nénuphar de gauche) : elle suit le gerris des yeux
  {
    const fx = 420,
      fy = 792;
    group(
      {
        pivot: [fx, fy],
        flow: true,
        anim: (t) => ({ sy: 1 + 0.03 * Math.sin(t * 2.4), y: 3 * Math.sin(t * 1.3 + 1) }),
      },
      () => {
        P({
          pts: blob(fx, fy - 46, 86, 52, 16, 0, 0),
          smooth: true,
          fill: "#6fbf4a",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          extra: (w, h) =>
            `<ellipse cx="${w / 2}" cy="${h * 0.74}" rx="${w * 0.3}" ry="${h * 0.24}" fill="#d9eeb0"/><path d="M${w * 0.3} ${h * 0.5}Q${w * 0.5} ${h * 0.66} ${w * 0.7} ${h * 0.5}" stroke="#2f6a2a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
        });
        for (const d of [-1, 1]) {
          P({
            pts: oval(fx + d * 44, fy - 96, 26, 26, 14),
            smooth: true,
            fill: "#6fbf4a",
            stock: "sugar",
            lift: 6,
            jmp: 0,
          });
          P({
            pts: oval(fx + d * 44, fy - 98, 16, 16, 12),
            smooth: true,
            fill: "#fff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
          P({
            pts: oval(fx + d * 44, fy - 98, 8, 8, 10),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            show: (t) => modulo(t, 2.7) > 0.14,
            anim: (t) => ({ x: clamp((gx(t) - fx) / 90, -7, 7), y: 2 }),
          });
        }
      },
    );
  }
  // --- le gerris : il glisse par à-coups ---
  const steps = [
    [t0 - 0.3, 620],
    [tGerris - 0.2, 760],
    [tGerris + 0.5, 900],
    [tInsecte, 1010],
    [tInsecte + 0.7, 1130],
    [tMarche - 0.1, 1130],
    [tMarche + 0.35, 1010],
    [tMarche + 0.9, 900],
    [tSans - 0.1, 900],
  ];
  function gx(t) {
    for (let i = steps.length - 1; i >= 0; i--)
      if (t >= steps[i][0]) {
        const prev = i ? steps[i - 1][1] : steps[0][1];
        return lerp(prev, steps[i][1], EASES.out(lin(t, steps[i][0], steps[i][0] + 0.28)));
      }
    return steps[0][1];
  }
  const GYR = 800;
  const kick = (t) => {
    for (const [ts] of steps) if (t >= ts && t < ts + 0.14) return 1;
    return 0;
  };
  // les creux sous les pattes (ils suivent le gerris)
  const feet = [
    [-150, 26],
    [-70, 50],
    [90, 50],
    [170, 26],
  ];
  group({ pivot: [0, GYR], flow: true, anim: (t) => ({ x: gx(t) }) }, () => {
    for (const [dx, dy] of feet) {
      P({
        pts: blob(dx, GYR + dy, 40, 13, 14, 0, 0),
        smooth: true,
        fill: "#2f78b4",
        stock: "none",
        alpha: 0.55,
        lift: 0,
        rim: false,
        jmp: 0,
      });
      P({
        pts: blob(dx, GYR + dy - 3, 30, 8, 12, 0, 0),
        smooth: true,
        fill: "#dff4ff",
        stock: "none",
        alpha: 0.7,
        lift: 0,
        rim: false,
        jmp: 0,
      });
    }
    // l'ombre du corps sur l'eau
    P({
      pts: blob(10, GYR + 44, 80, 12, 14, 0, 0),
      smooth: true,
      fill: "#1f5f9c",
      stock: "none",
      alpha: 0.35,
      lift: 0,
      rim: false,
      jmp: 0,
    });
    // les pattes : deux formes (tendues, ramenées)
    for (let k = 0; k < 2; k++)
      feet.forEach(([dx, dy], i) => {
        const bx = i < 2 ? -24 : 34,
          kx = k ? dx * 0.62 : dx * 0.7;
        P({
          pts: strip(
            curve(
              [
                [bx, GYR - 26],
                [kx, GYR - 62 - (i % 3) * 8],
                [k ? dx * 0.86 : dx, GYR + dy - 4],
              ],
              5,
            ),
            7,
            4,
          ),
          fill: "#3a2a20",
          stock: "none",
          lift: 2,
          jmp: 0,
          flow: true,
          show: (t) => kick(t) === k,
        });
      });
    // les deux petites pattes de devant
    for (const d of [0, 1])
      P({
        pts: strip(
          [
            [70, GYR - 26],
            [112 + d * 8, GYR - 40 + d * 14],
            [128 + d * 10, GYR - 14 + d * 12],
          ],
          5,
          3,
        ),
        fill: "#3a2a20",
        stock: "none",
        lift: 2,
        jmp: 0,
      });
    // le corps et la tête
    P({
      pts: blob(8, GYR - 28, 96, 17, 16, 0, 0),
      smooth: true,
      fill: "#4a3828",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        `<rect y="${h * 0.3}" width="${w}" height="${h * 0.16}" fill="#8a6a4a" opacity=".8"/>`,
    });
    P({
      pts: oval(108, GYR - 32, 20, 17, 12),
      smooth: true,
      fill: "#4a3828",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    P({
      pts: oval(116, GYR - 38, 7, 7, 8),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
    });
    P({
      pts: oval(118, GYR - 38, 3.5, 3.5, 8),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
    });
    for (const d of [0, 1])
      P({
        pts: strip(
          [
            [122, GYR - 44],
            [160 + d * 6, GYR - 70 + d * 22],
          ],
          3,
          2,
        ),
        fill: "#3a2a20",
        stock: "none",
        lift: 1,
        jmp: 0,
      });
  });
  // les ronds dans l'eau à chaque à-coup
  steps.slice(1, 8).forEach(([ts, x], i) => {
    P({
      pts: blob(x - 60, GYR + 50, 70, 16, 18, 0, 0),
      smooth: true,
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [x - 60, GYR + 50],
      flow: true,
      show: (t) => t > ts && t < ts + 0.8,
      anim: (t) => ({ s: 0.4 + 1.6 * lin(t, ts, ts + 0.8), o: 1 - lin(t, ts, ts + 0.8) }),
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 4}" ry="${h / 2 - 3}" fill="none" stroke="#dff4ff" stroke-width="5"/>`,
    });
    if (i % 2 === 0) sfx(ts, "goutte", 0.18);
  });
  // --- la loupe : la patte appuie sur la peau de l'eau sans la percer ---
  {
    const cx = 1380,
      cy = 400,
      Rr = 230,
      tin = tSans - 0.2,
      tout = tEt - 0.15;
    const g = {
      layer: "hud",
      jmp: 0,
      tin,
      tout,
      from: [0, -520, 12],
      to: [0, -560, -10],
      snd: false,
    };
    P({
      ...g,
      pts: oval(cx, cy, Rr + 22, Rr + 22, 44),
      smooth: true,
      fill: "#f2b134",
      stock: "sugar",
      lift: 10,
      snd: "pop",
    });
    P({
      ...g,
      pts: oval(cx, cy, Rr, Rr, 44),
      smooth: true,
      fill: "#eaf7fb",
      stock: "coton",
      lift: 0,
      rim: false,
      art:
        `<path d="M${cx - Rr} ${cy + 40}H${cx - 150}Q${cx - 70} ${cy + 44} ${cx - 30} ${cy + 96}Q${cx} ${cy + 124} ${cx + 30} ${cy + 96}Q${cx + 70} ${cy + 44} ${cx + 150} ${cy + 40}H${cx + Rr}V${cy + Rr}H${cx - Rr}Z" fill="#4f9fd0"/>` +
        `<path d="M${cx - Rr} ${cy + 40}H${cx - 150}Q${cx - 70} ${cy + 44} ${cx - 30} ${cy + 96}Q${cx} ${cy + 124} ${cx + 30} ${cy + 96}Q${cx + 70} ${cy + 44} ${cx + 150} ${cy + 40}H${cx + Rr}" fill="none" stroke="#dff4ff" stroke-width="16"/>` +
        `<path d="M${cx + 120} ${cy - Rr}Q${cx + 40} ${cy - 60} ${cx + 4} ${cy + 96}" fill="none" stroke="#3a2a20" stroke-width="26" stroke-linecap="round"/>` +
        Array.from(
          { length: 7 },
          (_, i) =>
            `<path d="M${cx + 8 + i * 3} ${cy + 60 - i * 26}l-22 10" stroke="#3a2a20" stroke-width="5" stroke-linecap="round"/>`,
        ).join(""),
    });
    P({
      ...g,
      pts: rect(cx - 110, cy + 140, 220, 70, 3, 3),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 4,
      rot: -3,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">pas percée !</text>`,
    });
  }
  // --- la goutte de pluie : elle tombe en boule ---
  {
    const tFall = tEt + 0.2,
      tLand = tBoule + 0.1,
      y0 = -120,
      y1 = PADY - 60;
    const yd = (t) => lerp(y0, y1, lin(t, tFall, tLand) ** 1.15);
    // quelques autres gouttes au loin
    for (let i = 0; i < 9; i++) {
      const x = 200 + ((i * 397) % 1700),
        dt = (i * 0.37) % 1.6;
      P({
        pts: oval(x, 0, 9, 10, 10),
        smooth: true,
        fill: "#bfe3ff",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => t > tEt && modulo(t - tEt - dt, 1.6) < 0.9,
        anim: (t) => ({ y: -100 + 900 * (modulo(t - tEt - dt, 1.6) / 0.9) }),
      });
    }
    group(
      {
        pivot: [PADX, 0],
        flow: true,
        show: (t) => t > tFall && t < tLand,
        anim: (t) => ({
          y: yd(t),
          sx: 1 + 0.08 * Math.sin(t * 16),
          sy: 1 - 0.08 * Math.sin(t * 16),
        }),
      },
      () => {
        P({
          pts: oval(PADX, 0, 58, 58, 30),
          smooth: true,
          fill: "#8fd3ff",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.24} ${h * 0.44}Q${w * 0.26} ${h * 0.22} ${w * 0.46} ${h * 0.18}" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="${w * 0.7}" cy="${h * 0.72}" r="5" fill="#fff"/>`,
        });
        // la peau qui serre : quatre petites flèches vers le milieu
        for (let i = 0; i < 4; i++) {
          const a = (i * 90 + 45) * (Math.PI / 180),
            x = PADX + 92 * Math.cos(a),
            y = 92 * Math.sin(a),
            c = Math.cos(a),
            s = Math.sin(a);
          P({
            pts: [
              [x - 20 * c, y - 20 * s],
              [x + 18 * c + 13 * s, y + 18 * s - 13 * c],
              [x + 18 * c - 13 * s, y + 18 * s + 13 * c],
            ],
            fill: "#d9342b",
            stock: "sugar",
            lift: 2,
            jmp: 0,
            snd: false,
            pivot: [x, y],
            flow: true,
            show: (t) => t > tGoutte + 0.2,
            anim: (t) => ({
              x: -10 * c * Math.abs(Math.sin(t * 8)),
              y: -10 * s * Math.abs(Math.sin(t * 8)),
            }),
          });
        }
      },
    );
    // posée sur le nénuphar : une perle d'eau
    P({
      pts: [
        [PADX - 64, PADY - 8],
        [PADX - 52, PADY - 54],
        [PADX, PADY - 78],
        [PADX + 52, PADY - 54],
        [PADX + 64, PADY - 8],
      ],
      smooth: true,
      fill: "#8fd3ff",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      snd: false,
      pivot: [PADX, PADY - 8],
      flow: true,
      show: (t) => t >= tLand,
      anim: (t) => ({ sy: 1 - 0.3 * wob(t, tLand, 3, 4), sx: 1 + 0.25 * wob(t, tLand, 3, 4) }),
      extra: (w, h) =>
        `<path d="M${w * 0.22} ${h * 0.6}Q${w * 0.26} ${h * 0.3} ${w * 0.46} ${h * 0.2}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    });
    sfx(tLand, "goutte", 0.5);
    sfx(tEt, "pluie", 0.25);
    // la goutte « pointue » des dessins : barrée
    const g = {
      layer: "hud",
      jmp: 0,
      tin: tGoutte - 0.1,
      tout: FIN - 0.3,
      from: [-420, 0, -10],
      to: [-460, 0, 8],
      snd: false,
    };
    P({
      ...g,
      pts: rect(110, 330, 300, 330, 4, 4),
      fill: "#fffdf6",
      stock: "coton",
      lift: 9,
      rot: -3,
      snd: "pop",
    });
    P({
      ...g,
      pts: gouttePts(260, 520, 76),
      smooth: true,
      fill: "#8fd3ff",
      stock: "sugar",
      lift: 3,
      rot: -3,
    });
    for (const d of [-1, 1])
      P({
        ...g,
        tin: tGoutte + 0.35,
        from: [0, 0, d * 40],
        pts: strip(
          [
            [260 - 110, 495 - d * 110],
            [260 + 110, 495 + d * 110],
          ],
          26,
        ),
        fill: "#d9342b",
        stock: "sugar",
        lift: 5,
        snd: d > 0 ? "tic" : false,
      });
  }
  // les roseaux flous, devant
  for (let i = 0; i < 7; i++) {
    const x = [-40, 60, 150, 1780, 1880, 1990, 2090][i],
      h = 520 + ((i * 97) % 240);
    group(
      { pivot: [x, 1200], flow: true, anim: (t) => ({ r: 2.4 * Math.sin(t * 1.2 + i) }) },
      () => {
        P({
          layer: "front",
          pts: rect(x - 7, 1200 - h, 14, h),
          fill: "#3f8546",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
        P({
          layer: "front",
          pts: rect(x - 20, 1200 - h - 20, 40, 130, i, 3),
          fill: "#7a4f2c",
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
      },
    );
  }
  label(110, 70, "le gerris", { tin: tGerris - 0.25, tout: tSans - 0.5 });
  label(110, 70, "la goutte de pluie est ronde", { tin: tBoule - 0.6, tout: FIN - 0.2 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 900, y: 620, z: 1.2 }],
    [tGerris + 0.3, { x: 900, y: 740, z: 1.75 }, "io"],
    [tInsecte + 0.8, { x: 1060, y: 750, z: 1.8 }, "io"],
    [tMarche, { x: 1070, y: 750, z: 1.84 }, "lin"],
    [tMarche + 1.0, { x: 940, y: 740, z: 1.7 }, "io"],
    [tSans + 0.2, { x: 1000, y: 700, z: 1.5 }, "io"],
    [tEt - 0.2, { x: 1010, y: 700, z: 1.54 }, "lin"],
    [tEt + 0.5, { x: PADX - 260, y: 300, z: 1.25 }, "io"],
    [tGoutte, { x: PADX - 240, y: 420, z: 1.4 }, "lin"],
    [tBoule + 0.2, { x: PADX - 120, y: 760, z: 1.7 }, "io"],
    [FIN + 0.2, { x: PADX - 110, y: 770, z: 1.78 }, "lin"],
  ]);
}
