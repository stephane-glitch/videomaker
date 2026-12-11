/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : noir dans le noir, comment le voir ? Le gaz qui tourne autour chauffe et brille ; la photo des astronomes.
// Décor O : pas un aspirateur ! De loin, on tourne autour tranquillement. Et le plus proche est très, très loin.
// Décor Z : la tablette de Zoé (et la question pour la prochaine fois).
{
  const S = set("D", [
    ["sky", 0],
    ["world", 1],
    ["front", 1.08, 2],
  ]);
  const D0 = T("d"),
    tNoir = cue("d-1", "noir"),
    tComment = cue("d-1", "comment"),
    D2 = cue("d-2") - 0.25,
    tAutour = cue("d-2", "autour"),
    tGaz = cue("d-2", "gaz"),
    tTourne = cue("d-2", "tourne"),
    tChauffe = cue("d-2", "chauffe"),
    tBrille = cue("d-2", "brille"),
    tAnneau = cue("d-2", "anneau"),
    tAstro = cue("d-2", "astronomes"),
    tReussi = cue("d-2", "réussi"),
    tPhoto = cue("d-2", "photo"),
    O0 = cue("d-3") - 0.25;
  const H = [1040, 460];
  const glow = (t) => E(t, tChauffe - 0.2, tBrille + 0.4);
  sfx(D0 + 0.2, "vent", 0.12);
  sfx(tComment, "pop", 0.4);
  sfx(tGaz, "whoosh", 0.3);
  sfx(tChauffe, "feu", 0.35);
  sfx(tBrille, "chime", 0.45);
  sfx(tReussi + 0.2, "tic", 0.5);
  sfx(tPhoto - 0.25, "zap", 0.3);
  sfx(tPhoto, "pop-gros", 0.4);
  S.cam = camKeys([
    [D0, { x: 960, y: 520, z: 1.0 }, "hold"],
    [tComment, { x: 980, y: 500, z: 1.12 }, "lin"],
    [D2, { x: 1000, y: 480, z: 1.3 }, "lin"],
    [tGaz, { x: H[0], y: H[1], z: 1.2 }],
    [tChauffe, { x: H[0], y: H[1], z: 1.3 }, "lin"],
    [tBrille + 0.2, { x: H[0], y: H[1], z: 1.7 }],
    [tAstro - 0.3, { x: H[0], y: H[1], z: 1.8 }, "lin"],
    [tAstro + 0.4, { x: 900, y: 580, z: 1.0 }],
    [tPhoto - 0.4, { x: 890, y: 584, z: 1.05 }, "lin"],
    [tPhoto + 0.2, { x: 700, y: 520, z: 1.4 }],
    [O0, { x: 694, y: 516, z: 1.48 }, "lin"],
  ]);
  cielEtoile("sky", { n: 70 });
  // --- le trou noir : au début on ne voit rien (un rond noir sur fond noir), puis le gaz s'allume ---
  trouNoir(H[0], H[1], {
    glow,
    anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 3) + 0.1 * Math.max(0, wob(t, tBrille, 2.5, 4)) }),
  });
  // la loupe qui le cherche
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t < tGaz + 0.3,
      anim: (t) => ({
        x: 700 + 380 * Math.sin((t - D0) * 1.3),
        y: 480 + 200 * Math.sin((t - D0) * 2.1 + 1),
        r: 8 * Math.sin(t * 2),
        s: 1 - E(t, tGaz - 0.2, tGaz + 0.3),
      }),
    },
    () => {
      P({
        pts: rrect(70, 90, 44, 190, 20),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
        rot: -38,
        pivot: [92, 100],
      });
      P({
        pts: oval(0, 0, 140, 140, 30),
        smooth: true,
        fill: "#bfe6ff",
        alpha: 0.22,
        lift: 0,
        jmp: 0,
      });
      P({
        pts: oval(0, 0, 150, 150, 30),
        smooth: true,
        fill: "none",
        lift: 7,
        jmp: 0,
        pad: 16,
        free: `<circle r="142" fill="none" stroke="#c9ccd2" stroke-width="18"/>`,
      });
    },
  );
  letters("?", 1480, 170, {
    size: 150,
    tin: tComment,
    tout: tAutour + 0.3,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // le gaz : des bouffées grises arrivent, se mettent à tourner, chauffent
  for (let i = 0; i < 12; i++) {
    const a0 = (i / 12) * TAU,
      r0 = 900 + rnd(i) * 300;
    P({
      pts: blob(0, 0, 60, 34, 9, i, 0.25),
      smooth: true,
      fill: "#9aa6c0",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tGaz - 0.3 && glow(t) < 0.98,
      anim: (t) => {
        const u = EASES.out(lin(t, tGaz - 0.3 + i * 0.05, tTourne + 0.5)),
          a = a0 + (t - tGaz) * 2.2,
          r = lerp(r0, 270, u);
        return {
          x: H[0] + r * Math.cos(a) * 0.97 + r * 0.08 * Math.sin(a),
          y: H[1] + r * 0.33 * Math.sin(a) - r * 0.24 * Math.cos(a),
          r: (a * 180) / Math.PI + 90,
          a: 0.9 * (1 - glow(t)),
          s: 1 - 0.3 * u,
        };
      },
    });
  }
  // --- les astronomes : une grande antenne, sur une colline ---
  P({
    layer: "front",
    pts: band(-300, 2300, 930, 1400, 5, 30, 200),
    fill: "#0a0d1e",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  group(
    {
      pivot: [330, 960],
      flow: true,
      show: (t) => t > tAstro - 0.6,
      anim: (t) => ({
        y: 500 * (1 - EASES.back(lin(t, tAstro - 0.6, tAstro))),
        r: 2 * Math.sin(t * 1.5),
      }),
    },
    () => {
      P({
        pts: [
          [300, 960],
          [330, 760],
          [360, 960],
        ],
        fill: "#8a8f98",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: [
          [190, 690],
          [250, 800],
          [400, 800],
          [470, 620],
          [330, 730],
        ],
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        rot: -6,
        pivot: [330, 760],
      });
      P({
        pts: rect(326, 640, 8, 110),
        fill: "#c9ccd2",
        lift: 1,
        jmp: 0,
        rot: 34,
        pivot: [330, 750],
      });
    },
  );
  // le flash, puis la photo (floue, orange : la vraie ressemble à ça !)
  P({
    layer: "front",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#ffffff",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > tPhoto - 0.3 && t < tPhoto + 0.3,
    anim: (t) => ({ a: 0.85 * Math.max(0, 1 - Math.abs(t - tPhoto + 0.15) * 7) }),
  });
  P({
    pts: rect(380, 250, 520, 560, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    jmp: 0.3,
    rot: -6,
    tin: tPhoto - 0.1,
    from: [0, -400, 20],
    over: (w, h) =>
      `<defs><radialGradient id="eht" cx="0.5" cy="0.54" r="0.5"><stop offset="0" stop-color="#000"/><stop offset=".3" stop-color="#1a0500"/><stop offset=".48" stop-color="#ff9a2e"/><stop offset=".62" stop-color="#b8450a"/><stop offset=".9" stop-color="#000"/></radialGradient></defs>` +
      `<rect x="${w * 0.07}" y="${h * 0.06}" width="${w * 0.86}" height="${h * 0.74}" fill="#000"/><ellipse cx="${w * 0.5}" cy="${h * 0.43}" rx="${w * 0.3}" ry="${w * 0.3}" fill="url(#eht)"/><ellipse cx="${w * 0.5}" cy="${h * 0.56}" rx="${w * 0.2}" ry="${w * 0.08}" fill="#ffd27a" opacity=".5"/>` +
      `<text x="${w / 2}" y="${h * 0.92}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">2019</text>`,
  });
  label(110, 930, "le gaz qui tourne autour chauffe et brille", {
    tin: tChauffe + 0.2,
    tout: tAstro - 0.1,
    fs: 54,
  });
  label(110, 930, "la première photo d'un trou noir", {
    tin: tPhoto + 0.3,
    tout: O0 - 0.2,
    fs: 56,
  });
}
{
  const S = set("O", [
    ["sky", 0],
    ["world", 1],
  ]);
  const O0 = cue("d-3") - 0.25,
    tAspirer = cue("d-3", "aspirer"),
    O4 = cue("d-4") - 0.25,
    tRisque = cue("d-4", "risque"),
    tAspirateur = cue("d-4", "aspirateur"),
    tLoin = cue("d-4", "loin"),
    tTourne = cue("d-4", "tourne"),
    tTranq = cue("d-4", "tranquillement"),
    tProche = cue("d-4", "proche"),
    tTres = cue("d-4", "très"),
    tLoin2 = cue("d-4", "loin", 1),
    Z0 = T("z");
  const H = [1250, 500],
    TE = [-2400, 620]; // la Terre, très loin à gauche
  const tombe = (t) => E(t, tAspirateur + 0.3, tAspirateur + 1.0);
  sfx(O0 + 0.2, "souffle", 0.4);
  sfx(tAspirer, "souffle", 0.35);
  sfx(tRisque, "chime", 0.4);
  sfx(tAspirateur + 0.2, "pop-gros", 0.4);
  sfx(tProche, "whoosh", 0.35);
  sfx(tLoin2, "pop", 0.4);
  S.cam = camKeys([
    [O0, { x: 1000, y: 540, z: 1.15 }, "hold"],
    [O4, { x: 1010, y: 536, z: 1.24 }, "lin"],
    [tAspirateur, { x: 1020, y: 530, z: 1.3 }, "lin"],
    [tLoin, { x: H[0], y: H[1] + 20, z: 0.9 }],
    [tProche - 0.3, { x: H[0], y: H[1] + 20, z: 0.94 }, "lin"],
    // le long voyage vers la gauche : jusqu'à la Terre
    [tLoin2 + 0.3, { x: TE[0] + 420, y: 560, z: 1.0 }, "io"],
    [Z0, { x: TE[0] + 400, y: 564, z: 1.05 }, "lin"],
  ]);
  cielEtoile("sky", { n: 70 });
  // des étoiles de plus dans le monde, pour sentir le voyage
  for (let i = 0; i < 46; i++) {
    const x = -2900 + rnd(i * 3 + 1) * 4400,
      y = rnd(i * 5 + 2) * 1080,
      r = 8 + rnd(i * 7) * 12;
    P({
      pts: starPts(x, y, r, r * 0.42, 4, i),
      fill: i % 4 ? "#ffffff" : "#ffe9a0",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.25 * Math.sin(t * 3 + i) }),
    });
  }
  // les orbites tranquilles (en pointillés) et deux planètes
  const ORB = [
    [520, 170, 0.5, "#8fd3ff", 44],
    [760, 250, 0.32, "#d9486e", 60],
  ];
  ORB.forEach(([a, b, w, c, r], k) => {
    P({
      pts: oval(H[0], H[1], a, b, 40),
      smooth: true,
      fill: "none",
      lift: 0,
      jmp: 0,
      pad: 10,
      rot: -14,
      pivot: H,
      free: `<ellipse cx="${H[0]}" cy="${H[1]}" rx="${a}" ry="${b}" fill="none" stroke="#fbf8f0" stroke-width="5" stroke-dasharray="6 22" stroke-linecap="round" opacity=".7"/>`,
      tin: tLoin - 0.2 + k * 0.15,
      from: [0, 0, 0],
      snd: false,
    });
    [false, true].forEach((devant) =>
      P({
        pts: oval(0, 0, r, r, 18),
        smooth: true,
        fill: c,
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        show: (t) => t > tLoin - 0.3 && Math.sin(t * w * 2 + k * 2) > 0 === devant,
        anim: (t) => {
          const q = t * w * 2 + k * 2,
            ex = a * Math.cos(q),
            ey = b * Math.sin(q),
            T2 = (-14 * Math.PI) / 180;
          return {
            x: H[0] + ex * Math.cos(T2) - ey * Math.sin(T2),
            y: H[1] + ex * Math.sin(T2) + ey * Math.cos(T2),
            s: EASES.back(lin(t, tLoin - 0.3, tLoin + 0.1)),
          };
        },
        over: (W, Hh) =>
          `<ellipse cx="${W * 0.36}" cy="${Hh * 0.34}" rx="${W * 0.14}" ry="${Hh * 0.1}" fill="#fff" opacity=".5"/>`,
      }),
    );
    if (k === 0) trouNoir(H[0], H[1], { s: 0.8 });
  });
  // --- « il va nous aspirer ? » : l'aspirateur imaginaire ---
  group(
    {
      pivot: [560, 620],
      flow: true,
      show: (t) => t < tAspirateur + 1.1,
      anim: (t) => ({
        x: -700 * (1 - EASES.out(lin(t, O0, O0 + 0.5))) + 4 * Math.sin(t * 30),
        y: 900 * tombe(t) * tombe(t),
        r: -60 * tombe(t),
      }),
    },
    () => {
      // le tuyau
      P({
        pts: curveStrip(
          [
            [620, 600],
            [760, 480],
            [900, 520],
            [1010, 500],
          ],
          40,
        ),
        fill: "#6d727a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: [
          [1000, 470],
          [1090, 440],
          [1090, 560],
          [1000, 530],
        ],
        fill: "#2a2f3a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      // la cuve, les roues
      [470, 640].forEach((x) =>
        P({
          pts: oval(x, 730, 44, 44, 14),
          smooth: true,
          fill: "#2a2f3a",
          stock: "sugar",
          lift: 4,
          jmp: 0,
        }),
      );
      P({
        pts: rrect(400, 520, 300, 200, 80),
        fill: "#d9482f",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="30" fill="#fbf8f0"/><rect x="${w * 0.5}" y="${h * 0.3}" width="${w * 0.36}" height="20" rx="10" fill="#8a1f14"/>`,
      });
    },
  );
  // les étoiles qu'il « aspire »
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(0, 0, 18, 8, 4, i),
      fill: "#ffe9a0",
      lift: 0,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t < tAspirateur + 0.3,
      anim: (t) => {
        const u = ((((t - O0) * 0.9 + i / 6) % 1) + 1) % 1;
        return {
          x: lerp(1500 + (i % 3) * 60, 1090, u),
          y: lerp(200 + i * 110, 500, u),
          s: 1 - 0.7 * u,
          r: t * 200,
        };
      },
    });
  verdict(700, 420, false, { r: 70, tin: tRisque + 0.6, tout: tAspirateur + 0.8, jmp: 0 });
  // --- la Terre, très loin ---
  terre(TE[0], TE[1], 130, { seed: 2 });
  P({
    pts: rect(TE[0] + 170, TE[1] - 6, H[0] - TE[0] - 420, 12),
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 10,
    res: 1,
    free: `<path d="M${TE[0] + 170} ${TE[1]}L${H[0] - 300} ${H[1] + 40}" stroke="#ffe9a0" stroke-width="8" stroke-dasharray="4 30" stroke-linecap="round"/>`,
    tin: tProche - 0.4,
    from: [0, 0, 0],
    snd: false,
  });
  label(110, 930, "pas un aspirateur : de loin, on tourne autour", {
    tin: tTourne - 0.2,
    tout: tProche - 0.2,
    fs: 52,
  });
  label(110, 930, "le plus proche : 1 500 ans de voyage… pour la lumière", {
    tin: tLoin2 + 0.2,
    tout: Z0 - 0.2,
    fs: 50,
  });
}
{
  const S = set("Z", [
    ["board", 1],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const Z0 = T("z"),
    tOuf = cue("z-1", "Ouf"),
    tTablette = cue("z-1", "tablette"),
    tTiens = cue("z-1", "Tiens"),
    tDis = cue("z-1", "Dis"),
    tSait = cue("z-1", "sait"),
    tDoigt = cue("z-1", "doigt"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const TXc = 960,
    TYc = 540,
    PT = [1080, 520]; // là où le doigt se pose
  const tTouche = tTiens - 0.1,
    tTouche2 = tDoigt - 0.2;
  sfx(tOuf, "pop", 0.35);
  sfx(tTouche, "tic", 0.5);
  sfx(tTouche + 0.1, "chime", 0.35);
  sfx(tTouche2, "tic", 0.5);
  S.cam = camKeys([
    [Z0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tTablette, { x: 960, y: 550, z: 1.1 }, "lin"],
    [tTiens + 0.4, { x: 1000, y: 540, z: 1.25 }],
    [tDis, { x: 1004, y: 538, z: 1.3 }, "lin"],
    [tDoigt, { x: 1030, y: 530, z: 1.45 }],
    [Z2, { x: 1032, y: 530, z: 1.5 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 560, z: 1.0 }],
    [END, { x: 960, y: 554, z: 1.05 }, "lin"],
  ]);
  // le bureau
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#b3572c",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(120, 80, 300, 380, 3, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 3,
    jmp: 0,
    rot: -8,
    over: (w, h) =>
      Array.from(
        { length: 7 },
        (_, k) =>
          `<path d="M30 ${50 + k * 44}h${w - 60 - (k % 3) * 40}" stroke="#bfc6d0" stroke-width="7" stroke-linecap="round"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: rrect(1600, 760, 60, 300, 20),
    fill: "#f2b134",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 30,
  });
  // la tablette
  P({
    pts: rrect(TXc - 620, TYc - 400, 1240, 800, 50),
    fill: "#2a2f3a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
  });
  const cb = clipbox(TXc - 570, TYc - 350, 1140, 700, "world", false);
  P({
    into: cb,
    pts: rect(TXc - 570, TYc - 350, 1140, 700),
    fill: NUIT,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 30; i++) {
    const x = TXc - 560 + rnd(i * 3 + 1) * 1120,
      y = TYc - 340 + rnd(i * 5 + 2) * 680,
      r = 6 + rnd(i * 7) * 9;
    P({
      into: cb,
      pts: starPts(x, y, r, r * 0.42, 4, i),
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * 3 + i) }),
    });
  }
  // l'image du trou noir : elle grossit quand Zoé touche l'écran
  const zoom = (t) => 1 + 0.3 * EASES.back(lin(t, tTouche, tTouche + 0.5)) + 0.03 * Math.sin(t * 3);
  [
    [330, 110, FEU],
    [236, 70, OR],
  ].forEach(([a, b, c]) =>
    P({
      into: cb,
      pts: oval(TXc - 120, TYc + 10, a, b, 30),
      smooth: true,
      fill: c,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      rot: -14,
      pivot: [TXc - 120, TYc + 10],
      flow: true,
      anim: (t) => ({ s: zoom(t) }),
    }),
  );
  P({
    into: cb,
    pts: oval(TXc - 120, TYc + 10, 128, 128, 30),
    smooth: true,
    fill: "#ffe9a0",
    lift: 0,
    jmp: 0,
    pivot: [TXc - 120, TYc + 10],
    flow: true,
    anim: (t) => ({ s: zoom(t) }),
  });
  P({
    into: cb,
    pts: oval(TXc - 120, TYc + 10, 117, 117, 30),
    smooth: true,
    fill: "#05060c",
    lift: 0,
    jmp: 0,
    pivot: [TXc - 120, TYc + 10],
    flow: true,
    anim: (t) => ({ s: zoom(t) }),
  });
  // les ronds qui partent du doigt : l'écran a « senti » le toucher
  [tTouche, tTouche2].forEach((tt) =>
    [0, 1, 2].forEach((k) =>
      P({
        pts: oval(PT[0], PT[1], 60, 60, 24),
        smooth: true,
        fill: "none",
        lift: 0,
        jmp: 0,
        pad: 12,
        free: `<circle cx="${PT[0]}" cy="${PT[1]}" r="56" fill="none" stroke="#8fd3ff" stroke-width="9"/>`,
        pivot: PT,
        flow: true,
        show: (t) => t > tt + k * 0.18 && t < tt + 1.1 + k * 0.18,
        anim: (t) => {
          const u = lin(t, tt + k * 0.18, tt + 1.1 + k * 0.18);
          return { s: 0.3 + 2.2 * u, a: 1 - u };
        },
      }),
    ),
  );
  // le doigt
  const pose = (t) =>
    EASES.out(lin(t, tTouche - 0.5, tTouche)) * (1 - E(t, tTouche + 0.9, tTouche + 1.3)) +
    EASES.out(lin(t, tTouche2 - 0.4, tTouche2));
  group(
    { pivot: [PT[0] + 40, 1200], flow: true, anim: (t) => ({ y: 640 * (1 - pose(t)), r: -16 }) },
    () => {
      P({
        pts: rrect(PT[0] - 20, PT[1] - 24, 140, 900, 70),
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 14,
        jmp: 0,
        res: 1,
      });
      P({
        pts: rrect(PT[0] + 6, PT[1] - 10, 88, 96, 40),
        fill: "#fbe3d0",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
    },
  );
  letters("?", 1500, 170, {
    size: 150,
    tin: tSait,
    tout: Z2 + 0.6,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  label(170, 60, "La prochaine fois : comment marche un écran tactile ?", {
    tin: tProch + 0.2,
    fs: 50,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
