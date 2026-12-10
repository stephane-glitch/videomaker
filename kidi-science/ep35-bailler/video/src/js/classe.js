/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : la salle de classe. L'accroche (un élève bâille… et toute la classe y passe, la maîtresse et le poisson
// rouge compris), la contagion (voir, entendre, y penser ; une personne sur deux), et la fin (le compteur de bâillements).
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tAah = cue("a-1"),
    tOh = cue("a-1", "Oh"),
    tDis = cue("a-1", "Dis"),
    A1 = lineEnd("a-1"),
    G0 = T("g"),
    F0 = T("f"),
    tQuelqu = cue("f-1", "Quelqu'un"),
    tHop = cue("f-1", "hop"),
    tVoir = cue("f-2", "Voir"),
    tEntendre = cue("f-2", "l'entendre"),
    tPenser = cue("f-2", "penser"),
    tSuffit = cue("f-2", "suffit"),
    tUne = cue("f-2", "Une"),
    tDeux = cue("f-2", "deux"),
    F3 = cue("f-3"),
    Z0 = T("z"),
    tToi = cue("z-1", "toi"),
    tCombien = cue("z-1", "combien"),
    tVideo = cue("z-1", "vidéo"),
    Z2 = cue("z-2"),
    tAah2 = cue("z-2", "Aaaaah"),
    Z3 = cue("z-3"),
    tNon = cue("z-3", "non"),
    END = SCHED.total;
  // --- les huit élèves : (x, y, taille) et l'ordre dans lequel le bâillement les attrape ---
  const SKIN = [
    ["#f2c9a0", "#e0a878"],
    ["#c98f62", "#a8703f"],
    ["#f6d7b8", "#e4b48e"],
    ["#8a5a3c", "#6e452c"],
  ];
  const HAIR = [
    "#5a3a26",
    "#2a2320",
    "#e0992a",
    "#7a2a2a",
    "#2a2320",
    "#b3572c",
    "#5a3a26",
    "#e8c36a",
  ];
  const SUIT = [
    "#e4572e",
    "#2f6f8f",
    "#f2b134",
    "#3a9d6e",
    "#d9486e",
    "#8fd3ff",
    "#f2b134",
    "#e4572e",
  ];
  const COIF = ["court", "couettes", "boucles", "queue", "long", "court", "couettes", "boucles"];
  const KIDS = [];
  for (let i = 0; i < 8; i++) {
    const front = i >= 4,
      k = i % 4;
    KIDS.push({
      x: (front ? 330 : 470) + k * (front ? 400 : 340),
      y: front ? 800 : 560,
      s: front ? 1.0 : 0.78,
    });
  }
  const ORDER = [0, 1, 4, 5, 2, 6, 3, 7]; // rang de contagion de chaque élève
  const yawns = KIDS.map(() => []);
  const wave = (t0, dt, list = ORDER) => list.forEach((k, n) => yawns[k].push(t0 + n * dt));
  wave(0.45, 0.34);
  const tProf = 0.45 + 8 * 0.34 + 0.1,
    tFish = tProf + 0.5;
  // pendant la question de Zoé, quelques rechutes
  [2, 7, 0].forEach((k, n) => yawns[k].push(tDis - 0.3 + n * 0.7));
  // la contagion expliquée
  yawns[5].push(tQuelqu + 0.1);
  wave(tHop - 0.1, 0.13, [1, 4, 6, 0, 2, 7, 3]);
  yawns[1].push(tVoir + 0.35);
  yawns[6].push(tEntendre + 0.45);
  yawns[3].push(tPenser + 0.4);
  [0, 2, 5, 7].forEach((k) => yawns[k].push(tDeux + 0.1)); // une personne sur deux
  // la fin : tout le monde y repasse, deux fois
  wave(tCombien, 0.18, [4, 0, 5, 1, 6, 2, 7, 3]);
  wave(tAah2 - 0.2, 0.12, [3, 7, 2, 6, 1, 5, 0, 4]);
  wave(Z3 + 0.3, 0.1);
  const yw = (k, t) => {
    let m = 0;
    for (const t0 of yawns[k])
      m = Math.max(m, E(t, t0 - 0.16, t0 + 0.12) * (1 - E(t, t0 + 0.95, t0 + 1.35)));
    return m;
  };
  const profT = [tProf, tHop + 1.0, tVideo, Z3 + 0.9];
  const pw = (t) =>
    profT.reduce(
      (m, t0) => Math.max(m, E(t, t0 - 0.16, t0 + 0.12) * (1 - E(t, t0 + 1.1, t0 + 1.5))),
      0,
    );
  const fishT = [tFish, tSuffit + 0.2, Z2 + 0.4, tNon + 0.3];
  const fw = (t) =>
    fishT.reduce(
      (m, t0) => Math.max(m, E(t, t0 - 0.1, t0 + 0.1) * (1 - E(t, t0 + 0.7, t0 + 1.0))),
      0,
    );
  S.ones = (t) =>
    t < 3.6 || (t > tHop - 0.3 && t < tHop + 1.4) || (t > tCombien - 0.2 && t < tCombien + 1.8);
  sfx(0.45, "baille1", 0.5);
  sfx(0.45 + 0.34 * 2, "baille2", 0.4);
  sfx(0.45 + 0.34 * 5, "baille1", 0.35);
  sfx(tProf, "baille3", 0.5);
  sfx(tFish + 0.1, "bulles", 0.3);
  sfx(tHop, "baille2", 0.3);
  sfx(tCombien + 0.2, "baille1", 0.3);
  const K0 = KIDS[0];
  S.cam = camKeys([
    [0, { x: K0.x + 40, y: K0.y - 130, z: 2.3 }],
    [0.9, { x: K0.x + 120, y: K0.y - 110, z: 2.1 }, "lin"],
    [2.3, { x: 900, y: 580, z: 1.25 }],
    [tProf + 0.3, { x: 960, y: 540, z: 1.0 }],
    [tOh, { x: 965, y: 540, z: 1.03 }, "lin"],
    [tDis, { x: 1040, y: 520, z: 1.12 }],
    [G0, { x: 1060, y: 510, z: 1.2 }, "lin"],
    // la contagion
    [F0, { x: 1000, y: 620, z: 1.2 }, "hold"],
    [tHop, { x: 990, y: 610, z: 1.24 }, "lin"],
    [tHop + 0.9, { x: 960, y: 540, z: 1.0 }],
    [tVoir, { x: 960, y: 545, z: 1.03 }, "lin"],
    [tVoir + 0.6, { x: 880, y: 500, z: 1.3 }],
    [tEntendre + 0.6, { x: 1200, y: 620, z: 1.3 }],
    [tPenser + 0.6, { x: 1340, y: 420, z: 1.4 }],
    [tUne - 0.2, { x: 1330, y: 420, z: 1.44 }, "lin"],
    [tUne + 0.6, { x: 960, y: 560, z: 1.04 }],
    [F3, { x: 960, y: 556, z: 1.1 }, "lin"],
    // la fin
    [Z0, { x: 960, y: 540, z: 1.0 }, "hold"],
    [tCombien, { x: 960, y: 548, z: 1.05 }, "lin"],
    [Z2, { x: 1000, y: 560, z: 1.12 }],
    [Z3, { x: 940, y: 545, z: 1.08 }],
    [tNon + 0.5, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 970, y: 536, z: 1.06 }, "lin"],
  ]);
  // --- la salle : mur, soubassement, tableau, horloge, fenêtre ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: "#f6e7c1",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: band(-500, 2420, 720, 1480, 4, 6, 200),
    fill: "#e3c48f",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(-500, 700, 2920, 26, 3, 2),
    fill: "#b3894f",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // le tableau
  P({
    layer: "board",
    pts: rect(330, 70, 900, 400, 5, 3),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(354, 94, 852, 352, 6, 2),
    fill: "#2f6b4f",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    over: (w, h) =>
      `<g font-family="Fredoka" font-weight="700" fill="#f4f1ea" opacity=".9"><text x="50" y="90" font-size="60">3 × 4 = 12</text><text x="50" y="170" font-size="60">7 × 8 = ?</text></g><g fill="none" stroke="#f4f1ea" stroke-width="7" opacity=".85"><circle cx="${w * 0.72}" cy="${h * 0.42}" r="70"/><path d="M${w * 0.72 - 110} ${h * 0.42}h-40M${w * 0.72 + 110} ${h * 0.42}h40M${w * 0.72} ${h * 0.42 - 110}v-34M${w * 0.72 - 78} ${h * 0.42 - 78}l-26 -26M${w * 0.72 + 78} ${h * 0.42 - 78}l26 -26"/><path d="M40 ${h - 50}H${w - 40}"/></g>`,
  });
  P({ layer: "board", pts: rect(354, 446, 852, 26), fill: "#b3894f", lift: 3, jmp: 0 });
  P({ layer: "board", pts: rrect(420, 436, 70, 18, 8), fill: "#fbf8f0", lift: 2, jmp: 0 });
  P({ layer: "board", pts: rrect(520, 436, 50, 18, 8), fill: "#f2b134", lift: 2, jmp: 0 });
  horloge(1420, 190, 86, { layer: "board", jmp: 0 });
  fenetre(1590, 90, 300, 400, { layer: "board" });
  // des dessins d'élèves accrochés au mur
  [
    ["#8fd3ff", 60, 120, -4],
    ["#f2b134", 150, 300, 5],
    ["#d9486e", 40, 420, -3],
  ].forEach(([c, x, y, r], i) =>
    P({
      layer: "board",
      pts: rect(x, y, 150, 120, i + 3, 2),
      fill: "#fbf8f0",
      lift: 3,
      jmp: 0,
      rot: r,
      extra: (w, h) =>
        `<circle cx="${w * 0.4}" cy="${h * 0.45}" r="30" fill="${c}"/><path d="M${w * 0.55} ${h * 0.8}L${w * 0.75} ${h * 0.3}L${w * 0.95} ${h * 0.8}Z" fill="#3a9d6e"/>`,
    }),
  );
  // --- le bocal du poisson rouge, sur son étagère ---
  const FB = [1740, 640];
  P({
    layer: "board",
    pts: rect(1600, 706, 300, 22, 2, 2),
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: oval(FB[0], FB[1], 96, 82, 24),
    smooth: true,
    fill: "#bfe6ff",
    alpha: 0.75,
    lift: 4,
    jmp: 0,
  });
  const fb = clipbox(FB[0] - 96, FB[1] - 82, 192, 164, "world", true);
  P({
    into: fb,
    pts: rect(FB[0] - 96, FB[1] - 40, 192, 130),
    fill: "#6fc0f0",
    alpha: 0.8,
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ y: 3 * Math.sin(t * 2) }),
  });
  group(
    {
      pivot: [FB[0], FB[1] + 10],
      flow: true,
      anim: (t) => ({
        x: 26 * Math.sin(t * 0.8),
        y: 8 * Math.sin(t * 1.3),
        sx: Math.cos(t * 0.8) > 0 ? 1 : -1,
      }),
    },
    () => {
      P({
        into: fb,
        pts: [
          [FB[0] - 30, FB[1] + 10],
          [FB[0] - 62, FB[1] - 14],
          [FB[0] - 62, FB[1] + 34],
        ],
        fill: "#e4572e",
        lift: 1,
        jmp: 0,
        pivot: [FB[0] - 30, FB[1] + 10],
        anim: (t) => ({ r: 16 * Math.sin(t * 6) }),
      });
      P({
        into: fb,
        pts: oval(FB[0], FB[1] + 10, 36, 24, 14),
        smooth: true,
        fill: "#f2812e",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        into: fb,
        pts: oval(FB[0] + 16, FB[1] + 4, 5, 5, 8),
        smooth: true,
        fill: INK,
        lift: 0,
        jmp: 0,
        anim: (t) => ({ sy: fw(t) > 0.4 ? 0.2 : 1 }),
      });
      // sa bouche : un petit rond… ou un grand, quand il bâille
      P({
        into: fb,
        pts: oval(FB[0] + 34, FB[1] + 14, 5, 5, 8),
        smooth: true,
        fill: "#7a2a2a",
        lift: 0,
        jmp: 0,
        pivot: [FB[0] + 34, FB[1] + 14],
        anim: (t) => ({ s: 1 + 2.4 * fw(t) }),
      });
    },
  );
  bubbles(FB[0] - 30, FB[1] - 30, 80, 70, 5, { into: fb, r: 5 });
  P({ pts: oval(FB[0], FB[1] - 78, 60, 12, 14), smooth: true, fill: "#e9f6ff", lift: 2, jmp: 0 });
  // --- la maîtresse, près du tableau ---
  personnage(190, 430, {
    s: 1.2,
    res: 2,
    coiffe: "long",
    suit: "#3a9d6e",
    pants: "#5a3a26",
    hair: "#7a2a2a",
    anim: (t) => ({ y: 4 * Math.sin(t * 1.1), r: 1.5 * Math.sin(t * 0.7) }),
    pose: (t) => {
      const w = pw(t);
      return {
        aR: lerp(96 + 6 * Math.sin(t * 2), 150, w),
        aL: 14 + 140 * w,
        mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : (t * 0.9) % 1 < 0.3 && t < 2.6 ? 1 : 0,
        eyes: w > 0.3 ? 1 : 0,
        head: -8 * w,
        look: [5, 2],
      };
    },
  });
  // sa baguette
  P({
    pts: rect(330, 300, 150, 10),
    fill: "#8a6a4a",
    lift: 3,
    jmp: 0,
    rot: -18,
    flow: true,
    pivot: [330, 305],
    anim: (t) => ({ r: 4 * Math.sin(t * 2) - 50 * pw(t), y: -60 * pw(t) }),
  });
  // --- les élèves et leurs pupitres (le rang du fond d'abord) ---
  KIDS.forEach((kd, i) => {
    const sk = SKIN[i % 4];
    personnage(kd.x, kd.y, {
      s: kd.s,
      res: i === 0 ? 3 : 2,
      coiffe: COIF[i],
      suit: SUIT[i],
      hair: HAIR[i],
      skin: sk[0],
      skin2: sk[1],
      anim: (t) => ({
        y: 3 * Math.sin(t * 1.3 + i) - 12 * yw(i, t),
        r: 1.5 * Math.sin(t * 0.8 + i * 2),
      }),
      pose: (t) => {
        const w = yw(i, t),
          stretch = i % 2 === 0;
        return {
          aL: stretch ? 16 + 138 * w : 16 + 30 * w,
          aR: stretch ? 16 + 126 * w : 16 + 150 * w,
          mouth: w > 0.5 ? 2 : w > 0.15 ? 1 : 0,
          eyes: w > 0.3 ? 1 : 0,
          head: (stretch ? -9 : 7) * w + 2 * Math.sin(t * 0.9 + i),
          hairR: 14 * w,
          look: [i % 4 < 2 ? -5 : -8, -3],
        };
      },
    });
    const dw = 300 * kd.s,
      dy = kd.y + 46 * kd.s;
    P({
      pts: rect(kd.x - dw / 2 + 20 * kd.s, dy + 30 * kd.s, dw - 40 * kd.s, 240 * kd.s, i, 2),
      fill: "#b3894f",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: rrect(kd.x - dw / 2, dy, dw, 44 * kd.s, 12 * kd.s),
      fill: "#d9a866",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
    P({
      pts: rect(kd.x - 100 * kd.s, dy - 16 * kd.s, 90 * kd.s, 24 * kd.s, i, 1),
      fill: ["#fbf8f0", "#8fd3ff", "#fbf8f0", "#ffd84a"][i % 4],
      lift: 2,
      jmp: 0,
      rot: (i % 3) * 4 - 4,
    });
    P({
      pts: rrect(kd.x + 30 * kd.s, dy - 8 * kd.s, 70 * kd.s, 9 * kd.s, 4 * kd.s),
      fill: ["#e4572e", "#3a9d6e", "#2f5bd3"][i % 3],
      lift: 2,
      jmp: 0,
      rot: -12 + i * 5,
    });
  });
  // --- la contagion : une onde jaune part de celui qui bâille ---
  const ring = (k, t0, r1 = 520) => {
    const kd = KIDS[k];
    P({
      pts: oval(kd.x, kd.y - 150 * kd.s, 100, 100, 30),
      smooth: true,
      fill: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pad: 20,
      free: `<circle cx="${kd.x}" cy="${kd.y - 150 * kd.s}" r="94" fill="none" stroke="#ffd84a" stroke-width="10" stroke-dasharray="26 16"/>`,
      anim: (t) => {
        const u = lin(t, t0, t0 + 0.9);
        if (u <= 0 || u >= 1) return { o: 0 };
        return { s: 0.5 + (r1 / 100) * u, a: 1 - u, r: u * 40 };
      },
    });
  };
  ring(5, tQuelqu + 0.3);
  ring(5, tHop - 0.2, 900);
  // voir, entendre, y penser : trois pastilles
  const jeton = (k, tin, tout, fill, icon) => {
    const kd = KIDS[k];
    P({
      pts: oval(kd.x + 130 * kd.s, kd.y - 300 * kd.s, 78, 78, 22),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 10,
      jmp: 0,
      tin,
      tout,
      to: [0, -80, 20],
      from: [0, 60, -20],
      snd: "pop",
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 2 + k), y: 6 * Math.sin(t * 1.6 + k) }),
      over: (w, h) => `<g transform="translate(${w / 2} ${h / 2})">${icon}</g>`,
    });
  };
  jeton(
    1,
    tVoir,
    tEntendre - 0.05,
    "#2f6f8f",
    `<path d="M-46 0Q0 -40 46 0Q0 40 -46 0Z" fill="#fbf8f0"/><circle r="17" fill="#2a2320"/><circle cx="6" cy="-6" r="5" fill="#fbf8f0"/>`,
  );
  jeton(
    6,
    tEntendre,
    tPenser - 0.35,
    "#d9486e",
    `<path d="M-12 34q-22 -18 -18 -44a30 30 0 0 1 58 6q0 16 -14 26q-8 8 -8 16q-8 8 -18 -4z" fill="#fbf8f0"/><path d="M-6 -4a12 12 0 0 1 22 -2" fill="none" stroke="#d9486e" stroke-width="6"/>`,
  );
  jeton(
    3,
    tPenser - 0.3,
    tUne - 0.1,
    "#f2b134",
    `<ellipse cx="0" cy="-10" rx="44" ry="30" fill="#fbf8f0"/><circle cx="-30" cy="28" r="9" fill="#fbf8f0"/><circle cx="-44" cy="44" r="5" fill="#fbf8f0"/><ellipse cx="0" cy="-8" rx="11" ry="15" fill="#7a2a2a"/>`,
  );
  // une personne sur deux : un petit signe au-dessus de ceux qui l'attrapent
  [0, 2, 5, 7].forEach((k) =>
    verdict(KIDS[k].x, KIDS[k].y - 290 * KIDS[k].s, true, {
      r: 40,
      tin: tDeux + 0.25 + k * 0.03,
      tout: F3 - 0.15,
      to: [0, -80, 20],
      jmp: 0,
    }),
  );
  // --- la fin : le compteur de bâillements de l'épisode ---
  const NB = 9 + 8 * 4 + 14;
  const cg = { tin: tCombien - 0.2, to: [0, -80, 6], from: [0, -70, -4] };
  P({
    ...cg,
    layer: "fixed",
    res: 1,
    pts: rect(1330, 60, 500, 200, 4, 3),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    snd: "pop",
    rot: 2,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h - 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#ffd84a">bâillements</text>`,
  });
  compteur(
    1470,
    78,
    2,
    (t) => NB * EASES.out(lin(t, tCombien, Z2)) + Math.max(0, Math.floor((t - Z2) * 1.6)),
    { layer: "fixed", w: 96, h: 118, gap: 10, pad: false, g: { ...cg, res: 1, rot: 2 }, jmp: 0 },
  );
  label(120, 930, "1 personne sur 2 attrape le bâillement", {
    tin: tDeux + 0.4,
    tout: F3 - 0.1,
    fs: 52,
  });
  label(50, 36, "La prochaine fois : comment un bateau flotte ?", {
    tin: tNon + 0.7,
    fs: 48,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
