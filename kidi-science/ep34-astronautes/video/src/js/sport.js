/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S : la salle de sport. L'affiche (les muscles et les os fondent quand on flotte), puis le tapis de course
// où l'on court attaché par des élastiques, deux heures par jour, même le dimanche.
// Décor H : la toise. Là-haut le dos s'étire et on grandit de quelques centimètres… jusqu'au retour sur Terre.
{
  const S = set("S", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const I0 = T("i"),
    tMuscles = cue("i-1", "muscles"),
    tOs = cue("i-1", "os"),
    tFondent = cue("i-1", "fondent"),
    tAlors = cue("i-2"),
    tDeux = cue("i-2", "deux"),
    tAttache = cue("i-2", "attaché"),
    tElast = cue("i-2", "élastiques"),
    I3 = cue("i-3"),
    tDim = cue("i-3", "dimanche"),
    I4 = cue("i-4"),
    tMais = cue("i-4", "Mais");
  const RED = "#d9482f";
  const A = [1300, 566],
    K = 1.15;
  const tStrap = tAttache + 0.1;
  S.ones = (t) =>
    (t > tFondent - 0.1 && t < tFondent + 0.7) ||
    (t > tStrap - 0.2 && t < tStrap + 0.6) ||
    (t > tDim - 0.1 && t < tDim + 0.5);
  S.jump = jumpAt([
    [tStrap + 0.12, 0.4],
    [tDim, 0.3],
  ]);
  sfx(tFondent, "gonfle", 0.4);
  sfx(tStrap, "whoosh", 0.4);
  sfx(tDim, "tic", 0.6);
  S.cam = camKeys([
    [I0, { x: 440, y: 520, z: 1.32 }],
    [tOs, { x: 430, y: 510, z: 1.42 }, "lin"],
    [tFondent + 0.9, { x: 420, y: 520, z: 1.5 }, "lin"],
    [tAlors + 0.8, { x: 1280, y: 540, z: 1.08 }],
    [tAttache, { x: 1290, y: 550, z: 1.12 }, "lin"],
    [tElast + 0.4, { x: 1300, y: 640, z: 1.34 }],
    [I3, { x: 1300, y: 630, z: 1.38 }, "lin"],
    [I3 + 0.6, { x: 1130, y: 400, z: 1.5 }],
    [I4, { x: 1140, y: 400, z: 1.56 }, "lin"],
    [I4 + 0.7, { x: 1290, y: 540, z: 1.12 }],
    [tMais + 0.3, { x: 1300, y: 540, z: 1.16 }, "lin"],
  ]);
  moduleISS({ accent: "#d9486e", seed: 17, rails: [], keep: (cx, cy) => cy < 400 && cx > 1750 });
  // --- l'affiche : un bras, son muscle (rouge) et son os (blanc) ---
  P({
    pts: rect(110, 170, 600, 680, 6, 3),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 7,
    jmp: 0,
    rot: -2,
  });
  for (const tx of [150, 600])
    P({
      pts: rect(tx, 150, 90, 36, tx, 2),
      fill: "#ead9a6",
      alpha: 0.85,
      lift: 2,
      jmp: 0,
      rot: tx > 300 ? 8 : -10,
    });
  const SH = [210, 640],
    EL = [470, 640],
    FI = [470, 330];
  P({
    pts: [
      [SH[0] - 30, SH[1] - 62],
      [EL[0] - 70, EL[1] - 66],
      [FI[0] - 52, FI[1] + 40],
      [FI[0] - 64, FI[1] - 30],
      [FI[0], FI[1] - 78],
      [FI[0] + 66, FI[1] - 30],
      [FI[0] + 56, FI[1] + 40],
      [EL[0] + 62, EL[1] + 10],
      [EL[0] + 30, EL[1] + 66],
      [SH[0] - 30, SH[1] + 62],
    ],
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    pivot: SH,
    anim: (t) => ({ r: 2 * Math.sin(t * 1.2) }),
  });
  // l'os du haut du bras, la manche du tee-shirt, le pouce
  P({
    pts: rrect(SH[0] + 30, SH[1] + 6, 200, 30, 14),
    fill: "#fffdf4",
    stock: "fine",
    lift: 2,
    jmp: 0,
    flow: true,
    pivot: [SH[0] + 130, SH[1] + 20],
    anim: (t) => ({ sy: 1 - 0.55 * E(t, tFondent, tFondent + 1.2), r: 2 * Math.sin(t * 1.2) }),
  });
  P({
    pts: rrect(SH[0] - 90, SH[1] - 84, 150, 168, 40),
    fill: "#e4572e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(FI[0] - 62, FI[1] - 20, 22, 34, 12),
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -20,
  });
  // le poing
  P({
    pts: oval(FI[0], FI[1] - 40, 74, 66, 16),
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: SH,
    anim: (t) => ({ r: 2 * Math.sin(t * 1.2) }),
    extra: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.36}H${w * 0.8}M${w * 0.2} ${h * 0.56}H${w * 0.8}M${w * 0.2} ${h * 0.76}H${w * 0.7}" stroke="#e0a878" stroke-width="6"/>`,
  });
  // l'os : il s'amincit
  P({
    pts: rrect(FI[0] - 17, FI[1] + 6, 34, 250, 16),
    fill: "#fffdf4",
    stock: "fine",
    lift: 2,
    jmp: 0,
    flow: true,
    pivot: [FI[0], FI[1] + 130],
    anim: (t) => ({
      sx: 1 + 0.25 * Math.max(0, wob(t, tOs, 2.5, 4)) - 0.55 * E(t, tFondent, tFondent + 1.2),
      r: 2 * Math.sin(t * 1.2),
    }),
    extra: (w, h) =>
      `<circle cx="${w / 2}" cy="10" r="20" fill="#fffdf4"/><circle cx="${w / 2}" cy="${h - 10}" r="20" fill="#fffdf4"/>`,
  });
  for (const yy of [FI[1] + 4, FI[1] + 258])
    P({
      pts: oval(FI[0], yy, 27, 19, 12),
      smooth: true,
      fill: "#fffdf4",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [FI[0], yy],
      anim: (t) => ({ s: 1 - 0.4 * E(t, tFondent, tFondent + 1.2) }),
    });
  // le muscle : il gonfle quand on en parle… puis il fond
  P({
    pts: blob(345, 574, 120, 70, 12, 3, 0.08),
    smooth: true,
    fill: RED,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [340, 640],
    anim: (t) => ({
      sy:
        1 +
        0.3 * Math.max(0, wob(t, tMuscles, 2.5, 4)) +
        0.08 * Math.sin(t * 3) * (t < tFondent ? 1 : 0) -
        0.62 * E(t, tFondent, tFondent + 1.2),
      sx: 1 - 0.3 * E(t, tFondent, tFondent + 1.2),
      r: 2 * Math.sin(t * 1.2),
    }),
    extra: (w, h) =>
      `<path d="M${w * 0.14} ${h * 0.6}Q${w * 0.5} ${h * 0.2} ${w * 0.86} ${h * 0.6}" stroke="#f08a7a" stroke-width="8" fill="none"/>`,
  });
  // des gouttes qui « fondent » (elles s'en vont en flottant)
  for (let i = 0; i < 6; i++)
    P({
      pts: oval(0, 0, 11 - (i % 3) * 2, 11 - (i % 3) * 2, 8),
      smooth: true,
      fill: i % 2 ? RED : "#fffdf4",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = lin(t, tFondent + i * 0.12, tFondent + 1.6 + i * 0.12);
        if (u <= 0 || u >= 1) return { o: 0 };
        return {
          x:
            (i % 2 ? 300 + i * 22 : FI[0] + 30) +
            60 * u * (i % 2 ? -1 : 1) +
            14 * Math.sin(u * 8 + i),
          y: (i % 2 ? 560 : 420 + i * 20) - 150 * u,
          a: 1 - u,
          s: 1 - 0.4 * u,
        };
      },
    });
  // --- le tapis de course ---
  const TY = A[1] + 236 * K + 6;
  P({ pts: rect(1590, 400, 22, TY - 380), fill: "#8b95a6", stock: "sugar", lift: 3, jmp: 0 });
  P({ pts: rrect(1500, 380, 200, 26, 12), fill: "#3a4252", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rrect(1010, TY, 620, 74, 34), fill: "#3a4252", stock: "sugar", lift: 6, jmp: 0 });
  const tb = clipbox(1040, TY + 10, 560, 22, "world");
  for (let i = 0; i < 9; i++)
    P({
      into: tb,
      pts: rect(1040 + i * 80, TY + 10, 40, 22),
      fill: "#8b95a6",
      lift: 0,
      pad: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: -((Math.max(0, t - tStrap - 0.4) * 300) % 80) }),
    });
  for (const d of [-1, 1])
    P({
      pts: oval(1320 + d * 270, TY + 40, 26, 26, 14),
      smooth: true,
      fill: "#8b95a6",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: Math.max(0, t - tStrap - 0.4) * 500 }),
      extra: (w, h) => `<path d="M${w / 2} 4V${h - 4}" stroke="#3a4252" stroke-width="6"/>`,
    });
  // le minuteur : 120 minutes
  P({
    layer: "board",
    pts: rrect(1650, 170, 380, 170, 20),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: 2,
    over: (w, h) =>
      `<text x="${w - 30}" y="${h / 2 + 22}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="56" fill="#8cf0a0">min</text>`,
  });
  compteur(1680, 196, 3, (t) => 120 * EASES.io(lin(t, tDeux - 0.2, tDeux + 1.4)), {
    layer: "board",
    w: 66,
    h: 112,
    gap: 6,
    pad: false,
    fill: "#fbf8f0",
    jmp: 0,
    g: { rot: 2 },
  });
  // le calendrier : samedi… et même dimanche
  const CX = 880,
    CY = 230;
  P({
    layer: "board",
    pts: rect(CX - 8, CY - 8, 236, 250, 3, 2),
    fill: "#c3cbd8",
    lift: 3,
    jmp: 0,
  });
  const page = (txt, col, show, anim) =>
    P({
      layer: "board",
      pts: rect(CX, CY, 220, 234, txt.length, 2),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 4,
      jmp: 0,
      show,
      anim,
      flow: true,
      pivot: [CX + 110, CY],
      extra: (w, h) => `<rect width="${w}" height="58" fill="${col}"/>`,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="68" fill="${col}">${txt}</text>`,
    });
  page(
    "DIM.",
    RED,
    (t) => t >= tDim - 0.25,
    (t) => ({ r: 8 * wob(t, tDim, 3, 4) }),
  );
  page(
    "SAM.",
    "#2f6f8f",
    (t) => t < tDim,
    (t) => ({
      sy: 1 - 0.9 * EASES.in(lin(t, tDim - 0.25, tDim)),
      r: -6 * lin(t, tDim - 0.25, tDim),
    }),
  );
  // --- la coureuse : elle flotte, les élastiques la plaquent sur le tapis, et c'est parti ---
  const run = (t) => lin(t, tStrap + 0.4, tStrap + 0.8);
  const ph = (t) => (t - tStrap) * 2.7 * TAU;
  const down = (t) => EASES.out(lin(t, tStrap, tStrap + 0.25));
  const by = (t) =>
    -46 * (1 - down(t)) +
    8 * Math.sin(t * 0.9) * (1 - down(t)) +
    10 * Math.max(0, wob(t, tStrap + 0.2, 3, 6)) -
    12 * Math.abs(Math.sin(ph(t))) * run(t);
  // les élastiques (derrière elle)
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [A[0] + d * 64, A[1] + 70],
          [A[0] + d * 200, TY + 16],
        ],
        11,
      ),
      fill: "#f2b134",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      tin: tStrap,
      from: [0, 60, 0],
      snd: false,
      flow: true,
      pivot: [A[0] + d * 200, TY + 16],
      anim: (t) => ({ sy: 1 - by(t) / 200, r: d * 1.5 * Math.sin(ph(t)) * run(t) }),
    });
  astronaute(A[0], A[1], {
    s: K,
    res: 2.2,
    coiffe: "queue",
    anim: (t) => ({
      y: by(t),
      r: 2 * Math.sin(t * 0.6) * (1 - down(t)) + 2.5 * Math.sin(ph(t)) * run(t),
    }),
    pose: (t) => {
      const r = run(t),
        s = Math.sin(ph(t));
      const dim = t > tDim - 0.05 && t < I4 + 0.3;
      return {
        aL: lerp(40 + 10 * Math.sin(t * 1.3), 32 + 24 * s, r),
        aR: lerp(44 + 10 * Math.sin(t * 1.1), 32 - 24 * s, r),
        lL: lerp(-10, -4, r),
        lR: lerp(10, 4, r),
        kL: 1 - 0.34 * Math.max(0, s) * r,
        kR: 1 - 0.34 * Math.max(0, -s) * r,
        mouth: dim || (t > tStrap && t < tStrap + 0.5) ? 1 : r > 0.5 && (t * 1.3) % 1 < 0.4 ? 1 : 0,
        eyes: dim || (t > tStrap && t < tStrap + 0.5) ? 2 : 0,
        hairR: 12 * s * r,
        look: dim ? [-6, -5] : [0, 0],
      };
    },
  });
  // la ceinture du harnais
  P({
    pts: rrect(A[0] - 80, A[1] + 56, 160, 40, 16),
    fill: "#3a4252",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tStrap,
    snd: false,
    flow: true,
    anim: (t) => ({ y: by(t) }),
    extra: (w, h) =>
      `<rect x="${w / 2 - 16}" y="6" width="32" height="${h - 12}" rx="6" fill="#f2b134"/>`,
  });
  // la sueur : de petites boules qui flottent autour de la tête
  for (let i = 0; i < 5; i++)
    bouleEau(0, 0, 9 + (i % 2) * 4, {
      res: 2.2,
      anim: (t) => {
        const t0 = tElast - 0.6 + i * 0.5;
        if (t < t0) return { o: 0 };
        const u = EASES.out(lin(t, t0, t0 + 1.2)),
          a = -0.4 - i * 0.6;
        return {
          x: A[0] + Math.cos(a) * (70 + 110 * u) * (i % 2 ? 1 : -1) + 8 * Math.sin(t * 1.3 + i),
          y: A[1] - 190 * K + Math.sin(a) * (60 + 90 * u) + 8 * Math.sin(t * 1.7 + i),
          s: Math.min(1, (t - t0) * 5),
        };
      },
    });
  label(110, 930, "2 heures de sport par jour", {
    tin: tDeux + 0.9,
    tout: I3 - 0.1,
    fs: 56,
    rot: -2,
  });
}
{
  const S = set("H", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tMais = cue("i-4", "Mais"),
    tDos = cue("i-4", "dos"),
    tEtire = cue("i-4", "étire"),
    tGrandit = cue("i-4", "grandit"),
    I5 = cue("i-5"),
    tEnfin = cue("i-5", "enfin"),
    tFrere = cue("i-5", "frère"),
    I6 = cue("i-6"),
    tRetour = cue("i-6", "retour"),
    tRetre = cue("i-6", "rétrécit"),
    Z0 = T("z");
  const GRAV = "#d9486e";
  const B = [900, 596],
    K = 1.2,
    FEET = B[1] + 242 * K; // les pieds, calés sous une barre
  const g = (t) =>
    1 +
    0.13 * E(t, tEtire - 0.1, tGrandit + 0.5) * (1 - EASES.in(lin(t, tRetre - 0.25, tRetre))) -
    0.05 * Math.max(0, wob(t, tRetre, 3, 5));
  const top = (t) => FEET - (FEET - B[1]) * g(t) - 224 * K * g(t); // le sommet de la tête
  const TX = 1190; // la toise
  const zy = (t) =>
    kf(t, [
      [I5, 470],
      [tEnfin - 0.1, 470],
      [tEnfin + 0.5, 250, "back"],
      [tRetre - 0.15, 250],
      [tRetre + 0.12, 470, "in"],
    ]) +
    30 * wob(t, tRetre + 0.12, 3, 5);
  S.ones = (t) => (t > tEnfin - 0.2 && t < tEnfin + 0.7) || (t > tRetre - 0.3 && t < tRetre + 0.6);
  S.jump = jumpAt([[tRetre, 0.7]]);
  sfx(tEtire, "gonfle", 0.4);
  sfx(tEnfin + 0.1, "whoosh", 0.4);
  sfx(tRetre, "pop-gros", 0.6);
  S.cam = camKeys([
    [tMais - 0.2, { x: 940, y: 540, z: 1.06 }],
    [tDos, { x: 930, y: 540, z: 1.1 }, "lin"],
    [tDos + 0.6, { x: 760, y: 520, z: 1.3 }],
    [tGrandit - 0.2, { x: 770, y: 510, z: 1.34 }, "lin"],
    [tGrandit + 0.6, { x: 1060, y: 400, z: 1.5 }],
    [I5, { x: 1070, y: 390, z: 1.55 }, "lin"],
    [tEnfin, { x: 1200, y: 380, z: 1.66 }],
    [I6, { x: 1210, y: 370, z: 1.72 }, "lin"],
    [tRetour + 0.3, { x: 980, y: 540, z: 1.06 }],
    [Z0, { x: 990, y: 536, z: 1.12 }, "lin"],
  ]);
  moduleISS({
    accent: "#f2b134",
    seed: 21,
    hublot: [1640, 360, 150],
    rails: [],
    keep: (cx, cy, cw) => cx + cw < 420 || (cx > 1480 && cy > 600),
  });
  // --- la toise ---
  P({
    pts: rect(TX, 90, 130, 880, 2, 2),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 5,
    jmp: 0,
    extra: (w, h) => {
      let s = "";
      for (let i = 0; i < 22; i++)
        s +=
          `<rect x="0" y="${i * 40 + 18}" width="${i % 5 ? 30 : 54}" height="6" fill="${INK}"/>` +
          (i % 5
            ? ""
            : `<text x="64" y="${i * 40 + 34}" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">${190 - i * 2}</text>`);
      return s;
    },
  });
  // le curseur posé sur la tête
  P({
    pts: rrect(TX - 380, 0, 420, 20, 8),
    fill: "#2f5bd3",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: top(t) - 16 }),
  });
  // --- la loupe sur le dos : les vertèbres s'écartent ---
  const LX = 470,
    LY = 560,
    LR = 190;
  const lo = { tin: tDos - 0.1, tout: I5 - 0.1, jmp: 0 };
  P({
    ...lo,
    pts: curveStrip(
      [
        [LX + LR - 10, LY - 20],
        [B[0] - 160, B[1] - 40],
        [B[0] - 60, B[1] - 10],
      ],
      7,
    ),
    fill: "#fbf8f0",
    lift: 2,
    snd: false,
  });
  P({
    ...lo,
    pts: oval(LX, LY, LR + 20, LR + 20, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    snd: "pop",
  });
  P({
    ...lo,
    pts: oval(LX, LY, LR, LR, 30),
    smooth: true,
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 0,
    snd: false,
  });
  const sp = (t) => E(t, tEtire - 0.1, tGrandit + 0.4);
  for (let i = 0; i < 5; i++) {
    const y0 = LY - 132 + i * 66;
    P({
      ...lo,
      snd: false,
      pts: rrect(LX - 44, y0 - 9, 88, 18, 9),
      fill: "#8fd3ff",
      lift: 1,
      flow: true,
      pivot: [LX, y0],
      anim: (t) => ({ y: (i - 2) * 16 * sp(t) + 9 * sp(t), sy: 1 + 1.3 * sp(t) }),
      show: () => i < 4,
    });
    P({
      ...lo,
      snd: false,
      pts: rrect(LX - 56, y0 - 52, 112, 42, 14),
      fill: "#fffdf4",
      stock: "fine",
      lift: 3,
      flow: true,
      anim: (t) => ({ y: (i - 2) * 16 * sp(t) }),
    });
  }
  // --- l'astronaute, les pieds calés : il s'étire ---
  P({
    pts: rrect(B[0] - 130, FEET - 6, 260, 22, 10),
    fill: "#2f5bd3",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({ pts: rect(B[0] + d * 110 - 7, FEET + 10, 14, 80), fill: "#8b95a6", lift: 2, jmp: 0 });
  astronaute(B[0], B[1], {
    s: K,
    res: 2.4,
    coiffe: "court",
    suit: "#2f6f8f",
    pants: "#3a4252",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    anim: (t) => ({ sy: g(t), sx: 1 - 0.3 * (g(t) - 1), y: -(FEET - B[1]) * (g(t) - 1) }),
    pose: (t) => {
      const up = E(t, tEtire - 0.2, tEtire + 0.5) * (1 - E(t, tGrandit + 0.6, tGrandit + 1.2));
      const sad = t > tRetre;
      return {
        aL: 14 + 140 * up + 4 * Math.sin(t * 1.2),
        aR: 14 + 150 * up + 4 * Math.sin(t),
        lL: -2,
        lR: 2,
        eyes: sad && t < tRetre + 1.4 ? 2 : t > tGrandit + 0.2 && t < I5 ? 1 : 0,
        mouth: sad && t < tRetre + 1.4 ? 1 : up > 0.5 ? 1 : 0,
        look: t > I5 && t < I6 ? [7, -4] : [0, 0],
        head: 3 * Math.sin(t * 0.7),
      };
    },
  });
  // --- les deux marques sur la toise : le grand frère (casquette)… et Zoé (couettes), qui rêve de le dépasser ---
  const tag = (y, fill, tin, face, anim) =>
    group({ pivot: [TX + 130, y], flow: true, anim }, () => {
      P({
        pts: [
          [TX + 100, y],
          [TX + 150, y - 44],
          [TX + 330, y - 44],
          [TX + 330, y + 44],
          [TX + 150, y + 44],
        ],
        fill,
        stock: "sugar",
        lift: 8,
        jmp: 0,
        tin,
        tout: Z0 - 0.2,
        to: [200, 0, 10],
        from: [160, 0, 8],
        snd: "pop",
        over: (w, h) => `<g transform="translate(${w * 0.62} ${h / 2})">${face}</g>`,
      });
    });
  const FACE = `<circle r="30" fill="#f2c9a0"/><circle cx="-10" cy="-4" r="4" fill="#2a2320"/><circle cx="10" cy="-4" r="4" fill="#2a2320"/><path d="M-10 10q10 9 20 0" stroke="#2a2320" stroke-width="4" fill="none"/>`;
  tag(
    300,
    "#3a9d6e",
    I5 + 0.15,
    FACE +
      `<path d="M-32 -12a32 30 0 0 1 64 0z" fill="#2f5bd3"/><rect x="18" y="-18" width="34" height="9" rx="4" fill="#2f5bd3"/>`,
    (t) => ({ r: 5 * wob(t, tRetre + 0.3, 5, 3), y: 3 * Math.sin(t * 1.3) }),
  );
  tag(
    0,
    "#d9486e",
    I5 + 0.4,
    FACE +
      `<path d="M-32 -8a32 30 0 0 1 64 0q-32 -16 -64 0z" fill="#5a3a26"/><circle cx="-36" cy="-6" r="13" fill="#5a3a26"/><circle cx="36" cy="-6" r="13" fill="#5a3a26"/>`,
    (t) => ({ y: zy(t) }),
  );
  P({
    pts: starPts(TX + 350, 250, 34, 13, 4, 0.2),
    fill: "#ffd84a",
    lift: 6,
    jmp: 0,
    tin: tEnfin + 0.5,
    tout: tRetre - 0.15,
    snd: "chime",
    flow: true,
    anim: (t) => ({ r: t * 90, s: 1 + 0.25 * Math.sin(t * 8) }),
  });
  // --- le retour sur Terre : la gravité tasse tout le monde ---
  P({
    pts: arrowPts(620, 250, 330, 90, 70),
    fill: GRAV,
    stock: "sugar",
    lift: 8,
    jmp: 0.4,
    tin: tRetour + 0.2,
    tout: Z0 - 0.2,
    to: [0, 120, 6],
    from: [0, -200, -6],
    snd: "whoosh",
    flow: true,
    anim: (t) => ({ y: 10 * Math.sin(t * 4) + 40 * Math.max(0, wob(t, tRetre - 0.1, 2, 5)) }),
  });
  label(130, 880, "on grandit de quelques centimètres", {
    tin: tGrandit + 0.1,
    tout: I5 - 0.1,
    fs: 52,
  });
  label(160, 900, "sur Terre, on retrouve sa taille", {
    tin: tRetre + 0.4,
    tout: Z0 - 0.15,
    fs: 54,
    rot: -1.5,
  });
}
