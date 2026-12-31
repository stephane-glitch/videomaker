/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor C : le poste de commande, tout en bas du cerveau (le centre de l'éternuement).
//       À gauche, le tableau des sonnettes (le fil du nez) et l'écran de l'œil (le fil des yeux).
//       Au milieu, le pupitre : un écran, un gros bouton rouge, un opérateur.
//       À droite, les trois sorties branchées sur le même bouton : les paupières, la gorge, les poumons. =====
{
  const S = set(
    "C",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const PT = COUPE.POSTE,
    tCentre = cue("b-7", "centre"),
    tMessage = cue("b-7", "message"),
    BR = COUPE.BRIQUE,
    RF = COUPE.REFLEXE,
    tReflexe = cue("b-9", "réflexe"),
    PR1 = cue("b-9", "agit"), // il appuie sans demander
    QU = COUPE.QUOI,
    tLance = cue("c-2", "lance"),
    TS = COUPE.TROIS,
    FI = COUPE.FILS,
    PR2 = cue("c-8", "branchés") + 0.1, // la démonstration : un bouton, trois effets
    tRisquent = cue("c-8", "risquent"),
    CO = COUPE.COURSE,
    DF = COUPE.DEUXFILS,
    tYeux = cue("e-2", "yeux"),
    tNez = cue("e-2", "nez"),
    tPres = cue("e-2", "près", 1),
    tLumiere = cue("e-2", "lumière"),
    tTrompe = cue("e-2", "trompe"),
    NU = COUPE.NUIT,
    RP = COUPE.REPOS,
    RV = COUPE.REVEIL,
    // les sonneries du tableau
    R1 = PT + 1.0,
    R3 = tTrompe - 0.35,
    PR3 = R3 + 0.4,
    R4 = RP + 1.4, // la nuit : ça sonne, personne ne répond
    SONNE = [R1, R1 + 3.6, R3],
    PRESSE = [PR1, PR2, PR3],
    nuit = (t) => t >= RP && t < RV,
    presse = (t) =>
      PRESSE.reduce(
        (m, p) =>
          Math.max(
            m,
            t > p - 0.18 && t < p + 0.5
              ? t < p
                ? E(t, p - 0.18, p)
                : 1 - E(t, p + 0.25, p + 0.5)
              : 0,
          ),
        0,
      ),
    alerte = (t) =>
      SONNE.some((r) => t > r && t < r + 1.6) || PRESSE.some((p) => t > p && t < p + 1.2),
    MUR = "#46557a",
    BX = 960, // le bouton
    BY = 650,
    OPX = 1285, // l'opérateur (debout derrière le pupitre)
    OPY = 566;
  // ---------- la salle ----------
  P({
    layer: "sky",
    pts: rect(-2400, -1200, 6400, 3400),
    fill: MUR,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 9; k++)
    P({
      pts: rect(-1000 + k * 420, -400, 14, 1300, 2, 1),
      fill: "#3c4a6c",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
    });
  P({
    pts: rect(-2400, 880, 6400, 900, 3, 2),
    fill: "#313d5a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  // un hublot (on y voit la nuit ou le jour)
  P({
    pts: oval(1500, 90, 110, 110, 22),
    smooth: true,
    fill: "#c9ccd0",
    stock: "fine",
    lift: 4,
    jmp: 0,
  });
  for (const n of [0, 1])
    P({
      pts: oval(1500, 90, 88, 88, 22),
      smooth: true,
      fill: n ? "#1f2a50" : "#bfe6ff",
      stock: "none",
      lift: 0,
      jmp: 0,
      show: (t) => nuit(t) === !!n,
    });
  // ---------- à gauche : les deux fils qui arrivent ----------
  const FILNEZ = [
      [-1300, 325],
      [110, 325],
    ],
    FILYEUX = curve(
      [
        [-1300, 560],
        [-420, 560],
        [-260, 420],
        [-60, 420],
        [40, 535],
        [110, 535],
      ],
      8,
    );
  P({ pts: strip(FILNEZ, 16), fill: NERF, stock: "none", lift: 2, jmp: 0 });
  P({ pts: strip(FILYEUX, 16), fill: "#8fd3ff", stock: "none", lift: 2, jmp: 0 });
  // le tableau des sonnettes (le nez)
  P({ pts: rrect(110, 220, 470, 210, 18, 3), fill: "#f1e6c8", stock: "sugar", lift: 5, jmp: 0 });
  P({ pts: rect(140, 250, 410, 14, 2, 1), fill: "#8a5a34", stock: "kraft", lift: 2, jmp: 0 });
  for (let k = 0; k < 5; k++) {
    const x = 190 + k * 78,
      y = 262;
    group(
      {
        pivot: [x, y],
        flow: true,
        anim: (t) => ({
          r:
            SONNE.reduce((s, r) => s + 30 * wob(t, r + k * 0.05, 5, 1.6), 0) +
            9 * wob(t, R4 + k * 0.05, 4, 1.4),
        }),
      },
      () => {
        P({
          pts: [
            [x - 9, y],
            [x + 9, y],
            [x + 18, y + 22],
            [x + 22, y + 54],
            [x + 34, y + 76],
            [x - 34, y + 76],
            [x - 22, y + 54],
            [x - 18, y + 22],
          ],
          fill: "#f2c230",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: oval(x, y + 84, 9, 9, 8),
          smooth: true,
          fill: "#b9861a",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
      },
    );
  }
  // l'écran de l'œil (la ligne des yeux)
  P({ pts: rrect(110, 460, 260, 170, 18, 3), fill: "#1f2a44", stock: "sugar", lift: 5, jmp: 0 });
  P({
    pts: oval(240, 545, 86, 50, 18),
    smooth: true,
    fill: "#fff",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [240, 545],
    flow: true,
    anim: (t) => ({ sy: t > tLumiere + 0.9 && t < tLumiere + 2.4 ? 0.2 : 1 }),
  });
  P({
    pts: oval(240, 545, 26, 26, 12),
    smooth: true,
    fill: "#2f6f8f",
    stock: "none",
    lift: 0,
    jmp: 0,
    show: (t) => !(t > tLumiere + 0.9 && t < tLumiere + 2.4),
  });
  // ---------- au milieu : l'écran, le pupitre, le bouton ----------
  P({ pts: rrect(740, 230, 440, 270, 22, 3), fill: "#232d48", stock: "sugar", lift: 6, jmp: 0 });
  const ecran = (svg, show) =>
    P({
      pts: rect(760, 250, 400, 230),
      fill: "#17203a",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show,
      free: svg,
    });
  // par défaut : un nez et une ligne calme
  const calme = (t) => !(t >= RF && t < TS) && !nuit(t);
  ecran(
    `<path d="M800 420h60l20 -60l30 110l26 -80l18 30h170" stroke="#6fe0a0" stroke-width="8" fill="none" stroke-linejoin="round"/><circle cx="840" cy="310" r="10" fill="#6fe0a0"/><circle cx="880" cy="310" r="10" fill="#f2c230"/><circle cx="920" cy="310" r="10" fill="#e0473a"/>`,
    calme,
  );
  // « sans te demander ton avis » : le nounours, à l'écran, lève la patte… trop tard
  ecran(
    `<circle cx="960" cy="380" r="70" fill="${BRUN}"/><circle cx="906" cy="322" r="24" fill="${BRUN}"/><circle cx="1014" cy="322" r="24" fill="${BRUN}"/><ellipse cx="960" cy="400" rx="30" ry="24" fill="#e9c9a0"/><circle cx="938" cy="366" r="8" fill="${INK}"/><circle cx="982" cy="366" r="8" fill="${INK}"/><ellipse cx="960" cy="408" rx="9" ry="11" fill="#7a1f2a"/>`,
    (t) => t >= RF && t < QU,
  );
  // son « ? » se balance au-dessus de lui ; il cligne des yeux
  P({
    pts: rect(1030, 262, 100, 110),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    pivot: [1080, 350],
    flow: true,
    show: (t) => t >= RF && t < QU,
    anim: (t) => ({ r: 14 * Math.sin(t * 5.2), y: -8 * Math.abs(Math.sin(t * 5.2)) }),
    free: `<text x="1080" y="350" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="#ffd84a">?</text>`,
  });
  P({
    pts: rect(924, 354, 72, 24),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    show: (t) => t >= RF && t < QU && (t * 0.9) % 1 < 0.1,
    free: `<rect x="926" y="356" width="68" height="20" rx="8" fill="${BRUN}"/>`,
  });
  // le compte à rebours
  [3, 2, 1].forEach((n, k) =>
    ecran(
      `<text x="960" y="430" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="170" fill="${["#6fe0a0", "#f2c230", "#e0473a"][k]}">${n}</text>`,
      (t) =>
        t >= QU &&
        t < TS &&
        t > tLance + 0.15 + k * 0.3 &&
        (k === 2 || t <= tLance + 0.15 + (k + 1) * 0.3),
    ),
  );
  ecran(
    `<text x="960" y="420" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="170" fill="#ffd84a">?</text>`,
    (t) => t >= QU && t < tLance + 0.15,
  );
  // la nuit : l'écran est en veille
  ecran(`<path d="M930 340a50 50 0 1 0 50 70a40 40 0 0 1 -50 -70z" fill="#fbf3cf"/>`, nuit);
  // le gyrophare
  P({ pts: rrect(920, 196, 80, 40, 10, 2), fill: "#c9ccd0", stock: "fine", lift: 3, jmp: 0 });
  P({
    pts: oval(960, 190, 34, 34, 14),
    smooth: true,
    fill: ROUGE,
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  lueur(960, 180, 260, 260, "#ff5a4a", {
    a: 0.9,
    flow: true,
    show: alerte,
    anim: (t) => ({ s: 0.6 + 0.6 * Math.abs(Math.sin(t * 10)) }),
  });
  // l'opérateur (derrière le pupitre) : une petite cellule rose, casque sur la tête
  group(
    {
      pivot: [OPX, OPY + 70],
      flow: true,
      anim: (t) => ({
        y:
          SONNE.reduce((s, r) => s - 46 * Math.max(0, wob(t, r + 0.1, 2.6, 4)), 0) -
          30 * Math.max(0, wob(t, tLance, 2.6, 4)),
        r: nuit(t) ? 14 : 5 * Math.sin(t * 3.1) - 8 * presse(t),
        sy: nuit(t) ? 1 + 0.04 * Math.sin(t * 2.4) : 1,
      }),
    },
    () => {
      bille(OPX, OPY, 80, "#f2a6b8", {
        lift: 5,
        visage: (t) => (nuit(t) ? 3 : alerte(t) ? 1 : 0),
      });
      // son casque
      P({
        pts: rect(OPX - 100, OPY - 110, 200, 130),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        show: (t) => !nuit(t),
        free: `<path d="M${OPX - 78} ${OPY - 10}a78 80 0 0 1 156 0" stroke="#2b2b2b" stroke-width="12" fill="none"/><rect x="${OPX - 96}" y="${OPY - 26}" width="26" height="46" rx="10" fill="#2b2b2b"/><rect x="${OPX + 70}" y="${OPY - 26}" width="26" height="46" rx="10" fill="#2b2b2b"/><path d="M${OPX - 84} ${OPY + 16}q-10 44 40 44" stroke="#2b2b2b" stroke-width="7" fill="none"/>`,
      });
      // la nuit : son bonnet
      P({
        pts: [
          [OPX - 70, OPY - 46],
          [OPX + 70, OPY - 46],
          [OPX + 110, OPY - 150],
        ],
        smooth: true,
        fill: "#5fa39a",
        stock: "coton",
        lift: 3,
        jmp: 0,
        show: nuit,
      });
      P({
        pts: oval(OPX + 112, OPY - 150, 18, 18, 10),
        smooth: true,
        fill: "#fffdf6",
        stock: "coton",
        lift: 2,
        jmp: 0,
        show: nuit,
      });
    },
  );
  // ses « z » de la nuit
  for (let k = 0; k < 3; k++)
    P({
      pts: rect(OPX + 60, OPY - 220, 60, 60),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [OPX + 90, OPY - 190],
      flow: true,
      show: nuit,
      free: `<text x="${OPX + 90}" y="${OPY - 176}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="#fff6e0">z</text>`,
      anim: (t) => {
        const u = (((t * 0.45 + k / 3) % 1) + 1) % 1;
        return { x: 70 * u, y: -190 * u, a: Math.sin(Math.PI * u), s: 0.5 + 0.9 * u };
      },
    });
  // le pupitre
  P({
    pts: [
      [700, 650],
      [1320, 650],
      [1380, 900],
      [640, 900],
    ],
    fill: "#5a6b92",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({ pts: rrect(690, 630, 640, 44, 14, 3), fill: "#7486ae", stock: "sugar", lift: 3, jmp: 0 });
  for (let k = 0; k < 6; k++)
    P({
      pts: oval(1090 + k * 38, 760, 11, 11, 8),
      smooth: true,
      fill: ["#6fe0a0", "#f2c230", "#e0473a"][k % 3],
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [1090 + k * 38, 760],
      flow: true,
      anim: (t) => ({ a: nuit(t) ? 0.3 : 0.5 + 0.5 * Math.abs(Math.sin(t * 3 + k * 1.3)) }),
    });
  // le levier (il lance le compte à rebours)
  P({ pts: rrect(730, 640, 90, 30, 10, 2), fill: "#3c4a6c", stock: "sugar", lift: 2, jmp: 0 });
  group(
    {
      pivot: [775, 650],
      flow: true,
      anim: (t) => ({ r: -30 + 60 * E(t, tLance - 0.1, tLance + 0.15) * (t < TS + 2 ? 1 : 0) }),
    },
    () => {
      P({
        pts: strip(
          [
            [775, 650],
            [775, 540],
          ],
          14,
        ),
        fill: "#c9ccd0",
        stock: "fine",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(775, 530, 24, 24, 12),
        smooth: true,
        fill: "#2b2b2b",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  sfx(tLance, "tic", 0.4);
  // le gros bouton rouge, sur son socle rayé
  P({
    pts: rrect(BX - 110, BY - 24, 220, 50, 16, 3),
    fill: "#f2c230",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 7 },
        (_, i) => `<path d="M${i * 36 - 10} ${h}l30 -${h}h18l-30 ${h}z" fill="#2b2b2b"/>`,
      ).join(""),
  });
  P({
    pts: (() => {
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const a = Math.PI + (i / 14) * Math.PI;
        pts.push([BX + 84 * Math.cos(a), BY - 24 + 76 * Math.sin(a)]);
      }
      return pts;
    })(),
    smooth: true,
    fill: ROUGE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    pivot: [BX, BY - 24],
    flow: true,
    anim: (t) => ({ sy: 1 - 0.55 * presse(t) }),
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.36}" rx="${w * 0.14}" ry="${h * 0.12}" fill="#fff" opacity=".4"/>`,
  });
  // le bras de l'opérateur : il s'abat sur le bouton
  group(
    {
      pivot: [OPX - 70, OPY + 30],
      flow: true,
      show: (t) => !nuit(t),
      anim: (t) => ({
        r:
          46 * (1 - presse(t)) +
          4 * Math.sin(t * 2) +
          PRESSE.reduce(
            (m, p) =>
              Math.max(
                m,
                t > p - 0.6 && t < p ? 16 * Math.sin(Math.PI * lin(t, p - 0.6, p - 0.1)) : 0,
              ),
            0,
          ),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [OPX - 70, OPY + 30],
            [BX + 20, BY - 96],
          ],
          26,
        ),
        fill: "#f2a6b8",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(BX + 14, BY - 100, 30, 26, 12),
        smooth: true,
        fill: "#f7c0cc",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    },
  );
  PRESSE.forEach((p) => {
    sfx(p, "pop-gros", 0.34);
    sfx(p + 0.05, "sonnette", 0.2);
  });
  SONNE.forEach((r) => sfx(r, "sonnette", 0.26));
  sfx(R4, "sonnette", 0.1);
  // ---------- à droite : les trois sorties, branchées sur le même bouton ----------
  const SORT = [
      [1640, 300],
      [1640, 520],
      [1640, 740],
    ],
    agit = (t) => (t > PR2 + 0.55 && t < tRisquent - 0.2 ? 1 : 0);
  SORT.forEach(([x, y], k) => {
    const cable = curve(
      [
        [1330, 700],
        [1420, 700 - (1 - k) * 60],
        [1470, y],
        [x - 130, y],
      ],
      8,
    );
    P({ pts: strip(cable, 14), fill: "#8fd3ff", stock: "none", lift: 2, jmp: 0 });
    signal(cable, PR2 + 0.05, PR2 + 0.55, { r: 22 });
    P({
      pts: rrect(x - 130, y - 90, 260, 180, 18, 3),
      fill: "#f1e6c8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  });
  // 1. les paupières : deux yeux, deux volets qui tombent
  for (const d of [-1, 1]) {
    const [x, y] = [SORT[0][0] + d * 56, SORT[0][1]];
    P({ pts: oval(x, y, 44, 44, 16), smooth: true, fill: "#fff", stock: "none", lift: 0, jmp: 0 });
    P({
      pts: oval(x + 6, y + 4, 18, 18, 10),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
    });
    P({
      pts: (() => {
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          const a = Math.PI + (i / 12) * Math.PI;
          pts.push([x + 48 * Math.cos(a), y + 48 * Math.sin(a)]);
        }
        return pts;
      })(),
      smooth: true,
      fill: BRUN,
      stock: "kraft",
      lift: 2,
      jmp: 0,
      pivot: [x, y - 48],
      flow: true,
      anim: (t) => ({ sy: 0.3 + 1.74 * agit(t) }),
    });
  }
  // 2. la gorge : une porte qui se ferme
  {
    const [x, y] = SORT[1];
    P({
      pts: rrect(x - 60, y - 70, 120, 140, 10, 2),
      fill: "#8a3f58",
      stock: "none",
      lift: 0,
      jmp: 0,
    });
    P({
      pts: rrect(x - 60, y - 70, 120, 140, 10, 2),
      fill: "#c0694a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
      pivot: [x - 60, y],
      flow: true,
      anim: (t) => ({ sx: 0.16 + 0.84 * agit(t) }),
      over: (w, h) => `<circle cx="${w * 0.8}" cy="${h * 0.5}" r="8" fill="#f2c230"/>`,
    });
  }
  // 3. les poumons : deux ballons roses qu'on serre
  for (const d of [-1, 1]) {
    const [x, y] = [SORT[2][0] + d * 48, SORT[2][1]];
    P({
      pts: blob(x, y + 6, 42, 62, 12, d + 3, 0.08),
      smooth: true,
      fill: "#f2a6a8",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y + 6],
      flow: true,
      anim: (t) => ({ sx: 1 - 0.3 * agit(t), sy: 1 + 0.04 * Math.sin(t * 2.6) }),
    });
  }
  sfx(PR2 + 0.55, "porte", 0.3);
  sfx(tRisquent - 0.2, "pop", 0.26);
  // ---------- les messages qui arrivent par les fils ----------
  signal(FILNEZ, PT + 0.25, R1, { r: 26 });
  signal(FILNEZ, tMessage - 0.2, tMessage + 1.0, { r: 26 });
  signal(FILNEZ, tMessage + 1.1, tMessage + 2.3, { r: 26 });
  // « le fil des yeux », « le fil du nez » : chacun s'allume à son tour
  signal(FILYEUX.slice(0, 22), tYeux - 0.5, tYeux + 0.7, {
    r: 22,
    col: "#bfe6ff",
    halo: "#d7efff",
  });
  signal(FILNEZ, tNez - 0.5, tNez + 0.7, { r: 22 });
  // une lumière très vive : un gros signal sur le fil des yeux… qui déborde sur le fil du nez
  const tSaut = tLumiere + 1.25;
  signal(FILYEUX, tLumiere + 0.3, tLumiere + 2.0, { r: 46, col: "#ffffff", halo: "#ffffff" });
  // l'éclair entre les deux fils, là où ils sont tout près
  P({
    pts: rect(-260, 320, 220, 110),
    fill: "none",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    show: (t, st) => t > tSaut && t < tSaut + 0.45 && st % 2 === 0,
    free: `<path d="M-170 418l22 -34l-26 -6l30 -50" stroke="#fff6a0" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M-110 418l-14 -30l24 -4l-16 -56" stroke="#ffffff" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  });
  lueur(-150, 370, 220, 160, "#fff6a0", { a: 0.9, show: (t) => t > tSaut && t < tSaut + 0.5 });
  sfx(tSaut, "zap", 0.3);
  signal(
    [
      [-150, 325],
      [110, 325],
    ],
    tSaut + 0.1,
    R3,
    { r: 30 },
  );
  // le soleil, à l'écran (d'où vient cette lumière)
  P({
    layer: "hud",
    pts: starPts(250, 210, 120, 84, 12, 0),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: tLumiere - 0.1,
    tout: tTrompe - 0.6,
    from: [-140, -60, -30],
    to: [-140, -60, -30],
  });
  // les étiquettes
  carte(960, 960, "le centre de l'éternuement", {
    layer: "hud",
    fs: 64,
    res: 1,
    tin: tCentre - 0.1,
    tout: tMessage - 0.3,
    from: [0, 90, -5],
  });
  carte(960, 960, "un réflexe", {
    layer: "hud",
    fs: 78,
    res: 1,
    tin: tReflexe - 0.1,
    tout: QU,
    from: [0, 90, -5],
  });
  // la nuit : tout est dans la pénombre
  lueur(960, 540, 2800, 1700, "#141a40", { layer: "hud", a: 0.55, blend: "multiply", show: nuit });
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // le poste de commande
      [PT, { x: 900, y: 560, z: 0.96 }],
      [tCentre, { x: 940, y: 560, z: 1.08 }, "lin"],
      [tMessage - 0.4, { x: 950, y: 560, z: 1.12 }, "lin"],
      // le message y file par un nerf
      [tMessage + 0.3, { x: 200, y: 400, z: 1.5 }, "io"],
      [BR + 0.3, { x: 240, y: 400, z: 1.6 }, "lin"],
    ]),
    cam2 = camKeys([
      // un réflexe : il appuie sans demander
      [RF, { x: 1010, y: 560, z: 1.5 }],
      [PR1, { x: 1000, y: 580, z: 1.66 }, "lin"],
      [QU - 0.02, { x: 1000, y: 580, z: 1.7 }, "lin"],
      // il fait quoi ? il lance un compte à rebours
      [QU, { x: 900, y: 500, z: 1.36 }, "hold"],
      [tLance, { x: 930, y: 470, z: 1.5 }, "lin"],
      [TS + 0.3, { x: 950, y: 420, z: 1.8 }, "io"],
    ]),
    cam3 = camKeys([
      // les fils branchés sur le même bouton
      [FI, { x: 1240, y: 560, z: 1.1 }],
      [PR2, { x: 1300, y: 560, z: 1.2 }, "lin"],
      [PR2 + 0.7, { x: 1560, y: 520, z: 1.5 }, "io"],
      [CO + 0.3, { x: 1580, y: 500, z: 1.6 }, "lin"],
    ]),
    cam4 = camKeys([
      // le fil des yeux et le fil du nez
      [DF, { x: 40, y: 440, z: 1.34 }],
      [tPres - 0.4, { x: 0, y: 440, z: 1.4 }, "lin"],
      [tPres + 0.3, { x: -150, y: 400, z: 2.1 }, "io"],
      [tSaut + 0.3, { x: -130, y: 390, z: 2.2 }, "lin"],
      [R3 - 0.1, { x: 330, y: 400, z: 1.5 }, "io"],
      [PR3 + 0.1, { x: 800, y: 520, z: 1.16 }, "io"],
      [NU + 0.3, { x: 840, y: 530, z: 1.2 }, "lin"],
    ]),
    cam5 = camKeys([
      // la nuit : au repos
      [RP, { x: 900, y: 560, z: 1.06 }],
      [R4, { x: 1000, y: 600, z: 1.3 }, "lin"],
      [RV + 0.3, { x: 1080, y: 630, z: 1.5 }, "lin"],
    ]);
  S.cam = (t) =>
    t < (BR + RF) / 2
      ? cam1(t)
      : t < (TS + FI) / 2
        ? cam2(t)
        : t < (CO + DF) / 2
          ? cam3(t)
          : t < (NU + RP) / 2
            ? cam4(t)
            : cam5(t);
  S.ones = (t) => alerte(t);
}
