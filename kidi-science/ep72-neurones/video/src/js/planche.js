/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor B : la planche du corps. Un bonhomme en papier vu de profil, avec ses fils (les nerfs), sa moelle épinière
//       et son cerveau (qui a un visage). On y revient cinq fois : le neurone de l'orteil au dos, le choc avant la douleur,
//       le réflexe, le cerveau qui décide (des yeux aux doigts), le cerveau vexé. =====
{
  const S = set(
    "B",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const SOL = 1580,
    BLEU = "#86bcd8",
    BLEU2 = "#6a9fc0",
    BLEU3 = "#5a8db0",
    FILC = "#fff0a8", // un fil au repos
    HIP = [900, 900],
    KNEE = [900, 1230],
    ANK = [900, 1525],
    SH0 = [930, 480], // l'épaule
    ELB = [930, 700],
    // --- les instants ---
    B0 = COUPE.PLANCHE,
    tNeurone = cue("b-1", "neurone"),
    tCellule = cue("b-1", "cellule"),
    tOrteil = cue("b-1", "orteil"),
    tMonte = cue("b-1", "monte"),
    tDos1 = cue("b-1", "dos"),
    tAdulte = cue("b-1", "adulte"),
    tMetre = cue("b-1", "mètre"),
    tJambe = lineStart("b-2"),
    B1 = COUPE.CABLE,
    // le choc, puis la douleur
    C0 = COUPE.CHOC,
    tSenti = cue("c-6", "senti"),
    tChoc = cue("c-6", "choc"),
    tDouleur = cue("c-6", "douleur"),
    tLent = cue("c-6", "lent"),
    C1 = COUPE.RALENTI,
    // le réflexe
    E0 = COUPE.MOELLE,
    tPasMonte = cue("e-3", "monté"),
    tDos = cue("e-3", "dos"),
    tMoelle = cue("e-3", "moelle"),
    tRenvoye = cue("e-3", "renvoyé"),
    tLeve = cue("e-3", "lève"),
    tPiedE = cue("e-3", "pied"),
    tReflexe = cue("e-3", "réflexe"),
    tTon = cue("e-3", "Ton", 1), // (le premier « ton » est dans « dans ton dos »)
    tApres = cue("e-3", "après"),
    E4 = COUPE.DOS,
    tDecide = cue("e-4", "décide"),
    tUrg = cue("e-5", "urgences"),
    E5 = COUPE.AUTRE,
    tRaidi = cue("e-5", "raidi"),
    tTombes = cue("e-5", "tombes"),
    // le cerveau décide
    R0 = COUPE.CERVEAU,
    tRapide = cue("r-1", "rapide"),
    R1 = COUPE.REGLE,
    J0 = COUPE.TRAJET,
    tImage = cue("r-4", "image"),
    tYeux = cue("r-4", "yeux"),
    tCerv = cue("r-4", "cerveau"),
    tDecideR = cue("r-4", "décide"),
    tOrdre = cue("r-4", "ordre"),
    tDoigts = cue("r-4", "doigts"),
    D0 = COUPE.DORT,
    tDort = cue("r-5", "dort"),
    tGentille = cue("f-1", "gentille"),
    D1 = COUPE.FORET;
  // --- la pose de la jambe (celle qui est près de nous) : cuisse, tibia, pied ---
  const leve = (t) =>
      kf(t, [
        [tPiedE - 0.32, 0],
        [tPiedE - 0.2, -0.07, "io"], // une petite anticipation : la jambe se tasse
        [tPiedE + 0.22, 1.1, "out"],
        [tPiedE + 0.5, 1, "io"],
      ]) * (t < R0 ? 1 : 0),
    surBrique = (t) => (t < R0 ? 1 : 0),
    TH = (t) => -24 * surBrique(t) - 38 * leve(t),
    SHN = (t) => 36 * surBrique(t) + 44 * leve(t),
    FT = (t) => -12 * surBrique(t) + 12 * leve(t);
  const rotPt = ([x, y], [px, py], deg) => {
    const a = (deg * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a),
      dx = x - px,
      dy = y - py;
    return [px + dx * c - dy * s, py + dx * s + dy * c];
  };
  // un point de la jambe (seg : 0 cuisse, 1 tibia, 2 pied), dans une pose donnée
  const legPt = (seg, p, th, sh, ft) => {
    let q = p;
    if (seg >= 2) q = rotPt(q, ANK, ft);
    if (seg >= 1) q = rotPt(q, KNEE, sh);
    return rotPt(q, HIP, th);
  };
  const BR = [-24, 36, -12]; // la pose « le pied sur la brique »
  const brq = (seg, p) => legPt(seg, p, ...BR);
  // le bras : A1 = le haut du bras, A2 = l'avant-bras ; il se tend devant pour attraper la règle
  const tendu = (t) => (t > R0 - 0.5 && t < D1 + 1 ? 1 : 0),
    A1 = (t) => 4 - 24 * tendu(t),
    A2 = (t) => -8 - 62 * tendu(t);
  const armPt = (seg, p, a1, a2) => {
    let q = p;
    if (seg >= 1) q = rotPt(q, ELB, a2);
    return rotPt(q, SH0, a1);
  };
  const pince = (t) => E(t, tDoigts + 0.25, tDoigts + 0.4); // les doigts se referment
  // ---------- le fond : une grande planche d'école, quadrillée ----------
  P({
    pts: rect(-1100, -900, 5200, 2800),
    fill: "#f1e7cf",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".28"/>`,
  });
  // la ligne du sol
  P({
    pts: rect(-1100, SOL, 5200, 900, 2, 0),
    fill: "#d8c79c",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // une toise à gauche, graduée
  P({
    pts: rect(380, 60, 70, SOL - 60, 3, 2),
    fill: "#f9f3e2",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 31 },
        (_, k) =>
          `<path d="M0 ${f1(h - k * 50)}h${k % 5 ? 22 : 40}" stroke="${INK}" stroke-width="${k % 5 ? 3 : 5}" opacity=".7"/>`,
      ).join(""),
  });
  // deux grands panneaux de papier derrière les bonshommes, tenus par du ruban adhésif
  P({
    pts: rrect(520, -20, 820, 1640, 50, 5),
    fill: "#dfeadf",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.8,
    extra: (w, h) =>
      `<circle cx="${w * 0.5}" cy="${h * 0.16}" r="${w * 0.36}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round" opacity=".8"/><circle cx="${w * 0.5}" cy="${h * 0.72}" r="${w * 0.42}" fill="#fff" opacity=".28"/>`,
  });
  P({
    pts: rrect(1960, -560, 980, 2180, 50, 5),
    fill: "#e9e2f0",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      `<circle cx="${w * 0.5}" cy="${h * 0.7}" r="${w * 0.42}" fill="#fff" opacity=".3"/>`,
  });
  tape(560, -40, -8);
  tape(1170, -44, 7);
  tape(2010, -580, -6);
  tape(2760, -584, 8);
  // les chiffres de la toise
  // quelques dessins d'école épinglés autour : un œil, une main, un éclair, une empreinte de pied
  [
    [1480, 150, "œil"],
    [1500, 520, "main"],
    [1470, 930, "éclair"],
    [1510, 1270, "pied"],
  ].forEach(([x, y, quoi], k) =>
    P({
      pts: rect(x, y, 250, 210, k + 3, 3),
      fill: "#fbf6e6",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: k % 2 ? 3 : -3,
      over: (w, h) =>
        (quoi === "éclair"
          ? `<path d="M${w * 0.56} ${h * 0.12}L${w * 0.3} ${h * 0.56}H${w * 0.48}L${w * 0.4} ${h * 0.9}L${w * 0.72} ${h * 0.42}H${w * 0.52}Z" fill="${JAUNE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
          : quoi === "pied"
            ? `<ellipse cx="${w * 0.5}" cy="${h * 0.6}" rx="${w * 0.17}" ry="${h * 0.28}" fill="#e98a8a"/>` +
              [0.3, 0.4, 0.5, 0.6, 0.69]
                .map(
                  (u, i) =>
                    `<circle cx="${w * u}" cy="${h * (0.24 - 0.05 * Math.sin((i / 4) * Math.PI))}" r="${10 - i}" fill="#e98a8a"/>`,
                )
                .join("")
            : quoi === "œil"
              ? `<path d="M${w * 0.14} ${h * 0.52}Q${w * 0.5} ${h * 0.16} ${w * 0.86} ${h * 0.52}Q${w * 0.5} ${h * 0.88} ${w * 0.14} ${h * 0.52}Z" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${w / 2}" cy="${h * 0.52}" r="${h * 0.17}" fill="#5aa3d0"/><circle cx="${w / 2}" cy="${h * 0.52}" r="${h * 0.08}" fill="${INK}"/>`
              : `<path d="M${w * 0.3} ${h * 0.86}V${h * 0.5}L${w * 0.24} ${h * 0.24}M${w * 0.38} ${h * 0.48}V${h * 0.14}M${w * 0.5} ${h * 0.48}V${h * 0.1}M${w * 0.62} ${h * 0.5}V${h * 0.16}M${w * 0.7} ${h * 0.6}L${w * 0.84} ${h * 0.4}M${w * 0.3} ${h * 0.86}H${w * 0.7}V${h * 0.5}" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".75"/>`) +
        `<circle cx="${w / 2}" cy="12" r="8" fill="${ROUGE}"/>`,
    }),
  );
  // ---------- l'adulte, plus loin sur la planche : son fil dépasse un mètre ----------
  const AX = 2420,
    AK = 1.36,
    ay = (y) => SOL - (SOL - y) * AK, // même sol, plus grand
    ax = (x) => AX + (x - 900) * AK;
  const adulte = [
    // la jambe du fond, la jambe de devant, le corps, le bras, le cou, la tête
    [rrect(ax(858), ay(880), 96 * AK, 700 * AK, 40, 4), BLEU3],
    [rrect(ax(868), ay(1540), 190 * AK, 42 * AK, 18, 3), BLEU3],
    [rrect(ax(846), ay(880), 110 * AK, 700 * AK, 44, 4), BLEU2],
    [rrect(ax(852), ay(1538), 196 * AK, 44 * AK, 18, 3), BLEU2],
    [rrect(ax(790), ay(410), 250 * AK, 520 * AK, 90, 5), BLEU2],
    [rrect(ax(884), ay(360), 84 * AK, 80 * AK, 20, 3), BLEU2],
  ];
  adulte.forEach(([pts, fill]) => P({ pts, fill, stock: "coton", lift: 4, jmp: 0 }));
  P({
    pts: oval(ax(930), ay(250), 130 * AK, 142 * AK, 26),
    smooth: true,
    fill: BLEU2,
    stock: "coton",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.76}" cy="${h * 0.45}" r="${w * 0.045}" fill="${INK}"/><path d="M${w * 0.72} ${h * 0.7}q${w * 0.08} ${h * 0.05} ${w * 0.14} ${-h * 0.02}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.44}" cy="${h * 0.42}" rx="${w * 0.33}" ry="${h * 0.27}" fill="#f2a9b8"/>`,
  });
  P({
    pts: rrect(ax(876), ay(470), 100 * AK, 440 * AK, 44, 4),
    fill: BLEU,
    stock: "coton",
    lift: 6,
    jmp: 0,
  });
  // son fil, de l'orteil au bas du dos
  const filAdulte = [
    [ax(1030), ay(1555)],
    [ax(920), ay(1530)],
    [ax(900), ay(1230)],
    [ax(900), ay(930)],
    [ax(850), ay(850)],
  ];
  fil(filAdulte, 12, FILC, { lift: 1 });
  // le mètre ruban, qui se déroule le long du fil
  const deroule = (t) => E(t, tAdulte + 0.15, tMetre + 0.1);
  P({
    pts: rect(ax(1060), ay(850), 44, SOL - ay(850) - 6, 4, 1),
    fill: "#f2b134",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [ax(1082), SOL - 6],
    flow: true,
    show: (t) => t > tAdulte + 0.1 && t < B1 + 1,
    anim: (t) => ({ sy: Math.max(0.02, deroule(t)) }),
    over: (w, h) =>
      Array.from(
        { length: 22 },
        (_, k) =>
          `<path d="M0 ${f1(h - k * (h / 21))}h${k % 5 ? 14 : 26}" stroke="${INK}" stroke-width="${k % 5 ? 3 : 5}"/>`,
      ).join(""),
  });
  // le boîtier du mètre, posé par terre
  P({
    pts: rrect(ax(1040), SOL - 76, 120, 80, 22, 4),
    fill: ROUGE,
    stock: "sugar",
    lift: 7,
    jmp: 0,
    tin: tAdulte + 0.05,
    tout: B1 + 1,
    from: [0, 60, 0],
    snd: "pop",
    over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.26}" fill="#fff6e0"/>`,
  });
  carte(1420, 500, "plus d'un mètre !", {
    layer: "hud",
    res: 1,
    fs: 66,
    rot: 3,
    tin: tMetre - 0.15,
    tout: tJambe + 0.25,
    to: [0, -60, 8],
    anim: (t) => ({ s: 1 + 0.05 * Math.max(0, wob(t, tMetre - 0.1, 3, 5)) }),
  });
  sfx(tAdulte + 0.2, "glisse", 0.2);
  // ---------- la brique sous le pied (première moitié de l'épisode) ----------
  brique(1052, SOL + 2, 120, "#e0473a", { n: 3, h: 34, lift: 3, show: (t) => t < R0 });
  // ---------- le bonhomme ----------
  const dosX = (y) => 846 - 15 * Math.sin(((y - 380) / 520) * Math.PI) + (y - 380) * 0.012,
    moelle = Array.from({ length: 14 }, (_, k) => [dosX(380 + k * 38), 380 + k * 38]);
  // tout le corps tangue un peu quand le pied se lève, puis l'autre jambe le rattrape
  const tangue = (t) =>
    t > E0 - 1 && t < R0
      ? -3.5 * E(t, tPiedE, tPiedE + 0.5) * (1 - E(t, tRaidi - 0.1, tRaidi + 0.3)) +
        1.5 * wob(t, tRaidi + 0.1, 2.5, 3)
      : 0;
  group({ pivot: [930, SOL], flow: true, anim: (t) => ({ r: tangue(t) }) }, () => {
    // --- la jambe du fond (plus sombre) : elle reste par terre, et se raidit ---
    const raidi = (t) => E(t, tRaidi - 0.1, tRaidi + 0.2) * (t < R0 ? 1 : 0);
    group({ pivot: HIP, anim: (t) => ({ r: 5 - 5 * raidi(t) }) }, () => {
      P({
        pts: rrect(852, 880, 100, 372, 44, 4),
        fill: BLEU3,
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(862, 1210, 82, 340, 36, 4),
        fill: BLEU3,
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rrect(866, 1530, 190, 50, 20, 3),
        fill: BLEU3,
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
      // son muscle, qui gonfle quand elle se raidit
      P({
        pts: oval(930, 1070, 30, 120, 18),
        smooth: true,
        fill: "#e98a8a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        flow: true,
        show: (t) => t > E5 - 0.2 && t < R0,
        anim: (t) => ({
          sx: 0.6 + 0.9 * raidi(t) + 0.2 * Math.sin(t * 9) * raidi(t),
          a: E(t, E5, E5 + 0.3),
        }),
      });
    });
    // --- le corps : le dos est à gauche, le ventre à droite ---
    P({
      pts: [
        [820, 440],
        [870, 404],
        [960, 404],
        [1024, 450],
        [1040, 640],
        [1020, 860],
        [980, 950],
        [850, 950],
        [806, 860],
        [800, 600],
      ],
      smooth: true,
      fill: BLEU,
      stock: "coton",
      lift: 5,
      jmp: 0,
    });
    P({ pts: rrect(888, 362, 80, 80, 20, 3), fill: BLEU, stock: "coton", lift: 4, jmp: 0 });
    // --- la colonne : des vertèbres, et au milieu la moelle épinière ---
    for (let k = 0; k < 13; k++) {
      const y = 396 + k * 38;
      P({
        pts: rrect(dosX(y) - 23, y - 15, 46, 30, 9, 3),
        fill: "#f6efe0",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        rot: -4 + k * 0.6,
      });
    }
    fil(moelle, 13, FILC, { lift: 1, brut: true });
    // --- la tête, et dedans : le cerveau ---
    P({
      pts: [
        [800, 250],
        [820, 160],
        [900, 112],
        [990, 120],
        [1050, 180],
        [1062, 250],
        [1090, 285],
        [1058, 300],
        [1050, 350],
        [990, 392],
        [890, 392],
        [822, 340],
      ],
      smooth: true,
      fill: BLEU,
      stock: "coton",
      lift: 6,
      jmp: 0,
      over: (w, h) =>
        // l'œil et la bouche du bonhomme (de profil)
        `<circle cx="${w * 0.8}" cy="${h * 0.44}" r="13" fill="#fff"/><circle cx="${w * 0.815}" cy="${h * 0.44}" r="6.5" fill="${INK}"/><path d="M${w * 0.75} ${h * 0.76}q${w * 0.06} ${h * 0.05} ${w * 0.11} ${-h * 0.01}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    });
    // le fil de l'œil vers l'arrière du cerveau
    fil(nerfOeilPts(), 8, FILC, { lift: 1 });
    // le cerveau
    const CVX = 912,
      CVY = 226;
    group(
      {
        pivot: [CVX, CVY + 60],
        flow: true,
        anim: (t) => ({
          s:
            1 +
            0.06 * Math.max(0, wob(t, tChoc + 0.12, 3, 5)) +
            0.1 * Math.max(0, wob(t, tLent + 0.25, 3, 4)) +
            0.08 * Math.max(0, wob(t, tApres + 0.2, 3, 5)) +
            0.06 * Math.max(0, wob(t, tDecideR + 0.3, 3, 5)) +
            0.015 * Math.sin(t * 2.4),
          r:
            5 *
              Math.sin(t * 7) *
              E(t, tDecide - 0.3, tDecide) *
              (1 - E(t, tUrg - 0.2, tUrg + 0.2)) +
            4 * Math.sin(t * 5) * E(t, tDort - 0.2, tDort) * (1 - E(t, tGentille - 0.3, tGentille)),
        }),
      },
      () => {
        P({
          pts: blob(CVX, CVY, 112, 88, 14, 5, 0.1),
          smooth: true,
          fill: "#f2a9b8",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.2} ${h * 0.34}q${w * 0.12} ${-h * 0.14} ${w * 0.22} 0q${w * 0.1} ${h * 0.12} ${w * 0.2} ${-h * 0.04}M${w * 0.12} ${h * 0.6}q${w * 0.1} ${h * 0.12} ${w * 0.2} 0M${w * 0.62} ${h * 0.2}q${w * 0.14} ${h * 0.02} ${w * 0.2} ${h * 0.16}M${w * 0.7} ${h * 0.78}q${w * 0.1} ${-h * 0.02} ${w * 0.16} ${-h * 0.14}M${w * 0.36} ${h * 0.86}q${w * 0.1} ${-h * 0.08} ${w * 0.2} 0" stroke="#d9728a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`,
        });
        // le petit cervelet, en bas à l'arrière
        P({
          pts: oval(CVX - 62, CVY + 78, 40, 28, 14),
          smooth: true,
          fill: "#e98fa3",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          extra: dots("p-raies", 0.35),
        });
        // son visage : 0 content | 1 surpris | 2 vexé | 3 fier | 4 il réfléchit | 5 tout triste
        const visage = (t) =>
          t < C0 - 1
            ? 0
            : t < tChoc + 0.1
              ? 0
              : t < tChoc + 1.1
                ? 1
                : t < tLent + 0.22
                  ? 4
                  : t < C1 + 1
                    ? 1
                    : t < tApres + 0.15
                      ? 0
                      : t < E4
                        ? 1
                        : t < tUrg - 0.1
                          ? 2
                          : t < R0
                            ? 0
                            : t < R1 + 1
                              ? 3
                              : t < tDecideR - 0.25
                                ? 0
                                : t < tDecideR + 0.35
                                  ? 4
                                  : t < D0
                                    ? 3
                                    : t < tGentille - 0.25
                                      ? 2
                                      : 5;
        const yeux = (dx, dy, r = 8) =>
            `<circle cx="${CVX + 22 - 24}" cy="${CVY - 6}" r="13" fill="#fff"/><circle cx="${CVX + 22 + 24}" cy="${CVY - 6}" r="13" fill="#fff"/><circle cx="${CVX + 22 - 24 + dx}" cy="${CVY - 6 + dy}" r="${r}" fill="${INK}"/><circle cx="${CVX + 22 + 24 + dx}" cy="${CVY - 6 + dy}" r="${r}" fill="${INK}"/>`,
          bouche = (d) =>
            `<path d="${d}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
          MX = CVX + 22,
          MY = CVY + 28;
        const FACES = [
          yeux(2, 1) + bouche(`M${MX - 16} ${MY}q16 14 32 0`),
          yeux(0, 0, 5) + `<ellipse cx="${MX}" cy="${MY + 4}" rx="9" ry="11" fill="#7a1f2a"/>`,
          yeux(2, 2) +
            `<path d="M${MX - 44} ${CVY - 28}l28 10M${MX + 44} ${CVY - 28}l-28 10" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` +
            bouche(`M${MX - 16} ${MY + 8}q16 -12 32 0`),
          yeux(2, 0) +
            `<path d="M${MX - 44} ${CVY - 34}l28 9M${MX + 44} ${CVY - 34}l-28 9" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
            `<path d="M${MX - 20} ${MY - 2}q20 22 40 0Z" fill="#7a1f2a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
          yeux(4, -6) + bouche(`M${MX - 8} ${MY + 4}q10 -2 18 -8`),
          yeux(0, 3, 9) +
            `<path d="M${MX - 44} ${CVY - 22}l26 -10M${MX + 44} ${CVY - 22}l-26 -10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
            bouche(`M${MX - 12} ${MY + 10}q12 -10 24 0`) +
            `<circle cx="${MX - 30}" cy="${CVY - 2}" r="3.5" fill="#fff"/><circle cx="${MX + 18}" cy="${CVY - 2}" r="3.5" fill="#fff"/>`,
        ];
        FACES.forEach((f, k) =>
          P({
            pts: rect(CVX - 50, CVY - 40, 150, 100),
            fill: "none",
            stock: "none",
            lift: 0,
            jmp: 0,
            rim: false,
            shade: 0,
            show: (t) => visage(t) === k,
            free: f,
          }),
        );
        // ses deux petits bras : croisés quand il est vexé, levés quand il est fier
        for (const d of [-1, 1])
          P({
            pts: rrect(CVX + 22 + d * 96 - 11, CVY + 16, 22, 66, 11, 3),
            fill: "#e98fa3",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            pivot: [CVX + 22 + d * 96, CVY + 22],
            flow: true,
            show: (t) => t > E4 - 0.2,
            anim: (t) => {
              const v = visage(t);
              return {
                r:
                  v === 2
                    ? d * 62
                    : v === 3
                      ? -d * (150 + 12 * Math.sin(t * 8))
                      : v === 5
                        ? d * 8
                        : -d * 18,
              };
            },
          });
      },
    );
    // --- la jambe près de nous : cuisse → tibia → pied, avec le fil dedans ---
    group({ pivot: HIP, anim: (t) => ({ r: TH(t) }) }, () => {
      P({
        pts: rrect(846, 876, 112, 380, 48, 4),
        fill: BLEU,
        stock: "coton",
        lift: 5,
        jmp: 0,
      });
      // le muscle de la cuisse : il se contracte quand l'ordre arrive
      P({
        pts: oval(926, 1060, 24, 110, 18),
        smooth: true,
        fill: "#e98a8a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        show: (t) => t > E0 - 0.2 && t < R0,
        anim: (t) => ({
          sx: 0.7 + 1.0 * E(t, tPiedE - 0.2, tPiedE) + 0.25 * Math.max(0, wob(t, tPiedE, 4, 5)),
          sy: 1 - 0.14 * E(t, tPiedE - 0.2, tPiedE),
        }),
      });
      fil(
        [
          [900, 1232],
          [888, 1060],
          [884, 900],
        ],
        11,
        FILC,
        { lift: 1 },
      );
      group({ pivot: KNEE, anim: (t) => ({ r: SHN(t) }) }, () => {
        P({
          pts: rrect(856, 1196, 90, 356, 40, 4),
          fill: BLEU,
          stock: "coton",
          lift: 5,
          jmp: 0,
        });
        fil(
          [
            [898, 1526],
            [902, 1380],
            [900, 1232],
          ],
          11,
          FILC,
          { lift: 1 },
        );
        P({
          pts: oval(900, 1230, 40, 40, 16),
          smooth: true,
          fill: BLEU2,
          stock: "coton",
          lift: 6,
          jmp: 0,
        });
        group({ pivot: ANK, anim: (t) => ({ r: FT(t) }) }, () => {
          P({
            pts: [
              [858, 1500],
              [940, 1500],
              [1000, 1540],
              [1060, 1548],
              [1078, 1566],
              [1064, 1580],
              [866, 1580],
              [852, 1552],
            ],
            smooth: true,
            fill: BLEU,
            stock: "coton",
            lift: 5,
            jmp: 0,
          });
          fil(
            [
              [1050, 1562],
              [980, 1548],
              [920, 1536],
              [898, 1526],
            ],
            11,
            FILC,
            { lift: 1 },
          );
        });
      });
    });
    // le fil entre la hanche et la moelle
    fil(
      [
        [884, 902],
        [866, 880],
        [852, 846],
      ],
      11,
      FILC,
      { lift: 1 },
    );
    // --- le bras près de nous ---
    group({ pivot: SH0, anim: (t) => ({ r: A1(t) }) }, () => {
      P({
        pts: rrect(884, 446, 92, 284, 42, 4),
        fill: BLEU2,
        stock: "coton",
        lift: 7,
        jmp: 0,
      });
      fil(
        [
          [930, 470],
          [932, 600],
          [930, 700],
        ],
        9,
        FILC,
        { lift: 1 },
      );
      group({ pivot: ELB, anim: (t) => ({ r: A2(t) }) }, () => {
        P({
          pts: rrect(892, 672, 76, 240, 34, 4),
          fill: BLEU2,
          stock: "coton",
          lift: 7,
          jmp: 0,
        });
        fil(
          [
            [930, 700],
            [930, 820],
            [930, 916],
          ],
          9,
          FILC,
          { lift: 1 },
        );
        // la main : la paume, le pouce et l'index (ils pincent)
        P({
          pts: oval(930, 918, 40, 36, 16),
          smooth: true,
          fill: BLEU2,
          stock: "coton",
          lift: 8,
          jmp: 0,
        });
        for (const d of [-1, 1])
          P({
            pts: rrect(930 + d * 30 - 11, 930, 22, 62, 11, 3),
            fill: BLEU2,
            stock: "coton",
            lift: 8,
            jmp: 0,
            pivot: [930 + d * 30, 936],
            flow: true,
            anim: (t) => ({ r: d * (16 - 26 * pince(t)) * tendu(t) }),
          });
      });
    });
  });
  // ---------- la règle (« des yeux aux doigts ») : elle tombe au ralenti entre les doigts tendus ----------
  const MAIN = armPt(1, [930, 960], -20, -70), // le bout des doigts, bras tendu
    chute = (t) => 252 * lin(t, J0 + 0.3, tDoigts + 0.3);
  P({
    pts: rect(MAIN[0] - 30, MAIN[1] - 404, 60, 420, 3, 1),
    fill: "#f6d77a",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    flow: true,
    show: (t) => t > J0 - 0.5 && t < D1 + 1,
    anim: (t) => ({ y: chute(t) + 5 * wob(t, tDoigts + 0.3, 5, 6) }),
    over: (w, h) =>
      Array.from(
        { length: 32 },
        (_, k) =>
          `<path d="M0 ${f1(h - 16 - k * 12.6)}h${k % 5 ? 16 : 28}" stroke="${INK}" stroke-width="${k % 5 ? 2.5 : 4}"/>` +
          (k % 10 === 0
            ? `<text x="${w - 6}" y="${f1(h - 16 - k * 12.6 + 9)}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="24" fill="${INK}">${k}</text>`
            : ""),
      ).join(""),
  });
  // ---------- les trajets des étincelles ----------
  const PIED = [
      brq(2, [1050, 1562]),
      brq(2, [980, 1548]),
      brq(2, [898, 1526]),
      brq(1, [902, 1380]),
      brq(1, [900, 1232]),
      brq(0, [888, 1060]),
      brq(0, [884, 900]),
      [866, 880],
      [852, 846],
    ],
    MONTE = moelle
      .slice(0, 13)
      .reverse()
      .concat([
        [872, 350],
        [900, 300],
      ]),
    versDos = chemin(PIED, 6),
    versTete = chemin(MONTE, 4),
    toutLeTrajet = chemin(PIED.concat(MONTE), 5),
    // l'ordre : de la moelle au muscle de la cuisse
    ordre = chemin([[852, 846], [880, 884], brq(0, [906, 960]), brq(0, [926, 1050])], 6),
    // l'ordre pour l'autre jambe
    ordre2 = chemin(
      [
        [852, 846],
        [884, 900],
        [922, 1000],
        [930, 1070],
      ],
      6,
    ),
    // des yeux à l'arrière du cerveau
    vue = chemin(nerfOeilPts(), 6),
    // du cerveau aux doigts
    brasT = [
      [900, 300],
      [872, 350],
      [852, 430],
      [880, 462],
      armPt(0, [930, 470], -20, -70),
      armPt(0, [932, 600], -20, -70),
      armPt(0, [930, 700], -20, -70),
      armPt(1, [930, 820], -20, -70),
      armPt(1, [930, 916], -20, -70),
    ],
    versDoigts = chemin(brasT, 6);
  function nerfOeilPts() {
    return [
      [1024, 236],
      [990, 262],
      [930, 300],
      [860, 292],
      [832, 262],
    ];
  }
  fil(
    [
      [852, 430],
      [880, 462],
      [926, 474],
    ],
    9,
    FILC,
    { lift: 1 },
  );
  const course =
    (f, t0, t1, ease = "io") =>
    (t) => {
      if (t < t0 || t > t1 + 0.12) return null;
      const p = f(EASES[ease](lin(t, t0, t1)));
      return [p[0], p[1]];
    };
  // b-1 : le signal monte lentement de l'orteil au dos (la caméra le suit)
  const montee1 = course(versDos, tOrteil - 0.3, tDos1 + 0.1, "io");
  etincelle(montee1, { r: 24 });
  sfx(tOrteil - 0.3, "zap", 0.22);
  // « toute en longueur, comme un fil » : tout le fil s'illumine
  P({
    pts: strip(curve(PIED, 6), 30),
    fill: JAUNE,
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    alpha: 0.6,
    flow: true,
    show: (t) => (t > tCellule - 0.1 && t < tOrteil - 0.35) || (t > tJambe && t < B1 + 0.5),
    anim: (t) => ({ a: 0.45 + 0.55 * Math.abs(Math.sin(t * 4)) }),
  });
  label(1150, 150, "un neurone", { tin: tNeurone - 0.15, tout: tCellule + 0.9 });
  // b-1/b-2 : puis des signaux passent en boucle, pour qu'on voie tout le fil
  for (let k = 0; k < 5; k++)
    etincelle(course(versDos, tDos1 + 0.9 + k * 1.15, tDos1 + 1.6 + k * 1.15, "lin"), { r: 20 });
  // c-6 : le choc (bleu, rapide) et la douleur (rouge, lente) partent ensemble du pied
  const tDepart = tChoc - 0.55;
  etincelle(course(toutLeTrajet, tDepart, tChoc + 0.1, "lin"), {
    r: 26,
    col: "#8fd0ff",
    halo: "#bfe6ff",
    coeur: "#f2fbff",
  });
  etincelle(course(toutLeTrajet, tDepart, tLent + 0.22, "lin"), {
    r: 24,
    col: "#ff7a6a",
    halo: "#ffb0a0",
    coeur: "#fff0ea",
  });
  sfx(tDepart, "zap", 0.25);
  sfx(tChoc + 0.1, "tic", 0.3);
  sfx(tLent + 0.22, "pop-gros", 0.3);
  carte(470, 240, "le choc !", {
    layer: "hud",
    res: 1,
    fs: 64,
    fill: "#dff1ff",
    tin: tChoc + 0.1,
    tout: tDouleur - 0.5,
    to: [0, -50, 8],
  });
  carte(480, 240, "… et aïe !", {
    layer: "hud",
    res: 1,
    fs: 64,
    fill: "#ffe0d8",
    tin: tLent + 0.25,
    tout: C1 + 0.5,
    to: [0, -50, 8],
  });
  aie(1050, SOL - 60, tDepart, { n: 5, R: 130, r: 20 });
  // e-3 : le réflexe. Le signal monte au dos ; la moelle renvoie l'ordre ; le pied se lève ; le cerveau l'apprend après
  const tArrive = tDos - 0.1;
  etincelle(course(versDos, tPasMonte - 0.5, tArrive, "lin"), { r: 24 });
  etincelle(course(ordre, tRenvoye, tPiedE - 0.1, "io"), {
    r: 22,
    col: "#ff9a3a",
    halo: "#ffcf8a",
    coeur: "#fff3dc",
  });
  etincelle(course(versTete, tArrive + 0.2, tApres + 0.15, "lin"), { r: 20 });
  sfx(tArrive, "tic", 0.3);
  sfx(tRenvoye, "zap", 0.25);
  sfx(tPiedE - 0.1, "boing", 0.3);
  sfx(tApres + 0.15, "tic", 0.3);
  // le relais dans la moelle : il s'allume quand le signal arrive
  lueur(852, 846, 90, 90, "#fff09a", {
    a: 0.9,
    flow: true,
    show: (t) => t > tArrive - 0.05 && t < tReflexe + 1,
    anim: (t) => ({ s: 0.7 + 0.5 * Math.abs(Math.sin(t * 6)) }),
  });
  carte(1210, 880, "LÈVE LE PIED !", {
    fs: 58,
    fill: "#ffe6c2",
    rot: -4,
    tin: tLeve - 0.1,
    tout: tReflexe - 0.35,
    to: [0, -50, 8],
    anim: (t) => ({ s: 1 + 0.06 * Math.abs(Math.sin(t * 8)) }),
  });
  label(1180, 150, "la moelle épinière", { tin: tMoelle - 0.15, tout: tLeve - 0.3 });
  label(1260, 150, "un réflexe", { tin: tReflexe - 0.15, tout: tTon + 0.2 });
  signe(1090, 150, "!", { tin: tApres + 0.2, tout: E4 + 0.6, r: 46 });
  // e-5 : l'ordre pour l'autre jambe
  etincelle(course(ordre2, tRaidi - 0.45, tRaidi, "io"), {
    r: 22,
    col: "#ff9a3a",
    halo: "#ffcf8a",
    coeur: "#fff3dc",
  });
  sfx(tRaidi - 0.4, "zap", 0.22);
  // un gyrophare (« seulement pour les urgences »), posé sur la tête du bonhomme
  group(
    {
      pivot: [930, 110],
      flow: true,
      show: (t) => t > tUrg - 0.45 && t < E5 - 0.05,
      anim: (t) => ({
        sy: kf(t, [
          [tUrg - 0.45, 0.02],
          [tUrg - 0.2, 1.15, "out"],
          [tUrg - 0.05, 1, "io"],
        ]),
      }),
    },
    () => {
      P({
        pts: [
          [896, 110],
          [898, 60],
          [930, 36],
          [962, 60],
          [964, 110],
        ],
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
      P({ pts: rrect(884, 100, 92, 22, 8, 2), fill: "#3a3a44", stock: "sugar", lift: 6, jmp: 0 });
      lueur(930, 70, 190, 150, "#ff6a5a", {
        a: 0.85,
        flow: true,
        anim: (t) => ({ s: 0.5 + 0.7 * Math.abs(Math.sin(t * 9)) }),
      });
    },
  );
  sfx(tUrg - 0.4, "sonnette", 0.18);
  // deux petites flèches de part et d'autre de la jambe qui tient bon
  for (const d of [-1, 1])
    P({
      pts: arrowPts(930 - d * 220, 1250, 110, d > 0 ? 0 : 180, 26),
      fill: "#3a9d6e",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tRaidi + 0.1,
      tout: R0 - 0.1,
      from: [-60 * d, 0, 0],
      snd: d > 0 ? "pop" : false,
      flow: true,
      anim: (t) => ({ x: d * 10 * Math.abs(Math.sin(t * 5)) }),
    });
  // r-4 : des yeux au cerveau, le cerveau décide, l'ordre descend jusqu'aux doigts
  etincelle(course(vue, tYeux - 0.5, tCerv + 0.1, "io"), {
    r: 18,
    col: "#8fd0ff",
    halo: "#bfe6ff",
    coeur: "#f2fbff",
  });
  etincelle(course(versDoigts, tOrdre - 0.2, tDoigts + 0.25, "io"), {
    r: 20,
    col: "#ff9a3a",
    halo: "#ffcf8a",
    coeur: "#fff3dc",
  });
  sfx(tYeux - 0.5, "zap", 0.2);
  sfx(tOrdre - 0.2, "zap", 0.22);
  sfx(tDoigts + 0.3, "tic", 0.34);
  // le « OK » du cerveau
  carte(1140, 150, "OK !", {
    fs: 64,
    fill: "#dff5d8",
    rot: 5,
    tin: tDecideR + 0.3,
    tout: tOrdre + 0.5,
    to: [0, -50, 8],
  });
  // le chrono : il court de 0 à 20 centièmes de seconde pendant le trajet
  const chrono = (t) => Math.round(20 * lin(t, tYeux - 0.5, tDoigts + 0.3));
  P({
    layer: "hud",
    pts: rrect(110, 800, 420, 170, 30, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: J0 + 0.2,
    tout: D0 - 0.05,
    from: [-80, 0, -6],
    over: (w, h) =>
      `<text x="${w * 0.2}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="#fff6e0">0,</text><text x="${w * 0.84}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="74" fill="#fff6e0">s</text>`,
  });
  compteur(266, 822, 2, chrono, {
    layer: "hud",
    w: 76,
    h: 124,
    fill: "#fff6e0",
    jmp: 0,
    g: { tin: J0 + 0.25, tout: D0 - 0.05, res: 1 },
  });
  // ---------- la caméra ----------
  const camB = camKeys([
    // b-1 : le pied sur la brique, puis on suit le signal le long de la jambe
    [B0 - 0.3, { x: 1030, y: 1420, z: 2.3 }],
    [tNeurone + 0.4, { x: 1040, y: 1410, z: 2.5 }, "lin"],
    [tCellule + 1.1, { x: 1000, y: 1180, z: 0.96 }, "io"],
    [tOrteil - 0.6, { x: 1005, y: 1190, z: 1.0 }, "lin"],
    [tOrteil - 0.1, { x: 1040, y: 1420, z: 1.8 }, "io"],
    [tDos1 + 0.2, { x: 930, y: 840, z: 1.9 }, "lin"],
    [tAdulte - 0.3, { x: 940, y: 840, z: 2.0 }, "lin"],
    // l'adulte et son mètre ruban
    [tAdulte + 0.5, { x: 1760, y: 560, z: 0.49 }, "io"],
    [tMetre, { x: 1960, y: 580, z: 0.5 }, "io"],
    [tJambe, { x: 2000, y: 590, z: 0.52 }, "lin"],
    // b-2 : « un fil d'un mètre dans ma jambe ? »
    [tJambe + 0.5, { x: 1000, y: 1180, z: 1.15 }, "io"],
    [B1 + 0.3, { x: 1010, y: 1160, z: 1.24 }, "lin"],
    // c-6 : les deux signaux partent du pied ; on recule pour voir tout le corps
    [C0 - 0.3, { x: 1040, y: 1420, z: 2.0 }, "hold"],
    [tDepart, { x: 1040, y: 1410, z: 2.1 }, "lin"],
    [tChoc + 0.1, { x: 1060, y: 830, z: 0.7 }, "io"],
    [tDouleur - 0.3, { x: 1060, y: 820, z: 0.72 }, "lin"],
    [tLent - 0.4, { x: 1010, y: 420, z: 1.45 }, "io"],
    [C1 + 0.3, { x: 1010, y: 400, z: 1.55 }, "lin"],
    // e-3 : le réflexe
    [E0 - 0.3, { x: 1040, y: 1400, z: 1.9 }, "hold"],
    [tPasMonte - 0.4, { x: 1040, y: 1390, z: 2.0 }, "lin"],
    [tArrive + 0.1, { x: 960, y: 860, z: 2.2 }, "io"],
    [tRenvoye, { x: 950, y: 850, z: 2.4 }, "lin"],
    [tLeve + 0.1, { x: 1040, y: 1140, z: 1.05 }, "io"],
    [tReflexe - 0.1, { x: 1060, y: 1130, z: 1.1 }, "lin"],
    [tTon, { x: 1060, y: 1120, z: 1.12 }, "lin"],
    [tApres + 0.1, { x: 1000, y: 330, z: 2.0 }, "io"],
    [E4 - 0.02, { x: 1000, y: 320, z: 2.1 }, "lin"],
    // e-4 : le cerveau vexé, de très près
    [E4, { x: 950, y: 240, z: 3.3 }, "hold"],
    [tUrg - 0.7, { x: 950, y: 240, z: 3.5 }, "lin"],
    [tUrg - 0.25, { x: 950, y: 200, z: 2.6 }, "io"],
    [E5 - 0.02, { x: 950, y: 200, z: 2.7 }, "lin"],
    // e-5 : l'autre jambe
    [E5, { x: 1010, y: 1120, z: 1.2 }, "hold"],
    [R0 - 0.02, { x: 1010, y: 1160, z: 1.34 }, "lin"],
    // r-1 : le cerveau, fier
    [R0, { x: 950, y: 250, z: 3.0 }, "hold"],
    [R1 + 0.3, { x: 950, y: 250, z: 3.4 }, "lin"],
    // r-4 : des yeux au cerveau, puis jusqu'aux doigts
    [J0 - 0.3, { x: 1030, y: 380, z: 1.75 }, "hold"],
    [tYeux - 0.5, { x: 1030, y: 370, z: 1.85 }, "lin"],
    [tCerv + 0.2, { x: 960, y: 260, z: 2.5 }, "io"],
    [tOrdre - 0.2, { x: 960, y: 260, z: 2.6 }, "lin"],
    [tDoigts + 0.3, { x: 1130, y: 620, z: 1.5 }, "io"],
    [D0 - 0.02, { x: 1140, y: 630, z: 1.56 }, "lin"],
    // r-5 : « il dort, mon cerveau ! »
    [D0, { x: 950, y: 245, z: 3.1 }, "hold"],
    [D1 + 0.3, { x: 950, y: 245, z: 3.6 }, "lin"],
  ]);
  // pendant la montée du signal (b-1), la caméra le suit
  S.cam = (t) => {
    const c = camB(t);
    if (t < tOrteil - 0.3 || t > tAdulte - 0.3) return c;
    const p = versDos(EASES.io(lin(t, tOrteil - 0.3, tDos1 + 0.1))),
      w = E(t, tOrteil - 0.3, tOrteil + 0.1) * (1 - E(t, tAdulte - 0.7, tAdulte - 0.3));
    return { x: lerp(c.x, p[0] + 60, w), y: lerp(c.y, p[1] - 20, w), z: c.z };
  };
  S.jump = jumpAt([
    [tPiedE, 0.5],
    [tLent + 0.22, 0.4],
  ]);
  S.ones = (t) =>
    (t > tDepart - 0.1 && t < tChoc + 0.4) ||
    (t > tPasMonte - 0.5 && t < tArrive + 0.2) ||
    (t > tRenvoye - 0.1 && t < tPiedE + 0.7) ||
    (t > tRaidi - 0.5 && t < tRaidi + 0.5) ||
    (t > tYeux - 0.5 && t < tCerv + 0.2) ||
    (t > tOrdre - 0.2 && t < tDoigts + 0.6);
}
