/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : la mâchoire vue de dessus. Vingt dents de lait, la bouche qui grandit, les trente-deux dents d'adulte,
//           et (plus tard) la dent de six ans qui arrive derrière les autres.
{
  const S = set(
    "B",
    [
      ["board", 0.93],
      ["world", 1],
    ],
    { res: 1.7 },
  );
  const B0 = T("b"),
    tTrois = cue("b-1", "trois"),
    tVingt = cue("b-1", "vingt"),
    tTaille = cue("b-1", "taille"),
    tOn = cue("b-1", "On"),
    tLait = cue("b-1", "lait"),
    tBlanches = cue("b-1", "blanches"),
    B2 = cue("b-2"),
    tDent = cue("b-2", "dent"),
    tGrandit = cue("b-2", "grandit"),
    tTa = cue("b-2", "Ta"),
    tMach = cue("b-2", "mâchoire"),
    tSi = cue("b-2", "si"),
    B3 = cue("b-3"),
    tTrop = cue("b-3", "trop"),
    tBouche = cue("b-3", "bouche"),
    B4 = cue("b-4"),
    tGrandes = cue("b-4", "grandes"),
    tNomb = cue("b-4", "nombreuses"),
    tTrente = cue("b-4", "trente"),
    C0 = T("c"),
    D5 = cue("d-5") - 0.25,
    tFond = cue("d-5", "fond"),
    tGrosse = cue("d-5", "grosse"),
    tPousse = cue("d-5", "poussé"),
    D6 = cue("d-6"),
    tSixAns = cue("d-6", "six"),
    tAdulte = cue("d-6", "d'adulte"),
    tDerriere = cue("d-6", "derrière"),
    tGrandi = cue("d-6", "grandi"),
    E0 = T("e");
  const CX = 1000,
    CY = 290,
    A = 330,
    BV = 440;
  const fin = (t) => t > 60; // la reprise du décor pour la dent de six ans
  const k = (t) =>
    fin(t) ? 1 : 0.72 + 0.28 * E(t, tMach - 0.1, tSi + 0.5) + 0.2 * E(t, tGrandes, tGrandes + 0.8);
  const pt = (th, kk) => [CX + kk * A * Math.cos(th), CY + kk * BV * Math.sin(th)];
  const thB = (i) => lerp(0.07, 0.93, i / 19) * Math.PI,
    thA = (j) => lerp(0.035, 0.965, j / 31) * Math.PI;
  const swap = (j) => tNomb - 0.1 + j * 0.028; // les dents d'adulte arrivent une à une
  S.ones = (t) =>
    (t > tMach - 0.2 && t < tSi + 0.7) ||
    (t > tNomb - 0.2 && t < tTrente + 0.6) ||
    (t > tGrosse - 0.2 && t < tGrosse + 0.6);
  sfx(B0 + 0.45, "tic", 0.4);
  sfx(B0 + 0.95, "tic", 0.4);
  sfx(B0 + 1.45, "tic", 0.4);
  sfx(tVingt - 0.5, "compteur", 0.3);
  sfx(tOn + 0.2, "pop", 0.4);
  sfx(tBlanches, "chime", 0.3);
  sfx(tGrandit - 0.2, "tic", 0.4);
  sfx(tMach, "gonfle", 0.3);
  sfx(tTrop, "pop", 0.35);
  sfx(tNomb - 0.1, "compteur", 0.3);
  sfx(tTrente + 0.2, "chime", 0.35);
  sfx(tFond, "gonfle", 0.25);
  sfx(tGrosse, "pop-gros", 0.35);
  sfx(tSixAns, "chime", 0.3);
  S.cam = camKeys([
    [B0, { x: 960, y: 500, z: 1.35 }],
    [tVingt, { x: 980, y: 500, z: 1.2 }, "out"],
    [tOn, { x: 990, y: 505, z: 1.25 }, "lin"],
    [tLait, { x: 1230, y: 540, z: 1.22 }],
    [B2 - 0.2, { x: 1240, y: 545, z: 1.27 }, "lin"],
    [tDent + 0.2, { x: CX, y: 590, z: 2.3 }],
    [tTa - 0.1, { x: CX, y: 596, z: 2.45 }, "lin"],
    [tMach + 0.3, { x: 900, y: 520, z: 1.06 }],
    [B3 - 0.1, { x: 900, y: 526, z: 1.1 }, "lin"],
    [B3 + 0.6, { x: CX - 170, y: 640, z: 2.0 }],
    [B4, { x: CX - 150, y: 650, z: 2.12 }, "lin"],
    [tGrandes, { x: 930, y: 540, z: 1.0 }],
    [C0, { x: 940, y: 545, z: 1.06 }, "lin"],
    [D5, { x: 940, y: 520, z: 1.1 }, "hold"],
    [tFond + 0.5, { x: CX - 300, y: 300, z: 2.0 }],
    [D6 - 0.1, { x: CX - 306, y: 296, z: 2.12 }, "lin"],
    [tAdulte + 0.6, { x: CX, y: 340, z: 1.35 }],
    [E0, { x: CX, y: 350, z: 1.42 }, "lin"],
  ]);

  // --- le fond : un mur doux, la toise pour mesurer l'âge ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#8fcfc4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.7),
  });
  lueur(1000, 480, 1100, 760, "#ffffff", { layer: "board", a: 0.45 });
  P({
    pts: rect(120, -40, 150, 1160, 3, 3),
    fill: "#fbf3dc",
    stock: "fine",
    lift: 7,
    jmp: 0.2,
    over: (w, h) =>
      Array.from(
        { length: 24 },
        (_, i) =>
          `<path d="M0 ${40 + i * 46}h${i % 3 === 0 ? 56 : 30}" stroke="${INK}" stroke-width="4" opacity=".55"/>`,
      ).join("") +
      [
        ["3 ans", 820],
        ["6 ans", 540],
        ["12 ans", 240],
      ]
        .map(
          ([s, y]) =>
            `<text x="${w - 12}" y="${y + 50}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">${s}</text>`,
        )
        .join(""),
  });
  // le curseur de la toise
  P({
    pts: arrowPts(420, 0, 140, 180, 44),
    fill: "#e4572e",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      y: fin(t)
        ? 546
        : 826 - 280 * E(t, tMach - 0.1, tSi + 0.5) - 300 * E(t, tGrandes, tGrandes + 0.8),
      x: 6 * Math.sin(t * 3),
    }),
  });
  // --- la bouche : la gencive en U, la langue ---
  group({ pivot: [CX, CY], flow: true, anim: (t) => ({ s: k(t) }) }, () => {
    P({
      pts: blob(CX, CY + 150, 480, 520, 30, 2, 0.02),
      smooth: true,
      fill: "#8a2434",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      res: 1.2,
    });
    P({
      pts: blob(CX, CY + 130, 210, 250, 20, 5, 0.03),
      smooth: true,
      fill: "#e8707e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      over: (w, h) =>
        `<path d="M${w / 2} ${h * 0.2}V${h * 0.8}" stroke="#c9566a" stroke-width="8" stroke-linecap="round"/>`,
    });
    const cl = [];
    for (let i = 0; i <= 40; i++) cl.push(pt(lerp(0.04, 0.96, i / 40) * Math.PI, 1));
    P({
      pts: strip(cl, 128),
      smooth: true,
      fill: "#f08a9a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 1.4,
    });
    // là où la mâchoire a grandi : la gencive s'allonge vers le fond
    for (const d of [-1, 1]) {
      const [x, y] = pt(d < 0 ? 0.96 * Math.PI : 0.04 * Math.PI, 1);
      P({
        pts: rrect(x - 64, y - 130, 128, 170, 50),
        fill: "#f6a3b0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        pivot: [x, y + 30],
        flow: true,
        show: (t) => t > tFond - 0.1,
        anim: (t) => ({ sy: 0.1 + 0.9 * E(t, tFond - 0.1, tFond + 0.6) }),
      });
    }
  });
  // --- les vingt dents de lait ---
  for (let i = 0; i < 20; i++) {
    const molaire = i < 4 || i > 15,
      w = molaire ? 56 : 44,
      h = molaire ? 52 : 46,
      devant = i === 9 || i === 10,
      j0 = Math.round((i / 19) * 31);
    P({
      pts: rrect(-w / 2, -h / 2, w, h, molaire ? 16 : 13),
      fill: "#fdfcf6",
      stock: "fine",
      lift: 7,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      tin: B0 + 0.45 + i * 0.07,
      from: [0, -40, 30],
      snd: false,
      show: (t) => fin(t) || t < swap(j0),
      anim: (t) => {
        const [x, y] = pt(thB(i), k(t));
        const effort = devant
          ? 0.09 *
            Math.abs(Math.sin((t - tDent) * 9)) *
            (E(t, tDent, tDent + 0.3) - E(t, tGrandit + 0.3, tGrandit + 0.6))
          : 0;
        return {
          x,
          y,
          r: (thB(i) * 180) / Math.PI - 90,
          s: 1 + effort + 0.2 * Math.max(0, wob(t, tBlanches + i * 0.03, 4, 8)),
        };
      },
    });
  }
  // --- les trente-deux dents d'adulte ---
  for (let j = 0; j < 32; j++) {
    const molaire = j < 6 || j > 25,
      w = molaire ? 62 : 50,
      h = molaire ? 58 : 52;
    P({
      pts: rrect(-w / 2, -h / 2, w, h, molaire ? 18 : 14),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 8,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => !fin(t) && t >= swap(j),
      anim: (t) => {
        const [x, y] = pt(thA(j), k(t) * 1.02);
        return {
          x,
          y,
          r: (thA(j) * 180) / Math.PI - 90,
          s: 1 + 0.35 * Math.max(0, wob(t, swap(j), 5, 9)),
        };
      },
    });
  }
  // --- la dent de six ans : une grosse dent d'adulte, derrière les dents de lait ---
  for (const d of [-1, 1]) {
    const [x, y] = pt(d < 0 ? 0.965 * Math.PI : 0.035 * Math.PI, 1);
    const t0 = tGrosse - 0.1 + (d > 0 ? 0.25 : 0);
    lueur(x, y - 62, 130, 130, "#fff6b0", {
      a: 0.9,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({ a: 0.5 + 0.4 * Math.sin(t * 6), s: EASES.back(lin(t, t0, t0 + 0.3)) }),
    });
    P({
      pts: rrect(x - 36, y - 96, 72, 68, 20),
      fill: "#fbf3dc",
      stock: "fine",
      lift: 9,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      over: (w, h) =>
        `<path d="M${w * 0.3} ${h * 0.5}h${w * 0.4}M${w / 2} ${h * 0.3}v${h * 0.4}" stroke="#e3d6b0" stroke-width="5" stroke-linecap="round"/>`,
      anim: (t) => ({ s: EASES.back(lin(t, t0, t0 + 0.3)) + 0.1 * wob(t, t0 + 0.3, 4, 7) }),
    });
  }
  // --- « blanches comme du lait » : la bouteille et le verre ---
  {
    const g = {
      tin: tOn + 0.25,
      from: [160, 0, 12],
      jmp: 0.4,
      snd: false,
      tout: B2 + 0.6,
      to: [200, 0, 14],
    };
    P({
      ...g,
      snd: "pop",
      pts: [
        [1560, 420],
        [1620, 420],
        [1626, 500],
        [1680, 580],
        [1680, 900],
        [1500, 900],
        [1500, 580],
        [1554, 500],
      ],
      fill: "#fdfcf6",
      stock: "fine",
      lift: 8,
      over: (w, h) =>
        `<rect x="0" y="${h * 0.5}" width="${w}" height="${h * 0.22}" fill="#3f8fd6"/><rect x="14" y="${h * 0.3}" width="10" height="${h * 0.6}" rx="5" fill="#fff" opacity=".7"/>`,
    });
    P({ ...g, pts: rrect(1548, 396, 84, 34, 8), fill: "#3f8fd6", stock: "sugar", lift: 9 });
    P({
      ...g,
      pts: [
        [1730, 700],
        [1880, 700],
        [1862, 900],
        [1748, 900],
      ],
      fill: "#dff0f6",
      alpha: 0.8,
      lift: 7,
    });
    P({
      ...g,
      pts: [
        [1740, 740],
        [1870, 740],
        [1856, 892],
        [1754, 892],
      ],
      fill: "#fdfcf6",
      stock: "fine",
      lift: 0,
      rim: false,
    });
  }
  letters("?", CX - 120, 380, {
    size: 100,
    tin: tBouche - 0.2,
    tout: B4 + 0.3,
    to: [0, -60, 20],
    jmp: 0,
    shift: 3,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  });
  // le compteur de dents
  compteur(
    1650,
    60,
    2,
    (t) =>
      t < tNomb
        ? 20 * lin(t, tVingt - 0.55, tVingt + 0.45)
        : 20 + 12 * lin(t, tNomb - 0.1, tNomb + 0.8),
    {
      layer: "fixed",
      w: 92,
      h: 132,
      g: { tin: tVingt - 0.6, tout: C0 - 0.25, to: [0, -120, 0], res: 1 },
    },
  );
  label(110, 70, "20 dents de lait", { tin: tVingt, tout: tOn - 0.1 });
  label(110, 70, "blanches comme du lait", { tin: tBlanches - 0.2, tout: B2 - 0.15 });
  label(110, 70, "une dent ne grandit pas…", { tin: tGrandit - 0.4, tout: tTa - 0.1 });
  label(110, 70, "… la mâchoire, si !", { tin: tMach, tout: B3 - 0.15 });
  label(110, 70, "32 dents d'adulte", { tin: tTrente, tout: C0 - 0.25 });
  label(110, 70, "la dent de six ans", { tin: tSixAns - 0.3, tout: E0 - 0.25 });
}

// Décor C : chez le dentiste, la radio de la bouche. Sous les dents de lait, les grandes dents attendent déjà.
{
  const S = set(
    "C",
    [
      ["board", 0.93],
      ["world", 1],
      ["front", 1.15, 3],
    ],
    { res: 1.7 },
  );
  const C0 = T("c"),
    tSais = cue("c-1", "sais"),
    tDeja = cue("c-1", "déjà"),
    tCachees = cue("c-1", "Cachées"),
    tSous = cue("c-1", "sous"),
    tElles2 = cue("c-1", "Elles", 1),
    tFab = cue("c-1", "fabriquent"),
    tBebe = cue("c-1", "bébé"),
    C2 = cue("c-2"),
    tRangees = cue("c-2", "rangées"),
    tRequin = cue("c-2", "requin"),
    C3 = cue("c-3"),
    tRadio = cue("c-3", "radio"),
    D0 = T("d");
  const tOn = tSais + 0.2,
    X0 = 420,
    PAS = 156,
    GY = 440; // la ligne de la gencive
  S.ones = (t) => t > tOn - 0.1 && t < tOn + 0.5;
  sfx(tOn, "zap", 0.3);
  sfx(tDeja - 0.1, "chime", 0.35);
  sfx(tFab, "gonfle", 0.3);
  sfx(tRequin - 0.3, "pop", 0.45);
  S.cam = camKeys([
    [C0, { x: 960, y: 520, z: 1.22 }],
    [tDeja - 0.2, { x: 960, y: 540, z: 1.35 }, "lin"],
    [tCachees + 0.5, { x: 960, y: 640, z: 1.8 }],
    [tElles2, { x: 950, y: 646, z: 1.88 }, "lin"],
    [C2 - 0.2, { x: 900, y: 650, z: 2.05 }, "lin"],
    [C2 + 0.5, { x: 1180, y: 600, z: 1.45 }],
    [C3 - 0.1, { x: 1190, y: 600, z: 1.5 }, "lin"],
    [C3 + 0.6, { x: 960, y: 540, z: 1.0 }],
    [D0, { x: 960, y: 545, z: 1.05 }, "lin"],
  ]);
  // --- le mur du cabinet, le négatoscope ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#bfe0d2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-raies", 0.9),
  });
  P({
    layer: "board",
    pts: rect(-700, 930, 3320, 700),
    fill: "#8fb8a8",
    stock: "sugar",
    lift: 3,
    pad: 0,
    jmp: 0,
  });
  P({ pts: rrect(230, 110, 1460, 820, 34), fill: "#d5dce0", stock: "fine", lift: 12, jmp: 0.15 });
  P({
    pts: rrect(274, 154, 1372, 732, 18),
    fill: "#0d2038",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0.15,
  });
  const box = clipbox(274, 154, 1372, 732);
  const allume = (t) =>
    t < tOn ? 0 : t < tOn + 0.3 ? [1, 0.2, 0.8, 0.3, 1][Math.floor((t - tOn) * 15) % 5] : 1;
  // l'os de la mâchoire, la gencive
  P({
    into: box,
    pts: band(200, 1720, GY + 10, 1000, 4, 14, 170),
    smooth: true,
    fill: "#1b4674",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    flow: true,
    show: (t) => t > tOn,
    anim: (t) => ({ a: allume(t) }),
  });
  for (let i = 0; i < 8; i++) {
    const x = X0 + i * PAS,
      gros = i < 2 || i > 5,
      w = gros ? 104 : 84;
    // la dent de lait : sa couronne et ses racines
    P({
      into: box,
      pts: [
        [x - w * 0.36, GY - 6],
        [x + w * 0.36, GY - 6],
        [x + w * 0.2, GY + 130],
        [x + w * 0.06, GY + 60],
        [x - w * 0.06, GY + 60],
        [x - w * 0.2, GY + 130],
      ],
      smooth: false,
      fill: "#7fb8e0",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t > tOn,
      anim: (t) => ({ a: allume(t) }),
    });
    P({
      into: box,
      pts: rrect(x - w / 2, GY - 138, w, 142, 28),
      fill: "#a9d6f2",
      stock: "fine",
      lift: 2,
      jmp: 0,
      flow: true,
      show: (t) => t > tOn,
      anim: (t) => ({ a: allume(t) }),
    });
    // la grande dent qui attend dessous
    const t0 = tDeja - 0.15 + i * 0.07;
    lueur(x, GY + 250, 110, 120, "#bfe6ff", {
      into: box,
      a: 0.8,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({ a: 0.5 + 0.3 * Math.sin(t * 5 + i) }),
    });
    P({
      into: box,
      pts: rrect(x - w * 0.58, GY + 170, w * 1.16, 160, 34),
      fill: "#eaf8ff",
      stock: "fine",
      lift: 3,
      jmp: 0,
      pivot: [x, GY + 250],
      flow: true,
      show: (t) => t > t0,
      over: (ww, hh) =>
        `<path d="M${ww * 0.3} ${hh * 0.2}q${ww * 0.2} ${hh * 0.12} ${ww * 0.4} 0" stroke="#bfe0f2" stroke-width="5" fill="none"/>`,
      anim: (t) => ({
        s: (0.62 + 0.38 * E(t, tFab - 0.1, tBebe + 0.5)) * EASES.back(lin(t, t0, t0 + 0.25)),
      }),
    });
  }
  // la lueur de l'écran
  lueur(960, 520, 900, 520, "#5fa8ff", {
    a: 0.4,
    flow: true,
    show: (t) => t > tOn,
    anim: (t) => ({ a: 0.32 * allume(t) + 0.03 * Math.sin(t * 8) }),
  });
  // les pinces qui tiennent la radio
  for (const x of [520, 1400])
    P({ pts: rrect(x, 96, 70, 44, 10), fill: "#8f989f", stock: "sugar", lift: 14, jmp: 0.2 });
  // « comme un requin ? » : la carte du requin et ses rangées de dents
  {
    const g = {
      tin: tRequin - 0.35,
      tout: C3 + 0.9,
      from: [140, -60, 14],
      to: [200, -80, 16],
      jmp: 0.3,
      snd: false,
    };
    P({
      ...g,
      pts: rect(1250, 470, 460, 360, 4, 5),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 14,
      rot: 4,
      extra: dots("p-grid", 0.4),
      over: (w, h) => {
        let s = `<ellipse cx="${w / 2}" cy="${h * 0.52}" rx="${w * 0.4}" ry="${h * 0.36}" fill="#6f8fa8"/><ellipse cx="${w / 2}" cy="${h * 0.56}" rx="${w * 0.31}" ry="${h * 0.25}" fill="#7a1f2a"/><circle cx="${w * 0.3}" cy="${h * 0.2}" r="10" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.2}" r="10" fill="${INK}"/>`;
        for (let r = 0; r < 3; r++)
          for (let i = 0; i < 9 - r; i++) {
            const x = w * (0.22 + r * 0.035) + i * ((w * (0.56 - r * 0.07)) / (8 - r)),
              y = h * (0.36 + r * 0.07);
            s += `<path d="M${f1(x - 14)} ${f1(y)}h28l-14 ${30 - r * 5}z" fill="#fdfcf6" opacity="${1 - r * 0.22}"/>`;
            s += `<path d="M${f1(x - 14)} ${f1(h * (0.8 - r * 0.07))}h28l-14 -${30 - r * 5}z" fill="#fdfcf6" opacity="${1 - r * 0.22}"/>`;
          }
        return s;
      },
    });
    tapeG(1410, 452, 5, g);
  }
  // premier plan flou : la lampe du dentiste
  P({
    layer: "front",
    pts: strip(
      curve(
        [
          [2000, -100],
          [1700, 40],
          [1560, 220],
        ],
        6,
      ),
      30,
    ),
    smooth: true,
    fill: "#8f989f",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "front",
    pts: oval(1530, 250, 150, 90, 20),
    smooth: true,
    fill: "#e9eef2",
    stock: "fine",
    lift: 8,
    jmp: 0,
    rot: 30,
  });
  P({
    layer: "front",
    pts: rect(-200, 960, 700, 300, 3, 4),
    fill: "#e9eef2",
    stock: "fine",
    lift: 8,
    jmp: 0,
    rot: -3,
  });
  label(110, 70, "cachées sous les dents de lait", { tin: tCachees, tout: tElles2 - 0.15, fs: 52 });
  label(110, 70, "elles se fabriquent depuis bébé", { tin: tFab - 0.2, tout: C2 - 0.15, fs: 52 });
  label(110, 70, "une radio de la bouche", { tin: tRadio - 0.2, tout: D0 - 0.2 });
}
