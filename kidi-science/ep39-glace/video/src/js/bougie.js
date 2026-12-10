/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le soir, à la lueur de la bougie. À gauche, un moule où la cire refroidit, durcit et se serre ; au milieu,
// la bougie en pot où un bout de cire dure coule au fond ; à droite, le verre de Zoé et son glaçon rebelle, qui flotte.
const CIRE = "#f2b134",
  CIRE_DURE = "#f7e7b0";
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tRebelle = cue("b-1", "rebelle"),
    tHab = cue("b-1", "habitude"),
    tRefroidit = cue("b-1", "refroidit"),
    tDurcit = cue("b-1", "durcit"),
    tSerre = cue("b-1", "serre"),
    tMoins = cue("b-1", "moins"),
    tCoule = cue("b-1", "coule"),
    B2 = cue("b-2"),
    tBougie = cue("b-2", "bougie"),
    tBout = cue("b-2", "bout"),
    tTombe = cue("b-2", "tombe"),
    tFond = cue("b-2", "fond"),
    B3 = cue("b-3"),
    tContraireZ = cue("b-3", "contraire"),
    tContraire = cue("b-4", "contraire"),
    tGelant = cue("b-4", "gelant"),
    tGonfle = cue("b-4", "gonfle"),
    tPlonge = cue("b-4", "Plongeons"),
    C0 = T("c");
  const TABLE = 820;
  const cool = (t) => E(t, tRefroidit, tDurcit + 0.7), // la cire du moule refroidit et durcit
    shrink = (t) => EASES.io(lin(t, tSerre - 0.15, tSerre + 0.45));
  const tLache = tTombe, // la pince lâche le bout de cire
    tToc = tFond + 0.25;
  S.ones = (t) =>
    (t > tHab - 0.1 && t < tHab + 0.55) ||
    (t > tCoule - 0.1 && t < tCoule + 0.6) ||
    (t > tGonfle - 0.1 && t < tGonfle + 0.8);
  S.jump = jumpAt([[tToc, 0.35]]);
  sfx(tRebelle + 0.05, "pop", 0.5);
  sfx(tHab - 0.05, "whoosh", 0.3);
  sfx(tSerre, "gonfle", 0.3);
  sfx(tCoule - 0.05, "whoosh", 0.25);
  sfx(tLache + 0.25, "goutte", 0.5);
  sfx(tToc, "tic", 0.7);
  sfx(tGonfle, "gonfle", 0.45);
  sfx(tPlonge + 0.5, "bulles", 0.45);
  S.cam = camKeys([
    [B0, { x: 1560, y: 560, z: 1.5 }, "hold"],
    [tRebelle + 0.4, { x: 1565, y: 545, z: 1.7 }],
    [tHab - 0.05, { x: 1568, y: 542, z: 1.76 }, "lin"],
    [tHab + 0.45, { x: 430, y: 620, z: 1.4 }],
    [tDurcit, { x: 425, y: 630, z: 1.5 }, "lin"],
    [tSerre + 0.3, { x: 420, y: 650, z: 2.0 }],
    [tCoule - 0.1, { x: 418, y: 652, z: 2.06 }, "lin"],
    [tCoule + 0.5, { x: 1000, y: 600, z: 1.3 }],
    [tBout, { x: 1000, y: 590, z: 1.4 }, "lin"],
    [tTombe + 0.3, { x: 980, y: 600, z: 1.6 }],
    [tToc + 0.4, { x: 960, y: 690, z: 1.85 }],
    [B3, { x: 962, y: 688, z: 1.9 }, "lin"],
    [B3 + 0.6, { x: 1270, y: 620, z: 1.22 }],
    [tContraire, { x: 1275, y: 620, z: 1.26 }, "lin"],
    [tGelant + 0.2, { x: 1280, y: 618, z: 1.3 }, "lin"],
    [tGonfle + 0.1, { x: 1560, y: 540, z: 1.8 }],
    [tPlonge, { x: 1562, y: 540, z: 1.86 }, "lin"],
    [C0 + 0.1, { x: 1540, y: 640, z: 4.2 }, "in"],
  ]);
  // --- le mur, le soir ---
  P({
    layer: "board",
    pts: rect(-600, -400, 3600, 1880),
    fill: "#454173",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.12),
  });
  fenetre(1150, 60, 300, 330, {
    layer: "board",
    sky: "#1f2550",
    inside: (box) => {
      P({
        layer: "board",
        into: box,
        pts: croissantPts(1370, 150, 44),
        smooth: true,
        fill: "#fbf3c4",
        lift: 0,
        jmp: 0,
      });
      for (let i = 0; i < 9; i++)
        P({
          layer: "board",
          into: box,
          pts: starPts(1190 + rnd(i * 3) * 220, 100 + rnd(i * 5 + 1) * 240, 7, 3, 4, 0.4),
          fill: "#fbf8f0",
          lift: 0,
          jmp: 0,
          flow: true,
          anim: (t) => ({ a: 0.6 + 0.4 * Math.sin(t * 2 + i * 1.7) }),
        });
    },
  });
  // une étagère et ses bougies éteintes
  P({
    layer: "board",
    pts: rect(120, 300, 640, 26, 3, 2),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  [
    [190, 70, 150, "#d9486e"],
    [300, 90, 110, "#f7e7b0"],
    [430, 60, 190, "#3a9d6e"],
    [540, 80, 90, "#8fd3ff"],
    [650, 64, 140, "#f2812e"],
  ].forEach(([x, w, h, fill]) => {
    P({
      layer: "board",
      pts: rrect(x - w / 2, 300 - h, w, h, 10),
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({ layer: "board", pts: rect(x - 3, 300 - h - 22, 6, 24), fill: INK, lift: 2, jmp: 0 });
  });
  // la table
  P({
    pts: band(-600, 3000, TABLE, 1500, 4, 5, 200),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-600, TABLE + 4, 3600, 24, 2, 2),
    fill: "#a8744c",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // la lueur de la bougie
  P({
    pts: oval(1000, 420, 520, 430, 30),
    smooth: true,
    fill: "#ffd23f",
    alpha: 0.2,
    lift: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({
      s: 1 + 0.03 * Math.sin(t * 7) + 0.02 * Math.sin(t * 11.3),
      a: 0.85 + 0.15 * Math.sin(t * 5),
    }),
  });
  // --- à gauche : le moule et son thermomètre ---
  const MX0 = 270,
    MX1 = 590,
    MY0 = 600,
    LIQ = 640; // niveau de la cire liquide
  const TX = 170,
    TY = 400;
  P({ pts: rrect(TX - 40, TY, 80, 400, 38), fill: "#fbf3dc", stock: "fine", lift: 5, jmp: 0 });
  const tb = clipbox(TX - 12, TY + 34, 24, 280);
  P({ into: tb, pts: rect(TX - 12, TY + 34, 24, 280), fill: "#e9eef4", lift: 0, pad: 0, jmp: 0 });
  P({
    into: tb,
    pts: rect(TX - 12, TY + 34, 24, 300),
    fill: "#d9482f",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 40 + 180 * cool(t) + 2 * Math.sin(t * 3) }),
  });
  P({
    pts: oval(TX, TY + 344, 28, 28, 14),
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // le moule (en coupe) : la cire liquide, puis dure
  P({
    pts: rrect(MX0 - 22, MY0, MX1 - MX0 + 44, TABLE - MY0, 18),
    fill: "#8b95a6",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: rect(MX0, MY0 - 4, MX1 - MX0, TABLE - MY0 - 18),
    fill: "#3a4252",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  const mb = clipbox(MX0, MY0 - 4, MX1 - MX0, TABLE - MY0 - 18);
  P({
    into: mb,
    pts: rect(MX0, LIQ, MX1 - MX0, 260),
    fill: CIRE,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 18 * shrink(t) + 2 * Math.sin(t * 2.6) * (1 - cool(t)), a: 1 - cool(t) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="10" fill="#ffe08a"/>`,
  });
  const top = [];
  for (let i = 0; i <= 10; i++)
    top.push([MX0 + ((MX1 - MX0) * i) / 10, LIQ + 12 * Math.sin((i / 10) * Math.PI)]);
  P({
    into: mb,
    pts: top.concat([
      [MX1, LIQ + 260],
      [MX0, LIQ + 260],
    ]),
    fill: CIRE_DURE,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 18 * shrink(t), a: cool(t) }),
  });
  // la mèche du moule
  P({
    pts: rect(MX0 + (MX1 - MX0) / 2 - 3, MY0 - 60, 6, TABLE - MY0 + 30),
    fill: INK,
    lift: 1,
    jmp: 0,
  });
  // le niveau d'avant, en pointillés, et la petite flèche « il se serre »
  P({
    pts: rect(MX0 - 60, LIQ - 6, MX1 - MX0 + 120, 12),
    fill: "none",
    lift: 0,
    pad: 6,
    jmp: 0,
    tin: tSerre - 0.2,
    tout: tCoule + 0.4,
    from: [-40, 0, 0],
    snd: false,
    free: `<path d="M${MX0 - 56} ${LIQ}H${MX1 + 56}" stroke="#fbf8f0" stroke-width="6" stroke-dasharray="16 12" fill="none"/>`,
  });
  force(MX1 + 90, LIQ - 80, 80, 90, "#fbf8f0", {
    tin: tMoins - 0.1,
    tout: tCoule + 0.4,
    w: 30,
    snd: false,
  });
  // la chaleur qui s'en va du moule
  for (let i = 0; i < 4; i++)
    P({
      pts: curveStrip(
        [
          [0, 0],
          [14, -26],
          [-14, -52],
          [0, -78],
        ],
        12,
      ),
      fill: "#ff8a1f",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const k = 1 - cool(t);
        if (k < 0.03) return { o: 0 };
        const u = (((t * 0.5 + i * 0.25) % 1) + 1) % 1;
        return {
          x: MX0 + 50 + i * 74,
          y: LIQ - 20 - 130 * u,
          a: Math.sin(u * Math.PI) * k,
          s: 0.8 + 0.4 * u,
        };
      },
    });
  // --- au milieu : la bougie en pot, toute fondue ---
  const JX0 = 830,
    JX1 = 1170,
    JY0 = 470,
    JL = 520; // niveau de la cire fondue
  P({
    pts: rrect(JX0 - 60, TABLE - 8, JX1 - JX0 + 120, 26, 12),
    fill: "#2f6f8f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  const jb = clipbox(JX0 + 14, JY0, JX1 - JX0 - 28, TABLE - JY0 - 14);
  P({
    into: jb,
    pts: rect(JX0 + 14, JL, JX1 - JX0 - 28, 320),
    fill: CIRE,
    alpha: 0.92,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 2 * Math.sin(t * 2.3) + 7 * wob(t, tLache + 0.25, 2.2, 3) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="10" fill="#ffe08a"/>`,
  });
  // la mèche et la flamme
  P({ pts: rect(1037, JL - 50, 6, TABLE - JL + 30), fill: INK, lift: 1, jmp: 0 });
  flammes(1040, JL - 44, 70, 120, { n: 1, lift: 3, jmp: 0 });
  // le bout de cire dure, tenu par une pince, puis lâché : il coule
  const CX = 930,
    yFond = TABLE - 14 - 36;
  const chunkY = (t) =>
    t < tLache
      ? lerp(-200, 380, EASES.out(lin(t, tBout - 0.5, tBout + 0.2))) + 6 * Math.sin(t * 5)
      : t < tLache + 0.25
        ? lerp(380, JL, EASES.in(lin(t, tLache, tLache + 0.25)))
        : lerp(JL, yFond, EASES.io(lin(t, tLache + 0.25, tToc))) -
          10 * Math.max(0, wob(t, tToc, 3, 6));
  P({
    pts: rrect(CX - 44, -36, 88, 72, 12),
    fill: CIRE_DURE,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    show: (t) => t > tBout - 0.5,
    anim: (t) => ({ y: chunkY(t), r: 4 + 30 * EASES.io(lin(t, tLache, tToc)) }),
    over: (w, h) =>
      `<path d="M12 16L${w - 26} 12" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/>`,
  });
  // la cire fondue passe devant le bout de cire (il se teinte en doré)
  const jb2 = clipbox(JX0 + 14, JY0, JX1 - JX0 - 28, TABLE - JY0 - 14);
  P({
    into: jb2,
    pts: rect(JX0 + 14, JL, JX1 - JX0 - 28, 320),
    fill: "#e8961f",
    alpha: 0.28,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 2 * Math.sin(t * 2.3) + 7 * wob(t, tLache + 0.25, 2.2, 3) }),
  });
  // la pince
  group(
    {
      pivot: [CX, 0],
      flow: true,
      show: (t) => t > tBout - 0.5 && t < tLache + 0.9,
      anim: (t) => ({
        y: (t < tLache ? chunkY(t) : 380) - 600 * EASES.in(lin(t, tLache + 0.15, tLache + 0.7)),
      }),
    },
    () => {
      [-1, 1].forEach((k) =>
        P({
          pts: rect(CX + k * 52 - 7, -640, 14, 640),
          fill: "#c5ccd8",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          pivot: [CX + k * 30, -640],
          anim: (t) => ({ r: -k * 3 * EASES.out(lin(t, tLache - 0.05, tLache + 0.12)) }),
        }),
      );
    },
  );
  // le pot en verre
  P({
    pts: rect(JX0 - 10, JY0 - 30, JX1 - JX0 + 20, TABLE - JY0 + 30),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${JX0 + 30} ${JY0 - 24}Q${JX0} ${JY0 - 10} ${JX0} ${JY0 + 30}V${TABLE - 34}Q${JX0} ${TABLE - 6} ${JX0 + 30} ${TABLE - 6}H${JX1 - 30}Q${JX1} ${TABLE - 6} ${JX1} ${TABLE - 34}V${JY0 + 30}Q${JX1} ${JY0 - 10} ${JX1 - 30} ${JY0 - 24}" fill="#ffffff" fill-opacity=".1" stroke="#e9f6ff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M${JX0 + 34} ${JY0 + 60}V${TABLE - 90}" stroke="#ffffff" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`,
  });
  eclabousse(tLache + 0.25, CX, JL, 6, { seed: 5, fill: "#ffd76a", v: 380 });
  // « il coule » : la flèche du moule vers le pot, puis la flèche vers le bas
  force(CX - 120, JL + 60, 150, 90, "#d9486e", {
    tin: tToc - 0.6,
    tout: tGonfle - 0.2,
    w: 36,
    snd: false,
  });
  // --- à droite : le verre de Zoé, et le glaçon rebelle ---
  const GX0 = 1400,
    GX1 = 1720,
    RIM = 400,
    LV = 500,
    IXB = 1580;
  P({
    pts: rrect(GX0 - 70, TABLE - 8, GX1 - GX0 + 140, 26, 12),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  const gb = clipbox(GX0 + 14, RIM + 6, GX1 - GX0 - 28, TABLE - RIM - 20);
  const lvl = (t) => 2 * Math.sin(t * 2.2 + 1) + 6 * wob(t, tGonfle, 2.2, 3);
  P({
    into: gb,
    pts: rect(GX0 + 14, LV, GX1 - GX0 - 28, 420),
    fill: EAU,
    alpha: 0.9,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: lvl(t) }),
    extra: (w, h) => `<rect x="0" y="0" width="${w}" height="12" fill="#bfe6ff"/>`,
  });
  bubbles(GX0 + 30, LV + 40, GX1 - GX0 - 60, TABLE - LV - 80, 4, {
    into: gb,
    r: 5,
    speed: 45,
    fill: "#e8f6ff",
    jmp: 0,
  });
  const IWB = 150,
    IHB = 130;
  const swell = (t) =>
    1 + 0.3 * Math.max(0, wob(t, tGonfle, 1.5, 2.2)) + 0.12 * wob(t, tRebelle, 3, 5);
  group(
    {
      pivot: [IXB, LV + 0.4 * IHB],
      flow: true,
      anim: (t) => ({ y: lvl(t), r: 3 * Math.sin(t * 1.6), s: swell(t) }),
    },
    () => {
      P({
        pts: rrect(IXB - IWB / 2, LV - 0.1 * IHB, IWB, IHB, 22),
        fill: GLACE,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<path d="M20 22L${w - 40} 14" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M40 ${h - 30}q${w / 2 - 40} 22 ${w - 80} 0" stroke="#7fb0d0" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      });
      // ses lunettes noires de rebelle
      P({
        pts: rrect(IXB - 62, LV + 14, 124, 40, 16),
        fill: INK,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        tin: tRebelle - 0.15,
        from: [0, -220, -20],
        snd: false,
        over: (w, h) =>
          `<rect x="${w / 2 - 8}" y="0" width="16" height="${h * 0.45}" fill="${GLACE}"/><path d="M12 10l22 -4M${w / 2 + 16} 10l22 -4" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`,
      });
    },
  );
  const gb2 = clipbox(GX0 + 14, RIM + 6, GX1 - GX0 - 28, TABLE - RIM - 20);
  P({
    into: gb2,
    pts: rect(GX0 + 14, LV, GX1 - GX0 - 28, 420),
    fill: "#3f8fcf",
    alpha: 0.2,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: lvl(t) }),
  });
  force(IXB + 130, LV + 170, 150, -90, POUSSEE, { tin: tContraire, tout: tGonfle - 0.2, w: 36 });
  P({
    pts: rect(GX0 - 10, RIM - 10, GX1 - GX0 + 20, TABLE - RIM + 12),
    fill: "none",
    lift: 6,
    jmp: 0,
    pad: 20,
    free: `<path d="M${GX0} ${RIM}V${TABLE - 34}Q${GX0} ${TABLE - 6} ${GX0 + 30} ${TABLE - 6}H${GX1 - 30}Q${GX1} ${TABLE - 6} ${GX1} ${TABLE - 34}V${RIM}" fill="#ffffff" fill-opacity=".12" stroke="#e9f6ff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M${GX0 + 34} ${RIM + 40}V${TABLE - 90}" stroke="#ffffff" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>`,
  });
  // un peu de premier plan, flou
  P({
    layer: "front",
    pts: rrect(-200, 930, 420, 400, 40),
    fill: "#2f2c52",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "en durcissant, la cire se serre", {
    tin: tSerre + 0.2,
    tout: tCoule + 0.2,
    fs: 54,
  });
  label(110, 930, "la cire dure coule au fond", { tin: tToc + 0.1, tout: B3 + 0.3, fs: 54 });
  label(110, 930, "l'eau fait le contraire : en gelant, elle gonfle", {
    tin: tGelant,
    tout: C0 - 0.3,
    fs: 50,
  });
}
