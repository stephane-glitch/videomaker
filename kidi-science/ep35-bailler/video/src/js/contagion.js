/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : plus on aime quelqu'un, plus son bâillement est contagieux. Trois cercles autour de celui qui bâille :
// la famille (tous l'attrapent), les amis (un sur deux), les inconnus (presque personne).
// Décor K : le salon. Le chien attrape le bâillement de sa maîtresse (qu'on ne voit pas), sous l'œil d'une chercheuse.
{
  const S = set("F", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const F3 = cue("f-3"),
    tAime = cue("f-3", "aime"),
    tContag = cue("f-3", "contagieux"),
    tFamille = cue("f-3", "famille"),
    tAmis = cue("f-3", "amis"),
    tInconnus = cue("f-3", "inconnus"),
    tDernier = cue("f-3", "dernier"),
    F4 = cue("f-4");
  const CX = 960,
    CY = 590;
  const yawnAt = (t, t0, d = 1.2) =>
    E(t, t0 - 0.16, t0 + 0.14) * (1 - E(t, t0 + d - 0.3, t0 + d + 0.1));
  S.ones = (t) => [tFamille, tAmis, tInconnus].some((x) => t > x - 0.1 && t < x + 0.5);
  sfx(tAime, "baille1", 0.45);
  sfx(tFamille + 0.2, "baille3", 0.35);
  sfx(tAmis + 0.2, "baille2", 0.3);
  S.cam = camKeys([
    [F3 - 0.2, { x: CX, y: CY - 60, z: 1.9 }],
    [tContag, { x: CX, y: CY - 50, z: 1.7 }, "lin"],
    [tFamille + 0.5, { x: CX, y: CY - 30, z: 1.36 }],
    [tAmis, { x: CX, y: CY - 30, z: 1.32 }, "lin"],
    [tAmis + 0.5, { x: CX, y: CY - 30, z: 1.12 }],
    [tInconnus, { x: CX, y: CY - 30, z: 1.1 }, "lin"],
    [tInconnus + 0.5, { x: CX, y: 540, z: 0.92 }],
    [F4, { x: CX, y: 540, z: 0.96 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: dots("p-dots", 0.18),
  });
  // les trois cercles, du plus lointain au plus proche
  [
    [1010, 600, "#9fc7d8"],
    [690, 420, "#f6cf9c"],
    [400, 260, "#f2a07a"],
  ].forEach(([rx, ry, fill], i) =>
    P({
      pts: oval(CX, CY, rx, ry, 44),
      smooth: true,
      fill,
      stock: "sugar",
      torn: 1,
      deckle: false,
      lift: 5,
      jmp: 0,
      res: 1,
      flow: true,
      pivot: [CX, CY],
      anim: (t) => ({ s: 1 + 0.03 * Math.max(0, wob(t, [tInconnus, tAmis, tFamille][i], 2, 4)) }),
    }),
  );
  // les cœurs : beaucoup près du centre, peu plus loin
  const coeur = (x, y, s, i) =>
    P({
      pts: oval(x, y, 26 * s, 24 * s, 12),
      smooth: true,
      fill: "none",
      lift: 3,
      jmp: 0,
      pad: 10,
      flow: true,
      free: `<path transform="translate(${x} ${y}) scale(${s})" d="M0 22C-34 -2 -30 -30 -12 -30C-4 -30 0 -22 0 -18C0 -22 4 -30 12 -30C30 -30 34 -2 0 22Z" fill="#d9486e"/>`,
      anim: (t) => ({ s: 1 + 0.14 * Math.sin(t * 5 + i), y: 5 * Math.sin(t * 1.7 + i) }),
    });
  [
    [-130, -120, 1],
    [130, -110, 1.1],
    [-20, 190, 0.9],
    [190, 80, 0.9],
    [-210, 60, 1],
  ].forEach(([dx, dy, s], i) => coeur(CX + dx, CY + dy, s, i));
  [
    [-480, -170, 0.8],
    [470, 190, 0.8],
  ].forEach(([dx, dy, s], i) => coeur(CX + dx, CY + dy, s, i + 5));
  // --- les personnages : [x, y, taille, instant du bâillement (ou rien), apparence] ---
  const LOOK = [
    { coiffe: "long", suit: "#3a9d6e", hair: "#7a2a2a" },
    { coiffe: "court", suit: "#2f6f8f", hair: "#2a2320", skin: "#c98f62", skin2: "#a8703f" },
    { coiffe: "boucles", suit: "#f2b134", hair: "#5a3a26", skin: "#f6d7b8", skin2: "#e4b48e" },
    { coiffe: "couettes", suit: "#d9486e", hair: "#e0992a" },
    { coiffe: "queue", suit: "#8fd3ff", hair: "#2a2320", skin: "#8a5a3c", skin2: "#6e452c" },
  ];
  const GRIS = { suit: "#aab3c2", pants: "#5d6b80" };
  const people = [
    // les inconnus (au fond d'abord)
    [CX - 860, CY - 250, 0.5, null, { ...LOOK[1], ...GRIS }],
    [CX - 640, CY + 330, 0.5, null, { ...LOOK[3], ...GRIS }],
    [CX + 850, CY - 260, 0.5, tInconnus + 0.5, { ...LOOK[4], ...GRIS }],
    [CX + 720, CY + 330, 0.5, null, { ...LOOK[0], ...GRIS }],
    [CX + 20, CY - 470, 0.5, null, { ...LOOK[2], ...GRIS }],
    // les amis
    [CX - 520, CY + 60, 0.62, tAmis + 0.3, LOOK[4]],
    [CX - 330, CY - 250, 0.62, null, LOOK[2]],
    [CX + 380, CY - 250, 0.62, tAmis + 0.5, LOOK[3]],
    [CX + 540, CY + 80, 0.62, null, LOOK[1]],
    // la famille
    [CX - 250, CY + 40, 0.78, tFamille + 0.2, LOOK[0]],
    [CX + 250, CY + 30, 0.8, tFamille + 0.35, LOOK[1]],
    [CX + 60, CY + 200, 0.56, tFamille + 0.5, LOOK[2]],
  ];
  people.forEach(([x, y, s, ty, look], i) =>
    personnage(x, y, {
      s,
      res: 2,
      ...look,
      anim: (t) => ({
        y: 3 * Math.sin(t * 1.2 + i) - (ty ? 10 * yawnAt(t, ty) : 0),
        r: 1.5 * Math.sin(t * 0.8 + i * 2),
      }),
      pose: (t) => {
        const w = ty ? yawnAt(t, ty) : 0;
        return {
          aL: 14 + 130 * w * (i % 2),
          aR: 14 + 130 * w * ((i + 1) % 2 ? 1 : 0.3),
          mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
          eyes: w > 0.3 ? 1 : 0,
          head: (i % 2 ? -8 : 7) * w + (ty ? 0 : 6 * Math.sin(t * 0.6 + i)),
          look: ty ? [0, 0] : [i % 2 ? 6 : -6, 4],
          lL: -3,
          lR: 3,
        };
      },
    }),
  );
  // au centre : celle qui bâille, encore et encore
  const yc = (t) =>
    Math.max(
      yawnAt(t, tAime, 1.4),
      yawnAt(t, tFamille - 0.5, 1.2),
      yawnAt(t, tAmis - 0.4, 1.2),
      yawnAt(t, tInconnus - 0.3, 1.3),
    );
  personnage(CX, CY - 40, {
    s: 0.92,
    res: 3,
    coiffe: "couettes",
    suit: "#e4572e",
    hair: "#5a3a26",
    anim: (t) => ({ y: 3 * Math.sin(t * 1.3) - 12 * yc(t) }),
    pose: (t) => {
      const w = yc(t);
      return {
        aL: 16 + 138 * w,
        aR: 16 + 126 * w,
        mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
        eyes: w > 0.3 ? 1 : 0,
        head: -8 * w,
        hairR: 12 * w,
        lL: -3,
        lR: 3,
      };
    },
  });
  label(700, 20, "la famille", { tin: tFamille, tout: tAmis - 0.25, fs: 60 });
  label(760, 20, "les amis", { tin: tAmis, tout: tInconnus - 0.3, fs: 60, rot: 2 });
  label(700, 20, "les inconnus", { tin: tInconnus, tout: F4 - 0.1, fs: 60 });
}
{
  const S = set("K", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const F4 = cue("f-4"),
    tChien = cue("f-4", "chien"),
    tBaille = cue("f-4", "bâille"),
    tMoi = cue("f-4", "moi"),
    F5 = cue("f-5"),
    tObs = cue("f-5", "observé"),
    tChiens = cue("f-5", "chiens"),
    tVraiment = cue("f-5", "vraiment"),
    tMaitre = cue("f-5", "maître"),
    H0 = T("h");
  const yawnAt = (t, t0, d = 1.3) =>
    E(t, t0 - 0.2, t0 + 0.2) * (1 - E(t, t0 + d - 0.35, t0 + d + 0.1));
  const tA1 = tBaille - 0.9, // le « aaah » de la maîtresse, hors champ
    tY1 = tMoi + 0.15,
    tA2 = tChiens - 0.4,
    tY2 = tVraiment + 0.5;
  const dy = (t) => Math.max(yawnAt(t, tY1, 1.5), yawnAt(t, tY2, 1.5));
  S.ones = (t) => (t > tY1 - 0.3 && t < tY1 + 0.5) || (t > tY2 - 0.3 && t < tY2 + 0.5);
  sfx(tA1, "baille1", 0.5);
  sfx(tY1, "baille-chien", 0.6);
  sfx(tA2, "baille1", 0.4);
  sfx(tY2, "baille-chien", 0.6);
  S.cam = camKeys([
    [F4 - 0.2, { x: 900, y: 560, z: 1.05 }],
    [tBaille, { x: 880, y: 560, z: 1.1 }, "lin"],
    [tY1, { x: 980, y: 560, z: 1.5 }],
    [F5, { x: 990, y: 550, z: 1.56 }, "lin"],
    [F5 + 0.7, { x: 1100, y: 540, z: 1.06 }],
    [tChiens, { x: 1090, y: 540, z: 1.1 }, "lin"],
    [tY2, { x: 1000, y: 560, z: 1.4 }],
    [H0, { x: 1010, y: 556, z: 1.48 }, "lin"],
  ]);
  // --- le salon : papier peint, plinthe, tapis, canapé (on ne voit que son accoudoir), lampe ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#8fc7b8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.3),
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 800, 1480, 4, 6, 200),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(-500, 780, 2920, 30, 3, 2),
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(1250, 160, 330, 250, 4, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 5,
    jmp: 0,
    rot: 2,
    extra: (w, h) =>
      `<rect x="16" y="16" width="${w - 32}" height="${h - 32}" fill="#ffe9b0"/><path d="M40 ${h - 40}L${w * 0.36} ${h * 0.4}L${w * 0.56} ${h - 60}L${w * 0.74} ${h * 0.5}L${w - 40} ${h - 40}Z" fill="#3a9d6e"/><circle cx="${w * 0.72}" cy="${h * 0.3}" r="24" fill="#f2b134"/>`,
  });
  P({
    pts: oval(1060, 900, 620, 120, 30),
    smooth: true,
    fill: "#d9486e",
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.36}" ry="${h * 0.3}" fill="none" stroke="#f6a8bd" stroke-width="12"/>`,
  });
  P({ pts: rrect(-200, 500, 420, 420, 80), fill: "#e4572e", stock: "sugar", lift: 7, jmp: 0 });
  P({ pts: rrect(-260, 440, 300, 300, 70), fill: "#f2812e", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rect(1720, 380, 16, 500), fill: "#5a3a26", lift: 3, jmp: 0 });
  P({
    pts: [
      [1640, 400],
      [1680, 260],
      [1780, 260],
      [1820, 400],
    ],
    fill: "#ffd84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // --- le « aaah » de la maîtresse, qui arrive de la gauche ---
  [tA1, tA2].forEach((t0, k) =>
    ["A", "a", "a", "h"].forEach((ch, i) =>
      P({
        pts: rect(0, 0, 70 - i * 6, 84 - i * 6, i + k * 4, 3),
        fill: ["#fbf8f0", "#ffd84a", "#fbf8f0", "#ffd84a"][i],
        stock: "fine",
        lift: 8,
        jmp: 0,
        flow: true,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${64 - i * 5}" fill="${INK}">${ch}</text>`,
        anim: (t) => {
          const u = lin(t, t0, t0 + 1.6);
          if (u <= 0 || u >= 1) return { o: 0 };
          return {
            x: 60 + 380 * EASES.out(u) + i * 66,
            y: 430 - 60 * u + 26 * Math.sin(u * 7 + i),
            r: 12 * Math.sin(u * 9 + i),
            a: u > 0.75 ? (1 - u) / 0.25 : 1,
          };
        },
      }),
    ),
  );
  // --- le chien, assis sur le tapis, tourné vers sa maîtresse ---
  const DX = 1000,
    DY = 860; // le bas du chien
  const FUR = "#c98a4a",
    FUR2 = "#f3dfb4",
    DARK = "#7a4a2a";
  group(
    {
      pivot: [DX, DY],
      flow: true,
      anim: (t) => ({ sy: 1 + 0.012 * Math.sin(t * 2.4) + 0.04 * dy(t), y: 0 }),
    },
    () => {
      // la queue qui remue
      P({
        pts: curveStrip(
          [
            [DX + 170, DY - 60],
            [DX + 250, DY - 110],
            [DX + 270, DY - 200],
          ],
          34,
        ),
        fill: FUR,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [DX + 170, DY - 60],
        anim: (t) => ({ r: 16 * Math.sin(t * 9) * (0.4 + 0.6 * E(t, tA1, tA1 + 0.4)) }),
      });
      // l'arrière-train, le corps, le poitrail
      P({
        pts: oval(DX + 110, DY - 90, 130, 100, 20),
        smooth: true,
        fill: FUR,
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [DX - 100, DY - 20],
          [DX - 80, DY - 300],
          [DX + 60, DY - 330],
          [DX + 190, DY - 140],
          [DX + 120, DY - 10],
        ],
        smooth: true,
        fill: FUR,
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: blob(DX - 50, DY - 180, 64, 120, 10, 3, 0.1),
        smooth: true,
        fill: FUR2,
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      for (const dx of [-90, -20])
        P({
          pts: rrect(DX + dx, DY - 190, 56, 196, 26),
          fill: dx < -50 ? FUR : DARK,
          stock: "sugar",
          lift: dx < -50 ? 7 : 3,
          jmp: 0,
        });
      P({
        pts: oval(DX + 150, DY - 14, 70, 26, 12),
        smooth: true,
        fill: FUR2,
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      // le collier
      P({
        pts: rrect(DX - 96, DY - 330, 170, 34, 14),
        fill: "#2f5bd3",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        rot: -8,
        extra: (w, h) => `<circle cx="${w * 0.4}" cy="${h}" r="12" fill="#ffd84a"/>`,
      });
      // la tête : elle se penche (« hein ? »), puis part en arrière pour bâiller
      const HX = DX - 60,
        HY = DY - 420;
      group(
        {
          pivot: [HX + 20, HY + 80],
          flow: true,
          anim: (t) => ({
            r:
              14 * E(t, tA1 + 0.2, tA1 + 0.6) * (1 - E(t, tY1 - 0.3, tY1)) +
              12 * E(t, tA2 + 0.2, tA2 + 0.6) * (1 - E(t, tY2 - 0.3, tY2)) +
              22 * dy(t) +
              2 * Math.sin(t * 1.3),
          }),
        },
        () => {
          // l'oreille du fond, la mâchoire du bas (elle s'ouvre), la langue
          P({
            pts: [
              [HX + 50, HY - 70],
              [HX + 120, HY - 40],
              [HX + 110, HY + 80],
              [HX + 60, HY + 20],
            ],
            smooth: true,
            fill: DARK,
            stock: "sugar",
            lift: 2,
            jmp: 0,
          });
          group(
            { pivot: [HX - 10, HY + 50], flow: true, anim: (t) => ({ r: -44 * dy(t) }) },
            () => {
              P({
                pts: rrect(HX - 190, HY + 40, 200, 44, 20),
                fill: FUR2,
                stock: "sugar",
                lift: 3,
                jmp: 0,
              });
              P({ pts: rrect(HX - 170, HY + 30, 150, 22, 10), fill: "#6e2030", lift: 0, jmp: 0 });
              P({
                pts: oval(HX - 120, HY + 30, 50, 16, 10),
                smooth: true,
                fill: "#e8748a",
                lift: 1,
                jmp: 0,
                flow: true,
                pivot: [HX - 80, HY + 30],
                anim: (t) => ({ r: -24 * dy(t), sx: 1 + 0.3 * dy(t) }),
              });
            },
          );
          // le crâne et le museau
          P({
            pts: oval(HX, HY - 10, 104, 96, 20),
            smooth: true,
            fill: FUR,
            stock: "sugar",
            lift: 6,
            jmp: 0,
          });
          P({
            pts: rrect(HX - 200, HY - 16, 220, 70, 30),
            fill: FUR2,
            stock: "sugar",
            lift: 5,
            jmp: 0,
          });
          P({ pts: oval(HX - 196, HY - 4, 24, 20, 10), smooth: true, fill: INK, lift: 2, jmp: 0 });
          // l'œil (il se ferme quand il bâille), le sourcil
          P({
            pts: oval(HX - 40, HY - 40, 13, 16, 10),
            smooth: true,
            fill: INK,
            lift: 0,
            jmp: 0,
            flow: true,
            pivot: [HX - 40, HY - 38],
            anim: (t) => ({ sy: dy(t) > 0.3 ? 0.14 : (t * 0.33) % 1 < 0.03 ? 0.14 : 1 }),
          });
          P({
            pts: curveStrip(
              [
                [HX - 64, HY - 70],
                [HX - 40, HY - 80],
                [HX - 16, HY - 70],
              ],
              8,
            ),
            fill: DARK,
            lift: 0,
            jmp: 0,
            flow: true,
            anim: (t) => ({ y: -10 * E(t, tA1 + 0.2, tA1 + 0.5) * (1 - dy(t)) }),
          });
          // l'oreille de devant, qui tombe
          P({
            pts: [
              [HX + 10, HY - 90],
              [HX + 90, HY - 70],
              [HX + 96, HY + 60],
              [HX + 40, HY + 20],
            ],
            smooth: true,
            fill: DARK,
            stock: "sugar",
            lift: 7,
            jmp: 0,
            flow: true,
            pivot: [HX + 40, HY - 80],
            anim: (t) => ({ r: -18 * dy(t) + 4 * Math.sin(t * 1.9) }),
          });
        },
      );
    },
  );
  // --- la chercheuse, qui note tout depuis le bord de l'image ---
  personnage(1560, 640, {
    s: 1.1,
    res: 2,
    coiffe: "long",
    suit: "#fbf8f0",
    pants: "#3a4252",
    hair: "#7a2a2a",
    show: (t) => t > F5 - 0.3,
    anim: (t) => ({
      x: 600 * (1 - EASES.out(lin(t, F5 - 0.3, F5 + 0.5))),
      y: 4 * Math.sin(t * 1.1),
      r: -4 + 1.5 * Math.sin(t * 0.7),
    }),
    pose: (t) => ({
      aL: 46 + 8 * Math.sin(t * 9) * (t > tObs && t < tChiens ? 1 : 0),
      aR: 20 + 100 * E(t, tY2 + 0.6, tY2 + 0.9),
      look: [-7, 3],
      mouth: t > tY2 + 0.5 ? 1 : 0,
      eyes: t > tY2 + 0.5 && t < tY2 + 1.6 ? 2 : 0,
    }),
  });
  P({
    pts: rect(1420, 640, 96, 126, 4, 2),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    rot: 10,
    show: (t) => t > F5 - 0.3,
    flow: true,
    anim: (t) => ({
      x: 600 * (1 - EASES.out(lin(t, F5 - 0.3, F5 + 0.5))),
      y: 4 * Math.sin(t * 1.1),
    }),
    extra: (w, h) =>
      `<rect x="10" y="16" width="${w - 20}" height="${h - 28}" fill="#fbf8f0"/><path d="M20 40H${w - 20}M20 62H${w - 20}M20 84H${w - 34}" stroke="#8b95a6" stroke-width="5"/>`,
  });
  verdict(1500, 420, true, { r: 56, tin: tY2 + 0.7, tout: H0 - 0.2, to: [0, -80, 20], jmp: 0 });
  label(170, 930, "les chiens attrapent nos bâillements", {
    tin: tChiens + 0.2,
    tout: H0 - 0.15,
    fs: 52,
  });
}
