/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le salon. L'accroche (le ballon lâché qui file comme une fusée) et la fin (la fusée-ballon sur sa ficelle… et le chat).
const ROUGE = "#e4372e",
  POUSSEE = "#3a9d6e", // les flèches : ce qui pousse la fusée (vert), ce qui part en arrière (orange)
  GAZ = "#f2812e";
// un ballon de baudruche ; (x, y) = son milieu, l'embout est en bas. o : r, fill, anim, show, layer
function ballon(x, y, o = {}) {
  const r = o.r ?? 90,
    fill = o.fill || ROUGE;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: [
        [x - r * 0.12, y + r * 1.12],
        [x + r * 0.12, y + r * 1.12],
        [x + r * 0.2, y + r * 1.36],
        [x - r * 0.2, y + r * 1.36],
      ],
      fill,
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
    P({
      layer: o.layer,
      pts: [
        [x, y - r * 1.2],
        [x + r * 0.7, y - r * 0.95],
        [x + r, y - r * 0.2],
        [x + r * 0.8, y + r * 0.55],
        [x + r * 0.2, y + r * 1.15],
        [x - r * 0.2, y + r * 1.15],
        [x - r * 0.8, y + r * 0.55],
        [x - r, y - r * 0.2],
        [x - r * 0.7, y - r * 0.95],
      ],
      smooth: true,
      fill,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w * 0.24} ${h * 0.36}q${w * 0.02} ${-h * 0.16} ${w * 0.16} ${-h * 0.2}" stroke="#fff" stroke-width="${r * 0.11}" fill="none" stroke-linecap="round" opacity=".85"/>`,
    });
  });
}
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const tTrois = cue("a-1", "Trois"),
    tDeux = cue("a-1", "deux"),
    tUn = cue("a-1", "un"),
    tGo = cue("a-1", "décollage"),
    tVu = cue("a-1", "vu"),
    tFusee = cue("a-1", "fusée"),
    tFait = cue("a-1", "fait"),
    tVraie = cue("a-1", "vraie"),
    G0 = T("g"),
    Z0 = T("z"),
    tBon = cue("z-1", "Bon"),
    tFicelle = cue("z-1", "ficelle"),
    tPaille = cue("z-1", "paille"),
    tScotch = cue("z-1", "scotch"),
    tBallon = cue("z-1", "ballon"),
    tMa = cue("z-1", "Ma"),
    tSalon = cue("z-1", "salon"),
    t3 = cue("z-1", "Trois"),
    t2 = cue("z-1", "deux"),
    t1 = lineEnd("z-1") - 0.49,
    tPart = lineEnd("z-1") + 0.05,
    tChat = cue("z-2", "chat"),
    tChoc = tPart + 1.15,
    tOups = cue("z-3", "Oups"),
    tPardon = cue("z-3", "Pardon"),
    tPeur = cue("z-3", "peur"),
    tCouleur = cue("z-3", "couleur"),
    tCam = cue("z-3", "caméléon"),
    tDis = cue("z-3", "Dis"),
    tCam2 = cue("z-3", "caméléon", 1),
    Z4 = cue("z-4"),
    tProch = cue("z-4", "prochaine"),
    END = SCHED.total;
  const SOL = 840,
    FY = 330, // la ficelle
    CX = 1590, // le chat, sur la bibliothèque
    CY = 420,
    PX = 960, // l'affiche
    PY = 300;
  // --- le vol fou du ballon lâché ---
  const VOL = curve(
      [
        [700, 520],
        [1000, 260],
        [1500, 200],
        [1700, 480],
        [1300, 700],
        [700, 640],
        [330, 380],
        [600, 170],
        [1100, 330],
        [1330, 560],
        [1240, 730],
      ],
      10,
    ),
    tFin = tFusee - 0.5, // le ballon retombe, tout mou
    vol = (t) => EASES.out(lin(t, tGo, tFin)) * 0.999,
    bpos = (t) => along(VOL, vol(t));
  S.ones = (t) => (t > tGo && t < tFin) || (t > tPart && t < tChoc + 0.6);
  sfx(tTrois, "tic", 0.5);
  sfx(tDeux, "tic", 0.5);
  sfx(tUn, "tic", 0.5);
  sfx(tGo - 0.05, "ballon-pet", 0.55);
  sfx(tFin + 0.15, "pop", 0.4);
  sfx(tVraie, "chime", 0.35);
  sfx(tFicelle, "pop", 0.4);
  sfx(tPaille, "pop", 0.4);
  sfx(tScotch, "pop", 0.4);
  sfx(tBallon, "gonfle", 0.4);
  sfx(t3, "tic", 0.5);
  sfx(t2, "tic", 0.5);
  sfx(t1, "tic", 0.5);
  sfx(tPart, "ballon-pet", 0.5);
  sfx(tChoc, "pop-gros", 0.5);
  sfx(tChoc + 0.05, "miaou", 0.5);
  sfx(tCam, "zap", 0.25);
  const choc = jumpAt([[tChoc, 0.6]]),
    cam = camKeys([
      [0, { x: 760, y: 560, z: 1.35 }],
      [tUn + 0.2, { x: 740, y: 550, z: 1.6 }, "lin"],
      [tGo + 0.25, { x: 960, y: 500, z: 1.0 }, "out"],
      [tFin, { x: 980, y: 510, z: 1.04 }, "lin"],
      [tFin + 0.5, { x: 1200, y: 640, z: 1.5 }],
      [tFait, { x: 1210, y: 640, z: 1.55 }, "lin"],
      [tVraie, { x: PX, y: PY + 10, z: 2.1 }],
      [G0, { x: PX, y: PY, z: 2.3 }, "lin"],
      // la fin : le matériel, puis tout le salon
      [Z0, { x: 900, y: 540, z: 1.05 }, "hold"],
      [tFicelle, { x: 700, y: 520, z: 1.5 }],
      [tBallon + 0.5, { x: 720, y: 516, z: 1.56 }, "lin"],
      [tMa + 0.4, { x: 960, y: 470, z: 1.0 }],
      [t1, { x: 700, y: 440, z: 1.3 }],
      [tPart, { x: 720, y: 430, z: 1.34 }, "lin"],
      [tChoc - 0.1, { x: 1400, y: 420, z: 1.5 }, "lin"],
      [tOups, { x: 1480, y: 400, z: 1.7 }],
      [tPeur, { x: 1540, y: 380, z: 2.1 }],
      [tDis, { x: 1550, y: 376, z: 2.25 }, "lin"],
      [Z4 + 0.5, { x: 960, y: 520, z: 1.0 }],
      [END, { x: 960, y: 510, z: 1.05 }, "lin"],
    ]);
  S.cam = (t) => {
    const c = cam(t);
    return { x: c.x, y: c.y - 30 * choc(t), z: c.z };
  };
  // --- le salon : le mur, le parquet, le canapé, la bibliothèque, l'affiche ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f2d9a8",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 28 },
        (_, k) =>
          `<rect x="${k * 120}" y="0" width="40" height="${h}" fill="#e9c98f" opacity=".5"/>`,
      ).join(""),
  });
  P({ pts: rect(-700, SOL, 3320, 900), fill: "#b8823a", stock: "kraft", lift: 2, jmp: 0, res: 1 });
  P({
    pts: rect(-700, SOL - 24, 3320, 30),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(820, SOL + 120, 520, 70, 26),
    smooth: true,
    fill: "#d9486e",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // le canapé
  P({ pts: rrect(110, 500, 560, 250, 50), fill: "#2f6f8f", stock: "sugar", lift: 4, jmp: 0 });
  P({ pts: rrect(80, 640, 620, 190, 40), fill: "#3d8fb5", stock: "sugar", lift: 6, jmp: 0 });
  [70, 650].forEach((x) =>
    P({ pts: rrect(x, 580, 90, 250, 36), fill: "#2f6f8f", stock: "sugar", lift: 7, jmp: 0 }),
  );
  P({
    pts: rrect(200, 560, 150, 110, 30),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: -8,
  });
  // la bibliothèque (le chat dort dessus)
  P({ pts: rect(1400, CY, 400, SOL - CY, 3, 2), fill: "#8a5a3a", stock: "kraft", lift: 5, jmp: 0 });
  [0, 1, 2].forEach((r) => {
    P({ pts: rect(1424, CY + 26 + r * 136, 352, 112), fill: "#5a3a22", lift: 1, jmp: 0 });
    for (let i = 0; i < 8; i++) {
      const h = 70 + rnd(r * 9 + i) * 36,
        x = 1432 + i * 42;
      P({
        pts: rect(x, CY + 26 + r * 136 + 112 - h, 34, h, i, 2),
        fill: ["#e4572e", "#f2b134", "#2f6f8f", "#3a9d6e", "#d9486e", "#fbf8f0"][(i + r * 2) % 6],
        stock: "sugar",
        lift: 2,
        jmp: 0,
        rot: i === 5 && r === 1 ? 8 : 0,
      });
    }
  });
  // l'affiche de la fusée
  P({
    pts: rect(PX - 150, PY - 210, 300, 420, 4, 3),
    fill: "#16224a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: -2,
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, k) =>
          `<circle cx="${rnd(k) * w}" cy="${rnd(k + 20) * h}" r="${2 + rnd(k + 5) * 3}" fill="#fff"/>`,
      ).join(""),
  });
  fusee(PX, PY - 20, {
    s: 1.15,
    feu: (t) => 0.6 + 0.5 * E(t, tVraie - 0.2, tVraie + 0.2),
    anim: (t) => ({
      r: -2,
      y: -8 * Math.max(0, Math.sin((t - tVraie) * 8)) * E(t, tVraie, tVraie + 0.2),
    }),
  });
  [-1, 1].forEach((d) =>
    P({
      pts: oval(PX + d * 120, PY - 196, 12, 12, 10),
      smooth: true,
      fill: "#e4372e",
      lift: 3,
      jmp: 0,
    }),
  );
  letters("?", PX + 190, PY - 150, {
    size: 130,
    tin: tVraie + 0.1,
    tout: G0 + 0.3,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  // --- l'accroche : la main, le ballon, le compte à rebours ---
  const tenu = (t) => t < tGo;
  group(
    {
      pivot: [700, 900],
      flow: true,
      show: (t) => t < tGo + 0.8,
      anim: (t) => ({
        y:
          500 * (1 - EASES.out(lin(t, 0.1, 0.7))) +
          600 * EASES.in(lin(t, tGo + 0.1, tGo + 0.8)) +
          5 * Math.sin(t * 3),
        r: 2 * Math.sin(t * 2.3),
      }),
    },
    () => {
      P({
        pts: rrect(640, 800, 150, 500, 40),
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        rot: 6,
      });
      P({
        pts: oval(700, 780, 58, 62, 18),
        smooth: true,
        fill: "#f0c8a0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: rrect(650, 716, 46, 70, 20),
        fill: "#f0c8a0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        pivot: [672, 780],
        flow: true,
        anim: (t) => ({ r: -50 * E(t, tGo - 0.05, tGo + 0.1) }),
      });
      P({
        pts: rrect(704, 716, 46, 70, 20),
        fill: "#f0c8a0",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        pivot: [728, 780],
        flow: true,
        anim: (t) => ({ r: 50 * E(t, tGo - 0.05, tGo + 0.1) }),
      });
    },
  );
  // le ballon : tenu (il gigote), puis lâché
  ballon(700, 560, {
    r: 120,
    show: (t) => t < G0 + 0.5,
    anim: (t) => {
      if (tenu(t))
        return {
          y: 500 * (1 - EASES.out(lin(t, 0.1, 0.7))) + 5 * Math.sin(t * 3),
          r: 5 * Math.sin(t * 2.6),
          s: 1 + 0.05 * Math.max(wob(t, tTrois, 4, 6), wob(t, tDeux, 4, 6), wob(t, tUn, 4, 6)),
        };
      const [x, y, a] = bpos(t),
        fini = E(t, tFin, tFin + 0.25);
      return {
        x: x - 700,
        y: y - 560 + 60 * fini,
        r: lerp(a + 90, 100, fini),
        s: lerp(1, 0.34, vol(t)),
        sy: 1 - 0.45 * fini,
      };
    },
  });
  // les petits « prout » d'air derrière lui
  for (let i = 0; i < 22; i++) {
    const u = 0.02 + (i / 22) * 0.96,
      [x, y] = along(VOL, u),
      t0 = tGo + (tFin - tGo) * (1 - Math.cbrt(1 - u)) + 0.03;
    P({
      pts: blob(x, y, 30 - i * 0.7, 24 - i * 0.5, 8, i, 0.25),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.9,
      lift: 1,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.55,
      anim: (t) => ({ s: 0.5 + 1.2 * lin(t, t0, t0 + 0.55), a: 1 - lin(t, t0 + 0.2, t0 + 0.55) }),
    });
  }
  [
    ["3", tTrois, tDeux - 0.1],
    ["2", tDeux, tUn - 0.1],
    ["1", tUn, tGo - 0.05],
  ].forEach(([c, a, b], k) =>
    letters(c, 1010, 200, {
      size: 240,
      tin: a - 0.05,
      tout: b,
      layer: "fixed",
      snd: false,
      jmp: 0,
      shift: k + 1,
    }),
  );
  onomato("PFFFRRT !", tGo + 0.1, 980, 130, { size: 120, dur: 1.0 });
  // --- la fin : la ficelle tendue, la paille, le scotch, le ballon ---
  const fin = (t) => t > Z0 - 0.6;
  // le matériel, présenté un par un au-dessus du canapé
  [
    [
      tFicelle,
      (x, y) =>
        P({
          pts: anneau(x, y, 50, 20),
          fill: "#c9a23a",
          stock: "kraft",
          lift: 5,
          jmp: 0,
          tin: tFicelle - 0.15,
          tout: tMa + 0.1,
          from: [0, 80, 20],
        }),
    ],
    [
      tPaille,
      (x, y) =>
        P({
          pts: rect(x - 90, y - 12, 180, 24),
          fill: "#d9486e",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          rot: -18,
          pivot: [x, y],
          tin: tPaille - 0.15,
          tout: tMa + 0.15,
          from: [0, 80, 20],
          extra: (w, h) =>
            Array.from(
              { length: 5 },
              (_, k) =>
                `<rect x="${k * 40 + 10}" y="0" width="16" height="${h}" fill="#fff" opacity=".8"/>`,
            ).join(""),
        }),
    ],
    [
      tScotch,
      (x, y) =>
        P({
          pts: anneau(x, y, 44, 34),
          fill: "#ead9a6",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          tin: tScotch - 0.15,
          tout: tMa + 0.2,
          from: [0, 80, 20],
        }),
    ],
  ].forEach(([, f], k) => f(430 + k * 190, 420));
  ballon(1010, 390, {
    r: 76,
    show: (t) => t > tBallon - 0.3 && t < tMa + 0.25,
    anim: (t) => ({
      s: EASES.back(lin(t, tBallon - 0.3, tBallon + 0.3)) * (1 + 0.04 * Math.sin(t * 9)),
      r: 4 * Math.sin(t * 3),
    }),
  });
  // la ficelle tendue d'un bout à l'autre du salon
  P({
    pts: strip(
      [
        [-600, FY - 12],
        [300, FY - 2],
        [960, FY + 6],
        [1600, FY - 2],
        [2500, FY - 12],
      ],
      7,
    ),
    fill: "#c9a23a",
    lift: 1,
    jmp: 0,
    res: 1,
    pivot: [960, FY],
    flow: true,
    show: (t) => t > tMa + 0.1,
    anim: (t) => ({
      sy: 1 + 3 * wob(t, tChoc, 5, 5),
      y: -600 * (1 - EASES.out(lin(t, tMa + 0.1, tMa + 0.5))),
    }),
  });
  // la fusée-ballon : la paille glisse sur la ficelle, le ballon est scotché dessous
  const bx = (t) =>
      lerp(330, CX - 150, EASES.in(lin(t, tPart, tChoc)) * 0.6 + 0.4 * lin(t, tPart, tChoc)),
    degonfle = (t) => lerp(1, 0.42, lin(t, tPart, tChoc + 0.2));
  group(
    {
      pivot: [330, FY],
      flow: true,
      show: (t) => t > tMa + 0.3,
      anim: (t) => ({
        x: bx(t) - 330 - 80 * Math.max(0, wob(t, tChoc, 2.5, 4)),
        y:
          -600 * (1 - EASES.out(lin(t, tMa + 0.3, tMa + 0.7))) +
          3 * Math.sin(t * 7) * (t < tPart ? 1 : 0),
        r: 2 * Math.sin(t * 5) * (t < tPart ? 1 : 0),
      }),
    },
    () => {
      P({
        pts: rect(240, FY - 12, 180, 24),
        fill: "#d9486e",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        extra: (w, h) =>
          Array.from(
            { length: 5 },
            (_, k) =>
              `<rect x="${k * 40 + 10}" y="0" width="16" height="${h}" fill="#fff" opacity=".8"/>`,
          ).join(""),
      });
      // le ballon, couché : l'embout vers la gauche
      group(
        {
          pivot: [330, FY + 30],
          flow: true,
          anim: (t) => ({
            s: degonfle(t),
            r: 3 * Math.sin(t * 40) * (t > tPart && t < tChoc ? 1 : 0),
          }),
        },
        () => {
          ballon(330, FY + 110, { r: 84, anim: () => ({ r: 90 }) });
        },
      );
      [290, 370].forEach((x) =>
        P({
          pts: rect(x - 16, FY - 22, 32, 64, x, 2),
          fill: "#ead9a6",
          alpha: 0.9,
          lift: 4,
          jmp: 0,
        }),
      );
    },
  );
  for (let i = 0; i < 12; i++) {
    const t0 = tPart + 0.05 + i * 0.09;
    P({
      pts: blob(0, 0, 30, 24, 8, i, 0.25),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.9,
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.5 && t0 < tChoc,
      anim: (t) => ({
        x: bx(t0) - 130,
        y: FY + 100 + 20 * Math.sin(i),
        s: 0.5 + 1.3 * lin(t, t0, t0 + 0.5),
        a: 1 - lin(t, t0 + 0.2, t0 + 0.5),
      }),
    });
  }
  [
    ["3", t3, t2 - 0.1],
    ["2", t2, t1 - 0.1],
    ["1", t1, tPart],
  ].forEach(([c, a, b], k) =>
    letters(c, 1300, 520, {
      size: 220,
      tin: a - 0.05,
      tout: b,
      layer: "fixed",
      snd: false,
      jmp: 0,
      shift: k + 1,
    }),
  );
  // --- le chat : il dort… puis il a très peur, et il change de couleur ---
  const saut = (t) => ({
    y:
      -190 * Math.sin(Math.PI * lin(t, tChoc, tChoc + 0.55)) -
      6 * Math.abs(Math.sin(t * 30)) * (t > tChoc + 0.55 && t < tPeur ? 1 : 0),
    r: 8 * wob(t, tChoc, 4, 5),
    s: 1 + 0.12 * Math.max(0, wob(t, tChoc, 3, 4)),
  });
  chat(CX, CY + 4, {
    s: 0.85,
    fill: "#e8a04a",
    dark: "#b8702a",
    pose: "couche",
    eyes: () => 1,
    tail: (t) => 8 * Math.sin(t * 1.5),
    show: (t) => t < tChoc,
    anim: (t) => ({ sy: 1 + 0.03 * Math.sin(t * 2.2) }),
  });
  [
    [
      "#fbf8f0",
      "#d9d4c8",
      (t) => t >= tChoc && (t < tCam - 0.1 || (t >= tCam + 0.9 && t < tDis - 0.2)),
    ],
    ["#6fbf4a", "#3a8d3e", (t) => t >= tCam - 0.1 && t < tCam + 0.9],
    ["#e8a04a", "#b8702a", (t) => t >= tDis - 0.2],
  ].forEach(([fill, dark, show], k) =>
    chat(CX, CY + 4, {
      s: 0.85,
      fill,
      dark,
      pose: "assis",
      eyes: (t) => (k === 2 && t > Z4 ? 0 : 2),
      earsBack: (t) => (k === 2 ? 1 - E(t, Z4, Z4 + 0.5) : 1),
      tail: (t) => 30 * Math.sin(t * 9) * (k === 2 ? 0.3 : 1),
      show,
      anim: (t) => ({
        ...saut(t),
        s:
          saut(t).s +
          0.1 *
            Math.max(
              0,
              wob(t, tCam - 0.1, 4, 6),
              wob(t, tCam + 0.9, 4, 6),
              wob(t, tDis - 0.2, 4, 6),
            ),
      }),
    }),
  );
  // les poils hérissés
  [0, 1, 2, 3, 4, 5, 6].forEach((k) => {
    const a = (-150 + k * 20) * (Math.PI / 180),
      x = CX + 150 * Math.cos(a),
      y = CY - 150 + 130 * Math.sin(a);
    P({
      pts: strip(
        [
          [x, y],
          [x + 40 * Math.cos(a), y + 40 * Math.sin(a)],
        ],
        9,
        2,
      ),
      fill: INK,
      lift: 2,
      jmp: 0,
      tin: tChoc + 0.05,
      tout: tPardon,
      from: [0, 0, 0],
      snd: false,
    });
  });
  onomato("MIAOU !", tChoc, 760, 110, { size: 130, dur: 1.1 });
  letters("?", 1180, 130, {
    size: 140,
    tin: tCam2 - 0.3,
    tout: Z4 + 0.4,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 2,
  });
  label(150, 60, "La prochaine fois : pourquoi le caméléon change de couleur ?", {
    tin: tProch + 0.2,
    fs: 48,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
