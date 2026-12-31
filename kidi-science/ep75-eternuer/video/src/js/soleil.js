/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor J : devant la maison, en plein soleil. Le nounours sort… et éternue.
//       Puis quatre amis alignés sur le trottoir : un sur quatre éternue à la lumière. =====
{
  const S = set(
    "J",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const SO = COUPE.SOLEIL,
    tSors = cue("e-1", "sors"),
    tSoleil = cue("e-1", "soleil"),
    AT = tSoleil + 0.5,
    tPoivre = cue("e-1", "poivre"),
    QU = COUPE.QUATRE,
    tPersonne = cue("e-2", "personne"),
    tQuatre = cue("e-2", "quatre"),
    AT2 = tQuatre - 0.25,
    DF = COUPE.DEUXFILS,
    SOL = 880,
    PX = 430, // la porte
    BX = 720, // le nounours, une fois dehors
    ETS = [AT, AT2],
    elan = (t) =>
      ETS.reduce((m, e) => Math.max(m, t > e - 0.45 && t < e ? E(t, e - 0.45, e - 0.05) : 0), 0),
    coup = (t) => ETS.reduce((m, e) => Math.max(m, Math.max(0, wob(t, e, 3, 6))), 0),
    bx = (t) =>
      kf(t, [
        [SO, PX],
        [tSors - 0.2, PX],
        [tSors + 0.5, BX, "io"],
      ]);
  // ---------- le ciel, le soleil ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1200, 5000, 3400),
    fill: "#bfe3f7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  group(
    {
      layer: "sky",
      pivot: [1560, 190],
      flow: true,
      anim: (t) => ({ r: t * 14, s: 1 + 0.04 * Math.sin(t * 3) }),
    },
    () => {
      P({
        layer: "sky",
        pts: starPts(1560, 190, 250, 170, 14, 0),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  P({
    layer: "sky",
    pts: oval(1560, 190, 150, 150, 26),
    smooth: true,
    fill: "#ffe98a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  lueur(1560, 190, 900, 900, "#fff3b0", { layer: "sky", a: 0.7 });
  cloud(900, 260, 240, { fill: "#fff", lift: 1, drift: 8, wrap: 2600 });
  // ---------- la maison (à gauche), le jardin ----------
  P({
    pts: rect(-1200, -300, 1900, 1200, 3, 2),
    fill: "#f0d9a8",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.6,
    extra: dots("p-briques", 0.14),
  });
  // l'entrée : l'intérieur sombre, puis la porte ouverte
  P({
    pts: rect(PX - 150, SOL - 520, 300, 520, 2, 1),
    fill: "#3a2f3a",
    stock: "none",
    lift: 0,
    jmp: 0,
  });
  P({
    pts: rect(PX - 176, SOL - 546, 352, 30, 3, 2),
    fill: "#8a5a34",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(PX + d * 164 - 13, SOL - 520, 26, 520, 2, 1),
      fill: "#8a5a34",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  P({
    pts: rect(PX - 250, SOL - 520, 90, 520, 3, 2),
    fill: "#c0694a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  fenetre(-80, SOL - 500, 260, 280, {});
  // le sol : le trottoir, l'herbe
  P({
    pts: rect(-1200, SOL, 5000, 900, 3, 2),
    fill: "#cfc6b4",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(700, 3800, SOL - 60, SOL + 10, 5, 16, 200),
    smooth: true,
    fill: "#8fc76a",
    stock: "coton",
    lift: 2,
    jmp: 0,
  });
  arbre(2080, SOL - 20, { s: 1.4 });
  // le paillasson
  P({
    pts: rrect(PX - 130, SOL - 8, 260, 30, 8, 2),
    fill: "#a8703f",
    stock: "kraft",
    lift: 2,
    jmp: 0,
  });
  // ---------- les trois autres, déjà sur le trottoir ----------
  souris(1250, SOL, {
    s: 1.0,
    peur: (t) => t > AT2 - 0.05 && t < AT2 + 1,
    bras: (t, d) => 14 + (d < 0 ? 110 * E(t, AT2 + 0.2, AT2 + 0.4) : 0),
    anim: (t) => ({ r: 3 * Math.sin(t * 2.2), y: -20 * Math.max(0, wob(t, AT2 + 0.1, 2.6, 4)) }),
  });
  savant(1520, SOL + 20, {
    s: 0.66,
    pose: (t) => ({
      aL: 14,
      aR: 14 + 70 * E(t, AT2 + 0.2, AT2 + 0.45),
      brows: t > AT2 ? 1 : 0.3,
      eyes: 0,
      mouth: t > AT2 ? 1 : 0,
      look: [-0.9, 0.1],
      head: -4,
    }),
  });
  chat(1800, SOL, { s: 0.8, pose: "assis", tail: (t) => 20 * Math.sin(t * 2) });
  // ---------- le nounours : il sort de la maison, cligne des yeux… ----------
  group(
    {
      pivot: [0, SOL],
      flow: true,
      anim: (t) => ({
        x: bx(t),
        y: -26 * Math.abs(Math.sin(Math.PI * lin(t, tSors - 0.2, tSors + 0.5) * 3)) - 22 * coup(t),
        r: 6 * elan(t) - 10 * coup(t),
      }),
    },
    () =>
      nounours(0, SOL - 6, {
        s: 1.4,
        visage: (t) =>
          elan(t) > 0.05
            ? 1
            : ETS.some((e) => t >= e && t < e + 0.4)
              ? 2
              : t > tPoivre - 0.4 && t < QU
                ? 4
                : 0,
        bras: (t, d) =>
          12 + (d < 0 ? 100 * E(t, tPoivre - 0.2, tPoivre) * (1 - E(t, QU - 0.3, QU)) : 0),
      }),
  );
  ETS.forEach((e) => {
    souffle(e, BX + 20, SOL - 330, -24, { n: 6, portee: 420, dur: 0.8, gouttes: 8 });
    sfx(e - 0.02, "tchoum", 0.4);
  });
  onomato("ATCHOUM !", AT, 420, 50, { size: 130, k: 2, dur: 0.9, halo: 1.3 });
  signe(BX + 190, SOL - 520, "?", { tin: tPoivre - 0.1, tout: QU - 0.3 });
  // un sur quatre
  carte(960, 960, "1 sur 4", {
    layer: "hud",
    fs: 90,
    res: 1,
    tin: tPersonne - 0.1,
    tout: DF,
    from: [0, 90, -5],
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // il sort (le cadre s'arrête avant les trois autres)
    [SO, { x: PX + 130, y: SOL - 330, z: 1.6 }],
    [tSors + 0.5, { x: BX - 80, y: SOL - 340, z: 1.75 }, "io"],
    [AT - 0.3, { x: BX - 70, y: SOL - 370, z: 1.7 }, "io"],
    [QU - 0.02, { x: BX - 76, y: SOL - 380, z: 1.74 }, "lin"],
    // un sur quatre
    [QU, { x: 1250, y: 560, z: 0.94 }, "hold"],
    [DF + 0.3, { x: 1270, y: 580, z: 1.02 }, "lin"],
  ]);
  S.jump = jumpAt([
    [AT, 0.6],
    [AT2, 0.5],
  ]);
  S.ones = (t) => ETS.some((e) => t > e - 0.1 && t < e + 0.6);
}
