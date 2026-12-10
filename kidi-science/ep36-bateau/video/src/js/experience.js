/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : l'expérience. Dans un aquarium, une boule de pâte à modeler coule ; la même pâte, en forme de barque, flotte.
// Même poids (la balance), mais la barque prend plus de place : elle écarte plus d'eau, la poussée (verte) égale le poids (rose).
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const C0 = T("c"),
    tExp = cue("c-1", "l'expérience"),
    tBoule = cue("c-1", "boule"),
    tPlouf = cue("c-1", "plouf"),
    tCoule = cue("c-1", "coule"),
    C2 = cue("c-2"),
    tMeme = cue("c-2", "même"),
    tBarque = cue("c-2", "barque"),
    tElle = cue("c-2", "Elle"),
    tFlotte = cue("c-2", "flotte"),
    C3 = cue("c-3"),
    tPoids = cue("c-3", "poids"),
    C4 = cue("c-4"),
    tCreuse = cue("c-4", "creuse"),
    tPlace = cue("c-4", "place"),
    tEcarte = cue("c-4", "écarte"),
    tPousse = cue("c-4", "pousse"),
    tFort = cue("c-4", "fort"),
    D0 = T("d");
  const X0 = 470,
    X1 = 1530,
    TOP = 380,
    BOT = 880,
    WL = 520;
  const PATE = "#d9486e";
  const BX1 = 760, // la boule
    BX2 = 1230; // la barque
  const tIn1 = tPlouf + 0.05,
    tBot = tIn1 + 1.0,
    tPose = tFlotte - 0.25;
  const lev = (t) => WL - 8 * E(t, tIn1, tIn1 + 0.3) - 26 * E(t, tPose, tPose + 0.4);
  S.ones = (t) =>
    (t > tIn1 - 0.4 && t < tIn1 + 0.5) ||
    (t > tBarque - 0.5 && t < tBarque + 0.5) ||
    (t > tPose - 0.4 && t < tPose + 0.6);
  S.jump = jumpAt([
    [tIn1, 0.4],
    [tBot, 0.3],
    [tPose + 0.05, 0.3],
  ]);
  sfx(tIn1, "plouf", 0.7);
  sfx(tBot, "pop", 0.4);
  sfx(tBarque - 0.2, "gonfle", 0.4);
  sfx(tPose, "plouf", 0.35);
  S.cam = camKeys([
    [C0, { x: 960, y: 520, z: 1.0 }],
    [tBoule, { x: 900, y: 420, z: 1.2 }],
    [tIn1, { x: 800, y: 500, z: 1.3 }],
    [tBot + 0.2, { x: 790, y: 720, z: 1.4 }, "lin"],
    [C2, { x: 800, y: 710, z: 1.44 }, "lin"],
    [tMeme + 0.3, { x: 1200, y: 360, z: 1.4 }],
    [tElle - 0.2, { x: 1210, y: 370, z: 1.46 }, "lin"],
    [tPose + 0.4, { x: 1180, y: 500, z: 1.3 }],
    [C3, { x: 1170, y: 500, z: 1.34 }, "lin"],
    [C3 + 0.6, { x: 960, y: 500, z: 1.0 }],
    [C4, { x: 960, y: 510, z: 1.03 }, "lin"],
    [tCreuse + 0.4, { x: 1210, y: 560, z: 1.5 }],
    [tEcarte, { x: 1200, y: 560, z: 1.55 }, "lin"],
    [tPousse - 0.2, { x: 990, y: 620, z: 1.16 }],
    [D0, { x: 995, y: 624, z: 1.22 }, "lin"],
  ]);
  // --- la cuisine : mur, table, pot de pâte à modeler ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f6d9a0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.3),
  });
  fenetre(120, 90, 280, 330, { layer: "board" });
  horloge(1730, 200, 84, { layer: "board", jmp: 0 });
  P({
    pts: rect(-500, BOT + 26, 2920, 600),
    fill: "#b3894f",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, BOT + 20, 2920, 30, 3, 2),
    fill: "#d9a866",
    stock: "kraft",
    lift: 7,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(190, BOT - 110, 170, 136, 20),
    fill: "#f2b134",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.3}" width="${w}" height="${h * 0.4}" fill="#fbf8f0"/><circle cx="${w / 2}" cy="${h / 2}" r="22" fill="${PATE}"/>`,
  });
  P({ pts: rrect(180, BOT - 134, 190, 34, 14), fill: "#e4572e", stock: "sugar", lift: 6, jmp: 0 });
  // --- l'aquarium : l'eau, puis les objets, puis les parois de verre ---
  P({
    pts: rect(X0, WL - 60, X1 - X0, BOT - WL + 60),
    fill: "#6fc0f0",
    stock: "sugar",
    alpha: 0.9,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    pivot: [(X0 + X1) / 2, BOT],
    anim: (t) => ({ sy: (BOT - lev(t) + 3 * Math.sin(t * 2.2)) / (BOT - WL + 60) }),
  });
  bubbles(X0 + 60, WL + 60, X1 - X0 - 120, BOT - WL - 100, 7, { r: 6 });
  // les deux traits de niveau sur le verre : avant, après
  P({ pts: rect(X1 - 80, WL - 3, 80, 6), fill: "#fbf8f0", lift: 0, jmp: 0 });
  P({
    pts: rect(X1 - 80, WL - 37, 80, 6),
    fill: "#f2b134",
    lift: 0,
    jmp: 0,
    tin: tEcarte,
    snd: "tic",
  });
  // la boule : elle tombe, fait « plouf », coule jusqu'au fond
  const y1 = (t) =>
    t < tIn1
      ? lerp(120, WL - 10, EASES.in(lin(t, tIn1 - 0.45, tIn1)))
      : lerp(WL - 10, BOT - 56, lin(t, tIn1, tBot)) - 14 * Math.max(0, wob(t, tBot, 3, 6));
  P({
    pts: blob(BX1, 0, 58, 54, 10, 3, 0.08),
    smooth: true,
    fill: PATE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 2.2,
    tin: tBoule - 0.1,
    from: [0, -60, -20],
    snd: "pop",
    flow: true,
    pivot: [BX1, 0],
    anim: (t) => ({
      y: y1(t),
      x: t > tIn1 && t < tBot ? 14 * Math.sin((t - tIn1) * 7) : 0,
      r: t < tBot ? (t - tBoule) * 80 : 0,
    }),
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 7, 7, 8),
      smooth: true,
      fill: "#e9f6ff",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const t0 = tIn1 + 0.1 + i * 0.18,
          u = lin(t, t0, t0 + 0.9);
        if (u <= 0 || u >= 1) return { o: 0 };
        return { x: BX1 + 22 * Math.sin(u * 8 + i), y: y1(t0) - 200 * u, a: 1 - u };
      },
    });
  // la même pâte : une boule… qu'on aplatit… qu'on creuse en barque… et qu'on pose sur l'eau
  const y2 = (t) =>
    t < tPose
      ? lerp(230, lev(t) - 6, EASES.io(lin(t, tElle - 0.3, tPose)))
      : lev(t) - 6 + 8 * Math.sin(t * 2.4) + 24 * Math.max(0, wob(t, tPose, 2.2, 4));
  const stage = (t) => (t < tBarque - 0.35 ? 0 : t < tBarque - 0.05 ? 1 : 2);
  const morph = (t) =>
    1 +
    0.25 * Math.max(0, wob(t, tBarque - 0.35, 3, 7)) +
    0.2 * Math.max(0, wob(t, tBarque - 0.05, 3, 7));
  P({
    pts: blob(BX2, 0, 58, 54, 10, 3, 0.08),
    smooth: true,
    fill: PATE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 2.2,
    tin: tMeme - 0.1,
    from: [0, -60, 20],
    snd: "pop",
    flow: true,
    show: (t) => stage(t) === 0,
    anim: (t) => ({ y: y2(t), r: 6 * Math.sin(t * 2) }),
  });
  P({
    pts: oval(BX2, 0, 110, 30, 16),
    smooth: true,
    fill: PATE,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 2.2,
    flow: true,
    show: (t) => stage(t) === 1,
    anim: (t) => ({ y: y2(t), sx: morph(t) }),
  });
  const barque = [
    [BX2 - 150, -44],
    [BX2 - 112, -44],
    [BX2 - 96, 14],
    [BX2 + 96, 14],
    [BX2 + 112, -44],
    [BX2 + 150, -44],
    [BX2 + 116, 44],
    [BX2 - 116, 44],
  ];
  group(
    {
      pivot: [BX2, 0],
      flow: true,
      show: (t) => stage(t) === 2,
      anim: (t) => ({ y: y2(t), r: t > tPose ? 3 * Math.sin(t * 1.9) : 0, s: morph(t) }),
    },
    () => {
      // la place qu'elle prend dans l'eau (en jaune), puis la barque
      P({
        pts: [
          [BX2 - 124, 6],
          [BX2 + 124, 6],
          [BX2 + 116, 44],
          [BX2 - 116, 44],
        ],
        fill: "#ffd84a",
        lift: 0,
        jmp: 0,
        res: 2.2,
        pad: 30,
        tin: tPlace - 0.2,
        tout: tPousse - 0.3,
        snd: "pop",
        from: [0, 0, 0],
        free: `<path d="M${BX2 - 126} 4H${BX2 + 126}L${BX2 + 120} 50H${BX2 - 120}Z" fill="none" stroke="#ffd84a" stroke-width="10" stroke-dasharray="18 12"/>`,
      });
      P({ pts: barque, fill: PATE, stock: "sugar", lift: 6, jmp: 0, res: 2.2 });
    },
  );
  // les parois de verre
  P({
    pts: rect(X0 - 20, TOP - 10, X1 - X0 + 40, BOT - TOP + 30),
    fill: "none",
    lift: 8,
    jmp: 0,
    pad: 30,
    res: 1,
    free: `<path d="M${X0} ${TOP}V${BOT}H${X1}V${TOP}" fill="none" stroke="#e9f6ff" stroke-width="22" stroke-linejoin="round"/><path d="M${X0 + 40} ${TOP + 40}V${BOT - 80}" stroke="#fff" stroke-width="10" opacity=".6"/>`,
  });
  // --- la balance : le même poids des deux côtés ---
  const QX = 320,
    QY = 250;
  const qg = { tin: C3 + 0.1, tout: C4 + 0.2, to: [-300, 0, -10], from: [-300, 0, -10], jmp: 0 };
  P({
    ...qg,
    pts: rect(QX - 8, QY, 16, 190),
    fill: "#8b95a6",
    stock: "sugar",
    lift: 6,
    snd: "whoosh",
  });
  P({
    ...qg,
    snd: false,
    pts: rrect(QX - 80, QY + 180, 160, 30, 12),
    fill: "#5d6b80",
    stock: "sugar",
    lift: 7,
  });
  group(
    { pivot: [QX, QY + 10], flow: true, anim: (t) => ({ r: 9 * wob(t, C3 + 0.2, 1.4, 2.2) }) },
    () => {
      P({
        ...qg,
        snd: false,
        pts: rrect(QX - 220, QY, 440, 20, 10),
        fill: "#5d6b80",
        stock: "sugar",
        lift: 8,
      });
      for (const d of [-1, 1]) {
        P({
          ...qg,
          snd: false,
          pts: [
            [QX + d * 200, QY + 20],
            [QX + d * 260, QY + 120],
            [QX + d * 140, QY + 120],
          ],
          fill: "none",
          lift: 0,
          pad: 20,
          free: `<path d="M${QX + d * 200} ${QY + 20}L${QX + d * 260} ${QY + 120}M${QX + d * 200} ${QY + 20}L${QX + d * 140} ${QY + 120}" stroke="#8b95a6" stroke-width="5"/>`,
        });
        P({
          ...qg,
          snd: false,
          pts: rrect(QX + d * 200 - 76, QY + 116, 152, 20, 10),
          fill: "#f2b134",
          stock: "sugar",
          lift: 7,
        });
      }
      P({
        ...qg,
        snd: false,
        pts: oval(QX - 200, QY + 84, 34, 32, 12),
        smooth: true,
        fill: PATE,
        stock: "sugar",
        lift: 8,
      });
      P({
        ...qg,
        snd: false,
        pts: [
          [QX + 140, QY + 84],
          [QX + 158, QY + 84],
          [QX + 166, QY + 104],
          [QX + 234, QY + 104],
          [QX + 242, QY + 84],
          [QX + 260, QY + 84],
          [QX + 244, QY + 116],
          [QX + 156, QY + 116],
        ],
        fill: PATE,
        stock: "sugar",
        lift: 8,
      });
    },
  );
  P({
    ...qg,
    snd: "chime",
    tin: tPoids,
    pts: rect(QX - 54, QY + 44, 108, 80, 3, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 10,
    over: (w, h) =>
      `<path d="M22 ${h * 0.36}H${w - 22}M22 ${h * 0.66}H${w - 22}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>`,
  });
  // --- les forces : le poids (rose, vers le bas), la poussée (verte, vers le haut) ---
  const fo = { tin: tPousse - 0.3, tout: D0 - 0.2 };
  force(BX1 - 40, BOT - 190, 150, 90, POIDS, { ...fo, w: 34 });
  force(BX1 + 44, BOT - 110, 50, -90, POUSSEE, { ...fo, tin: tPousse - 0.2, w: 26 });
  force(BX2 - 44, 0, 150, 90, POIDS, {
    ...fo,
    tin: tPousse,
    w: 34,
    anim: (t) => ({ y: lev(t) - 190 + 8 * Math.sin(t * 2.4) }),
  });
  force(BX2 + 44, 0, 150, -90, POUSSEE, {
    ...fo,
    tin: tPousse + 0.15,
    w: 34,
    anim: (t) => ({ y: lev(t) + 230 + 8 * Math.sin(t * 2.4), s: 1 + 0.08 * Math.sin(t * 6) }),
  });
  label(130, 60, "la boule coule…", { tin: tCoule, tout: C2 + 0.4, fs: 56 });
  label(120, 930, "…la barque flotte !", { tin: tFlotte + 0.1, tout: C3 + 1.8, fs: 56 });
  label(260, 940, "poids = rose, poussée de l'eau = vert", {
    tin: tFort - 0.2,
    tout: D0 - 0.15,
    fs: 50,
  });
}
