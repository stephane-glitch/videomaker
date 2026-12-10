/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : le schéma des distances, sur une feuille quadrillée. La lumière de l'éclair arrive tout de suite,
// le son du tonnerre avance lentement : trois secondes par kilomètre.
{
  const S = set("D", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.1, 2.4],
  ]);
  const F3 = cue("f-3", "La") - 0.3,
    tLum = cue("f-3", "lumière"),
    tSuite = cue("f-3", "suite"),
    tSon = cue("f-3", "son"),
    tTraine = cue("f-3", "traîne"),
    tTrois = cue("f-3", "trois"),
    tKm = cue("f-3", "kilomètre"),
    tDonc = cue("f-4", "Donc"),
    tCompte = cue("f-4", "compte"),
    tDivise = cue("f-4", "divise"),
    tSais = cue("f-4", "sais"),
    tCompris = cue("f-5", "compris"),
    FEND = scn("f").end;
  const X0 = 330,
    KMPX = 430,
    GY = 720,
    HOUSE = X0 + 3 * KMPX;
  const s1 = tLum - 0.35, // premier éclair : on suit la lumière
    w0 = tKm - 4.0, // deuxième éclair : on suit le son (il atteint le 1er kilomètre sur « trois secondes »)
    tArr = w0 + 9; // le tonnerre arrive à la maison, à 3 km : 9 secondes
  const waveX = (t) => X0 + ((t - w0) / 3) * KMPX;
  flash([s1, w0], { alpha: 0.6 });
  sfx(s1, "eclair", 0.45);
  sfx(w0, "eclair", 0.45);
  sfx(tArr, "tonnerre-fort", 0.4);
  S.jump = jumpAt([[tArr, 0.5]]);
  S.ones = (t) =>
    (t > s1 - 0.1 && t < s1 + 0.6) ||
    (t > w0 - 0.1 && t < w0 + 0.4) ||
    (t > tArr - 0.2 && t < tArr + 0.5);
  S.cam = camKeys([
    [F3, { x: 960, y: 540, z: 1.0 }],
    [s1, { x: 700, y: 520, z: 1.18 }],
    [s1 + 0.12, { x: 720, y: 520, z: 1.2 }, "lin"],
    [s1 + 0.5, { x: 1330, y: 520, z: 1.3 }, "out"],
    [tSon - 0.2, { x: 1340, y: 515, z: 1.34 }, "lin"],
    [w0 + 0.2, { x: 520, y: 580, z: 1.5 }],
    [tKm - 0.2, { x: waveX(tKm - 0.2) + 20, y: 580, z: 1.5 }, "lin"],
    [tKm + 0.9, { x: 960, y: 540, z: 1.0 }],
    [tDivise - 0.3, { x: 970, y: 535, z: 1.04 }, "lin"],
    [tArr - 0.3, { x: 1040, y: 530, z: 1.06 }],
    [tArr + 0.6, { x: 1020, y: 520, z: 1.1 }, "out"],
    [tCompris - 0.2, { x: 1000, y: 520, z: 1.04 }],
    [FEND, { x: 990, y: 520, z: 1.08 }, "lin"],
  ]);
  // --- le bureau et la feuille ---
  board("board", "#3a4660");
  P({
    pts: rect(50, 40, 1820, 1000, 4, 5),
    fill: "#f7f3e8",
    lift: 6,
    extra: dots("p-grid", 0.9),
    jmp: 0.15,
    res: 1.25,
  });
  for (const [x, y, c] of [
    [94, 82, "#d9482f"],
    [1826, 82, "#2f6f8f"],
    [94, 998, "#f2b134"],
    [1826, 998, "#3a9d6e"],
  ])
    pin(x, y, "world", c);
  // le sol
  P({
    pts: band(130, 1790, GY, GY + 90, 7, 5, 120),
    fill: "#7dbd86",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 4,
    jmp: 0.2,
  });
  // le nuage d'orage et son éclair
  [
    [330, 250, 190, 84, "#3d4a66", 2],
    [230, 300, 130, 60, "#4a5876", 6],
    [440, 300, 140, 64, "#566a8c", 9],
  ].forEach(([x, y, rx, ry, fill, seed], i) =>
    P({
      pts: blob(x, y, rx, ry, 13, seed, 0.16),
      smooth: true,
      fill,
      stock: "sugar",
      torn: 2,
      deckle: false,
      lift: 7,
      jmp: 0.4,
      flow: true,
      anim: (t) => ({ y: 5 * Math.sin(t * 1.2 + i), sx: 1 + 0.02 * Math.sin(t * 1.5 + i) }),
    }),
  );
  const bolt = eclairPts(X0, 340, X0 + 10, GY + 6, { n: 5, w: 36, seed: 4, zig: 0.34 });
  const boltOn = (t) =>
    [s1, w0].some((a) => t >= a && t < a + 0.5 && Math.floor((t - a) * 30) % 4 !== 3);
  P({ pts: bolt.pts, fill: "#ffe14d", stock: "sugar", lift: 8, jmp: 0, flow: true, show: boltOn });
  // la maison, à 3 kilomètres
  const house = maison(HOUSE, GY + 4, { s: 0.62 });
  // les petits drapeaux des kilomètres
  [1, 2, 3].forEach((k) => {
    const x = X0 + k * KMPX - (k === 3 ? 150 : 0);
    group(
      {
        pivot: [x, GY + 10],
        anim: (t) => ({ r: 10 * wob(t, w0 + 3 * k - (k === 3 ? 1.05 : 0), 3, 3.5) }),
      },
      () => {
        P({
          pts: rect(x - 4, GY - 120, 8, 134, k, 1),
          fill: "#8a5a3a",
          stock: "kraft",
          lift: 3,
          jmp: 0.5,
        });
        P({
          pts: [
            [x + 4, GY - 122],
            [x + 132, GY - 104],
            [x + 4, GY - 62],
          ],
          fill: ["#e4572e", "#f2b134", "#2f6f8f"][k - 1],
          lift: 5,
          jmp: 0.5,
          res: 2,
          over: (w, h) =>
            `<text x="${w * 0.36}" y="${h / 2 + 9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="27" fill="#fff6e0">${k} km</text>`,
        });
      },
    );
  });
  // --- la lumière : un trait jaune qui file jusqu'à la maison, en un clin d'œil ---
  [s1, w0].forEach((a) =>
    P({
      pts: rect(X0 + 30, 470, HOUSE - X0 - 80, 16, 2, 2),
      fill: "#ffe14d",
      lift: 3,
      pivot: [X0 + 30, 478],
      jmp: 0,
      flow: true,
      show: (t) => t >= a + 0.033 && t < a + 0.55,
      anim: (t) => ({ sx: Math.min(1, (t - a) / 0.1), a: 1 - lin(t, a + 0.25, a + 0.55) }),
    }),
  );
  // l'œil (je vois) et l'oreille (j'entends), au-dessus de la maison
  const EYE = [HOUSE - 110, 330],
    EAR = [HOUSE + 60, 330];
  P({
    pts: rrect(EYE[0] - 76, EYE[1] - 60, 152, 120, 20),
    fill: "#fdf6d8",
    lift: 6,
    jmp: 0.4,
    rot: -3,
  });
  P({
    pts: rrect(EAR[0] - 76, EAR[1] - 60, 152, 120, 20),
    fill: "#fdf6d8",
    lift: 6,
    jmp: 0.4,
    rot: 3,
  });
  // l'œil : il s'écarquille quand la lumière arrive
  const seen = (t) => [s1, w0].some((a) => t >= a + 0.1 && t < a + 0.9);
  {
    const al = [];
    for (let i = 0; i <= 10; i++)
      al.push([EYE[0] - 54 + (108 * i) / 10, EYE[1] - 34 * Math.sin((Math.PI * i) / 10)]);
    for (let i = 10; i >= 0; i--)
      al.push([EYE[0] - 54 + (108 * i) / 10, EYE[1] + 28 * Math.sin((Math.PI * i) / 10)]);
    P({
      pts: al,
      smooth: true,
      fill: "#ffffff",
      lift: 2,
      jmp: 0.4,
      anim: (t) => ({ sy: seen(t) ? 1.35 : 1 }),
    });
    P({
      pts: oval(EYE[0], EYE[1] - 2, 20, 20, 14),
      smooth: true,
      fill: "#2f8f8a",
      lift: 1,
      jmp: 0.4,
    });
    P({ pts: oval(EYE[0], EYE[1] - 2, 9, 9, 10), smooth: true, fill: INK, lift: 0, jmp: 0.4 });
    P({
      pts: starPts(EYE[0], EYE[1] - 2, 118, 78, 12, 0.1),
      fill: "#ffe14d",
      alpha: 0.75,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => [s1, w0].some((a) => t >= a + 0.1 && t < a + 0.4),
      anim: (t) => ({ r: t * 200 }),
    });
  }
  // l'oreille : elle frémit quand le tonnerre arrive
  P({
    pts: [
      [EAR[0] - 16, EAR[1] + 40],
      [EAR[0] - 34, EAR[1] - 6],
      [EAR[0] - 20, EAR[1] - 40],
      [EAR[0] + 14, EAR[1] - 44],
      [EAR[0] + 36, EAR[1] - 14],
      [EAR[0] + 26, EAR[1] + 20],
      [EAR[0] + 6, EAR[1] + 44],
    ],
    smooth: true,
    fill: "#f3c9a0",
    stock: "sugar",
    lift: 3,
    jmp: 0.4,
    pivot: [EAR[0], EAR[1] + 30],
    over: (w, h) =>
      `<path d="M${w * 0.62} ${h * 0.3}q-${w * 0.3} -${h * 0.1} -${w * 0.26} ${h * 0.2}t${w * 0.1} ${h * 0.22}" stroke="#c98a5c" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    anim: (t) => ({ r: 14 * wob(t, tArr, 6, 4), s: 1 + 0.2 * Math.max(0, wob(t, tArr, 3, 4)) }),
  });
  // --- le son : trois ondes qui avancent sur le sol, avec un escargot (« il traîne ») et le compteur des secondes ---
  const waveOn = (t) => t >= w0 + 0.1 && t < tArr + 0.15;
  group({ pivot: [0, 0], flow: true, show: waveOn, anim: (t) => ({ x: waveX(t), y: 0 }) }, () => {
    [0, 1, 2].forEach((k) =>
      P({
        pts: strip(
          curve(
            [
              [-k * 40, GY - 170],
              [56 - k * 40, GY - 110],
              [74 - k * 40, GY - 40],
              [56 - k * 40, GY + 20],
            ],
            6,
          ),
          13 - k * 2,
        ),
        fill: ["#2f5bd3", "#5f86f0", "#8fb0f5"][k],
        lift: 5,
        jmp: 0,
        anim: (t, st) => ({ sx: 1 + 0.06 * ((st + k) % 2) }),
      }),
    );
    // l'escargot
    P({ pts: rrect(-150, GY - 26, 120, 28, 14), fill: "#e6b86a", stock: "sugar", lift: 3, jmp: 0 });
    P({
      pts: oval(-110, GY - 58, 42, 40, 18),
      smooth: true,
      fill: "#b3572c",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w / 2} ${h / 2}m-4 0a8 8 0 1 1 12 6a16 16 0 1 1 -22 -14a24 24 0 1 1 34 22" fill="none" stroke="#7a3a1c" stroke-width="5" stroke-linecap="round"/>`,
    });
    for (const dx of [-44, -30])
      P({
        pts: rect(dx - 2, GY - 62, 5, 40, dx, 1),
        fill: "#e6b86a",
        lift: 2,
        rot: 14,
        pivot: [dx, GY - 24],
        jmp: 0,
        flow: true,
        anim: (t) => ({ r: 8 * Math.sin(t * 5 + dx) }),
      });
    // le compteur des secondes
    P({ pts: rrect(-128, GY - 330, 220, 130, 18), fill: "#fdf6d8", lift: 10, jmp: 0 });
    compteur(-112, GY - 316, 1, (t) => clamp(Math.floor(t - w0 + 0.02), 0, 9), {
      w: 84,
      h: 102,
      lift: 2,
      jmp: 0,
      fill: "#2f6f8f",
      ink: "#fff6e0",
    });
    P({
      pts: rect(-14, GY - 316, 96, 102, 1, 1),
      fill: "none",
      lift: 0,
      jmp: 0,
      res: 2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="${INK}">s</text>`,
    });
  });
  for (let k = 1; k <= 9; k++) sfx(w0 + k, "tic", k % 3 ? 0.2 : 0.35);
  onomato("BOUM !", tArr, 1040, 150, { size: 110, k: 2, dur: 0.9 });
  // --- la fiche du calcul : 9 secondes ÷ 3 = 3 km ---
  group(
    {
      pivot: [700, 150],
      anim: (t) => ({ r: -2 + 5 * wob(t, tDivise + 0.1, 2.4, 3) + 3 * wob(t, tSais, 4, 5) }),
    },
    () => {
      const g = { tin: tDivise - 0.15, from: [0, -420, 8], jmp: 0.4 };
      P({ ...g, snd: "whoosh", pts: rect(380, 120, 640, 190, 5, 4), fill: "#fdf6d8", lift: 18 });
      P({
        ...g,
        snd: false,
        pts: rect(396, 140, 400, 150, 1, 1),
        fill: "none",
        lift: 0,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 36}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${INK}">9 s ÷ 3 =</text>`,
      });
      P({
        ...g,
        tin: tSais - 0.1,
        from: [0, -60, 14],
        snd: "pop",
        pts: rect(806, 146, 196, 138, 3, 3),
        fill: "#e4572e",
        stock: "sugar",
        lift: 6,
        res: 2,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="#fff6e0">3 km</text>`,
      });
      tapeG(640, 102, -3, g);
    },
  );
  // « Tu as tout compris » : une pluie d'étoiles
  for (let i = 0; i < 12; i++)
    P({
      layer: "fixed",
      pts: starPts(0, 0, 38 + (i % 3) * 12, 16 + (i % 3) * 5, 5, i),
      fill: ["#f2b134", "#e4572e", "#2f6f8f", "#3a9d6e"][i % 4],
      stock: "sugar",
      lift: 6,
      pivot: [0, 0],
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = (t - tCompris + 0.25 - i * 0.03) / 1.5;
        if (u < 0 || u > 1) return { o: 0 };
        return {
          x: 160 + i * 150 + 40 * Math.sin(u * 6 + i),
          y: -60 + 1250 * u * u + 60 * u,
          r: 300 * u * (i % 2 ? 1 : -1),
        };
      },
    });
  sfx(tCompris - 0.2, "chime", 0.35);
  // devant, flou : un crayon
  P({
    layer: "front",
    pts: rect(-40, 800, 60, 520, 3, 2),
    fill: "#e4572e",
    lift: 14,
    rot: 62,
    jmp: 0.4,
    over: (w, h) => `<rect x="0" y="0" width="${w}" height="64" fill="#f3c9a0"/>`,
  });
  // --- étiquettes ---
  label(1090, 850, "la lumière : tout de suite !", {
    tin: tSuite - 0.2,
    tout: tSon - 0.2,
    fs: 52,
    fill: "#fff3a0",
  });
  label(1050, 850, "le son : 3 secondes par kilomètre", {
    tin: tTrois,
    tout: tCompte,
    fs: 48,
    rot: 2,
    fill: "#d8e4ff",
  });
}
