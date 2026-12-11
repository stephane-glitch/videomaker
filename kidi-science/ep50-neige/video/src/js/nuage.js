/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor N : tout là-haut, dans le nuage. Il gèle, l'air est plein de vapeur… et il faut une « graine » : une poussière.
const VAPEUR = "#2463b4",
  BRUME = "#93a9cf";
// un petit visage (deux yeux, une bouche) à dessiner sur un papier
const frimousse = (w, h, k = 1, o = {}) =>
  `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="${6 * k}" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="${6 * k}" fill="${INK}"/>` +
  (o.bouche === "o"
    ? `<circle cx="${w * 0.5}" cy="${h * 0.66}" r="${5 * k}" fill="${INK}"/>`
    : `<path d="M${w * 0.4} ${h * 0.62}q${w * 0.1} ${h * 0.1} ${w * 0.2} 0" stroke="${INK}" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/>`);
// un thermomètre ; (x, y) = le milieu du tube. niveau(t) → 0 (tout en bas) .. 1 (tout en haut) ; zero = place du zéro (0..1)
function thermometre(x, y, o = {}) {
  const h = o.h ?? 400,
    zero = o.zero ?? 0.62,
    L = o.layer,
    g = o.g || {},
    y0 = y + h / 2 - 20; // le bas de la colonne
  P({
    layer: L,
    pts: rrect(x - 30, y - h / 2, 60, h, 28),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    ...g,
    over: (w, hh) =>
      Array.from(
        { length: 9 },
        (_, k) =>
          `<path d="M${w - 22} ${30 + (k * (hh - 70)) / 8}h14" stroke="${INK}" stroke-width="3" opacity=".5"/>`,
      ).join(""),
  });
  P({
    layer: L,
    pts: rect(x - 11, y0 - (h - 50), 22, h - 50),
    fill: o.fill || VAPEUR,
    lift: 1,
    jmp: 0,
    ...g,
    pivot: [x, y0],
    flow: true,
    anim: (t) => ({ sy: 0.06 + 0.94 * o.niveau(t) }),
  });
  P({
    layer: L,
    pts: oval(x, y + h / 2 + 14, 46, 46, 20),
    smooth: true,
    fill: o.fill || VAPEUR,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...g,
  });
  const yz = y0 - (h - 50) * zero;
  P({
    layer: L,
    pts: rect(x + 24, yz - 24, 96, 48, 3, 3),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: 3,
    ...g,
    over: (w, hh) =>
      `<text x="${w / 2}" y="${hh * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">0°</text>`,
  });
  P({ layer: L, pts: rect(x - 44, yz - 3, 80, 6), fill: "#d9482f", lift: 7, jmp: 0, ...g });
  return yz;
}
{
  const S = set("N", [
    ["sky", 0.2],
    ["board", 0.85],
    ["world", 1],
    ["front", 1.15, 2],
  ]);
  const N0 = T("b"),
    tNuage = cue("b-1", "nuage"),
    tFroid = cue("b-1", "froid"),
    tZero = cue("b-1", "zéro"),
    tInvisible = cue("b-1", "invisible"),
    tVapeur = cue("b-1", "vapeur"),
    B2 = cue("b-2") - 0.25,
    tGraine = cue("b-2", "graine"),
    tPoussiere = cue("b-2", "poussière"),
    tSable = cue("b-2", "sable"),
    tPollen = cue("b-2", "pollen"),
    B3 = cue("b-3") - 0.25,
    tColler = cue("b-3", "coller"),
    tGele = cue("b-3", "gèle"),
    tCristal = cue("b-3", "cristal"),
    B4 = cue("b-4") - 0.25,
    tChaque = cue("b-4", "chaque"),
    tPoussiere4 = cue("b-4", "poussière"),
    tMenage = cue("b-4", "ménage"),
    tCiel = cue("b-4", "ciel"),
    C0 = T("c");
  const CX = 960,
    CY = 500,
    TX = 1560; // le thermomètre
  const arrive = (k) => tColler - 0.45 + k * 0.3; // la molécule k se colle sur la poussière
  sfx(N0 + 0.1, "vent", 0.2);
  sfx(tFroid - 0.1, "glacons", 0.3);
  sfx(tVapeur - 0.1, "chime", 0.3);
  sfx(tPoussiere - 0.15, "pop", 0.5);
  sfx(tSable - 0.15, "tic", 0.5);
  sfx(tPollen - 0.3, "whoosh", 0.25);
  [0, 1, 2, 3, 4, 5].forEach((k) => sfx(arrive(k), "tic", 0.45));
  sfx(tGele, "glacons", 0.35);
  sfx(tCristal, "chime", 0.45);
  sfx(tMenage - 0.25, "whoosh", 0.35);
  sfx(tCiel, "souffle", 0.25);
  S.cam = camKeys([
    [N0, { x: 960, y: 1440, z: 1.0 }, "hold"],
    [tNuage + 0.2, { x: 960, y: 480, z: 1.0 }],
    [tFroid - 0.4, { x: 1000, y: 478, z: 1.04 }, "lin"],
    [tFroid + 0.2, { x: 1230, y: 470, z: 1.35 }],
    [tZero + 0.9, { x: 1240, y: 476, z: 1.42 }, "lin"],
    [tInvisible, { x: 900, y: 480, z: 1.12 }],
    [B2, { x: 915, y: 484, z: 1.18 }, "lin"],
    [tGraine, { x: CX, y: CY, z: 1.45 }],
    [B3 - 0.1, { x: CX, y: CY + 4, z: 1.55 }, "lin"],
    [B3 + 0.6, { x: CX, y: CY, z: 2.3 }],
    [tCristal - 0.3, { x: CX, y: CY, z: 2.5 }, "lin"],
    [tCristal + 0.1, { x: CX, y: CY, z: 2.1 }, "back"],
    [B4, { x: CX, y: CY, z: 2.16 }, "lin"],
    [tChaque + 0.5, { x: CX, y: CY, z: 3.7 }],
    [tPoussiere4 + 0.6, { x: CX, y: CY, z: 3.9 }, "lin"],
    [tMenage - 0.1, { x: 1000, y: 330, z: 1.12 }],
    [C0, { x: 1000, y: 370, z: 1.18 }, "lin"],
  ]);
  // --- le ciel du soir, et tout en bas le village ---
  P({
    layer: "sky",
    pts: rect(-600, -900, 3200, 3400),
    fill: SOIR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-600, 2600, 1720, 2400, 5, 26, 200),
    fill: GLACE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  [
    [500, 1730, 0.55],
    [640, 1745, 0.4],
    [1500, 1735, 0.6],
  ].forEach(([x, y, s]) => sapin(x, y, { s }));
  P({ pts: rect(1040, 1640, 150, 100, 3, 2), fill: "#8a5a3a", stock: "kraft", lift: 3, jmp: 0 });
  P({
    pts: [
      [1020, 1646],
      [1115, 1570],
      [1210, 1646],
    ],
    fill: GLACE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({ pts: rect(1090, 1670, 40, 44), fill: "#ffd84a", lift: 1, jmp: 0 });
  neigeTombe(14, { r: 9, v: 0.12, y0: 760, y1: 1800, seed: 4, show: (t) => t < tFroid });
  // --- le gros nuage : il grelotte quand il fait « très froid » ---
  const grelotte = (t) => ({
    x: 7 * Math.sin(t * 46) * E(t, tFroid - 0.2, tFroid + 0.1) * (1 - E(t, tZero + 0.5, tZero + 1)),
  });
  group({ pivot: [CX, CY], flow: true, anim: grelotte }, () => {
    cloud(CX, CY + 110, 1900, { layer: "board", fill: "#7388b3", flat: 0.34, seed: 3 });
    cloud(CX, CY, 1800, { fill: BRUME, flat: 0.38, seed: 8 });
    [0, 1, 2, 3, 4, 5].forEach((k) =>
      P({
        pts: oval(CX - 620 + k * 250, CY - 60 + (k % 3) * 120, 230, 60, 16),
        smooth: true,
        fill: "#b4c5e2",
        alpha: 0.55,
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ x: 50 * Math.sin(t * 0.5 + k * 1.3) }),
      }),
    );
    cloud(CX - 700, CY - 240, 600, { fill: "#f8fbff", seed: 2 });
    cloud(CX + 640, CY - 260, 700, { fill: "#f8fbff", seed: 5 });
    cloud(CX + 60, CY - 330, 760, { fill: "#ffffff", seed: 11 });
  });
  // --- le thermomètre : bien en dessous de zéro ---
  const gT = { tin: tFroid - 0.35, tout: B2 - 0.05, from: [0, -160, 8] };
  thermometre(TX, 470, {
    g: gT,
    niveau: (t) => lerp(0.78, 0.2, E(t, tFroid, tZero + 0.2)) + 0.012 * Math.sin(t * 9),
  });
  P({
    pts: rect(TX - 190, 590, 150, 56, 5, 3),
    fill: GLACE2,
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: -4,
    tin: tZero + 0.15,
    tout: B2 - 0.05,
    from: [-60, 0, -10],
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="${INK}">−15°</text>`,
  });
  letters("BRRR !", 560, 130, {
    size: 120,
    tin: tFroid - 0.1,
    tout: tZero + 0.9,
    layer: "fixed",
    snd: false,
    anim: (t, s, i) => ({ x: 5 * Math.sin(t * 40 + i * 2) }),
  });
  // --- la vapeur : des molécules d'eau qu'on ne voit pas… sauf dans nos films ---
  const base = (i) => {
    const a = (i / 14) * TAU + 0.3,
      rx = i % 2 ? 520 : 330;
    return [CX + rx * Math.cos(a), CY - 20 + rx * 0.52 * Math.sin(a)];
  };
  for (let i = 0; i < 14; i++) {
    const [bx, by] = base(i),
      k = i % 2 ? -1 : i / 2, // les six premières « paires » vont se coller
      colle = k >= 0 && k < 6,
      ta = colle ? arrive(k) : 1e9,
      ak = ((k * 60 + 60) * Math.PI) / 180;
    moleculeEau({
      R: 20,
      fill: VAPEUR,
      show: (t) => t > tInvisible - 0.5 && t < ta && t < tMenage - 0.2,
      anim: (t) => {
        const x = bx + 26 * Math.sin(t * 1.3 + i * 2),
          y = by + 20 * Math.cos(t * 1.1 + i),
          u = colle ? EASES.io(lin(t, ta - 0.8, ta)) : 0,
          vu = E(t, tVapeur - 0.25, tVapeur); // « de la vapeur » : on la révèle
        return {
          x: lerp(x, CX + 84 * Math.cos(ak), u),
          y: lerp(y, CY + 84 * Math.sin(ak), u),
          r: 30 * Math.sin(t * 1.7 + i * 3),
          a: (0.16 + 0.1 * Math.sin(t * 5 + i)) * (1 - vu) + vu * 0.95,
          s:
            EASES.back(lin(t, tInvisible - 0.5 + i * 0.04, tInvisible - 0.2 + i * 0.04)) *
            (1 + 0.5 * Math.max(0, wob(t, tVapeur - 0.2, 4, 5))),
        };
      },
    });
  }
  // --- « il faut une graine » : la place vide, puis les trois candidats ---
  P({
    pts: oval(CX, CY, 74, 74, 26),
    smooth: true,
    fill: "#c9d6ea",
    alpha: 0.7,
    lift: 0,
    jmp: 0,
    pivot: [CX, CY],
    flow: true,
    show: (t) => t > tGraine - 0.5 && t < tPoussiere - 0.1,
    anim: (t) => ({
      s: EASES.back(lin(t, tGraine - 0.5, tGraine - 0.2)) * (1 + 0.08 * Math.sin(t * 9)),
    }),
  });
  letters("?", CX - 30, CY - 52, {
    size: 80,
    tin: tGraine - 0.3,
    tout: tPoussiere - 0.15,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  // le grain de sable (à gauche) et le pollen (à droite) : ils repartent, c'est la poussière qui a gagné
  P({
    pts: [
      [650, 470],
      [700, 452],
      [752, 480],
      [760, 530],
      [712, 566],
      [656, 548],
      [636, 506],
    ],
    fill: "#e0a84a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    pivot: [700, 510],
    flow: true,
    show: (t) => t > tSable - 0.5 && t < B3 + 0.6,
    anim: (t) => ({
      y:
        -700 * (1 - EASES.out(lin(t, tSable - 0.5, tSable - 0.1))) -
        30 * Math.max(0, wob(t, tSable - 0.1, 4, 6)) +
        900 * EASES.in(lin(t, B3 - 0.1, B3 + 0.6)),
      r: 8 * Math.sin(t * 2),
    }),
    over: (w, h) => frimousse(w, h, 1, { bouche: "o" }),
  });
  P({
    pts: starPts(1220, 480, 62, 44, 12, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [1220, 480],
    flow: true,
    show: (t) => t > tPollen - 0.6 && t < B3 + 0.8,
    anim: (t) => ({
      x:
        900 * (1 - EASES.out(lin(t, tPollen - 0.6, tPollen + 0.2))) +
        1100 * EASES.in(lin(t, B3 - 0.2, B3 + 0.8)),
      y: -160 * Math.sin(Math.PI * lin(t, tPollen - 0.6, tPollen + 0.2)) + 14 * Math.sin(t * 3),
      r: t * 70,
    }),
    over: (w, h) => frimousse(w, h, 1),
  });
  // --- le cristal qui naît autour de la poussière ---
  group(
    {
      pivot: [CX, CY],
      flow: true,
      anim: (t) => ({
        s:
          1 +
          0.16 * Math.max(0, wob(t, tCristal - 0.05, 3.5, 5)) +
          0.05 * Math.max(0, wob(t, tPoussiere4, 4, 6)),
        r: 3 * Math.sin(t * 1.2) + 200 * E(t, tCiel - 0.2, C0),
        y: 1300 * EASES.in(lin(t, tCiel - 0.2, C0 + 0.3)),
      }),
    },
    () => {
      const H = hexa(CX, CY, 128, 30);
      [0, 1, 2, 3, 4, 5].forEach((k) =>
        P({
          pts: [[CX, CY], H[k], H[(k + 1) % 6]],
          fill: k % 2 ? "#e3f0fc" : GLACE,
          stock: "sugar",
          lift: 3,
          jmp: 0,
          tin: arrive(k),
          from: [0, 0, 0],
          snd: false,
          pivot: [CX, CY],
          flow: true,
          anim: (t) => ({ s: 1 + 0.25 * Math.max(0, wob(t, arrive(k), 5, 7)) }),
        }),
      );
      // la poussière : grise, toute douce
      P({
        pts: blob(CX, CY, 46, 42, 14, 4, 0.3),
        smooth: true,
        fill: "#5f5466",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [CX, CY],
        flow: true,
        show: (t) => t > tPoussiere - 0.5,
        anim: (t) => ({
          x: -1100 * (1 - EASES.out(lin(t, tPoussiere - 0.5, tPoussiere))),
          y:
            -90 * Math.abs(Math.sin(Math.PI * 2 * lin(t, tPoussiere - 0.5, tPoussiere))) -
            18 * Math.max(0, wob(t, tPoussiere4, 5, 6)),
          r: -360 * (1 - EASES.out(lin(t, tPoussiere - 0.5, tPoussiere))) + 5 * Math.sin(t * 2.2),
          s: 1 - 0.25 * E(t, tColler, tGele),
        }),
        over: (w, h) => frimousse(w, h, 1),
      });
    },
  );
  [0, 1, 2, 3, 4].forEach((k) => {
    const a = (k / 5) * TAU + 0.5,
      x = CX + 210 * Math.cos(a),
      y = CY + 190 * Math.sin(a);
    P({
      pts: starPts(x, y, 26, 9, 4, 0),
      fill: "#ffd84a",
      lift: 2,
      jmp: 0,
      tin: tCristal - 0.05 + k * 0.05,
      tout: tCristal + 0.9,
      from: [0, 0, 40],
      snd: false,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * 14 + k) }),
    });
  });
  // --- « du ménage qui tombe du ciel » : le plumeau secoue le nuage ---
  const PX = 1200,
    PY = 90; // la tête du plumeau
  group(
    {
      pivot: [PX + 330, PY - 420],
      flow: true,
      show: (t) => t > tMenage - 0.5,
      anim: (t) => ({
        y: -700 * (1 - EASES.out(lin(t, tMenage - 0.5, tMenage - 0.1))),
        r: 9 * Math.sin(t * 17) * E(t, tMenage - 0.2, tMenage),
      }),
    },
    () => {
      P({
        pts: curveStrip(
          [
            [PX + 330, PY - 420],
            [PX + 180, PY - 220],
            [PX + 30, PY - 30],
          ],
          26,
        ),
        fill: "#b8823a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      [-50, -25, 0, 25, 50].forEach((d, j) =>
        P({
          pts: oval(PX - 80, PY + 100, 62, 170, 16),
          smooth: true,
          fill: j % 2 ? "#f08aa8" : "#d9486e",
          stock: "sugar",
          lift: 7,
          jmp: 0,
          rot: 30 + d,
          pivot: [PX + 20, PY - 20],
          flow: true,
          anim: (t) => ({ r: 8 * Math.sin(t * 15 + j) }),
        }),
      );
      P({
        pts: rrect(PX - 6, PY - 60, 70, 50, 16),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        rot: -52,
      });
    },
  );
  for (let i = 0; i < 26; i++) {
    const t0 = tMenage - 0.05 + i * 0.1,
      x = PX - 620 + rnd(i * 3 + 1) * 800,
      r = 20 + rnd(i * 7) * 22,
      gris = i % 3 === 0;
    P({
      pts: gris ? blob(0, 0, r * 0.7, r * 0.6, 9, i, 0.3) : starPts(0, 0, r, r * 0.42, 6, i),
      smooth: gris,
      fill: gris ? "#5f5466" : GLACE,
      lift: 2,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => ({
        x: x + 50 * Math.sin((t - t0) * 2.5 + i),
        y: PY + 200 + 300 * (t - t0) + 130 * (t - t0) * (t - t0),
        r: (t - t0) * 120,
      }),
    });
  }
  label(110, 930, "de la vapeur d'eau", { tin: tVapeur - 0.05, tout: B2 - 0.1 });
  label(110, 930, "un cristal de glace", { tin: tCristal - 0.15, tout: tChaque - 0.1 });
}
