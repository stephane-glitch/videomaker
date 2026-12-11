/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la table de la cuisine. L'accroche (le caméléon posé sur le pull à carreaux, puis sur le coussin rose :
//           il reste vert) et la fin (la langue plus longue que lui, la mouche, et la pizza au micro-ondes).
const VERT = { fill: "#5fb84a", dark: "#3a8d3e" },
  JAUNE = { fill: "#f2d43a", dark: "#c9a23a" },
  ORANGE = { fill: "#f28a2e", dark: "#c2601a" },
  ROUGE = { fill: "#e4472e", dark: "#a82a1a" },
  SOMBRE = { fill: "#4a4238", dark: "#2e2a24", clair: "#8a8070" },
  PALE = { fill: "#e6edc4", dark: "#b9c48f" },
  BRUN = { fill: "#9a6f3e", dark: "#6d4a2a" };
// une mouche : un seul papier posé en (0, 0), c'est `anim` qui la place
function mouche(o = {}) {
  return group({ pivot: [0, 0], anim: o.anim, show: o.show, flow: true }, () => {
    [-1, 1].forEach((d) =>
      P({
        layer: o.layer,
        pts: oval(d * 12, -14, 16, 9, 10),
        smooth: true,
        fill: "#dff0ff",
        alpha: 0.85,
        lift: 1,
        jmp: 0,
        pivot: [0, -6],
        flow: true,
        anim: (t) => ({ r: d * (20 + 30 * Math.sin(t * 70)) }),
      }),
    );
    P({
      layer: o.layer,
      pts: oval(0, 0, 15, 11, 10),
      smooth: true,
      fill: "#2b2b2b",
      lift: 2,
      jmp: 0,
      over: (w, h) => `<circle cx="${w * 0.74}" cy="${h * 0.4}" r="4" fill="#e4372e"/>`,
    });
  });
}
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const tPanne = cue("a-1", "panne"),
    tPose = cue("a-1", "posé"),
    tCarreaux = cue("a-1", "carreaux"),
    tRien1 = cue("a-1", "rien"),
    tSur = cue("a-1", "Sur", 1),
    tRose = cue("a-1", "rose"),
    tRien2 = cue("a-1", "rien", 1),
    tReste = cue("a-1", "reste"),
    tVert = cue("a-1", "vert"),
    tPourquoi = cue("a-1", "Pourquoi"),
    tCouleur = cue("a-1", "couleur"),
    G0 = T("g"),
    Z0 = T("z"),
    tFiche = cue("z-1", "fiche"),
    tOh = cue("z-1", "Oh"),
    tLangue = cue("z-1", "langue"),
    tLongue = cue("z-1", "longue"),
    tLui = cue("z-1", "lui"),
    tGobe = cue("z-1", "gobé"),
    tMouche = cue("z-1", "mouche"),
    tTable = cue("z-1", "table"),
    Z2 = cue("z-2") - 0.25,
    tFaim = cue("z-2", "faim"),
    tRechauffe = cue("z-2", "réchauffe"),
    tPizza = cue("z-2", "pizza"),
    tDis = cue("z-2", "Dis"),
    tMicro = cue("z-2", "micro"),
    Z3 = cue("z-3"),
    tProch = cue("z-3", "prochaine"),
    END = SCHED.total;
  const TY = 700, // le dessus de la table (là où il pose ses pattes)
    PULL = [520, TY - 20],
    COUSSIN = [1400, TY - 60],
    MX = 1380, // le micro-ondes
    MY = 250,
    tTir = tOh - 0.12, // la langue part
    tRentre = tGobe - 0.3, // … et revient avec la mouche
    LMAX = 930;
  // où est le caméléon pendant l'accroche : au milieu, puis sur le pull, puis sur le coussin
  const saut = (t, t0, a, b) => {
      const u = lin(t, t0, t0 + 0.6);
      return [
        lerp(a[0], b[0], EASES.io(u)),
        lerp(a[1], b[1], EASES.io(u)) - 260 * Math.sin(Math.PI * u),
      ];
    },
    MIL = [960, TY],
    cpos = (t) =>
      t > Z0 - 1
        ? PULL
        : t < tPose - 0.2
          ? MIL
          : t < tSur - 0.2
            ? saut(t, tPose - 0.2, MIL, PULL)
            : saut(t, tSur - 0.2, PULL, COUSSIN),
    langue = (t) =>
      t < tTir
        ? 0
        : t < tRentre
          ? LMAX * EASES.out(lin(t, tTir, tTir + 0.14)) * (1 + 0.012 * Math.sin(t * 30))
          : LMAX * (1 - EASES.in(lin(t, tRentre, tRentre + 0.22))),
    // la mouche : elle tourne au-dessus du coussin, puis elle est collée au bout de la langue
    mpos = (t) =>
      t < tTir + 0.13
        ? [
            PULL[0] + 270 + LMAX + 30 * Math.sin(t * 5) * (1 - E(t, tTir - 0.5, tTir + 0.1)),
            PULL[1] -
              120 +
              40 * Math.sin(t * 7.3) * (1 - E(t, tTir - 0.5, tTir + 0.1)) -
              60 * (1 - E(t, tTir - 0.5, tTir + 0.1)),
          ]
        : [PULL[0] + 270 + langue(t), PULL[1] - 120];
  S.ones = (t) => t > tTir - 0.1 && t < tTir + 0.5;
  sfx(tPanne - 0.2, "tic", 0.5);
  sfx(tPose - 0.2, "whoosh", 0.3);
  sfx(tRien1, "pop", 0.4);
  sfx(tSur - 0.2, "whoosh", 0.3);
  sfx(tRien2, "pop", 0.4);
  sfx(tCouleur, "chime", 0.3);
  sfx(Z0 + 0.3, "vibreur", 0.12);
  sfx(tTir, "zap", 0.3);
  sfx(tTir + 0.13, "pop", 0.5);
  sfx(tRentre + 0.2, "plouf", 0.35);
  sfx(tPizza - 0.3, "whoosh", 0.3);
  sfx(tPizza + 0.5, "vibreur", 0.3);
  sfx(tMicro, "chime", 0.35);
  S.cam = camKeys([
    [0, { x: 960, y: 560, z: 1.5 }],
    [tPanne + 0.3, { x: 980, y: 556, z: 1.75 }, "lin"],
    [tPose + 0.4, { x: 620, y: 540, z: 1.3 }],
    [tSur - 0.3, { x: 600, y: 540, z: 1.38 }, "lin"],
    [tSur + 0.4, { x: 1300, y: 520, z: 1.3 }],
    [tReste - 0.2, { x: 1320, y: 516, z: 1.38 }, "lin"],
    [tVert, { x: 1460, y: 500, z: 2.0 }],
    [tPourquoi, { x: 1470, y: 500, z: 2.1 }, "lin"],
    [tCouleur, { x: 1300, y: 500, z: 1.4 }],
    [G0, { x: 1290, y: 500, z: 1.46 }, "lin"],
    // la fin
    [Z0, { x: 640, y: 540, z: 1.5 }, "hold"],
    [tFiche, { x: 660, y: 536, z: 1.6 }, "lin"],
    [tTir - 0.1, { x: 760, y: 530, z: 1.5 }],
    [tTir + 0.3, { x: 1000, y: 540, z: 1.02 }, "out"],
    [tRentre, { x: 1010, y: 540, z: 1.06 }, "lin"],
    [tMouche, { x: 700, y: 530, z: 1.6 }],
    [Z2, { x: 710, y: 526, z: 1.66 }, "lin"],
    [tRechauffe + 0.2, { x: MX - 120, y: MY + 150, z: 1.25 }],
    [tPizza + 0.6, { x: MX - 30, y: MY + 40, z: 1.8 }],
    [tDis + 0.5, { x: MX - 20, y: MY + 36, z: 1.9 }, "lin"],
    [Z3 + 0.6, { x: 960, y: 520, z: 1.0 }],
    [END, { x: 960, y: 510, z: 1.05 }, "lin"],
  ]);
  // --- la cuisine : le mur, le plan de travail, le micro-ondes, la table ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#bfe0dc",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from({ length: 12 }, (_, j) =>
        Array.from(
          { length: 20 },
          (_, i) =>
            `<rect x="${i * 170 + (j % 2) * 85}" y="${j * 170}" width="160" height="160" fill="none" stroke="#fff" stroke-width="5" opacity=".45"/>`,
        ).join(""),
      ).join(""),
  });
  P({
    layer: "board",
    pts: rect(900, MY + 150, 1500, 40, 2, 1),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(930, MY + 190, 1500, 500),
    fill: "#7fb0ac",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // le micro-ondes : la vitre s'allume, le plateau tourne
  const chauffe = (t) => t > tPizza + 0.45;
  P({
    layer: "board",
    pts: rrect(MX - 250, MY - 140, 500, 290, 24),
    fill: "#e9e4d8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rrect(MX - 226, MY - 116, 330, 240, 18),
    fill: "#2b2b2b",
    lift: 1,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rrect(MX - 210, MY - 100, 298, 208, 14),
    fill: "#ffd84a",
    lift: 0,
    jmp: 0,
    flow: true,
    show: chauffe,
    anim: (t) => ({ a: 0.75 + 0.2 * Math.sin(t * 9) }),
  });
  P({
    layer: "board",
    pts: oval(MX - 60, MY + 70, 120, 20, 16),
    smooth: true,
    fill: "#fbf8f0",
    lift: 0,
    jmp: 0,
    show: chauffe,
  });
  P({
    layer: "board",
    pts: [
      [MX - 60, MY - 40],
      [MX + 20, MY + 60],
      [MX - 140, MY + 60],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    pivot: [MX - 60, MY + 60],
    flow: true,
    show: chauffe,
    anim: (t) => ({ sx: Math.cos((t - tPizza) * 2.4) }),
    over: (w, h) =>
      `<circle cx="${w * 0.5}" cy="${h * 0.55}" r="13" fill="#d9482f"/><circle cx="${w * 0.36}" cy="${h * 0.8}" r="11" fill="#d9482f"/><circle cx="${w * 0.66}" cy="${h * 0.82}" r="10" fill="#d9482f"/>`,
  });
  [0, 1, 2].forEach((k) =>
    P({
      layer: "board",
      pts: oval(MX + 176, MY - 80 + k * 56, 20, 20, 12),
      smooth: true,
      fill: k ? "#55514a" : "#3a9d6e",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    }),
  );
  // la part de pizza qui arrive
  P({
    pts: [
      [0, -70],
      [70, 50],
      [-70, 50],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tRechauffe - 0.3 && !chauffe(t),
    anim: (t) => ({
      x: lerp(900, MX - 60, EASES.io(lin(t, tRechauffe - 0.3, tPizza + 0.45))),
      y: lerp(1300, MY + 10, EASES.out(lin(t, tRechauffe - 0.3, tPizza + 0.45))),
      r: 30 * (1 - lin(t, tRechauffe - 0.3, tPizza + 0.45)),
      s: 1.6 - 0.6 * lin(t, tPizza - 0.2, tPizza + 0.45),
    }),
    over: (w, h) =>
      `<circle cx="${w * 0.5}" cy="${h * 0.55}" r="13" fill="#d9482f"/><circle cx="${w * 0.36}" cy="${h * 0.8}" r="11" fill="#d9482f"/><circle cx="${w * 0.66}" cy="${h * 0.82}" r="10" fill="#d9482f"/>`,
  });
  letters("?", MX + 300, MY - 150, {
    size: 130,
    tin: tMicro,
    tout: Z3 + 0.5,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  // la table
  P({
    pts: rect(-700, TY - 30, 3320, 1000),
    fill: "#c89a5e",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(-700, TY - 30, 3320, 22),
    fill: "#a87a4e",
    stock: "kraft",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // le pull à carreaux, bien à plat
  P({
    pts: [
      [250, TY - 26],
      [330, TY - 60],
      [470, TY - 70],
      [520, TY - 46],
      [570, TY - 70],
      [710, TY - 60],
      [790, TY - 26],
      [900, TY + 180],
      [820, TY + 230],
      [740, TY + 110],
      [740, TY + 330],
      [300, TY + 330],
      [300, TY + 110],
      [220, TY + 230],
      [140, TY + 180],
    ],
    fill: "#d9482f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 10 },
        (_, k) =>
          `<rect x="${k * 84 + 20}" y="0" width="26" height="${h}" fill="#2e7d4f" opacity=".8"/><rect x="${k * 84 + 58}" y="0" width="8" height="${h}" fill="#fbf8f0" opacity=".9"/>`,
      ).join("") +
      Array.from(
        { length: 6 },
        (_, k) =>
          `<rect x="0" y="${k * 84 + 30}" width="${w}" height="26" fill="#2e7d4f" opacity=".7"/><rect x="0" y="${k * 84 + 68}" width="${w}" height="8" fill="#fbf8f0" opacity=".9"/>`,
      ).join(""),
  });
  // le coussin rose
  P({
    pts: [
      [1180, TY - 50],
      [1290, TY - 82],
      [1400, TY - 70],
      [1520, TY - 84],
      [1640, TY - 48],
      [1660, TY + 60],
      [1630, TY + 150],
      [1400, TY + 130],
      [1190, TY + 150],
      [1160, TY + 50],
    ],
    smooth: true,
    fill: "#f08aa8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [1400, TY + 100],
    flow: true,
    anim: (t) => ({ sy: 1 - 0.07 * Math.max(0, wob(t, tSur + 0.4, 3, 5)) }),
    over: (w, h) => `<circle cx="${w / 2}" cy="${h * 0.55}" r="14" fill="#d9486e"/>`,
  });
  // --- le caméléon : il reste vert, quoi qu'on fasse ---
  cameleon(960, TY, {
    s: 0.9,
    teintes: [VERT],
    look: (t) =>
      t > Z0
        ? [10, -2 + 3 * Math.sin(t * 7)]
        : [
            10 * Math.sin(t * 1.3),
            6 * Math.cos(t * 1.7) - 8 * E(t, tPanne - 0.3, tPanne) * (1 - E(t, tPose - 0.3, tPose)),
          ],
    langue,
    show: (t) => t < G0 + 0.5 || t > Z0 - 0.6,
    anim: (t) => {
      const [x, y] = cpos(t);
      return {
        x: x - 960,
        y: y - TY,
        r:
          -6 * Math.max(0, wob(t, tPose + 0.4, 3, 5), wob(t, tSur + 0.4, 3, 5)) +
          2 * Math.sin(t * 1.1),
        sy:
          1 -
          0.1 *
            Math.max(
              0,
              wob(t, tPose + 0.4, 3, 6),
              wob(t, tSur + 0.4, 3, 6),
              wob(t, tPanne - 0.15, 4, 7),
              wob(t, tRentre + 0.22, 3, 5),
            ),
      };
    },
  });
  // le doigt qui le tapote : « en panne ? »
  doigt(1010, TY - 240, {
    anim: (t) => ({
      r: 180,
      y:
        -500 * (1 - EASES.out(lin(t, tPanne - 0.7, tPanne - 0.3))) -
        500 * EASES.in(lin(t, tPose - 0.6, tPose - 0.2)) +
        26 *
          Math.abs(Math.sin((t - tPanne + 0.3) * 9)) *
          (t > tPanne - 0.3 && t < tPanne + 0.5 ? 1 : 0),
    }),
    show: (t) => t < tPose,
  });
  letters("RIEN.", 760, 170, {
    size: 120,
    tin: tRien1 - 0.05,
    tout: tSur - 0.1,
    layer: "fixed",
    snd: false,
    jmp: 0,
  });
  letters("RIEN !", 300, 170, {
    size: 120,
    tin: tRien2 - 0.05,
    tout: tReste,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 3,
  });
  letters("?", 1560, 150, {
    size: 170,
    tin: tCouleur - 0.4,
    tout: G0 + 0.2,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 2,
  });
  // --- la fin : la mouche, la langue plus longue que lui ---
  mouche({
    show: (t) => t > Z0 - 0.5 && t < tRentre + 0.2,
    anim: (t) => ({ x: mpos(t)[0], y: mpos(t)[1] }),
  });
  // les deux mesures : le caméléon (vert), sa langue (rose)
  P({
    pts: rect(PULL[0] - 260, TY - 330, 530, 26),
    fill: "#5fb84a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tLongue - 0.3,
    tout: tRentre,
    from: [0, -60, 0],
  });
  P({
    pts: rect(PULL[0] + 270, TY - 250, LMAX, 26),
    fill: "#f08aa8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tLui - 0.35,
    tout: tRentre,
    from: [0, -60, 0],
  });
  onomato("SLURP !", tRentre + 0.2, 1000, 140, { size: 140, dur: 0.9 });
  label(110, 930, "sa langue : plus longue que son corps !", { tin: tLui - 0.1, tout: Z2 - 0.1 });
  label(150, 60, "La prochaine fois : comment marche un micro-ondes ?", {
    tin: tProch + 0.2,
    fs: 52,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
