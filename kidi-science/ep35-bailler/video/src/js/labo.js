/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : le laboratoire. La vieille idée (bâiller pour faire le plein d'oxygène), l'expérience (deux volontaires,
// l'un respire de l'air normal, l'autre de l'air très riche en oxygène : ils bâillent autant), le tampon « FAUX ».
{
  const S = set("C", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const C0 = T("c"),
    tCru = cue("c-1", "cru"),
    tPlein = cue("c-1", "plein"),
    tAlors = cue("c-2"),
    tRespirer = cue("c-2", "respirer"),
    tRiche = cue("c-2", "riche"),
    tVolont = cue("c-2", "volontaires"),
    tRes = cue("c-2", "Résultat"),
    tAutant = cue("c-2", "autant"),
    C3 = cue("c-3"),
    tFaux = cue("c-3", "faux"),
    tTout = cue("c-4", "faux"),
    tAuj = cue("c-4", "aujourd'hui"),
    tPersonne = cue("c-4", "personne"),
    tRaison = cue("c-4", "raison"),
    D0 = T("d");
  const O2 = "#3a9d6e";
  const tStamp = tTout + 0.05;
  S.ones = (t) =>
    (t > tStamp - 0.4 && t < tStamp + 0.5) || (t > tAutant - 0.2 && t < tAutant + 0.5);
  S.jump = jumpAt([
    [tStamp, 0.9],
    [tAutant, 0.3],
  ]);
  sfx(tStamp, "pop-gros", 0.8);
  sfx(tPlein, "gonfle", 0.4);
  S.cam = camKeys([
    [C0, { x: 400, y: 420, z: 1.5 }],
    [tPlein + 0.6, { x: 410, y: 410, z: 1.6 }, "lin"],
    [tAlors + 0.9, { x: 1230, y: 560, z: 1.14 }],
    [tRes - 0.2, { x: 1240, y: 550, z: 1.18 }, "lin"],
    [tRes + 0.6, { x: 1240, y: 400, z: 1.42 }],
    [C3 - 0.1, { x: 1240, y: 396, z: 1.48 }, "lin"],
    [C3 + 0.7, { x: 420, y: 420, z: 1.4 }],
    [tStamp - 0.1, { x: 420, y: 420, z: 1.46 }, "lin"],
    [tStamp + 0.5, { x: 440, y: 420, z: 1.32 }, "out"],
    [tPersonne, { x: 960, y: 540, z: 1.0 }],
    [D0, { x: 970, y: 536, z: 1.06 }, "lin"],
  ]);
  // --- le labo : carrelage vert d'eau, paillasse, étagère de flacons ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#dcefe6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-grid)" opacity=".35"/>`,
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 900, 1480, 4, 6, 200),
    fill: "#9fc7b8",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(1500, 150, 380, 20, 2, 2),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  [
    ["#8fd3ff", 1530, 60],
    ["#f2b134", 1640, 40],
    ["#d9486e", 1760, 70],
  ].forEach(([c, x, h], i) => {
    P({
      layer: "board",
      pts: [
        [x + 22, 150 - h - 40],
        [x + 48, 150 - h - 40],
        [x + 48, 150 - h],
        [x + 72, 150],
        [x, 150],
        [x + 22, 150 - h],
      ],
      fill: "#eef6fb",
      alpha: 0.9,
      lift: 3,
      jmp: 0,
      extra: (w, hh) => `<rect x="0" y="${hh * 0.55}" width="${w}" height="${hh}" fill="${c}"/>`,
    });
  });
  // --- la carte de la vieille idée : un bâillement = le plein d'oxygène ---
  const KX = 150,
    KY = 150;
  group(
    {
      pivot: [KX + 250, KY],
      flow: true,
      anim: (t) => ({
        r:
          2 * Math.sin(t * 0.8) * 0.5 +
          6 * wob(t, tStamp, 3, 4) +
          70 * EASES.in(lin(t, tRaison, tRaison + 0.9)),
        y: 900 * EASES.in(lin(t, tRaison, tRaison + 0.9)),
      }),
    },
    () => {
      P({
        pts: rect(KX, KY, 520, 560, 5, 3),
        fill: "#fbf3dc",
        stock: "fine",
        lift: 8,
        jmp: 0.3,
        rot: -2,
      });
      P({
        pts: rect(KX + 200, KY - 18, 110, 40, 3, 2),
        fill: "#ead9a6",
        alpha: 0.85,
        lift: 2,
        jmp: 0.3,
      });
      // une tête qui bâille
      P({
        pts: oval(KX + 140, KY + 170, 92, 98, 20),
        smooth: true,
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 3,
        jmp: 0.3,
      });
      P({
        pts: [
          [KX + 50, KY + 150],
          [KX + 60, KY + 90],
          [KX + 130, KY + 62],
          [KX + 210, KY + 80],
          [KX + 232, KY + 150],
          [KX + 190, KY + 110],
          [KX + 100, KY + 112],
        ],
        smooth: true,
        fill: "#5a3a26",
        stock: "sugar",
        lift: 2,
        jmp: 0.3,
      });
      for (const d of [-1, 1])
        P({
          pts: curveStrip(
            [
              [KX + 140 + d * 34 - 13, KY + 150],
              [KX + 140 + d * 34, KY + 157],
              [KX + 140 + d * 34 + 13, KY + 150],
            ],
            6,
          ),
          fill: INK,
          lift: 0,
          jmp: 0.3,
        });
      P({
        pts: oval(KX + 140, KY + 214, 30, 38, 14),
        smooth: true,
        fill: "#6e2030",
        lift: 0,
        jmp: 0.3,
        flow: true,
        pivot: [KX + 140, KY + 200],
        anim: (t) => ({ sy: 0.8 + 0.2 * Math.sin(t * 2.4) }),
      });
      // la flèche et la bouteille d'oxygène qui se remplit
      P({
        pts: arrowPts(KX + 250, KY + 180, 90, 0, 24),
        fill: O2,
        stock: "sugar",
        lift: 3,
        jmp: 0.3,
        flow: true,
        anim: (t) => ({ x: 8 * Math.sin(t * 5) }),
      });
      P({
        pts: rrect(KX + 360, KY + 80, 120, 230, 46),
        fill: "#e9eef4",
        stock: "sugar",
        lift: 4,
        jmp: 0.3,
      });
      P({
        pts: rrect(KX + 396, KY + 50, 48, 40, 10),
        fill: "#8b95a6",
        stock: "sugar",
        lift: 3,
        jmp: 0.3,
      });
      const jb = clipbox(KX + 372, KY + 100, 96, 196, "world");
      P({
        into: jb,
        pts: rect(KX + 372, KY + 100, 96, 196),
        fill: O2,
        stock: "sugar",
        lift: 0,
        pad: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          y:
            170 -
            150 * E(t, tPlein - 0.3, tPlein + 0.9) +
            4 * Math.sin(t * 3) +
            900 * (t > tRaison + 0.05 ? 1 : 0),
        }),
      });
      P({
        pts: rect(KX + 60, KY + 360, 400, 130, 9, 2),
        fill: "#fbf3dc",
        lift: 0,
        jmp: 0.3,
        over: (w, h) =>
          `<text x="${w / 2}" y="54" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">bâiller = le plein</text><text x="${w / 2}" y="112" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${O2}">d'oxygène ?</text>`,
      });
      // le tampon
      P({
        pts: rect(KX + 60, KY + 170, 400, 150, 2, 3),
        fill: "none",
        lift: 10,
        jmp: 0,
        tin: tStamp,
        from: [0, -260, -30],
        snd: false,
        rot: -14,
        pad: 30,
        free: `<rect x="${KX + 66}" y="${KY + 176}" width="388" height="138" rx="18" fill="#fbf3dc" fill-opacity=".7" stroke="#d9482f" stroke-width="14"/><text x="${KX + 260}" y="${KY + 286}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="#d9482f">FAUX</text>`,
      });
    },
  );
  // --- les deux volontaires, leurs masques et leurs bouteilles ---
  const V = [
    {
      x: 1010,
      col: "#aab3c2",
      txt: "air",
      suit: "#f2b134",
      coiffe: "boucles",
      hair: "#2a2320",
      skin: ["#c98f62", "#a8703f"],
      ph: 0,
    },
    {
      x: 1470,
      col: O2,
      txt: 'O<tspan font-size="36" dy="12">2</tspan>',
      suit: "#d9486e",
      coiffe: "queue",
      hair: "#e0992a",
      skin: ["#f6d7b8", "#e4b48e"],
      ph: 0.5,
    },
  ];
  const VY = 640,
    VS = 0.95;
  const NY = (t) => Math.floor(clamp((t - tRes + 0.6) / 0.95, 0, 9)); // nombre de bâillements comptés
  V.forEach((v, i) => {
    const yw = (t) => {
      if (t < tRespirer + 0.8) return 0;
      const c = (t - tRes + 0.6) / 0.95 + v.ph * 0.4,
        u = c - Math.floor(c);
      return E(u, 0.05, 0.25) * (1 - E(u, 0.6, 0.85));
    };
    // la chaise
    P({
      pts: rrect(v.x - 110, VY - 120, 220, 300, 30),
      fill: "#5d6b80",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    // la bouteille et son tuyau
    P({
      pts: rrect(v.x + 150, VY - 40, 110, 290, 44),
      fill: v.col,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tRespirer - 0.2 + i * 0.5,
      from: [0, 120, 0],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.56}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${i ? 60 : 44}" fill="#fbf8f0">${v.txt}</text>`,
    });
    P({
      pts: rrect(v.x + 184, VY - 70, 42, 40, 8),
      fill: "#8b95a6",
      lift: 3,
      jmp: 0,
      tin: tRespirer - 0.2 + i * 0.5,
      snd: false,
    });
    P({
      pts: curveStrip(
        [
          [v.x + 205, VY - 60],
          [v.x + 190, VY - 150],
          [v.x + 90, VY - 110],
          [v.x + 30, VY - 110 * VS],
        ],
        12,
      ),
      fill: "#c5ccd8",
      lift: 6,
      jmp: 0,
      tin: tRespirer + i * 0.5,
      snd: false,
    });
    personnage(v.x, VY, {
      s: VS,
      res: 2.2,
      coiffe: v.coiffe,
      suit: v.suit,
      hair: v.hair,
      skin: v.skin[0],
      skin2: v.skin[1],
      anim: (t) => ({ y: 3 * Math.sin(t * 1.2 + i) - 10 * yw(t) }),
      pose: (t) => {
        const w = yw(t);
        return {
          aL: 14 + 130 * w * (i ? 1 : 0.2),
          aR: 14 + 130 * w * (i ? 0.2 : 1),
          mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
          eyes: w > 0.3 ? 1 : 0,
          head: (i ? 6 : -6) * w,
          lL: -3,
          lR: 3,
        };
      },
    });
    // le masque transparent (on voit la bouche à travers)
    P({
      pts: oval(v.x, VY - 122 * VS, 46, 40, 14),
      smooth: true,
      fill: "#bfe6ff",
      alpha: 0.28,
      lift: 3,
      jmp: 0,
      tin: tRespirer + i * 0.5,
      snd: false,
      flow: true,
      anim: (t) => ({ y: 3 * Math.sin(t * 1.2 + i) - 10 * yw(t), s: 1 + 0.12 * yw(t) }),
      free: `<ellipse cx="${v.x}" cy="${VY - 122 * VS}" rx="44" ry="38" fill="none" stroke="#8b95a6" stroke-width="5"/>`,
    });
    // le compteur de bâillements de chacun
    P({
      layer: "board",
      pts: rrect(v.x - 100, 180, 200, 150, 18),
      fill: "#2a2f3b",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      tin: tRes - 0.1 + i * 0.1,
      tout: tPersonne - 0.1,
      to: [0, -200, 10],
      snd: "pop",
      rot: i ? 2 : -2,
    });
    compteur(
      v.x - 38,
      198,
      1,
      (t) => Math.floor(clamp((t - tRes + 0.6 - (i ? 0.38 : 0)) / 0.95, 0, 9)),
      { layer: "board", w: 76, h: 112, jmp: 0, g: { tin: tRes + i * 0.1, tout: tPersonne - 0.12 } },
    );
  });
  // le signe « égal » entre les deux compteurs
  P({
    pts: rect(1180, 220, 120, 90, 3, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    tin: tAutant - 0.05,
    tout: C3 + 0.3,
    to: [0, -80, 10],
    from: [0, -90, 20],
    snd: "chime",
    over: (w, h) =>
      `<path d="M24 ${h * 0.36}H${w - 24}M24 ${h * 0.66}H${w - 24}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`,
  });
  // --- la chercheuse et son carnet ---
  personnage(720, 660, {
    s: 1.0,
    res: 2,
    coiffe: "long",
    suit: "#fbf8f0",
    pants: "#3a4252",
    hair: "#7a2a2a",
    anim: (t) => ({ y: 3 * Math.sin(t * 1.1), r: 1.2 * Math.sin(t * 0.7) }),
    pose: (t) => {
      const doute = E(t, tPersonne - 0.2, tPersonne + 0.3);
      return {
        aR: 30 + 30 * Math.sin(t * 5) * (t > tRes && t < C3 ? 0.3 : 0) + 110 * doute,
        aL: 40,
        mouth: t > tAutant && t < tAutant + 1 ? 1 : 0,
        eyes: t > tAutant && t < tAutant + 1 ? 2 : 0,
        look: t > C3 && t < tPersonne ? [-7, -2] : [6, 0],
        head: 8 * doute * Math.sin(t * 2.5),
      };
    },
  });
  P({
    pts: rect(650, 640, 90, 120, 4, 2),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    rot: -8,
    extra: (w, h) =>
      `<rect x="10" y="16" width="${w - 20}" height="${h - 28}" fill="#fbf8f0"/><path d="M20 40H${w - 20}M20 60H${w - 20}M20 80H${w - 34}" stroke="#8b95a6" stroke-width="5"/>`,
  });
  // personne n'est sûr : des points d'interrogation
  letters("???", 1080, 120, {
    layer: "fixed",
    size: 150,
    tin: tPersonne + 0.2,
    tout: D0 - 0.2,
    to: [0, -80, 12],
    dt: 0.12,
    jmp: 0,
  });
  label(1000, 930, "ils bâillent exactement autant !", {
    tin: tAutant + 0.2,
    tout: C3 + 0.2,
    fs: 54,
  });
}
