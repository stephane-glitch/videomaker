/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor E : la vitesse d'un éternuement. 1. Le labo : un chercheur filme un vrai éternuement devant une grille.
//       2. La route : le nuage roule à côté d'un vélo… et la voiture de course les double.
//       3. Le nuage vu de tout près : des milliers de gouttelettes. =====
{
  const S = set(
    "E",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const CH = COUPE.CHERCHEURS,
    tFilme = cue("d-2", "filmé"),
    AT = tFilme + 0.45, // l'éternuement filmé
    RS = COUPE.RESULTAT,
    tQuinze = cue("d-2", "quinze"),
    tCinquante = cue("d-2", "cinquante"),
    VE = COUPE.VELO,
    tDecue = cue("d-3", "déçue"),
    NU = COUPE.NUAGE,
    tMilliers = cue("d-4", "milliers"),
    CL = COUPE.CLASSE,
    SOL = 880;
  P({
    layer: "sky",
    pts: rect(-1500, -1200, 13000, 3600),
    fill: "#dfe9e4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  // =====================================================================================
  // 1. LE LABO
  // =====================================================================================
  P({
    pts: rect(-800, SOL, 3600, 900, 3, 2),
    fill: "#9fb3ad",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-800, SOL - 24, 3600, 30, 2, 1),
    fill: "#7f958e",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  // la grille de mesure, avec sa règle
  P({
    pts: rect(640, 200, 900, 520, 3, 2),
    fill: "#1f2a44",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
    extra: dots("p-grid", 0.5),
  });
  P({
    pts: rect(640, 730, 900, 44, 2, 1),
    fill: "#f2c230",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 19 },
        (_, i) =>
          `<rect x="${i * 50 - 2}" y="0" width="4" height="${i % 2 ? h * 0.4 : h * 0.7}" fill="${INK}"/>`,
      ).join(""),
  });
  // une étagère, des fioles
  P({ pts: rect(-200, 260, 420, 22, 3, 2), fill: "#8a5a34", stock: "kraft", lift: 4, jmp: 0 });
  [
    ["#6fe0a0", 0],
    ["#d9486e", 1],
    ["#8fd3ff", 2],
  ].forEach(([col, k]) => {
    P({
      pts: rrect(-160 + k * 120, 160, 70, 100, 26, 3),
      fill: "#eef6f8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      over: (w, h) => `<rect x="0" y="${h * 0.5}" width="${w}" height="${h * 0.5}" fill="${col}"/>`,
    });
    P({
      pts: rect(-142 + k * 120, 120, 34, 46, 2, 1),
      fill: "#eef6f8",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
  });
  // le volontaire : le nounours, assis sur un tabouret, devant la grille
  P({
    pts: rrect(440, SOL - 150, 180, 26, 10, 2),
    fill: "#c9ccd0",
    stock: "fine",
    lift: 3,
    jmp: 0,
  });
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [530 + d * 60, SOL - 130],
          [530 + d * 80, SOL],
        ],
        14,
      ),
      fill: "#9aa3a8",
      stock: "fine",
      lift: 2,
      jmp: 0,
    });
  group(
    {
      pivot: [530, SOL - 150],
      flow: true,
      anim: (t) => ({
        r: 6 * E(t, AT - 0.5, AT - 0.05) * (t < AT ? 1 : 0) + 10 * Math.max(0, wob(t, AT, 3, 6)),
        y: -20 * Math.max(0, wob(t, AT, 3, 6)),
      }),
    },
    () =>
      nounours(530, SOL - 150, {
        s: 1.3,
        visage: (t) => (t > AT - 0.5 && t < AT ? 1 : t >= AT && t < AT + 0.4 ? 2 : 0),
        bras: (t, d) => 12,
      }),
  );
  // le chercheur et sa caméra (au premier plan, à droite)
  savant(1640, SOL + 60, {
    s: 0.82,
    pose: (t) => ({
      aL: 40 + 30 * E(t, AT + 0.3, AT + 0.6),
      aR: 20 + 90 * E(t, AT + 0.3, AT + 0.6),
      brows: t > AT ? 1 : 0.3,
      eyes: t > AT + 0.2 ? 2 : 0,
      mouth: t > AT + 0.2 ? 1 : 0,
      look: [-0.9, 0],
      head: -4,
    }),
    anim: (t) => ({ y: -16 * Math.max(0, wob(t, AT + 0.3, 2.6, 4)) }),
  });
  {
    const cx = 1330,
      cy = SOL - 330;
    for (const d of [-1, 0, 1])
      P({
        pts: strip(
          [
            [cx, cy + 40],
            [cx + d * 110, SOL],
          ],
          14,
        ),
        fill: "#3a3a40",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    P({
      pts: rrect(cx - 90, cy - 60, 190, 120, 18, 3),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
    P({
      pts: rrect(cx - 150, cy - 34, 70, 68, 12, 2),
      fill: "#5a5f6a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    P({
      pts: oval(cx - 152, cy, 30, 34, 14),
      smooth: true,
      fill: "#8fd3ff",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
    P({
      pts: oval(cx + 66, cy - 30, 12, 12, 8),
      smooth: true,
      fill: ROUGE,
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [cx + 66, cy - 30],
      flow: true,
      anim: (t) => ({ a: Math.sin(t * 8) > 0 ? 1 : 0.2 }),
    });
  }
  // l'éternuement, filmé : le nuage traverse la grille
  souffle(AT, 610, SOL - 420, 0, { n: 8, portee: 720, dur: 1.15, gouttes: 14 });
  sfx(AT - 0.9, "atchoum", 0.36);
  lueur(1000, 500, 1900, 1200, "#ffffff", {
    layer: "hud",
    a: 0.8,
    show: (t) => t > AT + 0.02 && t < AT + 0.12,
  });
  // le résultat : le nuage arrêté sur l'image, mesuré
  for (let k = 0; k < 7; k++)
    P({
      pts: blob(
        720 + k * 74,
        SOL - 420 - 20 * Math.sin(k),
        56 - 5 * k,
        46 - 4 * k,
        10,
        k + 2,
        0.14,
      ),
      smooth: true,
      fill: k % 2 ? "#e4f1fb" : "#ffffff",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.95 - 0.1 * k,
      show: (t) => t >= RS && t < VE,
    });
  P({
    pts: arrowPts(700, SOL - 280, 520, 0, 44),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    show: (t) => t >= RS && t < VE,
    pivot: [700, SOL - 280],
    flow: true,
    anim: (t) => ({ sx: 0.2 + 0.8 * E(t, RS, RS + 0.5) }),
  });
  carte(960, 950, "de 15 à 50 km/h", {
    layer: "hud",
    fs: 84,
    res: 1,
    tin: tQuinze - 0.15,
    tout: VE,
    from: [0, 90, -5],
  });
  // =====================================================================================
  // 2. LA ROUTE : la vitesse d'un vélo
  // =====================================================================================
  const X2 = 4000,
    RY = 800,
    bolide = (t) => X2 + lerp(2500, -900, lin(t, tDecue - 0.35, tDecue + 0.3));
  P({
    pts: rect(X2 - 800, -600, 3600, 1500),
    fill: "#cfe8f7",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  cloud(X2 + 300, 200, 260, { fill: "#fff", lift: 1, drift: 30, wrap: 2600 });
  cloud(X2 + 1400, 300, 200, { fill: "#fff", lift: 1, drift: 22, wrap: 2600 });
  P({
    pts: band(X2 - 800, X2 + 2800, 600, 1400, 5, 40, 300),
    smooth: true,
    fill: "#a8d68a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // les arbres qui défilent
  for (let k = 0; k < 5; k++)
    group(
      {
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ x: X2 - 800 + ((((k * 720 + t * 420) % 3600) + 3600) % 3600) }),
      },
      () => arbre(0, RY - 60, { s: 1 + 0.2 * (k % 2) }),
    );
  P({
    pts: rect(X2 - 800, RY - 30, 3600, 1000, 3, 2),
    fill: "#8a8f98",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.5,
  });
  for (let k = 0; k < 9; k++)
    P({
      pts: rrect(0, RY + 100, 200, 20, 8, 2),
      fill: "#fffdf6",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({ x: X2 - 800 + ((((k * 400 + t * 700) % 3600) + 3600) % 3600) }),
    });
  // la souris sur son vélo
  group(
    {
      pivot: [X2 + 1180, RY + 30],
      flow: true,
      anim: (t) => ({ y: -5 * Math.abs(Math.sin(t * 8)) }),
    },
    () => {
      souris(X2 + 1215, RY - 222, {
        s: 0.9,
        bras: () => 60,
        anim: (t) => ({ r: -6 + 3 * Math.sin(t * 8) }),
      });
      velo(X2 + 1180, RY + 30, { s: 1.0, tourne: (t) => -t * 520 });
    },
  );
  // le nuage de l'éternuement, à la même vitesse (il regarde vers la gauche)
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ x: X2 + 720 + 26 * Math.sin(t * 2.2), y: RY - 330 + 12 * Math.sin(t * 8) }),
    },
    () => {
      for (let k = 0; k < 5; k++)
        P({
          pts: blob(60 * k, 10 * Math.sin(k * 2), 74 - 9 * k, 58 - 7 * k, 10, k + 2, 0.14),
          smooth: true,
          fill: k % 2 ? "#e4f1fb" : "#ffffff",
          stock: "coton",
          lift: 3,
          jmp: 0,
          pivot: [60 * k, 0],
          flow: true,
          anim: (t) => ({ s: 1 + 0.08 * Math.sin(t * 11 + k) }),
          over:
            k === 0
              ? (w, h) =>
                  `<circle cx="${w * 0.26}" cy="${h * 0.42}" r="9" fill="${INK}"/><circle cx="${w * 0.52}" cy="${h * 0.42}" r="9" fill="${INK}"/><path d="M${w * 0.24} ${h * 0.68}q${w * 0.15} ${-h * 0.14} ${w * 0.3} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
              : undefined,
        });
    },
  );
  // la voiture de course qui les double tous les deux
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tDecue - 0.4 && t < tDecue + 0.4,
      anim: (t) => ({ x: bolide(t), y: RY + 150 }),
    },
    () => {
      P({
        pts: [
          [250, -40],
          [230, -100],
          [90, -112],
          [30, -160],
          [-70, -160],
          [-130, -110],
          [-250, -90],
          [-270, -40],
        ],
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(-20, -170, 36, 34, 14),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      for (const dx of [-170, 160])
        P({
          pts: oval(dx, -40, 46, 46, 16),
          smooth: true,
          fill: "#2b2b2b",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
    },
  );
  sfx(tDecue - 0.5, "bolide", 0.4);
  sfx(VE + 0.2, "sonnette", 0.14);
  // =====================================================================================
  // 3. LE NUAGE, DE TOUT PRÈS : des milliers de gouttelettes
  // =====================================================================================
  const X3 = 8000;
  P({
    pts: rect(X3 - 900, -600, 3800, 2400),
    fill: "#27406a",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(X3 + 960, 540, 1300, 800, "#5f86c0", { a: 0.6 });
  for (let k = 0; k < 110; k++) {
    const x = X3 + 100 + 1800 * rnd(k * 3 + 1),
      y = 40 + 1000 * rnd(k * 7 + 2),
      r = 5 + 26 * rnd(k * 11 + 3) ** 2.2;
    P({
      pts: oval(x, y, r, r * 0.92, 10),
      smooth: true,
      fill: k % 3 ? "#d7ecfa" : "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.5 + 0.4 * rnd(k * 5),
      pivot: [x, y],
      flow: true,
      anim: (t) => ({
        x: 40 * Math.sin(t * (0.5 + rnd(k)) + k) + 60 * (t - NU),
        y: 26 * Math.cos(t * (0.4 + rnd(k * 2)) + k * 2),
      }),
    });
  }
  for (let k = 0; k < 7; k++) {
    const x = X3 + 360 + 190 * k + 60 * rnd(k),
      y = 260 + 520 * rnd(k * 9 + 4);
    bille(x, y, 44 + 14 * (k % 3), "#bfe6ff", {
      lift: 3,
      anim: (t) => ({
        x: 40 * Math.sin(t * 0.8 + k) + 60 * (t - NU),
        y: 26 * Math.cos(t * 0.6 + k * 2),
        r: 8 * Math.sin(t + k),
      }),
    });
  }
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // des chercheurs ont filmé de vrais éternuements
      [CH, { x: 960, y: 560, z: 1.0 }],
      [AT, { x: 980, y: 540, z: 1.1 }, "lin"],
      [RS - 0.02, { x: 1000, y: 530, z: 1.14 }, "lin"],
      // le résultat
      [RS, { x: 1020, y: 500, z: 1.5 }, "hold"],
      [VE + 0.3, { x: 1060, y: 500, z: 1.62 }, "lin"],
    ]),
    cam2 = camKeys([
      [VE, { x: X2 + 960, y: 540, z: 1.06 }],
      [NU + 0.3, { x: X2 + 920, y: 540, z: 1.16 }, "lin"],
    ]),
    cam3 = camKeys([
      [NU, { x: X3 + 960, y: 540, z: 1.0 }],
      [CL + 0.3, { x: X3 + 1000, y: 540, z: 1.5 }, "lin"],
    ]);
  S.cam = (t) => (t < (RS + VE) / 2 + 2 && t < VE ? cam1(t) : t < NU ? cam2(t) : cam3(t));
  S.jump = jumpAt([[AT, 0.6]]);
  S.ones = (t) => t > AT - 0.1 && t < AT + 1.2;
}
