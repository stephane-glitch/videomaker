/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : le laboratoire. Les savants cherchent depuis plus de cent ans ; en 2011, ils construisent un drôle de vélo
//           (sans effet de toupie, sans roue « de chariot ») qui tient debout quand même.
{
  const S = set(
    "E",
    [
      ["board", 0.94],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 2 },
  );
  const tSavants = cue("e-1", "savants"),
    tCherche = cue("e-1", "cherché"),
    tCent = cue("e-1", "cent"),
    t2011 = cue("e-1", "2011"),
    tConstruit = cue("e-1", "construit"),
    tDrole = cue("e-1", "drôle"),
    tSans = cue("e-1", "sans"),
    tIndisp = cue("e-1", "indispensable"),
    tTenait = cue("e-1", "tenait"),
    tDebout = cue("e-1", "debout");
  const FL = 880,
    an = (t) => Math.round(lerp(1899, 2011, E(t, tCherche, t2011 + 0.15))),
    // le drôle de vélo traverse le labo, de droite à gauche
    bx = (t) =>
      kf(t, [
        [tConstruit - 0.25, 2500],
        [tSans + 0.3, 1560, "out"],
        [tTenait, 1260, "lin"],
        [COUPE.B4 + 0.5, 900, "lin"],
      ]),
    hourra = (t) => E(t, tTenait + 0.05, tTenait + 0.3);
  S.ones = (t) => (t > tSans && t < tIndisp + 0.3) || (t > tTenait && t < tTenait + 0.8);
  S.jump = jumpAt([[tTenait + 0.25, 0.6]]);
  sfx(tSavants, "pop", 0.35);
  sfx(tCherche + 0.1, "compteur", 0.35);
  sfx(t2011 + 0.15, "chime", 0.3);
  sfx(tConstruit - 0.2, "whoosh", 0.3);
  sfx(tSans + 0.2, "zap", 0.25);
  sfx(tIndisp - 0.3, "zap", 0.25);
  sfx(tTenait + 0.2, "chime", 0.4);
  S.cam = camKeys([
    [COUPE.E1, { x: 610, y: 480, z: 1.3 }],
    [tCent - 0.35, { x: 640, y: 476, z: 1.38 }, "lin"],
    [tCent + 0.35, { x: 1230, y: 330, z: 1.72 }],
    [tConstruit - 0.45, { x: 1236, y: 328, z: 1.8 }, "lin"],
    [tConstruit + 0.3, { x: 1240, y: 590, z: 1.0 }],
    [tSans - 0.1, { x: 1200, y: 592, z: 1.05 }, "lin"],
    [tSans + 0.5, { x: 560, y: 370, z: 1.52 }],
    [tIndisp + 0.35, { x: 566, y: 368, z: 1.6 }, "lin"],
    [tTenait + 0.05, { x: 1020, y: 620, z: 1.16 }],
    [COUPE.B4, { x: 940, y: 616, z: 1.26 }, "lin"],
  ]);
  // --- le mur, le sol ---
  P({
    layer: "board",
    pts: rect(-800, -500, 3800, 1420),
    fill: "#cfe6e0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-grid", 0.35),
  });
  lueur(600, 360, 900, 600, "#ffffff", { layer: "board", a: 0.5 });
  lueur(1700, 300, 700, 520, "#fff6cf", { layer: "board", a: 0.55 });
  P({
    pts: rect(-800, FL - 60, 3800, 64),
    fill: "#8fb3ab",
    stock: "fine",
    lift: 3,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rect(-800, FL, 3800, 800),
    fill: "#e9dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-damier", 0.4),
  });
  // --- le tableau noir ---
  {
    const tx = 140,
      ty = 110,
      tw = 840,
      th = 460,
      craie = `stroke="#f6f3e6" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    P({
      pts: rect(tx, ty, tw, th, 4, 3),
      fill: "#2f5d50",
      stock: "sugar",
      lift: 3,
      jmp: 0.15,
      over: (w, h) =>
        // la toupie (à gauche)
        `<path d="M80 150h150l-75 120z" ${craie}/><path d="M155 110v40M155 270v26" ${craie}/><path d="M60 118q95 -52 190 0m-24 -22l24 22l-32 8" ${craie}/>` +
        // le vélo et son point d'interrogation (au milieu)
        `<circle cx="340" cy="320" r="56" ${craie}/><circle cx="520" cy="320" r="56" ${craie}/><path d="M340 320l56 -100h90l34 100M396 220l-12 -28h-26M486 220l-60 100h-86M486 220l12 -24h26" ${craie}/>` +
        `<text x="430" y="150" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="#ffd84a">?</text>` +
        // la roulette de chariot (à droite)
        `<path d="M640 110h130M705 110v50l-44 86" ${craie}/><circle cx="652" cy="270" r="40" ${craie}/><circle cx="652" cy="270" r="7" fill="#f6f3e6"/><path d="M720 300h70m-22 -16l22 16l-22 16" ${craie}/>` +
        // des calculs
        `<path d="M60 380h110M60 410h70M190 394h40M620 380h150M620 410h90M730 410h50" stroke="#cfe6e0" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
    });
    P({ pts: cadre(tx, ty, tw, th, 6, 26), fill: "#c98a4a", stock: "kraft", lift: 7, jmp: 0.15 });
    P({
      pts: rect(tx + 40, ty + th + 6, tw - 80, 22, 3, 2),
      fill: "#b97a3e",
      stock: "kraft",
      lift: 9,
      jmp: 0.2,
    });
    P({ pts: rrect(tx + 120, ty + th - 12, 70, 20, 6), fill: "#fdfcf6", lift: 4, jmp: 0.7 });
    P({
      pts: rrect(tx + 620, ty + th - 22, 110, 30, 8),
      fill: "#d9486e",
      stock: "sugar",
      lift: 5,
      jmp: 0.7,
    });
    // les deux idées barrées : la toupie, puis la roulette
    for (const [cx, tin] of [
      [tx + 155, tSans + 0.2],
      [tx + 705, tIndisp - 0.3],
    ])
      P({
        pts: rect(cx - 110, ty + 90, 220, 220),
        fill: "none",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        tin,
        from: [0, 0, 40],
        snd: false,
        over: (w, h) =>
          `<path d="M14 14L${w - 14} ${h - 14}M${w - 14} 14L14 ${h - 14}" stroke="#e4342b" stroke-width="26" stroke-linecap="round"/>`,
      });
  }
  // --- le compteur des années ---
  P({ pts: rrect(1052, 130, 372, 220, 16), fill: "#fbf6ea", stock: "fine", lift: 6, jmp: 0.2 });
  P({
    pts: rrect(1052, 130, 372, 62, 16),
    fill: "#d9342b",
    stock: "sugar",
    lift: 7,
    jmp: 0.2,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#fff6e0">année</text>`,
  });
  compteur(1082, 212, 4, an, { w: 72, h: 110, lift: 8, jmp: 0 });
  // --- l'étagère : des livres, une roue, une toupie ---
  P({ pts: rrect(1040, 520, 400, 24, 8), fill: "#c98a4a", stock: "kraft", lift: 8, jmp: 0.3 });
  for (const [i, x, w, hh, c] of [
    [0, 1060, 34, 110, "#2f6f8f"],
    [1, 1098, 28, 96, "#e4572e"],
    [2, 1130, 40, 120, "#3a9d6e"],
    [3, 1174, 26, 90, "#f2b134"],
    [4, 1204, 34, 104, "#d9486e"],
  ])
    P({
      pts: rect(x, 520 - hh, w, hh, i, 2),
      fill: c,
      stock: "fine",
      lift: 4,
      jmp: 0.7,
      rot: i === 4 ? 8 : 0,
      over: (W, H) => `<rect y="${H * 0.16}" width="${W}" height="8" fill="#fff6e0" opacity=".7"/>`,
    });
  P({
    pts: anneau(1350, 450, 66, 14),
    fill: "#2b2622",
    stock: "sugar",
    lift: 6,
    jmp: 0.5,
    over: (w, h) =>
      `<path d="M${w / 2} 14V${h - 14}M14 ${h / 2}H${w - 14}M${w * 0.2} ${h * 0.2}L${w * 0.8} ${h * 0.8}M${w * 0.8} ${h * 0.2}L${w * 0.2} ${h * 0.8}" stroke="#aebac0" stroke-width="4"/>`,
  });
  // --- la fenêtre ---
  {
    const fx = 1560,
      fy = 120,
      fw = 320,
      fh = 300;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 80, fy + 90, 150, { into: box, drift: 12, wrap: 600, lift: 2 });
    for (const [bxx, bh, c] of [
      [20, 120, "#8fa3b3"],
      [110, 170, "#7d95a0"],
      [200, 100, "#9fb3c0"],
      [270, 140, "#8fa3b3"],
    ])
      P({
        into: box,
        pts: rect(fx + bxx, fy + fh - bh, 76, bh),
        fill: c,
        stock: "fine",
        lift: 2,
        jmp: 0,
        extra: dots("p-grid", 0.5),
      });
    P({ pts: cadre(fx, fy, fw, fh, 6, 26), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 7, fy, 14, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
    P({ pts: rect(fx - 26, fy + fh + 4, fw + 52, 26, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
  }
  // --- la plante, à gauche ---
  feuillage(10, 700, 7, { s: 1.3, fill: "#3a9d6e", seed: 3, vent: 0.4 });
  P({
    pts: [
      [-70, 690],
      [90, 690],
      [66, 880],
      [-46, 880],
    ],
    fill: "#d9642f",
    stock: "sugar",
    lift: 7,
    jmp: 0.3,
    over: (w, h) => `<rect width="${w}" height="26" fill="#b4472a"/>`,
  });
  // --- le bureau, l'écran, la tasse ---
  P({ pts: rect(1570, 700, 30, 180), fill: "#8a5a32", stock: "kraft", lift: 3, jmp: 0.2 });
  P({ pts: rect(1960, 700, 30, 180), fill: "#8a5a32", stock: "kraft", lift: 3, jmp: 0.2 });
  P({ pts: rrect(1530, 664, 500, 44, 8), fill: "#d9a05a", stock: "kraft", lift: 8, jmp: 0.2 });
  P({ pts: rect(1770, 610, 30, 56), fill: "#55504a", lift: 4, jmp: 0.3 });
  P({
    pts: rrect(1650, 440, 270, 180, 14),
    fill: "#2b3a44",
    stock: "fine",
    lift: 7,
    jmp: 0.3,
    over: (w, h) =>
      `<rect x="14" y="14" width="${w - 28}" height="${h - 28}" rx="6" fill="#123044"/><path d="M30 ${h * 0.6}q30 -70 60 0t60 0t60 0" stroke="#7fe0c0" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 ${h * 0.8}H${w - 30}" stroke="#3f6f8f" stroke-width="4"/>`,
  });
  P({ pts: rrect(1560, 612, 62, 54, 10), fill: "#fbf6ea", stock: "fine", lift: 6, jmp: 0.8 });
  vapeur(1590, 606, 2, {});
  P({ pts: rect(1930, 650, 90, 16, 3, 2), fill: "#fdfcf6", lift: 3, jmp: 0.8, rot: -4 });
  // --- les deux savants ---
  const vers = (x) => (t) => [clamp((bx(t) - x) / 500, -1, 1) * 5, 3];
  savant(430, FL + 16, {
    s: 0.84,
    hair: "#b9b1a4",
    tie: "#3a9d6e",
    lunettes: true,
    moustache: true,
    res: 2,
    anim: (t) => ({
      r: 1.4 * Math.sin(t * 1.2),
      y:
        -40 *
        Math.abs(Math.sin((t - tTenait) * 9)) *
        hourra(t) *
        (1 - E(t, tTenait + 0.9, tTenait + 1.3)),
    }),
    pose: (t) => {
      const cherche = 1 - E(t, tConstruit - 0.3, tConstruit + 0.1),
        barre = E(t, tSans - 0.1, tSans + 0.2) - E(t, tIndisp + 0.2, tIndisp + 0.5);
      return {
        aL: 12 + 140 * hourra(t),
        aR:
          150 * cherche +
          8 * Math.sin(t * 9) * cherche +
          110 * barre +
          140 * hourra(t) * (1 - cherche),
        head: -7 * cherche + 4 * Math.sin(t * 1.6),
        brows: t > tConstruit ? 1 : 0.3,
        eyes: hourra(t) > 0.5 ? 2 : 0,
        mouth: hourra(t) > 0.5 ? 1 : cherche > 0.5 ? 2 : 0,
        look: t > tConstruit ? vers(430)(t) : [-4, -3],
      };
    },
  });
  savant(1290, FL + 10, {
    s: 0.8,
    hair: "#4a3324",
    tie: "#d9342b",
    lunettes: false,
    res: 2,
    anim: (t) => ({
      r: 1.2 * Math.sin(t * 1.4 + 1),
      y:
        -46 *
        Math.abs(Math.sin((t - tTenait) * 9 + 0.6)) *
        hourra(t) *
        (1 - E(t, tTenait + 1.0, tTenait + 1.4)),
    }),
    pose: (t) => ({
      aL: 20 + 30 * Math.sin(t * 2) * (t < tConstruit ? 1 : 0) + 130 * hourra(t),
      aR:
        30 + 80 * (E(t, tConstruit, tConstruit + 0.3) - E(t, tSans, tSans + 0.3)) + 120 * hourra(t),
      head: 5 * Math.sin(t * 1.3),
      brows: t > tConstruit ? 1 : 0,
      eyes: t > tConstruit && t < tConstruit + 1 ? 2 : hourra(t) > 0.5 ? 2 : 0,
      mouth: hourra(t) > 0.5 ? 1 : 0,
      look: t > tConstruit - 0.2 ? vers(1290)(t) : [-5, 0],
    }),
  });
  // --- le drôle de vélo de 2011 : deux petites roues, et au-dessus deux roues qui tournent à l'envers ---
  {
    const X0 = 0,
      Y0 = FL + 96,
      b = { jmp: 0, res: 2 },
      alu = "#b8c4ca";
    group(
      {
        pivot: [X0, Y0],
        flow: true,
        show: (t) => t > tConstruit - 0.3,
        anim: (t) => ({
          x: bx(t),
          r: 2.2 * Math.sin(t * 5.3) * (0.4 + 0.6 * E(t, tSans, tTenait)),
          y: 1.2 * Math.sin(t * 22),
        }),
      },
      () => {
        // les masses
        P({
          ...b,
          pts: strip(
            [
              [X0 + 170, Y0 - 110],
              [X0 + 190, Y0 - 430],
            ],
            20,
          ),
          fill: alu,
          stock: "fine",
          lift: 5,
        });
        P({
          ...b,
          pts: rrect(X0 + 140, Y0 - 500, 100, 84, 14),
          fill: "#f2b134",
          stock: "sugar",
          lift: 8,
        });
        P({
          ...b,
          pts: strip(
            [
              [X0 - 150, Y0 - 56],
              [X0 - 96, Y0 - 330],
              [X0 - 250, Y0 - 300],
            ],
            18,
          ),
          fill: alu,
          stock: "fine",
          lift: 5,
        });
        P({
          ...b,
          pts: rrect(X0 - 320, Y0 - 344, 90, 76, 14),
          fill: "#f2b134",
          stock: "sugar",
          lift: 8,
        });
        // le cadre
        P({
          ...b,
          pts: rrect(X0 - 230, Y0 - 128, 460, 30, 12),
          fill: "#e4572e",
          stock: "sugar",
          lift: 7,
        });
        for (const d of [-1, 1])
          for (const [k, cy] of [
            [1, -56],
            [-1, -168],
          ]) {
            const cx = X0 + d * 160;
            group(
              {
                pivot: [cx, Y0 + cy],
                flow: true,
                anim: (t) => ({ r: (k * -bx(t) * 57.3) / 56 }),
              },
              () => {
                P({
                  ...b,
                  pts: anneau(cx, Y0 + cy, 56, 16),
                  fill: k > 0 ? "#2b2622" : "#6c7a80",
                  stock: "sugar",
                  lift: 6,
                });
                P({
                  ...b,
                  pts: oval(cx, Y0 + cy, 42, 42, 16),
                  smooth: true,
                  fill: "#dfe8e3",
                  stock: "fine",
                  lift: 3,
                  over: (w, h) =>
                    `<path d="M${w / 2} 6V${h - 6}M6 ${h / 2}H${w - 6}" stroke="#8b979c" stroke-width="6"/><circle cx="${w / 2}" cy="${h / 2}" r="9" fill="#e4572e"/>`,
                });
              },
            );
          }
      },
    );
  }
  // des étoiles quand il tient debout
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(0, 0, 30, 13, 5, i),
      fill: i % 2 ? "#ffd84a" : "#fff6e0",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      flow: true,
      show: (t) => t > tTenait + 0.1 && t < tTenait + 1.5,
      anim: (t) => {
        const u = lin(t, tTenait + 0.1, tTenait + 1.5),
          a = (i / 6) * TAU + 0.4;
        return {
          x: bx(t) + Math.cos(a) * (120 + 260 * EASES.out(u)),
          y: FL - 200 + Math.sin(a) * (100 + 220 * EASES.out(u)),
          r: t * 240,
          s: 1 - u * 0.6,
          a: 1 - u * u,
        };
      },
    });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(-360, 930, 520, 500, 30),
    fill: "#7d95a0",
    stock: "fine",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(2120, 1090, 200, 200, 18),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "plus de cent ans à chercher", { tin: tCent + 0.55, tout: tConstruit - 0.35 });
  label(110, 70, "2011 : un drôle de vélo", { tin: tDrole + 0.2, tout: tSans + 0.25 });
  label(110, 70, "il tient debout quand même !", { tin: tTenait + 0.2, tout: COUPE.B4 - 0.25 });
}
