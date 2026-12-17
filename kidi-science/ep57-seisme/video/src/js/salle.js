/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la salle à manger. La gelée qui tremble (l'accroche), les doigts qui claquent, le tapis qui se plisse,
//           le bon réflexe (sous la table, loin des fenêtres) et la fin (la toile d'araignée sous la table).
const boucle = (v, w) => ((v % w) + w) % w;
const cadre = (x, y, w, h, r, th) => {
  const c = rrect(x, y, w, h, r, 5);
  return strip(c.concat([c[0], c[1]]), th);
};
// les instants où l'on change de décor
const COUPE = {
  B1: T("b"),
  A2: cue("c-2") - 0.25,
  D1: cue("c-3") - 0.3,
  A3: cue("c-5") - 0.25,
  D2: cue("c-5", "C'est") - 0.3,
  E1: cue("d-2") - 0.3,
  D3: cue("d-2", "sol") - 0.6,
  F1: cue("d-3") - 0.3,
  B2: cue("e-2", "Mais") - 0.35,
  G1: cue("e-2", "Là-bas") - 0.35,
  A4: cue("e-3") - 0.3,
};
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
  const tGelee = cue("a-1", "gelée"),
    tTremble = cue("a-1", "tremble"),
    tTouche = cue("a-1", "touche"),
    tNormal = cue("a-1", "Normal"),
    tMou = cue("a-1", "mou"),
    tMais = cue("a-1", "Mais"),
    tSol = cue("a-1", "sol"),
    tDur = cue("a-1", "dur"),
    tAlors = cue("a-1", "Alors"),
    tPq = cue("a-1", "pourquoi"),
    tTremble2 = cue("a-1", "tremble", 1),
    G0 = T("g"),
    tClaquer = cue("c-2", "claquer"),
    tAppuies = cue("c-2", "appuies"),
    tCoinces = cue("c-2", "coincés"),
    tRien = cue("c-2", "rien"),
    tCoup = cue("c-2", "coup"),
    tClac = cue("c-2", "Clac"),
    tPlisse = cue("c-5", "plisse"),
    tTapis = cue("c-5", "tapis"),
    tTrembleE = cue("e-3", "tremble"),
    tReflexe = cue("e-3", "réflexe"),
    tGlisse = cue("e-3", "glisse"),
    tTable = cue("e-3", "table"),
    tFenetres = cue("e-3", "fenêtres"),
    tArrete = cue("e-3", "arrête"),
    Z0 = T("z"),
    tOeuf = cue("z-1", "œuf"),
    tClaque = cue("z-1", "claque"),
    tOh = cue("z-1", "Oh"),
    tRegarde = cue("z-1", "regarde"),
    tAraignee = cue("z-1", "araignée"),
    tToile = cue("z-1", "toile"),
    tComment = cue("z-1", "comment"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const FY = 870,
    JX = 1090, // la gelée
    JY = 574,
    HX = 620, // la main qui claque des doigts
    HY = 470;
  // --- ça tremble : à la fin de l'accroche, puis pendant « le bon réflexe » ---
  const force = (t) =>
    t < G0 + 1
      ? E(t, tPq - 0.1, tPq + 0.5)
      : t > COUPE.A4 - 1
        ? E(t, COUPE.A4 + 0.2, tTrembleE + 0.2) * (1 - E(t, tArrete - 0.5, tArrete + 0.35))
        : 0;
  const secousse = (t) => force(t) * Math.sin(t * 37);
  // les petits coups donnés à l'assiette
  const coups = [tGelee - 0.5, tTremble - 0.25, tTouche + 0.1, tMou - 0.35];
  const mou = (t) => {
    let v = 0;
    for (const c of coups) v += wob(t, c, 3.1, 2.4);
    return clamp(v, -1.2, 1.2) + 0.8 * force(t) * Math.sin(t * 13);
  };
  const quakes = [];
  for (let t = tPq; t < G0 + 0.2; t += 0.28) quakes.push([t, 0.4]);
  for (let t = COUPE.A4 + 0.3; t < tArrete; t += 0.28) quakes.push([t, 0.45]);
  S.jump = jumpAt([[tDur + 0.12, 0.5], [tClac, 0.7], ...quakes]);
  S.ones = (t) =>
    force(t) > 0.1 ||
    (t > tSol - 0.2 && t < tDur + 0.6) ||
    (t > tClac - 0.15 && t < tClac + 0.6) ||
    (t > tGlisse - 0.2 && t < tTable + 0.4);
  for (const c of coups) sfx(c, "tic", 0.4);
  sfx(tDur + 0.1, "pop-gros", 0.35);
  sfx(tPq - 0.1, "seisme", 0.5);
  sfx(tTremble2, "pop", 0.4);
  sfx(tAppuies, "tic", 0.35);
  sfx(tClac - 0.03, "claquement", 0.8);
  sfx(tPlisse - 0.3, "whoosh", 0.3);
  sfx(COUPE.A4 + 0.15, "seisme", 0.5);
  sfx(tGlisse, "whoosh", 0.35);
  sfx(tFenetres, "pop", 0.4);
  sfx(tArrete + 0.3, "chime", 0.35);
  sfx(tOeuf, "pop", 0.4);
  sfx(tClaque, "pop", 0.4);
  sfx(tAraignee - 0.2, "chime", 0.25);
  sfx(tComment + 0.5, "pop", 0.4);
  S.cam = camKeys([
    [0, { x: JX + 30, y: 500, z: 1.75 }],
    [tNormal - 0.3, { x: JX + 20, y: 496, z: 1.92 }, "lin"],
    [tNormal + 0.5, { x: JX - 150, y: 520, z: 1.34 }],
    [tMais - 0.1, { x: JX - 156, y: 522, z: 1.4 }, "lin"],
    [tSol + 0.1, { x: 700, y: 760, z: 1.55 }],
    [tAlors - 0.2, { x: 706, y: 756, z: 1.62 }, "lin"],
    [tAlors + 0.7, { x: 1010, y: 540, z: 1.0 }],
    [G0, { x: 1010, y: 536, z: 1.08 }, "lin"],
    [COUPE.A2, { x: HX + 40, y: HY - 40, z: 1.24 }, "hold"],
    [tAppuies, { x: HX + 30, y: HY - 44, z: 1.34 }, "lin"],
    [tCoinces + 0.3, { x: HX - 60, y: HY - 110, z: 1.9 }],
    [tClac - 0.12, { x: HX - 64, y: HY - 112, z: 2.02 }, "lin"],
    [tClac + 0.12, { x: HX + 20, y: HY - 20, z: 1.22 }, "out"],
    [COUPE.D1, { x: HX + 24, y: HY - 22, z: 1.28 }, "lin"],
    [COUPE.A3, { x: 600, y: 760, z: 1.5 }, "hold"],
    [COUPE.D2, { x: 640, y: 750, z: 1.7 }, "lin"],
    [COUPE.A4, { x: 1010, y: 540, z: 1.0 }, "hold"],
    [tReflexe, { x: 1010, y: 544, z: 1.06 }, "lin"],
    [tGlisse + 0.5, { x: 1120, y: 660, z: 1.36 }],
    [tFenetres - 0.25, { x: 1124, y: 662, z: 1.4 }, "lin"],
    [tFenetres + 0.3, { x: 800, y: 520, z: 1.06 }],
    [tArrete, { x: 804, y: 522, z: 1.1 }, "lin"],
    [tArrete + 0.7, { x: 1100, y: 620, z: 1.3 }],
    [tOh, { x: 1104, y: 616, z: 1.36 }, "lin"],
    [tRegarde + 0.5, { x: 1380, y: 740, z: 2.0 }],
    [tComment, { x: 1384, y: 738, z: 2.12 }, "lin"],
    [tProch + 0.2, { x: 1250, y: 640, z: 1.3 }],
    [END, { x: 1250, y: 636, z: 1.36 }, "lin"],
  ]);
  // --- le mur, le plancher ---
  P({
    layer: "board",
    pts: rect(-800, -500, 3600, 1380),
    fill: "#f7e2b0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 0.55),
  });
  lueur(1160, 420, 900, 620, "#fff6cf", { layer: "board", a: 0.6 });
  lueur(320, 330, 620, 520, "#ffffff", { layer: "board", a: 0.45 });
  P({
    pts: rect(-800, FY - 150, 3600, 154),
    fill: "#8fc3b0",
    stock: "fine",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    over: (w, h) => `<rect width="${w}" height="14" fill="#fbf6ea"/>`,
  });
  P({
    pts: rect(-800, FY, 3600, 800),
    fill: "#c99a62",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-planches", 1),
  });
  P({
    pts: rect(-800, FY - 22, 3600, 26),
    fill: "#fbf6ea",
    stock: "fine",
    lift: 4,
    pad: 0,
    jmp: 0,
  });
  // --- la fenêtre et ses rideaux ---
  {
    const fx = 150,
      fy = 130,
      fw = 400,
      fh = 370;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#a9daf2",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0.2,
    });
    const box = clipbox(fx, fy, fw, fh);
    cloud(fx + 90, fy + 100, 160, { into: box, drift: 12, wrap: 640, lift: 2 });
    P({
      into: box,
      pts: blob(fx + 300, fy + 380, 190, 170, 11, 4, 0.1),
      smooth: true,
      fill: "#5db57f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      into: box,
      pts: [
        [fx + 60, fy + 370],
        [fx + 60, fy + 250],
        [fx + 130, fy + 190],
        [fx + 200, fy + 250],
        [fx + 200, fy + 370],
      ],
      fill: "#fbf1dc",
      stock: "fine",
      lift: 4,
      jmp: 0,
      over: (w, h) => `<path d="M-6 ${h * 0.36}L${w / 2} 0L${w + 6} ${h * 0.36}z" fill="#d9642f"/>`,
    });
    // les vitres qui vibrent
    group(
      {
        pivot: [fx + fw / 2, fy + fh / 2],
        flow: true,
        anim: (t) => ({ x: 3 * secousse(t), r: 0.5 * secousse(t + 0.2) }),
      },
      () => {
        P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#fbf6ea", lift: 7, jmp: 0.3 });
        P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
        P({ pts: rect(fx, fy + fh * 0.5, fw, 16), fill: "#fbf6ea", lift: 5, jmp: 0.3 });
      },
    );
    P({ pts: rect(fx - 30, fy + fh + 6, fw + 60, 28, 4, 2), fill: "#e9dfc8", lift: 9, jmp: 0.3 });
    P({
      pts: rrect(fx - 80, fy - 62, fw + 160, 26, 12),
      fill: "#8a5a32",
      stock: "kraft",
      lift: 8,
      jmp: 0.2,
    });
    for (const d of [-1, 1])
      P({
        pts: [
          [fx + fw / 2 + d * 270, fy - 44],
          [fx + fw / 2 + d * 130, fy - 44],
          [fx + fw / 2 + d * 176, fy + 200],
          [fx + fw / 2 + d * 150, fy + 440],
          [fx + fw / 2 + d * 280, fy + 440],
        ],
        fill: "#e4572e",
        stock: "sugar",
        lift: 10,
        jmp: 0.3,
        pivot: [fx + fw / 2 + d * 200, fy - 44],
        flow: true,
        anim: (t) => ({ r: 1.2 * Math.sin(t * 1.3 + d) + 4 * secousse(t + d) }),
        extra: dots("p-pois", 0.6),
      });
    interdit(fx + fw / 2, fy + fh / 2, 150, { tin: tFenetres, tout: tArrete + 0.5 });
  }
  // --- le cadre au mur et l'étagère ---
  group(
    { pivot: [760, 150], flow: true, anim: (t) => ({ r: 9 * secousse(t * 0.33) + 5 * force(t) }) },
    () => {
      P({
        pts: rect(650, 170, 220, 170, 5, 3),
        fill: "#8fcfc4",
        stock: "fine",
        lift: 4,
        jmp: 0.6,
        over: (w, h) =>
          `<path d="M0 ${h}L${w * 0.3} ${h * 0.4}L${w * 0.5} ${h * 0.66}L${w * 0.7} ${h * 0.3}L${w} ${h}z" fill="#5a8f86"/><path d="M${w * 0.62} ${h * 0.42}L${w * 0.7} ${h * 0.3}L${w * 0.78} ${h * 0.42}l-8 -6l-8 8z" fill="#fdfcf6"/><circle cx="${w * 0.22}" cy="${h * 0.24}" r="16" fill="#ffd84a"/>`,
      });
      P({
        pts: cadre(650, 170, 220, 170, 6, 20),
        fill: "#c98a4a",
        stock: "kraft",
        lift: 7,
        jmp: 0.6,
      });
    },
  );
  pin(760, 158, "world");
  P({ pts: rrect(1580, 330, 330, 24, 8), fill: "#c98a4a", stock: "kraft", lift: 8, jmp: 0.3 });
  for (const [i, x, w, hh, c] of [
    [0, 1600, 60, 96, "#2f6f8f"],
    [1, 1680, 76, 60, "#fbf6ea"],
    [2, 1776, 50, 120, "#d9486e"],
    [3, 1840, 56, 74, "#f2b134"],
  ])
    P({
      pts:
        i === 1 ? oval(x + w / 2, 330 - hh / 2, w / 2, hh / 2, 16) : rrect(x, 330 - hh, w, hh, 10),
      smooth: i === 1,
      fill: c,
      stock: "sugar",
      lift: 5,
      jmp: 1.4,
      pivot: [x + w / 2, 330],
      flow: true,
      anim: (t) => ({ r: 7 * secousse(t + i * 0.3), y: -6 * Math.abs(secousse(t + i)) }),
    });
  // --- la lampe au-dessus de la table ---
  group(
    {
      pivot: [1170, -80],
      flow: true,
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.1) + 11 * force(t) * Math.sin(t * 4.4) }),
    },
    () => {
      P({ pts: rect(1167, -100, 6, 300), fill: INK, lift: 2, jmp: 0 });
      P({
        pts: [
          [1120, 190],
          [1220, 190],
          [1290, 290],
          [1050, 290],
        ],
        fill: "#3a9d6e",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: oval(1170, 292, 50, 22, 14),
        smooth: true,
        fill: "#fff3b8",
        stock: "fine",
        lift: 6,
        jmp: 0,
      });
      lueur(1170, 480, 360, 300, "#fff3b8", { a: 0.5 });
    },
  );
  // --- le tapis (il se plisse quand le nounours le pousse) ---
  const pli = (t) => (t > COUPE.A3 - 1 && t < COUPE.D2 + 1 ? E(t, tPlisse - 0.5, tTapis + 0.5) : 0);
  P({
    pts: rrect(250, FY + 34, 560, 34, 14),
    fill: "#d9486e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [810, FY + 50],
    flow: true,
    anim: (t) => ({ sx: 1 - 0.36 * pli(t) }),
    over: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) => `<rect x="${i * 64 + 20}" width="22" height="${h}" fill="#f6b8c6"/>`,
      ).join(""),
  });
  for (let i = 0; i < 3; i++) {
    const x0 = 520 + i * 92,
      hh = 58 + (i % 2) * 26;
    P({
      pts: [
        [x0, FY + 44],
        [x0 + 8, FY],
        [x0 + 26, FY - hh * 0.8],
        [x0 + 50, FY - hh],
        [x0 + 74, FY - hh * 0.8],
        [x0 + 92, FY],
        [x0 + 100, FY + 44],
      ],
      smooth: true,
      fill: "#d9486e",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      pivot: [x0 + 50, FY + 44],
      flow: true,
      show: (t) => pli(t) > 0.02,
      anim: (t) => ({
        sy: clamp(pli(t) * 1.3 - i * 0.12, 0.02, 1),
        x: -50 * (1 - pli(t)) * (2 - i),
      }),
      over: (w, h) =>
        `<path d="M${w * 0.24} ${h}Q${w * 0.5} ${-h * 0.62} ${w * 0.76} ${h}" stroke="#f6b8c6" stroke-width="14" fill="none"/>`,
    });
  }
  // --- la chaise ---
  P({ pts: rect(640, 420, 30, 450), fill: "#8a5a32", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rect(780, 716, 28, 154), fill: "#8a5a32", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rrect(630, 430, 50, 190, 14), fill: "#c98a4a", stock: "kraft", lift: 6, jmp: 0.2 });
  P({ pts: rrect(628, 696, 196, 30, 10), fill: "#c98a4a", stock: "kraft", lift: 7, jmp: 0.2 });
  // --- la table ---
  P({ pts: rect(864, 630, 40, 242), fill: "#a8743f", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rect(1456, 630, 40, 242), fill: "#a8743f", stock: "kraft", lift: 4, jmp: 0.2 });
  P({ pts: rect(850, 622, 660, 46), fill: "#b9814a", stock: "kraft", lift: 5, jmp: 0.2 });
  // la toile d'araignée, sous la table
  P({
    pts: [
      [1456, 668],
      [1456, 846],
      [1250, 668],
    ],
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    jmp: 0,
    tin: tAraignee - 0.3,
    from: [0, 0, 0],
    snd: false,
    over: (w, h) =>
      [0.14, 0.3, 0.5, 0.74]
        .map(
          (k) =>
            `<path d="M${w} 0L${w - w * Math.cos(k * 1.5708)} ${h * Math.sin(k * 1.5708)}" stroke="#fdfcf6" stroke-width="3"/>`,
        )
        .join("") +
      [0.3, 0.5, 0.7, 0.9]
        .map(
          (k) =>
            `<path d="M${w - w * k} 0Q${w - w * k * 0.72} ${h * k * 0.5} ${w} ${h * k}" stroke="#fdfcf6" stroke-width="3" fill="none"/>`,
        )
        .join(""),
  });
  group(
    {
      pivot: [1370, 668],
      flow: true,
      show: (t) => t > tToile - 0.2,
      anim: (t) => ({
        y: 100 * EASES.out(lin(t, tToile - 0.2, tToile + 0.7)) + 8 * Math.sin(t * 2.2),
        r: 5 * Math.sin(t * 1.6),
      }),
    },
    () => {
      P({
        pts: rect(1368.5, 500, 3, 190),
        fill: "#fdfcf6",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
      });
      for (const d of [-1, 1])
        for (let k = 0; k < 4; k++)
          P({
            pts: strip(
              [
                [1370, 700],
                [1370 + d * 26, 690 + k * 8],
                [1370 + d * 40, 708 + k * 10],
              ],
              4,
            ),
            fill: INK,
            lift: 0,
            rim: false,
            jmp: 0,
            pivot: [1370, 700],
            flow: true,
            anim: (t) => ({ r: d * 5 * Math.sin(t * 6 + k) }),
          });
      P({
        pts: oval(1370, 704, 20, 22, 14),
        smooth: true,
        fill: "#3d3a36",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2 - 7}" cy="${h * 0.62}" r="5.5" fill="#fff"/><circle cx="${w / 2 + 7}" cy="${h * 0.62}" r="5.5" fill="#fff"/><circle cx="${w / 2 - 7}" cy="${h * 0.66}" r="2.4" fill="${INK}"/><circle cx="${w / 2 + 7}" cy="${h * 0.66}" r="2.4" fill="${INK}"/>`,
      });
    },
  );
  // --- le nounours : sur sa chaise, puis par terre, puis sous la table ---
  const ours = (t) => {
    // la chaise → le sol (accroche) ; la chaise → sous la table (le bon réflexe)
    if (t < G0 + 1) {
      const u = lin(t, tSol - 0.15, tSol + 0.35),
        v = lin(t, tDur - 0.25, tDur + 0.12);
      return {
        x: -150 * u,
        y: 176 * u * u - 90 * Math.sin(Math.PI * u) - 110 * Math.sin(Math.PI * v),
        r: -8 * Math.sin(Math.PI * u),
      };
    }
    if (t > COUPE.A3 - 1 && t < COUPE.D2 + 1)
      return { x: -424 + 160 * E(t, tPlisse - 0.5, tTapis + 0.5), y: 176 };
    if (t > COUPE.A4 - 1) {
      const u = E(t, tGlisse - 0.1, tTable + 0.1);
      return {
        x: 440 * u + 3 * secousse(t),
        y: 176 * u - 60 * Math.sin(Math.PI * u),
        r: 6 * Math.sin(Math.PI * u),
        s: 1 - 0.14 * u,
      };
    }
    return {};
  };
  nounours(726, 696, {
    s: 0.92,
    res: 2,
    anim: ours,
    peur: (t) => force(t) > 0.15,
    bras: (t) =>
      t > COUPE.A3 - 1 && t < COUPE.D2 + 1
        ? 84
        : t > tArrete + 0.3 && t < Z0 + 1.2
          ? 140
          : force(t) > 0.15
            ? 110 + 20 * Math.sin(t * 15)
            : 12 + 60 * (wob(t, tDur + 0.1, 2, 3) > 0.2 ? 1 : 0),
  });
  // le tablier de la table, par-dessus le nounours quand il est dessous
  P({
    pts: rrect(820, 590, 720, 40, 10),
    fill: "#d9a05a",
    stock: "kraft",
    lift: 9,
    jmp: 0.2,
    extra: dots("p-planches", 0.6),
  });
  // --- sur la table : la gelée, le verre, la cuillère ---
  P({
    pts: rrect(JX - 150, JY, 300, 18, 9),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 5,
    jmp: 0.8,
    flow: true,
    anim: (t) => ({ y: -3 * Math.abs(secousse(t)) }),
  });
  group(
    {
      pivot: [JX, JY],
      flow: true,
      anim: (t) => ({ r: 7 * mou(t), sx: 1 + 0.05 * mou(t + 0.08), sy: 1 - 0.05 * mou(t + 0.08) }),
    },
    () => {
      P({
        pts: [
          [JX - 112, JY],
          [JX - 104, JY - 96],
          [JX - 64, JY - 150],
          [JX, JY - 168],
          [JX + 64, JY - 150],
          [JX + 104, JY - 96],
          [JX + 112, JY],
        ],
        smooth: true,
        fill: "#e4435a",
        stock: "sugar",
        alpha: 0.93,
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w * 0.33}" cy="${h * 0.3}" rx="22" ry="34" fill="#fff" opacity=".45" transform="rotate(24 ${w * 0.33} ${h * 0.3})"/>` +
          [0.2, 0.36, 0.5, 0.64, 0.8]
            .map(
              (k) =>
                `<path d="M${w * k} ${h}Q${w * (0.5 + (k - 0.5) * 0.7)} ${h * 0.4} ${w * 0.5} ${h * 0.1}" stroke="#c22f48" stroke-width="5" fill="none" opacity=".6"/>`,
            )
            .join(""),
      });
      // la partie haute bouge un peu plus
      P({
        pts: oval(JX, JY - 172, 34, 24, 14),
        smooth: true,
        fill: "#fdfcf6",
        stock: "fine",
        lift: 5,
        jmp: 0,
        pivot: [JX, JY - 150],
        flow: true,
        anim: (t) => ({ r: 9 * mou(t - 0.05), x: 8 * mou(t - 0.05) }),
      });
      P({
        pts: oval(JX + 4, JY - 196, 15, 15, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        pivot: [JX, JY - 150],
        flow: true,
        anim: (t) => ({ r: 12 * mou(t - 0.08), x: 12 * mou(t - 0.08) }),
      });
    },
  );
  verre(
    1330,
    470,
    100,
    120,
    (t) => (force(t) > 0.1 ? 2 + Math.round(2 * Math.sin(t * 11)) : 2),
    {},
  );
  P({
    pts: strip(
      [
        [880, 584],
        [960, 580],
      ],
      10,
      16,
    ),
    fill: "#c3cdd2",
    stock: "fine",
    lift: 3,
    jmp: 1.5,
  });
  P({
    pts: oval(970, 578, 24, 12, 12),
    smooth: true,
    fill: "#c3cdd2",
    stock: "fine",
    lift: 3,
    jmp: 1.5,
  });
  // le doigt qui touche l'assiette
  group(
    {
      pivot: [JX + 150, JY + 10],
      flow: true,
      show: (t) => t < tMais + 0.3,
      anim: (t) => {
        let k = 0;
        for (const c of coups) k = Math.max(k, 1 - Math.abs(t - c) / 0.14);
        return { x: 60 - 60 * clamp(k) + 700 * E(t, tMou + 0.3, tMais + 0.2), y: 2 };
      },
    },
    () => {
      P({
        pts: strip(
          [
            [JX + 330, JY - 30],
            [JX + 620, JY + 30],
            [JX + 1100, JY + 200],
          ],
          80,
          100,
        ),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        extra: dots("p-raies", 0.5),
      });
      P({
        pts: rrect(JX + 306, JY - 76, 44, 92, 16),
        fill: "#fbf6ea",
        stock: "fine",
        lift: 10,
        jmp: 0,
      });
      P({
        pts: [
          [JX + 314, JY - 70],
          [JX + 250, JY - 70],
          [JX + 226, JY - 44],
          [JX + 232, JY - 10],
          [JX + 262, JY + 8],
          [JX + 314, JY + 10],
        ],
        smooth: true,
        fill: "#f2c9a0",
        stock: "fine",
        lift: 11,
        jmp: 0,
      });
      P({
        pts: rrect(JX + 150, JY - 22, 100, 30, 15),
        fill: "#f2c9a0",
        stock: "fine",
        lift: 12,
        jmp: 0,
      });
    },
  );
  // --- la main qui claque des doigts (en gros plan, devant le mur) ---
  {
    const appui = (t) => E(t, tAppuies - 0.15, tAppuies + 0.3),
      clac = (t) => EASES.out(lin(t, tClac - 0.03, tClac + 0.07)),
      trem = (t) =>
        appui(t) * (1 - clac(t)) * (0.5 + 1.5 * E(t, tCoinces, tClac)) * Math.sin(t * 41),
      skin = "#f2c9a0",
      b = { jmp: 0, res: 2 };
    group(
      {
        pivot: [HX, HY],
        flow: true,
        show: (t) => t >= COUPE.A2 - 0.4 && t < COUPE.D1 + 0.4,
        anim: (t) => ({
          y: 620 * (1 - EASES.out(lin(t, COUPE.A2 - 0.1, tClaquer - 0.1))) + 1.5 * trem(t),
          r: -3 * wob(t, tClac, 3, 5),
        }),
      },
      () => {
        // un voile clair derrière la main, pour la détacher du décor
        lueur(HX, HY - 40, 560, 470, "#fffaf0", { a: 0.9, mid: 0.7, blend: "normal" });
        // la manche, le poignet
        P({
          ...b,
          pts: strip(
            [
              [HX + 100, HY + 150],
              [HX + 260, HY + 420],
              [HX + 420, HY + 900],
            ],
            190,
            230,
          ),
          fill: "#2f6f8f",
          stock: "sugar",
          lift: 8,
          extra: dots("p-raies", 0.5),
        });
        P({
          ...b,
          pts: strip(
            [
              [HX + 70, HY + 110],
              [HX + 128, HY + 200],
            ],
            200,
          ),
          fill: "#fbf6ea",
          stock: "fine",
          lift: 9,
        });
        // l'index, derrière, qui ne sert à rien
        P({
          ...b,
          pts: strip(
            [
              [HX + 90, HY - 60],
              [HX + 40, HY - 230],
              [HX + 6, HY - 330],
            ],
            70,
            54,
          ),
          fill: "#eab98c",
          stock: "fine",
          lift: 8,
        });
        P({
          ...b,
          pts: oval(HX + 6, HY - 332, 28, 28, 12),
          smooth: true,
          fill: "#eab98c",
          stock: "fine",
          lift: 8,
        });
        // la paume
        P({
          ...b,
          pts: blob(HX + 40, HY + 40, 156, 146, 12, 3, 0.05),
          smooth: true,
          fill: skin,
          stock: "fine",
          lift: 10,
          over: (w, h) =>
            `<path d="M${w * 0.26} ${h * 0.5}q${w * 0.2} ${h * 0.22} ${w * 0.46} ${h * 0.04}" stroke="#c98f6a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
        // l'annulaire et le petit doigt, repliés
        for (let i = 0; i < 2; i++)
          P({
            ...b,
            pts: rrect(HX + 96 + i * 16, HY - 34 + i * 82, 110, 74, 34),
            fill: "#eab98c",
            stock: "fine",
            lift: 11,
            over: (w, h) =>
              `<path d="M${w * 0.24} ${h * 0.2}q-${w * 0.1} ${h * 0.3} 0 ${h * 0.6}" stroke="#c98f6a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
          });
        // le pouce
        for (const k of [0, 1])
          P({
            ...b,
            pts: k
              ? oval(HX - 176, HY - 156, 35, 36, 14)
              : strip(
                  [
                    [HX - 30, HY + 70],
                    [HX - 130, HY - 60],
                    [HX - 176, HY - 152],
                  ],
                  92,
                  68,
                ),
            smooth: !!k,
            fill: skin,
            stock: "fine",
            lift: 12,
            pivot: [HX - 30, HY + 70],
            flow: true,
            anim: (t) => ({ r: -4 * appui(t) + 16 * clac(t) + trem(t) }),
            over: k
              ? (w, h) =>
                  `<ellipse cx="${w * 0.4}" cy="${h * 0.34}" rx="15" ry="12" fill="#fbe3d0"/>`
              : undefined,
          });
        // le majeur : appuyé contre le pouce, puis il part d'un coup et frappe la paume
        group(
          {
            pivot: [HX + 120, HY - 70],
            flow: true,
            anim: (t) => ({
              r: 3 * appui(t) - 62 * clac(t) - trem(t) + 5 * wob(t, tClac + 0.07, 5, 7),
            }),
          },
          () => {
            P({
              ...b,
              pts: strip(
                [
                  [HX + 120, HY - 70],
                  [HX + 36, HY - 192],
                  [HX - 112, HY - 204],
                ],
                74,
                56,
              ),
              fill: skin,
              stock: "fine",
              lift: 13,
              over: (w, h) =>
                `<path d="M${w * 0.6} ${h * 0.14}l${w * 0.05} ${h * 0.2}" stroke="#c98f6a" stroke-width="5" stroke-linecap="round"/>`,
            });
            P({
              ...b,
              pts: oval(HX - 114, HY - 204, 29, 29, 14),
              smooth: true,
              fill: skin,
              stock: "fine",
              lift: 13,
              over: (w, h) =>
                `<ellipse cx="${w * 0.4}" cy="${h * 0.3}" rx="14" ry="10" fill="#fbe3d0"/>`,
            });
          },
        );
        // la pression, là où les doigts se touchent
        lueur(HX - 146, HY - 182, 110, 110, "#ff5a3c", {
          a: 0.9,
          blend: "normal",
          flow: true,
          show: (t) => appui(t) > 0.05 && clac(t) < 0.5,
          anim: (t) => ({
            s: 0.4 + 0.8 * E(t, tAppuies, tClac) + 0.08 * Math.sin(t * 30),
            a: 0.5 + 0.5 * E(t, tCoinces, tClac),
          }),
        });
      },
    );
    ronds(HX - 100, HY - 120, tClac, { fill: "#e4342b", grand: 3.4 });
  }
  // --- les deux images de la fin : l'œuf fêlé, les doigts qui claquent ---
  P({
    pts: oval(960, 330, 84, 106, 18),
    smooth: true,
    fill: "#fbf1dc",
    stock: "fine",
    lift: 10,
    jmp: 0,
    tin: tOeuf,
    tout: tOh + 0.1,
    to: [0, -80, -14],
    snd: false,
    over: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.4}l${w * 0.14} ${h * 0.1}l${w * 0.1} -${h * 0.12}l${w * 0.14} ${h * 0.14}l${w * 0.12} -${h * 0.1}l${w * 0.12} ${h * 0.08}M${w * 0.44} ${h * 0.42}l-${w * 0.04} ${h * 0.2}l${w * 0.1} ${h * 0.12}" stroke="${INK}" stroke-width="5" fill="none" stroke-linejoin="round"/>`,
  });
  letters("CLAC !", 1090, 270, {
    size: 84,
    tin: tClaque,
    tout: tOh + 0.1,
    to: [0, -80, 14],
    n0: 3,
    snd: false,
  });
  letters("?", 1500, 440, { size: 150, tin: tComment + 0.5, n0: 5 });
  letters("?", 1350, 60, { size: 190, tin: tTremble2, tout: G0 + 0.4, n0: 2 });
  onomato("CLAC !", tClac, 900, 170, { size: 150, dur: 1.1 });
  onomato("TOC !", tDur + 0.12, 170, 130, { size: 120, dur: 0.7, k: 1 });
  // --- tout devant, flou ---
  P({
    layer: "front",
    pts: rrect(-420, 930, 520, 500, 40),
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(2140, 1130, 230, 230, 18),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 0,
    jmp: 0,
  });
  label(110, 70, "les doigts appuient… mais restent coincés", {
    tin: tCoinces - 0.25,
    tout: tCoup - 0.1,
  });
  label(110, 70, "sous une table solide, loin des fenêtres", {
    tin: tTable - 0.2,
    tout: Z0 - 0.25,
  });
  label(250, 880, "la prochaine fois : comment l'araignée tisse sa toile ?", {
    tin: tProch,
    fs: 52,
  });
}
