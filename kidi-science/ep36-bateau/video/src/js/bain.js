/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : la baignoire en coupe. On enfonce un ballon : l'eau le repousse vers le haut (flèche verte), on le lâche :
// il jaillit comme une fusée. Décor R : Archimède dans son bain, il y a plus de 2 000 ans, et sa règle sur un parchemin.
const POUSSEE = "#3a9d6e",
  POIDS = "#d9486e";
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tEnfoncer = cue("b-1", "d'enfoncer"),
    tBain = cue("b-1", "bain"),
    tSens = cue("b-1", "sens"),
    tRepousse = cue("b-1", "repousse"),
    tHaut = cue("b-1", "haut"),
    B2 = cue("b-2"),
    tLache = cue("b-2", "lâche"),
    tJaillit = cue("b-2", "jaillit"),
    tFusee = cue("b-2", "fusée"),
    tR = cue("b-3") - 0.2;
  const TX0 = 330,
    TX1 = 1590,
    TOP = 500,
    BOT = 1010; // l'intérieur de la baignoire
  const WL = 610; // le niveau de l'eau au repos
  const BX = 960;
  const tGo = tLache + 0.04; // le ballon part dès qu'on le lâche
  const push = (t) => E(t, tEnfoncer - 0.2, tBain) * (1 - E(t, tLache - 0.05, tLache + 0.1));
  const level = (t) => WL - 34 * push(t);
  const ballY = (t) => {
    if (t < tGo)
      return (
        level(t) -
        20 +
        150 * push(t) -
        10 * Math.sin(t * 30) * push(t) * E(t, tSens - 0.2, tSens) * 0.4
      );
    const u = t - tGo;
    const y = WL + 130 - 2300 * u + 1500 * u * u; // il jaillit, monte, retombe
    return u < 1.45 ? Math.min(y, WL + 130) : WL - 20 + 40 * wob(t, tGo + 1.45, 1.5, 2.5);
  };
  S.ones = (t) => t > tGo - 0.3 && t < tGo + 1.8;
  S.jump = jumpAt([
    [tGo + 0.08, 0.6],
    [tGo + 1.45, 0.3],
  ]);
  sfx(tEnfoncer, "bulles", 0.4);
  sfx(tGo, "whoosh", 0.6);
  sfx(tGo + 0.1, "plouf", 0.5);
  sfx(tGo + 1.45, "plouf", 0.4);
  S.cam = camKeys([
    [B0, { x: 960, y: 600, z: 1.0 }],
    [tEnfoncer, { x: 960, y: 610, z: 1.05 }, "lin"],
    [tSens, { x: 960, y: 760, z: 1.3 }],
    [B2, { x: 960, y: 770, z: 1.36 }, "lin"],
    [tLache, { x: 960, y: 690, z: 1.2 }],
    [tGo + 0.35, { x: 960, y: 420, z: 0.92 }, "out"],
    [tGo + 1.5, { x: 960, y: 600, z: 1.0 }],
    [tR + 0.4, { x: 965, y: 596, z: 1.05 }, "lin"],
  ]);
  // --- la salle de bain : carrelage, étagère, robinet ---
  P({
    layer: "board",
    pts: rect(-500, -700, 2920, 2180),
    fill: "#d7efe9",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let i = 0; i < 20; i++) d += `M${i * 150 + 40} 0V${h}`;
      for (let j = 0; j < 15; j++) d += `M0 ${j * 150 + 50}H${w}`;
      return `<path d="${d}" stroke="#b9ddd4" stroke-width="6" fill="none"/>`;
    },
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 1040, 1580, 4, 6, 200),
    fill: "#8fb8ad",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(1180, 250, 420, 22, 2, 2),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 4,
    jmp: 0,
  });
  [
    ["#d9486e", 1220, 90],
    ["#f2b134", 1330, 130],
    ["#2f6f8f", 1450, 100],
  ].forEach(([c, x, h], i) =>
    P({
      layer: "board",
      pts: rrect(x, 250 - h, 70, h, 16),
      fill: c,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      extra: (w, hh) =>
        `<rect x="${w * 0.3}" y="0" width="${w * 0.4}" height="14" fill="#fbf8f0"/>`,
    }),
  );
  P({
    layer: "board",
    pts: rect(180, 140, 300, 230, 4, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 5,
    jmp: 0,
    rot: -2,
    extra: (w, h) =>
      `<rect x="16" y="16" width="${w - 32}" height="${h - 32}" fill="#bfe6ff"/><path d="M40 ${h - 50}q40 -40 80 0t80 0t80 0" stroke="#2f7fc4" stroke-width="10" fill="none"/><path d="M${w * 0.5} ${h * 0.28}l50 80h-100z" fill="#fbf8f0"/>`,
  });
  // --- la baignoire en coupe : l'eau dedans, la paroi par-dessus ---
  const wb = clipbox(TX0, TOP - 500, TX1 - TX0, BOT - TOP + 500, "world");
  P({
    into: wb,
    pts: rect(TX0, TOP - 500, TX1 - TX0, BOT - TOP + 500),
    fill: "#eef6f4",
    lift: 0,
    pad: 0,
    jmp: 0,
    show: () => false,
  });
  // l'eau : une bande dont le niveau monte quand on enfonce le ballon
  P({
    into: wb,
    pts: rect(TX0 - 20, WL, TX1 - TX0 + 40, BOT - WL + 80),
    fill: "#4aa3e6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      y: level(t) - WL + 4 * Math.sin(t * 2.2) + 14 * Math.max(0, wob(t, tGo, 2, 3)),
    }),
  });
  bubbles(TX0 + 100, WL + 40, TX1 - TX0 - 200, 240, 8, { into: wb, r: 6 });
  // la flèche verte : la poussée de l'eau, sous le ballon
  force(BX, 0, 190, -90, POUSSEE, {
    into: wb,
    w: 56,
    snd: false,
    anim: (t) => {
      const p = push(t) * E(t, tSens - 0.3, tSens + 0.1);
      if (p < 0.05 || t > tGo + 0.25) return { o: 0 };
      return {
        y: ballY(t) + 300,
        s: p * (1 + 0.1 * Math.sin(t * 9)) * (1 + 0.25 * E(t, tRepousse, tHaut)),
      };
    },
  });
  // le ballon de plage
  group(
    {
      pivot: [BX, 0],
      flow: true,
      anim: (t) => ({
        y: ballY(t),
        r: 10 * Math.sin(t * 1.3) + (t > tGo ? (t - tGo) * 300 : 0),
        sy: 1 - 0.07 * push(t),
        sx: 1 + 0.05 * push(t),
      }),
    },
    () => {
      P({
        pts: oval(BX, 0, 100, 100, 28),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        res: 2.2,
        extra: (w, h) =>
          `<path d="M${w / 2} ${h / 2}L${w * 0.1} ${h * 0.1}A${w * 0.56} ${h * 0.56} 0 0 1 ${w * 0.9} ${h * 0.1}Z" fill="#e4572e"/><path d="M${w / 2} ${h / 2}L${w * 0.9} ${h * 0.9}A${w * 0.56} ${h * 0.56} 0 0 1 ${w * 0.1} ${h * 0.9}Z" fill="#f2b134"/><path d="M${w / 2} ${h / 2}L${w * 0.1} ${h * 0.9}A${w * 0.56} ${h * 0.56} 0 0 1 ${w * 0.1} ${h * 0.1}Z" fill="#2f6f8f"/><circle cx="${w / 2}" cy="${h / 2}" r="12" fill="#fbf8f0"/>`,
      });
    },
  );
  // la main qui appuie (on ne voit que l'avant-bras)
  group(
    {
      pivot: [BX, 0],
      flow: true,
      anim: (t) => ({
        y:
          (t < tLache
            ? ballY(t)
            : lerp(ballY(tLache), -500, EASES.out(lin(t, tLache, tLache + 0.35)))) -
          600 * (1 - E(t, B0 + 0.3, tEnfoncer - 0.3)),
        r: 3 * Math.sin(t * 2),
      }),
    },
    () => {
      P({
        pts: rrect(BX - 44, -760, 88, 690, 40),
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(BX, -100, 84, 40, 14),
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: rrect(BX - 54, -780, 108, 260, 40),
        fill: "#e4572e",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
    },
  );
  // le canard, qui monte et descend avec l'eau
  group(
    {
      pivot: [1340, WL],
      flow: true,
      anim: (t) => ({
        y: level(t) - WL + 8 * Math.sin(t * 2) - 30 * Math.max(0, wob(t, tGo + 0.1, 2, 2.5)),
        r: 6 * Math.sin(t * 1.7) + 20 * wob(t, tGo + 0.1, 2, 3),
      }),
    },
    () => {
      P({
        pts: oval(1340, WL - 16, 60, 40, 16),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(1300, WL - 62, 32, 30, 14),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: [
          [1274, WL - 66],
          [1240, WL - 56],
          [1274, WL - 46],
        ],
        fill: "#e4572e",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(1292, WL - 70, 5, 6, 8),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ s: t > tGo && t < tGo + 1.2 ? 1.7 : 1 }),
      });
    },
  );
  // les éclaboussures du départ
  for (let i = 0; i < 9; i++)
    bouleEau(0, 0, 16 - (i % 3) * 4, {
      anim: (t) => {
        const u = lin(t, tGo + 0.05, tGo + 0.9);
        if (u <= 0 || u >= 1) return { o: 0 };
        const a = -Math.PI / 2 + (i - 4) * 0.26;
        return {
          x: BX + Math.cos(a) * 420 * u,
          y: WL + Math.sin(a) * 520 * u + 560 * u * u,
          s: 1 - 0.5 * u,
        };
      },
    });
  // la paroi de la baignoire (par-dessus l'eau), les pieds, le robinet qui goutte
  P({
    pts: rrect(TX0 - 40, TOP - 30, TX1 - TX0 + 80, BOT - TOP + 70, 90),
    fill: "none",
    lift: 9,
    jmp: 0,
    res: 1,
    pad: 40,
    free: `<path d="M${TX0 - 20} ${TOP - 20}V${BOT - 80}Q${TX0 - 20} ${BOT + 20} ${TX0 + 80} ${BOT + 20}H${TX1 - 80}Q${TX1 + 20} ${BOT + 20} ${TX1 + 20} ${BOT - 80}V${TOP - 20}" fill="none" stroke="#fbfcfe" stroke-width="44" stroke-linecap="round"/>`,
  });
  for (const x of [TX0 + 120, TX1 - 120])
    P({
      pts: rrect(x - 30, BOT + 36, 60, 60, 20),
      fill: "#c5ccd8",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
  P({
    pts: curveStrip(
      [
        [TX1 + 70, 620],
        [TX1 + 70, 420],
        [TX1 - 20, 400],
        [TX1 - 60, 440],
      ],
      30,
    ),
    fill: "#c5ccd8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  bouleEau(TX1 - 60, 470, 9, {
    anim: (t) => ({ y: ((t * 0.8) % 1) ** 2 * 130, a: 1 - ((t * 0.8) % 1) * 0.5 }),
  });
  label(110, 930, "l'eau repousse le ballon vers le haut", {
    tin: tRepousse,
    tout: B2 + 0.6,
    fs: 54,
  });
}
{
  const S = set("R", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tIn = cue("b-3") - 0.2,
    tPoussee = cue("b-3", "poussée"),
    tArch = cue("b-3", "Archimède", 1),
    tSavant = cue("b-3", "savant"),
    tComprise = cue("b-3", "comprise"),
    tDeux = cue("b-3", "deux"),
    tBain = cue("b-3", "bain"),
    B4 = cue("b-4"),
    tRegle = cue("b-4", "règle"),
    tPlus = cue("b-4", "plus"),
    tPlace = cue("b-4", "place"),
    tPlus2 = cue("b-4", "plus", 1),
    tPousse = cue("b-4", "pousse"),
    tFort = cue("b-4", "fort"),
    C0 = T("c");
  const AX = 620,
    AY = 600;
  const WL = 640;
  const tAssis = tArch + 0.5,
    tEureka = tComprise + 0.2;
  const sit = (t) => EASES.out(lin(t, tAssis - 0.5, tAssis));
  S.ones = (t) =>
    (t > tAssis - 0.6 && t < tAssis + 0.6) || (t > tEureka - 0.2 && t < tEureka + 0.5);
  S.jump = jumpAt([
    [tAssis, 0.4],
    [tEureka, 0.6],
  ]);
  sfx(tAssis, "plouf", 0.6);
  sfx(tEureka, "chime", 0.6);
  sfx(tPlace + 0.1, "plouf", 0.3);
  S.cam = camKeys([
    [tIn, { x: 900, y: 560, z: 1.0 }],
    [tArch, { x: 880, y: 556, z: 1.06 }, "lin"],
    [tAssis + 0.3, { x: 660, y: 540, z: 1.4 }],
    [tBain, { x: 670, y: 530, z: 1.48 }, "lin"],
    [B4 + 0.3, { x: 1010, y: 540, z: 1.0 }],
    [tPlus, { x: 1020, y: 540, z: 1.03 }, "lin"],
    [tPlace, { x: 1380, y: 540, z: 1.42 }],
    [C0, { x: 1390, y: 530, z: 1.5 }, "lin"],
  ]);
  // --- la Grèce antique : ciel chaud, colonnes, sol de marbre ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f6e3b8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: oval(1500, 190, 110, 110, 24),
    smooth: true,
    fill: "#ffb52e",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  for (const cx of [60, 1090, 1820]) {
    P({
      layer: "board",
      pts: rect(cx, 150, 130, 760, cx, 2),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        [0.25, 0.5, 0.75]
          .map((k) => `<rect x="${w * k - 4}" y="0" width="8" height="${h}" fill="#e3d6b4"/>`)
          .join(""),
    });
    P({
      layer: "board",
      pts: rect(cx - 30, 110, 190, 50, cx, 2),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 6,
      jmp: 0,
    });
    P({
      layer: "board",
      pts: rect(cx - 30, 890, 190, 40, cx, 2),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 6,
      jmp: 0,
    });
  }
  P({
    layer: "board",
    pts: band(-500, 2420, 920, 1480, 4, 6, 200),
    fill: "#e3c48f",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // une amphore, un olivier
  P({
    pts: [
      [290, 900],
      [250, 760],
      [280, 680],
      [270, 640],
      [330, 640],
      [320, 680],
      [350, 760],
      [310, 900],
    ],
    smooth: true,
    fill: "#c96a3c",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.5}l12 -12 12 12 12 -12 12 12 12 -12 12 12 12 -12 12 12" stroke="#2a2320" stroke-width="5" fill="none"/>`,
  });
  arbre(1700, 920, { s: 0.8, jmp: 0 });
  // --- le bain de pierre, en coupe ---
  const TX0 = 330,
    TX1 = 930;
  const lvl = (t) => WL - 46 * sit(t) + 3 * Math.sin(t * 2.2);
  P({
    pts: rect(TX0, WL - 100, TX1 - TX0, 340),
    fill: "#4aa3e6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    pivot: [(TX0 + TX1) / 2, WL + 240],
    anim: (t) => ({ sy: (WL + 240 - lvl(t)) / 340 }),
  });
  // Archimède : cheveux et barbe blancs, il s'assoit dans l'eau… qui déborde
  const ay = (t) =>
    -420 * (1 - sit(t)) + 6 * Math.sin(t * 1.4) - 40 * Math.max(0, wob(t, tEureka, 2, 3.5));
  personnage(AX, AY, {
    s: 1.25,
    res: 2.4,
    coiffe: "boucles",
    suit: "#f2c9a0",
    hair: "#f4f1ea",
    skin: "#f2c9a0",
    anim: (t) => ({ y: ay(t), r: 2 * Math.sin(t * 0.8) }),
    pose: (t) => {
      const e = E(t, tEureka - 0.1, tEureka + 0.15) * (1 - E(t, B4 - 0.3, B4 + 0.3));
      return {
        aL: 20 + 140 * e,
        aR: 24 + 130 * e + 70 * E(t, B4 + 0.2, tRegle) * (1 - e),
        mouth: e > 0.5 ? 2 : t > tAssis && t < tAssis + 0.8 ? 1 : 0,
        eyes: e > 0.5 || (t > tAssis && t < tAssis + 0.8) ? 2 : 0,
        head: -6 * e,
        look: t > B4 ? [7, 0] : [0, 3],
      };
    },
  });
  // sa barbe (par-dessus le visage)
  P({
    pts: blob(AX, AY - 118 * 1.25, 62, 54, 11, 4, 0.16),
    smooth: true,
    fill: "#f4f1ea",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 2.4,
    flow: true,
    anim: (t) => ({ y: ay(t), r: 2 * Math.sin(t * 0.8) }),
    extra: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.3}" rx="${w * 0.16}" ry="${h * 0.12}" fill="#7a2a2a"/>`,
  });
  // l'eau qui recouvre ses jambes, la paroi de pierre, l'eau qui déborde
  P({
    pts: rect(TX0, WL + 30, TX1 - TX0, 210),
    fill: "#4aa3e6",
    alpha: 0.85,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  P({
    pts: rrect(TX0 - 50, WL - 110, TX1 - TX0 + 100, 400, 50),
    fill: "none",
    lift: 9,
    jmp: 0,
    pad: 40,
    free: `<path d="M${TX0 - 24} ${WL - 96}V${WL + 250}H${TX1 + 24}V${WL - 96}" fill="none" stroke="#d9d2c0" stroke-width="52" stroke-linejoin="round" stroke-linecap="square"/>`,
  });
  for (const d of [-1, 1])
    for (let i = 0; i < 4; i++)
      bouleEau(0, 0, 15 - i * 2, {
        anim: (t) => {
          const u = lin(t, tAssis + i * 0.08, tAssis + 0.9 + i * 0.08);
          if (u <= 0 || u >= 1) return { o: 0 };
          return {
            x: (d < 0 ? TX0 - 40 : TX1 + 40) + d * (60 + i * 26) * u,
            y: WL - 120 - 80 * Math.sin(u * Math.PI) + 340 * u * u,
            s: 1 - 0.4 * u,
          };
        },
      });
  onomato("EURÊKA !", tEureka + 0.02, 760, 130, { size: 130, dur: 1.5, k: 1 });
  // --- le parchemin de la règle : deux bocaux, un petit objet et un gros ---
  const PXX = 1130,
    PY = 250,
    PW = 620,
    PH = 560;
  const pg = { tin: tRegle - 0.2, from: [300, 0, 10], jmp: 0 };
  P({
    ...pg,
    pts: rect(PXX, PY, PW, PH, 5, 5),
    fill: "#f3e2b4",
    stock: "kraft",
    torn: 1,
    deckle: false,
    lift: 9,
    rot: 2,
    snd: "whoosh",
  });
  for (const yy of [PY - 14, PY + PH - 16])
    P({
      ...pg,
      snd: false,
      pts: rrect(PXX - 24, yy, PW + 48, 34, 16),
      fill: "#c9a24a",
      stock: "kraft",
      lift: 11,
      rot: 2,
      pivot: [PXX + PW / 2, PY + PH / 2],
    });
  const bocal = (x, r, t0, t1) => {
    const bw = 220,
      top = PY + 150,
      bot = PY + 470,
      rise = r * r * 0.012;
    const dn = (t) => EASES.out(lin(t, t0, t0 + 0.5));
    P({
      ...pg,
      snd: false,
      pts: rect(x - bw / 2, bot - 190, bw, 190),
      fill: "#4aa3e6",
      stock: "sugar",
      lift: 0,
      pad: 0,
      flow: true,
      pivot: [x, bot],
      anim: (t) => ({ sy: 1 + (rise / 190) * dn(t) }),
    });
    // l'objet : une boule qu'on enfonce
    P({
      ...pg,
      snd: false,
      pts: oval(x, bot - 100, r, r, 18),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 4,
      flow: true,
      anim: (t) => ({ y: -300 * (1 - dn(t)) + 4 * Math.sin(t * 3 + x) }),
    });
    P({
      ...pg,
      snd: false,
      pts: rect(x - bw / 2 - 10, top, bw + 20, bot - top + 10),
      fill: "none",
      lift: 6,
      pad: 20,
      free: `<path d="M${x - bw / 2} ${top}V${bot}H${x + bw / 2}V${top}" fill="none" stroke="#8a6a4a" stroke-width="12" stroke-linejoin="round"/>`,
    });
    force(x, bot + 80, 40 + r * 1.9, -90, POUSSEE, {
      w: 30 + r * 0.3,
      tin: t1,
      lift: 12,
      anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 7 + x) }),
    });
  };
  bocal(PXX + 170, 34, tPlace - 0.2, tPousse - 0.2);
  bocal(PXX + 450, 84, tPlace + 0.1, tPousse + 0.1);
  label(120, 930, "Archimède, il y a plus de 2 000 ans", {
    tin: tDeux - 0.3,
    tout: B4 - 0.1,
    fs: 54,
  });
  label(250, 60, "plus de place dans l'eau = plus de poussée", {
    tin: tFort - 0.3,
    tout: C0 - 0.15,
    fs: 50,
    rot: -1.5,
  });
}
