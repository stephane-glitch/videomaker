/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor A : la cuisine. Le nounours poivre sa soupe et éternue ; la souris, sur la table, reçoit tout.
//       L'accroche, « il a fait le ménage », la drôle de tête, l'éternuement vu de dehors, le coude, et la fin (le vote).
//       À part (plus à droite) : le gros plan de la patte qui touche la poignée de porte. =====
{
  const S = set(
    "A",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const TY = 760, // le bord de la table
    BX = 1080, // le nounours
    BY = TY + 120,
    BS = 1.7,
    MX = 620, // la souris, debout sur la table
    MY = TY + 44,
    MS = 1.15,
    BOLX = 1312,
    tPoivre = cue("a-1", "poivre"),
    tSoupe = cue("a-1", "soupe"),
    G = T("g"),
    tSouhaits = cue("a-2", "souhaits"),
    tMerci = cue("a-3", "Merci"),
    tExploser = cue("a-3", "exploser"),
    B0 = COUPE.MENAGE,
    tMenage = cue("b-1", "ménage"),
    tBruit = cue("b-2", "bruit"),
    NZ = COUPE.NEZ,
    TE = COUPE.TETE,
    tDrole = cue("c-3", "drôle"),
    DX = COUPE.DEUX,
    DH = COUPE.DEHORS,
    AT2 = DH + 0.5, // le deuxième éternuement, vu de dehors
    OV = COUPE.OUVERTS,
    LE = COUPE.LEGENDE,
    tLegende = cue("c-8", "légende"),
    FI = COUPE.FILS,
    CD = COUPE.COUDE,
    tCoude = cue("d-5", "coude"),
    tMainAussi = cue("d-6", "main"),
    AT3 = cue("d-6", "arrête") - 0.15, // dans le coude
    MA = COUPE.MAIN,
    tTouche = cue("d-6", "touche"),
    SO = COUPE.SOLEIL,
    FN = COUPE.FIN,
    tVote = cue("z-1", "vote"),
    V = [0.35, 0.95, 1.55].map((d) => lineEnd("z-1") + d), // trois éternuements : trois voix
    TR = COUPE.TRICHE,
    PO = COUPE.POIVRE,
    tReflexe = cue("z-3", "réflexe"),
    AT4 = lineEnd("z-3") + 0.5, // la souris éternue à son tour
    tAdopte = cue("z-4", "Adopté"),
    tQuatre = cue("z-4", "Quatre"),
    tPasMoi = cue("z-3", "pas"),
    tPoivreZ = cue("z-3", "poivre"),
    tReflZ = cue("z-3", "réflexe"),
    // « c'est le poivre » : il montre le moulin ; « c'est un réflexe ! » : il hausse les épaules
    montre = (t) => E(t, tPoivreZ - 0.4, tPoivreZ - 0.1) * (1 - E(t, tReflZ - 0.35, tReflZ - 0.15)),
    hausse = (t) => E(t, tReflZ - 0.15, tReflZ + 0.05) * (1 - E(t, AT4 - 0.6, AT4 - 0.35)),
    GOUTER = lineEnd("z-4") + 0.25,
    TOT = SCHED.total,
    // les éternuements du nounours : [instant, élan avant]
    ETS = [[AT1, 0.6], [AT2, 0.4], [AT3, 0.4], ...V.map((v) => [v, 0.22])],
    elan = (t) =>
      ETS.reduce((m, [e, p]) => Math.max(m, t > e - p && t < e ? E(t, e - p, e - 0.05) : 0), 0),
    coup = (t) => ETS.reduce((m, [e]) => Math.max(m, Math.max(0, wob(t, e, 3, 6))), 0),
    juste = (t) => ETS.some(([e]) => t >= e && t < e + 0.4),
    // la patte qui tient le moulin (bras à l'angle a)
    patte = (a) => {
      const r = (a * Math.PI) / 180;
      return [
        BX + BS * (56 + 6 * Math.cos(r) + 90 * Math.sin(r)),
        BY + BS * (-118 - 6 * Math.sin(r) + 90 * Math.cos(r)),
      ];
    },
    // il tient le moulin au début, puis de nouveau à la fin
    tient = (t) => t < AT1 || (t > FN - 0.5 && t < V[2]),
    // quand il éternue, le moulin lui saute de la patte et retombe sur la table
    LACHE = [AT1, V[2]],
    aMoulin = (t) =>
      t < AT1
        ? 112 + 5 * Math.sin(t * 16) * (t > 1.1 && t < lineEnd("a-1") + 0.1 ? 1 : 0)
        : t > FN && t < V[2] + 0.4
          ? 112 -
            102 * E(t, V[2] + 0.08, V[2] + 0.36) +
            8 * Math.sin(t * 22) * (t > tVote + 0.4 && t < V[2] ? 1 : 0)
          : t > tCoude - 0.6 && t < MA
            ? -50
            : 10 +
              92 * montre(t) +
              6 * Math.sin(t * 20) * montre(t) +
              58 * hausse(t) +
              // après le premier éternuement, le bras retombe en un quart de seconde
              (t < AT1 + 0.3 ? 102 * (1 - E(t, AT1 + 0.04, AT1 + 0.28)) : 0),
    // l'éclaboussure de soupe : la souris en est couverte jusqu'au générique
    taches = (t) => t > AT1 + 0.2 && t < NZ,
    parapluie = (t) => (t > TE + 0.35 && t < DX) || t > FN - 0.5;
  // ---------- le mur ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1200, 9000, 3400),
    fill: "#f3deaa",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  // la faïence, au-dessus de la table
  P({
    pts: rect(-1200, TY - 300, 4400, 320, 2, 1),
    fill: "#e9f1ee",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 0.6,
    extra: dots("p-tiles", 0.5),
  });
  P({
    pts: rect(-1200, TY - 318, 4400, 22, 3, 1),
    fill: "#5fa39a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // la fenêtre, l'horloge, l'étagère et ses bocaux
  fenetre(170, 60, 400, 350, {});
  horloge(1640, 200, 86, {});
  P({ pts: rect(1180, 300, 380, 24, 4, 2), fill: "#8a5a34", stock: "kraft", lift: 5, jmp: 0 });
  [
    ["#d9486e", 56, 110],
    ["#f2c230", 66, 140],
    ["#5fa39a", 50, 90],
    ["#e9e1cf", 60, 120],
  ].forEach(([col, w, h], k) => {
    const x = 1210 + k * 88;
    P({ pts: rrect(x, 300 - h, w, h, 12, 2), fill: col, stock: "sugar", lift: 3, jmp: 0 });
    P({
      pts: rrect(x - 4, 300 - h - 14, w + 8, 18, 6, 2),
      fill: "#7a5a3c",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  });
  // une louche et une poêle accrochées
  P({
    pts: strip(
      [
        [760, 150],
        [760, 330],
      ],
      12,
    ),
    fill: "#9aa3a8",
    stock: "fine",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: oval(760, 350, 34, 30, 14),
    smooth: true,
    fill: "#9aa3a8",
    stock: "fine",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: strip(
      [
        [900, 150],
        [900, 260],
      ],
      16,
    ),
    fill: "#3a3a40",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: oval(900, 320, 70, 66, 20),
    smooth: true,
    fill: "#3a3a40",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  // ---------- le nounours (derrière la table) ----------
  group(
    {
      pivot: [BX, BY],
      flow: true,
      anim: (t) => ({
        r: 7 * elan(t) - 11 * coup(t) + (t > TE && t < DX ? 6 + 1.5 * Math.sin(t * 14) : 0),
        y: -26 * coup(t),
        sy: 1 + 0.05 * elan(t),
      }),
    },
    () => {
      nounours(BX, BY, {
        s: BS,
        visage: (t) =>
          elan(t) > 0.05
            ? 1
            : juste(t)
              ? 2
              : t < AT1 - 0.6
                ? 0
                : t < G
                  ? 4
                  : t < NZ
                    ? t > tBruit - 0.3
                      ? 1
                      : 4
                    : t > TE && t < DX
                      ? 1
                      : t > LE && t < FI
                        ? 0
                        : t > FN && t < TR
                          ? 0
                          : t > PO && t < PO + 3
                            ? 0
                            : 0,
        bras: (t, d) =>
          d > 0
            ? aMoulin(t)
            : 12 +
              120 * E(t, tExploser - 0.5, tExploser - 0.3) * (1 - E(t, G - 0.3, G)) +
              130 * E(t, tAdopte - 0.1, tAdopte + 0.1) +
              58 * hausse(t) +
              // « ta main aussi… » : il lève l'autre patte et l'agite
              (t > tMainAussi - 0.4 && t < MA
                ? 128 * E(t, tMainAussi - 0.35, tMainAussi - 0.05) + 9 * Math.sin(t * 17)
                : 0),
        anim: (t) => ({
          y: -20 * Math.max(0, wob(t, tMerci, 2.6, 4)) - 34 * Math.max(0, wob(t, tAdopte, 2.6, 4)),
          // « quatre voix » : il compte les bâtons, un coup de tête par bâton
          r:
            2 * Math.sin(t * 1.5) +
            (t > tQuatre - 0.1 && t < tQuatre + 0.7
              ? 5 * Math.sin((t - tQuatre + 0.1) * 31.4)
              : 0) +
            // « ce n'est pas moi » : il fait non de la tête
            (t > tPasMoi - 0.2 && t < tPasMoi + 0.6
              ? 6 * Math.sin((t - tPasMoi + 0.2) * 23.6)
              : 0) -
            5 * hausse(t),
        }),
      });
      // son nez tout rouge, après l'explosion
      lueur(BX, BY - 150 * BS, 46, 34, "#ff5a4a", { a: 0.8, show: (t) => t > AT1 + 0.1 && t < NZ });
      // le moulin à poivre, dans sa patte
      group(
        {
          pivot: [0, 0],
          flow: true,
          show: tient,
          anim: (t) => {
            const p = patte(aMoulin(t));
            return {
              x: p[0],
              y: p[1],
              r: 6 * Math.sin(t * 16) * (t > 1.1 && t < AT1 - 0.6 ? 1 : 0),
            };
          },
        },
        () => moulin(0, 10),
      );
    },
  );
  // ---------- la table ----------
  P({
    pts: rect(-1200, TY, 4400, 110, 3, 2),
    fill: "#d9a56c",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-1200, TY + 104, 4400, 900, 4, 2),
    fill: "#a8703f",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // le moulin, quand il est posé sur la table
  function moulin(x, y) {
    P({
      pts: rrect(x - 26, y - 70, 52, 140, 20, 3),
      fill: "#7a4a2a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: oval(x, y - 78, 30, 22, 12),
      smooth: true,
      fill: "#5a3418",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: rrect(x - 30, y - 14, 60, 16, 6, 2),
      fill: "#c9ccd0",
      stock: "fine",
      lift: 2,
      jmp: 0,
    });
    P({
      pts: rrect(x - 22, y + 60, 44, 14, 5, 2),
      fill: "#5a3418",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  }
  group(
    {
      pivot: [BOLX + 190, TY + 30],
      flow: true,
      show: (t) => !tient(t),
      anim: (t) => {
        const l = LACHE.find((e) => t >= e && t < e + 0.9);
        if (l === undefined) return {};
        const u = lin(t, l, l + 0.38),
          p = patte(112);
        return {
          x: (p[0] - (BOLX + 190)) * (1 - u),
          y: (p[1] + 10 - (TY - 20)) * (1 - u) - 150 * Math.sin(Math.PI * u),
          r: -360 * u,
          sy: 1 - 0.16 * Math.max(0, wob(t, l + 0.38, 3, 7)),
        };
      },
    },
    () => moulin(BOLX + 190, TY - 20),
  );
  // le bol de soupe, sa cuillère, sa vapeur
  {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const a = (i / 14) * Math.PI;
      pts.push([BOLX + 124 * Math.cos(a), TY - 6 + 92 * Math.sin(a)]);
    }
    P({
      pts,
      smooth: true,
      fill: "#fbf6ea",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (w, h) => `<rect x="0" y="${h * 0.3}" width="${w}" height="10" fill="#5fa39a"/>`,
    });
    P({
      pts: oval(BOLX, TY - 6, 112, 20, 18),
      smooth: true,
      fill: SOUPE,
      stock: "none",
      lift: 0,
      jmp: 0,
      pivot: [BOLX, TY - 6],
      flow: true,
      anim: (t) => ({ sy: 1 + 0.5 * coup(t), sx: 1 - 0.04 * coup(t) }),
    });
    vapeur(BOLX - 62, TY - 26, 2, {
      on: (t) => t < AT1 - 0.2 || (t > B0 && t < NZ),
      h: 150,
      gap: 50,
    });
  }
  // ---------- le poivre qui tombe du moulin ; quelques grains montent vers le nez ----------
  for (let k = 0; k < 9; k++) {
    const t0 = 1.25 + k * 0.22;
    P({
      pts: oval(0, 0, 5, 5, 6),
      smooth: true,
      fill: POIVRE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.5 && t < AT1,
      anim: (t) => {
        const u = lin(t, t0, t0 + 0.5),
          p = patte(112);
        return {
          x: p[0] + 10 * Math.sin(k * 2.4) + 16 * u * Math.sin(k),
          y: p[1] + 84 + 110 * u * u,
        };
      },
    });
  }
  for (let k = 0; k < 3; k++) {
    const t0 = tSoupe - 0.5 + k * 0.16;
    grainPoivre(0, 0, 13, {
      lift: 2,
      show: (t) => t > t0 && t < AT1,
      anim: (t) => {
        const u = E(t, t0, AT1 - 0.25),
          p = patte(112),
          x0 = p[0],
          y0 = p[1] + 90,
          x1 = BX + 14 * (k - 1),
          y1 = BY - 150 * BS + 8;
        return {
          x: lerp(x0, x1, u) + 40 * Math.sin(u * 5 + k),
          y: lerp(y0, y1, u) - 90 * Math.sin(Math.PI * u),
          r: 200 * u,
        };
      },
    });
  }
  // ---------- la souris, son chapeau, son parapluie ----------
  souris(MX, MY, {
    s: MS,
    peur: (t) =>
      (t > AT1 - 0.1 && t < AT1 + 1.2) || (t > TE + 0.2 && t < DX) || (t > V[0] - 0.2 && t < TR),
    bras: (t, d) =>
      d < 0
        ? parapluie(t)
          ? 150
          : 14 + 110 * E(t, tSouhaits - 0.15, tSouhaits) * (1 - E(t, tMerci - 0.2, tMerci))
        : 14 +
          120 * E(t, tMenage - 0.2, tMenage) * (1 - E(t, tBruit - 0.4, tBruit - 0.2)) +
          120 * E(t, tLegende - 0.2, tLegende) * (1 - E(t, FI - 0.3, FI)),
    anim: (t) => ({
      r:
        -9 * Math.max(0, wob(t, AT1 + 0.04, 2.4, 3.5)) +
        3 * Math.sin(t * 2.2) -
        14 * Math.max(0, wob(t, AT4, 3, 5)),
      x: -34 * Math.max(0, wob(t, AT1 + 0.04, 2, 3)),
      y: -22 * Math.max(0, wob(t, tSouhaits, 2.6, 4)) - 30 * Math.max(0, wob(t, AT4, 2.6, 5)),
    }),
  });
  // les taches de soupe sur la souris
  [
    [-30, -150, 18],
    [24, -96, 22],
    [-8, -200, 14],
    [40, -170, 12],
  ].forEach(([dx, dy, r], k) =>
    P({
      pts: blob(MX + dx * MS, MY + dy * MS, r, r * 0.8, 8, k + 3, 0.2),
      smooth: true,
      fill: SOUPE,
      stock: "none",
      lift: 1,
      jmp: 0,
      show: taches,
      pivot: [MX, MY],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 2.2), y: -22 * Math.max(0, wob(t, tSouhaits, 2.6, 4)) }),
    }),
  );
  // son petit chapeau pointu : il s'envole au premier éternuement
  P({
    pts: [
      [MX - 34, MY - 224 * MS],
      [MX + 34, MY - 224 * MS],
      [MX, MY - 224 * MS - 96],
    ],
    fill: "#d9486e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [MX, MY - 224 * MS],
    flow: true,
    show: (t) => t < AT1 + 1.2,
    anim: (t) => {
      const u = lin(t, AT1 + 0.03, AT1 + 1.1);
      return t < AT1
        ? { r: 3 * Math.sin(t * 2.2) }
        : { x: -900 * u, y: -260 * Math.sin(Math.PI * u * 0.8) + 200 * u * u, r: -500 * u };
    },
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="8" r="9" fill="#ffd84a"/><path d="M${w * 0.2} ${h * 0.72}h${w * 0.6}" stroke="#ffd84a" stroke-width="7"/>`,
  });
  // le parapluie (prudente, elle l'ouvre dès que le nounours fait sa drôle de tête)
  group(
    {
      pivot: [MX - 70, MY - 120 * MS],
      flow: true,
      show: parapluie,
      anim: (t) => ({
        s: 0.2 + 0.8 * (t < DX ? E(t, TE + 0.35, TE + 0.55) : E(t, FN - 0.5, FN - 0.3)),
        r:
          12 +
          3 * Math.sin(t * 2.2) -
          10 * Math.max(0, wob(t, V[0], 3, 5)) -
          10 * Math.max(0, wob(t, V[1], 3, 5)) -
          10 * Math.max(0, wob(t, V[2], 3, 5)),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [MX - 70, MY - 110 * MS],
            [MX - 10, MY - 330 * MS],
          ],
          9,
        ),
        fill: "#5a4a3a",
        stock: "kraft",
        lift: 2,
        jmp: 0,
      });
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const a = Math.PI + (i / 12) * Math.PI;
        pts.push([MX - 10 + 190 * Math.cos(a), MY - 330 * MS + 110 * Math.sin(a)]);
      }
      P({
        pts,
        smooth: true,
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        rot: 14,
        pivot: [MX - 10, MY - 330 * MS],
        over: (w, h) =>
          [0.2, 0.4, 0.6, 0.8]
            .map(
              (u) =>
                `<path d="M${w / 2} 0Q${w * u} ${h * 0.5} ${w * u} ${h}" stroke="#fff6e0" stroke-width="5" fill="none" opacity=".7"/>`,
            )
            .join(""),
      });
    },
  );
  // ---------- les éternuements ----------
  const NEZX = BX - 6,
    NEZY = BY - 146 * BS;
  // 1. l'accroche : tout part vers la souris
  souffle(AT1, NEZX - 30, NEZY + 10, 172, { n: 8, portee: 640, dur: 0.9, gouttes: 14 });
  eclabousse(AT1 + 0.03, BOLX - 40, TY - 20, 16, {
    fill: SOUPE,
    spread: 2.2,
    v: 760,
    r: 12,
    seed: 4,
  });
  onomato("ATCHOUM !", AT1, 150, 40, { size: 150, k: 1, dur: 1.0, halo: 1.3 });
  sfx(AT1 - 0.9, "atchoum", 0.4);
  sfx(1.25, "moulin", 0.4);
  sfx(AT1 + 0.05, "plouf", 0.24);
  // des traits de vent
  const vent = (t0, n, y0, dy) => {
    for (let k = 0; k < n; k++) {
      const y = y0 + dy * k,
        len = 260 + 240 * rnd(k);
      P({
        pts: [
          [0, y - 6],
          [-len, y],
          [0, y + 6],
        ],
        fill: "#ffffff",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        alpha: 0.8,
        flow: true,
        show: (t) => t > t0 && t < t0 + 0.55,
        anim: (t) => {
          const u = lin(t, t0 + k * 0.02, t0 + 0.5);
          return { x: NEZX - 80 - 900 * u, a: Math.sin(Math.PI * clamp(u)) };
        },
      });
    }
  };
  vent(AT1, 7, NEZY - 60, 34);
  // 2. vu de dehors (« il emporte le grain de poivre ») : le grain file avec le souffle
  souffle(AT2, NEZX - 30, NEZY + 10, 176, { n: 7, portee: 600, dur: 0.9 });
  vent(AT2, 6, NEZY - 50, 34);
  grainPoivre(0, 0, 24, {
    lift: 6,
    visage: () => 1,
    show: (t) => t > AT2 - 0.02 && t < AT2 + 1.3,
    anim: (t) => {
      const u = lin(t, AT2, AT2 + 1.2);
      return {
        x: NEZX - 40 - 1500 * EASES.out(u),
        y: NEZY + 10 - 120 * Math.sin(Math.PI * u) + 260 * u * u,
        r: -900 * u,
      };
    },
  });
  onomato("TCHOUM !", AT2, 200, 40, { size: 140, k: 2, dur: 0.9, halo: 1.3 });
  sfx(AT2 - 0.02, "tchoum", 0.4);
  // 3. dans le coude : le bras plié monte devant son museau, le nuage s'y arrête
  {
    // (son vrai bras droit se range derrière la table pendant ce plan : voir `aMoulin`)
    const EP = [BX + 98, BY - 196], // l'épaule
      CO2 = [BX + 270, BY - 150], // le coude
      PA2 = [BX - 36, BY - 262]; // la patte, devant le museau
    group(
      {
        pivot: EP,
        flow: true,
        show: (t) => t > tCoude - 0.6 && t < MA,
        anim: (t) => ({
          r: 80 * (1 - E(t, tCoude - 0.55, tCoude - 0.15)) + 3 * Math.max(0, wob(t, AT3, 3, 6)),
          y: -8 * Math.max(0, wob(t, AT3, 3, 6)),
        }),
      },
      () => {
        P({ pts: strip([EP, CO2], 96, 88), fill: BRUN, stock: "kraft", lift: 6, jmp: 0 });
        P({
          pts: oval(CO2[0], CO2[1], 46, 46, 16),
          smooth: true,
          fill: BRUN,
          stock: "kraft",
          lift: 6,
          jmp: 0,
        });
        P({ pts: strip([CO2, PA2], 90, 84), fill: BRUN, stock: "kraft", lift: 8, jmp: 0 });
        P({
          pts: oval(PA2[0], PA2[1], 58, 52, 16),
          smooth: true,
          fill: "#a8743f",
          stock: "kraft",
          lift: 4,
          jmp: 0,
        });
      },
    );
    // le nuage arrêté net : quelques bouffées courtes qui retombent
    souffle(AT3, NEZX + 20, NEZY + 20, 150, { n: 4, portee: 90, dur: 0.6, gouttes: 0, s: 0.7 });
    sfx(AT3 - 0.02, "tchoum", 0.26);
    P({
      layer: "hud",
      pts: oval(1640, 220, 110, 110, 22),
      smooth: true,
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      res: 1,
      tin: AT3 + 0.35,
      tout: MA,
      from: [0, -120, 20],
      over: (w, h) =>
        `<path d="M${w * 0.28} ${h * 0.52}l${w * 0.16} ${h * 0.17}l${w * 0.3} ${-h * 0.36}" stroke="#fff6e0" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    });
  }
  // 4. le vote : trois éternuements, trois bâtons ; puis la souris, et un quatrième
  V.forEach((v, k) => {
    souffle(v, NEZX - 30, NEZY + 10, 174, { n: 5, portee: 520, dur: 0.7, gouttes: 8 });
    sfx(v - 0.02, "tchoum", 0.36);
  });
  vent(V[0], 5, NEZY - 40, 34);
  vent(V[2], 5, NEZY - 40, 34);
  // le petit nuage de poivre qu'il secoue au-dessus de la table
  for (let k = 0; k < 10; k++)
    P({
      pts: oval(0, 0, 5, 5, 6),
      smooth: true,
      fill: POIVRE,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tVote + 0.3 && t < AT4 + 0.3,
      anim: (t) => {
        const p = patte(112),
          u = E(t, tVote + 0.3 + k * 0.05, PO),
          x1 = MX + 60 + 30 * Math.sin(k * 2),
          y1 = MY - 190 * MS + 20 * Math.cos(k * 3);
        return {
          x: lerp(p[0] - 20 + 40 * rnd(k), x1, u) + 30 * Math.sin(t * 2 + k),
          y: lerp(p[1] + 90, y1, u) + 24 * Math.sin(t * 1.6 + k * 2) - 60 * Math.sin(Math.PI * u),
        };
      },
    });
  souffle(AT4, MX + 30, MY - 170 * MS, 10, { n: 4, portee: 220, dur: 0.6, gouttes: 5, s: 0.6 });
  sfx(AT4 - 0.05, "atchi", 0.4);
  onomato("tchi !", AT4, 500, 260, { size: 90, k: 3, dur: 0.8 });
  batons([...V, AT4 + 0.1], { x: 1480, y: 100, compte: tQuatre - 0.1 });
  // le goûter : une assiette de gâteau qui tombe du ciel
  group(
    {
      pivot: [860, TY + 40],
      flow: true,
      show: (t) => t > GOUTER,
      anim: (t) => ({
        y: kf(t, [
          [GOUTER, -900],
          [GOUTER + 0.35, 0, "in"],
        ]),
        sy: 1 - 0.14 * Math.max(0, wob(t, GOUTER + 0.35, 3, 6)),
      }),
    },
    () => {
      P({
        pts: oval(860, TY + 40, 130, 26, 18),
        smooth: true,
        fill: "#fbf6ea",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rrect(790, TY - 60, 140, 96, 14, 3),
        fill: "#8a5a34",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) => `<rect x="0" y="${h * 0.42}" width="${w}" height="12" fill="#fbf6ea"/>`,
      });
      P({
        pts: blob(860, TY - 62, 80, 24, 10, 2, 0.12),
        smooth: true,
        fill: "#fbf6ea",
        stock: "coton",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(860, TY - 92, 16, 16, 10),
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  sfx(GOUTER + 0.35, "pop-gros", 0.34);
  sfx(GOUTER + 0.5, "chime", 0.3);
  // ================= à part : la patte et la poignée de porte =================
  const PX = 5000,
    PY = 560;
  P({
    pts: rect(PX - 1400, -400, 2800, 2000, 2, 1),
    fill: "#e7d3b0",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  // la porte et sa poignée
  P({
    pts: rect(PX + 60, -400, 900, 2000, 3, 2),
    fill: "#6fa3b8",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: rrect(PX + 150, 120, 700, 360, 20, 3),
    fill: "#5f93a8",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: rrect(PX + 150, 620, 700, 500, 20, 3),
    fill: "#5f93a8",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: oval(PX + 190, PY, 44, 44, 16),
    smooth: true,
    fill: "#d8c070",
    stock: "fine",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(PX + 170, PY - 22, 250, 44, 20, 3),
    fill: "#e6cf80",
    stock: "fine",
    lift: 6,
    jmp: 0,
    pivot: [PX + 190, PY],
    flow: true,
    anim: (t) => ({ r: 16 * Math.max(0, wob(t, tTouche + 0.1, 2.5, 4)) }),
  });
  // la patte, pleine de microbes, arrive par la gauche et attrape la poignée
  const pat = (t) =>
    kf(t, [
      [MA - 0.2, -900],
      [MA + 0.5, -420, "out"],
      [tTouche - 0.35, -400],
      [tTouche + 0.05, 0, "io"],
    ]);
  // elle se balance en attendant (les microbes suivent)
  const patY = (t) => 16 * Math.sin(t * 5) * (t < tTouche - 0.2 ? 1 : 0) + 5 * Math.sin(t * 3);
  group({ pivot: [PX, PY], flow: true, anim: (t) => ({ x: pat(t), y: patY(t) }) }, () => {
    P({
      pts: rrect(PX - 900, PY - 90, 960, 180, 80, 4),
      fill: BRUN,
      stock: "kraft",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: oval(PX + 60, PY, 120, 104, 20),
      smooth: true,
      fill: BRUN,
      stock: "kraft",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: oval(PX + 70, PY + 10, 60, 52, 16),
      smooth: true,
      fill: "#e9c9a0",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
    for (let k = 0; k < 3; k++)
      P({
        pts: oval(PX + 110 + 26 * Math.cos(k * 0.9 - 0.9), PY - 66 + k * 54, 22, 18, 10),
        smooth: true,
        fill: "#e9c9a0",
        stock: "kraft",
        lift: 2,
        jmp: 0,
      });
  });
  // les microbes : sur la patte, puis ils sautent sur la poignée
  for (let k = 0; k < 7; k++) {
    const sur = [PX - 40 + 34 * (k % 4), PY - 50 + 46 * (k % 3)],
      vers = [PX + 250 + 24 * k, PY - 30 + 30 * (k % 2)],
      saute = k < 4 ? tTouche + 0.15 + k * 0.12 : 1e9;
    bille(0, 0, 17, k % 2 ? "#8fd14a" : "#6fb83a", {
      lift: 5,
      visage: (t) => (t > saute ? 0 : 0),
      anim: (t) => {
        const u = E(t, saute, saute + 0.35),
          x0 = sur[0] + pat(t),
          y0 = sur[1];
        return {
          x: lerp(x0, vers[0], u),
          y:
            lerp(y0 + patY(t), vers[1], u) -
            90 * Math.sin(Math.PI * u) -
            (u <= 0 ? 20 * Math.abs(Math.sin(t * 7 + k * 1.3)) : 4 * Math.sin(t * 5 + k)),
          r: 10 * Math.sin(t * 3 + k),
        };
      },
    });
    if (k < 4) sfx(saute + 0.3, "pop", 0.18);
  }
  // ---------- la caméra ----------
  const cam = camKeys([
    // l'accroche
    [0, { x: 1000, y: 560, z: 1.0 }],
    [tPoivre, { x: 1180, y: 640, z: 1.4 }, "io"],
    [AT1 - 0.62, { x: 1190, y: 640, z: 1.46 }, "lin"],
    [AT1 - 0.6, { x: BX + 10, y: BY - 160 * BS, z: 2.2 }, "hold"],
    [AT1 - 0.04, { x: BX + 10, y: BY - 166 * BS, z: 2.4 }, "lin"],
    [AT1 - 0.02, { x: 940, y: 560, z: 1.0 }, "hold"],
    [tSouhaits - 0.4, { x: 930, y: 560, z: 1.04 }, "lin"],
    [tSouhaits - 0.1, { x: MX - 140, y: MY - 150, z: 2.0 }, "io"],
    [tMerci - 0.25, { x: MX - 136, y: MY - 150, z: 2.06 }, "lin"],
    [tMerci + 0.2, { x: BX - 40, y: BY - 190, z: 1.6 }, "io"],
    [G + 0.3, { x: BX - 30, y: BY - 200, z: 1.7 }, "lin"],
    // il a fait le ménage
    [B0 - 0.3, { x: 880, y: 600, z: 1.3 }, "hold"],
    [tBruit - 0.4, { x: 900, y: 600, z: 1.36 }, "lin"],
    [NZ + 0.3, { x: BX, y: BY - 150 * BS, z: 3.4 }, "in"],
    // la drôle de tête
    [TE - 0.3, { x: BX - 150, y: BY - 190, z: 1.5 }, "hold"],
    [DX + 0.3, { x: BX - 170, y: BY - 190, z: 1.62 }, "lin"],
    // vu de dehors
    [DH - 0.3, { x: 900, y: 580, z: 1.16 }, "hold"],
    [OV + 0.3, { x: 860, y: 580, z: 1.22 }, "lin"],
    // une légende
    [LE - 0.3, { x: 850, y: 610, z: 1.34 }, "hold"],
    [FI + 0.3, { x: 880, y: 610, z: 1.42 }, "lin"],
    // dans son coude
    [CD - 0.3, { x: BX + 200, y: BY - 190, z: 1.8 }, "hold"],
    [AT3, { x: BX + 160, y: BY - 200, z: 2.0 }, "lin"],
    [tMainAussi - 0.4, { x: BX + 150, y: BY - 200, z: 2.04 }, "lin"],
    [MA - 0.02, { x: BX + 140, y: BY - 214, z: 2.0 }, "io"],
    // la main touche tout
    [MA, { x: PX - 60, y: PY, z: 0.94 }, "hold"],
    [SO + 0.3, { x: PX + 60, y: PY, z: 1.08 }, "lin"],
    // la fin : le vote
    [FN - 0.3, { x: 900, y: 590, z: 1.2 }, "hold"],
    [V[0] - 0.3, { x: 940, y: 590, z: 1.26 }, "lin"],
    [V[0] - 0.28, { x: 900, y: 560, z: 1.0 }, "hold"],
    [TR - 0.02, { x: 890, y: 560, z: 1.04 }, "lin"],
    [TR, { x: 826, y: MY - 200, z: 1.5 }, "hold"],
    [PO - 0.02, { x: 836, y: MY - 200, z: 1.56 }, "lin"],
    [PO, { x: BX + 240, y: BY - 200, z: 2.0 }, "hold"],
    [AT4 - 0.3, { x: BX + 244, y: BY - 200, z: 2.08 }, "lin"],
    [AT4 - 0.28, { x: 880, y: 590, z: 1.16 }, "hold"],
    [GOUTER, { x: 870, y: 590, z: 1.2 }, "lin"],
    [TOT, { x: 870, y: 600, z: 1.3 }, "lin"],
  ]);
  S.cam = cam;
  S.jump = jumpAt([
    AT1,
    [AT2, 0.7],
    [AT3, 0.3],
    [V[0], 0.5],
    [V[1], 0.5],
    [V[2], 0.5],
    [AT4, 0.25],
    [GOUTER + 0.35, 0.3],
  ]);
  S.ones = (t) => ETS.some(([e, p]) => t > e - 0.1 && t < e + 0.6) || (t > 1.1 && t < AT1);
}
