/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : sous la table de la salle à manger. Hier soir, rien ; ce matin, une toile toute ronde entre les pieds de la table.
//           À la fin : on laisse la toile tranquille, et par la porte du garage on aperçoit le vieux vélo, tout rouillé.
{
  const S = set(
    "A",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.16, 2.6],
    ],
    { res: 2 },
  );
  const tHier = cue("a-1", "Hier"),
    tRien = cue("a-1", "rien"),
    tTable = cue("a-1", "table"),
    tMatin = cue("a-1", "matin"),
    tToile = cue("a-1", "toile"),
    tRonde = cue("a-1", "ronde"),
    tParfaite = cue("a-1", "parfaite"),
    tMax = cue("a-1", "Max"),
    tComment = cue("a-1", "comment"),
    G0 = T("g"),
    Z0 = T("z"),
    tTranquille = cue("z-1", "tranquille"),
    tHeure = cue("z-1", "heure"),
    tTiens = cue("z-1", "Tiens"),
    tVelo = cue("z-1", "vélo"),
    tGarage = cue("z-1", "garage"),
    tOrange = cue("z-1", "orange"),
    tPq = cue("z-1", "pourquoi"),
    tRouille = cue("z-1", "rouille"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const FY = 880,
    WX = 1000, // le centre de la toile, entre les pieds de la table
    WY = 640,
    RW = 196,
    PGX = 2360, // la porte du garage
    jour = (t) => (t > 30 ? 1 : E(t, tMatin - 0.35, tMatin + 0.25));
  S.ones = (t) => (t > tMatin - 0.4 && t < tMatin + 0.4) || (t > tToile - 0.2 && t < tRonde + 0.5);
  S.jump = jumpAt([[tToile + 0.05, 0.4]]);
  sfx(tHier, "pop", 0.3);
  sfx(tMatin - 0.35, "whoosh", 0.3);
  sfx(tToile, "chime", 0.4);
  sfx(tParfaite, "pop", 0.35);
  sfx(tComment + 0.3, "pop", 0.4);
  sfx(tTranquille, "pop", 0.35);
  sfx(tTiens, "whoosh", 0.3);
  sfx(tOrange, "craque", 0.3);
  sfx(tRouille, "pop", 0.4);
  S.cam = camKeys([
    [0, { x: 1000, y: 560, z: 1.0 }],
    [tRien, { x: 1000, y: 570, z: 1.1 }, "lin"],
    [tTable + 0.2, { x: WX, y: WY + 10, z: 1.62 }],
    [tMatin - 0.4, { x: WX, y: WY + 10, z: 1.7 }, "lin"],
    [tToile + 0.3, { x: WX, y: WY, z: 2.0 }],
    [tParfaite + 0.3, { x: WX, y: WY, z: 2.2 }, "lin"],
    [tMax + 0.4, { x: WX - 110, y: WY - 20, z: 1.42 }],
    [G0, { x: WX - 116, y: WY - 24, z: 1.5 }, "lin"],
    [Z0, { x: WX - 80, y: WY - 10, z: 1.5 }, "hold"],
    [tTiens - 0.2, { x: WX - 70, y: WY - 10, z: 1.6 }, "lin"],
    [tVelo, { x: PGX - 60, y: 600, z: 1.1 }],
    [tPq, { x: PGX - 40, y: 604, z: 1.18 }, "lin"],
    [tRouille + 0.2, { x: PGX - 20, y: 620, z: 1.3 }],
    [tProch + 0.2, { x: PGX - 120, y: 600, z: 1.06 }],
    [END, { x: PGX - 120, y: 596, z: 1.12 }, "lin"],
  ]);
  // --- le mur, le plancher ---
  P({
    layer: "board",
    pts: rect(-800, -500, 4200, 1390),
    fill: "#f7e2b0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-raies", 0.55),
  });
  lueur(1000, 300, 900, 600, "#fff6cf", { layer: "board", a: 0.55 });
  P({
    pts: rect(-800, FY - 150, 4200, 154),
    fill: "#8fc3b0",
    stock: "fine",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
    over: (w, h) => `<rect width="${w}" height="14" fill="#fbf6ea"/>`,
  });
  P({
    pts: rect(-800, FY, 4200, 800),
    fill: "#c99a62",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-planches", 1),
  });
  P({
    pts: rect(-800, FY - 22, 4200, 26),
    fill: "#fbf6ea",
    stock: "fine",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- la fenêtre : la nuit, puis le matin ---
  {
    const fx = 150,
      fy = 110,
      fw = 380,
      fh = 360;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 90, fy + 100, 160, { into: box, drift: 12, wrap: 620, lift: 2 });
    P({
      into: box,
      pts: oval(fx + 280, fy + 110, 56, 56, 20),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: blob(fx + 190, fy + 380, 260, 150, 11, 4, 0.1),
      smooth: true,
      fill: "#5db57f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: rect(fx, fy, fw, fh),
      fill: "#16224f",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => jour(t) < 0.98,
      anim: (t) => ({ a: 1 - jour(t) }),
      over: (w, h) =>
        Array.from(
          { length: 10 },
          (_, i) =>
            `<circle cx="${f1(30 + rnd(i) * (w - 60))}" cy="${f1(30 + rnd(i + 9) * (h - 60))}" r="${2 + (i % 3)}" fill="#fff6b0"/>`,
        ).join(""),
    });
    P({
      into: box,
      pts: croissantPts(fx + 270, fy + 120, 60),
      smooth: true,
      fill: "#fff2a8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rot: -110,
      flow: true,
      show: (t) => jour(t) < 0.98,
      anim: (t) => ({ a: 1 - jour(t), y: -200 * jour(t) }),
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 28, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
    for (const d of [-1, 1])
      P({
        pts: [
          [fx + fw / 2 + d * 260, fy - 44],
          [fx + fw / 2 + d * 130, fy - 44],
          [fx + fw / 2 + d * 176, fy + 200],
          [fx + fw / 2 + d * 150, fy + 430],
          [fx + fw / 2 + d * 270, fy + 430],
        ],
        fill: "#3f8fc4",
        stock: "sugar",
        lift: 10,
        jmp: 0.3,
        pivot: [fx + fw / 2 + d * 200, fy - 44],
        flow: true,
        anim: (t) => ({ r: 1.2 * Math.sin(t * 1.3 + d) }),
        extra: dots("p-pois", 0.6),
      });
  }
  // un cadre au mur, une étagère
  P({
    pts: rect(1500, 130, 230, 180, 5, 3),
    fill: "#f6c39a",
    stock: "fine",
    lift: 4,
    jmp: 0.6,
    rot: 2,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h * 0.56}" r="46" fill="#b9763a"/><circle cx="${w / 2}" cy="${h * 0.34}" r="26" fill="#8a5a32"/>`,
  });
  P({
    pts: cadre(1500, 130, 230, 180, 6, 20),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 7,
    jmp: 0.6,
    rot: 2,
  });
  // --- la table (vue de près : le plateau, deux pieds) et la chaise ---
  P({ pts: rect(690, 430, 46, 452), fill: "#a8743f", stock: "kraft", lift: 6, jmp: 0.2 });
  P({ pts: rect(1270, 430, 46, 452), fill: "#a8743f", stock: "kraft", lift: 6, jmp: 0.2 });
  P({ pts: rect(676, 400, 654, 56), fill: "#b9814a", stock: "kraft", lift: 7, jmp: 0.2 });
  P({
    pts: rrect(620, 360, 770, 46, 12),
    fill: "#d9a05a",
    stock: "kraft",
    lift: 10,
    jmp: 0.2,
    extra: dots("p-planches", 0.6),
  });
  P({ pts: rect(1500, 560, 34, 322), fill: "#8a5a32", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rect(1700, 250, 34, 632), fill: "#8a5a32", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rrect(1486, 540, 262, 30, 10), fill: "#c98a4a", stock: "kraft", lift: 7, jmp: 0.2 });
  P({ pts: rrect(1690, 260, 54, 200, 14), fill: "#c98a4a", stock: "kraft", lift: 6, jmp: 0.2 });
  // un bol de fruits sur la table
  P({
    pts: oval(900, 322, 34, 34, 14),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 4,
    jmp: 0.8,
  });
  P({
    pts: oval(960, 316, 36, 36, 14),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 4,
    jmp: 0.8,
  });
  P({
    pts: [
      [840, 326],
      [1020, 326],
      [990, 366],
      [870, 366],
    ],
    fill: "#8fcfc4",
    stock: "sugar",
    lift: 6,
    jmp: 0.8,
  });
  // la lampe du soir, sous la table : un rond de lumière au sol
  lueur(WX, FY + 20, 520, 150, "#fff3b8", {
    a: 0.5,
    flow: true,
    anim: (t) => ({ a: 0.5 * (1 - jour(t)) }),
  });
  // --- la toile, ce matin ---
  for (const [x, y] of [
    [736, 456],
    [1270, 456],
    [736, 850],
    [1270, 850],
  ])
    P({
      pts: strip(
        [
          [WX + Math.sign(x - WX) * RW * 0.68, WY + Math.sign(y - WY) * RW * 0.68],
          [x, y],
        ],
        3.4,
      ),
      fill: "#fdfcf6",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => t > tToile,
    });
  P({
    pts: oval(WX, WY, RW, RW, 30),
    smooth: true,
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0,
    pivot: [WX, WY],
    flow: true,
    show: (t) => t > tToile - 0.05,
    anim: (t) => ({
      s: EASES.back(lin(t, tToile - 0.05, tToile + 0.3)),
      r: -30 * (1 - E(t, tToile - 0.05, tToile + 0.4)),
    }),
    over: toileSVG(RW, 16, 7),
  });
  // la rosée qui brille
  for (let i = 0; i < 9; i++)
    P({
      pts: starPts(
        WX + Math.cos(i * 2.4) * (50 + i * 15),
        WY + Math.sin(i * 2.4) * (50 + i * 15),
        12,
        4,
        4,
        0,
      ),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tRonde - 0.1,
      anim: (t) => ({ s: Math.max(0, Math.sin(t * 3 + i * 1.9)), r: t * 60 }),
    });
  araignee(WX, WY, {
    s: 0.34,
    res: 3,
    show: (t) => t > tToile + 0.25,
    anim: (t) => ({
      r: 180 + 6 * Math.sin(t * 1.4),
      y: -30 * (1 - EASES.out(lin(t, tToile + 0.25, tToile + 0.6))),
    }),
    marche: (t) => (t > tParfaite && t < tParfaite + 1 ? 1 : 0.08),
  });
  // la poussière du soir : rien, juste un mouton de poussière qui roule
  P({
    pts: blob(0, 0, 26, 20, 9, 3, 0.25),
    smooth: true,
    fill: "#cfc8b4",
    stock: "sugar",
    alpha: 0.8,
    lift: 2,
    jmp: 0,
    flow: true,
    show: (t) => t < tMatin,
    anim: (t) => ({ x: 800 + 90 * t, y: FY - 12 - 8 * Math.abs(Math.sin(t * 5)), r: t * 160 }),
  });
  // --- le nounours qui regarde ---
  nounours(520, FY + 2, {
    s: 0.9,
    res: 2,
    peur: (t) => t > tToile && t < tParfaite + 0.4,
    bras: (t) =>
      t > tToile && t < tMax ? 130 : t > Z0 + 0.3 && t < tTiens ? 60 + 40 * Math.sin(t * 6) : 14,
    anim: (t) => ({
      x: t > 30 ? 40 : 260 * (1 - E(t, 0.2, tTable)) * -1 + 0,
      y: -26 * Math.abs(wob(t, tToile + 0.05, 2.4, 3)),
      r: 3 * Math.sin(t * 1.3),
    }),
  });
  // le petit panneau : « chut ! »
  P({
    pts: rect(1392, 660, 12, 222),
    fill: "#8a5a32",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    tin: tTranquille,
    snd: false,
  });
  P({
    pts: rrect(1330, 560, 136, 110, 14),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 7,
    jmp: 0,
    rot: -4,
    tin: tTranquille,
    snd: false,
    over: (w, h) =>
      `<path d="M${w / 2} ${h * 0.74}C${w * 0.1} ${h * 0.46} ${w * 0.3} ${h * 0.14} ${w / 2} ${h * 0.36}C${w * 0.7} ${h * 0.14} ${w * 0.9} ${h * 0.46} ${w / 2} ${h * 0.74}z" fill="#e4435a"/>`,
  });
  // --- la porte du garage, et le vieux vélo rouillé ---
  P({
    pts: rect(PGX - 420, 150, 840, 734, 3, 2),
    fill: "#6f7f86",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: dots("p-briques", 0.5),
  });
  lueur(PGX, 380, 520, 420, "#fff6cf", { a: 0.35 });
  P({
    pts: rect(PGX - 420, FY - 30, 840, 60),
    fill: "#8b979c",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  // une étagère avec des pots, dans le garage
  P({ pts: rrect(PGX - 380, 320, 300, 20, 8), fill: "#c98a4a", stock: "kraft", lift: 4, jmp: 0.3 });
  for (const [i, c] of [
    [0, "#2f6f8f"],
    [1, "#e4572e"],
    [2, "#f2b134"],
  ])
    P({
      pts: rrect(PGX - 360 + i * 90, 250, 64, 70, 8),
      fill: c,
      stock: "sugar",
      lift: 5,
      jmp: 0.7,
    });
  velo(PGX + 30, FY - 6, {
    s: 0.96,
    res: 2,
    fill: "#b5651d",
    anim: (t) => ({ r: 2.5 * wob(t, tOrange, 2, 2) }),
  });
  // les taches de rouille
  for (const [dx, dy, r] of [
    [-150, -230, 20],
    [-30, -190, 16],
    [90, -250, 22],
    [130, -150, 15],
    [-190, -110, 18],
    [180, -112, 17],
    [10, -300, 14],
    [-110, -330, 12],
  ])
    P({
      pts: blob(PGX + 30 + dx, FY - 6 + dy, r, r * 0.8, 8, dx, 0.3),
      smooth: true,
      fill: dx % 2 ? "#d9772a" : "#8a4a1c",
      stock: "kraft",
      lift: 3,
      jmp: 0,
      tin: tOrange - 0.3 + rnd(dx) * 0.7,
      snd: false,
    });
  // l'encadrement de la porte : deux montants et un linteau (pas de seuil)
  P({ pts: rect(PGX - 442, 128, 44, 756), fill: "#fbf6ea", stock: "fine", lift: 9, jmp: 0.2 });
  P({ pts: rect(PGX + 398, 128, 44, 756), fill: "#fbf6ea", stock: "fine", lift: 9, jmp: 0.2 });
  P({ pts: rect(PGX - 442, 128, 884, 44), fill: "#fbf6ea", stock: "fine", lift: 10, jmp: 0.2 });
  // la porte ouverte, vue de biais
  P({
    pts: [
      [PGX - 440, 150],
      [PGX - 620, 190],
      [PGX - 620, 920],
      [PGX - 440, 884],
    ],
    fill: "#e9dfc8",
    stock: "fine",
    lift: 10,
    jmp: 0.2,
    over: (w, h) => `<circle cx="${w * 0.2}" cy="${h * 0.54}" r="13" fill="#c98a4a"/>`,
  });
  letters("?", WX + 250, 470, { size: 150, tin: tComment + 0.3, tout: G0 + 0.4, n0: 2 });
  letters("?", PGX + 260, 220, { size: 170, tin: tRouille, n0: 4 });
  // la pénombre du soir
  P({
    layer: "front",
    pts: rect(-700, -600, 3320, 2300),
    fill: "#1c2452",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    flow: true,
    show: (t) => jour(t) < 0.99,
    anim: (t) => ({ a: 0.5 * (1 - jour(t)) }),
  });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(-420, 950, 520, 500, 40),
    fill: "#3f8fc4",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "hier soir : rien", { tin: tRien - 0.1, tout: tMatin - 0.4 });
  label(110, 70, "ce matin : une toile toute ronde !", { tin: tRonde - 0.2, tout: tMax + 0.2 });
  label(250, 880, "la prochaine fois : pourquoi le fer rouille ?", { tin: tProch });
}
