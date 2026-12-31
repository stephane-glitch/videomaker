/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor B : dans le nez. 1. Une tête de profil, en coupe : l'air entre avec ses grains ; le nerf file vers le cerveau.
//       2. L'entrée du nez, de près : les poils arrêtent les gros grains, les petits passent.
//       3. La paroi, de près : des capteurs comme des sonnettes ; un grain les chatouille ; plus tard, le grand souffle. =====
{
  const S = set(
    "B",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const NZ = COUPE.NEZ,
    tAir = cue("b-3", "l'air"),
    tPoussiere = cue("b-3", "poussière"),
    tPollen = cue("b-3", "pollen"),
    tPoivre = cue("b-3", "poivre"),
    PL = COUPE.POILS,
    tGros = cue("b-3", "gros"),
    tPetits = cue("b-3", "petits"),
    PA = COUPE.PAROI,
    tTombent = cue("b-5", "tombent"),
    tCapteurs = cue("b-5", "capteurs"),
    SN = COUPE.SONNENT,
    tChatouille = cue("b-5", "chatouille"),
    OU = COUPE.OU,
    tBas = cue("b-7", "bas"),
    PT = COUPE.POSTE,
    JA = COUPE.JAILLIT,
    DH = COUPE.DEHORS,
    CHAIR = "#8a3f58", // l'intérieur du nez, dans l'ombre
    CHAIR2 = "#b65a72",
    TETE = "#f1d9bd";
  // ---------- le fond ----------
  P({
    layer: "sky",
    pts: rect(-2000, -1400, 13000, 3800),
    fill: "#cfe3ee",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  // =====================================================================================
  // 1. LA TÊTE DE PROFIL, EN COUPE (elle regarde vers la gauche)
  // =====================================================================================
  P({
    pts: [
      [1100, -260],
      [700, -120],
      [520, 120],
      [470, 330],
      [420, 440],
      [250, 610],
      [300, 690],
      [372, 700],
      [356, 780],
      [330, 840],
      [372, 900],
      [400, 1010],
      [560, 1090],
      [700, 1140],
      [720, 1700],
      [1900, 1700],
      [1960, 600],
      [1800, 0],
      [1500, -240],
    ],
    smooth: true,
    fill: TETE,
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 0.7,
  });
  // l'œil fermé, la bouche
  P({
    pts: rect(520, 330, 120, 60),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    free: `<path d="M530 372q46 26 92 -4" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  P({
    pts: rect(340, 800, 120, 70),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    free: `<path d="M340 842q50 22 96 -10" stroke="#b9606a" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  // le cerveau, et tout en bas le poste de commande
  P({
    pts: blob(1330, 200, 400, 290, 16, 4, 0.08),
    smooth: true,
    fill: "#f2a6b8",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.12} ${h * 0.34}q${w * 0.09} ${h * 0.12} ${w * 0.18} 0t${w * 0.18} 0t${w * 0.18} 0t${w * 0.18} 0M${w * 0.1} ${h * 0.68}q${w * 0.1} ${-h * 0.12} ${w * 0.2} 0t${w * 0.2} 0t${w * 0.2} 0t${w * 0.2} 0" stroke="#d87a94" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  });
  P({
    pts: strip(
      [
        [1240, 440],
        [1220, 640],
        [1250, 900],
      ],
      110,
      90,
    ),
    smooth: true,
    fill: "#e58aa2",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // le creux du nez et la gorge
  const CREUX = [
    [318, 668],
    [420, 560],
    [560, 470],
    [760, 420],
    [960, 470],
    [1040, 620],
    [1050, 1000],
    [950, 1000],
    [930, 700],
    [760, 650],
    [540, 690],
    [380, 716],
  ];
  P({ pts: CREUX, smooth: true, fill: CHAIR, stock: "sugar", lift: 0, jmp: 0, res: 0.8 });
  // le nerf : du haut du nez jusqu'au poste de commande
  const NERF1 = curve(
    [
      [760, 436],
      [900, 380],
      [1080, 470],
      [1226, 640],
    ],
    10,
  );
  P({ pts: strip(NERF1, 14), fill: NERF, stock: "none", lift: 1, jmp: 0 });
  // le poste de commande : une petite boîte qui clignote
  P({ pts: rrect(1180, 600, 96, 80, 16, 3), fill: "#3d4a6a", stock: "sugar", lift: 4, jmp: 0 });
  P({
    pts: oval(1228, 640, 20, 20, 12),
    smooth: true,
    fill: ROUGE,
    stock: "none",
    lift: 1,
    jmp: 0,
    pivot: [1228, 640],
    flow: true,
    anim: (t) => ({ s: t > tBas - 0.2 && t < PT + 0.5 ? 1 + 0.5 * Math.abs(Math.sin(t * 12)) : 1 }),
  });
  lueur(1228, 640, 150, 150, "#ffd84a", {
    a: 0.9,
    flow: true,
    show: (t) => t > tBas - 0.2 && t < PT + 0.5,
    anim: (t) => ({ s: 0.7 + 0.4 * Math.abs(Math.sin(t * 12)) }),
  });
  // l'étincelle du message
  signal(NERF1, OU + 0.5, tBas - 0.1, { r: 26 });
  // l'air qui entre : de petites flèches bleues le long du passage
  const VOIE = curve(
    [
      [-260, 780],
      [120, 730],
      [340, 680],
      [560, 580],
      [800, 540],
      [980, 620],
      [1000, 980],
    ],
    10,
  );
  for (let k = 0; k < 12; k++)
    P({
      pts: [
        [-26, -9],
        [10, -9],
        [26, 0],
        [10, 9],
        [-26, 9],
      ],
      fill: AIR,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > NZ - 0.5 && t < PT + 0.5,
      anim: (t) => {
        const u = (((t * 0.45 + k / 12) % 1) + 1) % 1,
          p = along(VOIE, u);
        return {
          x: p[0],
          y: p[1] + 16 * Math.sin(k * 2.1),
          r: p[2],
          a: Math.sin(Math.PI * u) * 0.9,
        };
      },
    });
  // les grains qui entrent avec l'air : une poussière, un grain de pollen, un grain de poivre
  const entre = (t0, fin, dy) => (t) => {
    const u = E(t, t0, t0 + 2.2) * fin,
      p = along(VOIE, u);
    return { x: p[0], y: p[1] + dy + 8 * Math.sin(t * 3 + dy), r: 200 * u };
  };
  poussiere(0, 0, 46, {
    lift: 4,
    show: (t) => t > tPoussiere - 0.5 && t < PA,
    anim: entre(tPoussiere - 0.5, 0.5, -6),
  });
  pollen(0, 0, 40, {
    lift: 4,
    show: (t) => t > tPollen - 0.5 && t < PA,
    anim: entre(tPollen - 0.5, 0.57, 14),
  });
  grainPoivre(0, 0, 30, {
    lift: 5,
    show: (t) => t > tPoivre - 0.5 && t < PA,
    anim: entre(tPoivre - 0.5, 0.68, 0),
  });
  for (const [t0, k] of [
    [tPoussiere - 0.5, 0],
    [tPollen - 0.5, 1],
    [tPoivre - 0.5, 2],
  ])
    sfx(t0 + 0.2, "pop", 0.2);
  // =====================================================================================
  // 2. L'ENTRÉE DU NEZ, DE PRÈS : les poils
  // =====================================================================================
  const X2 = 4000;
  P({
    pts: rect(X2 - 1500, -400, 3000, 2000, 2, 1),
    fill: CHAIR,
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  // dehors, à gauche : la lumière du jour
  lueur(X2 - 1100, 540, 900, 1100, "#dff1fb", { a: 0.9 });
  // le plafond et le sol du passage
  P({
    pts: blob(X2, -40, 1700, 330, 20, 3, 0.05),
    smooth: true,
    fill: CHAIR2,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: blob(X2, 1130, 1700, 340, 20, 6, 0.05),
    smooth: true,
    fill: CHAIR2,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  // les grains : deux gros (ils restent accrochés aux poils), trois petits (ils passent)
  const arret = (t0, xa, y, k) => (t) => {
    const u = E(t, t0, t0 + 1.1);
    return {
      x: lerp(X2 - 1200, xa, u),
      y: y + 20 * Math.sin(t * 2 + k) * (1 - u),
      r: 300 * u + 8 * Math.sin(t * 3 + k),
      sx: 1 - 0.1 * Math.max(0, wob(t, t0 + 1.1, 3, 6)),
    };
  };
  poussiere(0, 0, 100, {
    lift: 5,
    seed: 5,
    show: (t) => t > PL - 0.5 && t < PA,
    anim: arret(PL - 0.2, X2 - 190, 400, 1),
  });
  pollen(0, 0, 86, {
    lift: 5,
    show: (t) => t > PL - 0.5 && t < PA,
    anim: arret(PL + 0.3, X2 - 150, 690, 2),
  });
  for (let k = 0; k < 3; k++) {
    const t0 = tPetits - 0.7 + k * 0.3,
      y0 = 470 + k * 70;
    grainPoivre(0, 0, 26, {
      lift: 5,
      visage: () => 0,
      show: (t) => t > t0 && t < PA,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.9);
        // il se faufile entre les poils
        return { x: lerp(X2 - 1200, X2 + 1100, u), y: y0 + 60 * Math.sin(u * 9 + k), r: 500 * u };
      },
    });
  }
  // les poils de l'entrée : ils se croisent, du plafond et du sol
  for (let k = 0; k < 11; k++) {
    const haut = k % 2 === 0,
      x = X2 - 300 + k * 62,
      y0 = haut ? 250 : 830,
      y1 = haut ? 250 + 250 + 40 * (k % 3) : 830 - 250 - 40 * (k % 3),
      cl = curve(
        [
          [x, y0],
          [x + (haut ? 40 : -30), (y0 + y1) / 2],
          [x + (haut ? 10 : 20), y1],
        ],
        6,
      );
    P({
      pts: strip(cl, 20, 6),
      fill: "#4a2c28",
      stock: "none",
      lift: 3,
      jmp: 0,
      pivot: [x, y0],
      flow: true,
      anim: (t) => ({
        r:
          (haut ? 1 : -1) *
          (3 * Math.sin(t * 2.4 + k) + 7 * Math.max(0, wob(t, PL + 0.9 + (k % 3) * 0.2, 3, 5))),
      }),
    });
  }
  signe(X2 - 170, 190, "!", { tin: tGros - 0.2, tout: tPetits - 0.3, r: 50 });
  sfx(PL + 0.9, "poc", 0.3);
  sfx(PL + 1.4, "poc", 0.26);
  // =====================================================================================
  // 3. LA PAROI, DE PRÈS : des capteurs comme des sonnettes
  // =====================================================================================
  const X3 = 8000,
    SOL = 800,
    NB = 9,
    bx = (k) => X3 - 800 + k * 200,
    // le grain qui les chatouille : il roule de gauche à droite
    gx = (t) => lerp(X3 - 900, X3 + 760, lin(t, SN + 0.1, OU - 0.4)),
    sonne = (k) => SN + 0.1 + ((bx(k) - (X3 - 900)) / 1660) * (OU - 0.4 - SN - 0.1),
    // le grand souffle (plus tard) : de droite à gauche
    tSouffle = JA + 0.35,
    rafale = (t) => (t > tSouffle && t < DH + 0.5 ? E(t, tSouffle, tSouffle + 0.25) : 0);
  P({
    pts: rect(X3 - 1700, -400, 3400, 2000, 2, 1),
    fill: CHAIR,
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(X3, 300, 1200, 600, "#b65a72", { a: 0.5 });
  // les grains qui tombent sur la paroi
  [
    [X3 - 500, 0, 40],
    [X3 - 100, 1, 46],
    [X3 + 300, 2, 38],
  ].forEach(([x, k, r]) => {
    const t0 = tTombent - 0.4 + k * 0.3;
    grainPoivre(x, 0, r, {
      lift: 4,
      visage: (t) => (rafale(t) ? 1 : 0),
      show: (t) => t > PA - 0.3 && t < DH + 0.5,
      anim: (t) => {
        const y = kf(t, [
            [t0, -200],
            [t0 + 0.6, SOL - 40 - r, "in"],
          ]),
          v = rafale(t) ? lin(t, tSouffle + k * 0.08, tSouffle + 0.9 + k * 0.08) : 0;
        // en attendant, ils sautillent sur place (tous retombés avant le plan suivant)
        let saut = 0,
          pose = t0 + 0.6;
        for (let h = t0 + 1.35 + k * 0.4; h < SN - 0.6; h += 1.25)
          if (t >= h) {
            saut = t < h + 0.4 ? Math.sin((Math.PI * (t - h)) / 0.4) : 0;
            pose = h + 0.4;
          }
        return {
          y: y - 44 * saut - 260 * Math.sin(Math.PI * Math.min(1, v)) * (v > 0 ? 1 : 0),
          x: -2600 * v * v,
          r: -700 * v + 10 * Math.sin(t * 5 + k * 2) * (t > t0 + 0.6 && t < SN ? 1 : 0),
          sy: 1 - 0.2 * Math.max(0, wob(t, pose, 3, 7)),
        };
      },
    });
    sfx(t0 + 0.6, "poc", 0.18);
  });
  // celui qui roule et chatouille les sonnettes
  grainPoivre(0, 0, 34, {
    lift: 6,
    show: (t) => t > SN - 0.2 && t < PT,
    anim: (t) => ({
      x: gx(t),
      y: SOL - 250 - 34 - 14 * Math.abs(Math.sin(gx(t) * 0.0157)),
      r: gx(t) * 0.9,
    }),
  });
  // les sonnettes : une tige, une clochette ; elles se balancent quand on les frôle, et se couchent dans le souffle
  for (let k = 0; k < NB; k++) {
    const x = bx(k),
      ts = sonne(k);
    group(
      {
        pivot: [x, SOL - 30],
        flow: true,
        anim: (t) => ({
          r:
            26 * wob(t, ts, 5, 2.4) * (t < PT ? 1 : 0) -
            52 * rafale(t) +
            5 * Math.sin(t * 2.6 + k * 1.3),
        }),
      },
      () => {
        P({
          pts: strip(
            [
              [x, SOL - 20],
              [x, SOL - 150],
            ],
            12,
          ),
          fill: "#f7d7c8",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
        // le battant, puis la cloche (évasée vers le bas), son anneau
        P({
          pts: oval(x, SOL - 138, 13, 13, 8),
          smooth: true,
          fill: "#b9861a",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
        P({
          pts: [
            [x - 16, SOL - 236],
            [x + 16, SOL - 236],
            [x + 30, SOL - 214],
            [x + 36, SOL - 176],
            [x + 58, SOL - 146],
            [x - 58, SOL - 146],
            [x - 36, SOL - 176],
            [x - 30, SOL - 214],
          ],
          fill: "#f2c230",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          over: (w, h) =>
            `<rect x="0" y="${h - 16}" width="${w}" height="16" fill="#d9a520"/><path d="M${w * 0.3} ${h * 0.2}q${-w * 0.06} ${h * 0.3} ${-w * 0.02} ${h * 0.5}" stroke="#fff3a0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`,
        });
        P({
          pts: oval(x, SOL - 244, 10, 10, 8),
          smooth: true,
          fill: "#d9a520",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
      },
    );
    // les petits traits du « ding »
    P({
      pts: rect(x - 120, SOL - 260, 240, 120),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show: (t) => t > ts && t < ts + 0.45 && t < PT,
      free: `<path d="M${x - 70} ${SOL - 216}l-26 -20M${x + 70} ${SOL - 216}l26 -20M${x - 80} ${SOL - 170}h-30M${x + 80} ${SOL - 170}h30" stroke="#fff3a0" stroke-width="8" stroke-linecap="round"/>`,
    });
    if (k % 2 === 0) sfx(ts, "chime", 0.16);
    else sfx(ts, "tic", 0.2);
  }
  // la paroi (devant le pied des tiges), sa couche brillante, et le nerf qui court dessous
  P({
    pts: rect(X3 - 1700, SOL - 40, 3400, 900, 3, 2),
    fill: PEAU,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: rect(X3 - 1700, SOL - 40, 3400, 22, 3, 1),
    fill: "#ffe3da",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    alpha: 0.8,
  });
  const NERF3 = [
    [X3 - 900, SOL + 110],
    [X3 + 1700, SOL + 110],
  ];
  P({ pts: strip(NERF3, 16), fill: NERF, stock: "none", lift: 1, jmp: 0 });
  for (let k = 0; k < NB; k++)
    P({
      pts: strip(
        [
          [bx(k), SOL - 24],
          [bx(k), SOL + 110],
        ],
        8,
      ),
      fill: NERF,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
    });
  // le message part : une étincelle par sonnette, qui file vers la droite
  for (let k = 0; k < NB; k += 2)
    signal(
      [
        [bx(k), SOL + 110],
        [X3 + 1700, SOL + 110],
      ],
      sonne(k) + 0.1,
      sonne(k) + 0.9,
      { r: 22 },
    );
  // le grand souffle : des traits qui filent vers la sortie (à gauche)
  for (let k = 0; k < 14; k++) {
    const y = 120 + 44 * k,
      len = 320 + 300 * rnd(k);
    P({
      pts: [
        [0, y - 7],
        [-len, y],
        [0, y + 7],
      ],
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.75,
      flow: true,
      show: (t) => rafale(t) > 0.02,
      anim: (t) => {
        const u = ((((t - tSouffle) * (1.8 + rnd(k * 3)) + rnd(k * 7)) % 1) + 1) % 1;
        return { x: X3 + 1500 - 3200 * u, a: rafale(t) };
      },
    });
  }
  sfx(tSouffle - 0.05, "souffle", 0.5);
  sfx(tSouffle, "whoosh", 0.4);
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // l'air entre par le nez
      [NZ - 0.3, { x: 760, y: 560, z: 0.92 }],
      [tPoussiere, { x: 640, y: 600, z: 1.2 }, "io"],
      [PL - 0.02, { x: 600, y: 610, z: 1.34 }, "lin"],
      // les poils de l'entrée
      [PL, { x: X2 - 240, y: 540, z: 0.96 }, "hold"],
      [tPetits, { x: X2 - 60, y: 540, z: 1.06 }, "lin"],
      [PA - 0.02, { x: X2 + 160, y: 540, z: 1.1 }, "lin"],
      // la paroi et ses capteurs
      [PA, { x: X3 - 140, y: 590, z: 1.2 }, "hold"],
      [SN - 0.02, { x: X3 - 60, y: 600, z: 1.3 }, "lin"],
      // un grain les chatouille
      [SN, { x: X3 - 700, y: SOL - 190, z: 1.9 }, "hold"],
      [OU - 0.4, { x: X3 + 560, y: SOL - 190, z: 1.9 }, "lin"],
      [OU - 0.02, { x: X3 + 600, y: SOL - 170, z: 1.86 }, "lin"],
      // ils sonnent où ? le message file vers le cerveau
      [OU, { x: 820, y: 500, z: 1.2 }, "hold"],
      [tBas, { x: 1100, y: 560, z: 1.5 }, "io"],
      [PT + 0.3, { x: 1200, y: 620, z: 1.9 }, "in"],
    ]),
    cam2 = camKeys([
      // le grand souffle emporte tout
      [JA, { x: X3 + 60, y: 580, z: 1.16 }],
      [tSouffle, { x: X3, y: 580, z: 1.2 }, "lin"],
      [DH + 0.3, { x: X3 - 500, y: 560, z: 1.24 }, "io"],
    ]);
  S.cam = (t) => (t >= JA - 0.5 ? cam2(t) : cam1(t));
  S.ones = (t) => rafale(t) > 0 || (t > SN && t < OU);
}
