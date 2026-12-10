/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : le bébé dans le ventre de sa maman, la nuit. Il a déjà le hoquet, des mois avant de naître.
{
  const S = set("E", [
    ["board", 0.9],
    ["sky", 0.94],
    ["world", 1],
    ["front", 1.12, 3],
  ]);
  const E0 = T("e"),
    tQuoi = cue("e-1", "quoi"),
    tNaitre = cue("e-1", "naître"),
    tVentre = cue("e-2", "ventre"),
    tOui = cue("e-3", "Oui"),
    tBebes = cue("e-3", "bébés"),
    tPlus = cue("e-3", "plusieurs"),
    tNaiss = cue("e-3", "naissance"),
    tScient = cue("e-3", "scientifiques"),
    tEntr = cue("e-3", "entraîne"),
    tJour = cue("e-3", "jour"),
    tPrem = cue("e-3", "première"),
    tResp = cue("e-3", "respiration"),
    tAlors = cue("e-4", "Alors"),
    tVieil = cue("e-4", "vieil"),
    tPeut = cue("e-5", "Peut-être"),
    tOublie = cue("e-5", "oublié"),
    EEND = scn("e").end;
  const tOpen = tNaitre - 0.35; // le tee-shirt s'écarte : on voit dans le ventre
  // les « hic » du bébé
  const HB = [
    tVentre + 0.1,
    lineEnd("e-2") + 0.1,
    tBebes + 0.15,
    tPlus + 0.25,
    tNaiss + 0.55,
    tEntr,
    tEntr + 0.7,
    tEntr + 1.4,
    cue("e-4", "hoquet") + 0.1,
    cue("e-4", "bébé") + 0.15,
    cue("e-5", "bien") + 0.35,
    cue("e-5", "que") + 0.15,
    lineEnd("e-5") + 0.2,
  ];
  HB.forEach((h, i) => sfx(h - 0.04, "hic-zoe", i >= 5 && i <= 7 ? 0.16 : 0.22));
  S.ones = (t) =>
    HB.some((h) => t > h - 0.1 && t < h + 0.35) || (t > tOpen - 0.05 && t < tOpen + 0.85);
  const WC = [1100, 580];
  S.cam = camKeys([
    [E0, { x: 430, y: 330, z: 1.5 }],
    [tQuoi + 0.2, { x: 450, y: 340, z: 1.46 }, "lin"],
    [tOpen + 0.3, { x: 1000, y: 560, z: 1.04 }],
    [tVentre - 0.5, { x: 1010, y: 562, z: 1.07 }, "lin"],
    [tVentre + 0.3, { x: 1060, y: 570, z: 1.5 }],
    [tOui, { x: 1062, y: 572, z: 1.56 }, "lin"],
    [tBebes + 0.5, { x: 1000, y: 560, z: 1.1 }],
    [tScient, { x: 1010, y: 562, z: 1.14 }, "lin"],
    [tEntr - 0.2, { x: 1080, y: 610, z: 1.75 }],
    [tJour - 0.4, { x: 1082, y: 612, z: 1.82 }, "lin"],
    [tJour + 0.4, { x: 960, y: 550, z: 1.0 }],
    [tAlors, { x: 965, y: 552, z: 1.04 }, "lin"],
    [tVieil, { x: 1050, y: 570, z: 1.32 }],
    [tPeut, { x: 1055, y: 572, z: 1.36 }, "lin"],
    [tOublie - 0.3, { x: 900, y: 560, z: 1.08 }],
    [EEND, { x: 890, y: 556, z: 1.12 }, "lin"],
  ]);
  // --- la nuit : ciel, lune, étoiles ---
  board("board", "#27335e", "sugar");
  P({
    layer: "sky",
    pts: blob(-60, 1180, 900, 420, 14, 3, 0.08),
    smooth: true,
    fill: "#313f72",
    stock: "sugar",
    lift: 3,
    res: 1,
    jmp: 0,
  });
  P({
    layer: "sky",
    pts: blob(2000, -120, 800, 420, 14, 8, 0.08),
    smooth: true,
    fill: "#313f72",
    stock: "sugar",
    lift: 3,
    res: 1,
    jmp: 0,
  });
  [
    [120, 620, 22],
    [330, 800, 16],
    [90, 930, 14],
    [640, 90, 16],
    [1700, 110, 20],
    [1820, 420, 14],
    [1760, 760, 22],
    [1640, 960, 14],
    [470, 560, 12],
    [1880, 950, 12],
  ].forEach(([x, y, r], i) =>
    P({
      layer: "sky",
      pts: starPts(x, y, r, r * 0.45, 5, i),
      fill: i % 3 ? "#ffe9a0" : "#ffffff",
      lift: 2,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        s: 1 + 0.18 * Math.sin(t * (1.1 + i * 0.13) + i * 2),
        r: 8 * Math.sin(t * 0.5 + i),
      }),
    }),
  );
  // la lune
  P({
    layer: "sky",
    pts: oval(170, 190, 130, 130, 30),
    smooth: true,
    fill: "#fdf1c4",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    layer: "sky",
    pts: oval(224, 158, 111, 111, 30),
    smooth: true,
    fill: "#27335e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  // le mobile, qui se balance doucement
  group(
    { pivot: [390, -40], flow: true, anim: (t) => ({ r: 2.6 * Math.sin((t - E0) * 0.9) }) },
    () => {
      P({ pts: rect(210, 468, 360, 14, 2, 1), fill: "#b98a55", stock: "kraft", lift: 8, jmp: 0 });
      P({ pts: rect(388, -60, 5, 530), fill: "#e9e2d0", lift: 2, jmp: 0 });
      [
        [240, 170, "cloud"],
        [390, 250, "star"],
        [540, 150, "heart"],
      ].forEach(([x, len, kind], i) =>
        group(
          {
            pivot: [x, 478],
            flow: true,
            anim: (t) => ({ r: 5 * Math.sin((t - E0) * 1.3 + i * 2) }),
          },
          () => {
            P({ pts: rect(x - 2, 478, 4, len), fill: "#e9e2d0", lift: 2, jmp: 0 });
            const y = 478 + len;
            if (kind === "cloud")
              P({
                pts: blob(x, y + 34, 70, 36, 11, 5, 0.2),
                smooth: true,
                fill: "#ffffff",
                lift: 7,
                jmp: 0,
              });
            if (kind === "star")
              P({ pts: starPts(x, y + 46, 54, 24, 5, -0.3), fill: "#f2b134", lift: 7, jmp: 0 });
            if (kind === "heart")
              P({
                pts: [
                  [x, y + 90],
                  [x - 50, y + 36],
                  [x - 50, y + 6],
                  [x - 24, y - 8],
                  [x, y + 10],
                  [x + 24, y - 8],
                  [x + 50, y + 6],
                  [x + 50, y + 36],
                ],
                smooth: true,
                fill: "#d9486e",
                lift: 7,
                jmp: 0,
              });
          },
        ),
      );
    },
  );
  // --- la maman : son tee-shirt rayé, et la fenêtre ronde sur son ventre ---
  P({
    pts: [
      [640, -260],
      [1560, -260],
      [1640, 300],
      [1690, 1400],
      [510, 1400],
      [560, 300],
    ],
    smooth: true,
    fill: "#f7f0dc",
    stock: "sugar",
    lift: 9,
    res: 1,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, i) =>
          `<rect x="0" y="${i * 78}" width="${w}" height="34" fill="#2f6f8f" opacity=".9"/>`,
      ).join(""),
  });
  P({
    pts: oval(WC[0], WC[1], 446, 446, 44),
    smooth: true,
    fill: "#f3c9a0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: blob(WC[0], WC[1], 400, 400, 40, 4, 0.015),
    smooth: true,
    fill: "#c4546a",
    stock: "sugar",
    torn: 2,
    deckle: false,
    lift: 3,
    jmp: 0,
  });
  P({
    pts: blob(WC[0], WC[1], 356, 356, 40, 9, 0.02),
    smooth: true,
    fill: "#ee8d8a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    extra: dots("p-alv", 0.28),
  });
  // les ronds dans l'eau à chaque hoquet
  [0, 1].forEach((k) =>
    P({
      pts: oval(1060, 620, 250, 230, 30),
      fill: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [1060, 620],
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 6}" ry="${h / 2 - 6}" fill="none" stroke="#fde3d6" stroke-width="7" opacity=".7"/>`,
      anim: (t) => {
        let u = -1;
        for (const h of HB)
          if (t >= h + k * 0.14 && t < h + k * 0.14 + 0.6) u = (t - h - k * 0.14) / 0.6;
        return u < 0 ? { o: 0 } : { s: 0.55 + 0.75 * u };
      },
    }),
  );
  bubbles(820, 330, 560, 520, 7, { r: 8, speed: 22, fill: "#fde3d6", alpha: 0.8, seed: 5, jmp: 0 });
  // le cordon
  P({
    pts: strip(
      curve(
        [
          [1140, 770],
          [1250, 880],
          [1370, 800],
          [1420, 640],
        ],
        8,
      ),
      24,
    ),
    fill: "#8e7cc3",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, i) =>
          `<rect x="${i * 22}" y="0" width="8" height="${h}" fill="#6d5aa8" opacity=".6" transform="skewX(-20)"/>`,
      ).join(""),
  });
  // --- le bébé, roulé en boule ---
  const SK = "#fde0c8",
    SK2 = "#f8cfb0";
  const HOP = [0, -8, -20, -26, -20, -8, 4, 0];
  const hop = (t) => {
    for (const h of HB) {
      const k = Math.round((t - h) * 30);
      if (k >= -2 && k < 0) return { y: 5, sy: 0.95, sx: 1.03 };
      if (k >= 0 && k < HOP.length)
        return { y: HOP[k], sy: 1 + (k < 4 ? 0.05 : -0.02), sx: 1 - (k < 4 ? 0.03 : -0.01) };
    }
    return null;
  };
  const awake = (t) => t > tPrem - 0.1 && t < tAlors - 0.2;
  group(
    {
      pivot: [1070, 700],
      anim: (t) => {
        const h = hop(t) || {};
        return {
          y: (h.y || 0) + 7 * Math.sin((t - E0) * 1.2),
          r: 2.5 * Math.sin((t - E0) * 0.8),
          sx: h.sx ?? 1,
          sy: h.sy ?? 1,
        };
      },
    },
    () => {
      // la jambe repliée et le pied
      P({
        pts: strip(
          curve(
            [
              [1190, 690],
              [1250, 790],
              [1170, 850],
              [1070, 810],
            ],
            7,
          ),
          84,
          70,
        ),
        smooth: true,
        fill: SK2,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(1050, 800, 44, 30, 14),
        smooth: true,
        fill: SK2,
        stock: "sugar",
        lift: 4,
        rot: 20,
        jmp: 0,
      });
      // le corps
      P({
        pts: blob(1100, 680, 165, 130, 18, 3, 0.03),
        smooth: true,
        fill: SK,
        stock: "sugar",
        lift: 6,
        rot: 28,
        jmp: 0,
      });
      // le petit diaphragme, qui fait ses exercices
      [0, 1].forEach((k) =>
        P({
          pts: strip(
            curve(
              [
                [1010, 700],
                [1090, 690 - 36 * (1 - k)],
                [1180, 720],
              ],
              7,
            ),
            15,
          ),
          fill: "#c4543a",
          stock: "kraft",
          lift: 2,
          jmp: 0,
          tin: tEntr - 0.35,
          tout: tJour + 0.1,
          from: [0, 0, 0],
          snd: false,
          show: (t) => (HB.some((h) => t >= h && t < h + 0.2) ? 1 : 0) === k,
        }),
      );
      // le bras, la main près de la bouche
      P({
        pts: oval(1106, 648, 62, 34, 16),
        smooth: true,
        fill: SK2,
        stock: "sugar",
        lift: 5,
        rot: -28,
        jmp: 0,
      });
      P({
        pts: oval(1150, 606, 27, 24, 12),
        smooth: true,
        fill: SK2,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      // la tête
      P({
        pts: oval(960, 500, 132, 128, 30),
        smooth: true,
        fill: SK,
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({ pts: oval(884, 520, 22, 30, 12), smooth: true, fill: SK2, lift: 3, jmp: 0 });
      P({
        pts: oval(1088, 524, 16, 14, 10),
        smooth: true,
        fill: SK,
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(1022, 562, 30, 20, 12),
        smooth: true,
        fill: "#f4978e",
        alpha: 0.6,
        lift: 1,
        jmp: 0,
      });
      // l'œil : fermé (il dort), ouvert pour la première respiration
      P({
        pts: strip(
          curve(
            [
              [1000, 506],
              [1030, 522],
              [1060, 506],
            ],
            6,
          ),
          9,
        ),
        fill: INK,
        lift: 1,
        jmp: 0,
        show: (t) => !awake(t),
      });
      P({
        pts: oval(1032, 508, 13, 15, 10),
        smooth: true,
        fill: INK,
        lift: 1,
        jmp: 0,
        show: awake,
      });
      P({
        pts: oval(1070, 590, 9, 11, 8),
        smooth: true,
        fill: "#b3443a",
        lift: 1,
        jmp: 0,
        show: awake,
      });
      // la mèche
      P({
        pts: strip(
          curve(
            [
              [930, 380],
              [960, 350],
              [1000, 360],
              [990, 392],
            ],
            6,
          ),
          14,
        ),
        fill: "#5a3a26",
        lift: 3,
        jmp: 0,
      });
      // le bandeau de sport, pendant l'entraînement
      P({
        pts: strip(
          curve(
            [
              [838, 470],
              [950, 432],
              [1084, 468],
            ],
            7,
          ),
          30,
        ),
        fill: "#d9482f",
        lift: 4,
        jmp: 0,
        tin: tEntr - 0.3,
        tout: tJour + 0.15,
        to: [-60, -80, -30],
        from: [0, -70, -10],
        snd: "pop",
        over: (w, h) =>
          `<path d="M10 ${h - 26}Q${w / 2} ${-6} ${w - 10} ${h - 28}" stroke="#fff6e0" stroke-width="5" fill="none"/>`,
      });
    },
  );
  // les petits « hic » de papier
  HB.forEach((h, i) =>
    letters("hic", [1250, 760, 1290, 800][i % 4], [330, 300, 420, 260][i % 4], {
      size: 50,
      n0: i,
      shift: i,
      tin: h + 0.05,
      tout: h + 0.62,
      to: [20, -50, 10],
      from: [-20, 30, -14],
      snd: false,
      jmp: 0,
    }),
  );
  // le compte des exercices : un, deux, trois
  [0, 1, 2].forEach((i) =>
    letters(String(i + 1), 1330 + i * 6, 640, {
      size: 86,
      n0: i + 2,
      tin: HB[5 + i] + 0.08,
      tout: i < 2 ? HB[6 + i] : tJour,
      snd: "tic",
      jmp: 0,
      from: [0, 40, 10],
    }),
  );
  // --- le tee-shirt qui s'écarte au début (on « ouvre » le ventre) ---
  P({
    pts: oval(WC[0], WC[1], 462, 462, 44),
    smooth: true,
    fill: "#f7f0dc",
    stock: "sugar",
    lift: 12,
    res: 1,
    jmp: 0,
    flow: true,
    pivot: [WC[0] + 380, WC[1] - 420],
    extra: (w, h) =>
      Array.from(
        { length: 14 },
        (_, i) =>
          `<rect x="0" y="${i * 78 - 8}" width="${w}" height="34" fill="#2f6f8f" opacity=".9"/>`,
      ).join(""),
    anim: (t) => {
      const u = EASES.in(lin(t, tOpen, tOpen + 0.7));
      return u >= 1
        ? { o: 0 }
        : {
            r: 115 * u,
            x: 500 * u,
            y: -260 * u,
            lift: 60 * Math.sin(Math.PI * Math.min(1, u * 1.4)),
          };
    },
  });
  sfx(tOpen, "whoosh", 0.3);
  // --- la fiche du « grand jour » et les flèches de la première respiration ---
  group({ pivot: [330, 560], anim: (t) => ({ r: -4 + 6 * wob(t, tJour + 0.1, 2.4, 3) }) }, () => {
    const g = {
      tin: tJour - 0.1,
      tout: tAlors - 0.1,
      from: [0, -360, -14],
      to: [-340, 0, -30],
      jmp: 0,
    };
    P({ ...g, snd: "whoosh", pts: rect(180, 590, 300, 330, 4, 4), fill: "#fdf6d8", lift: 16 });
    P({ ...g, snd: false, pts: rect(180, 590, 300, 74, 5, 2), fill: "#d9482f", lift: 2 });
    P({
      ...g,
      snd: false,
      pts: starPts(330, 786, 92, 40, 5, -0.31),
      fill: "#f2b134",
      stock: "sugar",
      lift: 5,
    });
    for (const rx of [250, 410])
      P({ ...g, snd: false, pts: rrect(rx - 9, 566, 18, 56, 8), fill: "#a7afba", lift: 6 });
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: arrowPts(-70, 0, 140, 180, 44),
      fill: "#8fd3ff",
      stock: "sugar",
      lift: 10,
      pivot: [0, 0],
      flow: true,
      jmp: 0,
      anim: (t) => {
        const u = lin(t, tPrem + 0.1 + i * 0.16, tResp + 0.6 + i * 0.16);
        if (u <= 0 || u >= 1) return { o: 0 };
        return {
          x: lerp(1620, 1150, ease(u)),
          y: 400 + i * 70 + 40 * Math.sin(u * 3 + i),
          s: 1 - 0.5 * u * u,
          r: -8 + i * 8,
        };
      },
    });
  sfx(tPrem + 0.1, "souffle", 0.35);
  // --- le bouton « marche » resté coincé (« oublié d'arrêter ») ---
  group({ pivot: [330, 560], anim: (t) => ({ r: 3 + 6 * wob(t, tOublie, 2.4, 3) }) }, () => {
    const g = { tin: tOublie - 0.2, from: [0, -360, 12], jmp: 0 };
    P({ ...g, snd: "whoosh", pts: rect(170, 610, 320, 300, 6, 4), fill: "#fdf6d8", lift: 16 });
    P({
      ...g,
      snd: false,
      pts: rrect(220, 690, 220, 110, 54),
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 3,
    });
    P({
      ...g,
      snd: false,
      pts: oval(386, 745, 44, 44, 20),
      smooth: true,
      fill: "#fbfbf6",
      lift: 6,
      anim: (t, st) => ({ x: t > tOublie + 0.5 && t < tOublie + 1.4 ? [-12, 0][st % 2] : 0 }),
    });
    P({
      ...g,
      snd: false,
      pts: rect(232, 716, 100, 60, 2, 1),
      fill: "#3a9d6e",
      lift: 0,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#fff6e0">ON</text>`,
    });
    // une toile d'araignée : personne n'y a touché depuis longtemps
    P({
      ...g,
      snd: false,
      pts: [
        [170, 610],
        [290, 610],
        [170, 720],
      ],
      fill: "none",
      lift: 0,
      over: (w, h) =>
        `<g fill="none" stroke="#8a8f99" stroke-width="3"><path d="M0 0L${w} 0M0 0L${w * 0.7} ${h * 0.6}M0 0L0 ${h}"/><path d="M${w * 0.35} 0Q${w * 0.3} ${h * 0.25} 0 ${h * 0.35}M${w * 0.7} 0Q${w * 0.55} ${h * 0.5} 0 ${h * 0.7}"/></g>`,
    });
    tapeG(266, 592, -4, g);
  });
  // devant, flou : le rebord du berceau
  P({
    layer: "front",
    pts: rrect(-300, 1010, 1200, 200, 60),
    fill: "#f2b134",
    stock: "sugar",
    lift: 14,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: blob(1960, 1120, 380, 240, 12, 3, 0.1),
    smooth: true,
    fill: "#d9486e",
    lift: 14,
    jmp: 0,
  });
  // --- étiquettes ---
  label(70, 900, "des mois avant la naissance", { tin: tPlus + 0.05, tout: tScient - 0.1, fs: 50 });
  label(70, 900, "il entraîne son diaphragme", {
    tin: tEntr + 0.1,
    tout: tJour - 0.25,
    fs: 50,
    rot: 2,
  });
  label(1090, 940, "la première respiration", {
    tin: tPrem + 0.1,
    tout: tAlors - 0.05,
    fs: 52,
    rot: -2,
    fill: "#d8efff",
  });
}
