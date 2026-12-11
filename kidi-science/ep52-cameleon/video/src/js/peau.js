/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : sous la peau du caméléon. 1) des pots de peinture ? presque… ; 2) la peau vue de très près, en coupe :
//   en haut les sacs jaunes, en dessous les cellules pleines de cristaux. Serrés, ils renvoient du bleu (bleu + jaune = vert) ;
//   écartés, du jaune, de l'orange, du rouge ; 3) le laboratoire de Genève (2015).
{
  const S = set("C", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const C0 = T("c"),
    tPots = cue("c-1", "pots"),
    tPeau1 = cue("c-1", "peau"),
    C2 = cue("c-2") - 0.25,
    tPresque = cue("c-2", "Presque"),
    tRegardons = cue("c-2", "Regardons"),
    K0 = cue("c-2", "près") - 0.35, // on plonge dans la peau
    tHaut = cue("c-2", "haut"),
    tSacs = cue("c-2", "sacs"),
    tJaune = cue("c-2", "jaune"),
    C3 = cue("c-3") - 0.25,
    tDessous = cue("c-3", "dessous"),
    tCellules = cue("c-3", "cellules"),
    tCristaux = cue("c-3", "cristaux"),
    tRanges = cue("c-3", "rangés"),
    tRenvoient = cue("c-3", "renvoient"),
    tMiroirs = cue("c-3", "miroirs"),
    C4 = cue("c-4") - 0.25,
    tCalme = cue("c-4", "calme"),
    tSerres = cue("c-4", "serrés"),
    tBleu = cue("c-4", "bleu"),
    tBleu2 = cue("c-4", "bleu", 1),
    tJaune4 = cue("c-4", "jaune"),
    tVert = cue("c-4", "vert"),
    C5 = cue("c-5") - 0.25,
    tPeinture = cue("c-5", "peinture"),
    D0 = T("d"),
    tEnerve = cue("d-1", "s'énerve"),
    tTend = cue("d-1", "tend"),
    tEcartent = cue("d-1", "s'écartent"),
    tJauneD = cue("d-1", "jaune"),
    tOrangeD = cue("d-1", "l'orange"),
    tRougeD = cue("d-1", "rouge"),
    D2 = cue("d-2") - 0.25,
    tFabrique = cue("d-2", "fabrique"),
    tEcarte = cue("d-2", "écarte"),
    D3 = cue("d-3") - 0.25,
    tChercheurs = cue("d-3", "chercheurs"),
    tGeneve = cue("d-3", "Genève"),
    t2015 = cue("d-3", "2015"),
    tMicro = cue("d-3", "microscope"),
    E0 = T("e");
  const X2 = 5000,
    X4 = 9000,
    SURF = 230, // la surface de la peau
    YJ = 355, // le milieu des sacs jaunes
    YC = 630, // le milieu des cellules à cristaux
    CELLS = [X2 - 520, X2, X2 + 520];
  // les cristaux : 0 = serrés, 1 = écartés (d-2 : il les resserre puis les écarte encore, pour bien voir)
  const ecart = (t) =>
      E(t, tEcartent - 0.3, tEcartent + 0.4) -
      E(t, D2 + 0.1, D2 + 0.5) +
      E(t, tEcarte - 0.35, tEcarte + 0.1),
    pas = (t) => lerp(44, 76, ecart(t)),
    // ce que renvoient les cristaux
    teinte = (t) =>
      t < tRenvoient - 0.2
        ? ""
        : t < tBleu - 0.25
          ? "blanc"
          : ecart(t) < 0.5
            ? "bleu"
            : t < tOrangeD - 0.15
              ? "jaune"
              : t < tRougeD - 0.15
                ? "orange"
                : "rouge";
  sfx(tPots, "pop", 0.45);
  sfx(tPresque, "tic", 0.4);
  sfx(K0, "whoosh", 0.35);
  sfx(tSacs, "pop", 0.4);
  sfx(tRanges - 0.4, "tic", 0.5);
  sfx(tRenvoient, "chime", 0.3);
  sfx(tBleu, "chime", 0.35);
  sfx(tVert, "chime", 0.45);
  sfx(tPeinture - 0.3, "bulles", 0.25);
  sfx(tTend, "gonfle", 0.3);
  sfx(tEcartent, "tic", 0.45);
  sfx(tJauneD, "chime", 0.3);
  sfx(tOrangeD, "chime", 0.35);
  sfx(tRougeD, "chime", 0.4);
  sfx(tEcarte, "tic", 0.45);
  sfx(t2015, "pop", 0.4);
  S.cam = camKeys([
    // 1) des pots de peinture ?
    [C0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tPots, { x: 930, y: 560, z: 1.25 }],
    [tRegardons, { x: 920, y: 560, z: 1.32 }, "lin"],
    [K0, { x: 900, y: 580, z: 5 }, "in"],
    // 2) la peau en coupe
    [K0 + 0.01, { x: X2, y: 330, z: 1.6 }, "hold"],
    [tHaut, { x: X2, y: 330, z: 1.5 }, "lin"],
    [C3, { x: X2 + 60, y: 340, z: 1.55 }, "lin"],
    [tCellules, { x: X2, y: 600, z: 1.45 }],
    [tRanges, { x: X2 - 260, y: 620, z: 2.0 }],
    [tRenvoient - 0.3, { x: X2 - 250, y: 620, z: 2.1 }, "lin"],
    [tRenvoient + 0.4, { x: X2, y: 520, z: 1.2 }],
    [C4, { x: X2, y: 510, z: 1.24 }, "lin"],
    [tSerres, { x: X2 + 260, y: 620, z: 2.0 }],
    [tBleu - 0.3, { x: X2 + 250, y: 620, z: 2.06 }, "lin"],
    [tBleu2, { x: X2, y: 480, z: 1.0 }],
    [D0, { x: X2, y: 470, z: 1.04 }, "lin"],
    [tTend, { x: X2, y: 600, z: 1.3 }],
    [tJauneD - 0.4, { x: X2, y: 600, z: 1.36 }, "lin"],
    [tJauneD + 0.1, { x: X2, y: 480, z: 1.0 }],
    [D3, { x: X2, y: 470, z: 1.05 }, "lin"],
    // 3) le laboratoire
    [D3 + 0.01, { x: X4 - 60, y: 520, z: 1.15 }, "hold"],
    [t2015, { x: X4 - 40, y: 520, z: 1.22 }, "lin"],
    [tMicro, { x: X4 + 110, y: 520, z: 1.45 }],
    [E0, { x: X4 + 120, y: 516, z: 1.52 }, "lin"],
  ]);
  // ===== 1) des pots de peinture sous la peau ? =====
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f3e3c0",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: strip(
      [
        [-700, 840],
        [960, 820],
        [2620, 850],
      ],
      70,
    ),
    fill: "#7a5230",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  cameleon(900, 790, {
    s: 1.5,
    teintes: [VERT],
    look: (t) => [8 * Math.sin(t * 1.5), 5 * Math.cos(t * 1.2)],
    anim: (t) => ({ r: 1.5 * Math.sin(t * 1.3), sy: 1 + 0.02 * Math.sin(t * 2.4) }),
  });
  // la fenêtre dans son ventre : trois pots et un pinceau
  group(
    {
      pivot: [900, 600],
      flow: true,
      show: (t) => t > tPots - 0.25,
      anim: (t) => ({
        s: EASES.back(lin(t, tPots - 0.25, tPots + 0.1)),
        r: 5 * wob(t, tPresque, 4, 5),
      }),
    },
    () => {
      P({
        pts: oval(900, 600, 170, 150, 26),
        smooth: true,
        fill: "#2b2b2b",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      [
        [-90, "#e4472e"],
        [0, "#f2d43a"],
        [90, "#3d8fd9"],
      ].forEach(([dx, c], k) => {
        P({
          pts: rect(900 + dx - 36, 590, 72, 90, k, 2),
          fill: "#d9d4c8",
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
        P({ pts: oval(900 + dx, 590, 36, 14, 12), smooth: true, fill: c, lift: 1, jmp: 0 });
        P({ pts: rect(900 + dx - 36, 620, 72, 26), fill: c, lift: 1, jmp: 0 });
      });
      P({
        pts: strip(
          [
            [850, 500],
            [960, 560],
          ],
          12,
        ),
        fill: "#b8823a",
        lift: 3,
        jmp: 0,
        pivot: [905, 530],
        flow: true,
        anim: (t) => ({ r: 14 * Math.sin(t * 5) }),
      });
    },
  );
  letters("?", 1330, 300, {
    size: 150,
    tin: tPeau1 - 0.3,
    tout: tPresque + 0.1,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  letters("PRESQUE !", 1180, 300, {
    size: 80,
    tin: tPresque - 0.05,
    tout: K0 + 0.2,
    snd: false,
    jmp: 0,
  });
  // ===== 2) la peau en coupe =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -700, 3000, 2400),
    fill: "#cfeaf5",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // la chair, puis tout au fond
  P({
    pts: rect(X2 - 1500, SURF, 3000, 1500),
    fill: "#e9d8b8",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(X2 - 1500, X2 + 1500, 850, 1700, 5, 20, 170),
    fill: "#6d4a3a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // la surface : de petites écailles
  for (let i = 0; i < 16; i++)
    P({
      pts: oval(X2 - 1125 + i * 150, SURF + 6, 82, 40, 14),
      smooth: true,
      fill: "#dfe9b8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  // les sacs de couleur jaune
  for (let i = 0; i < 9; i++) {
    const x = X2 - 960 + i * 240,
      t0 = tSacs - 0.4 + Math.abs(i - 4) * 0.07;
    P({
      pts: blob(x, YJ, 104, 58, 10, i, 0.1),
      smooth: true,
      fill: "#f2d43a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, YJ],
      flow: true,
      anim: (t) => ({
        s: 1 + 0.14 * Math.max(0, wob(t, t0, 4, 6), wob(t, tJaune4 - 0.1, 4, 6)),
        sx: 1 + 0.1 * ecart(t),
      }),
      over: (w, h) =>
        Array.from(
          { length: 9 },
          (_, k) =>
            `<circle cx="${w * (0.2 + (k % 5) * 0.15)}" cy="${h * (0.36 + (k % 2) * 0.3)}" r="6" fill="#c9a23a" opacity=".7"/>`,
        ).join(""),
    });
  }
  // les cellules à cristaux
  CELLS.forEach((cx, c) => {
    P({
      pts: rrect(cx - 225, YC - 150, 450, 300, 90),
      fill: "#b4c4de",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [cx, YC],
      flow: true,
      anim: (t) => ({
        sx: 1 + 0.1 * ecart(t) + 0.04 * Math.max(0, wob(t, tCellules - 0.2 + c * 0.08, 4, 6)),
        sy: 1 + 0.04 * Math.max(0, wob(t, tCellules - 0.2 + c * 0.08, 4, 6)),
      }),
    });
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 5; i++) {
        const k = c * 20 + j * 5 + i,
          rx = cx + (rnd(k * 3) - 0.5) * 340,
          ry = YC + (rnd(k * 5 + 1) - 0.5) * 220;
        P({
          pts: hexa(0, 0, 14, 30),
          fill: "#fbfdff",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pivot: [0, 0],
          flow: true,
          show: (t) => t > tCristaux - 0.4 + (k % 20) * 0.02,
          anim: (t) => {
            const g = EASES.io(lin(t, tRanges - 0.6, tRanges - 0.1)),
              p = pas(t);
            return {
              x: lerp(rx, cx + (i - 2) * p, g),
              y: lerp(ry, YC + (j - 1.5) * p * 0.86, g),
              r: (1 - g) * (t * 60 + k * 40),
              s:
                1 +
                0.5 *
                  Math.max(
                    0,
                    wob(t, tMiroirs - 0.3 + (k % 20) * 0.015, 5, 8),
                    wob(t, tSerres - 0.2, 4, 7),
                  ),
            };
          },
        });
      }
  });
  // la lumière : elle descend (blanche), les cristaux la renvoient
  const HAUT = -120,
    BAS = 540,
    NB = 5;
  CELLS.forEach((cx, c) => {
    for (let i = 0; i < NB; i++) {
      const ph = (t, v) => (((t * v + i / NB + c * 0.13) % 1) + 1) % 1;
      // elle arrive
      P({
        pts: oval(0, 0, 13, 13, 8),
        smooth: true,
        fill: "#ffffff",
        lift: 6,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t > K0 + 0.2,
        anim: (t) => ({ x: cx - 60, y: lerp(HAUT, BAS, ph(t, 0.6)), sy: 1.8 }),
      });
      // elle repart : blanche d'abord (des miroirs), puis en couleur
      [
        ["blanc", "#ffffff"],
        ["jaune", "#f2d43a"],
        ["orange", "#f28a2e"],
        ["rouge", "#e4472e"],
      ].forEach(([nom, fill]) =>
        P({
          pts: oval(0, 0, nom === "blanc" ? 13 : 17, nom === "blanc" ? 13 : 17, 8),
          smooth: true,
          fill,
          lift: 6,
          jmp: 0,
          pivot: [0, 0],
          flow: true,
          show: (t) => teinte(t) === nom,
          anim: (t) => ({ x: cx + 60, y: lerp(BAS, HAUT, ph(t, 0.6)), sy: 1.8 }),
        }),
      );
      // serrés : bleue sous les sacs jaunes, verte au-dessus
      P({
        pts: oval(0, 0, 17, 17, 8),
        smooth: true,
        fill: "#3d8fd9",
        lift: 6,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => teinte(t) === "bleu" && lerp(BAS, HAUT, ph(t, 0.6)) > YJ,
        anim: (t) => ({ x: cx + 60, y: lerp(BAS, HAUT, ph(t, 0.6)), sy: 1.8 }),
      });
      P({
        pts: oval(0, 0, 17, 17, 8),
        smooth: true,
        fill: "#5fb84a",
        lift: 6,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => teinte(t) === "bleu" && lerp(BAS, HAUT, ph(t, 0.6)) <= YJ,
        anim: (t) => ({ x: cx + 60, y: lerp(BAS, HAUT, ph(t, 0.6)), sy: 1.8 }),
      });
    }
  });
  // « sa peau se tend » : deux flèches qui tirent
  force(X2 - 760, YC + 230, 170, 180, "#fbf8f0", { w: 50, tin: tTend - 0.3, tout: tJauneD - 0.3 });
  force(X2 + 760, YC + 230, 170, 0, "#fbf8f0", { w: 50, tin: tTend - 0.2, tout: tJauneD - 0.3 });
  // le caméléon témoin, en haut à droite, sur sa petite carte : il montre la couleur qu'on voit de dehors
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1370, 150, 400, 240, 30),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    rot: 2,
    tin: tCalme - 0.5,
    tout: D3,
    from: [200, -80, 10],
  });
  cameleon(1560, 330, {
    s: 0.5,
    layer: "fixed",
    teintes: [
      VERT,
      { ...JAUNE, a: (t) => (["jaune", "orange", "rouge"].includes(teinte(t)) ? 1 : 0) },
      { ...ORANGE, a: (t) => (["orange", "rouge"].includes(teinte(t)) ? 1 : 0) },
      { ...ROUGE, a: (t) => (teinte(t) === "rouge" ? 1 : 0) },
    ],
    look: (t) => [6 * Math.sin(t * 1.6), 4],
    show: (t) => t > tCalme - 0.4 && t < D3,
    anim: (t) => ({
      s:
        EASES.back(lin(t, tCalme - 0.4, tCalme)) *
        (1 +
          0.1 *
            Math.max(
              0,
              wob(t, tVert - 0.1, 4, 6),
              wob(t, tJauneD, 4, 6),
              wob(t, tOrangeD, 4, 6),
              wob(t, tRougeD, 4, 6),
              wob(t, tEcarte, 4, 6),
            )),
      r: 2 * Math.sin(t * 1.4) + 3 * Math.sin(t * 22) * (ecart(t) > 0.5 ? 1 : 0),
    }),
  });
  // bleu + jaune = vert
  [
    [140, "#3d8fd9", tBleu2 - 0.1],
    [400, "#f2d43a", tJaune4 - 0.1],
    [660, "#5fb84a", tVert - 0.1],
  ].forEach(([x, fill, t0], k) =>
    P({
      layer: "fixed",
      res: 1,
      pts: rect(x, 90, 130, 130, k, 3),
      fill,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      rot: (k - 1) * 3,
      pivot: [x + 65, 155],
      tin: t0,
      tout: D0 - 0.1,
      from: [0, -120, 10],
      flow: true,
      anim: (t) => ({ s: 1 + 0.2 * Math.max(0, wob(t, t0, 4, 6)) }),
    }),
  );
  letters("+", 298, 108, {
    size: 80,
    tin: tJaune4 - 0.2,
    tout: D0 - 0.1,
    layer: "fixed",
    snd: false,
    jmp: 0,
    col: [["#fbf8f0", INK]],
  });
  letters("=", 558, 108, {
    size: 80,
    tin: tVert - 0.5,
    tout: D0 - 0.1,
    layer: "fixed",
    snd: false,
    jmp: 0,
    col: [["#fbf8f0", INK]],
  });
  // « comme en peinture » : la palette
  {
    const g = {
        layer: "fixed",
        res: 1,
        tin: C5 + 0.2,
        tout: D0 - 0.1,
        from: [0, 300, -10],
        jmp: 0,
      },
      px = 1380,
      py = 800;
    P({
      ...g,
      pts: blob(px, py, 330, 200, 12, 4, 0.08),
      smooth: true,
      fill: "#c89a5e",
      stock: "kraft",
      lift: 7,
    });
    P({
      ...g,
      snd: false,
      pts: blob(px - 190, py - 30, 70, 58, 9, 1, 0.2),
      smooth: true,
      fill: "#3d8fd9",
      lift: 2,
    });
    P({
      ...g,
      snd: false,
      pts: blob(px + 190, py - 40, 70, 58, 9, 2, 0.2),
      smooth: true,
      fill: "#f2d43a",
      lift: 2,
    });
    P({
      ...g,
      snd: false,
      pts: blob(px, py + 20, 96, 76, 10, 3, 0.2),
      smooth: true,
      fill: "#5fb84a",
      lift: 3,
      pivot: [px, py + 20],
      flow: true,
      anim: (t) => ({ s: 0.3 + 0.7 * E(t, C5 + 0.5, tPeinture + 0.5), r: t * 80 }),
    });
    P({
      ...g,
      snd: false,
      pts: strip(
        [
          [px + 20, py + 10],
          [px + 150, py - 240],
        ],
        16,
        24,
      ),
      fill: "#8a5a3a",
      stock: "kraft",
      lift: 8,
      pivot: [px + 20, py + 10],
      flow: true,
      anim: (t) => ({ r: 12 * Math.sin(t * 7), x: 24 * Math.cos(t * 7) }),
    });
  }
  // ===== 3) le laboratoire de Genève =====
  P({
    layer: "board",
    pts: rect(X4 - 1500, -500, 3000, 2080),
    fill: "#dfe9f5",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-grid", 0.35),
  });
  P({
    pts: rect(X4 - 1500, 800, 3000, 900),
    fill: "#8a9ab5",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rect(X4 - 1500, 790, 3000, 26),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // le microscope
  {
    const mx = X4 + 240,
      ty = 800;
    P({
      pts: rrect(mx - 150, ty - 30, 300, 34, 12),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: curveStrip(
        [
          [mx + 120, ty - 20],
          [mx + 150, ty - 260],
          [mx + 40, ty - 400],
        ],
        34,
      ),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({ pts: rect(mx - 110, ty - 96, 220, 18), fill: "#55514a", lift: 3, jmp: 0 });
    P({
      pts: rect(mx - 30, ty - 430, 60, 250, 2, 1),
      fill: "#c9d6ea",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: 0,
      extra: (w, h) => `<rect x="0" y="${h * 0.7}" width="${w}" height="12" fill="#8a9ab5"/>`,
    });
    P({ pts: rect(mx - 16, ty - 186, 32, 40), fill: "#2b2b2b", lift: 2, jmp: 0 });
    P({
      pts: rrect(mx - 46, ty - 470, 92, 46, 14),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    // le petit bout de peau sous l'objectif : il change de couleur
    [
      ["#5fb84a", () => 1],
      ["#e4472e", (t) => 0.5 + 0.5 * Math.sin((t - tMicro) * 3)],
    ].forEach(([fill, a]) =>
      P({
        pts: rrect(mx - 50, ty - 116, 100, 22, 8),
        fill,
        lift: 1,
        jmp: 0,
        flow: true,
        anim: (t) => ({ a: a(t) }),
      }),
    );
  }
  // la chercheuse et son modèle
  personnage(X4 - 80, 452, {
    s: 1.28,
    suit: "#fbf8f0",
    pants: "#3f3a4e",
    skin: "#e9b98a",
    hair: "#3a2a1a",
    coiffe: "queue",
    pose: (t) => ({
      aL: 16,
      aR: 70 + 20 * Math.sin(t * 2.2),
      lL: 0,
      lR: 0,
      head: 6 + 3 * Math.sin(t * 1.4),
      mouth: t > tMicro ? 2 : 0,
      eyes: t > tMicro ? 2 : 0,
      look: [5, 2],
    }),
    anim: (t) => ({
      x: -900 * (1 - EASES.out(lin(t, D3, D3 + 0.6))),
      y: -14 * Math.abs(Math.sin(t * 8)) * (t < D3 + 0.6 ? 1 : 0),
    }),
  });
  cameleon(X4 - 470, 792, {
    s: 1.0,
    teintes: [VERT, { ...ROUGE, a: (t) => 0.5 + 0.5 * Math.sin((t - tMicro) * 3) }],
    look: (t) => [9, 2 * Math.sin(t * 2)],
    anim: (t) => ({ r: 2 * Math.sin(t * 1.6) }),
  });
  letters("2015", 1340, 90, {
    size: 120,
    tin: t2015 - 0.2,
    tout: E0 - 0.1,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 3,
  });
  label(110, 930, "des sacs de couleur jaune", { tin: tSacs - 0.2, tout: tDessous - 0.3 });
  label(110, 930, "des cristaux, bien rangés", { tin: tCristaux, tout: tRenvoient - 0.5 });
  label(110, 930, "cristaux serrés : ils renvoient du bleu", { tin: tSerres, tout: tBleu2 + 0.2 });
  label(110, 930, "cristaux écartés : jaune, orange, rouge", { tin: tEcartent, tout: D2 - 0.15 });
  label(110, 930, "découvert à l'université de Genève, en 2015", {
    tin: tGeneve - 0.2,
    tout: E0 - 0.15,
    fs: 50,
  });
}
