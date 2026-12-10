/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : le lac en hiver, vu en coupe. La glace flotte : elle fait un couvercle, et dessous l'eau reste liquide
// (4 °C au fond), les poissons sont à l'abri. Puis « et si la glace coulait ? » : elle s'entasserait au fond, couche
// après couche, et le lac gèlerait tout entier… avant de revenir au vrai lac.
{
  const S = set("E", [
    ["board", 0.85],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const E0 = T("e"),
    E2 = cue("e-2"),
    tPoissons = cue("e-2", "poissons"),
    tHiver = cue("e-2", "hiver"),
    tGele = cue("e-2", "gèle"),
    tCouvercle = cue("e-2", "couvercle"),
    tDessous = cue("e-2", "dessous"),
    E3 = cue("e-3"),
    tFond = cue("e-3", "fond"),
    tQuatre = cue("e-3", "quatre"),
    tPoissons3 = cue("e-3", "poissons"),
    tPrintemps = cue("e-3", "printemps"),
    tTranq = cue("e-3", "tranquilles"),
    E4 = cue("e-4"),
    tSink = cue("e-4", "coulait"),
    tEntasse = cue("e-5", "entasserait"),
    tCouche = cue("e-5", "couche"),
    tGeant = cue("e-5", "géant"),
    tAvec = cue("e-5", "Avec"),
    E6 = cue("e-6"),
    tSurg = cue("e-6", "surgelés"),
    tNon = cue("e-6", "Non"),
    tRew = cue("e-6", "merci") + 0.3,
    F0 = T("f");
  // --- la cuvette du lac ---
  const TOP = 430,
    BOT = 930,
    XL = 300,
    XR = 1620,
    SLOPE = 120;
  const edgeL = (y) => XL + (SLOPE * (y - TOP)) / (BOT - TOP),
    edgeR = (y) => XR - (SLOPE * (y - TOP)) / (BOT - TOP);
  const LID = 50; // épaisseur de la glace
  const ice = (t) => EASES.io(lin(t, tGele - 0.2, tGele + 1.1)); // le couvercle se forme, des rives vers le milieu
  const whatif = (t) => E(t, E4, E4 + 0.6) * (1 - E(t, tRew, tRew + 0.4));
  // les couches de glace qui s'entassent (dans l'histoire imaginée)
  const ROWS = 8,
    COLS = 5,
    RH = (BOT - TOP) / ROWS;
  const rowT = (r) => (r === 0 ? tSink : lerp(tEntasse, tGeant - 1.0, (r - 1) / (ROWS - 2)));
  S.ones = (t) => (t > tSink - 0.1 && t < tSink + 0.9) || (t > tRew - 0.1 && t < tRew + 0.7);
  S.jump = jumpAt([[tSink, 0.6]]);
  sfx(E0 + 0.2, "vent", 0.22);
  sfx(tGele, "glacons", 0.45);
  sfx(tGele + 0.5, "craque", 0.25);
  sfx(tSink, "craque", 0.6);
  sfx(tSink + 0.5, "plouf", 0.4);
  for (let r = 1; r < ROWS; r++) sfx(rowT(r) + 0.5, "tic", 0.5);
  sfx(tRew, "whoosh", 0.35);
  sfx(tRew + 0.5, "chime", 0.4);
  // le poisson à l'écharpe, en hiver : il reste là
  const FX = 1150,
    FY = 835;
  S.cam = camKeys([
    [E0, { x: 960, y: 500, z: 1.0 }, "hold"],
    [E2, { x: 960, y: 512, z: 1.06 }, "lin"],
    [tPoissons + 0.4, { x: 900, y: 680, z: 1.6 }],
    [tHiver, { x: 905, y: 678, z: 1.64 }, "lin"],
    [tGele + 0.3, { x: 960, y: 470, z: 1.22 }],
    [tCouvercle, { x: 960, y: 466, z: 1.28 }, "lin"],
    [tDessous + 0.6, { x: 960, y: 650, z: 1.25 }],
    [E3, { x: 962, y: 656, z: 1.3 }, "lin"],
    [tFond + 0.5, { x: 1130, y: 800, z: 1.7 }],
    [tPoissons3, { x: 1135, y: 804, z: 1.76 }, "lin"],
    [tPrintemps, { x: FX, y: FY - 20, z: 2.1 }],
    [E4, { x: FX + 4, y: FY - 22, z: 2.2 }, "lin"],
    [E4 + 0.8, { x: 960, y: 560, z: 1.0 }],
    [tEntasse, { x: 960, y: 566, z: 1.04 }, "lin"],
    [tCouche + 0.3, { x: 960, y: 700, z: 1.3 }],
    [tGeant - 0.6, { x: 960, y: 690, z: 1.34 }, "lin"],
    [tGeant + 0.2, { x: 960, y: 600, z: 1.08 }],
    [tAvec, { x: 960, y: 604, z: 1.12 }, "lin"],
    [tAvec + 0.6, { x: FX, y: FY - 20, z: 2.0 }],
    [tNon, { x: FX + 4, y: FY - 24, z: 2.1 }, "lin"],
    [tRew + 0.5, { x: 960, y: 540, z: 1.05 }],
    [F0, { x: 960, y: 534, z: 1.1 }, "lin"],
  ]);
  // --- le ciel d'hiver, les collines, les sapins ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3120, 2100),
    fill: "#cfdcf2",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  cloud(300, 150, 260, { layer: "board", drift: 9, wrap: 2400, seed: 3, jmp: 0 });
  cloud(1300, 90, 320, { layer: "board", drift: 6, wrap: 2400, seed: 8, jmp: 0 });
  [
    [200, 400, 520, 170],
    [960, 420, 640, 140],
    [1700, 400, 560, 180],
  ].forEach(([x, y, w, h], i) =>
    P({
      layer: "board",
      pts: blob(x, y, w, h, 12, i + 2, 0.08),
      smooth: true,
      fill: i === 1 ? "#e9f0fb" : "#f4f8fd",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      res: 1,
    }),
  );
  sapin(520, 400, { layer: "board", s: 0.7 });
  sapin(1250, 396, { layer: "board", s: 0.6 });
  sapin(1420, 404, { layer: "board", s: 0.8 });
  // --- la terre, les rives enneigées ---
  P({
    pts: rect(-700, TOP - 6, 3320, 1500),
    fill: "#7a5c44",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  sapin(120, TOP + 6, { s: 1.1 });
  sapin(-60, TOP + 10, { s: 0.9 });
  maison(1800, TOP + 8, { s: 0.62, jmp: 0 });
  sapin(1960, TOP + 10, { s: 1.0 });
  [
    [-700, XL + 14],
    [XR - 14, 2620],
  ].forEach(([a, b], i) =>
    P({
      pts: band(a, b, TOP - 20, TOP + 26, i + 5, 7, 120),
      fill: "#fbfdff",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      res: 1,
    }),
  );
  // --- l'eau du lac ---
  P({
    pts: [
      [XL, TOP],
      [XR, TOP],
      [edgeR(BOT), BOT],
      [edgeL(BOT), BOT],
    ],
    fill: "#3f8fcf",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.45}" width="${w}" height="${h * 0.55}" fill="#1f5f96" opacity=".35"/><rect x="0" y="${h * 0.75}" width="${w}" height="${h * 0.25}" fill="#17456e" opacity=".3"/><rect x="0" y="0" width="${w}" height="10" fill="#bfe6ff"/>`,
  });
  // le fond : du sable, des cailloux, des algues qui ondulent
  P({
    pts: band(edgeL(BOT) - 30, edgeR(BOT) + 30, BOT - 14, BOT + 40, 9, 6, 90),
    fill: "#d9b77a",
    stock: "kraft",
    lift: 1,
    jmp: 0,
  });
  [520, 760, 1010, 1290, 1440].forEach((x, i) => {
    P({
      pts: blob(x + 60, BOT - 22, 36 + (i % 2) * 14, 22, 8, i + 4, 0.18),
      smooth: true,
      fill: "#8b8f98",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
    for (let k = 0; k < 2; k++)
      P({
        pts: curveStrip(
          [
            [x + k * 26, BOT - 10],
            [x + k * 26 - 14, BOT - 60],
            [x + k * 26 + 14, BOT - 110],
            [x + k * 26, BOT - 150 - k * 30],
          ],
          14,
        ),
        fill: k ? "#3a9d6e" : "#2f7a55",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        pivot: [x + k * 26, BOT - 10],
        flow: true,
        anim: (t) => ({ r: 6 * Math.sin(t * 1.1 + i + k * 1.7) * (1 - 0.7 * whatif(t)) }),
      });
  });
  bubbles(edgeL(BOT) + 40, 520, 900, 380, 6, {
    r: 6,
    speed: 40,
    fill: "#cfeaff",
    alpha: 0.8,
    jmp: 0,
    show: (t) => whatif(t) < 0.5,
  });
  // --- les couches de glace de l'histoire imaginée (derrière les poissons, qu'elles emprisonnent) ---
  for (let r = 0; r < ROWS; r++) {
    const yb = BOT - r * RH,
      yt = yb - RH,
      x0 = edgeL((yb + yt) / 2),
      x1 = edgeR((yb + yt) / 2),
      w = (x1 - x0) / COLS;
    for (let c = 0; c < COLS; c++) {
      const t0 = rowT(r) + ((c * 3) % COLS) * 0.09;
      const p = (t) => EASES.io(lin(t, t0, t0 + 0.7)) * (1 - EASES.in(lin(t, tRew, tRew + 0.35)));
      P({
        pts: rect(x0 + c * w + 3, yt + 3, w - 6, RH - 6, r * 7 + c, 3),
        fill: "#e6f4ff",
        alpha: 0.84,
        stock: "sugar",
        lift: 2,
        jmp: 0.4,
        flow: true,
        show: (t) => t > t0 - 0.2 && t < tRew + 0.4,
        anim: (t) => ({
          y: (TOP + LID / 2 - (yt + RH / 2)) * (1 - p(t)),
          r: 8 * Math.sin(p(t) * Math.PI) * (c % 2 ? 1 : -1),
          a: Math.min(1, (t - t0 + 0.2) * 5) * (1 - E(t, tRew + 0.2, tRew + 0.4)),
        }),
        over: (W, H) =>
          `<path d="M14 14L${W * 0.5} 9" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
      });
    }
  }
  // --- les poissons ---
  const FISH = [
    [620, 640, 760, 170, 0.62, 0.0, "#f2812e", 0.9],
    [1010, 570, 720, 200, 0.5, 1.7, "#ffd84a", 0.75],
    [1240, 690, FY, 70, 0.45, 3.1, "#e4572e", 1.0], // celui-là porte une écharpe
    [800, 790, 860, 150, 0.56, 4.4, "#8fd3ff", 0.7],
    [1330, 600, 800, 110, 0.7, 5.6, "#f2b134", 0.6],
  ];
  const fz = FISH.map(([, , yw]) => rowT(Math.min(ROWS - 1, Math.floor((BOT - yw) / RH))) + 0.45); // l'instant où la glace l'emprisonne
  const winter = (t) => E(t, tGele, tDessous + 0.8);
  FISH.forEach(([cx, y0, yw, ax, w, ph, fill, s], i) => {
    const xw = i === 2 ? FX : cx;
    // l'horloge de nage : elle ralentit en hiver, s'arrête dans la glace, repart au retour
    const clock = (t) => {
      const a = Math.min(t, tGele),
        b = Math.max(0, Math.min(t, fz[i]) - tGele),
        c = Math.max(0, t - tRew);
      return a + 0.4 * b + 0.4 * c;
    };
    const stuck = (t) => t > fz[i] && t < tRew + 0.25;
    poisson(0, 0, {
      s,
      fill,
      fin: i % 2 ? "#d99a1f" : "#c9482a",
      big: (t) => t > E4 + 0.3 && t < tRew + 0.3,
      wag: (t) => clock(t) * 7 + i,
      anim: (t) => {
        const a = clock(t) * w + ph,
          k = winter(t);
        return {
          x: lerp(cx, xw, k) + lerp(ax, ax * 0.45, k) * Math.sin(a),
          y:
            lerp(y0, yw, k) +
            10 * Math.sin(clock(t) * 1.3 + i) +
            (stuck(t) ? 0 : 3 * Math.sin(t * 2 + i)),
          sx: Math.cos(a) >= 0 ? 1 : -1,
          r: stuck(t) ? 8 * (i % 2 ? 1 : -1) : 0,
        };
      },
      more:
        i === 2
          ? (base, k) => {
              P({
                ...base,
                pts: rrect(8 * k, -34 * k, 22 * k, 70 * k, 8 * k),
                fill: "#3a9d6e",
                stock: "sugar",
                lift: 4,
              });
              P({
                ...base,
                pts: rrect(-8 * k, 20 * k, 20 * k, 50 * k, 8 * k),
                fill: "#3a9d6e",
                stock: "sugar",
                lift: 4,
                pivot: [4 * k, 24 * k],
                anim: (t) => ({ r: 20 + 10 * Math.sin(t * 2.2) }),
              });
            }
          : undefined,
    });
    // pris dans la glace : un voile de givre par-dessus
    P({
      pts: rrect(-86 * s, -52 * s, 172 * s, 104 * s, 22 * s),
      fill: "#eef8ff",
      alpha: 0.5,
      stock: "sugar",
      lift: 1,
      jmp: 0,
      flow: true,
      show: stuck,
      anim: (t) => {
        const a = clock(t) * w + ph;
        return {
          x: xw + ax * 0.45 * Math.sin(a) - 8 * s,
          y: yw + 10 * Math.sin(clock(t) * 1.3 + i),
          r: 8 * (i % 2 ? 1 : -1),
        };
      },
      over: (W, H) =>
        `<path d="M16 18L${W * 0.5} 10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    });
  });
  // « bien tranquilles » : il dort
  for (let i = 0; i < 3; i++)
    P({
      pts: rect(-18, -18, 36, 36),
      fill: "none",
      lift: 0,
      jmp: 0,
      pad: 4,
      flow: true,
      show: (t) => t > tTranq - 0.2 && t < E4 + 0.3,
      anim: (t) => {
        const u = (((t * 0.6 + i / 3) % 1) + 1) % 1;
        return {
          x: FX + 70 + 60 * u,
          y: FY - 60 - 110 * u,
          s: 0.6 + 0.9 * u,
          a: Math.sin(u * Math.PI),
        };
      },
      free: `<text x="0" y="12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#fbf8f0">z</text>`,
    });
  // --- le couvercle de glace (il se forme à partir des deux rives) ---
  const lidOn = (t) => !(t > tSink && t < tRew + 0.3);
  [-1, 1].forEach((k) =>
    P({
      pts:
        k < 0
          ? [
              [XL, TOP - 4],
              [960, TOP - 4],
              [960, TOP + LID],
              [edgeL(TOP + LID), TOP + LID],
            ]
          : [
              [960, TOP - 4],
              [XR, TOP - 4],
              [edgeR(TOP + LID), TOP + LID],
              [960, TOP + LID],
            ],
      fill: "#eef8ff",
      stock: "sugar",
      lift: 3,
      jmp: 0.3,
      res: 1.5,
      pivot: [k < 0 ? XL : XR, TOP + LID / 2],
      flow: true,
      show: (t) => t > tGele - 0.2 && lidOn(t),
      anim: (t) => ({
        sx: t > tRew ? 1 : Math.max(0.02, ice(t)),
        a: t > tRew ? E(t, tRew + 0.3, tRew + 0.6) : 1,
      }),
      over: (w, h) =>
        `<rect x="0" y="0" width="${w}" height="12" fill="#ffffff"/><path d="M${w * 0.2} ${h * 0.5}l40 12M${w * 0.6} ${h * 0.4}l50 16M${w * 0.8} ${h * 0.7}l-36 -10" stroke="#bcdff2" stroke-width="5" stroke-linecap="round"/>`,
    }),
  );
  // la patineuse : le couvercle est solide !
  const tSk0 = tCouvercle - 0.5;
  const skX = (t) =>
    t < tSk0 + 2.4
      ? lerp(160, 1300, EASES.io(lin(t, tSk0, tSk0 + 2.4)))
      : 960 + 340 * Math.cos((t - tSk0 - 2.4) * 0.9);
  const skDir = (t) => (t < tSk0 + 2.4 ? 1 : -Math.sin((t - tSk0 - 2.4) * 0.9) >= 0 ? 1 : -1);
  personnage(0, TOP - 112, {
    s: 0.5,
    suit: "#d9486e",
    pants: "#2f4a7a",
    coiffe: "couettes",
    hair: "#5a3a26",
    show: (t) => t > tSk0 && t < E4 + 0.6,
    anim: (t) => ({
      x: skX(t),
      r: 9 * skDir(t) + 3 * Math.sin(t * 5),
      y: -6 * Math.abs(Math.sin(t * 2.5)),
    }),
    pose: (t) => ({
      aL: 70 + 14 * Math.sin(t * 5),
      aR: 62 - 14 * Math.sin(t * 5),
      lL: 24 * Math.sin(t * 5),
      lR: -24 * Math.sin(t * 5),
      mouth: 2,
    }),
  });
  // --- les températures ---
  [
    ["0 °C", 1470, TOP + LID + 26, tDessous + 0.2],
    ["4 °C", 1380, BOT - 150, tQuatre - 0.1],
  ].forEach(([txt, x, y, t0]) =>
    P({
      pts: rrect(x, y, 190, 90, 16),
      fill: "#2a2f3b",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      rot: -3,
      tin: t0,
      tout: E4 + 0.3,
      from: [0, -70, -8],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 20}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="#8cf0a0">${txt}</text>`,
    }),
  );
  // la teinte de l'histoire imaginée
  P({
    pts: rect(-700, -500, 3320, 2100),
    fill: "#5a3a8a",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => whatif(t) > 0.02,
    anim: (t) => ({ a: 0.2 * whatif(t) }),
  });
  // la neige qui tombe
  for (let i = 0; i < 26; i++) {
    const front = i % 5 === 0;
    P({
      layer: front ? "front" : "board",
      pts: oval(0, 0, front ? 14 : 6, front ? 14 : 6, 10),
      smooth: true,
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const sp = 60 + rnd(i * 3 + 1) * 70,
          h = front ? 1300 : 470;
        const u = (((t * sp + rnd(i * 7 + 2) * h) % h) + h) % h;
        return {
          x: -100 + rnd(i * 5 + 3) * 2100 + 30 * Math.sin(t * 0.8 + i),
          y: -60 + u,
          a: front ? 0.7 : 0.9,
        };
      },
    });
  }
  // l'étiquette « surgelé » et le refus
  P({
    layer: "fixed",
    res: 1,
    pts: rrect(1090, 110, 560, 170, 22),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    jmp: 0,
    rot: 5,
    tin: tSurg - 0.1,
    tout: tRew,
    from: [200, -160, 14],
    to: [260, -200, 14],
    snd: "pop",
    over: (w, h) =>
      `<rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="14" fill="none" stroke="#2f6fd0" stroke-width="8"/><text x="${w / 2}" y="${h / 2 - 4}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#2f6fd0">POISSON SURGELÉ</text>` +
      Array.from(
        { length: 16 },
        (_, i) =>
          `<rect x="${w / 2 - 110 + i * 14}" y="${h / 2 + 18}" width="${i % 3 ? 5 : 9}" height="34" fill="${INK}"/>`,
      ).join(""),
  });
  verdict(560, 360, false, {
    layer: "fixed",
    res: 1,
    r: 120,
    tin: tNon,
    tout: tRew + 0.15,
    jmp: 0,
  });
  label(110, 930, "en hiver, le lac gèle par le dessus", {
    tin: tGele + 0.4,
    tout: tCouvercle + 0.5,
    fs: 54,
  });
  label(110, 930, "sous la glace, l'eau reste liquide", {
    tin: tDessous + 0.4,
    tout: E3 + 0.3,
    fs: 54,
  });
  label(110, 60, "au fond, 4 °C : les poissons sont à l'abri", {
    tin: tQuatre + 0.5,
    tout: E4 - 0.1,
    fs: 52,
    rot: -1.5,
  });
  label(110, 60, "et si la glace coulait ?", {
    tin: tSink - 0.2,
    tout: tCouche + 0.3,
    fs: 56,
    rot: -1.5,
  });
  label(110, 930, "tout le lac gèlerait !", { tin: tGeant - 0.3, tout: E6 + 0.4, fs: 56 });
}
