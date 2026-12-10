/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : la rue sous la pluie. Les « doigts de mamie », le pneu dont les rainures chassent l'eau, les plis du doigt
// qui feraient pareil, puis les orteils (eux aussi fripent) et nos lointains ancêtres qui marchaient sous la pluie.
{
  const S = set("D", [
    ["board", 0.85],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const D0 = T("d"),
    tMamie = cue("d-1", "mamie"),
    D2 = cue("d-2"),
    tPneu = cue("d-2", "pneu"),
    tRainures = cue("d-2", "rainures"),
    tChassent = cue("d-2", "chassent"),
    tGlisser = cue("d-2", "glisser"),
    tPlis = cue("d-2", "plis"),
    tPareil = cue("d-2", "pareil"),
    tSenVa = cue("d-2", "va,"),
    tTiens = cue("d-2", "tiens"),
    tMouilles = cue("d-2", "mouillés"),
    X0 = cue("d-3") - 0.3,
    X1 = cue("d-4") - 0.2,
    tTerrain = cue("d-4", "terrain"),
    tOrteils = cue("d-4", "orteils"),
    D5 = cue("d-5"),
    tAussi = cue("d-5", "Aussi"),
    tPratique = cue("d-5", "pratique"),
    tAncetres = cue("d-5", "ancêtres"),
    tMarcher = cue("d-5", "marcher"),
    E0 = T("e");
  const ROAD = 800;
  const tCar = tPneu - 0.9; // la voiture arrive
  const carX = (t) =>
    lerp(2500, 1330, EASES.out(lin(t, tCar, tCar + 1.1))) -
    2600 * EASES.in(lin(t, X1 + 0.9, X1 + 2.0));
  const tStep = tOrteils - 0.35; // le pied se pose dans la flaque
  S.ones = (t) =>
    (t > tCar && t < tCar + 1.2) ||
    (t > tStep - 0.2 && t < tStep + 0.7) ||
    (t > X1 + 0.9 && t < X1 + 2.0);
  S.jump = jumpAt([[tStep + 0.2, 0.5]]);
  sfx(D0, "pluie", 0.3);
  sfx(D0 + 12, "pluie", 0.3);
  sfx(X1, "pluie", 0.3);
  sfx(tMamie, "pop", 0.5);
  sfx(tCar + 0.2, "whoosh", 0.35);
  sfx(tRainures - 0.3, "pop", 0.5);
  sfx(tPlis - 0.2, "pop", 0.5);
  sfx(tTerrain - 0.2, "pop-gros", 0.4);
  sfx(tStep + 0.2, "plouf", 0.55);
  S.cam = camKeys([
    [D0, { x: 700, y: 560, z: 1.2 }, "hold"],
    [tMamie, { x: 560, y: 480, z: 1.6 }],
    [D2, { x: 565, y: 476, z: 1.66 }, "lin"],
    [tPneu + 0.3, { x: 1150, y: 600, z: 1.15 }],
    [tRainures - 0.4, { x: 1160, y: 600, z: 1.2 }, "lin"],
    [tRainures + 0.4, { x: 1330, y: 440, z: 1.5 }],
    [tGlisser + 0.6, { x: 1335, y: 436, z: 1.58 }, "lin"],
    [tPlis + 0.2, { x: 960, y: 470, z: 1.1 }],
    [tPareil, { x: 955, y: 468, z: 1.13 }, "lin"],
    [tSenVa, { x: 600, y: 440, z: 1.55 }],
    [tTiens, { x: 604, y: 436, z: 1.6 }, "lin"],
    [tMouilles, { x: 960, y: 480, z: 1.08 }],
    [X0, { x: 960, y: 476, z: 1.12 }, "lin"],
    // retour dans la rue : les orteils, puis les ancêtres
    [X1, { x: 1000, y: 540, z: 1.05 }, "hold"],
    [tTerrain + 0.6, { x: 1010, y: 536, z: 1.1 }, "lin"],
    [tOrteils + 0.2, { x: 520, y: 700, z: 1.7 }],
    [D5, { x: 524, y: 696, z: 1.76 }, "lin"],
    [tPratique + 0.3, { x: 1150, y: 500, z: 1.15 }],
    [tAncetres, { x: 1320, y: 440, z: 1.5 }],
    [E0, { x: 1326, y: 436, z: 1.58 }, "lin"],
  ]);
  // --- le ciel gris, les maisons, les arbres ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3120, 2100),
    fill: "#a9bccd",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  cloud(300, 120, 420, { layer: "board", fill: "#7f8fa3", drift: 14, wrap: 2600, seed: 3, jmp: 0 });
  cloud(1100, 80, 520, { layer: "board", fill: "#8c9bb0", drift: 9, wrap: 2600, seed: 8, jmp: 0 });
  cloud(1800, 160, 380, {
    layer: "board",
    fill: "#7f8fa3",
    drift: 12,
    wrap: 2600,
    seed: 12,
    jmp: 0,
  });
  maison(260, ROAD - 40, { layer: "board", s: 0.85, jmp: 0 });
  maison(1620, ROAD - 40, { layer: "board", s: 0.95, jmp: 0 });
  arbre(820, ROAD - 40, { layer: "board", s: 0.9 });
  arbre(1160, ROAD - 40, { layer: "board", s: 0.7 });
  // la route mouillée et ses flaques
  P({
    pts: band(-600, 2520, ROAD - 46, 1500, 4, 4, 240),
    fill: "#59606e",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({ pts: rect(-600, ROAD - 46, 3120, 16), fill: "#8b95a6", lift: 0, pad: 0, jmp: 0, res: 1 });
  for (let i = 0; i < 7; i++)
    P({ pts: rect(-300 + i * 420, ROAD + 100, 190, 16), fill: "#fbf3dc", lift: 0, pad: 0, jmp: 0 });
  [
    [520, ROAD + 40, 230, 34],
    [1500, ROAD + 150, 300, 40],
    [1000, ROAD + 190, 180, 26],
  ].forEach(([x, y, rx, ry], i) =>
    P({
      pts: oval(x, y, rx, ry, 22),
      smooth: true,
      fill: "#7fb0d8",
      alpha: 0.85,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        sx:
          1 +
          0.02 * Math.sin(t * 3 + i) +
          0.1 * (i === 0 ? Math.max(0, wob(t, tStep + 0.2, 2, 3)) : 0),
      }),
    }),
  );
  // --- la voiture ---
  group(
    {
      pivot: [0, ROAD],
      flow: true,
      show: (t) => t > tCar - 0.1 && t < X1 + 2.1,
      anim: (t) => ({
        x: carX(t),
        y: -5 * Math.abs(Math.sin(t * 9)) * (t < tCar + 1.1 || t > X1 + 0.9 ? 1 : 0.15),
      }),
    },
    () => voiture(0, ROAD, { s: 1.1, fill: "#e4572e", jmp: 0 }),
  );
  // --- la main de Zoé, sous la pluie, et son déguisement de mamie ---
  mainOuverte(560, 900, {
    s: 0.8,
    sleeve: "#d9482f",
    fripe: () => 1,
    wig: (t) => 0.5 * E(t, D0 + 0.4, D0 + 0.8) * (1 - E(t, tPneu, tPneu + 0.5)),
    show: (t) => t < tSenVa + 0.3,
    anim: (t) => ({
      y:
        760 * (1 - EASES.back(lin(t, D0 + 0.1, D0 + 0.6))) +
        760 * EASES.in(lin(t, tPlis - 0.5, tPlis)) +
        4 * Math.sin(t * 2),
      r: -5 + 4 * Math.sin(t * 1.5),
    }),
    more: (base, s, tips) => {
      const [mx, my] = tips[1],
        g = { ...base, tin: tMamie - 0.05, tout: tPneu + 0.2, snd: false };
      // le chignon gris et les petites lunettes rondes
      P({
        ...g,
        pts: blob(mx, my - 26, 44, 34, 9, 3, 0.12),
        smooth: true,
        fill: "#c5ccd8",
        stock: "sugar",
        lift: 9,
        from: [0, -160, 20],
      });
      P({
        ...g,
        pts: rect(mx - 46, my + 30, 92, 34),
        fill: "none",
        lift: 9,
        pad: 8,
        from: [0, -160, -10],
        free: `<g fill="#ffffff" fill-opacity=".35" stroke="${INK}" stroke-width="5"><circle cx="${mx - 18}" cy="${my + 47}" r="15"/><circle cx="${mx + 18}" cy="${my + 47}" r="15"/></g><path d="M${mx - 3} ${my + 47}h6" stroke="${INK}" stroke-width="5"/>`,
      });
      P({
        ...g,
        pts: rect(mx - 16, my + 70, 32, 16),
        fill: "none",
        lift: 9,
        pad: 6,
        from: [0, -160, 0],
        free: `<path d="M${mx - 12} ${my + 74}q12 12 24 0" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      });
    },
  });
  // --- les deux loupes : la gomme du pneu, la peau du doigt ---
  // Dans chacune : en haut la matière (pneu ou peau) avec ses creux, en bas le sol mouillé ; l'eau file par les creux.
  const loupe = (cx, cy, R, kind, t0, t1) => {
    const on = (t) => t > t0 + 0.12 && t < t1 + 0.1;
    // le cadre rond, puis la boîte ronde qui masque ce qui dépasse
    P({
      pts: oval(cx, cy, R + 22, R + 22, 40),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      tin: t0,
      tout: t1,
      from: [0, 0, -30],
      to: [0, 0, 30],
      snd: false,
    });
    const cb = clipbox(cx - R, cy - R, 2 * R, 2 * R, "world", true);
    const base = { into: cb, lift: 0, pad: 0, jmp: 0, show: on };
    P({
      ...base,
      pts: rect(cx - R, cy - R, 2 * R, 2 * R),
      fill: kind ? "#dff3ff" : "#59606e",
      stock: "sugar",
    });
    const GY = cy + R * 0.42; // le sol (la route, ou une vitre)
    // la matière (pneu noir, ou peau) : un corps en haut, et des blocs qui descendent jusqu'au sol
    P({
      ...base,
      pts: rect(cx - R, cy - R, 2 * R, R * 0.8),
      fill: kind ? PEAU : "#2a2f3b",
      stock: "sugar",
    });
    for (let i = -3; i <= 3; i++) {
      const bx = cx + i * (R * 0.44);
      P({
        ...base,
        pad: 4,
        pts: kind
          ? [
              [bx - R * 0.17, cy - R * 0.25],
              [bx + R * 0.17, cy - R * 0.25],
              [bx + R * 0.15, GY - 30],
              [bx, GY - 4],
              [bx - R * 0.15, GY - 30],
            ]
          : rect(bx - R * 0.16, cy - R * 0.25, R * 0.32, GY - 4 - (cy - R * 0.25)),
        smooth: !!kind,
        fill: kind ? PEAU : "#2a2f3b",
        stock: "sugar",
        flow: true,
        anim: (t) => ({ y: 2 * Math.sin(t * 6 + i) }),
      });
    }
    // l'eau sur le sol, et celle qui file dans les creux
    P({ ...base, pts: rect(cx - R, GY - 6, 2 * R, 26), fill: "#5fb0e0" });
    P({
      ...base,
      pts: rect(cx - R, GY + 18, 2 * R, R),
      fill: kind ? "#bcdff2" : "#8b95a6",
      stock: "sugar",
    });
    for (let i = 0; i < 18; i++) {
      const gap = cx + (-2.5 + (i % 6)) * (R * 0.44);
      P({
        ...base,
        pad: 6,
        pts: oval(0, 0, 9, 12, 10),
        smooth: true,
        fill: "#8fd0f5",
        flow: true,
        anim: (t) => {
          const u = (((t * 1.1 + i * 0.173) % 1) + 1) % 1;
          return {
            x: gap + 6 * Math.sin(i + t * 4),
            y: GY - 10 - (GY - cy + R * 0.2) * u,
            a: Math.sin(u * Math.PI),
            s: 1 - 0.3 * u,
          };
        },
      });
    }
  };
  const WX = 1330,
    WY = 400,
    FX2 = 600,
    FY2 = 400,
    LR = 230;
  loupe(WX, WY, LR, 0, tRainures - 0.3, X0 - 0.4);
  loupe(FX2, FY2, LR, 1, tPlis - 0.2, X0 - 0.4);
  // le trait qui relie la loupe à la roue
  P({
    pts: strip(
      [
        [WX - 30, WY + LR + 100],
        [WX - 150, ROAD - 60],
      ],
      14,
      8,
    ),
    fill: "#fbf8f0",
    lift: 9,
    jmp: 0,
    tin: tRainures - 0.1,
    tout: X0 - 0.4,
    snd: false,
  });
  verdict(FX2 + 250, FY2 + 250, true, { r: 62, tin: tTiens, tout: X0 - 0.3, jmp: 0 });
  // --- « tout-terrain ! » ---
  onomato("TOUT-TERRAIN !", tTerrain - 0.25, 420, 120, { size: 96, dur: 1.5, k: 2 });
  // --- le pied dans la flaque : les orteils fripent aussi ---
  const PX = 520,
    PY = ROAD + 30;
  group(
    {
      pivot: [PX, PY],
      flow: true,
      show: (t) => t > tStep - 0.05,
      anim: (t) => ({
        y:
          -760 * (1 - EASES.in(lin(t, tStep, tStep + 0.2))) +
          14 * Math.max(0, wob(t, tStep + 0.2, 3, 5)),
        r: -6 * (1 - lin(t, tStep, tStep + 0.2)) + 2 * Math.sin(t * 1.4),
      }),
    },
    () => {
      // la jambe et le pied, vus de côté
      P({
        pts: rrect(PX - 150, PY - 900, 130, 860, 60),
        fill: PEAU,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1,
      });
      P({
        pts: rrect(PX - 170, PY - 96, 330, 96, 46),
        fill: PEAU,
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      [0, 1, 2, 3, 4].forEach((i) => {
        const r = 34 - i * 4;
        P({
          pts: oval(PX + 120 + i * 30, PY - 30 - i * 2, r * 0.7, r, 12),
          smooth: true,
          fill: PEAU,
          stock: "sugar",
          lift: 8,
          jmp: 0,
          flow: true,
          anim: (t) => ({
            y: -7 * Math.abs(Math.sin(t * 4 + i * 0.8)) * E(t, tStep + 0.4, tStep + 0.8),
          }),
          over: (w, h) =>
            [0, 1]
              .map(
                (j) =>
                  `<path d="M${10 + j * 14} 10q-6 ${h * 0.25} 0 ${h * 0.5}" stroke="#c98f6a" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
              )
              .join(""),
        });
      });
    },
  );
  eclabousse(tStep + 0.2, PX + 40, ROAD + 30, 12, { seed: 41, v: 640, spread: 2.4 });
  verdict(PX + 330, ROAD - 150, true, { r: 60, tin: tAussi, tout: tPratique + 0.2, jmp: 0 });
  // --- la carte des lointains ancêtres ---
  const KX = 1010,
    KY = 150,
    KW = 660,
    KH = 520;
  const tCard = tPratique - 0.1;
  const cardAnim = (t) => ({ x: 1300 * (1 - EASES.out(lin(t, tCard, tCard + 0.5))), r: 3 });
  group(
    {
      pivot: [KX + KW / 2, KY + KH / 2],
      flow: true,
      show: (t) => t > tCard - 0.05,
      anim: cardAnim,
    },
    () => {
      P({
        pts: rect(KX - 24, KY - 24, KW + 48, KH + 48, 5, 4),
        fill: "#fbf8f0",
        stock: "fine",
        lift: 10,
        jmp: 0,
      });
      // le paysage : ciel d'orage, rochers mouillés
      P({ pts: rect(KX, KY, KW, KH), fill: "#8fa5b8", stock: "sugar", lift: 0, pad: 0, jmp: 0 });
      P({ pts: blob(KX + 150, KY + 90, 150, 50, 9, 4, 0.2), fill: "#6f8296", lift: 0, jmp: 0 });
      P({ pts: blob(KX + 470, KY + 70, 170, 54, 9, 6, 0.2), fill: "#6f8296", lift: 0, jmp: 0 });
      [
        [KX + 110, 150, 70],
        [KX + 330, 190, 90],
        [KX + 560, 150, 60],
      ].forEach(([x, rx, ry], i) => {
        const dome = [];
        for (let k = 0; k <= 14; k++) {
          const a = Math.PI + (Math.PI * k) / 14;
          dome.push([clamp(x + rx * Math.cos(a), KX, KX + KW), KY + KH + ry * Math.sin(a)]);
        }
        P({ pts: dome, fill: i === 1 ? "#6b7280" : "#7b8492", stock: "sugar", lift: 1, jmp: 0 });
      });
      // l'ancêtre : il marche pieds nus sur les rochers
      personnage(KX + 320, KY + KH - 240, {
        s: 0.72,
        suit: "#8a5a3a",
        pants: "#8a5a3a",
        hair: "#2a2320",
        coiffe: "boucles",
        anim: (t) => ({ x: 60 * Math.sin((t - tCard) * 0.9), y: -8 * Math.abs(Math.sin(t * 4)) }),
        pose: (t) => ({
          aL: 30 + 24 * Math.sin(t * 4),
          aR: 30 - 24 * Math.sin(t * 4),
          lL: 20 * Math.sin(t * 4),
          lR: -20 * Math.sin(t * 4),
          mouth: 0,
        }),
      });
      // la pluie, dans la carte
      for (let i = 0; i < 12; i++)
        P({
          pts: rect(0, 0, 5, 44),
          fill: "#dff3ff",
          lift: 0,
          pad: 2,
          jmp: 0,
          rot: 14,
          flow: true,
          anim: (t) => {
            const u = (((t * 1.6 + rnd(i * 3 + 5)) % 1) + 1) % 1;
            return {
              x: KX + 30 + rnd(i * 7 + 1) * (KW - 60) - 60 * u,
              y: KY + 10 + (KH - 90) * u,
              a: 0.8,
            };
          },
        });
    },
  );
  // --- la pluie ---
  for (let i = 0; i < 34; i++) {
    const front = i % 6 === 0;
    P({
      layer: front ? "front" : "world",
      pts: rect(0, 0, front ? 9 : 5, front ? 90 : 56),
      fill: "#dff3ff",
      lift: 0,
      pad: 2,
      jmp: 0,
      rot: 14,
      flow: true,
      anim: (t) => {
        const sp = 1.3 + rnd(i * 3 + 1) * 0.7;
        const u = (((t * sp + rnd(i * 7 + 2)) % 1) + 1) % 1;
        return {
          x: -200 + rnd(i * 5 + 3) * 2500 - 260 * u,
          y: -120 + 1250 * u,
          a: front ? 0.5 : 0.75,
        };
      },
    });
  }
  label(110, 930, "les rainures du pneu chassent l'eau", {
    tin: tChassent,
    tout: tPlis - 0.3,
    fs: 54,
  });
  label(110, 930, "les plis du doigt feraient pareil", {
    tin: tPareil,
    tout: tTiens - 0.2,
    fs: 54,
  });
  label(110, 930, "on tient mieux les objets mouillés", {
    tin: tTiens + 0.2,
    tout: X0 - 0.4,
    fs: 54,
  });
  label(110, 60, "les orteils fripent aussi !", {
    tin: tAussi + 0.2,
    tout: tPratique - 0.2,
    fs: 54,
    rot: -1.5,
  });
  label(110, 930, "pratique pour marcher sous la pluie", {
    tin: tAncetres,
    tout: E0 - 0.3,
    fs: 54,
  });
}
