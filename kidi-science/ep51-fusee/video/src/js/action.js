/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : l'action et la réaction. 1) le ballon : l'air part en arrière, le ballon est poussé en avant ;
//           2) le chat sur son skate : il lance un gros sac devant lui… et il part en arrière.
{
  const S = set("B", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const B0 = T("b"),
    tCompris = cue("b-1", "compris"),
    tLache = cue("b-1", "lâches"),
    tCrache = cue("b-1", "crache"),
    tArriere = cue("b-1", "l'arrière"),
    tEchange = cue("b-1", "échange"),
    tAvant = cue("b-1", "l'avant"),
    B2 = cue("b-2") - 0.25,
    tCote = cue("b-2", "côté"),
    tAutre = cue("b-2", "l'autre"),
    tAction = cue("b-2", "l'action"),
    tReaction = cue("b-2", "réaction"),
    B3 = cue("b-3") - 0.25,
    tSkate = cue("b-3", "skate"),
    tLance = cue("b-3", "lance"),
    tDevant = cue("b-3", "devant"),
    tPars = cue("b-3", "pars"),
    B4 = cue("b-4") - 0.25,
    tFort = cue("b-4", "fort"),
    tRecules = cue("b-4", "recules"),
    C0 = T("c");
  const BX = 900,
    BY = 500,
    X2 = 4000,
    SOL = 820;
  const souffle = (t) => E(t, tCrache - 0.15, tCrache + 0.15), // l'air sort
    vitesse = (t) => E(t, tEchange, tAvant + 0.3) * (1 - 0.5 * E(t, B2, B2 + 0.6)), // le ballon avance
    // le lancer : le sac part devant (t0 = instant du lancer, k = force)
    recul = (t, t0, k) => -k * 620 * (1 - Math.exp(-Math.max(0, t - t0) * 2.2)),
    t1 = tDevant - 0.1, // premier lancer
    t2 = tFort - 0.05; // second lancer, bien plus fort
  sfx(tLache - 0.05, "pop", 0.5);
  sfx(tCrache - 0.1, "souffle", 0.5);
  sfx(tAvant, "whoosh", 0.3);
  sfx(tAction, "pop", 0.45);
  sfx(tReaction, "pop", 0.45);
  sfx(t1, "whoosh", 0.4);
  sfx(t1 + 0.75, "pop-gros", 0.3);
  sfx(t2, "whoosh", 0.55);
  sfx(t2 + 0.3, "zap", 0.25);
  S.ones = (t) => (t > t1 - 0.1 && t < t1 + 0.6) || (t > t2 - 0.1 && t < t2 + 0.6);
  S.cam = camKeys([
    [B0, { x: BX, y: BY + 10, z: 1.25 }, "hold"],
    [tLache, { x: BX - 60, y: BY + 20, z: 1.35 }, "lin"],
    [tCrache + 0.3, { x: BX - 140, y: BY + 10, z: 1.2 }],
    [tEchange, { x: BX - 130, y: BY + 10, z: 1.22 }, "lin"],
    [tAvant, { x: BX + 60, y: BY, z: 1.1 }],
    [B2, { x: BX + 70, y: BY, z: 1.12 }, "lin"],
    [tCote - 0.3, { x: BX - 20, y: BY + 30, z: 1.0 }],
    [B3, { x: BX, y: BY + 30, z: 1.05 }, "lin"],
    // le skate
    [B3 + 0.01, { x: X2, y: 560, z: 1.3 }, "hold"],
    [t1 - 0.2, { x: X2 + 20, y: 560, z: 1.38 }, "lin"],
    [t1 + 0.5, { x: X2 - 60, y: 540, z: 1.0 }],
    [B4, { x: X2 - 160, y: 540, z: 1.05 }, "lin"],
    [B4 + 0.7, { x: X2, y: 560, z: 1.2 }],
    [t2 - 0.1, { x: X2 + 30, y: 556, z: 1.3 }, "lin"],
    [t2 + 0.4, { x: X2 - 100, y: 540, z: 0.95 }],
    [C0, { x: X2 - 140, y: 540, z: 1.0 }, "lin"],
  ]);
  // ===== 1) le ballon =====
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  // des nuages et des traits de vitesse qui défilent quand le ballon avance
  [
    [120, 170, 280],
    [1560, 130, 320],
    [330, 900, 260],
    [1700, 860, 300],
  ].forEach(([x, y, w], i) => cloud(x, y, w, { layer: "board", seed: i + 2 }));
  for (let i = 0; i < 14; i++) {
    const y = 90 + ((i * 71) % 900),
      len = 120 + rnd(i * 5) * 200,
      sp = 1200 + rnd(i * 7) * 900;
    P({
      pts: rect(0, y, len, 14),
      fill: "#8fc4ea",
      alpha: 0.9,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => vitesse(t) > 0.05 && t < B3 + 0.3,
      anim: (t) => ({
        x: 2300 - (((((t - tEchange) * sp * 1 + i * 400) % 2900) + 2900) % 2900),
        a: vitesse(t),
      }),
    });
  }
  // le jet d'air qui sort de l'embout, vers l'arrière
  for (let i = 0; i < 12; i++) {
    const per = 0.7,
      dy = (rnd(i * 3) - 0.5) * 120;
    P({
      pts: blob(0, 0, 34, 28, 8, i, 0.25),
      smooth: true,
      fill: "#ffffff",
      lift: 2,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => souffle(t) > 0.05 && t < B3 + 0.3,
      anim: (t) => {
        const u = ((((t - tCrache) / per + i / 12) % 1) + 1) % 1;
        return {
          x: BX - 250 - 520 * u,
          y: BY + dy * u,
          s: (0.4 + 1.1 * u) * souffle(t),
          a: 1 - u * u,
        };
      },
    });
  }
  // le ballon couché (l'embout à gauche), sa pince à linge
  group(
    {
      pivot: [BX, BY],
      flow: true,
      anim: (t) => ({
        x: 26 * vitesse(t) * Math.sin(t * 2.1) + 60 * vitesse(t),
        y: 8 * Math.sin(t * 2.7),
        s: 1 + 0.04 * Math.max(0, wob(t, tCompris - 0.2, 4, 6)) - 0.12 * E(t, tCrache, B3),
        r: 2 * Math.sin(t * 3.3) + 3 * Math.sin(t * 38) * souffle(t),
      }),
    },
    () => {
      ballon(BX, BY, { r: 190, anim: () => ({ r: 90 }) });
      // une frimousse ravie
      P({
        pts: oval(BX + 40, BY - 10, 70, 60, 14),
        smooth: true,
        fill: ROUGE,
        lift: 0,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 2.2),
      });
      P({
        pts: rect(BX - 290, BY - 50, 40, 100, 2, 2),
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        pivot: [BX - 270, BY],
        flow: true,
        show: (t) => t < tLache + 0.6,
        anim: (t) => ({
          y: 900 * EASES.in(lin(t, tLache, tLache + 0.6)),
          r: 3 * Math.sin(t * 5) + 200 * lin(t, tLache, tLache + 0.6),
          x: -120 * lin(t, tLache, tLache + 0.6),
        }),
      });
    },
  );
  // les deux flèches : l'air part en arrière (orange), le ballon est poussé en avant (vert)
  force(BX - 280, BY + 190, 330, 180, GAZ, {
    w: 54,
    tin: tArriere - 0.2,
    tout: B3 + 0.2,
    anim: (t) => ({
      s:
        1 +
        0.05 * Math.sin(t * 6) +
        0.25 * Math.max(0, wob(t, tCote - 0.3, 3, 4), wob(t, tAction - 0.1, 3, 4)),
    }),
  });
  force(BX + 250, BY + 190, 330, 0, POUSSEE, {
    w: 54,
    tin: tAvant - 0.3,
    tout: B3 + 0.2,
    anim: (t) => ({
      s:
        1 +
        0.05 * Math.sin(t * 6 + 2) +
        0.25 * Math.max(0, wob(t, tAutre - 0.3, 3, 4), wob(t, tReaction - 0.1, 3, 4)),
    }),
  });
  letters("ACTION", BX - 640, BY + 290, {
    size: 70,
    tin: tAction - 0.15,
    tout: B3 + 0.1,
    snd: false,
    jmp: 0,
    col: [[GAZ, "#fff6e0"]],
  });
  letters("RÉACTION", BX + 230, BY + 290, {
    size: 70,
    tin: tReaction - 0.15,
    tout: B3 + 0.1,
    snd: false,
    jmp: 0,
    col: [[POUSSEE, "#fff6e0"]],
  });
  // ===== 2) le chat sur son skate =====
  P({
    layer: "board",
    pts: rect(X2 - 1500, -500, 3000, 2080),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  [X2 - 900, X2 - 300, X2 + 400, X2 + 900].forEach((x, i) =>
    cloud(x, 150 + (i % 2) * 120, 300, { layer: "board", seed: i + 20 }),
  );
  P({
    pts: rect(X2 - 1500, SOL, 3000, 900),
    fill: "#9aa3b5",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 30 },
        (_, k) => `<rect x="${k * 150}" y="40" width="80" height="12" fill="#fff" opacity=".7"/>`,
      ).join(""),
  });
  [X2 - 1180, X2 - 830, X2 + 780].forEach((x, i) =>
    arbre(x, SOL, { layer: "board", s: 1.1 + (i % 2) * 0.3 }),
  );
  const cx = (t) =>
    t < B4
      ? recul(t, t1, 1)
      : lerp(recul(B4, t1, 1), 0, EASES.io(lin(t, B4, B4 + 0.7))) +
        recul(t, t2, 3.2) * (t > t2 ? 1 : 0);
  // le skate et le chat
  group(
    {
      pivot: [X2, SOL],
      flow: true,
      anim: (t) => ({
        x: cx(t),
        r: -3 * Math.max(0, wob(t, t1, 3, 4)) - 7 * Math.max(0, wob(t, t2, 3, 3)),
        y: -5 * Math.abs(Math.sin(t * 20)) * (t > t2 && t < t2 + 1 ? 1 : 0),
      }),
    },
    () => {
      [-90, 90].forEach((d) =>
        P({
          pts: oval(X2 + d, SOL - 20, 22, 22, 14),
          smooth: true,
          fill: "#2b2b2b",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          pivot: [X2 + d, SOL - 20],
          flow: true,
          anim: (t) => ({ r: cx(t) * 2.6 }),
          over: (w, h) => `<path d="M${w / 2} 6V${h - 6}" stroke="#ffd84a" stroke-width="6"/>`,
        }),
      );
      P({
        pts: [
          [X2 - 170, SOL - 70],
          [X2 - 140, SOL - 46],
          [X2 + 140, SOL - 46],
          [X2 + 170, SOL - 70],
          [X2 + 176, SOL - 58],
          [X2 + 144, SOL - 30],
          [X2 - 144, SOL - 30],
          [X2 - 176, SOL - 58],
        ],
        smooth: false,
        fill: "#d9486e",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      chat(X2, SOL - 44, {
        s: 0.8,
        fill: "#e8a04a",
        dark: "#b8702a",
        pose: "assis",
        eyes: (t) => ((t > t1 && t < t1 + 1) || t > t2 ? 2 : 0),
        earsBack: (t) => E(t, t2, t2 + 0.2),
        tail: (t) => 16 * Math.sin(t * 3) + 40 * E(t, t2, t2 + 0.2),
        look: [3, 0],
      });
    },
  );
  // le gros sac, puis l'énorme sac
  [
    [t1, 1, 70, B3 - 1, "#8a6a4a"],
    [t2, 2.4, 120, B4 + 0.5, "#5a4a6a"],
  ].forEach(([t0, k, r, tIn, fill], j) => {
    const vol = (t) => Math.max(0, t - t0);
    group(
      {
        pivot: [X2 + 70, SOL - 160],
        flow: true,
        show: (t) => t > tIn && t < t0 + 2.2,
        anim: (t) => ({
          x: t < t0 ? cx(t) - 46 * E(t, t0 - 0.35, t0 - 0.05) : cx(t0) + 1000 * k * vol(t),
          y: t < t0 ? 6 * E(t, t0 - 0.35, t0 - 0.05) : -260 * k * vol(t) + 900 * vol(t) * vol(t),
          r: 300 * vol(t),
          s: EASES.back(lin(t, tIn, tIn + 0.3)),
        }),
      },
      () => {
        P({
          pts: blob(X2 + 70, SOL - 160, r, r * 0.95, 9, j + 3, 0.12),
          smooth: true,
          fill,
          stock: "kraft",
          lift: 6,
          jmp: 0,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${r * 0.62}" fill="#fff6e0">${j ? "100 kg" : "10 kg"}</text>`,
        });
        P({
          pts: [
            [X2 + 70 - r * 0.3, SOL - 160 - r * 0.9],
            [X2 + 70 + r * 0.3, SOL - 160 - r * 0.9],
            [X2 + 70 + r * 0.42, SOL - 160 - r * 1.25],
            [X2 + 70 - r * 0.42, SOL - 160 - r * 1.25],
          ],
          fill,
          stock: "kraft",
          lift: 5,
          jmp: 0,
        });
      },
    );
    // les deux flèches : le sac part devant, le chat part derrière
    force(1100, 240, 170 + 150 * j, 0, GAZ, {
      w: 50 + 16 * j,
      tin: t0 + 0.05,
      tout: t0 + (j ? 1.6 : 1.5),
      layer: "fixed",
    });
    force(820, 240, 170 + 150 * j, 180, POUSSEE, {
      w: 50 + 16 * j,
      tin: t0 + 0.15,
      tout: t0 + (j ? 1.6 : 1.5),
      layer: "fixed",
    });
  });
  onomato("ZOUM !", t2 + 0.15, 1100, 130, { size: 150, dur: 1.0 });
  label(110, 930, "plus on lance fort, plus on recule", { tin: tFort + 0.5, tout: C0 - 0.15 });
}
