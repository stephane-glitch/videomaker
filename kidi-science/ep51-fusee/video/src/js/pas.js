/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le pas de tir. Trois endroits : 1) la fusée sur sa table de lancement (gaz vers le bas, fusée vers le haut ;
//   la poussée contre le poids) ; 2) le moteur en coupe : les deux tuyaux, la chambre où ça brûle, la tuyère ;
//   3) la balançoire géante : la fusée pèse autant que cent trente éléphants.
const CIEL = "#9fd8f5",
  POIDS = "#2f6f8f";
// le pas de tir (ciel, jungle, dalle, table et tour de lancement) autour de x ; sol = hauteur de la table
function pasDeTir(x, sol) {
  P({
    layer: "board",
    pts: rect(x - 1700, -2600, 3400, 4300),
    fill: CIEL,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [
    [x - 760, 200, 360],
    [x + 620, 110, 420],
    [x - 300, -500, 380],
    [x + 480, -1100, 440],
    [x - 640, -1700, 400],
  ].forEach(([cx, cy, w], i) => cloud(cx, cy, w, { layer: "board", seed: i + 31 }));
  P({
    layer: "board",
    pts: band(x - 1700, x + 1700, sol - 90, sol + 400, 7, 44, 120),
    fill: "#2e7d4f",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(x - 1700, sol + 40, 3400, 900),
    fill: "#b9b3a4",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // la tour
  P({
    pts: rect(x - 440, sol - 640, 70, 680, 2, 1),
    fill: "#d9482f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, k) =>
          `<path d="M0 ${k * 80}L${w} ${k * 80 + 80}M${w} ${k * 80}L0 ${k * 80 + 80}" stroke="#fbf8f0" stroke-width="7"/>`,
      ).join(""),
  });
  [-560, -330].forEach((dy) =>
    P({ pts: rect(x - 372, sol + dy, 300, 22), fill: "#8a8578", stock: "sugar", lift: 2, jmp: 0 }),
  );
  // la table
  P({ pts: rect(x - 230, sol, 460, 44, 2, 2), fill: "#6f6a60", stock: "sugar", lift: 5, jmp: 0 });
  [-190, 190].forEach((d) =>
    P({ pts: rect(x + d - 24, sol + 40, 48, 60), fill: "#55514a", lift: 2, jmp: 0 }),
  );
}
{
  const S = set("C", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const C0 = T("c"),
    tPareil = cue("c-1", "pareil"),
    tFort = cue("c-1", "fort"),
    M0 = cue("c-1", "Dans") - 0.3, // le moteur en coupe
    tMoteur = cue("c-1", "moteur"),
    tBrule = cue("c-1", "brûle"),
    tGaz = cue("c-1", "gaz"),
    tJaill = cue("c-1", "jaillissent"),
    tTuyere = cue("c-1", "tuyère"),
    tDix = cue("c-1", "dix"),
    C2 = cue("c-2") - 0.25,
    tBas = cue("c-2", "bas"),
    tHaut = cue("c-2", "haut"),
    C3 = cue("c-3") - 0.25,
    tLourd = cue("c-3", "lourd"),
    C4 = cue("c-4") - 0.25,
    tAriane = cue("c-4", "Ariane"),
    tPesait = cue("c-4", "pesait"),
    tCent = cue("c-4", "cent"),
    tEleph = cue("c-4", "éléphants"),
    P0 = cue("c-4", "Pour") - 0.3,
    tPoussee = cue("c-4", "poussée"),
    tForte = cue("c-4", "forte"),
    tPoids = cue("c-4", "poids"),
    tSinon = cue("c-4", "Sinon"),
    tClouee = cue("c-4", "clouée"),
    D0 = T("d");
  const RX = 960,
    SOL = 800,
    X2 = 4000,
    X4 = 7000,
    tBoum = tLourd - 0.15, // la fusée retombe (trop lourde)
    tBoum2 = tClouee - 0.1;
  const feu = (t) =>
      Math.max(
        0.9 * E(t, tFort - 0.1, tFort + 0.1) * (1 - E(t, tFort + 0.6, tFort + 0.9)),
        0.95 * E(t, C2 + 0.1, C2 + 0.5) * (1 - E(t, tBoum - 0.5, tBoum - 0.3)),
        (0.35 + 0.65 * E(t, tPoussee, tForte)) *
          E(t, P0 + 0.2, P0 + 0.6) *
          (1 - E(t, tSinon, tSinon + 0.2)),
      ),
    monte = (t) =>
      -170 * E(t, tBas - 0.4, tHaut + 0.2) * (1 - EASES.in(lin(t, tBoum - 0.4, tBoum))) -
      380 * EASES.io(lin(t, tForte, tSinon + 0.1)) * (1 - EASES.in(lin(t, tSinon + 0.15, tBoum2)));
  S.ones = (t) => (t > tBoum - 0.1 && t < tBoum + 0.5) || (t > tBoum2 - 0.1 && t < tBoum2 + 0.5);
  sfx(tFort - 0.1, "feu", 0.4);
  sfx(tBrule, "feu", 0.35);
  sfx(tJaill, "souffle", 0.45);
  sfx(C2 + 0.1, "feu", 0.45);
  sfx(tBoum, "pop-gros", 0.6);
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((i) =>
    sfx(tPesait + 0.3 + i * 0.17, i % 2 ? "pop" : "tic", 0.4),
  );
  sfx(P0 + 0.2, "feu", 0.45);
  sfx(tForte, "whoosh", 0.35);
  sfx(tBoum2, "pop-gros", 0.6);
  const chocs = jumpAt([
      [tBoum, 0.8],
      [tBoum2, 0.8],
    ]),
    cam = camKeys([
      [C0, { x: RX, y: 470, z: 1.0 }, "hold"],
      [tFort - 0.2, { x: RX, y: 500, z: 1.12 }, "lin"],
      [M0, { x: RX, y: 760, z: 2.2 }, "in"],
      // 2) le moteur
      [M0 + 0.01, { x: X2, y: 300, z: 1.15 }, "hold"],
      [tBrule - 0.2, { x: X2, y: 330, z: 1.2 }, "lin"],
      [tBrule + 0.3, { x: X2, y: 520, z: 1.35 }],
      [tGaz + 0.6, { x: X2, y: 540, z: 1.4 }, "lin"],
      [tJaill + 0.5, { x: X2, y: 820, z: 1.1 }],
      [C2, { x: X2, y: 860, z: 1.14 }, "lin"],
      // 1) gaz vers le bas, fusée vers le haut… mais c'est lourd
      [C2 + 0.01, { x: RX, y: 560, z: 1.2 }, "hold"],
      [tHaut + 0.3, { x: RX, y: 430, z: 1.12 }],
      [tBoum - 0.3, { x: RX, y: 420, z: 1.14 }, "lin"],
      [tBoum + 0.1, { x: RX, y: 520, z: 1.3 }],
      [C4 + 0.4, { x: RX, y: 530, z: 1.34 }, "lin"],
      // 3) la balançoire
      [C4 + 0.41, { x: X4, y: 520, z: 1.0 }, "hold"],
      [P0, { x: X4 + 40, y: 520, z: 1.06 }, "lin"],
      // 1) la poussée contre le poids
      [P0 + 0.01, { x: RX, y: 500, z: 1.1 }, "hold"],
      [tForte, { x: RX, y: 480, z: 1.14 }, "lin"],
      [tSinon, { x: RX, y: 300, z: 1.0 }],
      [tBoum2 + 0.1, { x: RX, y: 520, z: 1.25 }],
      [D0, { x: RX, y: 530, z: 1.3 }, "lin"],
    ]);
  S.cam = (t) => {
    const c = cam(t);
    return {
      x: c.x + 5 * Math.sin(t * 43) * (t < M0 || t > C2 ? feu(t) : 0),
      y: c.y - 34 * chocs(t) + 4 * Math.sin(t * 37) * (t < M0 || t > C2 ? feu(t) : 0),
      z: c.z,
    };
  };
  // ===== 1) la fusée sur son pas de tir =====
  pasDeTir(RX, SOL);
  // la fumée qui s'étale au pied
  for (let i = 0; i < 12; i++) {
    const d = i % 2 ? 1 : -1;
    P({
      pts: blob(0, 0, 90, 70, 9, i, 0.22),
      smooth: true,
      fill: "#fbf8f0",
      lift: 3,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => feu(t) > 0.1 && (t < M0 || t > C2),
      anim: (t) => {
        const u = (((t * 0.9 + i / 12) % 1) + 1) % 1;
        return {
          x: RX + d * (60 + 620 * u),
          y: SOL + 20 - 90 * u * u + monte(t) * 0.15,
          s: (0.4 + 1.5 * u) * feu(t),
          a: 1 - u,
        };
      },
    });
  }
  lanceur(RX, SOL, {
    s: 0.9,
    feu,
    anim: (t) => ({
      y: monte(t),
      x: 3 * Math.sin(t * 50) * feu(t),
      sy: 1 - 0.06 * Math.max(0, wob(t, tBoum, 4, 7), wob(t, tBoum2, 4, 7)),
    }),
  });
  // les flèches : les gaz vers le bas (orange), la fusée vers le haut (vert)
  force(RX + 230, SOL - 150, 200, 90, GAZ, { w: 60, tin: tBas - 0.3, tout: tBoum - 0.4 });
  force(RX + 230, SOL - 330, 220, -90, POUSSEE, {
    w: 60,
    tin: tHaut - 0.5,
    tout: tBoum - 0.4,
    anim: (t) => ({ y: monte(t), s: 1 + 0.05 * Math.sin(t * 6) }),
  });
  onomato("BOUM !", tBoum, 1130, 150, { size: 150, dur: 1.0 });
  // le poids (bleu, vers le bas) contre la poussée (vert, vers le haut) qui grandit
  force(RX - 250, SOL - 330, 250, 90, POIDS, {
    w: 64,
    tin: P0 + 0.3,
    tout: D0 + 0.2,
    anim: (t) => ({
      y: monte(t),
      s: 1 + 0.04 * Math.sin(t * 5) + 0.2 * Math.max(0, wob(t, tPoids - 0.1, 3, 4)),
    }),
  });
  force(RX + 250, SOL - 80, 250, -90, POUSSEE, {
    w: 64,
    tin: tPoussee - 0.3,
    tout: D0 + 0.2,
    anim: (t) => ({
      y: monte(t),
      s:
        (0.45 + 0.9 * E(t, tPoussee, tForte)) * (1 - 0.72 * E(t, tSinon, tSinon + 0.25)) +
        0.03 * Math.sin(t * 9),
    }),
  });
  letters("POIDS", RX - 640, SOL - 250, {
    size: 62,
    tin: P0 + 0.45,
    tout: D0 + 0.1,
    snd: false,
    jmp: 0,
    col: [[POIDS, "#fff6e0"]],
  });
  letters("POUSSÉE", RX + 330, SOL - 250, {
    size: 62,
    tin: tPoussee - 0.15,
    tout: D0 + 0.1,
    snd: false,
    jmp: 0,
    col: [[POUSSEE, "#fff6e0"]],
  });
  onomato("CLONG !", tBoum2, 1100, 140, { size: 140, dur: 0.9 });
  // ===== 2) le moteur en coupe =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -700, 3000, 2600),
    fill: "#1c2233",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-grid", 0.12),
  });
  const CY2 = 520; // le milieu de la chambre
  // les deux tuyaux : l'oxygène (bleu) et le carburant (orange)
  [
    [-1, "#7fb6ee"],
    [1, "#f2a05a"],
  ].forEach(([d, fill], j) => {
    const cl = curve(
      [
        [X2 + d * 330, -300],
        [X2 + d * 330, 60],
        [X2 + d * 260, 250],
        [X2 + d * 70, CY2 - 130],
      ],
      8,
    );
    P({ pts: strip(cl, 84), fill: "#55514a", stock: "sugar", lift: 3, jmp: 0 });
    P({ pts: strip(cl, 56), fill: "#2b2b2b", lift: 1, jmp: 0 });
    for (let i = 0; i < 7; i++)
      P({
        pts: gouttePts(0, 0, 17),
        smooth: true,
        fill,
        lift: 1,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        anim: (t) => {
          const u = (((t * 0.55 + i / 7 + j * 0.07) % 1) + 1) % 1,
            [x, y, a] = along(cl, u);
          return { x, y, r: a + 90 + 180, s: 1 - 0.5 * E(u, 0.85, 1) };
        },
      });
  });
  // la chambre où ça brûle
  P({
    pts: oval(X2, CY2, 210, 190, 30),
    smooth: true,
    fill: "#55514a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({ pts: oval(X2, CY2, 168, 150, 30), smooth: true, fill: "#3a1a10", lift: 1, jmp: 0 });
  group(
    {
      pivot: [X2, CY2 + 120],
      flow: true,
      show: (t) => t > tBrule - 0.2,
      anim: (t) => ({
        s: EASES.back(lin(t, tBrule - 0.2, tBrule + 0.2)) * (1 + 0.05 * Math.sin(t * 13)),
      }),
    },
    () => flammes(X2, CY2 + 130, 250, 230),
  );
  // la tuyère : elle s'évase vers le bas, les gaz y filent
  P({
    pts: [
      [X2 - 52, CY2 + 150],
      [X2 + 52, CY2 + 150],
      [X2 + 250, 1160],
      [X2 - 250, 1160],
    ],
    fill: "#3a1a10",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: [
      [X2 - 40, CY2 + 150],
      [X2 + 40, CY2 + 150],
      [X2 + 150, 1700],
      [X2 - 150, 1700],
    ],
    fill: GAZ,
    alpha: 0.85,
    lift: 0,
    jmp: 0,
    pivot: [X2, CY2 + 150],
    flow: true,
    show: (t) => t > tGaz - 0.2,
    anim: (t) => ({ sy: EASES.out(lin(t, tGaz - 0.2, tJaill)), sx: 1 + 0.1 * Math.sin(t * 29) }),
  });
  P({
    pts: [
      [X2 - 20, CY2 + 150],
      [X2 + 20, CY2 + 150],
      [X2 + 70, 1700],
      [X2 - 70, 1700],
    ],
    fill: "#ffd84a",
    alpha: 0.9,
    lift: 0,
    jmp: 0,
    pivot: [X2, CY2 + 150],
    flow: true,
    show: (t) => t > tGaz - 0.2,
    anim: (t) => ({
      sy: EASES.out(lin(t, tGaz - 0.1, tJaill + 0.1)),
      sx: 1 + 0.14 * Math.sin(t * 33 + 1),
    }),
  });
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(0, 0, 13, 13, 8),
      smooth: true,
      fill: "#fffbe0",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tJaill - 0.3,
      anim: (t) => {
        const u = (((t * 2.6 + i / 16) % 1) + 1) % 1;
        return { x: X2 + (rnd(i * 3) - 0.5) * (60 + 330 * u), y: CY2 + 160 + 1000 * u, sy: 2.6 };
      },
    });
  [-1, 1].forEach((d) =>
    P({
      pts: strip(
        [
          [X2 + d * 66, CY2 + 140],
          [X2 + d * 120, CY2 + 330],
          [X2 + d * 270, 1180],
        ],
        36,
        22,
      ),
      fill: "#8a8578",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    }),
  );
  // le compteur de vitesse
  compteur(1180, 120, 5, (t) => 10000 * EASES.out(lin(t, tDix - 0.5, tDix + 0.5)), {
    layer: "fixed",
    w: 70,
    h: 104,
    sep: 16,
    pad: false,
    g: { tin: tDix - 0.5, tout: C2 - 0.05, from: [0, -120, 6], res: 1 },
  });
  letters("km/h", 1640, 132, {
    size: 60,
    tin: tDix - 0.3,
    tout: C2 - 0.05,
    layer: "fixed",
    snd: false,
    jmp: 0,
    col: [["#fbf8f0", INK]],
  });
  // ===== 3) la balançoire : la fusée d'un côté, cent trente éléphants de l'autre =====
  P({
    layer: "board",
    pts: rect(X4 - 1500, -700, 3000, 2600),
    fill: CIEL,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [X4 - 700, X4 + 100, X4 + 760].forEach((x, i) =>
    cloud(x, 120 + (i % 2) * 90, 340, { layer: "board", seed: i + 51 }),
  );
  P({
    pts: rect(X4 - 1500, 880, 3000, 900),
    fill: "#7fc46a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({
    pts: [
      [X4 - 90, 884],
      [X4, 770],
      [X4 + 90, 884],
    ],
    fill: "#d9482f",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  const NE = 11,
    te = (i) => tPesait + 0.25 + i * 0.17, // l'éléphant i se pose
    penche = (t) => {
      let n = 0;
      for (let i = 0; i < NE; i++) n += E(t, te(i), te(i) + 0.15);
      return -9 * (1 - n / NE) + 2.5 * wob(t, te(NE - 1) + 0.1, 1.6, 2.5);
    };
  group({ pivot: [X4, 770], flow: true, anim: (t) => ({ r: penche(t) }) }, () => {
    P({
      pts: rect(X4 - 720, 752, 1440, 34, 2, 2),
      fill: "#b8823a",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
    lanceur(X4 - 520, 752, {
      s: 0.56,
      anim: (t) => ({ y: -10 * Math.max(0, wob(t, te(NE - 1) + 0.1, 3, 5)) }),
    });
    for (let i = 0; i < NE; i++) {
      const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : i < 10 ? 3 : 4,
        k = i - [0, 4, 7, 9, 10][row],
        n = [4, 3, 2, 1, 1][row],
        x = X4 + 430 + (k - (n - 1) / 2) * 128 + (row === 4 ? 0 : 0),
        y = 752 - row * 84 - (row === 4 ? 10 : 0);
      elephant(x, y, {
        s: 0.46,
        fill: i % 2 ? "#9aa3b5" : "#aab3c4",
        show: (t) => t > te(i) - 0.35,
        anim: (t) => ({
          y:
            -900 * (1 - EASES.in(lin(t, te(i) - 0.35, te(i)))) -
            16 * Math.max(0, wob(t, te(i), 4, 7)),
          sy: 1 - 0.1 * Math.max(0, wob(t, te(i), 4, 7)),
          sx: i % 3 === 0 ? -1 : 1,
        }),
      });
    }
  });
  compteur(1380, 130, 3, (t) => 130 * lin(t, tPesait + 0.2, tEleph + 0.3), {
    layer: "fixed",
    w: 84,
    h: 124,
    pad: false,
    g: { tin: tPesait, tout: P0 - 0.05, from: [0, -140, 6], res: 1 },
  });
  letters("×", 1280, 150, {
    size: 90,
    tin: tPesait,
    tout: P0 - 0.05,
    layer: "fixed",
    snd: false,
    jmp: 0,
    col: [["#fbf8f0", INK]],
  });
  label(110, 930, "la tuyère", { tin: tTuyere - 0.3, tout: C2 - 0.15 });
  label(110, 930, "Ariane 5 : 780 tonnes, comme 130 éléphants", {
    tin: tPesait + 0.3,
    tout: P0 - 0.2,
    fs: 50,
  });
  label(110, 930, "pour décoller : poussée plus forte que le poids", {
    tin: tForte,
    tout: D0 - 0.15,
    fs: 48,
  });
}
