/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor V : la course. Deux endroits du même décor :
//       L) le chemin de promenade : le fil lent, son étincelle qui va au pas d'un promeneur (la souris)
//       R) le circuit : le fil rapide, son étincelle qui double une formule 1 (le paysage défile) =====
{
  const S = set(
    "V",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  const V0 = COUPE.COURSE,
    tLents = cue("c-2", "lents"),
    tMetre = cue("c-2", "mètre"),
    tPromeneur = cue("c-2", "promeneur"),
    tRapides = cue("c-2", "rapides"),
    tCent = cue("c-2", "cent"),
    tPlus = cue("c-2", "Plus", 2),
    tFormule = cue("c-2", "formule"),
    R0 = tRapides - 0.75, // on passe au circuit
    L1 = COUPE.LENT,
    V1 = COUPE.MYELINE,
    SOL = 840,
    FY = 600; // la hauteur du fil
  // =============== L) le chemin de promenade ===============
  P({
    pts: rect(-900, -500, 5200, 1500),
    fill: "#bfe3f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(600, 120, 900, 500, "#fff6dc", { a: 0.6 });
  cloud(300, 150, 230, { lift: 2, drift: 10, wrap: 3200 });
  cloud(1500, 240, 180, { lift: 2, drift: 7, wrap: 3200 });
  cloud(2500, 120, 260, { lift: 2, drift: 12, wrap: 3200 });
  // les collines, au loin
  P({
    pts: band(-900, 4300, 560, 1100, 3, 60, 300),
    smooth: true,
    fill: "#a9d08a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 4300, 680, 1100, 8, 34, 260),
    smooth: true,
    fill: "#8fc070",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.5,
  });
  // des arbres ronds le long du chemin
  for (let k = 0; k < 9; k++) {
    const x = -300 + k * 480 + 80 * rnd(k);
    P({ pts: rect(x - 14, 520, 28, 210, k, 2), fill: "#8a5a2c", stock: "kraft", lift: 3, jmp: 0 });
    P({
      pts: blob(x, 480, 110 + 30 * rnd(k), 120, 12, k + 2, 0.12),
      smooth: true,
      fill: k % 2 ? "#5fa85a" : "#6fb86a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [x, 600],
      anim: (t) => ({ r: 1.5 * Math.sin(t * 1.2 + k) }),
    });
  }
  // le chemin et l'herbe
  P({
    pts: rect(-900, SOL - 30, 5200, 800, 2, 0),
    fill: "#e8d2a0",
    stock: "kraft",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  for (let k = 0; k < 26; k++) {
    const x = -700 + k * 190 + 60 * rnd(k);
    P({
      pts: [
        [x - 30, SOL - 26],
        [x - 22, SOL - 66],
        [x - 8, SOL - 34],
        [x + 2, SOL - 80],
        [x + 14, SOL - 34],
        [x + 26, SOL - 60],
        [x + 34, SOL - 26],
      ],
      fill: k % 2 ? "#6fb86a" : "#5fa85a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  }
  // le fil lent : une cordelette rose tendue sur des piquets
  for (let k = 0; k < 12; k++)
    P({
      pts: rect(-600 + k * 400, FY - 6, 20, SOL - FY - 10, k, 2),
      fill: "#a8683a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  P({
    pts: rect(-800, FY - 9, 4800, 18, 2, 1),
    fill: NEUR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  // la banderole du départ
  const DX = 300;
  for (const d of [0, 1])
    P({
      pts: rect(DX + d * 360 - 12, 300, 24, SOL - 320, d, 2),
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 4,
      jmp: 0,
    });
  P({
    pts: rect(DX - 20, 290, 400, 110, 3, 3),
    fill: "#fbf6e6",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect width="${w}" height="${h * 0.16}" fill="url(#p-damier)"/><text x="${w / 2}" y="${h * 0.78}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="${INK}">DÉPART</text>`,
  });
  // le promeneur (la souris, chapeau et canne) et l'étincelle lente : ils vont du même pas
  const PASL = 150, // pixels par seconde
    xl = (t) => DX + 240 + PASL * Math.max(0, t - (tLents - 0.6)),
    marche = (t) => (t > tLents - 0.6 ? 1 : 0);
  souris(0, SOL - 26, {
    s: 1.1,
    show: (t) => t < R0 || t > L1,
    bras: (t, d) => 14 + 26 * Math.sin(t * 7 + (d > 0 ? 0 : Math.PI)) * marche(t),
    peur: (t) => t > L1 + 0.6,
    anim: (t) => ({
      x: xl(t) - 40,
      y: -10 * Math.abs(Math.sin(t * 7)) * marche(t),
      r: 3 * Math.sin(t * 7) * marche(t),
    }),
    more: (q, b) => {
      // le chapeau de paille, la canne
      P({
        ...b,
        pts: rrect(q(-70, -216)[0], q(-70, -216)[1], 154, 20, 9, 2),
        fill: "#e6c36a",
        stock: "kraft",
        lift: 7,
      });
      P({
        ...b,
        pts: rrect(q(-40, -262)[0], q(-40, -262)[1], 88, 52, 20, 3),
        fill: "#e6c36a",
        stock: "kraft",
        lift: 7,
      });
      P({
        ...b,
        pts: rect(q(-40, -228)[0], q(-40, -228)[1], 88, 12, 2, 1),
        fill: ROUGE,
        stock: "sugar",
        lift: 7,
      });
    },
  });
  etincelle(
    (t) => {
      if (t > R0 && t < L1) return null;
      return [xl(t) + 90, FY - 34 + 6 * Math.sin(t * 7), 1];
    },
    { r: 30, yeux: true },
  );
  for (let k = 0; k < 8; k++) sfx(tLents - 0.4 + k * 0.45, "tic", 0.14);
  // LENT : elle transpire, elle n'avance guère
  for (let k = 0; k < 3; k++) {
    const t0 = L1 + 0.3 + k * 0.45;
    P({
      pts: gouttePts(0, FY - 90, 14),
      fill: "#9fd8ff",
      stock: "none",
      lift: 3,
      jmp: 0,
      pivot: [0, FY - 90],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.7,
      anim: (t) => ({
        x: xl(t) + 90 + (k - 1) * 50 * lin(t, t0, t0 + 0.7),
        y: -60 * Math.sin(Math.PI * lin(t, t0, t0 + 0.7)) + 70 * lin(t, t0, t0 + 0.7),
      }),
    });
  }
  signe(0, FY - 250, "?", {
    tin: L1 + 0.5,
    tout: V1 + 0.4,
    anim: (t) => ({ x: xl(t) + 250, r: 7 * Math.sin(t * 3), y: -6 * Math.abs(Math.sin(t * 2.2)) }),
  });
  carte(1380, 220, "1 mètre par seconde", {
    layer: "hud",
    res: 1,
    fs: 60,
    rot: 3,
    tin: tMetre - 0.3,
    tout: tRapides - 0.9,
    to: [0, -60, 8],
  });
  // =============== R) le circuit (loin à droite du même décor) ===============
  const RX = 9000, // le centre de l'image, sur le circuit
    VIT = 2600, // la vitesse du paysage qui défile (pixels par seconde)
    defile = (t) => VIT * (t - R0);
  P({
    pts: rect(RX - 1500, -500, 3000, 1500),
    fill: "#a9d6ee",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // la tribune qui défile : deux bandes bout à bout
  for (const half of [0, 1])
    P({
      pts: rect(RX - 1500, 330, 3040, 300, 3, 0),
      fill: "#d9d2e6",
      stock: "sugar",
      lift: 0,
      jmp: 0,
      pad: 0,
      res: 0.6,
      rim: false,
      deckle: false,
      shade: 0,
      flow: true,
      anim: (t) => ({ x: half * 3000 - ((((defile(t) * 0.5) % 3000) + 3000) % 3000) }),
      // le public : des rangées de têtes de toutes les couleurs
      extra: (w, h) =>
        Array.from({ length: 180 }, (_, k) => {
          const col = ["#e86a8a", "#f2b134", "#3d7fb8", "#5f9a4c", "#d9503f", "#7a5aa0"][k % 6];
          return `<circle cx="${f1(((k * 51.7) % w) + 10)}" cy="${f1(40 + (k % 5) * 54 + 10 * rnd(k))}" r="19" fill="${col}"/>`;
        }).join(""),
    });
  // le toit de la tribune
  P({
    pts: rect(RX - 1500, 270, 3000, 70, 2, 0),
    fill: "#c7503f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pad: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".4"/>`,
  });
  // le grillage et ses poteaux, qui défilent plus vite
  for (let k = 0; k < 8; k++)
    P({
      pts: rect(RX - 1500, 420, 26, SOL - 440, k, 2),
      fill: "#8a94a0",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: ((((k * 400 - defile(t) * 0.8) % 3200) + 3200) % 3200) - 60 }),
    });
  // le fil rapide : un gros fil, tout le long du grillage
  P({
    pts: rect(RX - 1500, FY - 16, 3000, 32, 2, 1),
    fill: NEUR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  // la piste et ses vibreurs rouges et blancs, qui défilent
  P({
    pts: rect(RX - 1500, SOL - 30, 3000, 800, 2, 0),
    fill: "#4a4a58",
    stock: "roche",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  for (let k = 0; k < 14; k++)
    P({
      pts: rect(RX - 1500, SOL - 40, 130, 26, 2, 1),
      fill: k % 2 ? "#fbf8f0" : ROUGE,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      rim: false,
      flow: true,
      anim: (t) => ({ x: ((((k * 240 - defile(t)) % 3360) + 3360) % 3360) - 180 }),
    });
  // les traits blancs de la piste
  for (let k = 0; k < 8; k++)
    P({
      pts: rect(RX - 1500, SOL + 110, 200, 16, 2, 1),
      fill: "#fbf8f0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      alpha: 0.8,
      flow: true,
      anim: (t) => ({ x: ((((k * 420 - defile(t) * 1.2) % 3360) + 3360) % 3360) - 240 }),
    });
  // la formule 1 : elle reste au milieu de l'image, c'est le paysage qui file
  const CX = RX - 60,
    recul = (t) => -360 * E(t, tPlus - 0.3, tFormule + 0.5); // l'étincelle la double : elle recule dans l'image
  group(
    {
      pivot: [CX, SOL],
      flow: true,
      anim: (t) => ({ x: recul(t), y: 3 * Math.sin(t * 40), r: 0.6 * Math.sin(t * 31) }),
    },
    () => {
      // l'aileron arrière, la carrosserie, le nez, l'aileron avant
      P({
        pts: rect(CX - 420, SOL - 210, 30, 130, 2, 1),
        fill: "#3a3a44",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rrect(CX - 470, SOL - 236, 150, 44, 10, 3),
        fill: ROUGE,
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: [
          [CX - 400, SOL - 60],
          [CX - 390, SOL - 150],
          [CX - 250, SOL - 176],
          [CX - 60, SOL - 170],
          [CX + 120, SOL - 124],
          [CX + 440, SOL - 92],
          [CX + 470, SOL - 66],
          [CX + 440, SOL - 50],
        ],
        smooth: true,
        fill: ROUGE,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.4}" cy="${h * 0.56}" r="34" fill="#fbf8f0"/><text x="${w * 0.4}" y="${h * 0.56 + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">1</text>`,
      });
      P({
        pts: rrect(CX + 400, SOL - 62, 150, 26, 8, 2),
        fill: "#3a3a44",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      // le pilote : un nounours casqué (deux visages de rechange : tranquille, puis stupéfait)
      for (const k of [0, 1])
        P({
          pts: oval(CX - 150, SOL - 200, 62, 58, 18),
          smooth: true,
          fill: "#f2b134",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          show: (t) => (t > tPlus + 0.1 ? 1 : 0) === k,
          over: (w, h) =>
            `<path d="M${w * 0.36} ${h * 0.34}H${w * 0.98}V${h * 0.66}H${w * 0.36}Z" fill="#b9814a"/>` +
            (k
              ? `<circle cx="${w * 0.6}" cy="${h * 0.48}" r="10" fill="#fff"/><circle cx="${w * 0.84}" cy="${h * 0.48}" r="10" fill="#fff"/><circle cx="${w * 0.63}" cy="${h * 0.46}" r="5" fill="${INK}"/><circle cx="${w * 0.87}" cy="${h * 0.46}" r="5" fill="${INK}"/>`
              : `<circle cx="${w * 0.62}" cy="${h * 0.5}" r="6" fill="${INK}"/><circle cx="${w * 0.84}" cy="${h * 0.5}" r="6" fill="${INK}"/>`) +
            `<path d="M${w * 0.1} ${h * 0.2}Q${w * 0.5} ${-h * 0.1} ${w * 0.9} ${h * 0.2}" stroke="#fff" stroke-width="9" fill="none" opacity=".7"/>`,
        });
      // les roues, qui tournent
      for (const dx of [-290, 300])
        P({
          pts: oval(CX + dx, SOL - 70, 76, 76, 22),
          smooth: true,
          fill: "#2a2a32",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          pivot: [CX + dx, SOL - 70],
          flow: true,
          anim: (t) => ({ r: (t * 1500) % 360 }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#c9ced6"/><path d="M${w / 2} ${h * 0.12}V${h * 0.3}M${w / 2} ${h * 0.7}V${h * 0.88}M${w * 0.12} ${h / 2}H${w * 0.3}M${w * 0.7} ${h / 2}H${w * 0.88}" stroke="#f2b134" stroke-width="9" stroke-linecap="round"/>`,
        });
    },
  );
  // l'étincelle rapide : elle arrive par la gauche et double la voiture
  etincelle(
    (t) => {
      if (t < R0 || t > L1) return null;
      const x = RX - 1100 + 620 * E(t, R0 + 0.3, tCent) + 1100 * E(t, tPlus - 0.2, tFormule + 0.4);
      return [x, FY - 40 + 8 * Math.sin(t * 30), 1];
    },
    { r: 40, yeux: true },
  );
  // ses traits de vitesse
  for (let k = 0; k < 6; k++)
    P({
      pts: rect(RX - 1100 - 330 - 60 * rnd(k), FY - 100 + k * 26, 220 + 80 * rnd(k + 2), 9, k, 1),
      fill: JAUNE2,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.75,
      flow: true,
      show: (t) => t > R0 + 0.2 && t < L1,
      anim: (t) => ({
        x: 620 * E(t, R0 + 0.3, tCent) + 1100 * E(t, tPlus - 0.2, tFormule + 0.4),
        sx: 0.7 + 0.5 * Math.abs(Math.sin(t * 14 + k)),
      }),
    });
  sfx(R0 + 0.1, "whoosh", 0.3);
  sfx(tPlus - 0.2, "whoosh", 0.34);
  sfx(tPlus, "zap", 0.3);
  carte(1330, 220, "120 mètres par seconde", {
    layer: "hud",
    res: 1,
    fs: 58,
    rot: -3,
    fill: "#fff3c2",
    tin: tCent - 0.2,
    tout: L1 - 0.1,
    to: [0, -60, 8],
    anim: (t) => ({ s: 1 + 0.05 * Math.max(0, wob(t, tCent - 0.15, 3, 5)) }),
  });
  // ---------- la caméra ----------
  const keys = camKeys([
    [V0 - 0.3, { x: 560, y: 560, z: 1.0 }],
    [tLents - 0.6, { x: 620, y: 580, z: 1.1 }, "lin"],
    [R0 - 0.02, { x: 620, y: 600, z: 1.3 }, "lin"],
    [R0, { x: RX - 200, y: 580, z: 1.0 }, "hold"],
    [tCent, { x: RX - 160, y: 590, z: 1.08 }, "lin"],
    [tPlus, { x: RX - 80, y: 590, z: 1.12 }, "lin"],
    [L1 - 0.02, { x: RX + 60, y: 590, z: 1.2 }, "io"],
    [L1, { x: 0, y: 620, z: 1.5 }, "hold"],
    [V1 + 0.3, { x: 0, y: 620, z: 1.7 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = keys(t);
    // sur le chemin, la caméra marche avec le promeneur
    if (t < R0) return { x: c.x + (xl(t) - xl(0)), y: c.y, z: c.z };
    if (t > L1) return { x: xl(t) + 60, y: c.y, z: c.z };
    return c;
  };
  S.ones = (t) => t > R0 && t < L1;
}
