/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor T : la poussière qui tombe sur la Terre, tout le temps. 1) La Terre tourne, la poussière arrive de partout.
//       2) La balance : la poussière d'une journée d'un côté, sept éléphants de l'autre. =====
{
  const S = set(
    "T",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.3 },
  );
  const T0 = COUPE.POUSSIERE,
    tPoussiere = cue("e-4", "poussière"),
    tTemps = cue("e-4", "temps"),
    tJour = cue("e-4", "jour"),
    tTombe = cue("e-4", "tombe"),
    tQuarante = cue("e-4", "quarante"),
    tTonnes = cue("e-4", "tonnes"),
    B0 = COUPE.ELEPHANTS,
    tPoids = cue("e-4", "poids"),
    tSept = cue("e-4", "sept"),
    tElephants = cue("e-4", "éléphants"),
    T1 = COUPE.PARACHUTES,
    TX = 960,
    TY = 600,
    TR = 330;
  // ---------- le fond : l'espace ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1200, 9500, 3600),
    fill: "#0d1130",
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 6; k++)
    lueur(-300 + k * 1100, 200 + 700 * rnd(k * 3), 1000, 760, k % 2 ? "#3a3f8a" : "#5a3a8a", {
      layer: "sky",
      a: 0.35,
    });
  semis(-1000, -900, 3200, 2000, 80, { layer: "sky", r: 6, seed: 61 });
  // ================= 1) la Terre, et la poussière qui tombe dessus =================
  lueur(TX, TY, TR * 2.3, TR * 2.3, "#6fb0ff", { a: 0.45 });
  grandeTerre(TX, TY, TR, { anim: (t) => ({ r: 4 * Math.sin(t * 0.5) }) });
  // la poussière : de petits éclats qui arrivent de partout, sans arrêt, et s'éteignent en touchant l'air
  for (let k = 0; k < 44; k++) {
    const deg = rnd(k * 3 + 1) * 360,
      a = (deg * Math.PI) / 180,
      D0 = 800, // la distance où le papier est posé (l'animation le rapproche)
      d0 = 700 + 260 * rnd(k * 5 + 2),
      per = 1.2 + 0.8 * rnd(k * 7 + 3),
      ph = rnd(k * 11 + 4);
    P({
      // un petit trait : la tête vers la Terre, la queue derrière
      pts: [
        [TX + D0, TY - 6],
        [TX + D0 + 12, TY],
        [TX + D0, TY + 6],
        [TX + D0 + 90, TY],
      ],
      fill: k % 3 ? "#fff0b0" : "#ffd070",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [TX, TY],
      flow: true,
      anim: (t) => {
        const u = ((((t - T0) / per + ph) % 1) + 1) % 1,
          d = lerp(d0, TR + 16, u * u);
        return {
          r: deg,
          x: (d - D0) * Math.cos(a),
          y: (d - D0) * Math.sin(a),
          a: u < 0.1 ? u * 10 : u > 0.95 ? (1 - u) * 20 : 1,
        };
      },
    });
  }
  // de tout petits éclairs sur le bord de l'air
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * TAU + 0.3;
    lueur(TX + (TR + 20) * Math.cos(a), TY + (TR + 20) * Math.sin(a), 46, 46, "#fff6c8", {
      a: 0.9,
      flow: true,
      anim: (t) => ({ a: Math.max(0, Math.sin(t * (5 + 2 * rnd(k)) + k * 2.3)) ** 6 }),
    });
  }
  carte(960, 150, "chaque jour", {
    layer: "hud",
    fs: 70,
    res: 1,
    tin: tJour - 0.25,
    tout: tQuarante - 0.15,
    rot: -2,
  });
  carte(960, 150, "44 tonnes par jour", {
    layer: "hud",
    fs: 76,
    res: 1,
    tin: tQuarante - 0.05,
    tout: B0,
    rot: 2,
  });
  // ================= 2) la balance =================
  const BX = 4960, // le pied de la balance
    PY = 300, // le pivot du fléau
    DEMI = 560,
    FIL = 340,
    NB = 7,
    tEl = (k) => B0 + 0.18 + k * 0.2, // l'instant où le k-ième éléphant se pose
    // l'angle du fléau : la poussière seule fait pencher à gauche ; chaque éléphant le redresse
    poseur = (t) => {
      let n = 0;
      for (let k = 0; k < NB; k++) n += E(t, tEl(k), tEl(k) + 0.18);
      return n;
    },
    angle = (t) => -13 * (1 - poseur(t) / NB) + 2.5 * wob(t, tEl(NB - 1) + 0.1, 2.2, 3),
    bout = (t, d) => {
      const r = (angle(t) * Math.PI) / 180;
      return [BX + d * DEMI * Math.cos(r), PY + d * DEMI * Math.sin(r)];
    };
  semis(3600, -400, 6400, 1300, 70, { r: 9, seed: 71 });
  // le pied, le socle
  P({ pts: rect(BX - 22, PY, 44, 720, 3, 1), fill: "#8a5a2c", stock: "kraft", lift: 4, jmp: 0 });
  P({
    pts: rrect(BX - 240, PY + 700, 480, 60, 20, 4),
    fill: "#6a4424",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  // le fléau
  P({
    pts: rrect(BX - DEMI - 20, PY - 16, DEMI * 2 + 40, 32, 14, 4),
    fill: "#c99a5a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    pivot: [BX, PY],
    flow: true,
    anim: (t) => ({ r: angle(t) }),
  });
  P({
    pts: oval(BX, PY, 34, 34, 18),
    smooth: true,
    fill: "#e6c36a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  // les deux plateaux, pendus au bout du fléau
  for (const d of [-1, 1])
    group(
      {
        pivot: [BX + d * DEMI, PY],
        flow: true,
        anim: (t) => {
          const p = bout(t, d);
          return { x: p[0] - (BX + d * DEMI), y: p[1] - PY };
        },
      },
      () => {
        const cx = BX + d * DEMI,
          py = PY + FIL; // le dessus du plateau
        for (const e of [-1, 1])
          P({
            pts: strip(
              [
                [cx, PY],
                [cx + e * 230, py],
              ],
              6,
            ),
            fill: "#6a5a4a",
            stock: "none",
            lift: 0,
            jmp: 0,
            rim: false,
            shade: 0,
          });
        P({
          pts: [
            [cx - 260, py],
            [cx + 260, py],
            [cx + 200, py + 46],
            [cx - 200, py + 46],
          ],
          smooth: false,
          fill: "#e6c36a",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        if (d < 0) {
          // la poussière d'une journée : un tas gris doré, qui scintille
          P({
            pts: [
              [cx - 220, py + 4],
              [cx - 150, py - 70],
              [cx - 40, py - 150],
              [cx + 50, py - 130],
              [cx + 150, py - 60],
              [cx + 220, py + 4],
            ],
            smooth: true,
            fill: "#9a8f80",
            stock: "roche",
            lift: 3,
            jmp: 0,
          });
          for (let k = 0; k < 9; k++)
            P({
              pts: starPts(
                cx - 150 + k * 36,
                py - 30 - 80 * Math.sin((k / 8) * Math.PI) * rnd(k + 3),
                14,
                5,
                4,
                k,
              ),
              fill: "#fff0b0",
              stock: "none",
              lift: 0,
              jmp: 0,
              rim: false,
              shade: 0,
              pivot: [cx - 150 + k * 36, py - 60],
              flow: true,
              anim: (t) => ({ s: 0.4 + 0.8 * Math.abs(Math.sin(t * 4 + k)) }),
            });
          carte(cx, py + 110, "la poussière d'un jour", { fs: 44, rot: -2, snd: false });
        } else {
          // les sept éléphants : ils tombent sur le plateau l'un après l'autre (quatre, puis deux, puis un)
          [
            [-165, 0],
            [-55, 0],
            [55, 0],
            [165, 0],
            [-55, -96],
            [55, -96],
            [0, -192],
          ].forEach(([dx, dy], k) =>
            elephant(cx + dx - 8, py + dy + 2, {
              s: 0.4,
              fill: k % 2 ? "#a8b0c2" : "#9aa3b5",
              show: (t) => t > tEl(k) - 0.3,
              anim: (t) => ({
                y: kf(t, [
                  [tEl(k) - 0.3, -620],
                  [tEl(k), 0, "in"],
                ]),
                sy: 1 - 0.14 * Math.max(0, wob(t, tEl(k), 3, 6)),
                r: k === NB - 1 ? 6 * Math.sin(t * 6) * E(t, tEl(k) + 0.2, tEl(k) + 0.5) : 0,
              }),
            }),
          );
        }
      },
    );
  for (let k = 0; k < NB; k++) sfx(tEl(k), k % 2 ? "pop" : "tic", 0.3);
  sfx(tEl(NB - 1) + 0.25, "trompe", 0.22);
  // le compteur d'éléphants : juste le chiffre, sur une pastille
  P({
    layer: "hud",
    pts: oval(1700, 190, 120, 120, 30),
    smooth: true,
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: B0 + 0.1,
    tout: T1,
    from: [90, 0, 5],
  });
  compteur(1654, 122, 1, (t) => Math.round(poseur(t)), {
    layer: "hud",
    w: 92,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    g: { tin: B0 + 0.15, tout: T1, res: 1 },
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    [T0 - 0.3, { x: TX, y: TY - 20, z: 1.3 }],
    [tTemps, { x: TX, y: TY - 30, z: 1.2 }, "lin"],
    [tQuarante, { x: TX, y: TY - 60, z: 1.0 }, "io"],
    [B0 - 0.02, { x: TX, y: TY - 70, z: 0.96 }, "lin"],
    [B0, { x: BX, y: PY + 320, z: 0.9 }, "hold"],
    [tSept, { x: BX + 30, y: PY + 325, z: 0.95 }, "lin"],
    [T1 + 0.3, { x: BX + 80, y: PY + 320, z: 1.04 }, "io"],
  ]);
  S.ones = (t) => t > B0 && t < T1;
}
