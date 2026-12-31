/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor N : le neurone de très près. Son corps (à gauche), ses branches, et son long fil (l'axone) vu en coupe.
//       1) « un petit courant électrique » : une étincelle naît et file le long du fil
//       2) dans le fil, une rangée de petits dominos : ils tombent au passage du signal et se relèvent tout seuls
//       3) « ça va vite ? » : on suit une étincelle de près =====
{
  const S = set(
    "N",
    [
      ["sky", 0.08],
      ["far", 0.35, 2.5],
      ["world", 1],
      ["front", 1.3, 4],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const AY = 620, // l'axe du fil
    HT = 190, // sa hauteur
    X0 = 660, // là où le fil quitte le corps du neurone
    X1 = 4300,
    DX0 = 1300, // le premier domino
    PAS = 46,
    ND = 62,
    N0 = COUPE.COURANT,
    N1 = COUPE.PASCABLE,
    tMessage = cue("b-3", "message"),
    tCourant = cue("b-3", "courant"),
    R0 = COUPE.RELEVE,
    tSeul = cue("b-5", "seul"),
    tMilliemes = cue("b-5", "millièmes"),
    tDeja = cue("b-5", "déjà"),
    tSuivant = cue("b-5", "suivant"),
    V0 = COUPE.VITE,
    tVite = cue("c-1", "vite"),
    V1 = COUPE.COURSE;
  fondCorps(-400, X1 + 400, { n: 9, m: 34 });
  // ---------- le fil (l'axone), en coupe : deux parois claires, l'intérieur plus sombre ----------
  P({
    pts: rect(X0 - 40, AY - HT / 2, X1 - X0 + 40, HT, 2, 0),
    fill: NEUR2,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pad: 6,
    res: 1,
    rim: false,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".16"/>`,
  });
  for (const d of [-1, 1])
    P({
      pts: rect(X0 - 60, AY + (d * HT) / 2 - 17, X1 - X0 + 60, 34, 3, 2),
      fill: NEUR,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 1,
      // de petites portes le long de la paroi
      over: (w, h) =>
        Array.from(
          { length: Math.floor(w / 46) },
          (_, k) =>
            `<rect x="${f1(30 + k * 46)}" y="${h * 0.3}" width="14" height="${h * 0.4}" rx="5" fill="${NEUR3}" opacity=".5"/>`,
        ).join(""),
    });
  // de petites bulles qui flottent dans le fil
  for (let k = 0; k < 26; k++) {
    const bx = X0 + 60 + rnd(k * 3) * (X1 - X0 - 200),
      by = AY - 60 + rnd(k * 7 + 1) * 70,
      r = 5 + 7 * rnd(k);
    P({
      pts: oval(bx, by, r, r, 10),
      smooth: true,
      fill: "#fbd9c4",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.6,
      flow: true,
      anim: (t) => ({ x: 14 * Math.sin(t * 0.9 + k), y: 8 * Math.sin(t * 1.3 + k * 2) }),
    });
  }
  // ---------- les vagues de signal : [départ, vitesse] ----------
  const VAGUES = [
    [tMessage - 0.1, 900, X0 - 200], // 1) le premier courant, qui part du corps du neurone
    [R0 + 0.25, 440, DX0 - 60], // 2) les dominos tombent, puis se relèvent
    [tDeja - 0.5, 950, DX0 - 60],
    [tDeja + 0.75, 950, DX0 - 60],
    [V0 + 0.15, 1150, DX0 - 60], // 3) « ça va vite ? »
  ];
  const front = (w, t) => VAGUES[w][2] + VAGUES[w][1] * (t - VAGUES[w][0]);
  // l'inclinaison d'un domino placé en x : il tombe quand un front passe, reste couché, puis se relève seul
  const chuteD = (d) =>
    d < 0
      ? 0
      : d < 0.1
        ? EASES.in(d / 0.1)
        : d < 0.42
          ? 1
          : d < 0.62
            ? 1 - EASES.io((d - 0.42) / 0.2)
            : -0.12 * Math.sin((d - 0.62) * 22) * Math.exp(-(d - 0.62) * 9);
  const penche = (t, x) => {
    let m = 0;
    for (let w = 1; w < VAGUES.length; w++) {
      const d = t - VAGUES[w][0] - (x - VAGUES[w][2]) / VAGUES[w][1],
        v = chuteD(d);
      if (Math.abs(v) > Math.abs(m)) m = v;
    }
    return m;
  };
  for (let k = 0; k < ND; k++) {
    const x = DX0 + k * PAS;
    P({
      pts: rrect(x - 9, AY + HT / 2 - 17 - 96, 18, 96, 6, 2),
      fill: k % 2 ? "#fff6e0" : "#ffe9b8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x + 9, AY + HT / 2 - 17],
      flow: true,
      show: (t) => t > R0 - 0.5,
      anim: (t) => ({ r: 66 * penche(t, x) }),
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.3}" r="3.4" fill="${INK}" opacity=".7"/><circle cx="${w / 2}" cy="${h * 0.7}" r="3.4" fill="${INK}" opacity=".7"/>`,
    });
  }
  // un petit bruit à chaque passage
  for (let w = 1; w < VAGUES.length; w++)
    for (let k = 0; k < 6; k++) sfx(VAGUES[w][0] + 0.2 + k * (w === 1 ? 0.5 : 0.22), "tic", 0.16);
  VAGUES.forEach(([t0], w) => sfx(t0, "zap", 0.24));
  // ---------- le corps du neurone, à gauche ----------
  // le raccord entre le corps et le fil
  P({
    pts: [
      [470, AY - 150],
      [560, AY - 120],
      [X0 + 10, AY - HT / 2 - 17],
      [X0 + 10, AY + HT / 2 + 17],
      [560, AY + 130],
      [470, AY + 150],
    ],
    smooth: true,
    fill: NEUR,
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  neurone(380, AY - 10, {
    r: 210,
    branches: [
      [118, 520],
      [162, 600],
      [204, 560],
      [246, 520],
      [80, 430],
      [282, 440],
    ],
    visage: (t) => (t < tMessage - 0.15 ? 0 : t < tMessage + 0.5 ? 1 : 3),
    regard: (t) => [t > tMessage + 0.4 ? 1 : 0.3 * Math.sin(t * 2), 0.2],
    anim: (t) => ({
      s: 1 + 0.07 * Math.max(0, wob(t, tMessage - 0.1, 3, 5)) + 0.012 * Math.sin(t * 2.2),
    }),
  });
  // ---------- les étincelles ----------
  VAGUES.forEach(([t0, v, x0], w) =>
    etincelle(
      (t) => {
        const x = front(w, t);
        if (t < t0 || x > X1 + 300 || (w < 4 && t > V0)) return null;
        return [x + 40, AY - 26 + 8 * Math.sin(t * 16), w === 0 ? E(t, t0, t0 + 0.3) : 1];
      },
      { r: 34, yeux: true },
    ),
  );
  // de petits éclairs dans le sillage du premier courant
  for (let k = 0; k < 5; k++) {
    const x = X0 + 160 + k * 300,
      tk = VAGUES[0][0] + (x - VAGUES[0][2]) / VAGUES[0][1];
    P({
      pts: [
        [x + 18, AY - 60],
        [x - 14, AY + 4],
        [x + 6, AY + 4],
        [x - 12, AY + 58],
        [x + 30, AY - 14],
        [x + 8, AY - 14],
      ],
      fill: JAUNE,
      stock: "none",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tk && t < tk + 0.9,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin((t - tk) * 20), a: 1 - lin(t, tk + 0.4, tk + 0.9) }),
    });
  }
  // « en quelques millièmes de seconde » : le chrono
  carte(1480, 250, "0,002 s", {
    layer: "hud",
    res: 1,
    fs: 80,
    w: 380,
    fill: "#2f3a5a",
    ink: "#fff6e0",
    plain: true,
    rot: 4,
    tin: tMilliemes - 0.2,
    tout: tDeja - 0.3,
    to: [0, -60, 8],
    anim: (t) => ({ s: 1 + 0.05 * Math.max(0, wob(t, tMilliemes - 0.15, 3, 5)) }),
  });
  // « ça va vite ? » : des traits de vitesse derrière l'étincelle, et un point d'interrogation qui la suit
  for (let k = 0; k < 5; k++)
    P({
      pts: rect(-260 - 60 * rnd(k), AY - 100 + k * 38, 170 + 80 * rnd(k + 3), 8, k, 1),
      fill: JAUNE2,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.7,
      flow: true,
      show: (t) => t > V0 + 0.3 && front(4, t) < X1,
      anim: (t) => ({ x: front(4, t), sx: 0.7 + 0.5 * Math.abs(Math.sin(t * 12 + k)) }),
    });
  signe(0, AY - 250, "?", {
    tin: tVite - 0.1,
    tout: V1 + 0.4,
    anim: (t) => ({
      x: front(4, t) + 60,
      r: 8 * Math.sin(t * 5),
      y: -8 * Math.abs(Math.sin(t * 4)),
    }),
  });
  // ---------- la caméra ----------
  const keys = camKeys([
    [N0 - 0.3, { x: 640, y: 560, z: 1.25 }],
    [tMessage, { x: 660, y: 570, z: 1.36 }, "lin"],
    [N1 + 0.3, { x: 1500, y: 600, z: 1.25 }, "io"],
    // les dominos
    [R0 - 0.3, { x: 1560, y: AY - 30, z: 1.9 }, "hold"],
    [tSeul - 0.2, { x: 1900, y: AY - 30, z: 1.9 }, "lin"],
    [tMilliemes, { x: 2200, y: AY - 40, z: 1.5 }, "io"],
    [tDeja - 0.6, { x: 2330, y: AY - 60, z: 1.2 }, "io"],
    [V0 - 0.02, { x: 2500, y: AY - 60, z: 1.28 }, "lin"],
    // « ça va vite ? »
    [V0, { x: 1500, y: AY - 60, z: 2.1 }, "hold"],
    [V1 + 0.3, { x: 1500, y: AY - 60, z: 2.1 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = keys(t);
    if (t > R0 && t < tMilliemes) {
      // on suit le premier front de dominos
      const w = E(t, R0, R0 + 0.5) * (1 - E(t, tMilliemes - 0.6, tMilliemes));
      return { x: lerp(c.x, front(1, t) + 180, w), y: c.y, z: c.z };
    }
    if (t >= V0) return { x: Math.min(front(4, t) + 220, X1 - 600), y: c.y, z: c.z };
    return c;
  };
  S.ones = (t) => (t > R0 && t < V1 + 0.5) || (t > tMessage - 0.2 && t < N1);
}
