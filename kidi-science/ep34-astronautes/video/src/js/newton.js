/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor N : la Terre entière. La station qui tourne en tombant, puis le canon de Newton en haut de sa montagne
// (un petit tir, un plus fort, puis 28 000 km/h : le boulet ne retombe plus), le trampoline, et les 16 levers de soleil.
{
  const S = set("N", [
    ["sky", 0],
    ["world", 1],
  ]);
  const tIn = cue("b-3", "mais") - 0.25,
    tRate = cue("b-3", "rate"),
    tRate2 = cue("b-4", "rate"),
    C0 = T("c"),
    tCanon = cue("c-1", "canon"),
    tMont = cue("c-1", "montagne"),
    tTir1 = cue("c-1", "petit") + 0.55,
    tTir2 = cue("c-1", "Plus") + 0.5,
    tVingt = cue("c-2", "vingt"),
    tHeure = cue("c-2", "heure"),
    tTir3 = cue("c-2", "comme") - 0.2,
    tSol = cue("c-2", "sol"),
    tTour = cue("c-2", "tour"),
    tJamais = cue("c-2", "jamais"),
    tAlors = cue("c-3"),
    tStation = cue("c-3", "station"),
    tExact = cue("c-4"),
    tAstro = cue("c-4", "astronautes"),
    tComme = cue("c-4", "Comme"),
    tSauf = cue("c-4", "sauf"),
    D0 = T("d"),
    tUnTour = cue("d-1", "tour"),
    tRes = cue("d-1", "Résultat"),
    tSeize = cue("d-1", "seize"),
    D1 = lineEnd("d-1"),
    tMatins = cue("d-2", "matins"),
    tDej = cue("d-2", "petits"),
    tBien = cue("d-3"),
    E0 = T("e");
  const C = [960, 570],
    RE = 250,
    RO = 384;
  const GRAV = "#d9486e";
  const rad = (a) => (a * Math.PI) / 180;
  const at = (a, r = RO) => [C[0] + Math.cos(rad(a)) * r, C[1] + Math.sin(rad(a)) * r];
  const LAP = (tJamais - tTir3) / 2; // deux tours pendant que Max explique
  const a1 = (t) => -150 + 62 * (t - tIn); // la station, au début
  const a2 = (t) => -90 + (360 * (t - tTir3)) / LAP; // le boulet lancé assez fort, puis la station
  const pass = [tTir3 + LAP, tTir3 + 2 * LAP]; // le boulet repasse au-dessus du canon
  S.ones = (t) => [tTir1, tTir2, tTir3, tStation].some((x) => t > x - 0.25 && t < x + 0.5);
  S.jump = jumpAt([
    [tTir1, 0.35],
    [tTir2, 0.6],
    [tTir3, 1],
    [tStation, 0.5],
  ]);
  sfx(tTir1, "pop-gros", 0.5);
  sfx(tTir2, "pop-gros", 0.7);
  sfx(tTir3, "tonnerre", 0.5);
  sfx(tTir3, "pop-gros", 0.9);
  pass.forEach((p) => sfx(p - 0.12, "whoosh", 0.4));
  sfx(tStation, "chime", 0.5);
  S.cam = camKeys([
    [tIn, { x: 960, y: 560, z: 1.12 }],
    [C0, { x: 960, y: 550, z: 1.02 }, "lin"],
    [tCanon + 0.5, { x: 1000, y: 300, z: 1.75 }],
    [tTir1, { x: 1010, y: 300, z: 1.8 }, "lin"],
    [tTir1 + 0.9, { x: 1050, y: 320, z: 1.7 }],
    [tTir2, { x: 1050, y: 330, z: 1.66 }, "lin"],
    [tTir2 + 1.2, { x: 1080, y: 440, z: 1.34 }],
    [tVingt, { x: 1070, y: 440, z: 1.38 }, "lin"],
    [tHeure + 0.2, { x: 990, y: 330, z: 1.7 }],
    [tTir3, { x: 990, y: 330, z: 1.74 }, "lin"],
    [tTir3 + 1.0, { x: 960, y: 560, z: 1.0 }, "out"],
    [tAlors, { x: 960, y: 566, z: 1.05 }, "lin"],
    [tStation + 0.6, { x: 960, y: 560, z: 1.0 }],
    [tComme, { x: 990, y: 556, z: 1.03 }, "lin"],
    [tComme + 0.7, { x: 900, y: 560, z: 1.0 }],
    [D0, { x: 905, y: 560, z: 1.03 }, "lin"],
    [tRes, { x: 960, y: 600, z: 0.98 }],
    [tRes + 0.9, { x: 880, y: 700, z: 0.8 }],
    [E0, { x: 890, y: 704, z: 0.83 }, "lin"],
  ]);
  cielEtoile("sky", { n: 70, glow: "#2a2f6e" });
  // --- le Soleil (pour les seize levers de soleil) ---
  group(
    {
      pivot: [60, 570],
      flow: true,
      anim: (t) => ({ x: -620 * (1 - EASES.out(lin(t, tRes - 0.2, tRes + 0.8))) }),
    },
    () => {
      P({
        pts: starPts(60, 570, 250, 180, 14, 0),
        fill: "#ffb52e",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        anim: (t) => ({ r: t * 14 }),
      });
      P({
        pts: oval(60, 570, 170, 170, 30),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
      });
    },
  );
  // --- la Terre ---
  terre(C[0], C[1], RE, { anim: (t) => ({ r: -t * 3 }), seed: 4 });
  // le côté nuit
  P({
    pts: (() => {
      const p = [];
      for (let a = -90; a <= 90; a += 6) p.push(at(a, RE + 2));
      return p;
    })(),
    fill: "#0c1026",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const a = 0.55 * E(t, tRes, tRes + 0.9);
      return a < 0.01 ? { o: 0 } : { a };
    },
  });
  // --- la trace pointillée de l'orbite : elle se dessine derrière ce qui tourne ---
  for (let k = 0; k < 40; k++) {
    const ak = -90 + k * 9,
      p = at(ak);
    P({
      pts: oval(p[0], p[1], 6, 6, 8),
      smooth: true,
      fill: "#fbf8f0",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => {
        if (t < C0 + 0.6) {
          const d = (((a1(t) - ak) % 360) + 360) % 360;
          return t > tIn && d > 8 && d < 250;
        }
        return t > tTir3 + ((k * 9) / 360) * LAP + 0.05;
      },
    });
  }
  // --- la station du début : elle tourne, tirée vers la Terre (flèche rose) sans jamais la toucher ---
  group(
    { pivot: C, flow: true, anim: (t) => ({ r: a1(t) }), show: (t) => t < tCanon - 0.45 },
    () => {
      P({
        pts: arrowPts(C[0] + RO - 56, C[1], 70, 180, 22),
        fill: GRAV,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      station(C[0] + RO, C[1], { s: 0.28, anim: () => ({ r: 90 }) });
    },
  );
  letters("?!", 1420, 200, {
    layer: "fixed",
    size: 150,
    tin: tRate2,
    tout: C0 + 0.2,
    to: [0, -80, 12],
    dt: 0.1,
    jmp: 0,
  });
  // --- la montagne et le canon ---
  const PEAK = [C[0], C[1] - RE - 112];
  const gone = { tout: tStation + 0.25, to: [0, 120, 24] };
  P({
    ...gone,
    pts: [
      [C[0] - 96, C[1] - RE + 22],
      [PEAK[0] - 14, PEAK[1] + 4],
      [PEAK[0] + 16, PEAK[1] + 4],
      [C[0] + 104, C[1] - RE + 24],
    ],
    fill: "#8a6a4a",
    stock: "kraft",
    lift: 5,
    jmp: 0.3,
    tin: tCanon - 0.4,
    from: [0, 90, 0],
    snd: "pop",
    extra: (w, h) =>
      `<path d="M${w * 0.5 - 40} ${h * 0.36}L${w * 0.44} 0H${w * 0.58}L${w * 0.5 + 44} ${h * 0.38}L${w * 0.5 + 14} ${h * 0.28}L${w * 0.5 - 6} ${h * 0.42}Z" fill="#fbf8f0"/>`,
  });
  const recoil = (t) =>
    -22 * Math.max(0, wob(t, tTir1, 1.5, 6)) * 0.5 -
    22 * Math.max(0, wob(t, tTir2, 1.5, 6)) * 0.8 -
    30 * Math.max(0, wob(t, tTir3, 1.5, 5));
  const duck = (t) =>
    pass.reduce((m, p) => Math.max(m, E(t, p - 0.45, p - 0.15) * (1 - E(t, p + 0.15, p + 0.5))), 0);
  group(
    {
      pivot: [PEAK[0], PEAK[1] + 8],
      anim: (t) => ({
        x: recoil(t),
        sy: 1 - 0.45 * duck(t) - 0.12 * E(t, tTir3 - 0.5, tTir3 - 0.05) * (t < tTir3 ? 1 : 0),
        sx: 1 + 0.2 * duck(t),
        r: 3 * Math.sin(t * 40) * E(t, tHeure, tTir3 - 0.1) * (t < tTir3 ? 1 : 0),
      }),
    },
    () => {
      P({
        ...gone,
        pts: rrect(PEAK[0] - 34, PEAK[1] - 36, 132, 40, 14),
        fill: "#aab3c2",
        stock: "sugar",
        lift: 6,
        jmp: 0.3,
        tin: tCanon,
        snd: "pop",
      });
      P({
        ...gone,
        pts: rrect(PEAK[0] + 84, PEAK[1] - 42, 18, 52, 8),
        fill: "#5d6b80",
        lift: 7,
        jmp: 0.3,
        tin: tCanon,
        snd: false,
      });
      P({
        ...gone,
        pts: oval(PEAK[0] - 2, PEAK[1] - 8, 26, 26, 14),
        smooth: true,
        fill: "#b3572c",
        stock: "kraft",
        lift: 8,
        jmp: 0.3,
        tin: tCanon + 0.07,
        snd: false,
        extra: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="7" fill="#5a3a26"/>`,
      });
    },
  );
  const MZ = [PEAK[0] + 106, PEAK[1] - 16]; // la bouche du canon
  // la fumée de chaque tir
  [tTir1, tTir2, tTir3].forEach((t0, i) => {
    for (let k = 0; k < 3 + i; k++)
      P({
        pts: blob(
          MZ[0] + 24 + k * 16,
          MZ[1] - 6 + (k % 2) * 16,
          26 + i * 7,
          22 + i * 6,
          8,
          k + i * 4,
          0.2,
        ),
        smooth: true,
        fill: "#f4f1ea",
        alpha: 0.9,
        lift: 3,
        jmp: 0,
        tin: t0 + k * 0.03,
        tout: t0 + 0.5 + k * 0.06,
        to: [60, -40, 20],
        from: [-30, 0, 0],
        snd: false,
        flow: true,
        anim: (t) => ({ x: (t - t0) * 60, y: -(t - t0) * 30, s: 1 + (t - t0) * 0.8 }),
      });
  });
  // les deux premiers tirs : le boulet retombe (près, puis plus loin)
  const tirs = [
    [tTir1, 30, 0.9, 6],
    [tTir2, 96, 1.5, 12],
  ];
  const chute = (th, u) => at(-90 + 9 + (th - 9) * u, RO - 22 - (RO - 22 - RE - 12) * u * u);
  tirs.forEach(([t0, th, dur, nd], i) => {
    for (let k = 1; k <= nd; k++) {
      const p = chute(th, k / (nd + 1));
      P({
        pts: oval(p[0], p[1], 5, 5, 8),
        smooth: true,
        fill: i ? "#f2b134" : "#fbf8f0",
        lift: 0,
        jmp: 0,
        show: (t) => t > t0 + (dur * k) / (nd + 1) && t < tVingt + 0.2 + k * 0.02,
      });
    }
    P({
      pts: oval(0, 0, 15, 15, 12),
      smooth: true,
      fill: "#5d6b80",
      lift: 6,
      jmp: 0,
      flow: true,
      extra: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="4" fill="#dfe4ec"/>`,
      anim: (t) => {
        if (t < t0 || t > tVingt + 0.3) return { o: 0 };
        const u = lin(t, t0, t0 + dur),
          p = chute(th, u),
          b = Math.max(0, wob(t, t0 + dur, 3, 7));
        const n = at(-90 + th, 1);
        return { x: p[0] - (n[0] - C[0]) * b * 26, y: p[1] - (n[1] - C[1]) * b * 26, r: u * 300 };
      },
    });
    const l = chute(th, 1);
    P({
      pts: starPts(l[0], l[1], 30 + i * 8, 14, 7, 0.3),
      fill: "#fbf8f0",
      lift: 2,
      jmp: 0,
      tin: t0 + dur,
      tout: t0 + dur + 0.3,
      snd: "pop",
      to: [0, 0, 20],
    });
  });
  // le grand tir : le boulet fait le tour… puis c'est la station
  group({ pivot: C, flow: true, anim: (t) => ({ r: a2(t) }), show: (t) => t >= tTir3 }, () => {
    P({
      pts: arrowPts(C[0] + RO - 56, C[1], 70, 180, 22),
      fill: GRAV,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      show: (t) => t > tSol - 0.2,
    });
    P({
      pts: oval(C[0] + RO, C[1], 34, 34, 14),
      smooth: true,
      fill: "#ffb52e",
      alpha: 0.45,
      lift: 0,
      jmp: 0,
      show: (t) => t < tStation,
    });
    P({
      pts: oval(C[0] + RO, C[1], 18, 18, 12),
      smooth: true,
      fill: "#5d6b80",
      lift: 7,
      jmp: 0,
      show: (t) => t < tStation,
      extra: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="5" fill="#dfe4ec"/>`,
    });
    station(C[0] + RO, C[1], {
      s: 0.28,
      show: (t) => t >= tStation,
      anim: (t) => ({ r: 90, s: 1 + 0.5 * Math.max(0, wob(t, tStation, 2, 5)) }),
    });
    // le croissant resté collé derrière la station
    P({
      pts: croissantPts(C[0] + RO, C[1] - 96, 26),
      smooth: true,
      fill: "#e8a24a",
      stock: "kraft",
      lift: 4,
      jmp: 0,
      show: (t) => t > tBien + 0.5,
      anim: (t) => ({ r: t * 90 }),
    });
  });
  // le compteur de vitesse
  const cg = { tin: tVingt - 0.1, tout: tAlors + 0.1, to: [0, -80, 6], from: [0, -70, -4] };
  P({
    ...cg,
    layer: "fixed",
    res: 1,
    pts: rect(96, 96, 640, 170, 4, 3),
    fill: "#2a2f3b",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    snd: "pop",
    rot: -2,
    over: (w, h) =>
      `<text x="${w - 28}" y="${h / 2 + 22}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="60" fill="#ffd84a">km/h</text>`,
  });
  compteur(124, 126, 5, (t) => 28000 * EASES.in(lin(t, tVingt, tTir3 - 0.1)), {
    layer: "fixed",
    w: 70,
    h: 108,
    gap: 6,
    sep: 16,
    pad: false,
    g: { ...cg, res: 1, rot: -2 },
    jmp: 0,
  });
  // --- les astronautes tombent avec la station (loupe), et le trampoline ---
  const LX = 1560,
    LY = 300,
    LR = 214;
  const lo = { tin: tAstro - 0.2, tout: D0 + 0.1, jmp: 0 };
  P({
    ...lo,
    pts: oval(LX, LY, LR + 20, LR + 20, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    snd: "pop",
  });
  const lb = clipbox(LX - LR, LY - LR, 2 * LR, 2 * LR, "world", true);
  P({
    ...lo,
    into: lb,
    pts: rect(LX - LR, LY - LR, 2 * LR, 2 * LR),
    fill: "#e6eaf0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    snd: false,
  });
  for (let i = 0; i < 6; i++)
    P({
      into: lb,
      pts: rrect(LX - LR + 40 + i * 72, LY - 60, 10, 130, 5),
      fill: "#c3cbd8",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        if (t < tAstro - 0.1 || t > D0 + 0.1) return { o: 0 };
        const u = ((t * 1.3 + i * 0.37) % 1) * 2 - 1;
        return { y: -u * 300 };
      },
    });
  astronaute(LX - 40, LY + 30, {
    into: lb,
    s: 0.6,
    coiffe: "queue",
    show: (t) => t > tAstro - 0.14 && t < D0 + 0.1,
    anim: (t) => ({ r: -14 + 8 * Math.sin(t * 0.9), y: 10 * Math.sin(t * 1.4) }),
    pose: (t) => ({
      aL: 100 + 14 * Math.sin(t * 2),
      aR: 110 + 14 * Math.sin(t * 2.3),
      lL: -14,
      lR: 12,
      mouth: 1,
      eyes: 2,
      hairR: 0,
    }),
  });
  bouleEau(LX + 110, LY - 60, 24, {
    into: lb,
    show: (t) => t > tAstro - 0.1 && t < D0 + 0.1,
    anim: (t) => ({ y: 12 * Math.sin(t * 1.4 + 1) }),
  });
  // la carte du trampoline
  const KX = 150,
    KY = 250,
    KW = 430,
    KH = 600;
  const tc = {
    tin: tComme - 0.15,
    tout: D0 + 0.15,
    to: [-120, 40, -12],
    from: [-140, 0, -10],
    jmp: 0,
  };
  P({
    ...tc,
    pts: rect(KX - 16, KY - 16, KW + 32, KH + 32, 7, 3),
    fill: "#fbf8f0",
    stock: "fine",
    lift: 9,
    rot: -3,
    snd: "whoosh",
  });
  const kb = clipbox(KX, KY, KW, KH, "world");
  P({
    ...tc,
    into: kb,
    pts: rect(KX, KY, KW, KH),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    snd: false,
  });
  P({
    ...tc,
    into: kb,
    pts: band(KX - 20, KX + KW + 20, KY + KH - 90, KY + KH + 30, 5, 8, 80),
    fill: "#6fbf6a",
    stock: "sugar",
    lift: 2,
    snd: false,
  });
  const jump = (t) => {
    const u = ((((t - tComme) / 1.5) % 1) + 1) % 1;
    return { u, h: 4 * u * (1 - u) };
  };
  const inCard = (t) => t > tComme - 0.05 && t < D0 + 0.15;
  for (const d of [-1, 1])
    P({
      into: kb,
      pts: rect(KX + KW / 2 + d * 130 - 8, KY + KH - 150, 16, 80),
      fill: "#5d6b80",
      lift: 2,
      jmp: 0,
      show: inCard,
    });
  P({
    into: kb,
    pts: rrect(KX + KW / 2 - 150, KY + KH - 166, 300, 26, 12),
    fill: "#2f5bd3",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    show: inCard,
    flow: true,
    pivot: [KX + KW / 2, KY + KH - 166],
    anim: (t) => {
      const { h } = jump(t);
      return { y: 16 * Math.max(0, 1 - h * 5), sy: 1 + 0.5 * Math.max(0, 1 - h * 5) };
    },
  });
  astronaute(KX + KW / 2 - 30, KY + KH - 290, {
    into: kb,
    s: 0.52,
    coiffe: "boucles",
    suit: "#f2b134",
    pants: "#3a9d6e",
    hair: "#2a2320",
    skin: "#c98f62",
    skin2: "#a8703f",
    show: inCard,
    anim: (t) => {
      const { h } = jump(t);
      return { y: -250 * h + 14 * Math.max(0, 1 - h * 5), sy: 1 - 0.1 * Math.max(0, 1 - h * 6) };
    },
    pose: (t) => {
      const { h } = jump(t);
      return {
        aL: 30 + 110 * h,
        aR: 30 + 110 * h,
        lL: -6 - 22 * h,
        lR: 6 + 22 * h,
        mouth: h > 0.5 ? 1 : 0,
        eyes: h > 0.7 ? 2 : 0,
      };
    },
  });
  // son ballon tombe en même temps : à côté, il a l'air de flotter
  P({
    into: kb,
    pts: oval(KX + KW / 2 + 110, KY + KH - 330, 26, 26, 14),
    smooth: true,
    fill: "#e4572e",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    show: inCard,
    flow: true,
    extra: (w, h) => `<path d="M0 ${h / 2}H${w}" stroke="#fbf8f0" stroke-width="6"/>`,
    anim: (t) => {
      const { h } = jump(t);
      return { y: -250 * h + 14 * Math.max(0, 1 - h * 5), r: t * 60 };
    },
  });
  // --- seize levers de soleil : la journée de 24 heures, en seize morceaux jour / nuit ---
  const BX = 168,
    BY = 902,
    CW = 99;
  for (let i = 0; i < 16; i++) {
    const t0 = tSeize - 1.3 + i * 0.17,
      x = BX + i * CW;
    P({
      layer: "fixed",
      res: 1,
      pts: rect(x, BY, CW - 8, 64, i, 2),
      fill: "#1b2340",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      tin: t0,
      tout: E0 - 0.2,
      from: [0, 60, 0],
      snd: i % 2 ? false : "tic",
      extra: (w, h) => `<rect x="0" y="0" width="${w / 2}" height="${h}" fill="#8fd3ff"/>`,
    });
    P({
      layer: "fixed",
      res: 1,
      pts: starPts(x + CW * 0.24, BY - 44, 30, 19, 9, i),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: t0 + 0.05,
      tout: tDej + i * 0.045,
      to: [0, -40, 40],
      from: [0, 50, -30],
      snd: false,
      flow: true,
      anim: (t) => ({ r: t * 40 + i * 20 }),
    });
    P({
      layer: "fixed",
      res: 1,
      pts: croissantPts(x + CW * 0.3, BY - 50, 36),
      smooth: true,
      fill: "#e8a24a",
      stock: "kraft",
      lift: 7,
      jmp: 0,
      tin: tDej + 0.03 + i * 0.045,
      tout: tBien + 0.25 + i * 0.03,
      to: [0, 260, 60 * (i % 2 ? 1 : -1)],
      from: [0, -60, 20],
      snd: i % 4 ? false : "pop",
      extra: (w, h) =>
        `<path d="M${w * 0.3} ${h * 0.2}L${w * 0.36} ${h * 0.7}M${w * 0.5} ${h * 0.12}V${h * 0.62}M${w * 0.7} ${h * 0.2}L${w * 0.64} ${h * 0.7}" stroke="#b3702c" stroke-width="4" fill="none"/>`,
      anim: (t) => ({ r: 8 * Math.sin(t * 5 + i) }),
    });
  }
  compteur(1570, 690, 2, (t) => clamp(Math.floor((t - (tSeize - 1.3)) / 0.17) + 1, 0, 16), {
    layer: "fixed",
    w: 96,
    h: 140,
    pad: false,
    fill: "#ffd84a",
    g: { tin: tSeize - 1.35, tout: E0 - 0.2, to: [0, 80, 8], res: 1, rot: 3 },
    jmp: 0,
  });
  label(1200, 930, "1 tour de Terre = 1 h 30", { tin: tUnTour, tout: tRes - 0.15, fs: 56 });
  label(500, 16, "16 levers de soleil par jour !", {
    tin: tSeize + 0.3,
    tout: tDej - 0.2,
    fs: 56,
    rot: -2,
  });
}
