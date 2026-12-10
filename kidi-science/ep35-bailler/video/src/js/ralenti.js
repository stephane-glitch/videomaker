/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : un bâillement au ralenti, en très gros plan. La bouche s'ouvre, l'air entre (bleu clair) et gonfle les poumons,
// on s'étire, on souffle. Puis le même en vrai : six secondes au chronomètre, et rien ne peut l'arrêter.
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tRal = cue("b-1", "ralenti"),
    tBouche = cue("b-1", "bouche"),
    tGrand = cue("b-1", "grand"),
    tAvale = cue("b-1", "avale"),
    tAir = cue("b-1", "d'air"),
    tEtire = cue("b-1", "s'étire"),
    tSouffle = cue("b-1", "souffle"),
    B1 = lineEnd("b-1"),
    tCa = cue("b-2"),
    tSix = cue("b-2", "six"),
    tImp = cue("b-2", "impossible"),
    tRoute = cue("b-2", "route"),
    tSix2 = cue("b-3", "Six"),
    tMien = cue("b-3", "mien"),
    tHeure = cue("b-3", "heure"),
    C0 = T("c");
  const AIR = "#8fd3ff";
  const HX = 800,
    HY = 430; // le centre du visage
  const MO = [HX, HY + 128]; // la bouche
  // deux bâillements : le premier raconté au ralenti, le second en six secondes pile
  const T2 = tCa - 0.1;
  const Y = [
    {
      o0: tBouche - 0.2,
      o1: tGrand + 0.5,
      i0: tAvale - 0.1,
      i1: tEtire - 0.3,
      s0: tEtire - 0.2,
      s1: tSouffle - 0.3,
      e0: tSouffle - 0.1,
      e1: B1 + 0.1,
      c1: B1 + 0.35,
    },
    {
      o0: T2,
      o1: T2 + 1.0,
      i0: T2 + 0.7,
      i1: T2 + 3.1,
      s0: T2 + 2.9,
      s1: T2 + 4.2,
      e0: T2 + 4.2,
      e1: T2 + 5.6,
      c1: T2 + 6.0,
    },
  ];
  const yy = (t) => (t < T2 - 0.2 ? Y[0] : Y[1]);
  const open = (t) => {
    const y = yy(t);
    return E(t, y.o0, y.o1) * (1 - E(t, y.e1 - 0.4, y.c1));
  };
  const lungs = (t) => {
    const y = yy(t);
    return E(t, y.i0, y.i1) * (1 - E(t, y.e0, y.e1));
  };
  const stretch = (t) => {
    const y = yy(t);
    return E(t, y.s0, y.s0 + 0.5) * (1 - E(t, y.s1, y.s1 + 0.5));
  };
  const flow = (t) => {
    const y = yy(t);
    return t > y.i0 && t < y.i1 ? 1 : t > y.e0 && t < y.e1 ? -1 : 0;
  };
  const tStop = tImp + 0.2;
  S.ones = (t) =>
    (t > tStop - 0.2 && t < tStop + 0.5) ||
    (t > tRoute - 0.1 && t < tRoute + 0.7) ||
    t > tHeure - 0.2;
  S.jump = jumpAt([[tRoute + 0.25, 0.5]]);
  sfx(Y[0].i0, "souffle", 0.35);
  sfx(Y[0].e0, "souffle", 0.4);
  sfx(Y[1].e0, "souffle", 0.45);
  sfx(tHeure, "compteur", 0.5);
  S.cam = camKeys([
    [B0, { x: 900, y: 560, z: 1.0 }],
    [tRal, { x: 890, y: 556, z: 1.04 }, "lin"],
    [tBouche + 0.3, { x: 810, y: 500, z: 1.34 }],
    [tAvale - 0.2, { x: 805, y: 510, z: 1.4 }, "lin"],
    [tAvale + 1.0, { x: 800, y: 660, z: 1.16 }],
    [tEtire - 0.3, { x: 800, y: 670, z: 1.2 }, "lin"],
    [tEtire + 0.5, { x: 800, y: 560, z: 0.96 }],
    [tSouffle - 0.2, { x: 800, y: 556, z: 0.99 }, "lin"],
    [tSouffle + 0.6, { x: 830, y: 520, z: 1.2 }],
    [tCa - 0.2, { x: 840, y: 520, z: 1.24 }, "lin"],
    [tCa + 0.7, { x: 1060, y: 540, z: 1.0 }],
    [tSix2 - 0.3, { x: 1075, y: 540, z: 1.04 }, "lin"],
    [tMien, { x: 1380, y: 440, z: 1.4 }],
    [C0, { x: 1400, y: 430, z: 1.52 }, "lin"],
  ]);
  // --- le décor : un rideau sombre, un rond de lumière ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#17404b",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
        .map((i) => `<rect x="${i * 250 + 60}" y="0" width="90" height="${h}" fill="#133841"/>`)
        .join(""),
  });
  P({
    layer: "board",
    pts: oval(820, 520, 760, 620, 40),
    smooth: true,
    fill: "#2f6f8f",
    alpha: 0.5,
    lift: 0,
    jmp: 0,
    res: 0.6,
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 940, 1480, 7, 6, 220),
    fill: "#0f2c34",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // --- le buste : épaules, cou, et la fenêtre sur les poumons ---
  const SKIN = "#f2c9a0",
    SKIN2 = "#e0a878";
  // les bras qui s'étirent (derrière le buste)
  for (const d of [-1, 1])
    group(
      {
        pivot: [HX + d * 250, 760],
        flow: true,
        anim: (t) => ({ r: -d * (12 + 150 * stretch(t) + 4 * Math.sin(t * 1.3 + d)) }),
      },
      () => {
        P({
          pts: rrect(HX + d * 250 - 48, 740, 96, 380, 48),
          fill: SKIN,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: oval(HX + d * 250, 1130, 62, 62, 16),
          smooth: true,
          fill: SKIN,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: rrect(HX + d * 250 - 62, 700, 124, 200, 56),
          fill: "#f2b134",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
      },
    );
  P({
    pts: rrect(HX - 300, 700, 600, 700, 130),
    fill: "#f2b134",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [HX, 1100],
    anim: (t) => ({ sx: 1 + 0.04 * lungs(t), y: -14 * lungs(t) }),
  });
  P({ pts: rrect(HX - 60, 610, 120, 130, 40), fill: SKIN2, lift: 2, jmp: 0 });
  // la fenêtre de la poitrine : la trachée et les deux poumons
  P({ pts: rrect(HX - 210, 770, 420, 300, 60), fill: "#fbf3dc", stock: "fine", lift: 2, jmp: 0 });
  const cb = clipbox(HX - 196, 784, 392, 272, "world");
  P({ into: cb, pts: rect(HX - 196, 784, 392, 272), fill: "#5a2d3a", lift: 0, pad: 0, jmp: 0 });
  P({ into: cb, pts: rect(HX - 16, 784, 32, 90), fill: AIR, lift: 0, jmp: 0 });
  for (const d of [-1, 1])
    P({
      into: cb,
      pts: blob(HX + d * 92, 930, 78, 106, 12, d + 3, 0.06),
      smooth: true,
      fill: "#f08a9a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [HX + d * 40, 880],
      anim: (t) => ({ s: 0.8 + 0.3 * lungs(t) + 0.015 * Math.sin(t * 3) }),
      extra: (w, h) =>
        `<path d="M${w / 2} ${h * 0.14}V${h * 0.7}M${w / 2} ${h * 0.34}L${w * 0.24} ${h * 0.5}M${w / 2} ${h * 0.44}L${w * 0.78} ${h * 0.62}" stroke="#d9627a" stroke-width="7" fill="none"/>`,
    });
  // l'air qui descend (ou remonte) dans la trachée
  for (let i = 0; i < 3; i++)
    P({
      into: cb,
      pts: oval(HX, 800, 9, 9, 8),
      smooth: true,
      fill: "#e9f6ff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const f = flow(t);
        if (!f) return { o: 0 };
        const u = (((t * 1.6 + i / 3) % 1) + 1) % 1;
        return { y: (f > 0 ? u : 1 - u) * 80 - 10, a: Math.sin(u * Math.PI) };
      },
    });
  // --- la tête ---
  group(
    {
      pivot: [HX, HY + 200],
      flow: true,
      anim: (t) => ({
        r: 1.2 * Math.sin(t * 0.6) - 5 * open(t) * 0 + 3 * stretch(t) * Math.sin(t * 2),
        y: -16 * open(t) - 10 * stretch(t),
      }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          pts: oval(HX + d * 232, HY + 20, 44, 60, 14),
          smooth: true,
          fill: SKIN2,
          lift: 2,
          jmp: 0,
        });
      P({
        pts: oval(HX, HY, 236, 252, 30),
        smooth: true,
        fill: SKIN,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        flow: true,
        pivot: [HX, HY - 100],
        anim: (t) => ({ sy: 1 + 0.07 * open(t) }),
      });
      // les cheveux
      P({
        pts: [
          [HX - 246, HY - 20],
          [HX - 232, HY - 190],
          [HX - 90, HY - 282],
          [HX + 100, HY - 280],
          [HX + 236, HY - 180],
          [HX + 246, HY - 20],
          [HX + 170, HY - 130],
          [HX + 20, HY - 150],
          [HX - 150, HY - 120],
        ],
        smooth: true,
        fill: "#5a3a26",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: blob(HX + 30, HY - 290, 60, 40, 9, 4, 0.2),
        smooth: true,
        fill: "#5a3a26",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [HX + 20, HY - 260],
        anim: (t) => ({ r: 8 * Math.sin(t * 1.4) + 14 * stretch(t) }),
      });
      // les sourcils qui montent, les yeux qui se ferment (et une petite larme)
      for (const d of [-1, 1]) {
        P({
          pts: curveStrip(
            [
              [HX + d * 130, HY - 76],
              [HX + d * 90, HY - 92],
              [HX + d * 48, HY - 80],
            ],
            13,
          ),
          fill: "#5a3a26",
          lift: 1,
          jmp: 0,
          flow: true,
          anim: (t) => ({
            y: -22 * open(t) + 16 * stretch(t),
            r: d * (10 * stretch(t) - 6 * open(t)),
          }),
        });
        P({
          pts: oval(HX + d * 90, HY - 30, 28, 34, 14),
          smooth: true,
          fill: INK,
          lift: 0,
          jmp: 0,
          flow: true,
          pivot: [HX + d * 90, HY - 26],
          anim: (t) => ({
            sy:
              Math.max(0.1, 1 - 0.95 * Math.max(open(t) * 1.3 - 0.3, 0)) *
              ((t * 0.31) % 1 < 0.03 ? 0.15 : 1),
          }),
          extra: (w, h) => `<circle cx="${w * 0.64}" cy="${h * 0.3}" r="8" fill="#fbf8f0"/>`,
        });
        P({
          pts: oval(HX + d * 132, HY + 4, 10, 14, 8),
          smooth: true,
          fill: "#7cc8f5",
          lift: 1,
          jmp: 0,
          flow: true,
          anim: (t) => ({
            o: stretch(t) > 0.2 ? 1 : 0,
            y: 26 * stretch(t),
            s: 0.6 + 0.6 * stretch(t),
          }),
        });
        P({
          pts: oval(HX + d * 150, HY + 70, 40, 26, 12),
          smooth: true,
          fill: "#f08a7a",
          alpha: 0.5,
          lift: 0,
          jmp: 0,
        });
      }
      P({ pts: oval(HX, HY + 46, 30, 22, 12), smooth: true, fill: SKIN2, lift: 0, jmp: 0 });
      // la bouche : un trait, puis un grand trou avec la langue et les dents
      P({
        pts: curveStrip(
          [
            [MO[0] - 64, MO[1] - 8],
            [MO[0], MO[1] + 16],
            [MO[0] + 64, MO[1] - 8],
          ],
          14,
        ),
        fill: INK,
        lift: 0,
        jmp: 0,
        show: (t) => open(t) < 0.06,
      });
      P({
        pts: oval(MO[0], MO[1] + 14, 92, 112, 22),
        smooth: true,
        fill: "#6e2030",
        lift: 0,
        jmp: 0,
        flow: true,
        pivot: [MO[0], MO[1] - 10],
        show: (t) => open(t) >= 0.06,
        anim: (t) => ({ sy: 0.12 + 0.88 * open(t), sx: 0.72 + 0.28 * open(t) }),
        extra: (w, h) =>
          `<rect x="${w * 0.2}" y="${h * 0.02}" width="${w * 0.6}" height="${h * 0.12}" rx="10" fill="#fbf8f0"/><ellipse cx="${w / 2}" cy="${h * 0.84}" rx="${w * 0.34}" ry="${h * 0.2}" fill="#e8748a"/><ellipse cx="${w / 2}" cy="${h * 0.44}" rx="${w * 0.14}" ry="${h * 0.12}" fill="#4a1420"/>`,
      });
    },
  );
  // --- l'air : des rubans bleu clair qui entrent dans la bouche, puis ressortent ---
  for (let i = 0; i < 6; i++) {
    const d = i % 2 ? 1 : -1,
      row = Math.floor(i / 2);
    const path = curve(
      [
        [HX + d * (560 + row * 30), HY + 20 + row * 150],
        [HX + d * 380, HY + 60 + row * 100],
        [HX + d * 200, MO[1] + 10 + row * 20],
        [MO[0] + d * 96, MO[1] + 20],
      ],
      8,
    );
    for (let k = 0; k < 2; k++)
      P({
        pts: arrowPts(0, 0, 110, 0, 22),
        fill: AIR,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        pivot: [0, 0],
        anim: (t) => {
          const f = flow(t);
          if (!f) return { o: 0 };
          const u0 = (((t * 0.9 + i * 0.17 + k * 0.5) % 1) + 1) % 1,
            u = f > 0 ? u0 : 1 - u0,
            p = along(path, u);
          return {
            x: p[0],
            y: p[1],
            r: p[2] + (f > 0 ? 0 : 180),
            a: Math.sin(u0 * Math.PI),
            s: 0.7 + 0.4 * (1 - u),
          };
        },
      });
  }
  // --- le chronomètre : six secondes ---
  const KX = 1500,
    KY = 420,
    KR = 170;
  const kg = { tin: tCa + 0.2, from: [200, 0, 12], jmp: 0 };
  P({
    ...kg,
    pts: rrect(KX - 26, KY - KR - 60, 52, 70, 12),
    fill: "#8b95a6",
    stock: "sugar",
    lift: 4,
    snd: false,
  });
  P({
    ...kg,
    pts: oval(KX, KY, KR + 22, KR + 22, 30),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    snd: "pop",
  });
  P({
    ...kg,
    pts: oval(KX, KY, KR, KR, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "fine",
    lift: 0,
    snd: false,
    over: (w, h) => {
      let s = "";
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU - Math.PI / 2;
        s += `<text x="${w / 2 + Math.cos(a) * (KR - 44)}" y="${h / 2 + Math.sin(a) * (KR - 44) + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">${i === 0 ? 6 : i}</text>`;
      }
      return s;
    },
  });
  P({
    ...kg,
    snd: false,
    pts: rrect(KX - 8, KY - KR + 26, 16, KR - 14, 8),
    fill: "#d9482f",
    lift: 3,
    flow: true,
    pivot: [KX, KY],
    anim: (t) => ({ r: t < tHeure ? 360 * lin(t, T2, T2 + 6) : 360 + (t - tHeure) * 1500 }),
  });
  P({ ...kg, pts: oval(KX, KY, 18, 18, 12), smooth: true, fill: INK, lift: 4, snd: false });
  // « impossible de l'arrêter » : un panneau STOP… soufflé par la fin du bâillement
  P({
    pts: starPts(HX + 380, HY + 60, 128, 118, 4, Math.PI / 8),
    fill: "#d9482f",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    tin: tStop,
    snd: "pop",
    from: [300, 0, 30],
    flow: true,
    pivot: [HX + 380, HY + 60],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 24}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="68" fill="#fbf8f0">STOP</text>`,
    anim: (t) => {
      const u = EASES.in(lin(t, tRoute + 0.2, tRoute + 1.0));
      return u >= 1
        ? { o: 0 }
        : {
            x: 900 * u - 30 * wob(t, tStop, 3, 5),
            y: -260 * u,
            r: 500 * u + 8 * Math.sin(t * 9) * (t > tStop + 0.3 ? 1 : 0),
          };
    },
  });
  letters("RALENTI", 110, 70, {
    layer: "fixed",
    size: 74,
    tin: tRal - 0.1,
    tout: tBouche - 0.2,
    to: [0, -80, 10],
    jmp: 0,
  });
  label(1130, 250, "la bouche s'ouvre en grand", {
    tin: tBouche + 0.2,
    tout: tAvale - 0.3,
    fs: 52,
  });
  label(1100, 880, "une énorme bouffée d'air", {
    tin: tAvale + 0.3,
    tout: tEtire - 0.4,
    fs: 52,
    rot: -2.5,
  });
  label(1230, 150, "on s'étire…", { tin: tEtire, tout: tSouffle - 0.4, fs: 56 });
  label(1200, 800, "…et on souffle", { tin: tSouffle, tout: tCa - 0.1, fs: 56, rot: -2 });
  label(1130, 880, "un bâillement : 6 secondes", { tin: tSix + 0.3, tout: tSix2 - 0.2, fs: 52 });
}
