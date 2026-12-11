/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : à gauche la savane et le lion, à droite la jungle et le tigre. Ils savent rugir… mais pas ronronner comme un chat.
// Décor Q : le guépard, c'est le contraire : il ne rugit pas, mais il ronronne. Un énorme matou !
{
  const S = set("D", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const D0 = T("d"),
    tLions = cue("d-1", "lions"),
    tAussi = cue("d-1", "aussi"),
    D2 = cue("d-2") - 0.25,
    tNon = cue("d-2", "non"),
    tLion = cue("d-2", "lion"),
    tTigre = cue("d-2", "tigre"),
    tRugir = cue("d-2", "rugir"),
    tPas = cue("d-2", "pas"),
    tRonronner = cue("d-2", "ronronner"),
    Q0 = cue("d-2", "guépard") - 0.5;
  const LX = 560,
    TX = 1380,
    HY = 560;
  const roar = (t) =>
    t < tRugir - 0.15
      ? 0
      : EASES.back(lin(t, tRugir - 0.15, tRugir + 0.1)) * (1 - E(t, tRugir + 0.75, tRugir + 1.0));
  // ils essaient de ronronner : rien ne vient
  const essai = (t) => E(t, tRonronner - 0.2, tRonronner + 0.2);
  sfx(D0 + 0.1, "vent", 0.1);
  sfx(tLions - 0.32, "pop", 0.25);
  sfx(tTigre - 0.2, "pop-gros", 0.4);
  sfx(tRugir - 0.15, "rugit", 0.42);
  sfx(tRonronner + 0.3, "tic", 0.4);
  const base = camKeys([
    [D0, { x: 600, y: 600, z: 1.3 }, "hold"],
    [tLions, { x: 590, y: 590, z: 1.4 }, "lin"],
    [D2, { x: 580, y: 570, z: 1.56 }, "lin"],
    [tLion + 0.2, { x: 620, y: 560, z: 1.5 }, "lin"],
    [tTigre - 0.1, { x: 1340, y: 560, z: 1.5 }],
    [tRugir - 0.3, { x: 1330, y: 560, z: 1.56 }, "lin"],
    [tRugir + 0.1, { x: 960, y: 560, z: 0.98 }, "out"],
    [tPas, { x: 960, y: 556, z: 1.02 }, "lin"],
    [tRonronner + 0.3, { x: 960, y: 520, z: 1.14 }],
    [Q0, { x: 960, y: 516, z: 1.2 }, "lin"],
  ]);
  // le rugissement secoue l'image (court et doux)
  S.cam = (t) => {
    const c = base(t),
      k = roar(t);
    return k > 0.05
      ? { x: c.x + 5 * k * Math.sin(t * 43), y: c.y + 4 * k * Math.sin(t * 37 + 1), z: c.z }
      : c;
  };
  // --- à gauche : la savane au soleil couchant ---
  P({
    layer: "board",
    pts: rect(-700, -500, 1660, 2100),
    fill: "#f6c06a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: oval(300, 330, 210, 210, 30),
    smooth: true,
    fill: "#f2812e",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 2) }),
  });
  // un acacia
  P({
    layer: "board",
    pts: curveStrip(
      [
        [90, 800],
        [110, 560],
        [70, 420],
      ],
      30,
    ),
    fill: "#6d4a2a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: blob(80, 380, 240, 70, 12, 4, 0.2),
    smooth: true,
    fill: "#7a8a3a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.1) }),
  });
  P({
    pts: band(-700, 960, 760, 1700, 5, 12, 80),
    fill: "#d9a23a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // --- à droite : la jungle ---
  P({
    layer: "board",
    pts: rect(960, -500, 1700, 2100),
    fill: "#3f8f5a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: curveStrip(
        [
          [1060 + i * 170, 1000],
          [1040 + i * 170 + (i % 2) * 40, 500],
          [1070 + i * 170, -100],
        ],
        34 + (i % 3) * 10,
      ),
      fill: i % 2 ? "#2f7a55" : "#58a868",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      res: 1,
      pivot: [1060 + i * 170, 1000],
      flow: true,
      anim: (t) => ({ r: 1.2 * Math.sin(t * 0.9 + i) }),
    });
  P({
    pts: band(960, 2700, 780, 1700, 7, 12, 80),
    fill: "#2f6a48",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // la séparation
  P({ pts: rect(946, -500, 28, 2100), fill: "#fbf8f0", stock: "sugar", lift: 6, jmp: 0, res: 1 });
  // --- le lion (il sort des herbes) et le tigre (il sort des feuilles) ---
  P({
    pts: [
      [LX - 250, 1100],
      [LX - 190, 760],
      [LX, 690],
      [LX + 190, 760],
      [LX + 250, 1100],
    ],
    smooth: true,
    fill: "#d99a3a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    show: (t) => t > tLions - 0.3,
    pivot: [LX, 1100],
    anim: (t) => ({ y: 600 * (1 - EASES.back(lin(t, tLions - 0.3, tLions + 0.15))) }),
  });
  teteFelin(LX, HY, {
    s: 1.6,
    fill: "#e8b04e",
    mane: "#a8622a",
    muzzle: "#f6e3c0",
    nose: "#8a4a3a",
    iris: "#f6d86a",
    roundEars: true,
    mouth: roar,
    eyes: (t) => (roar(t) > 0.3 ? 1 : essai(t) > 0.5 ? 2 : 0),
    show: (t) => t > tLions - 0.3,
    anim: (t) => ({
      y:
        600 * (1 - EASES.back(lin(t, tLions - 0.3, tLions + 0.15))) +
        5 * Math.sin(t * 1.6) -
        26 * roar(t),
      r: 3 * Math.sin(t * 1.1) + 5 * Math.sin(t * 3) * essai(t),
      s: 1 + 0.06 * roar(t),
    }),
  });
  P({
    pts: [
      [TX - 230, 1100],
      [TX - 180, 770],
      [TX, 700],
      [TX + 180, 770],
      [TX + 230, 1100],
    ],
    smooth: true,
    fill: "#f2812e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    show: (t) => t > tTigre - 0.4,
    pivot: [TX, 1100],
    anim: (t) => ({ y: 600 * (1 - EASES.back(lin(t, tTigre - 0.4, tTigre))) }),
    over: (w, h) =>
      [0.2, 0.36, 0.64, 0.8]
        .map(
          (a, k) =>
            `<path d="M${w * a} ${h * 0.3}l${(k < 2 ? 1 : -1) * w * 0.08} ${h * 0.12}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  teteFelin(TX, HY + 10, {
    s: 1.5,
    fill: "#f2812e",
    muzzle: "#fbf8f0",
    nose: "#d9486e",
    iris: "#f6d86a",
    roundEars: true,
    stripes: true,
    mouth: roar,
    eyes: (t) => (roar(t) > 0.3 ? 1 : essai(t) > 0.5 ? 2 : 0),
    show: (t) => t > tTigre - 0.4,
    anim: (t) => ({
      y:
        600 * (1 - EASES.back(lin(t, tTigre - 0.4, tTigre))) +
        5 * Math.sin(t * 1.5 + 2) -
        26 * roar(t),
      r: -3 * Math.sin(t * 1.2) - 5 * Math.sin(t * 3) * essai(t),
      s: 1 + 0.06 * roar(t),
    }),
  });
  // les herbes et les feuilles, devant
  for (let i = 0; i < 12; i++)
    P({
      pts: [
        [80 + i * 76, 1100],
        [96 + i * 76 + (i % 3) * 14, 800 - (i % 4) * 40],
        [140 + i * 76, 1100],
      ],
      fill: i % 2 ? "#c9922a" : "#e0b04a",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      pivot: [110 + i * 76, 1100],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.4 + i) + 8 * roar(t) * (i % 2 ? 1 : -1) }),
    });
  for (let i = 0; i < 8; i++)
    P({
      pts: blob(1020 + i * 120, 1010 - (i % 3) * 30, 110, 150, 9, i + 3, 0.12),
      smooth: true,
      fill: i % 2 ? "#2f7a55" : "#58a868",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [1020 + i * 120, 1100],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.3 + i) + 8 * roar(t) * (i % 2 ? 1 : -1) }),
    });
  // « ROAAR ! »
  onomato("ROAAR !", tRugir - 0.1, 620, 60, { size: 150, dur: 1.1 });
  // « mais pas ronronner » : ils essaient… rien
  letters("RON RON", 640, 90, {
    size: 100,
    tin: tRonronner - 0.1,
    tout: Q0 - 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  verdict(1330, 150, false, {
    r: 70,
    tin: tRonronner + 0.3,
    tout: Q0 - 0.1,
    layer: "fixed",
    jmp: 0,
  });
  label(110, 930, "ils rugissent… mais ne ronronnent pas", {
    tin: tRugir + 0.5,
    tout: Q0 - 0.15,
    fs: 56,
  });
}
{
  const S = set("Q", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const Q0 = cue("d-2", "guépard") - 0.5,
    tGuepard = cue("d-2", "guépard"),
    tContraire = cue("d-2", "contraire"),
    tRugit = cue("d-2", "rugit"),
    tMais = cue("d-2", "mais", 1),
    tRonronne = cue("d-2", "ronronne", 1),
    tEnorme = cue("d-2", "énorme"),
    tMatou = cue("d-2", "matou"),
    Z0 = T("z"),
    tVeux = cue("z-1", "veux"),
    tMeme = cue("z-1", "même"),
    ZA = cue("z-1", "regarde") - 0.35;
  const GX = 900,
    GY = 760,
    GS = 1.7;
  const ron = (t) => E(t, tRonronne - 0.25, tRonronne + 0.15),
    essai = (t) =>
      EASES.back(lin(t, tRugit - 0.2, tRugit + 0.05)) * (1 - E(t, tRugit + 0.5, tRugit + 0.75)); // il essaie de rugir : un tout petit cri
  sfx(Q0 + 0.1, "whoosh", 0.3);
  sfx(tRugit, "chatons", 0.35);
  sfx(tRonronne - 0.2, "ronron", 0.6);
  sfx(tMatou, "pop", 0.45);
  sfx(Z0 + 0.5, "ronron", 0.35);
  sfx(tMeme, "chime", 0.4);
  const base = camKeys([
    [Q0, { x: 900, y: 560, z: 1.0 }, "hold"],
    [tContraire, { x: 890, y: 556, z: 1.08 }, "lin"],
    [tRugit - 0.2, { x: GX - 210, y: GY - 330, z: 1.8 }],
    [tMais, { x: GX - 206, y: GY - 326, z: 1.88 }, "lin"],
    [tRonronne + 0.3, { x: 900, y: 540, z: 1.2 }],
    [tEnorme, { x: 906, y: 544, z: 1.25 }, "lin"],
    [tMatou, { x: 1120, y: 600, z: 1.0 }],
    [Z0, { x: 1130, y: 604, z: 1.04 }, "lin"],
    [tVeux, { x: 1140, y: 610, z: 1.1 }, "lin"],
    [tMeme, { x: 1480, y: 760, z: 1.9 }],
    [ZA, { x: 1486, y: 756, z: 2.0 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = ron(t);
    return k
      ? { x: c.x + 1.8 * k * Math.sin(t * 47), y: c.y + 1.3 * k * Math.sin(t * 41 + 1), z: c.z }
      : c;
  };
  // --- la savane, en plein jour ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3400, 2100),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  cloud(300, 110, 380, { layer: "board" });
  cloud(1400, 60, 320, { layer: "board" });
  P({
    layer: "board",
    pts: curveStrip(
      [
        [1700, 820],
        [1680, 560],
        [1730, 400],
      ],
      34,
    ),
    fill: "#6d4a2a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: blob(1720, 360, 300, 80, 12, 4, 0.2),
    smooth: true,
    fill: "#7a8a3a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.1) }),
  });
  P({
    pts: band(-700, 2700, 700, 1700, 5, 14, 90),
    fill: "#e0b04a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // son rocher
  P({
    pts: blob(GX + 60, GY + 70, 560, 120, 12, 7, 0.12),
    smooth: true,
    fill: "#b8a48a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    res: 1,
  });
  // les ondes du ronron
  ondes(GX - 520, GY - 330, {
    dir: 180,
    r0: 40,
    r1: 230,
    w: 13,
    amp: ron,
    show: (t) => t > tRonronne - 0.3,
  });
  ondes(GX + 620, GY - 200, {
    dir: 0,
    r0: 40,
    r1: 230,
    w: 13,
    amp: ron,
    show: (t) => t > tRonronne - 0.3,
  });
  // --- le guépard ---
  chat(GX, GY, {
    s: GS,
    pose: "couche",
    fill: "#eab858",
    body: "#e3aa4c",
    dark: "#c9923a",
    muzzle: "#fbf0d8",
    nose: "#3a2a20",
    iris: "#f2a134",
    roundEars: true,
    spots: true,
    bodySpots: true,
    mouth: (t) => 0.5 * essai(t),
    eyes: (t) => (ron(t) > 0.5 ? 1 : essai(t) > 0.3 ? 2 : 0),
    anim: (t) => ({ x: 2.6 * Math.sin(t * 52) * ron(t), sy: 1 + 0.015 * Math.sin(t * 1.8) }),
    head: (t) => ({ r: 3 * Math.sin(t * 0.9) - 8 * essai(t), y: -10 * essai(t) }),
    tail: (t) => 5 * Math.sin(t * 1.2) + 10 * Math.sin(t * 6) * essai(t),
  });
  // il essaie de rugir : « piou ? »
  letters("PIOU ?", 1060, 150, {
    size: 84,
    tin: tRugit + 0.05,
    tout: tMais + 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  // « RON RON », en très gros
  letters("RON RON", 560, 70, {
    size: 150,
    tin: tRonronne - 0.1,
    tout: tMatou - 0.2,
    layer: "fixed",
    jmp: 0,
    snd: false,
    anim: (t, s, i) => ({ y: 7 * Math.sin(t * 34 + i), r: 3 * Math.sin(t * 30 + i * 2) }),
  });
  // --- le chat de la maison, à côté : tout petit ---
  ondes(1640, 730, { dir: 0, r0: 16, r1: 80, n: 2, w: 7, show: (t) => t > tMatou && t < tVeux });
  chat(1500, GY + 110, {
    s: 0.5,
    fill: POIL,
    body: POIL2,
    show: (t) => t > tMatou - 0.4,
    eyes: (t) => (t > tVeux - 0.1 ? 2 : 1),
    anim: (t) => ({
      x:
        700 * (1 - EASES.out(lin(t, tMatou - 0.4, tMatou + 0.1))) +
        (t < tVeux ? 1.5 * Math.sin(t * 52) : 0),
      y: -30 * Math.max(0, wob(t, tMeme, 3, 5)),
    }),
    head: (t) => ({ r: t > tVeux ? -14 * E(t, tVeux, tVeux + 0.3) : 0 }),
    tail: (t) => (t > tVeux ? 22 * Math.sin(t * 8) : 8 * Math.sin(t * 2)),
  });
  letters("?!", 1640, 300, {
    size: 110,
    tin: tMeme + 0.1,
    tout: ZA,
    layer: "fixed",
    jmp: 0,
    snd: false,
    shift: 1,
  });
  // les herbes, devant
  for (let i = 0; i < 14; i++)
    P({
      layer: "front",
      pts: [
        [-100 + i * 160, 1160],
        [-80 + i * 160 + (i % 3) * 16, 900 - (i % 4) * 36],
        [-30 + i * 160, 1160],
      ],
      fill: i % 2 ? "#c9922a" : "#d9a23a",
      stock: "kraft",
      lift: 6,
      jmp: 0,
      pivot: [-60 + i * 160, 1160],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.4 + i) }),
    });
  label(110, 930, "le guépard : il ne rugit pas, il ronronne !", {
    tin: tRonronne + 0.4,
    tout: Z0 + 0.2,
    fs: 54,
  });
}
