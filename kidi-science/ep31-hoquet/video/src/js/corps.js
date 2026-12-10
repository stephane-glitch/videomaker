/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le corps en coupe, sur une feuille quadrillée punaisée au bureau.
// Il sert trois fois : la respiration et le hoquet (scènes b et c), le résumé et les remèdes (h), le souffle retenu (k).
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.1, 2.2],
  ]);
  const B0 = T("b"),
    tDia = cue("b-1", "diaphragme"),
    tDesc = cue("b-1", "descend"),
    tEntre = cue("b-1", "entre"),
    tRem = cue("b-2", "remonte"),
    tSort = cue("b-2", "ressort"),
    tBravo = cue("b-3", "Bravo"),
    tMille = cue("b-3", "vingt"),
    C0 = T("c"),
    tCoup = cue("c-2", "coup"),
    tEng = cue("c-2", "engouffre"),
    tPorte = cue("c-2", "porte"),
    tFerme = cue("c-2", "ferme"),
    tHic = cue("c-3", "Hic"),
    H0 = T("h"),
    tEsto = cue("h-1", "gonfle"),
    tNerf = cue("h-1", "prévient"),
    tSurs = cue("h-1", "sursaute"),
    tClaq = cue("h-1", "claque"),
    tMoi = cue("h-1", "moi"),
    tRet = cue("h-2", "Retiens"),
    tUse = cue("h-2", "usé"),
    tGaz = cue("h-2", "gaz"),
    tCalme = cue("h-2", "calme"),
    tPeur = cue("h-3", "peur"),
    tSurp = cue("h-4", "surprise"),
    tCerv = cue("h-4", "cerveau"),
    tTruc = cue("h-4", "truc"),
    tPart = cue("h-4", "part"),
    K0 = T("k"),
    tRet2 = cue("k-1", "retiens"),
    tK2 = lineEnd("k-1"),
    tBouh = cue("k-2", "Bouh") + 0.05;
  const spasms = [
    [tCoup, 1],
    [tEng, 1],
    [tHic, 1],
    [tSurs, 0.9],
  ];
  const twitch = [
    [tRet + 3.6, 0.5],
    [tUse + 0.4, 0.32],
    [tGaz + 0.9, 0.16],
    [tK2 + 0.9, 0.5],
    [tK2 + 2.2, 0.35],
  ];
  S.jump = jumpAt([
    [tCoup, 0.4],
    [tHic, 1],
    [tSurs, 0.35],
  ]);
  sfx(tHic - 0.05, "hic-zoe", 0.5);
  sfx(tSurs - 0.03, "hic-zoe", 0.3);
  const near = (t, a, pre = 0.08, post = 0.45) => t > a - pre && t < a + post;
  S.ones = (t) =>
    spasms.some(([a]) => near(t, a)) ||
    twitch.some(([a]) => near(t, a, 0.05, 0.3)) ||
    near(t, tFerme) ||
    near(t, tClaq) ||
    near(t, tNerf, 0, 0.9);
  const WIDE = { x: 960, y: 545, z: 1.0 },
    CHEST = { x: 945, y: 660, z: 1.22 };
  S.cam = camKeys([
    [B0, WIDE],
    [tDia - 0.35, { x: 960, y: 560, z: 1.04 }, "lin"],
    [tDia + 0.55, { x: 930, y: 800, z: 1.55 }],
    [tDesc - 0.5, { x: 932, y: 792, z: 1.6 }, "lin"],
    [tDesc + 0.6, { x: 945, y: 650, z: 1.2 }],
    [tRem - 0.2, { x: 948, y: 640, z: 1.26 }, "lin"],
    [tSort + 0.9, { x: 960, y: 500, z: 1.34 }],
    [tBravo + 0.2, { x: 960, y: 500, z: 1.36 }, "lin"],
    [tMille + 0.4, { x: 960, y: 570, z: 1.08 }],
    [tCoup - 0.6, { x: 950, y: 640, z: 1.2 }, "lin"],
    [tCoup - 0.05, { x: 930, y: 770, z: 1.5 }, "in"],
    [tEng - 0.5, { x: 932, y: 760, z: 1.55 }, "lin"],
    [tEng + 0.5, { x: 945, y: 640, z: 1.22 }],
    [tPorte - 0.5, { x: 947, y: 620, z: 1.26 }, "lin"],
    [tPorte + 0.4, { x: 960, y: 410, z: 2.05 }],
    [tHic - 0.45, { x: 958, y: 412, z: 2.12 }, "lin"],
    [tHic - 0.03, { x: 960, y: 560, z: 1.02 }, "in"],
    [T("p"), { x: 960, y: 520, z: 1.1 }, "lin"],
    // --- le résumé (scène h) : quatre cadrages qui s'enchaînent ---
    [H0, WIDE, "hold"],
    [tEsto - 0.75, { x: 960, y: 560, z: 1.05 }, "lin"],
    [tEsto - 0.1, { x: 990, y: 930, z: 1.9 }],
    [tNerf - 0.35, { x: 992, y: 925, z: 1.95 }, "lin"],
    [tNerf + 0.75, { x: 880, y: 300, z: 1.75 }],
    [tSurs - 0.45, { x: 882, y: 304, z: 1.8 }, "lin"],
    [tSurs - 0.03, { x: 930, y: 800, z: 1.55 }],
    [tClaq - 0.5, { x: 932, y: 795, z: 1.6 }, "lin"],
    [tClaq - 0.05, { x: 960, y: 410, z: 2.05 }],
    [tMoi - 0.4, { x: 960, y: 412, z: 2.1 }, "lin"],
    [tMoi + 0.6, WIDE],
    [tRet - 0.1, { x: 960, y: 550, z: 1.04 }, "lin"],
    [tRet + 1.2, CHEST],
    [tUse - 0.4, { x: 945, y: 655, z: 1.27 }, "lin"],
    [tGaz + 0.3, { x: 940, y: 690, z: 1.45 }],
    [tCalme + 1, { x: 938, y: 720, z: 1.5 }, "lin"],
    [tPeur + 0.3, { x: 1090, y: 540, z: 1.12 }],
    [tSurp - 0.3, { x: 1090, y: 540, z: 1.15 }, "lin"],
    [tSurp + 0.5, { x: 900, y: 240, z: 1.9 }],
    [tTruc - 0.4, { x: 902, y: 244, z: 1.96 }, "lin"],
    [tTruc + 0.3, { x: 1040, y: 470, z: 1.25 }],
    [tPart - 0.5, { x: 1040, y: 465, z: 1.28 }, "lin"],
    [tPart + 0.5, { x: 1000, y: 520, z: 1.1 }],
    [K0 + 0.3, WIDE, "lin"],
    [tRet2 + 0.9, CHEST],
    [tBouh, { x: 950, y: 560, z: 1.62 }, "lin"],
  ]);
  // la respiration : 0 = poumons vides, 1 = pleins, 1,3 = le spasme du hoquet
  const calm = (x) => 0.22 + 0.16 * Math.sin((x - B0) * 1.9);
  const breath0 = (t) => {
    if (t < tDesc - 0.2) return calm(t);
    if (t < tRem - 0.1) return lerp(calm(tDesc - 0.2), 1, E(t, tDesc - 0.2, tEntre + 0.4));
    if (t < tBravo + 0.4) return lerp(1, 0.04, E(t, tRem - 0.1, tSort + 0.5));
    if (t < C0 + 3) {
      // « vingt mille fois par jour » : il respire, encore et encore
      const u = 0.5 - 0.5 * Math.cos((t - tBravo - 0.4) * 4.2);
      return lerp(0.04, 0.95, u) * (1 - E(t, C0 + 1.6, C0 + 3)) + calm(t) * E(t, C0 + 1.6, C0 + 3);
    }
    if (t < H0 - 5) return calm(t);
    if (t < tRet) return calm(t);
    if (t < tPeur - 0.5) return lerp(calm(tRet), 1, E(t, tRet, tRet + 1.3));
    if (t < tRet2) return lerp(1, calm(t), E(t, tPeur - 0.5, tPeur + 0.4));
    return lerp(calm(tRet2), 1, E(t, tRet2, tRet2 + 1.1));
  };
  const breath = (t) => {
    let b = breath0(t);
    for (const [a, f] of spasms) {
      if (t < a || t > a + 2.2) continue;
      const hold = a === tEng ? tFerme + 0.9 - a : a === tHic ? 0.7 : 0.4,
        k = (t - a) * 30;
      const up = k < 2 ? k / 2 : 1 - E(t, a + hold, a + hold + 1.0);
      b = lerp(b, 1.3 * f + (1 - f) * b, up);
    }
    for (const [a, f] of twitch) {
      const k = Math.round((t - a) * 30);
      if (k >= 0 && k < 6) b += f * [0.5, 1, 0.7, 0.3, -0.15, 0][k] * 0.3;
    }
    return b;
  };
  const STATES = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1, 1.15, 1.3];
  const state = (t) => {
    const b = breath(t);
    let best = 0;
    for (let i = 1; i < STATES.length; i++)
      if (Math.abs(STATES[i] - b) < Math.abs(STATES[best] - b)) best = i;
    return best;
  };
  const DX0 = 745,
    DX1 = 1095;
  const domeH = (b) => 88 - 72 * b;
  const domeY = (x, h) => {
    const u = clamp((x - DX0) / (DX1 - DX0));
    return lerp(874, 894, u) - h * Math.sin(Math.PI * u);
  };
  // la glotte : angle de la petite porte (78° = ouverte, 0 = fermée)
  const SLAM = [78, 30, -8, 3, 0];
  const slams = [
    [tHic + 0.033, 0.75],
    [tClaq, 0.7],
  ];
  const door = (t) => {
    for (const [a, hold] of slams)
      if (t >= a && t < a + hold + 0.8) {
        const k = Math.floor((t - a) * 30 + 1e-4);
        if (k < SLAM.length) return SLAM[k];
        return 78 * E(t, a + hold, a + hold + 0.8);
      }
    if (t >= tPorte && t < tFerme + 2.2) {
      if (t < tFerme) return lerp(78, 42, E(t, tPorte, tFerme - 0.05));
      const k = Math.floor((t - tFerme) * 30 + 1e-4);
      if (k < 4) return [42, 14, -7, 2][k];
      return 78 * E(t, tFerme + 1.1, tFerme + 1.9);
    }
    // quand on retient sa respiration, la porte reste fermée
    if (t >= tRet + 1.0 && t < tPeur + 0.2)
      return 78 * (1 - E(t, tRet + 1.0, tRet + 1.5)) + 78 * E(t, tPeur - 0.6, tPeur - 0.1);
    if (t >= tRet2 + 0.9) return 78 * (1 - E(t, tRet2 + 0.9, tRet2 + 1.4));
    return 78;
  };
  sfx(tFerme, "porte", 0.4);
  sfx(tHic + 0.02, "porte", 0.3);
  sfx(tClaq, "porte", 0.4);
  sfx(tDesc - 0.2, "souffle", 0.35);
  sfx(tRet, "souffle", 0.3);
  sfx(tRet2, "souffle", 0.3);
  const holding = (t) => (t > tRet + 1.2 && t < tPeur - 0.5) || t > tRet2 + 1.0;

  // --- le bureau : carton, feuille quadrillée, crayon, règle ---
  board("board", "#b9a07c");
  P({
    pts: rect(300, 26, 1320, 1030, 4, 5),
    fill: "#f7f3e8",
    lift: 6,
    extra: dots("p-grid", 0.9),
    jmp: 0.15,
    res: 1.25,
  });
  for (const [x, y, c] of [
    [344, 68, "#d9482f"],
    [1576, 68, "#2f6f8f"],
    [344, 1012, "#f2b134"],
    [1576, 1012, "#3a9d6e"],
  ])
    pin(x, y, "world", c);
  // une petite fiche scotchée : le poumon vu de face (rappelle ce qu'on regarde)
  P({
    pts: rect(380, 120, 250, 190, 7, 3),
    fill: "#fdf6d8",
    lift: 5,
    rot: -4,
    jmp: 0.4,
    over: (w, h) =>
      `<g transform="translate(${w / 2} ${h / 2 + 8})"><path d="M-8 -60V-10M-8 -30Q-50 -40 -62 10Q-66 56 -22 52Q-10 40 -8 -10M8 -30Q50 -40 62 10Q66 56 22 52Q10 40 8 -10M8 -60V-10" fill="#f49ab0" stroke="#c4546a" stroke-width="6" stroke-linejoin="round"/><path d="M-70 62Q0 34 70 62" fill="none" stroke="#c4543a" stroke-width="9" stroke-linecap="round"/></g>`,
  });
  tape(440, 100, -9);
  const SKIN = "#f3c9a0";
  // --- le buste, de profil ---
  P({ pts: rect(850, 360, 120, 120, 3, 2), fill: SKIN, stock: "sugar", lift: 4 });
  P({
    pts: [
      [820, 450],
      [880, 440],
      [960, 445],
      [1030, 470],
      [1080, 540],
      [1100, 650],
      [1095, 800],
      [1110, 900],
      [1118, 1016],
      [742, 1016],
      [735, 900],
      [730, 700],
      [745, 560],
      [780, 480],
    ],
    smooth: true,
    fill: SKIN,
    stock: "sugar",
    lift: 7,
  });
  P({
    pts: blob(900, 235, 150, 162, 30, 3, 0.02),
    smooth: true,
    fill: SKIN,
    stock: "sugar",
    lift: 7,
  });
  P({
    pts: [
      [1036, 210],
      [1094, 270],
      [1040, 286],
    ],
    fill: SKIN,
    stock: "sugar",
    lift: 5,
  });
  P({ pts: blob(858, 252, 26, 36, 12, 4, 0.04), smooth: true, fill: "#e0a87c", lift: 3 });
  // la joue gonflée quand on retient son souffle
  P({
    pts: oval(1022, 292, 40, 34, 14),
    smooth: true,
    fill: SKIN,
    stock: "sugar",
    lift: 6,
    show: holding,
    anim: (t, st) => ({ s: [1, 1.05][Math.floor(st / 3) % 2] }),
  });
  P({
    pts: blob(1012, 262, 24, 16, 10, 6, 0.04),
    smooth: true,
    fill: "#f4978e",
    alpha: 0.55,
    lift: 1,
  });
  // le cerveau (en coupe)
  group(
    {
      pivot: [884, 176],
      anim: (t, st) => ({
        s: 1 + 0.07 * (wob(t, tNerf + 0.75, 4, 5) + wob(t, tSurp, 4, 4) + wob(t, tCerv, 4, 5)),
      }),
    },
    () => {
      P({
        pts: blob(884, 172, 112, 84, 18, 21, 0.06),
        smooth: true,
        fill: "#f4a6b8",
        stock: "sugar",
        lift: 4,
        over: (w, h) =>
          `<g fill="none" stroke="#c4546a" stroke-width="6" stroke-linecap="round"><path d="M30 ${h * 0.5}q20 -30 44 -6t44 -10 40 14 36 -8"/><path d="M44 ${h * 0.72}q24 -22 44 -2t40 -6 42 8"/><path d="M52 ${h * 0.3}q22 -18 40 -4t40 -8 34 6"/></g>`,
      });
      P({
        pts: strip(
          [
            [900, 248],
            [906, 290],
            [900, 330],
          ],
          30,
          18,
        ),
        fill: "#e98a9a",
        lift: 2,
      });
    },
  );
  P({
    pts: [
      [760, 250],
      [748, 160],
      [800, 92],
      [900, 66],
      [1004, 86],
      [1056, 140],
      [1010, 120],
      [960, 96],
      [880, 92],
      [806, 130],
      [786, 200],
      [800, 306],
    ],
    smooth: true,
    fill: "#5a3a26",
    torn: 2,
    deckle: false,
    lift: 6,
  });
  // l'œil : ouvert, ou plissé quand on retient son souffle
  P({
    pts: oval(1000, 205, 11, 13, 10),
    smooth: true,
    fill: INK,
    lift: 2,
    show: (t) => !holding(t),
    anim: (t) => ({ sy: (t + 1.1) % 3.1 < 0.12 ? 0.12 : 1 }),
  });
  P({ pts: rect(986, 201, 30, 7, 2, 1), fill: INK, lift: 2, rot: 8, show: holding });
  // le chemin de l'air : bouche, gorge, trachée
  const CL = [
    [1040, 302],
    [1000, 306],
    [962, 318],
    [942, 350],
    [936, 400],
    [934, 450],
    [933, 500],
    [930, 550],
    [926, 600],
  ];
  const AP = [[1190, 296], [1100, 300], ...CL, [924, 640], [900, 700]];
  P({ pts: strip(CL, 48, 34), fill: "#e98a9a", lift: 3, extra: dots("p-rings", 1) });
  P({
    pts: blob(1040, 304, 20, 10, 12, 3, 0.03),
    smooth: true,
    fill: "#8a2f2a",
    lift: 2,
    show: (t) => !holding(t),
  });
  // --- l'estomac (deux états : tranquille, gonflé) et ses bulles de limonade ---
  const big = (t) => near(t, tEsto, 0.1, 1.1);
  [0, 1].forEach((k) =>
    P({
      pts: blob(995, 962 - k * 8, 98 + k * 20, 66 + k * 16, 22, 6, 0.04),
      smooth: true,
      fill: "#f6a64a",
      lift: 4,
      show: (t) => (big(t) ? 1 : 0) === k,
      anim: (t) => ({ s: 1 + 0.06 * wob(t, tEsto, 3.5, 4) }),
      over: (w, h) =>
        `<path d="M${w * 0.25} ${h * 0.35}q${w * 0.25} -${h * 0.2} ${w * 0.5} 0" stroke="#fbd08a" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    }),
  );
  sfx(tEsto - 0.05, "gonfle", 0.3);
  bubbles(930, 930, 130, 70, 6, { r: 6, speed: 26, fill: "#fff3d6", seed: 40 });
  // --- les poumons et le diaphragme : une forme de rechange par état de la respiration ---
  STATES.forEach((b, k) => {
    const h = domeH(b),
      rx = 150 + 14 * b,
      ry = 200 + 16 * b,
      cx = 925,
      cy = 682 + 8 * b;
    const pts = [];
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * TAU;
      let x = cx + Math.cos(a) * rx * (1 + (rnd(i) - 0.5) * 0.04),
        y = cy + Math.sin(a) * ry * (1 + (rnd(i + 9) - 0.5) * 0.04);
      x = clamp(x, 752, 1086);
      y = Math.min(y, domeY(x, h) - 12);
      pts.push([x, y]);
    }
    let tree = "";
    const br = (x, y, a, l, n) => {
      if (n === 0) return;
      const x2 = x + Math.cos(a) * l,
        y2 = y + Math.sin(a) * l;
      tree += `<path d="M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}" stroke="#c4546a" stroke-width="${n * 2.4}" stroke-linecap="round"/>`;
      br(x2, y2, a - 0.45, l * 0.7, n - 1);
      br(x2, y2, a + 0.45, l * 0.7, n - 1);
    };
    br(926, 600, Math.PI / 2, 50 + 14 * b, 4);
    P({
      pts,
      smooth: true,
      fill: "#f49ab0",
      stock: "sugar",
      torn: 2,
      deckle: false,
      alpha: 0.9,
      lift: 5,
      extra: dots("p-alv", 1),
      art: tree,
      show: (t) => state(t) === k,
    });
    const cl = [];
    for (let i = 0; i <= 14; i++) {
      const x = DX0 - 8 + ((DX1 - DX0 + 16) * i) / 14;
      cl.push([x, domeY(x, h)]);
    }
    P({
      pts: strip(cl, 30, 26),
      fill: "#c4543a",
      stock: "kraft",
      lift: 6,
      extra: dots("p-muscle", 1),
      show: (t) => state(t) === k,
    });
  });
  // le gaz carbonique qui s'accumule (gris = les déchets, comme dans toute la série)
  [
    [860, 640],
    [980, 700],
    [900, 760],
    [1010, 600],
    [840, 730],
    [960, 800],
    [1030, 760],
    [890, 690],
    [950, 610],
  ].forEach(([x, y], i) =>
    P({
      pts: oval(x, y, 23, 23, 14),
      smooth: true,
      fill: "#8d96a3",
      lift: 3,
      tin: tUse - 0.6 + i * 0.42,
      tout: tPeur - 0.45 + i * 0.03,
      to: [220, -420, 60],
      from: [0, 30, 0],
      snd: i % 2 ? false : "tic",
      flow: true,
      anim: (t) => ({ x: 4 * Math.sin(t * 2 + i), y: 4 * Math.cos(t * 1.7 + i * 2) }),
      over: (w, h) =>
        `<circle cx="${w / 2 - 5}" cy="${h / 2 - 5}" r="5" fill="#fff" opacity=".5"/>`,
    }),
  );
  // les côtes, qui s'écartent quand on inspire
  for (let i = 0; i < 4; i++) {
    const y0 = 520 + i * 80,
      cl = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      cl.push([lerp(758, 1082, u), lerp(y0, y0 + 46, u) - 34 * Math.sin(Math.PI * u)]);
    }
    P({
      pts: strip(cl, 22, 18),
      fill: "#f7efd8",
      alpha: 0.72,
      lift: 3,
      pivot: [758, y0],
      anim: (t) => ({ r: -2.2 * breath(t) }),
    });
  }
  // le nerf (jaune = l'électricité) : de l'estomac au cerveau, visible pendant le résumé
  const NV = curve(
    [
      [1010, 900],
      [1076, 860],
      [1070, 640],
      [1010, 470],
      [930, 380],
      [900, 300],
    ],
    8,
  );
  P({
    pts: strip(NV, 9),
    fill: "#ffe14d",
    lift: 4,
    tin: tNerf - 0.5,
    tout: tSurs + 0.4,
    to: [0, 0, 0],
    from: [0, 0, 0],
    snd: false,
  });
  P({
    pts: starPts(0, 0, 26, 12, 6, 0.3),
    fill: "#fff3a0",
    lift: 8,
    flow: true,
    show: (t) => t > tNerf - 0.05 && t < tNerf + 0.75,
    anim: (t) => {
      const [x, y] = along(NV, lin(t, tNerf - 0.05, tNerf + 0.7));
      return { x, y, r: t * 400 };
    },
  });
  sfx(tNerf - 0.05, "zap", 0.3);
  // --- la glotte : une petite porte de papier, tenue par une attache ---
  P({
    pts: rect(910, 401, 54, 17, 2, 1),
    fill: "#f2b134",
    lift: 5,
    pivot: [916, 409],
    anim: (t) => ({ r: door(t) }),
    over: (w, h) => `<rect x="4" y="${h / 2 - 2}" width="${w - 8}" height="4" fill="#c98a1c"/>`,
  });
  brass(916, 409, "world", 8);
  // --- les flèches d'air : elles avancent quand les poumons se remplissent, reculent quand ils se vident ---
  let uDoor = 0;
  for (let u = 0; u <= 1; u += 0.002) if (along(AP, u)[1] < 409) uDoor = u;
  for (let i = 0; i < 5; i++)
    P({
      pts: arrowPts(-30, 0, 60, 0, 18),
      fill: "#7cc3ea",
      lift: 6,
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const b = breath(t),
          v = (breath(t + 0.04) - breath(t - 0.04)) / 0.08,
          rush = spasms.some(
            ([a]) => t >= a - 0.03 && t < a + (a === tEng ? tFerme + 1.9 - tEng : 0.75),
          );
        if (Math.abs(v) < 0.12 && !rush) return { o: 0 };
        let u = (((b * 1.15 + i / 5) % 1) + 1) % 1;
        const sp = spasms.find(([a]) => t >= a && t < a + 0.75);
        if (sp) u = ((((t - sp[0]) * 1.5 + i / 5) % 1) + 1) % 1; // l'air s'engouffre
        if (t > tEng + 0.07 && t < tFerme) u = ((((t - tEng) * 1.3 + i / 5) % 1) + 1) % 1;
        const shut = door(t) < 12;
        if (shut) {
          // la porte est fermée : l'air s'entasse dessus
          u = uDoor - 0.035 - i * 0.062;
          if (u < 0.02) return { o: 0 };
        }
        const [x, y, r] = along(AP, u);
        return {
          x,
          y,
          r: r + (v < -0.12 && !shut && !rush ? 180 : 0),
          s: shut ? 0.8 : 1,
          sx: shut ? 1 : 1 + Math.min(0.5, Math.abs(v) * 0.12),
        };
      },
    });
  // --- le compte « dans sa tête » pendant qu'on retient son souffle (scène k) ---
  "1234567".split("").forEach((ch, i) =>
    letters(ch, 400 + (i % 4) * 82 + (i > 3 ? 40 : 0), 430 + Math.floor(i / 4) * 130, {
      size: 92,
      n0: i,
      tin: tK2 + 0.25 + i * 0.46,
      jmp: 0,
      snd: "tic",
      from: [0, 40, i % 2 ? 12 : -12],
    }),
  );
  // --- le fantôme de « faire peur » ---
  group(
    {
      pivot: [1420, 560],
      flow: true,
      anim: (t) => ({
        y: 10 * Math.sin(t * 5),
        r: 4 * Math.sin(t * 3.3) + 14 * wob(t, tPeur - 0.1, 3, 4),
      }),
    },
    () => {
      const g = { tin: tPeur - 0.15, tout: tSurp - 0.25, from: [260, 60, 30], to: [300, -40, 30] };
      P({
        ...g,
        snd: "whoosh",
        pts: [
          [1330, 640],
          [1326, 520],
          [1360, 450],
          [1420, 424],
          [1480, 450],
          [1514, 520],
          [1510, 640],
          [1480, 612],
          [1450, 644],
          [1420, 612],
          [1390, 644],
          [1360, 612],
        ],
        smooth: true,
        fill: "#fbfbf6",
        lift: 12,
      });
      P({ ...g, snd: false, pts: oval(1392, 510, 12, 17, 10), smooth: true, fill: INK, lift: 12 });
      P({ ...g, snd: false, pts: oval(1448, 510, 12, 17, 10), smooth: true, fill: INK, lift: 12 });
      P({ ...g, snd: false, pts: oval(1420, 560, 16, 22, 10), smooth: true, fill: INK, lift: 12 });
    },
  );
  // la surprise : un « ! » au-dessus de la tête
  letters("!", 1090, 90, {
    size: 150,
    n0: 5,
    tin: tSurp,
    tout: tTruc - 0.35,
    to: [0, -80, 20],
    snd: "pop",
    jmp: 0,
  });
  // « pas de truc magique » : la baguette, puis la croix
  group({ pivot: [1330, 420], anim: (t) => ({ r: 8 * wob(t, tTruc, 3, 3) }) }, () => {
    const g = { tin: tTruc - 0.15, tout: tPart - 0.5, to: [120, -160, 50], from: [0, -80, -30] };
    P({
      ...g,
      snd: "chime",
      pts: rect(1322, 330, 16, 250, 2, 1),
      fill: "#2b2b2b",
      lift: 8,
      rot: 32,
      pivot: [1330, 455],
    });
    P({ ...g, snd: false, pts: starPts(1264, 348, 56, 24, 5, -0.3), fill: "#ffd84a", lift: 10 });
    for (const r of [45, -45])
      P({
        ...g,
        tin: g.tin + 0.75,
        from: [0, 0, r > 0 ? -30 : 30],
        snd: r > 0 ? "pop" : false,
        pts: rect(1180, 436, 300, 34, r, 3),
        fill: "#d9482f",
        lift: 12,
        rot: r,
      });
  });
  // « le hoquet part tout seul » : un petit « hic » de papier s'échappe de la bouche et s'envole
  letters("hic", 1080, 270, {
    size: 44,
    n0: 2,
    tin: tPart - 0.35,
    tout: tPart + 1.6,
    snd: false,
    jmp: 0,
    from: [-30, 10, -10],
    anim: (t, st, i) => {
      const u = lin(t, tPart - 0.2, tPart + 1.6);
      return { x: 430 * u, y: -330 * u * u - 20 * Math.sin(u * 9 + i), r: 50 * u, s: 1 - 0.45 * u };
    },
  });
  // devant, flou : le crayon et la règle posés sur le bureau
  P({
    layer: "front",
    pts: rect(30, 560, 60, 620, 3, 2),
    fill: "#f2b134",
    lift: 14,
    rot: 14,
    jmp: 0.6,
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="70" fill="#f3c9a0"/><path d="M${w / 2 - 12} 0h24l-12 -0z" fill="#2b2b2b"/><rect x="0" y="${h - 90}" width="${w}" height="26" fill="#b9c3d3"/><rect x="0" y="${h - 64}" width="${w}" height="64" fill="#e98a9a"/>`,
  });
  P({
    layer: "front",
    pts: rect(1760, -80, 120, 900, 5, 2),
    fill: "#e9d9a8",
    stock: "kraft",
    lift: 12,
    rot: -5,
    jmp: 0.4,
    over: (w, h) =>
      Array.from(
        { length: 30 },
        (_, i) =>
          `<rect x="0" y="${i * 30 + 10}" width="${i % 5 ? 26 : 46}" height="4" fill="#6b5a3a"/>`,
      ).join(""),
  });
  // --- les étiquettes (une seule à la fois) ---
  label(1150, 830, "le diaphragme", { tin: tDia + 0.15, tout: tDesc - 0.3 });
  label(1130, 190, "il descend : l'air entre", { tin: tDesc + 0.1, tout: tRem - 0.25, fs: 50 });
  label(1130, 190, "il remonte : l'air sort", {
    tin: tRem + 0.05,
    tout: tBravo + 0.5,
    fs: 50,
    rot: 2,
  });
  label(1140, 820, "20 000 fois par jour !", { tin: tMille, tout: C0 + 0.9, fs: 54, rot: -3 });
  label(1180, 190, "d'un coup !", {
    tin: tCoup + 0.05,
    tout: tEng - 0.3,
    fill: "#2b2b2b",
    ink: "#ffd84a",
    rot: 3,
  });
  label(1100, 700, "une petite porte", { tin: tPorte + 0.35, tout: tHic - 0.4, fs: 52 });
  label(1160, 840, "le gaz carbonique", { tin: tGaz, tout: tPeur - 0.3, fs: 52, fill: "#e3e7ec" });
  hicWord(tHic, 1170, 170, 4, 130);
}
