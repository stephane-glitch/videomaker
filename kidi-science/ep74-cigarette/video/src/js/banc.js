/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor A : le parc. Un monsieur fume sur un banc ; le nounours et la souris le regardent par-dessus la haie.
//       L'accroche (« c'est un dragon ? »), « pourquoi il continue ? », « c'est son cerveau qui en redemande »,
//       « et s'il arrête ? », puis la fin (mes petits balais, la course) et le dernier gag : un vrai dragon sur le banc.
//       À part (plus à droite) : la fenêtre du matin, pour la toux. =====
{
  const S = set(
    "A",
    [
      ["sky", 0.1],
      ["far", 0.45],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const SOL = 880,
    MX = 1200, // le monsieur
    MY = SOL + 39,
    MS = 0.8,
    NX = 470, // le nounours, derrière la haie
    SX = 690, // la souris, sur la haie
    HAIE = SOL - 190,
    tRegarde = cue("a-1", "regarde"),
    tSouffle = cue("a-1", "souffle"),
    tNez = cue("a-1", "nez"),
    tDragon = cue("a-1", "dragon"),
    G = T("g"),
    B0 = COUPE.BANC2,
    tNon = cue("b-1", "Non"),
    tFume = cue("b-1", "fume"),
    OU = COUPE.OU,
    tVa = cue("b-2", "va"),
    tCorps = cue("b-2", "corps"),
    P0 = COUPE.POUMONS,
    // pourquoi il continue ?
    C0 = COUPE.CONTINUE,
    tPourquoi = cue("e-1", "pourquoi"),
    N0 = COUPE.NICOTINE,
    // c'est son cerveau qui en redemande
    D0 = COUPE.DONC,
    tCerveau = cue("e-5", "cerveau"),
    tVoila = cue("e-6", "Voilà"),
    tDependance = cue("e-6", "dépendance"),
    tDifficile = cue("e-6", "difficile"),
    // et s'il arrête ?
    R0 = COUPE.ARRETE,
    tArrete = cue("f-1", "arrête"),
    tTravail = cue("f-2", "travail"),
    J0 = COUPE.JOURS,
    // la fin
    Z0 = COUPE.FIN,
    tAttends = cue("z-1", "Attends"),
    tBalais = cue("z-1", "balais"),
    tGratuit = cue("z-1", "gratuitement"),
    tOui = cue("z-2", "Oui"),
    K0 = COUPE.COURSE,
    tGarde = cue("z-3", "garde"),
    tBattre = cue("z-3", "battre"),
    tBats = cue("z-4", "bats"),
    H0 = COUPE.CHICHE,
    tChiche = cue("z-5", "Chiche"),
    DRAGON = coupeNette(lineEnd("z-5") + 1.0), // le dernier gag
    TOT = SCHED.total,
    // le monsieur est là jusqu'au dernier gag
    la = (t) => t < DRAGON,
    // il a une cigarette jusqu'à ce qu'il arrête
    fumeur = (t) => t < tArrete + 0.4,
    // son bras droit : posé sur le banc, il se lève pour une bouffée de temps en temps
    bouff = [tSouffle - 0.9, tFume - 0.1, tVa - 0.2, tPourquoi + 0.2],
    bras = (t) => {
      let a = 36;
      for (const b0 of bouff) a += 58 * E(t, b0, b0 + 0.3) * (1 - E(t, b0 + 0.9, b0 + 1.3));
      if (t > R0)
        a = 36 + 70 * E(t, tArrete - 0.2, tArrete + 0.2) * (1 - E(t, tArrete + 0.5, tArrete + 0.9));
      return a;
    },
    main = (t) => {
      const a = (bras(t) * Math.PI) / 180;
      return [
        MX + (106 + 4 * Math.cos(a) + 238 * Math.sin(a)) * MS,
        MY + (-462 - 4 * Math.sin(a) + 238 * Math.cos(a)) * MS,
      ];
    },
    NEZ = [MX, MY - 606 * MS];
  // ---------- le ciel, les nuages ----------
  P({
    layer: "sky",
    pts: rect(-1200, -900, 9000, 2600),
    fill: "#bfe3f7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  cloud(300, 170, 300, { layer: "sky", fill: "#fff", lift: 1, drift: 9, wrap: 2600 });
  cloud(1400, 280, 240, { layer: "sky", fill: "#fff", lift: 1, drift: 6, wrap: 2600 });
  P({
    layer: "sky",
    pts: oval(1640, 150, 80, 80, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  // ---------- au loin : les arbres du parc, un kiosque ----------
  P({
    layer: "far",
    pts: band(-900, 3200, 640, 1400, 4, 30, 300),
    smooth: true,
    fill: "#a8d68a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (const [x, sc] of [
    [-200, 0.9],
    [180, 1.1],
    [640, 0.8],
    [1020, 1.0],
    [1560, 1.15],
    [1980, 0.9],
    [2400, 1.0],
  ])
    arbre(x, 700, { s: sc, layer: "far" });
  // ---------- le sol : la pelouse, l'allée ----------
  P({
    pts: band(-900, 3200, SOL - 120, 1500, 8, 16, 260),
    smooth: true,
    fill: "#8fc46a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: rect(-900, SOL - 26, 4100, 40, 3, 2),
    fill: "#e8d9b0",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 0.7,
  });
  // des fleurs
  for (let k = 0; k < 14; k++) {
    const fx = -200 + k * 190 + 60 * rnd(k),
      fy = SOL - 60 - 40 * rnd(k * 3);
    P({
      pts: starPts(fx, fy, 15, 7, 5, k),
      fill: ["#e86a8a", "#ffe14d", "#fff"][k % 3],
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [fx, fy + 16],
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 1.6 + k) }),
    });
  }
  // le réverbère, la poubelle
  P({
    pts: rect(1560, SOL - 560, 22, 560, 2, 1),
    fill: "#3a4a5a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(1530, SOL - 640, 82, 90, 20, 3),
    fill: "#fff6c8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(1520, SOL - 656, 102, 22, 8, 3),
    fill: "#3a4a5a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  const BIN = [1700, SOL - 130];
  P({
    pts: [
      [BIN[0] - 56, BIN[1]],
      [BIN[0] + 56, BIN[1]],
      [BIN[0] + 44, SOL - 4],
      [BIN[0] - 44, SOL - 4],
    ],
    fill: "#5f9a6a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 5 },
        (_, i) =>
          `<path d="M${f1(w * (0.16 + i * 0.17))} ${h * 0.1}v${h * 0.8}" stroke="#3f7a4a" stroke-width="6"/>`,
      ).join(""),
  });
  P({
    pts: rrect(BIN[0] - 64, BIN[1] - 14, 128, 22, 8, 3),
    fill: "#3f7a4a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // deux pigeons qui picorent
  for (const [px, ph] of [
    [1900, 0],
    [2010, 1.7],
  ])
    group(
      {
        pivot: [px, SOL - 4],
        flow: true,
        show: (t) => t < DRAGON || px > 1950,
        anim: (t) => ({ r: 14 * Math.max(0, Math.sin(t * 5 + ph)) }),
      },
      () => {
        P({
          pts: oval(px, SOL - 36, 40, 28, 14),
          smooth: true,
          fill: "#8a94a8",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        });
        P({
          pts: oval(px + 34, SOL - 62, 17, 17, 12),
          smooth: true,
          fill: "#6a7488",
          stock: "sugar",
          lift: 5,
          jmp: 0,
          over: (w, h) => `<circle cx="${w * 0.62}" cy="${h * 0.42}" r="3.2" fill="${INK}"/>`,
        });
        P({
          pts: [
            [px + 49, SOL - 64],
            [px + 66, SOL - 58],
            [px + 49, SOL - 54],
          ],
          fill: "#e0a23a",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
      },
    );
  // ---------- le banc : le dossier (derrière le monsieur) ----------
  for (let k = 0; k < 3; k++)
    P({
      pts: rrect(MX - 240, SOL - 300 + k * 46, 480, 34, 8, 3),
      fill: "#b9814a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  for (const d of [-1, 1])
    P({
      pts: rect(MX + d * 220 - 12, SOL - 310, 24, 310, 2, 1),
      fill: "#3a4a5a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  // ---------- le monsieur, assis ----------
  monsieur(MX, MY, {
    s: MS,
    show: la,
    pose: (t) => ({
      aR: bras(t),
      aL:
        10 +
        60 * E(t, tPourquoi + 0.5, tPourquoi + 0.8) * (1 - E(t, N0 - 0.3, N0)) +
        80 * E(t, tTravail - 0.1, tTravail + 0.2),
      head:
        t > C0 && t < N0
          ? 8 * Math.sin((t - C0) * 2)
          : t > D0 && t < R0
            ? -6
            : 3 * Math.sin(t * 0.9),
      brows: t > D0 && t < R0 ? 0.8 : t > tTravail - 0.1 ? 1 : 0.2,
      eyes: t > tTravail - 0.1 && t < J0 ? 2 : 0,
      mouth: t > D0 && t < R0 ? 2 : t > tTravail - 0.1 ? 0 : 0,
      look: t > D0 && t < R0 ? [0, -0.8] : [-0.5, 0.1],
    }),
    anim: (t) => ({ y: -10 * Math.max(0, wob(t, tTravail - 0.05, 2.6, 4)) }),
  });
  // la fumée qui sort de son nez (« comme un dragon »)
  for (let k = 0; k < 8; k++) {
    const d = k % 2 ? 1 : -1;
    P({
      pts: blob(NEZ[0] + d * 10, NEZ[1], 22, 18, 9, k, 0.2),
      smooth: true,
      fill: k % 3 ? FUMEE : FUMEE2,
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.85,
      pivot: [NEZ[0] + d * 10, NEZ[1]],
      flow: true,
      show: (t) => la(t) && fumeur(t) && (t < P0 || (t > C0 && t < N0) || (t > D0 && t < R0)),
      anim: (t) => {
        const u = (((t * 0.9 + k / 8) % 1) + 1) % 1;
        return { x: d * (12 + 130 * u), y: 8 + 70 * u, s: 0.3 + 1.5 * u, a: 1 - u };
      },
    });
  }
  // sa cigarette : elle suit sa main ; un filet de fumée en monte
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => la(t) && fumeur(t),
      anim: (t) => {
        const m = main(t);
        return { x: m[0], y: m[1] };
      },
    },
    () => {
      P({
        pts: rrect(10, -22, 76, 14, 5, 2),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        rot: -24,
        pivot: [14, -16],
        over: (w, h) =>
          `<rect x="${w * 0.8}" width="${w * 0.2}" height="${h}" fill="#ff7a2a"/><rect width="${w * 0.24}" height="${h}" fill="#e8b878"/>`,
      });
      vapeur(88, -62, 2, { h: 170, fill: FUMEE });
    },
  );
  // la cigarette jetée à la poubelle (« et s'il arrête ? »)
  P({
    pts: rrect(-30, -6, 60, 12, 5, 2),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tArrete + 0.4 && t < tArrete + 1.1,
    anim: (t) => {
      const u = lin(t, tArrete + 0.4, tArrete + 1.1),
        a = main(tArrete + 0.4);
      return {
        x: lerp(a[0], BIN[0], u),
        y: lerp(a[1], BIN[1] - 10, u) - 260 * Math.sin(Math.PI * u),
        r: 500 * u,
      };
    },
  });
  sfx(tArrete + 1.1, "pop", 0.32);
  // ---------- le banc : l'assise (devant lui), l'allée de devant, ses pieds ----------
  P({
    pts: rrect(MX - 250, SOL - 150, 500, 62, 10, 3),
    fill: "#c9925a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(MX + d * 220 - 14, SOL - 108, 28, 108, 2, 1),
      fill: "#3a4a5a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  P({
    pts: rect(-900, SOL - 2, 4100, 400, 3, 2),
    fill: "#e8d9b0",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.7,
  });
  for (const d of [-1, 1])
    P({
      pts: oval(MX + d * 37, SOL - 6, 38, 15, 14),
      smooth: true,
      fill: "#2b2622",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      show: la,
    });
  // ---------- le dernier gag : un vrai petit dragon sur le banc, avec son journal ----------
  dragon(MX - 20, SOL - 150, {
    s: 1.05,
    show: (t) => t >= DRAGON,
    anim: (t) => ({ y: -30 * Math.max(0, wob(t, DRAGON, 2.6, 4)), r: 2 * Math.sin(t * 2) }),
  });
  // son journal
  P({
    pts: rect(MX - 150, SOL - 330, 260, 170, 3, 2),
    fill: "#f4f1e6",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: -4,
    show: (t) => t >= DRAGON,
    pivot: [MX - 20, SOL - 160],
    flow: true,
    anim: (t) => ({ r: 2 * Math.sin(t * 2), y: -30 * Math.max(0, wob(t, DRAGON, 2.6, 4)) }),
    over: (w, h) =>
      `<rect x="${w * 0.08}" y="${h * 0.1}" width="${w * 0.84}" height="${h * 0.16}" fill="${INK}"/><rect x="${w * 0.08}" y="${h * 0.36}" width="${w * 0.38}" height="${h * 0.5}" fill="#b9c8d8"/>` +
      Array.from(
        { length: 5 },
        (_, i) =>
          `<rect x="${w * 0.54}" y="${f1(h * (0.38 + i * 0.1))}" width="${w * 0.38}" height="6" fill="#8a94b0"/>`,
      ).join(""),
  });
  // ses ronds de fumée
  for (let k = 0; k < 3; k++)
    P({
      pts: anneau(MX - 20, SOL - 470, 26, 9),
      fill: FUMEE,
      stock: "coton",
      lift: 2,
      jmp: 0,
      pivot: [MX - 20, SOL - 470],
      flow: true,
      show: (t) => t >= DRAGON + 0.5,
      anim: (t) => {
        const u = ((((t - DRAGON) * 0.7 + k / 3) % 1) + 1) % 1;
        return { y: -260 * u, x: 60 * u, s: 0.6 + 1.5 * u, a: 1 - u };
      },
    });
  sfx(DRAGON, "pop-gros", 0.3);
  // ---------- la haie ; le nounours derrière, la souris dessus ----------
  nounours(NX, HAIE + 150, {
    s: 1.25,
    visage: (t) =>
      t < tRegarde
        ? 0
        : t < G
          ? 1
          : t < OU
            ? 0
            : t < P0
              ? 4
              : t < D0
                ? 4
                : t < R0
                  ? 0
                  : t < Z0
                    ? 4
                    : t < tBalais
                      ? 4
                      : t < K0
                        ? 1
                        : 0,
    bras: (t, d) =>
      d > 0
        ? 14 +
          136 * E(t, tRegarde - 0.1, tRegarde + 0.15) * (1 - E(t, tDragon + 0.6, tDragon + 0.9)) +
          120 * E(t, tPourquoi - 0.1, tPourquoi + 0.15) * (1 - E(t, N0 - 0.4, N0 - 0.1)) +
          136 * E(t, tBalais - 0.1, tBalais + 0.15) * (1 - E(t, tOui, tOui + 0.3)) +
          120 * E(t, tBattre - 0.1, tBattre + 0.15) * (1 - E(t, tBats, tBats + 0.3)) +
          136 * E(t, tChiche - 0.1, tChiche + 0.12) * (1 - E(t, DRAGON - 0.3, DRAGON))
        : 14 +
          136 * E(t, tBalais - 0.1, tBalais + 0.15) * (1 - E(t, tOui, tOui + 0.3)) +
          136 * E(t, tChiche - 0.1, tChiche + 0.12) * (1 - E(t, DRAGON - 0.3, DRAGON)),
    anim: (t) => ({
      y:
        -34 * Math.max(0, wob(t, tRegarde - 0.05, 2.6, 4)) -
        30 * Math.max(0, wob(t, tDragon, 2.6, 4)) -
        34 * Math.max(0, wob(t, tBalais, 2.6, 4)) -
        30 * Math.max(0, wob(t, tGarde, 2.6, 4)) -
        26 * Math.max(0, wob(t, H0 + 0.35, 2.6, 4)) -
        44 * Math.max(0, wob(t, tChiche, 2.6, 4)),
      r: 2.5 * Math.sin(t * 1.7),
    }),
  });
  // la fenêtre sur ses poumons : ses petits balais au travail (« j'ai des millions de petits balais ? »)
  // (une bulle à côté de lui, reliée à sa poitrine : posée sur lui, elle cachait son visage)
  const VX = NX - 232,
    VY = HAIE - 222;
  group(
    {
      pivot: [VX, VY],
      flow: true,
      show: (t) => t > tBalais - 0.2 && t < K0,
      anim: (t) => ({
        s: kf(t, [
          [tBalais - 0.2, 0.1],
          [tBalais + 0.1, 1.42, "out"],
          [tBalais + 0.3, 1.3, "io"],
        ]),
        y: 5 * Math.sin(t * 2),
      }),
    },
    () => {
      // deux petites bulles qui la relient à lui
      P({
        pts: oval(VX + 100, VY + 78, 17, 17, 12),
        smooth: true,
        fill: "#fffdf6",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(VX + 128, VY + 104, 10, 10, 10),
        smooth: true,
        fill: "#fffdf6",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: oval(VX, VY, 96, 96, 26),
        smooth: true,
        fill: "#fffdf6",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: oval(VX, VY, 82, 82, 26),
        smooth: true,
        fill: ROSE,
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
      // les cils : une rangée de petits poils qui se penchent l'un après l'autre
      for (let k = 0; k < 9; k++)
        P({
          pts: rrect(VX - 68 + k * 16, VY - 8, 9, 54, 4, 2),
          fill: "#fff0e0",
          stock: "none",
          lift: 1,
          jmp: 0,
          pivot: [VX - 64 + k * 16, VY + 46],
          flow: true,
          anim: (t) => ({ r: 16 * Math.sin(t * 9 - k * 0.7) }),
        });
      P({
        // le bas du rond (la paroi d'où sortent les cils)
        pts: Array.from({ length: 15 }, (_, i) => {
          const a = ((29.2 + (121.6 * i) / 14) * Math.PI) / 180;
          return [VX + 82 * Math.cos(a), VY + 82 * Math.sin(a)];
        }),
        fill: ROSE2,
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
      });
      // une poussière qui s'en va, portée par les cils
      P({
        pts: blob(VX, VY - 26, 13, 11, 8, 3, 0.2),
        fill: "#8a7f78",
        stock: "none",
        lift: 1,
        jmp: 0,
        pivot: [VX, VY - 26],
        flow: true,
        anim: (t) => {
          const u = (((t * 0.6) % 1) + 1) % 1;
          return { x: -70 + 140 * u, y: -6 * Math.abs(Math.sin(u * 20)), a: Math.sin(Math.PI * u) };
        },
      });
    },
  );
  sfx(tBalais - 0.2, "pop", 0.3);
  // la haie, devant le nounours
  P({
    pts: band(180, 800, HAIE, SOL + 20, 6, 20, 70),
    smooth: true,
    fill: "#4f9a5a",
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 40 },
        (_, k) =>
          `<circle cx="${f1(w * rnd(k * 3 + 1))}" cy="${f1(h * (0.1 + 0.85 * rnd(k * 5 + 2)))}" r="${f1(9 + 9 * rnd(k))}" fill="${k % 2 ? "#3f8a4a" : "#6fb36a"}" opacity=".7"/>`,
      ).join(""),
  });
  souris(SX, HAIE + 14, {
    s: 0.95,
    peur: (t) => (t > tDragon - 0.1 && t < G) || (t > DRAGON && t < DRAGON + 1.2),
    bras: (t, d) =>
      d > 0
        ? 14 +
          130 * E(t, tNon - 0.1, tNon + 0.15) * (1 - E(t, tFume + 0.5, tFume + 0.8)) +
          130 * E(t, tVoila - 0.1, tVoila + 0.15) * (1 - E(t, tDifficile, tDifficile + 0.4)) +
          130 * E(t, tChiche + 0.5, tChiche + 0.62) * (1 - E(t, DRAGON - 0.25, DRAGON))
        : 14 +
          130 * E(t, tOui - 0.1, tOui + 0.1) * (1 - E(t, K0, K0 + 0.3)) +
          136 * E(t, DRAGON + 0.1, DRAGON + 0.3),
    anim: (t) => ({
      y:
        -26 * Math.max(0, wob(t, tNon, 2.6, 4)) -
        26 * Math.max(0, wob(t, tOui, 2.6, 4)) -
        34 * Math.max(0, wob(t, tChiche + 0.5, 2.6, 4)) -
        40 * Math.max(0, wob(t, DRAGON + 0.1, 2.6, 4)),
      r: 3 * Math.sin(t * 2.2),
    }),
  });
  // ---------- ce que croit voir Zoé : un dragon (une bulle au-dessus du nounours) ----------
  const BX = NX + 10,
    BY = HAIE - 420;
  group(
    {
      pivot: [BX, BY],
      flow: true,
      show: (t) => t > tDragon - 0.25 && t < G + 0.3,
      anim: (t) => ({
        s: 1 + 0.07 * Math.max(0, wob(t, tDragon - 0.25, 3, 5)),
        r: 2 * Math.sin(t * 1.6),
      }),
    },
    () => {
      P({
        pts: blob(BX, BY, 230, 190, 14, 6, 0.1),
        smooth: true,
        fill: "#fffdf6",
        stock: "coton",
        lift: 9,
        jmp: 0,
      });
      for (let k = 0; k < 2; k++)
        P({
          pts: oval(BX + 60 - k * 30, BY + 200 + k * 44, 28 - k * 10, 24 - k * 9, 12),
          smooth: true,
          fill: "#fffdf6",
          stock: "coton",
          lift: 8,
          jmp: 0,
        });
      dragon(BX, BY + 150, { s: 0.78 });
      for (let k = 0; k < 4; k++)
        P({
          pts: blob(BX, BY - 20, 20, 16, 9, k, 0.2),
          smooth: true,
          fill: FUMEE,
          stock: "coton",
          lift: 2,
          jmp: 0,
          pivot: [BX, BY - 20],
          flow: true,
          anim: (t) => {
            const u = (((t * 1.1 + k / 4) % 1) + 1) % 1;
            return { x: (k % 2 ? 1 : -1) * (20 + 70 * u), y: 30 * u, s: 0.5 + 1.2 * u, a: 1 - u };
          },
        });
    },
  );
  sfx(tDragon - 0.25, "pop", 0.3);
  signe(NX - 170, HAIE - 250, "?", { tin: tCorps - 0.3, tout: P0 });
  signe(NX - 170, HAIE - 250, "?", { tin: tPourquoi, tout: N0 });
  // ---------- ce que réclame son cerveau (une bulle au-dessus du monsieur) ----------
  const CXb = MX + 30,
    CYb = MY - 960 * MS;
  group(
    {
      pivot: [CXb, CYb],
      flow: true,
      show: (t) => t > tCerveau - 0.3 && t < R0,
      anim: (t) => ({
        s: 1 + 0.07 * Math.max(0, wob(t, tCerveau - 0.3, 3, 5)),
        r: 2 * Math.sin(t * 1.5),
      }),
    },
    () => {
      P({
        pts: blob(CXb, CYb, 220, 160, 14, 9, 0.1),
        smooth: true,
        fill: "#fffdf6",
        stock: "coton",
        lift: 9,
        jmp: 0,
      });
      for (let k = 0; k < 2; k++)
        P({
          pts: oval(CXb - 60 + k * 26, CYb + 170 + k * 40, 26 - k * 9, 22 - k * 8, 12),
          smooth: true,
          fill: "#fffdf6",
          stock: "coton",
          lift: 8,
          jmp: 0,
        });
      // le cerveau : il agite sa clochette
      P({
        pts: blob(CXb - 50, CYb, 100, 80, 12, 4, 0.12),
        smooth: true,
        fill: "#f2a6b8",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.2} ${h * 0.3}q${w * 0.15} ${h * 0.12} ${w * 0.3} 0t${w * 0.3} 0M${w * 0.16} ${h * 0.62}q${w * 0.16} ${-h * 0.14} ${w * 0.32} 0t${w * 0.32} 0" stroke="#d87a94" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="${w * 0.36}" cy="${h * 0.44}" r="9" fill="#fff"/><circle cx="${w * 0.62}" cy="${h * 0.44}" r="9" fill="#fff"/><circle cx="${w * 0.38}" cy="${h * 0.45}" r="4.5" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.45}" r="4.5" fill="${INK}"/><ellipse cx="${w * 0.5}" cy="${h * 0.7}" rx="9" ry="11" fill="#7a1f2a"/>`,
      });
      group(
        { pivot: [CXb + 96, CYb - 60], flow: true, anim: (t) => ({ r: 26 * Math.sin(t * 16) }) },
        () => {
          P({
            pts: rect(CXb + 92, CYb - 60, 8, 30, 2, 1),
            fill: "#8a5a2c",
            stock: "kraft",
            lift: 2,
            jmp: 0,
          });
          P({
            pts: [
              [CXb + 96, CYb - 30],
              [CXb + 136, CYb + 40],
              [CXb + 56, CYb + 40],
            ],
            smooth: true,
            fill: "#e6c36a",
            stock: "sugar",
            lift: 3,
            jmp: 0,
          });
          P({
            pts: oval(CXb + 96, CYb + 46, 12, 12, 10),
            smooth: true,
            fill: "#b9903a",
            stock: "sugar",
            lift: 2,
            jmp: 0,
          });
        },
      );
    },
  );
  sfx(tCerveau - 0.3, "sonnette", 0.26);
  carte(960, 950, "la dépendance", {
    layer: "hud",
    fs: 78,
    res: 1,
    tin: tDependance - 0.1,
    tout: R0,
    from: [0, 90, -5],
  });
  // ================= la fenêtre du matin : la toux =================
  const M0 = COUPE.MATIN,
    tToux = cue("c-6", "toux"),
    tMatin = cue("c-6", "matin"),
    tCa = cue("c-6", "ça"),
    M1 = COUPE.REVEIL,
    FX = 5000,
    FY = 660; // le rebord
  // le ciel du petit matin, le soleil qui se lève
  P({
    pts: rect(FX - 1500, -500, 3000, 1900),
    fill: "#ffd9b0",
    stock: "coton",
    lift: 1,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: oval(FX + 620, FY + 40, 130, 130, 26),
    smooth: true,
    fill: "#ffb84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [FX + 620, FY + 40],
    flow: true,
    anim: (t) => ({ y: -200 * E(t, M0, M1) }),
  });
  // le mur, la fenêtre ouverte, les volets
  P({
    pts: rect(FX - 1500, FY - 760, 2000, 1500, 3, 2),
    fill: "#e8c9a0",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.8,
    extra: dots("p-briques", 0.16),
  });
  P({
    pts: rect(FX - 330, FY - 500, 660, 520, 5, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(FX - 300, FY - 470, 600, 470, 6, 2),
    fill: "#7a8ab8",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(FX + d * 470 - 140, FY - 500, 280, 520, 3, 2),
      fill: "#5f9a8a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      over: (w, h) =>
        Array.from(
          { length: 9 },
          (_, i) =>
            `<path d="M${w * 0.1} ${f1(h * (0.08 + i * 0.1))}h${w * 0.8}" stroke="#3f7a6a" stroke-width="8"/>`,
        ).join(""),
    });
  // le monsieur, en pyjama : il tousse
  const quinte = [tToux - 0.1, tMatin + 0.1, tCa - 0.1];
  savant(FX - 20, FY + 330, {
    s: 0.95,
    blouse: "#a8c8e8",
    tie: "#a8c8e8",
    hair: "#4a3a2c",
    lunettes: false,
    moustache: true,
    pose: (t) => {
      const k = quinte.reduce((m, q) => Math.max(m, t > q && t < q + 0.5 ? 1 : 0), 0);
      return {
        aR: 20 + 80 * k,
        aL: 14,
        head: k ? 10 : 0,
        eyes: k ? 1 : 0,
        mouth: k ? 1 : 2,
        brows: 0.2,
      };
    },
    anim: (t) => ({
      y: quinte.reduce((s, q) => s - 22 * Math.max(0, wob(t, q, 5, 7)), 0),
      r: quinte.reduce((s, q) => s + 4 * wob(t, q, 5, 7), 0),
    }),
    more: (q, base) => {
      // les rayures du pyjama
      for (let i = 0; i < 5; i++)
        P({
          ...base,
          pts: [
            q(-100 + i * 50, -480),
            q(-88 + i * 50, -480),
            q(-88 + i * 50, -176),
            q(-100 + i * 50, -176),
          ],
          fill: "#7aa8d8",
          stock: "none",
          lift: 0,
          rim: false,
          shade: 0,
        });
    },
  });
  quinte.forEach((q, k) => {
    onomato("KOF !", q, FX + 330 + k * 60, FY - 330 - k * 70, { size: 110, k });
    // la petite bouffée qui sort
    bouffee(FX + 120, FY - 250, 50, {
      seed: k,
      show: (t) => t > q && t < q + 0.8,
      anim: (t) => {
        const u = lin(t, q, q + 0.8);
        return { x: 260 * EASES.out(u), y: -40 * u, s: 0.5 + u, a: 1 - u };
      },
    });
    sfx(q - 0.05, k ? "toux1" : "toux", 0.34);
  });
  P({
    pts: rect(FX - 350, FY - 6, 700, 40, 9, 2),
    fill: "#efe6d2",
    stock: "sugar",
    lift: 8,
    jmp: 0,
  });
  // le réveil sur le rebord : il sonne
  group(
    {
      pivot: [FX - 250, FY - 6],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 40) * (t < tToux ? 1 : 0.2) }),
    },
    () => {
      P({
        pts: oval(FX - 250, FY - 60, 56, 56, 20),
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(FX - 250, FY - 60, 42, 42, 20),
        smooth: true,
        fill: "#fffdf6",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w / 2} ${h / 2}V${h * 0.2}M${w / 2} ${h / 2}L${w * 0.74} ${h * 0.5}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
      });
      for (const d of [-1, 1])
        P({
          pts: oval(FX - 250 + d * 40, FY - 112, 18, 14, 10),
          smooth: true,
          fill: "#e6c36a",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
    },
  );
  sfx(M0 + 0.05, "sonnette", 0.24);
  // ---------- la caméra ----------
  S.cam = camKeys([
    // l'accroche : le parc, puis le monsieur et sa fumée, puis les deux curieux
    [0, { x: 1000, y: 520, z: 1.0 }],
    [tSouffle - 0.4, { x: 1040, y: 520, z: 1.06 }, "lin"],
    [tSouffle + 0.3, { x: MX + 40, y: SOL - 330, z: 1.7 }, "io"],
    [tNez + 0.3, { x: MX + 30, y: SOL - 350, z: 1.84 }, "lin"],
    [tDragon - 0.3, { x: NX + 150, y: HAIE - 250, z: 1.5 }, "io"],
    [G + 0.3, { x: NX + 150, y: HAIE - 260, z: 1.58 }, "lin"],
    // « c'est un monsieur qui fume une cigarette »
    [B0 - 0.3, { x: 960, y: 500, z: 1.1 }, "hold"],
    [tFume, { x: MX + 60, y: SOL - 300, z: 1.5 }, "io"],
    [OU - 0.02, { x: MX + 70, y: SOL - 300, z: 1.56 }, "lin"],
    // « elle va où ? » : son visage, de près
    [OU, { x: MX + 10, y: MY - 500 * MS, z: 2.3 }, "hold"],
    [P0 + 0.3, { x: MX, y: MY - 440 * MS, z: 2.7 }, "lin"],
    // pourquoi il continue ?
    [C0 - 0.3, { x: 900, y: 520, z: 1.16 }, "hold"],
    [tPourquoi, { x: 940, y: 520, z: 1.2 }, "lin"],
    [N0 + 0.3, { x: MX, y: SOL - 320, z: 1.6 }, "io"],
    // c'est son cerveau qui en redemande
    [D0 - 0.3, { x: MX + 20, y: SOL - 420, z: 1.3 }, "hold"],
    [tVoila, { x: MX + 20, y: SOL - 440, z: 1.36 }, "lin"],
    [tDependance + 0.3, { x: 980, y: 480, z: 1.06 }, "io"],
    [R0 - 0.02, { x: 990, y: 480, z: 1.08 }, "lin"],
    // et s'il arrête ?
    [R0, { x: MX + 180, y: SOL - 300, z: 1.4 }, "hold"],
    [tArrete + 1.1, { x: MX + 240, y: SOL - 280, z: 1.5 }, "lin"],
    [J0 + 0.3, { x: MX + 60, y: SOL - 340, z: 1.7 }, "io"],
    // la fin : mes petits balais
    // (le cadre s'arrête avant le banc : la main du monsieur n'y dépasse pas)
    [Z0 - 0.3, { x: NX - 140, y: HAIE - 150, z: 1.7 }, "hold"],
    [tBalais, { x: NX - 100, y: HAIE - 150, z: 1.84 }, "io"],
    [tGratuit + 0.4, { x: NX - 98, y: HAIE - 150, z: 1.9 }, "lin"],
    [tOui + 0.1, { x: NX + 10, y: HAIE - 150, z: 2.3 }, "io"],
    [K0 - 0.02, { x: NX + 10, y: HAIE - 150, z: 2.34 }, "lin"],
    [K0, { x: NX - 130, y: HAIE - 160, z: 1.72 }, "hold"],
    [H0 + 0.3, { x: NX - 110, y: HAIE - 160, z: 1.8 }, "lin"],
    // le dernier gag
    [DRAGON - 0.02, { x: 1000, y: 520, z: 1.0 }, "hold"],
    [DRAGON + 0.8, { x: MX - 60, y: SOL - 330, z: 1.3 }, "out"],
    [TOT, { x: MX - 80, y: SOL - 340, z: 1.4 }, "lin"],
    // la fenêtre du matin (elle est jouée bien avant : les clés sont à part)
  ]);
  const camA = S.cam,
    camM = camKeys([
      [M0 - 0.3, { x: FX + 40, y: FY - 220, z: 0.96 }],
      [tMatin, { x: FX + 60, y: FY - 240, z: 1.06 }, "lin"],
      [M1 + 0.3, { x: FX + 80, y: FY - 250, z: 1.16 }, "lin"],
    ]);
  S.cam = (t) => (t > M0 - 0.4 && t < M1 + 0.4 ? camM(t) : camA(t));
  S.ones = (t) =>
    t < tRegarde + 0.6 ||
    (t > M0 && t < M1) ||
    (t > tArrete && t < tArrete + 1.3) ||
    t > DRAGON - 0.1;
}
