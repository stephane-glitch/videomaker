/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : sous la peau, en coupe. Le poil dans son puits, le muscle minuscule accroché à son pied, le nerf (jaune).
// Le froid arrive, le signal descend, le muscle se contracte : le poil se redresse et une petite bosse gonfle à son pied.
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const B0 = T("b"),
    tPeau = cue("b-1", "peau"),
    tPuits = cue("b-1", "puits"),
    tPied = cue("b-1", "pied"),
    tMuscle = cue("b-1", "muscle"),
    B2 = cue("b-2"),
    tFroid = cue("b-2", "froid"),
    tCerveau = cue("b-2", "cerveau"),
    tSignal = cue("b-2", "signal"),
    tContr = cue("b-2", "contracte"),
    tTire = cue("b-2", "tire"),
    tRedresse = cue("b-2", "redresse"),
    B3 = cue("b-3"),
    tBosse = cue("b-3", "bosse"),
    B4 = cue("b-4"),
    tGonfler = cue("b-4", "gonfler"),
    tMilliers = cue("b-4", "milliers"),
    tBosses = cue("b-4", "bosses"),
    tChair = cue("b-4", "chair"),
    C0 = T("c");
  const SURF = 440; // la surface de la peau
  const EX = [1010, SURF]; // là où le poil sort
  const U = [0.643, -0.766]; // la direction du poil couché (40° de la verticale)
  const pt = (d) => [EX[0] + U[0] * d, EX[1] + U[1] * d];
  const ANG = -32; // de combien le poil tourne en se redressant
  const NERF = "#f2b134",
    MUSCLE = "#d9482f";
  // la contraction (0 → 1), racontée en deux temps
  const c = (t) => 0.3 * E(t, tContr - 0.2, tContr + 0.5) + 0.7 * E(t, tTire, tRedresse + 0.3);
  const cAll = (i, t) => E(t, tMilliers - 0.3 + i * 0.12, tMilliers + 0.2 + i * 0.12); // les autres poils
  const rot = (p, a) => {
    const r = (a * Math.PI) / 180,
      dx = p[0] - EX[0],
      dy = p[1] - EX[1];
    return [
      EX[0] + dx * Math.cos(r) - dy * Math.sin(r),
      EX[1] + dx * Math.sin(r) + dy * Math.cos(r),
    ];
  };
  S.ones = (t) =>
    (t > tTire - 0.1 && t < tRedresse + 0.6) || (t > tMilliers - 0.3 && t < tMilliers + 1.6);
  S.jump = jumpAt([[tRedresse + 0.3, 0.4]]);
  sfx(B0 + 0.2, "whoosh", 0.3);
  sfx(tSignal, "zap", 0.4);
  sfx(tContr, "gonfle", 0.4);
  sfx(tRedresse + 0.25, "pop", 0.6);
  for (let k = 0; k < 5; k++) sfx(tMilliers - 0.2 + k * 0.24, "tic", 0.5);
  S.cam = camKeys([
    [B0, { x: 1040, y: 260, z: 1.3 }],
    [tPeau + 0.5, { x: 980, y: 600, z: 1.0 }],
    [tPuits - 0.3, { x: 975, y: 600, z: 1.03 }, "lin"],
    [tPuits + 0.3, { x: 900, y: 640, z: 1.45 }],
    [tPied, { x: 895, y: 650, z: 1.5 }, "lin"],
    [tMuscle + 0.4, { x: 1020, y: 590, z: 1.5 }],
    [B2, { x: 1030, y: 585, z: 1.55 }, "lin"],
    [tFroid + 0.4, { x: 1000, y: 360, z: 1.2 }],
    [tCerveau, { x: 1010, y: 370, z: 1.23 }, "lin"],
    [tSignal + 0.3, { x: 1200, y: 720, z: 1.3 }],
    [tContr, { x: 1060, y: 600, z: 1.5 }],
    [tTire, { x: 1050, y: 590, z: 1.55 }, "lin"],
    [tRedresse + 0.5, { x: 1000, y: 470, z: 1.2 }],
    [B3, { x: 1000, y: 465, z: 1.24 }, "lin"],
    [tBosse, { x: 1010, y: 440, z: 2.0 }],
    [tGonfler + 0.6, { x: 1010, y: 450, z: 2.1 }, "lin"],
    [tMilliers + 0.9, { x: 960, y: 500, z: 0.92 }],
    [C0, { x: 960, y: 490, z: 0.98 }, "lin"],
  ]);
  // --- l'air froid au-dessus, puis les couches de la peau ---
  P({
    layer: "board",
    pts: rect(-700, -600, 3320, 2400),
    fill: "#cfe9f7",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // les flocons : le froid arrive
  for (let i = 0; i < 14; i++)
    P({
      layer: "board",
      pts: starPts(0, 0, 16, 5, 6, 0),
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const k = E(t, tFroid - 0.6, tFroid + 0.2);
        if (k < 0.05) return { o: 0 };
        const u = (((t * (0.16 + (i % 4) * 0.03) + i / 14) % 1) + 1) % 1;
        return {
          x: -200 + i * 170 + 40 * Math.sin(u * 7 + i),
          y: -200 + 640 * u,
          r: t * 40 + i * 30,
          a: k * Math.sin(u * Math.PI),
          s: 0.7 + (i % 3) * 0.3,
        };
      },
    });
  // le derme, la graisse, puis l'épiderme par-dessus
  P({
    pts: rect(-700, SURF + 40, 3320, 600),
    fill: "#f6c6b0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-700, 2620, SURF + 560, 1700, 5, 20, 150),
    fill: "#ffe08a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let c0 = "";
      for (let i = 0; i < 40; i++)
        c0 += `<circle cx="${rnd(i) * w}" cy="${40 + rnd(i * 3 + 1) * 300}" r="${30 + rnd(i * 5) * 26}" fill="#ffd060" opacity=".7"/>`;
      return c0;
    },
  });
  // un petit vaisseau de sang, pour le décor
  P({
    pts: curveStrip(
      [
        [-700, 900],
        [-200, 860],
        [300, 920],
        [800, 880],
        [1400, 930],
        [2000, 880],
        [2620, 910],
      ],
      18,
    ),
    fill: "#e4572e",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  // --- le nerf (jaune) : il arrive du cerveau, à droite, jusqu'au muscle ---
  const NV = curve(
    [
      [2100, 760],
      [1700, 800],
      [1420, 720],
      [1260, 600],
      [1150, 560],
    ],
    8,
  );
  P({ pts: strip(NV, 12), fill: NERF, stock: "sugar", lift: 2, jmp: 0, res: 1 });
  for (let i = 0; i < 5; i++)
    P({
      pts: oval(0, 0, 13, 13, 10),
      smooth: true,
      fill: "#fff3a0",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tSignal - 0.4 || t > tRedresse + 0.6) return { o: 0 };
        const u = (((t * 0.9 + i / 5) % 1) + 1) % 1,
          p = along(NV, u);
        return { x: p[0], y: p[1], s: 0.7 + 0.5 * Math.sin(u * Math.PI) };
      },
    });
  // --- les autres poils (ils se redresseront tous à la fin) ---
  const autres = [-470, -180, 110, 400, 690, 1330, 1620, 1910, 2200, 2490];
  autres.forEach((x, i) => {
    const e = [x, SURF];
    group({ pivot: e, flow: true, anim: (t) => ({ r: ANG * cAll(i, t) }) }, () => {
      P({
        pts: strip(
          [
            [e[0], e[1]],
            [e[0] - U[0] * 400, e[1] - U[1] * 400],
          ],
          64,
        ),
        fill: "#e89a9a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
      P({
        pts: oval(e[0] - U[0] * 400, e[1] - U[1] * 400, 44, 44, 14),
        smooth: true,
        fill: "#e89a9a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
      P({
        pts: strip(
          [
            [e[0] - U[0] * 400, e[1] - U[1] * 400],
            [e[0] + U[0] * 360, e[1] + U[1] * 360],
          ],
          20,
          8,
        ),
        fill: "#8a5a3c",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    });
    P({
      pts: oval(e[0] - 6, SURF + 22, 70, 44, 16),
      smooth: true,
      fill: "#f2a58a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      pivot: [e[0], SURF + 44],
      anim: (t) => ({ sy: 0.3 + 0.75 * cAll(i, t), sx: 0.8 + 0.25 * cAll(i, t) }),
    });
  });
  // --- le poil principal : son puits, son bulbe, sa tige ---
  group(
    { pivot: EX, flow: true, anim: (t) => ({ r: ANG * c(t) + 2 * wob(t, tRedresse + 0.3, 4, 5) }) },
    () => {
      P({
        pts: strip([pt(20), pt(-400)], 84),
        fill: "#e89a9a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        flow: true,
        anim: (t) => ({ a: 1 }),
      });
      P({
        pts: oval(pt(-400)[0], pt(-400)[1], 58, 58, 16),
        smooth: true,
        fill: "#e89a9a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
      });
      P({
        pts: oval(pt(-400)[0], pt(-400)[1], 30, 30, 12),
        smooth: true,
        fill: "#c9627a",
        lift: 0,
        jmp: 0,
      });
      P({
        pts: strip([pt(-400), pt(400)], 26, 10),
        fill: "#8a5a3c",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
    },
  );
  // --- le muscle minuscule : accroché sous la peau d'un côté, au pied du poil de l'autre ---
  const ANC = [1270, SURF + 70]; // son attache sous l'épiderme
  const M0 = pt(-230); // son attache sur le puits (poil couché)
  const L0 = Math.hypot(M0[0] - ANC[0], M0[1] - ANC[1]),
    A0 = (Math.atan2(M0[1] - ANC[1], M0[0] - ANC[0]) * 180) / Math.PI;
  P({
    pts: [
      [ANC[0], ANC[1] - 22],
      [ANC[0] + L0 * 0.5, ANC[1] - 34],
      [ANC[0] + L0, ANC[1] - 18],
      [ANC[0] + L0, ANC[1] + 18],
      [ANC[0] + L0 * 0.5, ANC[1] + 34],
      [ANC[0], ANC[1] + 22],
    ],
    smooth: true,
    fill: MUSCLE,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: A0,
    pivot: ANC,
    tin: tMuscle - 0.3,
    from: [0, 0, 0],
    snd: "pop",
    flow: true,
    extra: (w, h) =>
      `<path d="M10 ${h * 0.34}H${w - 10}M10 ${h * 0.66}H${w - 10}" stroke="#f08a7a" stroke-width="6" fill="none"/>`,
    anim: (t) => {
      const m = rot(M0, ANG * c(t)),
        L = Math.hypot(m[0] - ANC[0], m[1] - ANC[1]),
        a = (Math.atan2(m[1] - ANC[1], m[0] - ANC[0]) * 180) / Math.PI;
      return {
        r: a - A0,
        sx: L / L0,
        sy:
          1 +
          0.9 * c(t) +
          0.25 * Math.max(0, wob(t, tMuscle - 0.3, 3, 5)) +
          0.12 * Math.sin(t * 16) * c(t) * (1 - E(t, tRedresse + 0.5, tRedresse + 1.2)),
      };
    },
  });
  // --- l'épiderme (par-dessus), et la bosse qui gonfle au pied du poil ---
  P({
    pts: band(-700, 2620, SURF, SURF + 64, 9, 4, 140),
    fill: "#f2a58a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(EX[0] - 6, SURF + 26, 96, 58, 18),
    smooth: true,
    fill: "#f2a58a",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [EX[0], SURF + 56],
    anim: (t) => ({
      sy: 0.3 + 0.85 * c(t) + 0.2 * Math.max(0, wob(t, tBosse, 3, 5)),
      sx: 0.8 + 0.25 * c(t),
    }),
  });
  // le haut du poil principal, redessiné par-dessus l'épiderme
  group(
    { pivot: EX, flow: true, anim: (t) => ({ r: ANG * c(t) + 2 * wob(t, tRedresse + 0.3, 4, 5) }) },
    () => {
      P({
        pts: strip([pt(-30), pt(400)], 22, 10),
        fill: "#8a5a3c",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    },
  );
  // le cerveau qui envoie le signal (une pastille, à droite)
  P({
    layer: "fixed",
    res: 1,
    pts: oval(1700, 250, 120, 100, 24),
    smooth: true,
    fill: "#fbf8f0",
    stock: "fine",
    lift: 10,
    jmp: 0,
    tin: tCerveau - 0.2,
    tout: tContr - 0.1,
    to: [0, -80, 10],
    from: [200, 0, 10],
    snd: "pop",
    flow: true,
    anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 10) }),
    over: (w, h) =>
      `<g transform="translate(${w / 2 - 28} ${h / 2})"><ellipse rx="58" ry="44" fill="#f3a3b3"/><path d="M0 -40V40M-42 -6q12 -18 24 0M14 -8q12 -18 24 0M-38 18q12 14 24 0M16 16q12 14 24 0" stroke="#d9627a" stroke-width="6" fill="none"/></g><path d="M${w / 2 + 64} ${h / 2 - 46}l-30 50h22l-12 42l40 -58h-24z" fill="${NERF}"/>`,
  });
  label(120, 930, "le poil pousse dans un petit puits", {
    tin: tPuits - 0.2,
    tout: tPied - 0.1,
    fs: 54,
  });
  label(120, 930, "un muscle minuscule", { tin: tMuscle, tout: B2 + 0.2, fs: 56 });
  label(120, 930, "froid → signal → le muscle se contracte", {
    tin: tContr + 0.2,
    tout: tTire + 0.6,
    fs: 50,
  });
  label(1010, 80, "le poil se redresse !", { tin: tRedresse, tout: B3 + 0.3, fs: 56, rot: 2 });
  label(120, 930, "le muscle fait gonfler la peau", {
    tin: tGonfler,
    tout: tMilliers - 0.2,
    fs: 54,
  });
  label(120, 930, "la chair de poule", { tin: tChair, tout: C0 - 0.15, fs: 60 });
}
