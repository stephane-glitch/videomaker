/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor V : chez le vétérinaire. Le chat a mal à la patte, il a peur… et il ronronne quand même : ça le calme,
//           comme l'enfant qui serre son doudou dans la salle d'attente.
// Décor N : le panier. Les chatons naissent sourds et aveugles, mais ils sentent les vibrations de leur maman.
//           Quelques jours plus tard, ils ronronnent à leur tour. Leur premier téléphone… en mode vibreur !
{
  const S = set("V", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.14, 3],
  ]);
  const V0 = cue("c-2", "Un") - 0.3,
    tMal = cue("c-2", "mal"),
    tPeur = cue("c-2", "peur"),
    tVet = cue("c-2", "vétérinaire"),
    tRonron = cue("c-2", "ronron", 1),
    tCalme = cue("c-2", "calme"),
    tToi = cue("c-2", "toi"),
    tDoudou = cue("c-2", "doudou"),
    C3 = cue("c-3") - 0.25;
  const TY = 700, // le dessus de la table
    CX = 1000;
  const peur = (t) => E(t, tPeur - 0.35, tPeur) * (1 - E(t, tCalme - 0.1, tCalme + 0.7)),
    calme = (t) => E(t, tCalme - 0.1, tCalme + 0.7);
  sfx(V0 + 0.1, "porte", 0.3);
  sfx(tMal, "pop", 0.45);
  sfx(tPeur - 0.2, "zap", 0.25);
  sfx(tRonron - 0.3, "ronron", 0.4);
  sfx(tDoudou - 0.2, "chime", 0.35);
  const base = camKeys([
    [V0, { x: 1040, y: 520, z: 1.1 }, "hold"],
    [tMal - 0.4, { x: 1030, y: 524, z: 1.16 }, "lin"],
    [tMal + 0.1, { x: CX + 70, y: TY - 60, z: 2.5 }],
    [tPeur - 0.45, { x: CX + 74, y: TY - 64, z: 2.6 }, "lin"],
    [tPeur + 0.1, { x: CX, y: TY - 360, z: 2.0 }],
    [tVet - 0.2, { x: CX + 6, y: TY - 356, z: 2.08 }, "lin"],
    [tVet + 0.5, { x: 1180, y: 500, z: 1.12 }],
    [tRonron, { x: 1170, y: 504, z: 1.18 }, "lin"],
    [tCalme, { x: CX, y: TY - 300, z: 1.7 }],
    [tToi - 0.3, { x: CX - 6, y: TY - 304, z: 1.78 }, "lin"],
    [tToi + 0.5, { x: 400, y: 560, z: 1.5 }],
    [C3, { x: 394, y: 556, z: 1.58 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = calme(t) * (t < tToi ? 1 : 0.4);
    return k
      ? { x: c.x + 1.4 * k * Math.sin(t * 47), y: c.y + 1.1 * k * Math.sin(t * 41 + 1), z: c.z }
      : c;
  };
  // --- le cabinet ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#d5ead6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  // une affiche (une patte), la croix du vétérinaire
  P({
    layer: "board",
    pts: rect(1330, 90, 260, 320, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 2,
    over: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.62}" rx="52" ry="44" fill="#3f8f8a"/>` +
      [-1.5, -0.5, 0.5, 1.5]
        .map(
          (k) =>
            `<ellipse cx="${w / 2 + k * 42}" cy="${h * (0.36 + Math.abs(k) * 0.04)}" rx="18" ry="24" fill="#3f8f8a"/>`,
        )
        .join(""),
  });
  P({
    layer: "board",
    pts: [
      [620, 110],
      [680, 110],
      [680, 170],
      [740, 170],
      [740, 230],
      [680, 230],
      [680, 290],
      [620, 290],
      [620, 230],
      [560, 230],
      [560, 170],
      [620, 170],
    ],
    fill: "#3f8f8a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: band(-600, 2700, 930, 1700, 4, 5, 200),
    fill: "#9fc4c0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // la table d'examen
  [CX - 330, CX + 290].forEach((x) =>
    P({ pts: rect(x, TY + 20, 40, 260), fill: "#8a8f98", stock: "sugar", lift: 3, jmp: 0 }),
  );
  P({
    pts: rrect(CX - 420, TY - 6, 840, 50, 18),
    fill: "#c9ccd2",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // --- le chat : il a mal à la patte, il a peur, puis son ronron le calme ---
  ondes(CX - 220, TY - 330, {
    dir: 180,
    r0: 30,
    r1: 150,
    amp: calme,
    show: (t) => t > tRonron - 0.3,
  });
  ondes(CX + 220, TY - 330, {
    dir: 0,
    r0: 30,
    r1: 150,
    amp: calme,
    show: (t) => t > tRonron - 0.3,
  });
  chat(CX, TY, {
    s: 1.1,
    fill: POIL,
    body: POIL2,
    eyes: (t) => (calme(t) > 0.7 ? 1 : peur(t) > 0.3 ? 2 : 0),
    earsBack: peur,
    anim: (t) => ({
      x: 5 * Math.sin(t * 38) * peur(t) + 2.2 * Math.sin(t * 52) * calme(t),
      sy: 1 - 0.04 * peur(t),
    }),
    tail: (t) => 6 * Math.sin(t * 2) + 20 * Math.sin(t * 9) * peur(t),
  });
  // le pansement sur la patte
  P({
    pts: rrect(CX + 30, TY - 62, 80, 46, 16),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w / 2 - 12} ${h / 2}h24M${w / 2} ${h / 2 - 12}v24" stroke="#d9482f" stroke-width="7" stroke-linecap="round"/>`,
  });
  // « aïe » : trois petits éclairs de douleur
  [0, 1, 2].forEach((k) =>
    P({
      pts: starPts(CX + 150 + k * 16, TY - 110 + k * 44, 22, 9, 4, k),
      fill: "#f2b134",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [CX + 150 + k * 16, TY - 110 + k * 44],
      flow: true,
      show: (t) => t > tMal - 0.2 + k * 0.08 && t < tPeur - 0.2,
      anim: (t) => ({ s: 0.8 + 0.5 * Math.abs(Math.sin(t * 9 + k)), r: 20 * Math.sin(t * 7 + k) }),
    }),
  );
  // --- le vétérinaire ---
  personnage(1500, 600, {
    s: 1.55,
    suit: "#fbf8f0",
    pants: "#3f8f8a",
    coiffe: "long",
    hair: "#3a2a20",
    show: (t) => t > tVet - 0.6,
    anim: (t) => ({
      x: 700 * (1 - EASES.out(lin(t, tVet - 0.6, tVet + 0.1))),
      y: 5 * Math.sin(t * 2),
    }),
    pose: (t) => ({
      aL: 34 + 6 * Math.sin(t * 2.4),
      aR: 14,
      head: -4 + 2 * Math.sin(t * 1.4),
      mouth: 0,
    }),
  });
  // --- dans la salle d'attente : l'enfant et son doudou ---
  P({ pts: rrect(250, 700, 300, 60, 20), fill: "#d9486e", stock: "sugar", lift: 4, jmp: 0 });
  [270, 500].forEach((x) =>
    P({ pts: rect(x, 750, 30, 190), fill: "#8a5a3a", stock: "kraft", lift: 2, jmp: 0 }),
  );
  personnage(400, 480, {
    s: 1.3,
    suit: "#f2b134",
    pants: "#2f4a7a",
    coiffe: "boucles",
    hair: "#3a2a20",
    anim: (t) => ({ r: 3 * Math.sin(t * 1.6), y: 3 * Math.sin(t * 2.2) }),
    pose: (t) => ({ aL: 26, aR: 26, eyes: t > tDoudou - 0.3 ? 1 : 0, head: 6 * Math.sin(t * 1.6) }),
  });
  // le doudou : un ourson serré contre lui
  group(
    {
      pivot: [400, 560],
      flow: true,
      anim: (t) => ({
        r: 3 * Math.sin(t * 1.6) + 4 * Math.sin(t * 3),
        y: 3 * Math.sin(t * 2.2),
        s: 1 + 0.05 * Math.max(0, wob(t, tDoudou - 0.2, 3, 5)),
      }),
    },
    () => {
      [-1, 1].forEach((d) =>
        P({
          pts: oval(400 + d * 40, 470, 20, 20, 10),
          smooth: true,
          fill: "#a8703a",
          stock: "kraft",
          lift: 2,
          jmp: 0,
        }),
      );
      P({
        pts: oval(400, 580, 62, 76, 16),
        smooth: true,
        fill: "#a8703a",
        stock: "kraft",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: oval(400, 506, 56, 50, 16),
        smooth: true,
        fill: "#b88048",
        stock: "kraft",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.66}" rx="20" ry="15" fill="#f0dcb8"/><circle cx="${w / 2}" cy="${h * 0.6}" r="6" fill="${INK}"/><circle cx="${w * 0.32}" cy="${h * 0.4}" r="5" fill="${INK}"/><circle cx="${w * 0.68}" cy="${h * 0.4}" r="5" fill="${INK}"/>`,
      });
      [-1, 1].forEach((d) =>
        P({
          pts: oval(400 + d * 52, 640, 24, 20, 10),
          smooth: true,
          fill: "#b88048",
          stock: "kraft",
          lift: 4,
          jmp: 0,
        }),
      );
    },
  );
  P({
    layer: "front",
    pts: oval(1960, 1120, 320, 220, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "il ronronne aussi quand il a mal, ou peur", {
    tin: tPeur + 0.3,
    tout: tRonron - 0.2,
    fs: 54,
  });
  label(110, 60, "son ronron le calme… comme un doudou", {
    tin: tCalme + 0.2,
    tout: C3 - 0.3,
    fs: 54,
    rot: -1.5,
  });
}
{
  const S = set("N", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.14, 3],
  ]);
  const C3 = cue("c-3") - 0.25,
    tNaissance = cue("c-3", "naissance"),
    tChatons = cue("c-3", "chatons"),
    tSourds = cue("c-3", "sourds"),
    tAveugles = cue("c-3", "aveugles"),
    tSentent = cue("c-3", "sentent"),
    tVibrations = cue("c-3", "vibrations"),
    tMaman = cue("c-3", "maman"),
    tIci = cue("c-3", "ici"),
    tLait = cue("c-3", "lait"),
    C4 = cue("c-4") - 0.25,
    tJours = cue("c-4", "jours"),
    tRonronnent = cue("c-4", "ronronnent"),
    tRepondre = cue("c-4", "répondre"),
    tBien = cue("c-4", "bien"),
    C5 = cue("c-5") - 0.25,
    tTel = cue("c-5", "téléphone"),
    tVibreur = cue("c-5", "vibreur"),
    D0 = T("d");
  const MX = 1120, // la maman
    MY = 760;
  // les quatre chatons : leur place au début, puis contre le ventre de leur maman
  const K = [
    { x0: 420, y0: 800, x1: 900, y1: 800, fill: "#8a94a6", s: 0.4 },
    { x0: 600, y0: 700, x1: 1010, y1: 790, fill: "#e0a45a", s: 0.36 },
    { x0: 300, y0: 690, x1: 1120, y1: 806, fill: "#f3ead2", s: 0.38 },
    { x0: 700, y0: 830, x1: 1230, y1: 794, fill: "#5d6b80", s: 0.36 },
  ];
  const vers = (t, i) => E(t, tIci - 0.5 + i * 0.25, tLait + 0.5 + i * 0.25);
  sfx(C3 + 0.2, "chatons", 0.4);
  sfx(tSourds, "pop", 0.4);
  sfx(tAveugles, "pop", 0.4);
  sfx(tVibrations - 0.3, "ronron", 0.4);
  [0, 0.5, 1].forEach((d) => sfx(tJours - 0.7 + d, "tic", 0.45));
  sfx(tRonronnent, "ronron", 0.4);
  sfx(tBien, "chime", 0.35);
  sfx(tTel - 0.25, "plouf", 0.25);
  sfx(tVibreur - 0.2, "vibreur", 0.5);
  sfx(tVibreur + 0.55, "vibreur", 0.3);
  const base = camKeys([
    [C3, { x: 900, y: 600, z: 1.0 }, "hold"],
    [tChatons - 0.2, { x: 890, y: 610, z: 1.06 }, "lin"],
    [tChatons + 0.4, { x: 520, y: 740, z: 1.9 }],
    [tSentent - 0.3, { x: 530, y: 736, z: 2.0 }, "lin"],
    [tVibrations, { x: 820, y: 700, z: 1.25 }],
    [tIci - 0.3, { x: 826, y: 704, z: 1.3 }, "lin"],
    [tLait + 0.5, { x: 1040, y: 740, z: 1.7 }],
    [C4, { x: 1046, y: 740, z: 1.76 }, "lin"],
    [tJours - 0.5, { x: 1200, y: 520, z: 1.2 }],
    [tRonronnent - 0.3, { x: 1206, y: 524, z: 1.25 }, "lin"],
    [tRonronnent + 0.3, { x: 1060, y: 770, z: 2.0 }],
    [tBien - 0.3, { x: 1066, y: 770, z: 2.1 }, "lin"],
    [tBien + 0.4, { x: 1000, y: 620, z: 1.2 }],
    [C5, { x: 996, y: 624, z: 1.25 }, "lin"],
    [tTel, { x: 1300, y: 700, z: 1.2 }],
    [tVibreur, { x: 1560, y: 780, z: 1.7 }],
    [D0, { x: 1566, y: 776, z: 1.78 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = t > tVibreur - 0.2 ? Math.max(0, Math.sin((t - tVibreur + 0.2) * 5.6)) : 0;
    return k
      ? { x: c.x + 2 * k * Math.sin(t * 47), y: c.y + 1.4 * k * Math.sin(t * 41 + 1), z: c.z }
      : c;
  };
  // --- un coin tranquille : le mur, le plancher, le grand panier ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#e9d3c0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  P({
    layer: "board",
    pts: oval(900, 560, 900, 520, 30),
    smooth: true,
    fill: "#ffe9a8",
    alpha: 0.3,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: band(-600, 2700, 900, 1700, 4, 5, 200),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(900, 880, 900, 130, 34),
    smooth: true,
    fill: "#a8703a",
    stock: "kraft",
    lift: 6,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, k) =>
          `<path d="M${(w * (k + 0.5)) / 22} ${h * 0.1}v${h * 0.8}" stroke="#8a5a3a" stroke-width="8" opacity=".5"/>`,
      ).join(""),
  });
  P({
    pts: oval(900, 850, 840, 96, 34),
    smooth: true,
    fill: "#f6c9d2",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.35),
  });
  // les vibrations de la maman : elles traversent la couverture
  ondes(MX - 330, MY - 30, {
    dir: 180,
    r0: 40,
    r1: 520,
    n: 4,
    period: 1.3,
    half: 0.5,
    w: 12,
    fill: "#d9486e",
    show: (t) => t > tVibrations - 0.4 && t < C4 + 0.4,
  });
  ondes(MX - 250, MY - 180, { dir: 200, r0: 30, r1: 150, show: (t) => t > C4 + 0.2 });
  ondes(MX + 420, MY - 130, { dir: 0, r0: 30, r1: 150, show: (t) => t > tVibrations - 0.4 });
  // --- la maman ---
  chat(MX, MY, {
    s: 1.25,
    pose: "couche",
    fill: POIL,
    body: POIL2,
    eyes: () => 1,
    anim: (t) => ({
      x: t > tVibrations - 0.4 ? 2.2 * Math.sin(t * 52) : 0,
      sy: 1 + 0.015 * Math.sin(t * 1.8),
    }),
    head: (t) => ({ r: 4 * Math.sin(t * 0.8) }),
    tail: (t) => 4 * Math.sin(t * 1.1),
  });
  // --- les chatons : les yeux fermés, les oreilles repliées, ils rampent vers leur maman ---
  K.forEach((k, i) => {
    const pos = (t) => {
      const u = vers(t, i);
      return {
        x: lerp(k.x0, k.x1, u),
        y: lerp(k.y0, k.y1, u) - 14 * Math.sin(u * Math.PI * 4) * (u < 1 ? 1 : 0),
      };
    };
    // quand ils ronronnent à leur tour : de petites ondes
    ondes(0, 0, {
      dir: -110,
      r0: 14,
      r1: 70,
      n: 2,
      period: 0.7,
      w: 7,
      show: (t) => t > tRonronnent - 0.1 + i * 0.12,
      at: (t) => ({ x: k.x1 - 30, y: k.y1 - 110 }),
    });
    chat(0, 0, {
      s: k.s,
      pose: "couche",
      fill: k.fill,
      dark: k.fill,
      eyes: () => 1,
      earsBack: () => 0.9,
      anim: (t) => {
        const p = pos(t),
          sent = t > tSentent - 0.2 && t < tIci ? 5 * Math.sin(t * 9 + i * 2) : 0; // ils sentent que ça vibre
        return {
          x: p.x + (t > tRonronnent + i * 0.12 ? 1.6 * Math.sin(t * 52 + i) : 0),
          y: p.y - Math.abs(sent),
          r: 4 * Math.sin(t * 2.2 + i * 1.7) + sent,
        };
      },
      tail: (t) => 14 * Math.sin(t * 4 + i),
    });
  });
  // « sourds et aveugles » : deux pastilles
  [
    [
      tSourds,
      360,
      `<path d="M-16 6c-8 -34 40 -38 32 -6c-4 14 -14 14 -12 28c-10 4 -14 -4 -20 -22z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
    ],
    [
      tAveugles,
      640,
      `<path d="M-30 0q30 -30 60 0q-30 30 -60 0z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><circle r="9" fill="${INK}"/>`,
    ],
  ].forEach(([tt, x, icon], k) =>
    P({
      pts: oval(x, 520, 66, 66, 20),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tt - 0.1,
      tout: tSentent + 0.1,
      from: [0, -70, k ? 14 : -14],
      snd: false,
      flow: true,
      anim: (t) => ({ y: 5 * Math.sin(t * 3 + k) }),
      over: (w, h) =>
        `<g transform="translate(${w / 2} ${h / 2})">${icon}<path d="M-40 40L40 -40" stroke="#d9482f" stroke-width="11" stroke-linecap="round"/></g>`,
    }),
  );
  // « au bout de quelques jours » : le petit calendrier
  P({
    pts: rect(1500, 200, 230, 250, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tJours - 0.9,
    tout: tBien + 0.6,
    from: [80, -60, 8],
    snd: false,
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="${h * 0.3}" fill="#d9482f"/><text x="${w / 2}" y="${h * 0.22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#fbf8f0">JOUR</text>`,
  });
  compteur(1578, 300, 1, (t) => 1 + Math.floor(clamp((t - tJours + 0.7) * 2, 0, 2)), {
    fill: "#fbf8f0",
    g: { tin: tJours - 0.85, tout: tBien + 0.6, from: [80, -60, 8] },
    jmp: 0,
    lift: 0,
  });
  // des cœurs : « tout va bien, maman »
  for (let i = 0; i < 4; i++)
    P({
      pts: coeurPts(0, 0, 26),
      smooth: true,
      fill: "#d9486e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tBien - 0.3 && t < C5 + 0.6,
      anim: (t) => {
        const u = ((((t - tBien) * 0.6 + i / 4) % 1) + 1) % 1;
        return {
          x: 900 + i * 110 + 20 * Math.sin(t * 2 + i),
          y: 640 - 260 * u,
          s: 0.5 + 0.6 * Math.sin(u * Math.PI),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  // --- « leur premier téléphone… en mode vibreur ! » ---
  const TX = 1640,
    TYY = 800;
  const bzz = (t) => (t > tVibreur - 0.2 ? Math.max(0, Math.sin((t - tVibreur + 0.2) * 5.6)) : 0);
  ondes(TX - 110, TYY - 40, {
    dir: 180,
    r0: 20,
    r1: 130,
    period: 0.5,
    amp: bzz,
    fill: "#2f4a7a",
    show: (t) => t > tVibreur - 0.2,
  });
  ondes(TX + 110, TYY - 40, {
    dir: 0,
    r0: 20,
    r1: 130,
    period: 0.5,
    amp: bzz,
    fill: "#2f4a7a",
    show: (t) => t > tVibreur - 0.2,
  });
  group(
    {
      pivot: [TX, TYY + 100],
      flow: true,
      show: (t) => t > tTel - 0.4,
      anim: (t) => ({
        y:
          -1000 * (1 - EASES.in(lin(t, tTel - 0.4, tTel - 0.1))) -
          26 * Math.max(0, wob(t, tTel - 0.1, 3, 6)),
        r: 6 + 5 * Math.sin(t * 60) * bzz(t),
        x: 4 * Math.sin(t * 53) * bzz(t),
      }),
    },
    () => {
      P({
        pts: rrect(TX - 78, TYY - 150, 156, 290, 26),
        fill: "#2a2f3a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: rrect(TX - 64, TYY - 126, 128, 230, 14),
        fill: "#8fd3ff",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.56}" rx="26" ry="22" fill="#2f4a7a"/>` +
          [-1.5, -0.5, 0.5, 1.5]
            .map(
              (k) =>
                `<ellipse cx="${w / 2 + k * 21}" cy="${h * (0.36 + Math.abs(k) * 0.03)}" rx="9" ry="12" fill="#2f4a7a"/>`,
            )
            .join(""),
      });
    },
  );
  P({
    layer: "front",
    pts: oval(-80, 1120, 340, 220, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "les chatons naissent sourds et aveugles", {
    tin: tAveugles + 0.3,
    tout: tSentent + 0.2,
    fs: 54,
  });
  label(110, 60, "ils sentent les vibrations de leur maman", {
    tin: tVibrations,
    tout: tIci + 0.2,
    fs: 54,
    rot: -1.5,
  });
  label(110, 930, "quelques jours plus tard, ils ronronnent aussi", {
    tin: tRonronnent + 0.2,
    tout: C5,
    fs: 52,
  });
}
