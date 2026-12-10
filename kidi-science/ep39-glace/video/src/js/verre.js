/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la table de la cuisine et le grand verre. L'accroche (le glaçon qu'on enfonce et qui remonte, le caillou
// qui coule), la balance « à taille égale », le dixième qui dépasse, la devinette du verre plein à ras bord, et la fin
// (les doigts fripés).
const GLACE = "#eef8ff",
  EAU = "#5fb0e0",
  POUSSEE = "#3a9d6e",
  PEAU = "#f2c9a0";
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tEnf = cue("a-1", "enfonce"),
    tHop1 = cue("a-1", "hop"),
    tEnc = cue("a-1", "Encore"),
    tHop2 = cue("a-1", "hop", 1),
    tPourtant = cue("a-1", "Pourtant"),
    tCaillou = cue("a-1", "caillou"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    tTaille = cue("d-2", "taille"),
    tLegere = cue("d-2", "légère"),
    tAlors = cue("d-2", "Alors"),
    tPousse = cue("d-2", "pousse", 1),
    tBateau = cue("d-2", "bateau"),
    D3 = cue("d-3"),
    tDixieme = cue("d-3", "dixième"),
    E0 = T("e"),
    H0 = T("h"),
    tPlein = cue("h-1", "plein"),
    tGlacon = cue("h-1", "glaçon"),
    tFondu = cue("h-1", "fondu"),
    tDeborde = cue("h-1", "déborde"),
    H2 = cue("h-2"),
    tOui = cue("h-2", "oui"),
    H3 = cue("h-3"),
    tFondant = cue("h-3", "fondant"),
    tResserre = cue("h-3", "resserre"),
    tPile = cue("h-3", "pile"),
    tGoutte = cue("h-3", "goutte"),
    Z0 = T("z"),
    tOh = cue("z-1", "Oh"),
    tDoigts = cue("z-1", "doigts"),
    tFripes = cue("z-1", "fripés"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const tA2 = tTaille - 0.7; // le retour dans la cuisine, pendant la scène d (voir film.js)
  // --- le verre ---
  const GX0 = 770,
    GX1 = 1150,
    RIM = 330,
    BOT = 800,
    IN0 = GX0 + 16,
    INW = GX1 - GX0 - 32,
    FOND = BOT - 16;
  const LV0 = 470,
    LV1 = RIM + 14; // niveau de l'eau : d'abord un verre normal, puis plein à ras bord (la devinette)
  // --- le glaçon ---
  const IX = 1010,
    IW = 170,
    IH = 150;
  const tMelt0 = tFondant - 0.1,
    tMelt1 = tGoutte - 0.2;
  const melt = (t) => E(t, tMelt0, tMelt1);
  const iceS = (t) => (t < H0 - 1 ? 1 : 1.4 * Math.pow(1 - melt(t), 0.6));
  const pushes = [
    [tEnf, tHop1],
    [tEnc, tHop2],
  ];
  const tPlouf = tCaillou + 0.15; // le caillou touche l'eau
  const slosh = (t) =>
    2 * Math.sin(t * 2.2) +
    9 * wob(t, tHop1 + 0.16, 2.2, 3) +
    9 * wob(t, tHop2 + 0.16, 2.2, 3) +
    10 * wob(t, tPlouf, 2.4, 3);
  const level = (t) =>
    t < H0 - 1 ? LV0 + slosh(t) : LV1 + (t < tPlein ? 0 : 1.2 * Math.sin(t * 3));
  const eq = (t) => level(t) + 0.4 * IH * iceS(t); // à l'équilibre, un dixième du glaçon dépasse
  const YB = FOND - IH / 2 - 6;
  const iceY = (t) => {
    let y = eq(t);
    for (const [a, b] of pushes) {
      const d = Math.min(0.5, (b - a) * 0.6);
      if (t >= a - 0.1 && t < b) y = lerp(eq(t), YB, EASES.io(lin(t, a - 0.1, a - 0.1 + d)));
      else if (t >= b && t < b + 2.5) {
        const u = t - b;
        y = eq(t) + (YB - eq(t)) * Math.exp(-3.4 * u) * Math.cos(TAU * 1.25 * u);
      }
    }
    if (t > tPlouf && t < G0) y += 14 * wob(t, tPlouf + 0.1, 1.8, 2.5);
    if (t > tPousse - 0.2 && t < E0) y -= 26 * Math.max(0, wob(t, tPousse, 2.2, 3.2));
    return y;
  };
  const iceTop = (t) => iceY(t) - (IH / 2) * iceS(t);
  const REST = 170;
  const tip = (t) => {
    // le bout du doigt
    if (t < tEnf - 0.6) return lerp(-260, REST, EASES.out(lin(t, 0.15, tEnf - 0.6)));
    let y = REST;
    for (const [a, b] of pushes) {
      if (t >= a - 0.55 && t < a - 0.1)
        y = lerp(REST, iceTop(a - 0.1), EASES.io(lin(t, a - 0.55, a - 0.1)));
      else if (t >= a - 0.1 && t < b) y = iceTop(t);
      else if (t >= b && t < b + 0.5)
        y = lerp(iceTop(b), REST, EASES.out(lin(t, b, b + 0.22))) - 30 * wob(t, b + 0.22, 3, 6);
    }
    if (t > tHop2 + 0.7) y = lerp(REST, -420, EASES.in(lin(t, tHop2 + 0.7, tHop2 + 1.2)));
    return y;
  };
  S.ones = (t) =>
    (t > tHop1 - 0.1 && t < tHop1 + 0.9) ||
    (t > tHop2 - 0.1 && t < tHop2 + 0.9) ||
    (t > tPlouf - 0.4 && t < tPlouf + 0.6) ||
    (t > tLegere - 0.1 && t < tLegere + 0.7);
  S.jump = jumpAt([[tPlouf + 0.75, 0.3]]);
  sfx(tEnf, "bulles", 0.4);
  sfx(tHop1 + 0.1, "pop-gros", 0.45);
  sfx(tEnc, "bulles", 0.4);
  sfx(tHop2 + 0.1, "pop-gros", 0.45);
  sfx(tPlouf, "plouf", 0.55);
  sfx(tPlouf + 0.75, "tic", 0.6);
  sfx(tLegere, "tic", 0.6);
  sfx(tBateau, "pop", 0.4);
  sfx(tPlein - 0.3, "goutte", 0.5);
  sfx(tPlein + 0.2, "goutte", 0.5);
  sfx(tMelt0, "compteur", 0.35);
  sfx(tGoutte + 0.5, "chime", 0.45);
  sfx(tOh + 0.1, "goutte", 0.5);
  S.cam = camKeys([
    [0, { x: 990, y: 500, z: 1.4 }],
    [tEnf, { x: 1000, y: 540, z: 1.6 }],
    [tHop1, { x: 1000, y: 560, z: 1.64 }, "lin"],
    [tHop1 + 0.35, { x: 1000, y: 470, z: 1.5 }, "out"],
    [tEnc + 0.3, { x: 1000, y: 540, z: 1.62 }],
    [tHop2, { x: 1000, y: 560, z: 1.66 }, "lin"],
    [tHop2 + 0.35, { x: 1000, y: 470, z: 1.5 }, "out"],
    [tPourtant + 0.3, { x: 985, y: 480, z: 1.46 }, "lin"],
    [tPlouf + 0.5, { x: 930, y: 610, z: 1.7 }],
    [tDis, { x: 935, y: 615, z: 1.74 }, "lin"],
    [tDis + 0.8, { x: 960, y: 500, z: 1.14 }],
    [G0, { x: 950, y: 500, z: 1.2 }, "lin"],
    // d : la balance, puis le glaçon qui dépasse d'un dixième
    [tA2, { x: 420, y: 560, z: 1.5 }, "hold"],
    [tLegere, { x: 425, y: 560, z: 1.56 }, "lin"],
    [tAlors, { x: 430, y: 565, z: 1.6 }, "lin"],
    [tPousse, { x: 980, y: 560, z: 1.45 }],
    [D3, { x: 985, y: 555, z: 1.5 }, "lin"],
    [tDixieme, { x: 1050, y: 500, z: 2.2 }],
    [E0, { x: 1055, y: 496, z: 2.3 }, "lin"],
    // h : la devinette
    [H0, { x: 960, y: 540, z: 1.08 }, "hold"],
    [tPlein, { x: 960, y: 520, z: 1.14 }, "lin"],
    [tPlein + 0.7, { x: 980, y: 400, z: 1.9 }],
    [tFondu, { x: 985, y: 395, z: 1.98 }, "lin"],
    [tDeborde + 0.2, { x: 960, y: 540, z: 1.22 }],
    [H3, { x: 955, y: 540, z: 1.28 }, "lin"],
    [tFondant + 0.4, { x: 1060, y: 470, z: 1.6 }],
    [tPile, { x: 1065, y: 465, z: 1.68 }, "lin"],
    [tGoutte + 0.2, { x: 960, y: 620, z: 1.4 }],
    [Z0, { x: 955, y: 615, z: 1.46 }, "lin"],
    // z : les doigts fripés
    [Z0 + 0.6, { x: 960, y: 540, z: 1.06 }],
    [tOh, { x: 965, y: 540, z: 1.1 }, "lin"],
    [tDoigts, { x: 1420, y: 480, z: 1.7 }],
    [Z2, { x: 1425, y: 470, z: 1.8 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 950, y: 545, z: 1.05 }, "lin"],
  ]);
  // --- la cuisine ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f8e9bf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  fenetre(120, 70, 300, 330, { layer: "board" });
  // l'horloge : elle s'emballe pendant que le glaçon fond
  const HX = 1470,
    HY = 250,
    HR = 100;
  const clockT = (t) => t / 3600 + 2.6 * melt(t); // en heures
  P({
    layer: "board",
    pts: oval(HX, HY, HR, HR, 30),
    smooth: true,
    fill: "#e4572e",
    lift: 7,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(HX, HY, HR * 0.81, HR * 0.81, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 3 ? 10 : 18}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: rect(HX - 6, HY - HR * 0.42, 12, HR * 0.48),
    fill: INK,
    lift: 4,
    pivot: [HX, HY],
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 70 + clockT(t) * 30 }),
  });
  P({
    layer: "board",
    pts: rect(HX - 4, HY - HR * 0.7, 8, HR * 0.77),
    fill: "#d9482f",
    lift: 5,
    pivot: [HX, HY],
    jmp: 0,
    flow: true,
    anim: (t) =>
      melt(t) > 0 && melt(t) < 1
        ? { r: clockT(t) * 360 }
        : { r: clockT(t) * 360 + Math.floor(t) * 6 + 12 * wob(t, Math.floor(t), 7, 14) },
  });
  brass(HX, HY, "board", HR * 0.085);
  // la table
  P({
    pts: band(-500, 2420, BOT, 1500, 4, 5, 200),
    fill: "#c98a4a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-500, BOT + 4, 2920, 26, 2, 2),
    fill: "#e0b077",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // la carafe, à droite, et la coupe d'oranges, à gauche
  P({
    pts: [
      [1640, 800],
      [1630, 560],
      [1680, 470],
      [1680, 400],
      [1760, 400],
      [1760, 470],
      [1810, 560],
      [1800, 800],
    ],
    smooth: true,
    fill: "#d6ecf7",
    alpha: 0.75,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.42}" width="${w}" height="${h}" fill="#5fb0e0" opacity=".85"/><rect x="0" y="${h * 0.42}" width="${w}" height="10" fill="#bfe6ff"/>`,
  });
  const fruits = (t) => !(t > tA2 - 0.5 && t < E0 + 0.5);
  [
    [250, 740, "#f2812e"],
    [340, 728, "#f2b134"],
    [425, 742, "#f2812e"],
  ].forEach(([x, y, fill], i) =>
    P({
      pts: oval(x, y, 58, 56, 18),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      show: fruits,
    }),
  );
  P({
    pts: [
      [170, 740],
      [510, 740],
      [450, 806],
      [230, 806],
    ],
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    show: fruits,
  });
  // la soucoupe sous le verre
  P({
    pts: rrect(GX0 - 90, BOT - 8, GX1 - GX0 + 180, 30, 14),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // --- la balance (scène d) : un cube d'eau, un cube de glace, la même taille ---
  const BX = 410,
    BY = 470,
    BL = 190;
  const tilt = (t) =>
    2.5 * wob(t, tTaille + 0.1, 1.6, 3) -
    2.5 * wob(t, tTaille + 0.28, 1.6, 3) -
    9 * (EASES.out(lin(t, tLegere, tLegere + 0.3)) + 0.25 * wob(t, tLegere + 0.3, 1.8, 3.5));
  const bal = (t) => t > tA2 - 0.5 && t < E0 + 0.5;
  P({
    pts: rrect(BX - 110, BOT - 34, 220, 36, 14),
    fill: "#3a4252",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    show: bal,
  });
  P({
    pts: rect(BX - 11, BY, 22, BOT - BY - 30),
    fill: "#3a4252",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    show: bal,
  });
  P({
    pts: rrect(BX - BL - 10, BY - 10, 2 * BL + 20, 20, 10),
    fill: "#e4572e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [BX, BY],
    flow: true,
    show: bal,
    anim: (t) => ({ r: tilt(t) }),
  });
  P({ pts: oval(BX, BY, 18, 18, 16), smooth: true, fill: "#f2b134", lift: 9, jmp: 0, show: bal });
  [-1, 1].forEach((k) =>
    group(
      {
        pivot: [0, 0],
        flow: true,
        show: bal,
        anim: (t) => {
          const a = (tilt(t) * Math.PI) / 180;
          return { x: BX + k * BL * Math.cos(a), y: BY + k * BL * Math.sin(a) };
        },
      },
      () => {
        P({
          pts: rect(-80, 0, 160, 150),
          fill: "none",
          lift: 0,
          jmp: 0,
          pad: 6,
          free: `<path d="M0 0L-72 146M0 0L72 146" stroke="#3a4252" stroke-width="5" fill="none"/>`,
        });
        P({ pts: rrect(-86, 142, 172, 18, 9), fill: "#8b95a6", stock: "sugar", lift: 6, jmp: 0 });
        P({
          pts: rrect(-56, 30, 112, 112, k < 0 ? 6 : 18),
          fill: k < 0 ? EAU : GLACE,
          stock: "sugar",
          lift: 7,
          jmp: 0,
          tin: tTaille - 0.1 + (k > 0 ? 0.18 : 0),
          from: [0, -260, k * 12],
          snd: "tic",
          over: (w, h) =>
            (k < 0
              ? `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/><rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#e9f6ff" stroke-width="10"/>`
              : `<path d="M14 22L${w - 30} 14" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M18 ${h - 20}L50 ${h - 26}" stroke="#cfe6f5" stroke-width="7" stroke-linecap="round"/>`) +
            `<text x="${w / 2}" y="${h / 2 + 16}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="38" fill="${k < 0 ? "#fbf8f0" : "#4a7fa8"}">${k < 0 ? "eau" : "glace"}</text>`,
        });
      },
    ),
  );
  // --- l'eau du verre (derrière le glaçon) ---
  const cbA = clipbox(IN0, RIM + 6, INW, FOND - RIM - 6);
  P({
    into: cbA,
    pts: rect(IN0, LV0, INW, 560),
    fill: EAU,
    alpha: 0.9,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: level(t) - LV0 }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/>`,
  });
  bubbles(IN0 + 20, LV0 + 40, INW - 40, FOND - LV0 - 60, 5, {
    into: cbA,
    r: 5,
    speed: 45,
    fill: "#e8f6ff",
    jmp: 0,
  });
  // le caillou de l'accroche : lui, il coule
  P({
    pts: blob(860, 0, 44, 34, 9, 4, 0.16),
    smooth: true,
    fill: "#a7abb5",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    show: (t) => t > tPlouf - 0.35 && t < G0 + 0.2,
    anim: (t) => {
      const yb = FOND - 34;
      const y =
        t < tPlouf
          ? lerp(-140, LV0, EASES.in(lin(t, tPlouf - 0.35, tPlouf)))
          : lerp(LV0, yb, EASES.io(lin(t, tPlouf, tPlouf + 0.75))) -
            14 * Math.max(0, wob(t, tPlouf + 0.75, 3, 6));
      return { y, r: 60 * lin(t, tPlouf - 0.35, tPlouf + 0.75) };
    },
    extra: (w, h) =>
      `<path d="M10 ${h * 0.4}Q${w * 0.4} ${h * 0.2} ${w * 0.8} ${h * 0.35}" stroke="#a9adb6" stroke-width="6" fill="none"/>`,
  });
  // le petit bateau en papier (« comme un bateau »)
  group(
    {
      pivot: [860, LV0],
      flow: true,
      show: (t) => t > tBateau - 0.2 && t < E0 + 0.5,
      anim: (t) => ({
        y:
          level(t) -
          LV0 -
          300 * (1 - EASES.out(lin(t, tBateau - 0.15, tBateau + 0.2))) +
          5 * wob(t, tBateau + 0.2, 2, 3),
        r: 5 * Math.sin(t * 1.9) + 10 * wob(t, tBateau + 0.2, 2, 3),
      }),
    },
    () => {
      P({
        pts: [
          [860, LV0 - 86],
          [898, LV0 - 20],
          [822, LV0 - 20],
        ],
        fill: "#fbf8f0",
        stock: "fine",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: [
          [800, LV0 - 22],
          [920, LV0 - 22],
          [896, LV0 + 14],
          [824, LV0 + 14],
        ],
        fill: "#e4572e",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    },
  );
  // la place du glaçon sous l'eau (pointillés) : c'est elle que l'eau de fonte vient remplir
  const BW = IW * 1.4,
    BH = IH * 1.4;
  P({
    pts: rect(IX - BW / 2, LV1, BW, BH * 0.9),
    fill: "#8fd0f5",
    lift: 0,
    pad: 8,
    jmp: 0,
    flow: true,
    show: (t) => t > tMelt0 - 0.2 && t < Z0 + 0.4,
    anim: (t) => ({
      a: (0.25 + 0.6 * melt(t)) * E(t, tMelt0 - 0.2, tMelt0 + 0.2) * (1 - E(t, Z0 - 0.3, Z0 + 0.3)),
    }),
    free: `<rect x="${IX - BW / 2}" y="${LV1}" width="${BW}" height="${BH * 0.9}" rx="20" fill="none" stroke="#fbf8f0" stroke-width="6" stroke-dasharray="16 12"/>`,
  });
  // le glaçon
  P({
    pts: rrect(-IW / 2, -IH / 2, IW, IH, 24),
    fill: GLACE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    show: (t) => iceS(t) > 0.06 && (t < H0 - 1 || t < tMelt1),
    anim: (t) => ({
      x: IX + 3 * Math.sin(t * 1.3),
      y: iceY(t),
      s: iceS(t),
      r:
        2.5 * Math.sin(t * 1.7) +
        14 * wob(t, tHop1 + 0.1, 1.6, 3) -
        14 * wob(t, tHop2 + 0.1, 1.6, 3) +
        8 * wob(t, tPlouf, 1.8, 3),
    }),
    over: (w, h) =>
      `<path d="M22 26L${w - 46} 16" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M24 ${h - 26}L70 ${h - 34}" stroke="#cfe6f5" stroke-width="8" stroke-linecap="round"/><circle cx="${w * 0.66}" cy="${h * 0.56}" r="9" fill="#d7ecf8"/><circle cx="${w * 0.4}" cy="${h * 0.42}" r="6" fill="#d7ecf8"/>`,
  });
  // la main de Zoé : un doigt qui enfonce le glaçon
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t < tHop2 + 1.3,
      anim: (t) => ({ x: IX + 4 * Math.sin(t * 2.1), y: tip(t), r: 2 * Math.sin(t * 1.6) }),
    },
    () => {
      P({
        pts: rrect(-40, -1300, 150, 1050, 60),
        fill: "#d9482f",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
      });
      P({ pts: rrect(-30, -330, 120, 130, 50), fill: PEAU, stock: "sugar", lift: 6, jmp: 0 });
      P({
        pts: oval(36, -215, 78, 64, 16),
        smooth: true,
        fill: PEAU,
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      for (let f = 0; f < 3; f++)
        P({
          pts: rrect(26 + f * 30, -196, 28, 60, 14),
          fill: PEAU,
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
      P({ pts: rrect(-24, -170, 46, 170, 23), fill: PEAU, stock: "sugar", lift: 7, jmp: 0 });
    },
  );
  // l'eau devant le glaçon (elle le teinte en bleu sous la surface)
  const cbB = clipbox(IN0, RIM + 6, INW, FOND - RIM - 6);
  P({
    into: cbB,
    pts: rect(IN0, LV0, INW, 560),
    fill: "#3f8fcf",
    alpha: 0.2,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: level(t) - LV0 }),
  });
  // la réglette : dix parts, une seule dépasse
  for (let i = 0; i < 10; i++)
    P({
      pts: rect(IX + IW / 2 + 16, LV0 - IH * 0.1 + (i * IH) / 10 + 1, 30, IH / 10 - 2),
      fill: i === 0 ? "#ffd84a" : "#1f5f96",
      lift: 3,
      jmp: 0,
      tin: tDixieme - 0.5 + (9 - i) * 0.04,
      tout: E0 + 0.3,
      from: [60, 0, 0],
      snd: i === 0 ? "pop" : false,
      flow: true,
      anim: (t) => ({
        y: iceY(t) - (LV0 + 0.4 * IH),
        s: i === 0 ? 1 + 0.25 * Math.max(0, wob(t, tDixieme, 2, 3)) : 1,
      }),
    });
  // la poussée de l'eau (verte, comme dans l'épisode du bateau)
  force(IX, FOND - 20, 190, -90, POUSSEE, { tin: tPousse - 0.1, tout: D3 + 0.3, w: 44, lift: 5 });
  // l'idée de Zoé : ça déborde ? (flèches bleues en pointillés par-dessus le bord)
  [-1, 1].forEach((k) =>
    P({
      pts: curveStrip(
        [
          [960 + k * 150, RIM + 4],
          [960 + k * 215, RIM - 60],
          [960 + k * 270, RIM + 40],
          [960 + k * 282, RIM + 230],
        ],
        20,
      ),
      fill: "#5fb0e0",
      alpha: 0.75,
      lift: 6,
      jmp: 0,
      tin: tOui - 0.1 + (k > 0 ? 0.12 : 0),
      tout: H3 + 0.25,
      from: [0, -40, 0],
      to: [0, 60, 0],
      snd: k < 0 ? "goutte" : false,
      flow: true,
      anim: (t) => ({ a: 0.7 + 0.3 * Math.sin(t * 9 + k) }),
    }),
  );
  verdict(960, 250, false, { r: 60, tin: H3 + 0.05, tout: tFondant + 0.3, jmp: 0 });
  // « elle se resserre » : deux petites flèches qui serrent le glaçon
  [-1, 1].forEach((k) =>
    force(IX + k * (BW / 2 + 110), LV1 + BH * 0.4, 90, k < 0 ? 0 : 180, "#1f5f96", {
      tin: tResserre - 0.1,
      tout: tPile - 0.2,
      w: 30,
      snd: false,
      from: [k * 60, 0, 0],
    }),
  );
  // le verre lui-même (par-dessus tout)
  P({
    pts: rect(GX0 - 10, RIM - 10, GX1 - GX0 + 20, BOT - RIM + 12),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${GX0} ${RIM}V${BOT - 34}Q${GX0} ${BOT - 6} ${GX0 + 30} ${BOT - 6}H${GX1 - 30}Q${GX1} ${BOT - 6} ${GX1} ${BOT - 34}V${RIM}" fill="#ffffff" fill-opacity=".13" stroke="#e9f6ff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M${GX0 + 34} ${RIM + 40}V${BOT - 90}" stroke="#ffffff" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>`,
  });
  eclabousse(tHop1 + 0.16, IX, LV0, 9, { seed: 1 });
  eclabousse(tHop2 + 0.16, IX, LV0, 9, { seed: 11 });
  eclabousse(tPlouf, 860, LV0, 10, { seed: 23, v: 600 });
  // les dernières gouttes qui remplissent le verre à ras bord
  for (let i = 0; i < 3; i++)
    P({
      pts: oval(900, 0, 10, 14, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tPlein - 0.6 + i * 0.3 && t < tPlein - 0.3 + i * 0.3,
      anim: (t) => ({
        y: lerp(-60, LV1, EASES.in(lin(t, tPlein - 0.6 + i * 0.3, tPlein - 0.3 + i * 0.3))),
      }),
    });
  verdict(1330, 700, true, { r: 64, tin: tGoutte + 0.5, tout: Z0 + 0.3, jmp: 0 });
  // --- la fin : la main de Zoé, les doigts tout fripés ---
  const HXX = 1420,
    HYY = 640;
  const tHand = tOh + 0.15;
  group(
    {
      pivot: [HXX, HYY + 300],
      flow: true,
      show: (t) => t > tHand - 0.1,
      anim: (t) => ({
        y: 760 * (1 - EASES.out(lin(t, tHand, tHand + 0.5))) + 5 * Math.sin(t * 2),
        r: -4 + 3 * Math.sin(t * 1.4) + 6 * wob(t, tHand + 0.5, 2, 3),
      }),
    },
    () => {
      P({
        pts: rrect(HXX - 90, HYY + 250, 200, 900, 70),
        fill: "#d9482f",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 1,
      });
      P({ pts: rrect(HXX - 120, HYY, 240, 270, 70), fill: PEAU, stock: "sugar", lift: 6, jmp: 0 });
      // le pouce
      P({
        pts: rrect(HXX - 200, HYY + 40, 110, 56, 28),
        fill: PEAU,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        pivot: [HXX - 110, HYY + 80],
        rot: 28,
        anim: (t) => ({ r: 6 * Math.sin(t * 3 + 1) * E(t, tFripes, tFripes + 0.3) }),
      });
      [200, 235, 220, 170].forEach((len, f) => {
        const fx = HXX - 114 + f * 59;
        P({
          pts: rrect(fx, HYY - len + 30, 52, len, 26),
          fill: PEAU,
          stock: "sugar",
          lift: 7,
          jmp: 0,
          pivot: [fx + 26, HYY + 20],
          anim: (t) => ({
            r:
              (f - 1.5) * 5 +
              7 *
                Math.sin(t * 6 + f * 1.3) *
                E(t, tFripes - 0.1, tFripes + 0.3) *
                (1 - E(t, Z2, Z2 + 0.5)),
          }),
          // les plis du bout des doigts
          over: (w, h) =>
            [0, 1, 2]
              .map(
                (j) =>
                  `<path d="M${12 + j * 14} 16q-7 12 0 24t0 24t0 22" stroke="#c98f6a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
              )
              .join(""),
        });
      });
    },
  );
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(0, 0, 9, 13, 10),
      smooth: true,
      fill: "#8fd0f5",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tHand + 0.5 && t < Z2 + 0.6,
      anim: (t) => {
        const u = (((t * 0.8 + i * 0.27) % 1) + 1) % 1;
        return { x: HXX - 90 + i * 59, y: HYY - 40 + 520 * u * u, a: 1 - u * u };
      },
    });
  // un peu de premier plan, flou : le bord d'un saladier
  P({
    layer: "front",
    pts: oval(1960, 1120, 330, 250, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "un dixième seulement dépasse", { tin: tDixieme + 0.1, tout: E0 - 0.15, fs: 54 });
  label(110, 930, "plein à ras bord", { tin: tPlein + 0.6, tout: tFondu - 0.1, fs: 54 });
  label(110, 930, "l'eau du glaçon prend pile sa place sous l'eau", {
    tin: tPile,
    tout: tGoutte - 0.1,
    fs: 50,
  });
  label(170, 60, "La prochaine fois : pourquoi les doigts fripent dans le bain ?", {
    tin: tProch + 0.2,
    fs: 46,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
