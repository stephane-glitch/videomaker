/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : sous la vitre. La grille de fils minuscules : des lignes, des colonnes, et un tout petit peu d'électricité.
// Décor T : la même grille, avec ses repères (A, B, C… et 1, 2, 3…). Le doigt change quelque chose sur une ligne et sur
//           une colonne : la tablette sait où il est. Comme à la bataille navale !
const FOND = "#12303a",
  LIGNE = "#8fd3ff",
  COLONNE = "#f2b134";
const GR = { x0: 260, dx: 200, nc: 8, y0: 200, dy: 170, nr: 5 },
  gx = (j) => GR.x0 + j * GR.dx,
  gy = (i) => GR.y0 + i * GR.dy;
// la grille. o : tR(i), tC(j) → l'instant où chaque fil se dessine ; force(t) → visibilité des fils (0..1) ;
//   hot(t) → { row, col } : la ligne et la colonne qui « ont changé » ; scan(t) → { row, col } : celles que la tablette
//   est en train de vérifier ; elec(t) → vrai : on voit l'électricité courir ; reperes(t) → vrai : A, B, C… et 1, 2, 3…
function grille(o = {}) {
  const force = (t) => (o.force ? o.force(t) : 1),
    hot = (t) => (o.hot ? o.hot(t) : { row: -1, col: -1 }),
    scan = (t) => (o.scan ? o.scan(t) : { row: -1, col: -1 });
  for (let i = 0; i < GR.nr; i++) {
    const y = gy(i),
      t0 = o.tR ? o.tR(i) : -1e9;
    P({
      pts: rect(160, y - 5, 1600, 10),
      fill: LIGNE,
      lift: 0,
      jmp: 0,
      res: 1,
      pivot: [160, y],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        const h = hot(t).row === i,
          sc = scan(t).row === i;
        return {
          sx: EASES.out(lin(t, t0, t0 + 0.5)),
          sy: h ? 2.6 + 0.6 * Math.sin(t * 9) : sc ? 2 : 1,
          a: h || sc ? 1 : force(t),
        };
      },
    });
    P({
      pts: rect(gx(0) - 190, y - 46, 92, 92, i + 2, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [gx(0) - 144, y],
      flow: true,
      show: (t) => !!(o.reperes && o.reperes(t)),
      anim: (t) => ({ s: hot(t).row === i ? 1.35 + 0.08 * Math.sin(t * 9) : 1 }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="68" fill="#2f6fd0">${"ABCDE"[i]}</text>`,
    });
  }
  for (let j = 0; j < GR.nc; j++) {
    const x = gx(j),
      t0 = o.tC ? o.tC(j) : -1e9;
    P({
      pts: rect(x - 5, 110, 10, 860),
      fill: COLONNE,
      lift: 0,
      jmp: 0,
      res: 1,
      pivot: [x, 110],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        const h = hot(t).col === j,
          sc = scan(t).col === j;
        return {
          sy: EASES.out(lin(t, t0, t0 + 0.5)),
          sx: h ? 2.6 + 0.6 * Math.sin(t * 9) : sc ? 2 : 1,
          a: h || sc ? 1 : force(t),
        };
      },
    });
    P({
      pts: rect(x - 46, 6, 92, 92, j + 9, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, 52],
      flow: true,
      show: (t) => !!(o.reperes && o.reperes(t)),
      anim: (t) => ({ s: hot(t).col === j ? 1.35 + 0.08 * Math.sin(t * 9) : 1 }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="68" fill="#c9762a">${j + 1}</text>`,
    });
  }
  // l'électricité : de petits grains jaunes qui courent dans les fils
  if (o.elec) {
    for (let i = 0; i < GR.nr; i++)
      for (let k = 0; k < 2; k++)
        P({
          pts: oval(0, 0, 11, 11, 10),
          smooth: true,
          fill: ELEC,
          lift: 0,
          jmp: 0,
          flow: true,
          show: o.elec,
          anim: (t) => ({
            x: 160 + ((((t * 0.11 + k / 2 + i * 0.17) % 1) + 1) % 1) * 1600,
            y: gy(i),
            s: 0.8 + 0.3 * Math.sin(t * 8 + i + k),
          }),
        });
    for (let j = 0; j < GR.nc; j++)
      P({
        pts: oval(0, 0, 11, 11, 10),
        smooth: true,
        fill: ELEC,
        lift: 0,
        jmp: 0,
        flow: true,
        show: o.elec,
        anim: (t) => ({
          x: gx(j),
          y: 110 + ((((t * 0.13 + j * 0.23) % 1) + 1) % 1) * 860,
          s: 0.8 + 0.3 * Math.sin(t * 8 + j),
        }),
      });
  }
}
// le fond : l'intérieur de l'écran, avec le reflet de la vitre qui passe
function sousLaVitre() {
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: FOND,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [0, 1].forEach((k) =>
    P({
      layer: "front",
      pts: [
        [-200, -300],
        [60 + k * 120, -300],
        [-500, 1500],
        [-760 - k * 120, 1500],
      ],
      fill: "#ffffff",
      alpha: 0.07,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: ((((t * 0.09 + k * 0.5) % 1) + 1) % 1) * 3600 }),
    }),
  );
}
{
  const S = set("B", [
    ["board", 1],
    ["world", 1],
    ["front", 1.06, 2],
  ]);
  const B1 = cue("b-1", "vitre") + 0.4,
    tDessous = cue("b-1", "dessous"),
    tGrille = cue("b-1", "grille"),
    tMinus = cue("b-1", "minuscules"),
    tFins = cue("b-1", "fins"),
    tTransp = cue("b-1", "transparents"),
    tLignes = cue("b-1", "lignes"),
    tColonnes = cue("b-1", "colonnes"),
    B2 = cue("b-2") - 0.25,
    tFils = cue("b-2", "fils"),
    tElec = cue("b-2", "d'électricité"),
    tTellement = cue("b-2", "Tellement"),
    tRien = cue("b-2", "rien"),
    B3 = cue("b-3") - 0.25,
    tSous = cue("b-3", "sous"),
    tMeme = cue("b-3", "Même"),
    tPeur = cue("b-3", "peur"),
    C0 = T("c");
  const FP = [1060, 540];
  sfx(B1, "plouf", 0.3);
  sfx(tGrille, "tic", 0.4);
  sfx(tLignes, "pop", 0.4);
  sfx(tColonnes, "pop", 0.4);
  sfx(tElec - 0.2, "gresille", 0.22);
  sfx(tSous, "tic", 0.5);
  sfx(tPeur, "chime", 0.4);
  S.cam = camKeys([
    [B1, { x: 960, y: 540, z: 2.4 }, "hold"],
    [tGrille + 0.3, { x: 960, y: 540, z: 1.0 }, "out"],
    [tFins - 0.2, { x: 950, y: 536, z: 1.05 }, "lin"],
    [tFins + 0.4, { x: 700, y: 420, z: 2.3 }],
    [tLignes - 0.4, { x: 716, y: 424, z: 2.4 }, "lin"],
    [tLignes, { x: 960, y: 540, z: 1.0 }],
    [B2, { x: 954, y: 544, z: 1.05 }, "lin"],
    [tElec, { x: 820, y: 480, z: 1.8 }],
    [tRien, { x: 900, y: 500, z: 1.9 }, "lin"],
    [B3 + 0.3, { x: 1040, y: 600, z: 1.3 }],
    [C0, { x: 1046, y: 596, z: 1.38 }, "lin"],
  ]);
  sousLaVitre();
  grille({
    tR: (i) => B1 + 0.25 + i * 0.09,
    tC: (j) => tDessous + 0.3 + j * 0.07,
    // « si fins qu'ils sont transparents » : ils s'effacent presque, puis on les rallume pour les regarder
    force: (t) => 0.75 - 0.6 * E(t, tFins, tTransp) * (1 - E(t, tTransp + 0.7, tLignes - 0.3)),
    hot: (t) => ({
      row:
        t > tLignes - 0.1 && t < tColonnes - 0.2 ? Math.floor((t - tLignes + 0.1) * 9) % GR.nr : -1,
      col: t > tColonnes - 0.1 && t < B2 ? Math.floor((t - tColonnes + 0.1) * 12) % GR.nc : -1,
    }),
    elec: (t) => t > tFils - 0.2,
  });
  // la plongée : on traverse la vitre
  ronds(960, 540, B1 - 0.05, { fill: "#bfe6ff", grand: 9 });
  ronds(960, 540, B1 + 0.25, { fill: "#bfe6ff", grand: 9 });
  // b-3 : le doigt de Zoé se pose bravement. Quelques étincelles… toutes petites
  doigt(FP[0], FP[1], {
    show: (t) => t > B3 - 0.3,
    anim: (t) => ({
      y:
        800 * (1 - EASES.out(lin(t, B3, tSous))) +
        40 * Math.abs(Math.sin((t - tMeme) * 7)) * (t > tMeme ? 1 : 0),
      r: -6,
    }),
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(0, 0, 20, 8, 4, i),
      fill: ELEC,
      lift: 0,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tSous,
      anim: (t) => {
        const u = ((((t - tSous) * 1.4 + i / 6) % 1) + 1) % 1,
          a = (i / 6) * TAU + 0.4;
        return {
          x: FP[0] + Math.cos(a) * (60 + 70 * u),
          y: FP[1] + 10 + Math.sin(a) * (40 + 60 * u),
          s: 1 - u,
          r: t * 200,
        };
      },
    });
  ronds(FP[0], FP[1], tSous, { fill: LIGNE });
  letters("MÊME PAS PEUR !", 420, 90, {
    size: 84,
    tin: tMeme,
    tout: C0 - 0.2,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  label(110, 930, "sous la vitre : une grille de fils très fins", {
    tin: tMinus,
    tout: tLignes - 0.5,
    fs: 54,
  });
  label(110, 930, "des lignes… et des colonnes", { tin: tLignes + 0.2, tout: B2 + 0.2, fs: 56 });
  label(110, 930, "un tout petit peu d'électricité : on ne sent rien", {
    tin: tElec + 0.3,
    tout: B3 - 0.1,
    fs: 52,
  });
}
{
  const S = set("T", [
    ["board", 1],
    ["world", 1],
    ["front", 1.06, 2],
  ]);
  const T0 = cue("c-2") - 0.25,
    tRemarque = cue("c-2", "remarque"),
    tChange = cue("c-2", "changé"),
    tLigne = cue("c-2", "ligne"),
    tColonne = cue("c-2", "colonne"),
    tSait = cue("c-2", "sait"),
    tOu = cue("c-2", "où"),
    tVerifie = cue("c-2", "vérifie"),
    tCent = cue("c-2", "cent"),
    C3 = cue("c-3") - 0.25,
    tBataille = cue("c-3", "bataille"),
    tB = cue("c-3", "B"),
    tTouche = cue("c-3", "touché"),
    D0 = T("d");
  const RI = 1,
    CJ = 3,
    PT = [gx(CJ), gy(RI)];
  const mer = (t) => E(t, C3 + 0.1, C3 + 0.6);
  S.ones = (t) => t > tVerifie && t < C3;
  sfx(T0 + 0.3, "tic", 0.5);
  sfx(tLigne - 0.3, "pop", 0.45);
  sfx(tColonne - 0.3, "pop", 0.45);
  sfx(tSait + 0.3, "chime", 0.45);
  sfx(tVerifie, "compteur", 0.3);
  sfx(tVerifie + 1, "compteur", 0.3);
  sfx(C3 + 0.2, "vent", 0.15);
  sfx(tBataille, "plouf", 0.3);
  sfx(tTouche, "plouf", 0.5);
  sfx(tTouche + 0.05, "pop-gros", 0.4);
  S.cam = camKeys([
    [T0, { x: PT[0] + 40, y: PT[1] + 80, z: 1.7 }, "hold"],
    [tRemarque + 0.4, { x: PT[0] + 40, y: PT[1] + 70, z: 1.6 }, "lin"],
    [tChange, { x: 940, y: 520, z: 1.05 }],
    [tLigne, { x: 900, y: 500, z: 1.12 }, "lin"],
    [tColonne, { x: 890, y: 500, z: 1.18 }, "lin"],
    [tSait, { x: PT[0], y: PT[1], z: 1.9 }],
    [tOu + 0.5, { x: PT[0] + 6, y: PT[1], z: 2.0 }, "lin"],
    [tVerifie + 0.3, { x: 960, y: 540, z: 1.0 }],
    [C3, { x: 956, y: 540, z: 1.04 }, "lin"],
    [tBataille + 0.4, { x: 900, y: 480, z: 1.3 }],
    [tTouche - 0.2, { x: PT[0] + 20, y: PT[1] + 10, z: 1.7 }, "lin"],
    [tTouche + 0.2, { x: PT[0] + 20, y: PT[1] + 10, z: 1.5 }, "out"],
    [D0, { x: PT[0] + 26, y: PT[1] + 14, z: 1.56 }, "lin"],
  ]);
  sousLaVitre();
  // la mer de la bataille navale (elle recouvre le fond à la fin)
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#2f7fc4",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > C3,
    anim: (t) => ({ a: mer(t) }),
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: blob(200 + i * 320, 200 + ((i * 431) % 700), 240, 110, 10, i + 5, 0.2),
      smooth: true,
      fill: i % 2 ? "#5aa5de" : "#2a6fb0",
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      show: (t) => t > C3,
      anim: (t) => ({ x: 30 * Math.sin(t * 0.6 + i), a: 0.5 * mer(t) }),
    });
  grille({
    force: () => 0.7,
    reperes: () => true,
    hot: (t) => ({
      row: t > tLigne - 0.4 && t < tVerifie ? RI : t > tB && t < D0 ? RI : -1,
      col: t > tColonne - 0.4 && t < tVerifie ? CJ : t > tB + 0.2 && t < D0 ? CJ : -1,
    }),
    // elle vérifie tout, très vite : les lignes puis les colonnes, sans arrêt
    scan: (t) =>
      t > tVerifie && t < C3
        ? {
            row: Math.floor((t - tVerifie) * 15) % GR.nr,
            col: Math.floor((t - tVerifie) * 24) % GR.nc,
          }
        : { row: -1, col: -1 },
    elec: (t) => t < C3,
  });
  // l'endroit touché : un point qui brille
  ronds(PT[0], PT[1], T0 + 0.3, { fill: ELEC });
  ronds(PT[0], PT[1], tColonne - 0.2, { fill: ELEC, grand: 2.6 });
  P({
    pts: oval(PT[0], PT[1], 30, 30, 16),
    smooth: true,
    fill: ELEC,
    lift: 2,
    jmp: 0,
    pivot: PT,
    flow: true,
    show: (t) => t > T0 + 0.3 && t < C3 + 0.3,
    anim: (t) => ({ s: EASES.back(lin(t, T0 + 0.3, T0 + 0.5)) * (1 + 0.2 * Math.sin(t * 8)) }),
  });
  // le doigt : il touche, puis se retire pour qu'on voie la grille
  doigt(PT[0], PT[1], {
    show: (t) => t < tChange + 0.3,
    anim: (t) => ({
      y:
        900 * EASES.in(lin(t, tRemarque + 0.2, tChange + 0.2)) +
        30 * (1 - EASES.out(lin(t, T0, T0 + 0.3))),
      r: -4,
    }),
  });
  // « elle sait exactement où tu es » : B4
  letters("B4", PT[0] + 90, PT[1] - 190, {
    size: 120,
    tin: tSait + 0.3,
    tout: tVerifie + 0.2,
    jmp: 0,
    snd: false,
  });
  // --- la bataille navale : un petit bateau en B4 ---
  group(
    {
      pivot: PT,
      flow: true,
      show: (t) => t > tBataille - 0.2,
      anim: (t) => ({
        s: EASES.back(lin(t, tBataille - 0.2, tBataille + 0.15)),
        y: 6 * Math.sin(t * 3) + 60 * E(t, tTouche + 0.1, tTouche + 1.2),
        r: 4 * Math.sin(t * 2) + 28 * E(t, tTouche, tTouche + 0.8),
      }),
    },
    () => {
      P({
        pts: [
          [PT[0] - 90, PT[1] + 10],
          [PT[0] + 90, PT[1] + 10],
          [PT[0] + 60, PT[1] + 56],
          [PT[0] - 60, PT[1] + 56],
        ],
        fill: "#d9482f",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({ pts: rect(PT[0] - 5, PT[1] - 96, 10, 110), fill: "#8a5a3a", lift: 1, jmp: 0 });
      P({
        pts: [
          [PT[0] + 8, PT[1] - 92],
          [PT[0] + 74, PT[1] - 8],
          [PT[0] + 8, PT[1] - 8],
        ],
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  eclabousse(tTouche, PT[0], PT[1] + 20, 14, { seed: 3, v: 460, fill: "#e8f6ff" });
  onomato("TOUCHÉ !", tTouche + 0.05, 560, 90, { size: 150, dur: 1.2 });
  label(110, 930, "ça a changé sur cette ligne… et sur cette colonne", {
    tin: tLigne - 0.2,
    tout: tSait + 0.2,
    fs: 50,
  });
  label(110, 930, "elle vérifie environ 100 fois par seconde", {
    tin: tVerifie + 0.4,
    tout: C3 - 0.05,
    fs: 54,
  });
}
