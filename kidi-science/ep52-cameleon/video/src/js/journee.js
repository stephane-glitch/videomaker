/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : une journée de caméléon. Le matin il a froid : il devient sombre pour attraper la chaleur du soleil ;
//           à midi il a trop chaud : il devient pâle ; la nuit il dort, tout pâle : un coup de lampe et on le voit.
{
  const S = set("E", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const E0 = T("e"),
    tThermo = cue("e-1", "thermomètre"),
    tMatin = cue("e-1", "matin"),
    tFroid = cue("e-1", "froid"),
    tSombre = cue("e-1", "sombre"),
    tChaleur = cue("e-1", "chaleur"),
    tSoleil = cue("e-1", "soleil"),
    tMidi = cue("e-1", "midi"),
    tChaud = cue("e-1", "chaud"),
    tPale = cue("e-1", "pâle"),
    E2 = cue("e-2") - 0.25,
    tNoir = cue("e-2", "noir"),
    tBlanc = cue("e-2", "blanc"),
    tMalin = cue("e-2", "Malin"),
    E3 = cue("e-3") - 0.25,
    tNuit = cue("e-3", "nuit"),
    tDort = cue("e-3", "dort"),
    tPalit = cue("e-3", "pâlit"),
    tLampe = cue("e-3", "lampe"),
    tRepere = cue("e-3", "repère"),
    Z0 = T("z");
  const CX = 880,
    BY = 700,
    // la hauteur du soleil : 0 = il se lève, 1 = midi (e-2 : on rejoue le matin, puis midi)
    haut = (t) =>
      E(t, tMidi - 0.9, tMidi + 0.2) - E(t, E2, E2 + 0.4) + E(t, tBlanc - 0.7, tBlanc - 0.2),
    nuit = (t) => E(t, E3, tNuit + 0.4),
    soleil = (t) => [
      lerp(330, 1000, haut(t)),
      lerp(520, 150, Math.sin((haut(t) * Math.PI) / 2)) + 900 * nuit(t),
    ],
    sombre = (t) => E(t, tSombre - 0.3, tSombre + 0.2) * (1 - E(t, tMidi - 0.6, tMidi)),
    pale = (t) =>
      E(t, tPale - 0.5, tPale) * (1 - E(t, E2, E2 + 0.3)) + E(t, tPalit - 0.4, tPalit + 0.1),
    dort = (t) => t > tDort - 0.2 && t < tRepere - 0.1,
    chaud = (t) =>
      0.2 +
      0.32 * E(t, tSombre, tSoleil) +
      0.36 * E(t, tMidi - 0.3, tChaud) -
      0.2 * E(t, tPale - 0.2, E2);
  sfx(E0 + 0.2, "chime", 0.25);
  sfx(tFroid, "glacons", 0.25);
  sfx(tSombre, "pop", 0.4);
  sfx(tMidi - 0.5, "whoosh", 0.25);
  sfx(tPale - 0.2, "pop", 0.4);
  sfx(tNoir - 0.1, "pop", 0.45);
  sfx(tBlanc - 0.1, "pop", 0.45);
  sfx(tMalin, "chime", 0.35);
  sfx(tNuit, "vent", 0.1);
  sfx(tLampe, "tic", 0.5);
  sfx(tRepere, "pop-gros", 0.35);
  S.cam = camKeys([
    [E0, { x: 960, y: 520, z: 1.0 }, "hold"],
    [tMatin, { x: 940, y: 520, z: 1.06 }, "lin"],
    [tSombre, { x: 860, y: 540, z: 1.4 }],
    [tSoleil, { x: 850, y: 530, z: 1.46 }, "lin"],
    [tMidi, { x: 960, y: 470, z: 1.0 }],
    [tChaud, { x: 960, y: 466, z: 1.04 }, "lin"],
    [tPale, { x: 880, y: 520, z: 1.4 }],
    [E2, { x: 890, y: 516, z: 1.45 }, "lin"],
    [E2 + 0.5, { x: 940, y: 510, z: 1.12 }],
    [E3, { x: 950, y: 506, z: 1.16 }, "lin"],
    [tNuit + 0.4, { x: 960, y: 520, z: 1.0 }],
    [tLampe - 0.3, { x: 950, y: 520, z: 1.05 }, "lin"],
    [tLampe + 0.4, { x: 880, y: 540, z: 1.5 }],
    [Z0, { x: 890, y: 536, z: 1.58 }, "lin"],
  ]);
  // le ciel du matin, puis celui de midi par-dessus
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#f7c9a0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ a: haut(t) }),
  });
  // le soleil
  group({ pivot: [0, 0], flow: true, anim: (t) => ({ x: soleil(t)[0], y: soleil(t)[1] }) }, () => {
    P({
      layer: "board",
      pts: starPts(0, 0, 190, 130, 14, 0),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({ r: t * 20, s: 1 + 0.05 * Math.sin(t * 6) }),
    });
    P({
      layer: "board",
      pts: oval(0, 0, 112, 112, 24),
      smooth: true,
      fill: "#fff3b0",
      stock: "sugar",
      lift: 1,
      jmp: 0,
    });
  });
  P({
    layer: "board",
    pts: band(-700, 2620, 780, 1500, 6, 60, 180),
    fill: "#2e7d4f",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  [-60, 520, 1100, 1700].forEach((x, i) =>
    feuillage(x, 1220, 4, { layer: "board", s: 1.5, seed: i * 5 + 1 }),
  );
  // le tronc et la branche
  P({
    pts: rect(1560, -500, 340, 2080, 3, 2),
    fill: "#8a5f35",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({
    pts: strip(
      [
        [300, BY + 44],
        [900, BY + 26],
        [1700, BY + 40],
      ],
      50,
      76,
    ),
    fill: "#7a5230",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    res: 1,
  });
  feuillage(330, BY + 40, 3, { s: 0.8, seed: 31, ouvert: 40 });
  // le thermomètre : la température du caméléon
  thermometre(1380, 430, {
    h: 380,
    fill: "#e4572e",
    zero: 0.08,
    niveau: (t) => chaud(t) + 0.012 * Math.sin(t * 8),
    g: { tin: tThermo - 0.3, tout: E3 + 0.2, from: [0, -160, 8] },
  });
  // les rayons du soleil : sombre, il les garde (ils s'arrêtent sur lui) ; pâle, il les renvoie
  for (let i = 0; i < 10; i++) {
    const ph = (t) => (((t * 0.9 + i / 10) % 1) + 1) % 1,
      cible = [CX - 120 + (i % 5) * 60, BY - 250];
    P({
      pts: oval(0, 0, 14, 14, 8),
      smooth: true,
      fill: "#ffd84a",
      lift: 5,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tMatin && nuit(t) < 0.1,
      anim: (t) => ({
        x: lerp(soleil(t)[0], cible[0], ph(t)),
        y: lerp(soleil(t)[1], cible[1], ph(t)),
        s: 0.6 + 0.6 * ph(t),
      }),
    });
    // renvoyés quand il est pâle
    P({
      pts: oval(0, 0, 12, 12, 8),
      smooth: true,
      fill: "#fffbe0",
      lift: 5,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => pale(t) > 0.5 && nuit(t) < 0.1,
      anim: (t) => ({
        x: cible[0] + (cible[0] - CX) * 3 * ph(t) + 200 * ph(t),
        y: cible[1] - 420 * ph(t),
        a: 1 - ph(t),
      }),
    });
  }
  // la nuit tombe sur tout le décor (mais pas sur lui : il est pâle, on le voit)
  P({
    pts: rect(-700, -500, 3320, 2080),
    fill: "#10142e",
    lift: 5,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => nuit(t) > 0.01,
    anim: (t) => ({ a: 0.84 * nuit(t) }),
  });
  for (let i = 0; i < 26; i++) {
    const x = rnd(i * 3 + 1) * 1920,
      y = rnd(i * 5 + 2) * 600,
      r = 7 + rnd(i * 7) * 9;
    P({
      pts: starPts(x, y, r, r * 0.42, 4, i),
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => nuit(t) > 0.3,
      anim: (t) => ({
        s:
          EASES.back(lin(t, tNuit + i * 0.03, tNuit + 0.3 + i * 0.03)) *
          (1 + 0.3 * Math.sin(t * 3 + i)),
      }),
    });
  }
  P({
    pts: croissantPts(1250, 210, 90),
    fill: "#fff3b0",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    rot: -30,
    pivot: [1250, 210],
    tin: tNuit + 0.2,
    from: [0, -200, 30],
    snd: false,
  });
  // le faisceau de la lampe
  P({
    pts: [
      [-300, 1260],
      [CX - 330, BY - 360],
      [CX + 420, BY + 60],
    ],
    fill: "#fff3b0",
    alpha: 0.42,
    lift: 0,
    jmp: 0,
    pivot: [-300, 1260],
    flow: true,
    show: (t) => t > tLampe - 0.5,
    anim: (t) => ({
      r: -34 * (1 - EASES.out(lin(t, tLampe - 0.5, tLampe))) + 1.5 * Math.sin(t * 5),
    }),
  });
  // le caméléon
  cameleon(CX, BY - 4, {
    s: 1.15,
    teintes: [VERT, { ...SOMBRE, a: sombre }, { ...PALE, a: pale }],
    look: (t) => (t < E3 ? [6 * Math.sin(t * 1.4) - 6, -6] : [-8, 6]),
    dort,
    anim: (t) => ({
      r:
        1.5 * Math.sin(t * 1.2) +
        3 * Math.sin(t * 30) * E(t, tFroid - 0.2, tFroid) * (1 - E(t, tSombre, tSoleil)),
      sy:
        1 +
        0.02 * Math.sin(t * 2.2) +
        0.08 *
          Math.max(
            0,
            wob(t, tSombre, 4, 6),
            wob(t, tPale - 0.3, 4, 6),
            wob(t, tRepere - 0.1, 3, 5),
          ),
      y: -50 * Math.max(0, wob(t, tRepere - 0.1, 2.5, 4)),
    }),
  });
  // les petites marques de chaleur sur son dos sombre
  [0, 1, 2, 3].forEach((k) =>
    P({
      pts: starPts(CX - 140 + k * 80, BY - 290 - (k % 2) * 30, 22, 8, 4, 0),
      fill: "#f2812e",
      lift: 6,
      jmp: 0,
      pivot: [CX - 140 + k * 80, BY - 290],
      flow: true,
      show: (t) => sombre(t) > 0.6 && t > tChaleur - 0.3,
      anim: (t) => ({
        s: 0.6 + 0.7 * Math.abs(Math.sin(t * 5 + k)),
        y: -20 * Math.abs(Math.sin(t * 3 + k)),
      }),
    }),
  );
  // e-2 : le pull noir du matin, le tee-shirt blanc de midi
  [
    ["#2b2b2b", tNoir - 0.15, tBlanc - 0.45],
    ["#fbf8f0", tBlanc - 0.15, E3 - 0.05],
  ].forEach(([fill, a, b], k) => {
    const q = (dx, dy) => [CX + dx * 1.15, BY - 4 + dy * 1.15];
    P({
      pts: [
        q(-150, -84),
        q(-118, -176),
        q(-24, -220),
        q(84, -198),
        q(140, -150),
        q(128, -70),
        q(56, -30),
        q(-80, -28),
      ],
      smooth: true,
      fill,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: a,
      tout: b,
      from: [0, -200, 14],
      over: (w, h) =>
        k
          ? `<path d="M${w * 0.3} ${h * 0.4}h${w * 0.4}M${w * 0.5} ${h * 0.4}v${h * 0.36}" stroke="#e4472e" stroke-width="14" stroke-linecap="round"/>`
          : Array.from(
              { length: 5 },
              (_, i) =>
                `<path d="M${w * (0.15 + i * 0.17)} ${h * 0.12}v${h * 0.76}" stroke="#55514a" stroke-width="6" opacity=".8"/>`,
            ).join(""),
    });
  });
  letters("!", CX + 330, BY - 520, {
    size: 150,
    tin: tRepere - 0.1,
    tout: Z0 + 0.2,
    snd: false,
    jmp: 0,
    shift: 1,
  });
  label(110, 930, "sombre : il attrape la chaleur", { tin: tSombre + 0.1, tout: tMidi - 0.5 });
  label(110, 930, "pâle : il renvoie la chaleur", { tin: tPale - 0.2, tout: E2 - 0.1 });
  label(110, 930, "la nuit, il dort… tout pâle", { tin: tPalit - 0.2, tout: Z0 - 0.15 });
}
