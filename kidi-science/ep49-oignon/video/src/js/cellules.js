/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décors B et S : l'oignon vu de très, très près. Des millions de petits sacs (les cellules), avec deux ingrédients bien
// séparés dans chacun. Le couteau déchire les sacs : les ingrédients se mélangent et fabriquent un gaz qui pique.
// (S : la même chose avec un couteau qui coupe très bien : il déchire beaucoup moins de sacs.)
const BLEU = "#3f7fd0",
  ORANGE = "#f2812e";
// o : id, t0 (début), tCut (le couteau passe), large (largeur de la blessure), tMix (ça se mélange), tGaz (pschitt), fin
function cellules(o) {
  const S = set(o.id, [
    ["board", 1],
    ["world", 1],
    ["front", 1.06, 2],
  ]);
  const { tCut, large, tMix, tGaz } = o;
  // la ligne de coupe : du haut à droite vers le bas à gauche
  const A = [1560, -160],
    B = [420, 1240],
    L = Math.hypot(B[0] - A[0], B[1] - A[1]),
    ux = (B[0] - A[0]) / L,
    uy = (B[1] - A[1]) / L,
    proj = (x, y) => (x - A[0]) * ux + (y - A[1]) * uy, // où, le long de la coupe
    dist = (x, y) => (x - A[0]) * uy - (y - A[1]) * ux; // à quelle distance de la coupe
  const cells = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 8; c++) {
      const x = -60 + c * 290 + (r % 2) * 145,
        y = 70 + r * 190,
        d = dist(x, y);
      cells.push({
        x,
        y,
        d,
        casse: Math.abs(d) < large,
        quand: tCut - 0.35 + (proj(x, y) / L) * 0.7,
        k: r * 8 + c,
      });
    }
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#e9dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // --- la blessure (sous les sacs) ---
  P({
    pts: [
      [A[0] - uy * large * 0.3, A[1] + ux * large * 0.3],
      [B[0] - uy * large * 0.3, B[1] + ux * large * 0.3],
      [B[0] + uy * large * 0.3, B[1] - ux * large * 0.3],
      [A[0] + uy * large * 0.3, A[1] - ux * large * 0.3],
    ],
    fill: "#fffaf0",
    alpha: 0.75,
    lift: 0,
    jmp: 0,
    res: 1,
    show: (t) => t > tCut - 0.3,
    flow: true,
    pivot: A,
    anim: (t) => ({ a: 0.75 * E(t, tCut - 0.3, tCut + 0.3) }),
  });
  // --- les sacs ---
  cells.forEach((ce) => {
    P({
      pts: rrect(ce.x - 135, ce.y - 85, 270, 170, 44),
      fill: "#fbf3e2",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [ce.x, ce.y],
      flow: true,
      anim: (t) => {
        const c = ce.casse && t > ce.quand ? E(t, ce.quand, ce.quand + 0.3) : 0;
        // un sac déchiré s'affaisse et s'écarte de la blessure
        return {
          s: 1 + 0.015 * Math.sin(t * 2 + ce.k) - 0.12 * c,
          x: Math.sign(ce.d || 1) * uy * 26 * c,
          y: -Math.sign(ce.d || 1) * ux * 26 * c,
          a: 1 - 0.45 * c,
          r: 6 * c * (ce.k % 2 ? 1 : -1),
        };
      },
      extra: (w, h) =>
        `<rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="40" fill="none" stroke="#d6b8d8" stroke-width="8"/>`,
    });
    // la petite poche qui garde l'ingrédient bleu à l'écart
    P({
      pts: oval(ce.x - 62, ce.y, 52, 46, 14),
      smooth: true,
      fill: "#dcebfb",
      lift: 0,
      jmp: 0,
      show: (t) => !(ce.casse && t > ce.quand),
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 4}" ry="${h / 2 - 4}" fill="none" stroke="#8fb8e8" stroke-width="5"/>`,
    });
    // les deux ingrédients : les ronds bleus (dans la poche) et les triangles orange
    for (let m = 0; m < 3; m++) {
      const cible = (t, dx) => {
        // après la coupe : ils glissent vers la blessure et se rencontrent
        const u = ce.casse ? E(t, ce.quand + 0.2, tMix + (ce.k % 5) * 0.08) : 0,
          px = ce.x - ce.d * uy,
          py = ce.y + ce.d * ux; // le point de la blessure le plus proche
        return [
          lerp(ce.x + dx, px + (m - 1) * 26 * ux, u),
          lerp(ce.y, py + (m - 1) * 26 * uy, u),
          u,
        ];
      };
      const fini = (t) => ce.casse && t > tGaz - 0.1 + (ce.k % 5) * 0.06;
      P({
        pts: oval(0, 0, 14, 14, 10),
        smooth: true,
        fill: BLEU,
        lift: 1,
        jmp: 0,
        flow: true,
        show: (t) => !fini(t),
        anim: (t) => {
          const p = cible(t, -62);
          return {
            x: p[0] + (1 - p[2]) * 16 * Math.cos(t * 2 + m * 2.1 + ce.k) - 8 * p[2],
            y: p[1] + (1 - p[2]) * 14 * Math.sin(t * 2.3 + m * 2.1 + ce.k),
          };
        },
      });
      P({
        pts: [
          [0, -17],
          [15, 11],
          [-15, 11],
        ],
        fill: ORANGE,
        lift: 1,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => !fini(t),
        anim: (t) => {
          const p = cible(t, 66);
          return {
            x:
              p[0] +
              (1 - p[2]) * (26 * Math.cos(t * 1.7 + m * 2.1 + ce.k) + (m - 1) * 20) +
              8 * p[2],
            y: p[1] + (1 - p[2]) * 30 * Math.sin(t * 1.9 + m * 2.1 + ce.k),
            r: t * 40 + m * 120,
          };
        },
      });
    }
    // le gaz qui naît là où ils se sont rencontrés
    if (ce.casse)
      for (let m = 0; m < 3; m++)
        P({
          pts: blob(0, 0, 44, 34, 8, ce.k + m, 0.25),
          smooth: true,
          fill: GAZ,
          lift: 3,
          jmp: 0,
          flow: true,
          show: (t) => t > tGaz - 0.1 + (ce.k % 5) * 0.06,
          anim: (t) => {
            const t0 = tGaz - 0.1 + (ce.k % 5) * 0.06,
              u = ((((t - t0) * 0.42 + m / 3) % 1) + 1) % 1,
              px = ce.x - ce.d * uy,
              py = ce.y + ce.d * ux;
            return {
              x: px + 50 * Math.sin(u * 6 + ce.k),
              y: py - 420 * u,
              s: (0.5 + 1.3 * u) * Math.min(1, (t - t0) * 4),
              a: 0.9 * Math.sin(Math.min(1, u * 1.2) * Math.PI),
              r: t * 50,
            };
          },
        });
  });
  // --- la lame qui passe ---
  P({
    pts: [
      [A[0] - uy * large * 0.5 - ux * 1300, A[1] + ux * large * 0.5 - uy * 1300],
      [A[0] - uy * large * 0.5 + ux * 1100, A[1] + ux * large * 0.5 + uy * 1100],
      [A[0] + uy * 30 + ux * 1300, A[1] - ux * 30 + uy * 1300],
      [A[0] + uy * large * 0.5 - ux * 1300, A[1] - ux * large * 0.5 - uy * 1300],
    ],
    fill: "#dfe4ea",
    stock: "sugar",
    lift: 12,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > tCut - 0.7 && t < tCut + 0.9,
    anim: (t) => {
      const u = lerp(-1.7, 1.5, EASES.io(lin(t, tCut - 0.6, tCut + 0.7)));
      return { x: ux * L * u, y: uy * L * u };
    },
  });
  return { S, cells, A, B, ux, uy };
}
{
  const B0 = cue("b-1", "près") - 0.3,
    tMillions = cue("b-1", "millions"),
    tSacs = cue("b-1", "sacs"),
    tCellules = cue("b-1", "cellules"),
    B2 = cue("b-2") - 0.25,
    tChaque = cue("b-2", "chaque"),
    tDeux = cue("b-2", "deux"),
    tIngr = cue("b-2", "ingrédients"),
    tSepares = cue("b-2", "séparés"),
    tTouchent = cue("b-2", "touchent"),
    tRien = cue("b-2", "rien"),
    B3 = cue("b-3") - 0.25,
    tCouteau = cue("b-3", "couteau"),
    tDechire = cue("b-3", "déchire"),
    tSacs3 = cue("b-3", "sacs"),
    tMelangent = cue("b-3", "mélangent"),
    tPschitt = cue("b-3", "pschitt"),
    tFabriquent = cue("b-3", "fabriquent"),
    tPique = cue("b-3", "pique"),
    K0 = cue("b-4") - 0.25;
  const tCut = tDechire + 0.1;
  const { S } = cellules({ id: "B", tCut, large: 150, tMix: tMelangent, tGaz: tPschitt });
  const CE = [955, 450]; // la cellule qu'on regarde de près
  sfx(B0 + 0.1, "plouf", 0.25);
  sfx(tSacs, "pop", 0.4);
  sfx(tDeux, "tic", 0.4);
  sfx(tIngr, "tic", 0.4);
  sfx(tCut - 0.3, "whoosh", 0.4);
  sfx(tCut, "craque", 0.45);
  sfx(tMelangent - 0.2, "bulles", 0.4);
  sfx(tPschitt, "souffle", 0.55);
  sfx(tPique, "zap", 0.25);
  const base = camKeys([
    [B0, { x: 900, y: 500, z: 2.6 }, "hold"],
    [tMillions + 0.3, { x: 960, y: 540, z: 1.0 }, "out"],
    [B2, { x: 950, y: 536, z: 1.06 }, "lin"],
    [tChaque + 0.3, { x: CE[0], y: CE[1], z: 3.0 }],
    [tSepares, { x: CE[0] - 20, y: CE[1], z: 3.2 }, "lin"],
    [tTouchent, { x: CE[0] + 20, y: CE[1], z: 3.3 }, "lin"],
    [tRien + 0.2, { x: CE[0] + 10, y: CE[1], z: 3.0 }, "lin"],
    [B3 + 0.3, { x: 960, y: 540, z: 1.0 }],
    [tCut, { x: 960, y: 540, z: 1.05 }, "lin"],
    [tMelangent - 0.5, { x: 1010, y: 480, z: 2.0 }],
    [tMelangent + 0.4, { x: 1000, y: 470, z: 2.1 }, "lin"],
    [tPschitt + 0.2, { x: 960, y: 420, z: 1.3 }],
    [K0, { x: 960, y: 380, z: 1.2 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = Math.max(0, 1 - Math.abs(t - tCut) * 3);
    return k
      ? { x: c.x + 7 * k * Math.sin(t * 43), y: c.y + 5 * k * Math.sin(t * 37 + 1), z: c.z }
      : c;
  };
  // deux étiquettes volantes sur la cellule vue de près : « 1 » et « 2 »
  letters("1", CE[0] - 96, CE[1] - 120, {
    size: 40,
    tin: tDeux,
    tout: tRien + 0.3,
    jmp: 0,
    snd: false,
    shift: 3,
  });
  letters("2", CE[0] + 40, CE[1] - 120, {
    size: 40,
    tin: tIngr,
    tout: tRien + 0.3,
    jmp: 0,
    snd: false,
    shift: 1,
  });
  onomato("PSCHITT !", tPschitt, 560, 90, { size: 150, dur: 1.1 });
  label(110, 930, "des millions de petits sacs : les cellules", {
    tin: tSacs,
    tout: tChaque,
    fs: 56,
  });
  label(110, 930, "deux ingrédients, bien séparés : il ne se passe rien", {
    tin: tSepares - 0.2,
    tout: B3,
    fs: 50,
  });
  label(110, 930, "le couteau déchire les sacs : tout se mélange", {
    tin: tSacs3,
    tout: tPschitt - 0.3,
    fs: 52,
  });
  label(110, 60, "… et ça fabrique un gaz qui pique", {
    tin: tFabriquent,
    tout: K0 - 0.2,
    fs: 56,
    rot: -1.5,
  });
}
{
  // l'astuce n° 2 : un couteau qui coupe très bien
  const S0 = cue("e-2", "Prends") - 0.3,
    tCoupe = cue("e-2", "coupe"),
    tBien = cue("e-2", "bien"),
    tMoins = cue("e-2", "moins"),
    S1 = cue("e-2", "alors") - 0.55;
  const tCut = tCoupe + 0.1;
  const { S } = cellules({ id: "S", tCut, large: 34, tMix: tBien + 0.5, tGaz: tMoins });
  sfx(tCut - 0.3, "whoosh", 0.4);
  sfx(tCut, "tic", 0.5);
  sfx(tMoins + 0.1, "souffle", 0.25);
  S.cam = camKeys([
    [S0, { x: 960, y: 540, z: 1.1 }, "hold"],
    [tCut, { x: 960, y: 540, z: 1.0 }, "lin"],
    [tBien + 0.4, { x: 1000, y: 480, z: 1.7 }],
    [S1, { x: 996, y: 470, z: 1.8 }, "lin"],
  ]);
  label(110, 930, "astuce n° 2 : un bon couteau déchire moins de sacs", {
    tin: tBien,
    tout: S1 - 0.1,
    fs: 50,
  });
}
