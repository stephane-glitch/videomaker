/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 63 : pourquoi les moustiques nous piquent ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  FICHE1: T("b"), // la fiche : femelle et mâle
  FLEUR1: cue("b-3", "Du") - 0.3, // les fleurs : du sucre
  EPIC1: cue("b-4", "Donc") - 0.3, // la chambre : l'épicerie
  PISTE1: cue("c-2", "Quand") - 0.3, // la piste du gaz carbonique
  TROMPE1: T("d"), // la trompe et ses six outils
  GRAT1: cue("d-5", "Et") - 0.3, // la chambre : ne gratte pas
  AILES1: cue("e-2", "De") - 0.25, // les ailes au ralenti
  PART1: cue("e-3", "Et") - 0.3, // la chambre : elle s'en va
  EAU1: cue("e-4", "Elle") - 0.3, // l'eau qui ne bouge pas
  CIEL1: cue("f-2", "Et") - 0.3, // le ciel du soir
  MATIN1: cue("z-1", "Oh") - 0.3, // la chambre, le matin
};
// Décor N : la chambre. La nuit (lampe allumée ou éteinte), puis le matin.
{
  const S = set(
    "N",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const tRevenue = cue("a-1", "revenue"),
    tTrois = cue("a-1", "Trois"),
    tNuit = cue("a-1", "nuit"),
    tMaxA = cue("a-1", "Max"),
    tPourquoi = cue("a-1", "pourquoi"),
    G0 = T("g"),
    E0 = COUPE.EPIC1,
    tEpic = cue("b-4", "épicerie"),
    tExact = cue("b-5", "Exactement"),
    tGoutte = cue("b-5", "goutte"),
    C0 = T("c"),
    tDans = cue("c-1", "dans"),
    tSent = cue("c-2", "sent"),
    P1 = COUPE.PISTE1,
    R0 = COUPE.GRAT1,
    tNe = cue("d-6", "Ne"),
    tEmpire = cue("d-6", "empire"),
    tPose = cue("d-6", "Pose"),
    tFroid = cue("d-6", "froid"),
    B0 = T("e"),
    tBruit = cue("e-1", "bruit"),
    A1 = COUPE.AILES1,
    D0 = COUPE.PART1,
    tPiquee = cue("e-3", "piquée"),
    tVa = cue("e-3", "va"),
    M0 = COUPE.MATIN1,
    tBon = cue("z-1", "bon"),
    tMaxZ = cue("z-1", "Max"),
    tPain = cue("z-1", "pain"),
    tCa = cue("z-2", "Ça"),
    FINZ = lineEnd("z-2"),
    END = SCHED.total;
  const GY = 900; // le plancher
  // la lampe : éteinte au tout début, pendant « dans le noir », puis pendant le bruit
  const noir = (t) =>
    t < 0.55
      ? 1
      : t < tDans - 0.15
        ? 0
        : t < P1 + 1
          ? E(t, tDans - 0.15, tDans)
          : t < B0 + 0.2
            ? 0
            : t < D0 + 0.35
              ? E(t, B0 + 0.2, B0 + 0.35) * (1 - E(t, D0 + 0.2, D0 + 0.35))
              : 0;
  const matin = (t) => (t >= M0 - 0.5 ? 1 : 0);
  // ===== les murs, le plancher =====
  for (const k of [0, 1])
    P({
      pts: rect(-600, -500, 3200, 1500),
      fill: k ? "#f3e3c0" : "#3a4a86",
      stock: "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.6,
      show: (t) => matin(t) === k,
      extra: (w, h) =>
        Array.from({ length: 70 }, (_, i) => {
          const x = f1(40 + ((i * 337) % (w - 80))),
            y = f1(40 + ((i * 211) % (h - 80)));
          return `<path d="M${x} ${y}l6 14l14 6l-14 6l-6 14l-6 -14l-14 -6l14 -6Z" fill="${k ? "#e9cf9a" : "#5a6ab0"}" opacity=".7"/>`;
        }).join(""),
    });
  P({
    pts: rect(-600, GY - 40, 3200, 600, 2, 3),
    fill: "#a8743f",
    stock: "board",
    lift: 5,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="26" fill="#f3ead8"/>`,
  });
  // ===== la fenêtre : la nuit (lune, étoiles) ou le matin =====
  const WX = 1340,
    WY = 170,
    WW = 380,
    WH = 440;
  for (const k of [0, 1])
    P({
      pts: rect(WX, WY, WW, WH),
      fill: k ? "#9fd8f4" : "#141c3a",
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: (t) => matin(t) === k,
      extra: (w, h) =>
        k
          ? `<circle cx="${w * 0.72}" cy="${h * 0.26}" r="54" fill="#ffd84a"/><path d="M0 ${h * 0.8}Q${w * 0.5} ${h * 0.6} ${w} ${h * 0.82}V${h}H0Z" fill="#8fcf6a"/>`
          : `<circle cx="${w * 0.7}" cy="${h * 0.28}" r="56" fill="#fff6d0"/><circle cx="${w * 0.76}" cy="${h * 0.24}" r="50" fill="#141c3a"/>` +
            Array.from(
              { length: 14 },
              (_, i) =>
                `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h * 0.7)}" r="${3 + (i % 3)}" fill="#fff"/>`,
            ).join("") +
            `<path d="M0 ${h * 0.84}l60 -40l50 30l70 -60l60 50l80 -30l60 40V${h}H0Z" fill="#0c1226"/>`,
    });
  lueur(WX + WW / 2, WY + WH / 2, 520, 520, "#bfd0ff", { a: 0.35, show: (t) => !matin(t) });
  // le cadre, la traverse (la fenêtre est entrouverte : le battant de droite est ouvert)
  for (const [x, y, w, h] of [
    [WX - 24, WY - 24, WW + 48, 28],
    [WX - 24, WY + WH - 4, WW + 48, 34],
    [WX - 24, WY - 24, 28, WH + 50],
    [WX + WW - 4, WY - 24, 28, WH + 50],
    [WX + WW / 2 - 8, WY, 16, WH],
  ])
    P({ pts: rect(x, y, w, h, x + y, 2), fill: "#f3ead8", stock: "sugar", lift: 6, jmp: 0 });
  // les rideaux
  for (const d of [-1, 1])
    P({
      pts: [
        [WX + WW / 2 + d * (WW / 2 + 40), WY - 50],
        [WX + WW / 2 + d * (WW / 2 - 50), WY - 50],
        [WX + WW / 2 + d * (WW / 2 - 20), WY + 240],
        [WX + WW / 2 + d * (WW / 2 - 70), WY + WH + 90],
        [WX + WW / 2 + d * (WW / 2 + 60), WY + WH + 90],
      ],
      smooth: true,
      fill: "#d9534b",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      pivot: [WX + WW / 2 + d * (WW / 2 + 20), WY - 50],
      flow: true,
      anim: (t) => ({ r: d * 1.4 * Math.sin(t * 1.3 + d) }),
      extra: (w, h) =>
        [0.25, 0.5, 0.75]
          .map((u) => `<rect x="${w * u}" width="5" height="${h}" fill="#b03a34" opacity=".6"/>`)
          .join(""),
    });
  P({
    pts: rect(WX - 90, WY - 66, WW + 180, 22, 2, 2),
    fill: "#8a5f3a",
    stock: "board",
    lift: 9,
    jmp: 0,
  });
  // au mur : le cadre de l'hirondelle, l'étagère et ses livres
  P({
    pts: rect(820, 190, 200, 160, 3, 3),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 5,
    rot: -3,
    jmp: 0,
    over: (w, h) =>
      `<rect x="12" y="12" width="${w - 24}" height="${h - 24}" fill="#bfe6f6"/><path d="M${w * 0.24} ${h * 0.56}Q${w * 0.5} ${h * 0.3} ${w * 0.76} ${h * 0.5}Q${w * 0.52} ${h * 0.48} ${w * 0.42} ${h * 0.72}Q${w * 0.4} ${h * 0.56} ${w * 0.24} ${h * 0.56}Z" fill="#27345e"/><circle cx="${w * 0.72}" cy="${h * 0.5}" r="7" fill="#b5502c"/>`,
  });
  {
    P({ pts: rect(140, 330, 420, 22, 2, 2), fill: "#8a5f3a", stock: "board", lift: 7, jmp: 0 });
    [
      ["#f2b134", 44, 150],
      ["#2f9fd3", 36, 170],
      ["#57c79a", 48, 136],
      ["#e0457b", 34, 160],
    ].forEach(([c, w, h], i) =>
      P({
        pts: rect(170 + i * 50, 330 - h, w, h, i + 3, 2),
        fill: c,
        stock: "sugar",
        lift: 4,
        rot: i === 3 ? 10 : 0,
        jmp: 0,
      }),
    );
    // la fusée
    P({
      pts: [
        [470, 330],
        [470, 250],
        [496, 200],
        [522, 250],
        [522, 330],
      ],
      smooth: false,
      fill: "#f3ead8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M0 ${h * 0.38}L${w / 2} 0L${w} ${h * 0.38}Z" fill="#d9342b"/><circle cx="${w / 2}" cy="${h * 0.6}" r="${w * 0.2}" fill="#2f9fd3"/>`,
    });
  }
  // ===== le lit =====
  const BX = 620,
    BY = 770,
    BS = 1.5;
  // la tête de lit, le matelas, l'oreiller
  P({
    pts: rect(250, 470, 60, 440, 2, 3),
    fill: "#7a5236",
    stock: "board",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: [
      [250, 470],
      [250, 420],
      [280, 396],
      [310, 420],
      [310, 470],
    ],
    fill: "#7a5236",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  P({ pts: rect(300, 740, 900, 120, 3, 4), fill: "#f3ead8", stock: "coton", lift: 7, jmp: 0 });
  P({
    pts: blob(430, 690, 130, 70, 16, 3, 0.06),
    smooth: true,
    fill: "#fffdf6",
    stock: "coton",
    lift: 8,
    jmp: 0,
  });
  for (const x of [300, 1170])
    P({ pts: rect(x, 850, 34, 70), fill: "#7a5236", stock: "kraft", lift: 4, jmp: 0 });
  P({ pts: rect(1170, 560, 50, 330, 2, 3), fill: "#7a5236", stock: "board", lift: 9, jmp: 0 });
  // la chaussette qui pend au pied du lit
  P({
    pts: [
      [1196, 560],
      [1236, 560],
      [1240, 650],
      [1290, 664],
      [1286, 700],
      [1206, 696],
    ],
    smooth: true,
    fill: "#57c79a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    pivot: [1216, 560],
    flow: true,
    anim: (t) => ({ r: 3 * Math.sin(t * 1.7) }),
    extra: (w, h) =>
      [0.2, 0.45]
        .map((u) => `<rect y="${h * u}" width="${w}" height="${h * 0.1}" fill="#fffdf6"/>`)
        .join(""),
  });
  // --- le nounours, assis dans son lit ---
  const tSwing = tMaxA + 0.1;
  const sursaut = (t) =>
    46 * Math.abs(wob(t, 0.6, 2.4, 3)) +
    30 * Math.abs(wob(t, tEpic + 0.2, 2.6, 3.4)) +
    30 * Math.abs(wob(t, M0 + 1.2, 2, 3));
  // l'angle du bras droit (il tient la tapette)
  const AR = (t) =>
    t < G0 + 1
      ? kf(t, [
          [0.6, 20],
          [0.95, 70, "back"],
          [tSwing - 0.35, 70],
          [tSwing - 0.1, 150, "out"],
          [tSwing + 0.08, 30, "in"],
          [tSwing + 0.5, 60, "back"],
        ])
      : 16 + 4 * Math.sin(t * 1.5);
  // le bras gauche : il gratte le bouton du nez, puis il tient le glaçon
  const gratte = (t) => t > R0 + 0.3 && t < tPose - 0.2;
  const glace = (t) => E(t, tPose - 0.1, tPose + 0.4);
  nounours(BX, BY, {
    s: BS,
    bras: (t, d) =>
      d > 0
        ? AR(t)
        : gratte(t)
          ? 138 + 12 * Math.sin(t * 22)
          : t > tPose - 0.2 && t < B0 + 0.3
            ? 140
            : t > M0 + 1.2
              ? 150 * E(t, M0 + 1.2, M0 + 1.5)
              : 12 + 4 * Math.sin(t * 1.7),
    peur: (t) =>
      (t > 0.6 && t < tTrois) ||
      (t > tSwing && t < G0) ||
      (t > tEpic && t < tExact + 0.3) ||
      (gratte(t) && t > tEmpire) ||
      (t > M0 + 1.2 && t < tMaxZ),
    anim: (t) => ({
      y: -sursaut(t) - 60 * E(t, tBon + 0.2, tPain) * matin(t),
      sy: 1 + 0.014 * Math.sin(t * 2.2),
      r: 2 * Math.sin(t * 1.1) + 8 * E(t, tBon + 0.2, tPain) * matin(t),
      x: 120 * E(t, tBon + 0.4, tPain + 0.6) * matin(t),
    }),
  });
  const SH = [BX + 56 * BS, BY - 118 * BS];
  // la tapette à mouches (elle suit le bras droit)
  group(
    {
      pivot: SH,
      flow: true,
      show: (t) => t < G0 + 0.5,
      anim: (t) => ({ r: -AR(t), y: -sursaut(t) }),
    },
    () => {
      const cx = SH[0] + 9;
      P({
        pts: rect(cx - 6, SH[1] + 120, 12, 190),
        fill: "#5d4a3a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rect(cx - 70, SH[1] + 300, 140, 160, 3, 3),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        extra: (w, h) => {
          let s = "";
          for (let i = 1; i < 6; i++)
            s += `<rect x="${(w * i) / 6 - 2}" width="4" height="${h}" fill="#c9921c"/><rect y="${(h * i) / 6 - 2}" width="${w}" height="4" fill="#c9921c"/>`;
          return s;
        },
      });
    },
  );
  sfx(tSwing, "whoosh", 0.4);
  sfx(tSwing + 0.1, "pop-gros", 0.35);
  // les trois piqûres : le nez, l'oreille, le ventre
  const nez = [BX, BY - 240],
    BOUT = [
      [nez[0] + 4, nez[1], 15],
      [BX - 84, BY - 330, 12],
      [BX + 44, BY - 96, 13],
    ];
  BOUT.forEach(([x, y, r], i) => {
    const tin = tTrois + 0.05 + i * 0.3;
    P({
      pts: oval(x, y, r, r, 14),
      smooth: true,
      fill: "#e0457b",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      snd: false,
      pivot: [x, y],
      flow: true,
      show: (t) => t > tin && !matin(t),
      anim: (t) => ({
        y: -sursaut(t),
        s:
          (1 + 0.5 * wob(t, tin, 3, 4) + 0.12 * Math.sin(t * 7 + i)) *
          (i === 0 && t > R0 ? 1 + 0.9 * E(t, R0 + 0.4, tEmpire + 0.3) - 1.2 * glace(t) : 1),
      }),
    });
    sfx(tin, "pop", 0.4);
    // le chiffre qui compte
    P({
      pts: oval(x + 70, y - 60, 36, 36, 16),
      smooth: true,
      fill: "#fffdf6",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin,
      tout: tMaxA - 0.1,
      from: [-30, 30, -20],
      to: [0, -60, 10],
      snd: false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#d9342b">${i + 1}</text>`,
    });
  });
  // la couverture en patchwork (devant les jambes du nounours)
  P({
    pts: [
      [330, 740],
      [1190, 740],
      [1200, 880],
      [320, 880],
    ],
    smooth: false,
    fill: "#d9534b",
    stock: "coton",
    lift: 10,
    jmp: 0,
    extra: (w, h) => {
      let s = "";
      const c = ["#f2b134", "#2f9fd3", "#57c79a", "#e0457b", "#fffdf6"];
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 2; j++)
          if ((i + j) % 2)
            s += `<rect x="${(w * i) / 9}" y="${(h * j) / 2}" width="${w / 9}" height="${h / 2}" fill="${c[(i * 2 + j) % 5]}" opacity=".85"/>`;
      return s + `<rect width="${w}" height="20" fill="#fffdf6"/>`;
    },
  });
  // ===== la table de nuit, la lampe, le réveil =====
  const LX = 1010,
    LY = 500;
  P({
    pts: rect(LX - 110, 690, 220, 200, 3, 3),
    fill: "#8a5f3a",
    stock: "board",
    lift: 9,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="14" y="20" width="${w - 28}" height="70" fill="#7a5236"/><circle cx="${w / 2}" cy="56" r="9" fill="#ffd84a"/>`,
  });
  P({ pts: rect(LX - 8, LY + 60, 16, 130), fill: "#5d4a3a", stock: "sugar", lift: 6, jmp: 0 });
  P({
    pts: oval(LX, 690, 50, 12, 14),
    smooth: true,
    fill: "#5d4a3a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  for (const k of [0, 1])
    P({
      pts: [
        [LX - 60, LY - 60],
        [LX + 60, LY - 60],
        [LX + 100, LY + 70],
        [LX - 100, LY + 70],
      ],
      fill: k ? "#ffe08a" : "#8a7a4a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      show: (t) => (noir(t) < 0.5 && !matin(t) ? 1 : 0) === k,
    });
  lueur(LX, LY + 60, 760, 640, "#ffe9a0", { a: 0.6, show: (t) => noir(t) < 0.5 && !matin(t) });
  sfx(0.55, "tic", 0.6);
  sfx(tDans - 0.15, "tic", 0.6);
  sfx(B0 + 0.2, "tic", 0.6);
  sfx(D0 + 0.2, "tic", 0.6);
  // le réveil
  P({
    pts: oval(LX + 150, 640, 44, 44, 20),
    smooth: true,
    fill: "#2f9fd3",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [LX + 150, 684],
    flow: true,
    anim: (t) => ({ r: matin(t) ? 8 * Math.sin(t * 40) * (1 - E(t, M0 + 0.2, M0 + 1.2)) : 0 }),
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="#fffdf6"/><path d="M${w / 2} ${h / 2}V${h * 0.26}M${w / 2} ${h / 2}H${w * 0.66}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  });
  // ===== l'épicerie : l'auvent et l'enseigne au-dessus du lit =====
  {
    const tin = tEpic - 0.35,
      tout = C0 - 0.1,
      g = { jmp: 0, tin, tout, from: [0, -520, 0], to: [0, -560, 0] };
    P({
      ...g,
      pts: [
        [330, 300],
        [1130, 300],
        [1180, 400],
        [280, 400],
      ],
      fill: "#fffdf6",
      stock: "sugar",
      lift: 11,
      snd: "pop",
      extra: (w, h) =>
        Array.from(
          { length: 8 },
          (_, i) => `<rect x="${(w * i) / 8}" width="${w / 16}" height="${h}" fill="#d9342b"/>`,
        ).join(""),
    });
    P({
      ...g,
      snd: false,
      pts: rect(500, 190, 460, 104, 3, 3),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 12,
      rot: -1.5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="#fff6e0">ÉPICERIE</text>`,
    });
  }
  // ===== le glaçon dans un torchon (d-6) =====
  P({
    pts: rect(nez[0] - 38, nez[1] - 22, 80, 76, 3, 5),
    fill: "#cfeaff",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    snd: false,
    pivot: nez,
    flow: true,
    show: (t) => t > tPose - 0.1 && t < B0 + 0.3,
    anim: (t) => ({
      x: -260 * (1 - glace(t)),
      y: -160 * (1 - glace(t)) + 3 * Math.sin(t * 5),
      r: 10 + 30 * (1 - glace(t)),
    }),
    extra: (w, h) =>
      `<path d="M${w * 0.16} ${h * 0.5}L${w * 0.4} ${h * 0.16}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="${w * 0.6}" y="${h * 0.56}" width="${w * 0.24}" height="${h * 0.24}" fill="#fff" opacity=".6"/>`,
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: starPts(
        nez[0] + 80 * Math.cos(i * 1.3),
        nez[1] - 20 + 70 * Math.sin(i * 1.3),
        16,
        6,
        4,
        i,
      ),
      fill: "#dff4ff",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: [nez[0] + 80 * Math.cos(i * 1.3), nez[1] - 20 + 70 * Math.sin(i * 1.3)],
      flow: true,
      show: (t) => t > tFroid - 0.2 && t < B0 + 0.2,
      anim: (t) => ({ s: 0.6 + 0.6 * Math.abs(Math.sin(t * 5 + i)), r: t * 60 }),
    });
  sfx(tPose + 0.35, "glacons", 0.4);
  sfx(R0 + 0.4, "gratte", 0.4);
  // ===== le pain du matin : son odeur entre par la porte, le nounours la suit =====
  {
    const px = 1780,
      py = 620;
    for (let i = 0; i < 4; i++)
      P({
        pts: strip(
          curve(
            [
              [px - 80 - i * 190, py - 40],
              [px - 150 - i * 190, py - 90],
              [px - 210 - i * 190, py - 30],
              [px - 280 - i * 190, py - 80],
            ],
            5,
          ),
          16,
          8,
        ),
        fill: "#f2c078",
        stock: "none",
        alpha: 0.85,
        lift: 2,
        jmp: 0,
        snd: false,
        flow: true,
        show: (t) => t > M0 + 0.5 + i * 0.25,
        anim: (t) => ({
          x: -26 * Math.sin(t * 2 + i),
          y: 14 * Math.sin(t * 3 + i * 1.3),
          o: 0.6 + 0.4 * Math.sin(t * 2.4 + i),
        }),
      });
    group(
      {
        pivot: [px, py],
        flow: true,
        show: (t) => t > M0 + 0.3,
        anim: (t) => ({
          x: 260 * (1 - EASES.out(lin(t, M0 + 0.3, M0 + 0.9))),
          y: 8 * Math.sin(t * 2.2),
          r: 3 * Math.sin(t * 1.6),
        }),
      },
      () => {
        P({
          pts: oval(px, py + 70, 150, 26, 22),
          smooth: true,
          fill: "#fffdf6",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: blob(px, py, 130, 80, 18, 2, 0.05),
          smooth: true,
          fill: "#e2a55a",
          stock: "kraft",
          lift: 8,
          jmp: 0,
          extra: (w, h) =>
            [0.3, 0.5, 0.7]
              .map(
                (u) =>
                  `<path d="M${w * u - 20} ${h * 0.22}Q${w * u} ${h * 0.5} ${w * u + 26} ${h * 0.3}" stroke="#f6dca0" stroke-width="13" fill="none" stroke-linecap="round"/>`,
              )
              .join(""),
        });
        for (let i = 0; i < 3; i++)
          P({
            pts: strip(
              curve(
                [
                  [px - 50 + i * 50, py - 90],
                  [px - 30 + i * 50, py - 130],
                  [px - 60 + i * 50, py - 170],
                ],
                4,
              ),
              9,
              4,
            ),
            fill: "#ffffff",
            stock: "none",
            alpha: 0.8,
            lift: 1,
            jmp: 0,
            flow: true,
            anim: (t) => ({
              y: -30 * modulo(t * 0.8 + i * 0.3, 1),
              o: 1 - modulo(t * 0.8 + i * 0.3, 1),
            }),
          });
      },
    );
    sfx(M0 + 0.3, "chime", 0.35);
  }
  // ===== la nuit quand la lampe est éteinte : un grand voile sombre, puis ce qui reste visible =====
  P({
    pts: rect(-800, -700, 3600, 2300),
    fill: "#0a1026",
    stock: "none",
    alpha: 0.64,
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.3,
    show: (t) => noir(t) > 0.5,
  });
  // les yeux du nounours dans le noir : ils suivent la moustique
  for (const d of [-1, 1]) {
    const ex = BX + d * 33,
      ey = BY - 273;
    P({
      pts: oval(ex, ey, 17, 17, 14),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => noir(t) > 0.5,
      anim: (t) => ({ y: -sursaut(t) }),
    });
    P({
      pts: oval(ex, ey, 8, 8, 10),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => noir(t) > 0.5 && modulo(t, 2.3) > 0.12,
      anim: (t) => ({
        x: clamp((mq(t).x - ex) / 60, -7, 7),
        y: clamp((mq(t).y - ey) / 60, -6, 6) - sursaut(t),
      }),
    });
  }
  // ===== la moustique =====
  // où elle est, selon le moment
  function mq(t) {
    const zig = (cx, cy, a, b, w) => ({
      x: cx + a * Math.sin(t * w) + 30 * Math.sin(t * w * 2.7),
      y: cy + b * Math.sin(t * w * 1.6 + 1),
      vol: true,
    });
    if (t < G0 + 1) {
      // l'ouverture : elle tourne près de la lampe, esquive la tapette
      const k = E(t, tSwing - 0.05, tSwing + 0.15) - E(t, tSwing + 0.5, tSwing + 1.0);
      const p = zig(960, 380, 120, 60, 3.2);
      return { ...p, x: p.x + 260 * k, y: p.y - 150 * k };
    }
    if (t < P1 + 1) {
      // l'épicerie : elle se pose sur la tête de lit avec son panier ; puis, dans le noir, elle renifle
      if (t < E0 + 0.9) {
        const u = EASES.out(lin(t, E0 - 0.2, E0 + 0.9));
        return {
          x: lerp(1500, 330, u) + 30 * Math.sin(t * 9) * (1 - u),
          y: lerp(300, 396, u) - 120 * Math.sin(Math.PI * u),
          vol: u < 1,
          v: -1,
        };
      }
      if (t < C0 + 0.3) return { x: 330, y: 396, vol: false, v: -1 };
      const u = E(t, C0 + 0.3, C0 + 1.1);
      const p = zig(1100, 380, 90, 50, 3);
      return {
        x: lerp(330, p.x, u),
        y: lerp(396, p.y, u) - 80 * Math.sin(Math.PI * u),
        vol: true,
        v: 1,
      };
    }
    if (t < A1 + 1) {
      // le bruit : elle tourne autour de l'oreille
      if (t < B0) return { x: 1500, y: 260, vol: true, v: 1 };
      const u = E(t, B0, B0 + 0.8);
      return {
        x: lerp(1500, BX - 150 + 130 * Math.sin(t * 5), u),
        y: lerp(260, BY - 330 + 70 * Math.sin(t * 7.3), u),
        vol: true,
        v: 1,
      };
    }
    if (t < M0) {
      // repue, elle repart lourdement par la fenêtre
      const u = E(t, D0 + 0.4, tVa + 1.6);
      return {
        x: lerp(BX + 120, WX + WW * 0.76, u) + 16 * Math.sin(t * 6),
        y: lerp(BY - 300, WY + 220, u) + 34 * Math.sin(t * 3.4) + 60 * Math.sin(Math.PI * u),
        vol: true,
        v: -1,
        plein: true,
      };
    }
    return { x: 3000, y: 0, vol: true };
  }
  for (const v of [1, -1])
    moustique(0, 0, {
      s: 0.9,
      vers: v,
      vol: (t) => mq(t).vol,
      ventre: (t) => (mq(t).plein ? 1 : 0),
      show: (t) => (mq(t).v ?? 1) === v && t < M0,
      anim: (t) => {
        const p = mq(t);
        return { x: p.x, y: p.y, r: p.vol ? v * 8 * Math.sin(t * 9) : 0 };
      },
      more:
        v < 0
          ? (q, b) => {
              // le petit panier de courses, et sa goutte
              group(
                {
                  pivot: q(-60, -30),
                  flow: true,
                  show: (t) => t > E0 - 0.3 && t < C0 + 0.3,
                  anim: (t) => ({ r: 8 * Math.sin(t * 4) }),
                },
                () => {
                  P({
                    ...b,
                    pts: strip(curve([q(-84, -28), q(-62, -62), q(-40, -28)], 5), 5),
                    fill: "#8a5f3a",
                    stock: "none",
                    lift: 1,
                  });
                  P({
                    ...b,
                    pts: [q(-92, -30), q(-32, -30), q(-40, 8), q(-84, 8)],
                    fill: "#e2b56a",
                    stock: "kraft",
                    lift: 3,
                    extra: (w, h) =>
                      `<path d="M0 ${h * 0.4}H${w}M0 ${h * 0.7}H${w}" stroke="#b9813a" stroke-width="4"/>`,
                  });
                  P({
                    ...b,
                    pts: gouttePts(q(-62, -40)[0], q(-62, -40)[1], 10),
                    smooth: true,
                    fill: "#d9342b",
                    stock: "sugar",
                    lift: 4,
                    tin: tGoutte - 0.1,
                    from: [0, -70, 0],
                    snd: "goutte",
                  });
                },
              );
            }
          : undefined,
    });
  sfx(0.05, "moustique", 0.45);
  sfx(2.2, "moustique", 0.3);
  sfx(E0 - 0.2, "moustique", 0.3);
  sfx(B0 + 0.3, "moustique", 0.5);
  sfx(B0 + 2.2, "moustique", 0.45);
  sfx(D0 + 0.4, "moustique", 0.3);
  // les lettres du bruit
  letters("BZZZZ", 1180, 250, {
    layer: "fixed",
    size: 90,
    tin: tBruit - 0.2,
    tout: A1 - 0.1,
    jmp: 0,
  });
  label(110, 70, "ne gratte pas !", { tin: tNe - 0.2, tout: tPose - 0.35 });
  label(110, 70, "du froid : ça calme", { tin: tPose + 0.3, tout: B0 - 0.15 });
  letters("À BIENTÔT !", 700, 96, { layer: "fixed", size: 86, tin: FINZ + 0.25, tout: END + 1 });
  sfx(FINZ + 0.25, "chime", 0.35);
  // ===== la caméra =====
  S.cam = (t) =>
    t < G0 + 1
      ? camKeys([
          [0, { x: 820, y: 500, z: 1.5 }],
          [0.55, { x: 820, y: 500, z: 1.46 }, "lin"],
          [1.0, { x: 800, y: 520, z: 1.3 }, "out"],
          [tTrois - 0.1, { x: 790, y: 520, z: 1.34 }, "lin"],
          [tTrois + 0.3, { x: BX + 30, y: BY - 230, z: 2.1 }, "io"],
          [tMaxA - 0.3, { x: BX + 40, y: BY - 220, z: 2.2 }, "lin"],
          [tMaxA + 0.1, { x: 860, y: 480, z: 1.25 }, "io"],
          [G0 + 0.3, { x: 900, y: 460, z: 1.34 }, "lin"],
        ])(t)
      : t < P1 + 1
        ? camKeys([
            [E0 - 0.2, { x: 760, y: 520, z: 1.2 }],
            [tEpic, { x: 740, y: 500, z: 1.26 }, "lin"],
            [tExact, { x: 720, y: 480, z: 1.3 }, "lin"],
            [tGoutte - 0.1, { x: 330, y: 380, z: 3.0 }, "io"],
            [C0, { x: 334, y: 376, z: 3.2 }, "lin"],
            [C0 + 0.6, { x: 860, y: 500, z: 1.25 }, "io"],
            [tSent, { x: 900, y: 480, z: 1.32 }, "lin"],
            [P1 + 0.2, { x: 1000, y: 420, z: 1.6 }, "io"],
          ])(t)
        : t < A1 + 1
          ? camKeys([
              [R0 - 0.2, { x: BX + 60, y: BY - 200, z: 1.9 }],
              [tEmpire, { x: BX + 40, y: BY - 220, z: 2.1 }, "lin"],
              [tPose - 0.2, { x: BX + 30, y: BY - 220, z: 2.16 }, "lin"],
              [tPose + 0.4, { x: BX + 20, y: BY - 200, z: 1.8 }, "io"],
              [B0, { x: BX + 30, y: BY - 200, z: 1.86 }, "lin"],
              [B0 + 0.6, { x: BX + 60, y: BY - 240, z: 1.5 }, "io"],
              [A1 + 0.2, { x: BX - 20, y: BY - 280, z: 1.9 }, "lin"],
            ])(t)
          : t < M0 - 0.5
            ? camKeys([
                [D0 - 0.2, { x: 800, y: 500, z: 1.3 }],
                [tPiquee, { x: 860, y: 480, z: 1.3 }, "lin"],
                [tVa + 1.4, { x: 1300, y: 420, z: 1.7 }, "io"],
                [COUPE.EAU1 + 0.2, { x: 1340, y: 400, z: 1.8 }, "lin"],
              ])(t)
            : camKeys([
                [M0 - 0.2, { x: 800, y: 500, z: 1.34 }],
                [tBon, { x: 840, y: 500, z: 1.26 }, "lin"],
                [tMaxZ, { x: 1150, y: 520, z: 1.08 }, "io"],
                [END + 1, { x: 1180, y: 510, z: 1.14 }, "lin"],
              ])(t);
}
