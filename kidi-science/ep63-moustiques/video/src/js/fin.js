/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : les ailes au ralenti. Cinq cents battements par seconde : c'est ce qui fait le bruit.
{
  const S = set(
    "A",
    [
      ["sky", 0],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.AILES1,
    tAiles = cue("e-2", "ailes"),
    tElles = cue("e-2", "elles"),
    tBattent = cue("e-2", "battent"),
    tCinq = cue("e-2", "cinq"),
    tSeconde = cue("e-2", "seconde"),
    FIN = COUPE.PART1;
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#1f4a5a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<radialGradient id="gFondA" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#3f8a9a"/><stop offset="1" stop-color="#12303c"/></radialGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gFondA)"/>`,
  });
  // les bandes de la pellicule, en haut et en bas
  for (const y of [0, 990])
    P({
      layer: "sky",
      pts: rect(-60, y, 2040, 90),
      fill: "#0c1a22",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      extra: (w, h) =>
        Array.from(
          { length: 26 },
          (_, i) =>
            `<rect x="${i * 80 + 20}" y="${h * 0.26}" width="44" height="${h * 0.48}" rx="8" fill="#3f8a9a"/>`,
        ).join(""),
      flow: true,
      anim: (t) => ({ x: -modulo((t - t0) * 60, 80) }),
    });
  const MX = 1040,
    MY = 720,
    MS = 3.4,
    lent = (t) => t > tElles - 0.2;
  // les ondes du bruit qui partent des ailes
  for (let i = 0; i < 4; i++)
    P({
      pts: strip(
        curve(
          [-60, -30, 0, 30, 60].map((a) => [
            MX - 40 + 300 * Math.cos(((a - 90) * Math.PI) / 180),
            MY - 330 + 300 * Math.sin(((a - 90) * Math.PI) / 180),
          ]),
          4,
        ),
        12,
      ),
      fill: "#fff6e0",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [MX - 40, MY - 330],
      flow: true,
      anim: (t) => {
        const k = modulo((t - t0) * 0.9 + i / 4, 1);
        return { s: 0.5 + 1.4 * k, o: 1 - k };
      },
    });
  // deux moustiques au même endroit : à vitesse réelle (les ailes se brouillent), puis au ralenti
  for (const k of [0, 1])
    moustique(MX, MY, {
      s: MS,
      bat: k ? 4 : 24,
      vol: () => true,
      show: (t) => (lent(t) ? 1 : 0) === k,
      anim: (t) => ({ y: (k ? 14 : 8) * Math.sin(t * (k ? 2 : 9)), r: 3 * Math.sin(t * 2.2) }),
    });
  // à vitesse réelle : un éventail d'ailes fantômes
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [MX - 14, MY - 286],
        [MX - 60 + i * 60, MY - 620 + Math.abs(i - 2) * 50],
        [MX + 40 + i * 70, MY - 660 + Math.abs(i - 2) * 70],
        [MX + 40, MY - 270],
      ],
      smooth: true,
      fill: "#dfeeff",
      stock: "none",
      alpha: 0.28,
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => !lent(t),
    });
  sfx(t0, "moustique", 0.5);
  sfx(tElles - 0.2, "tic", 0.5);
  // le panneau « RALENTI »
  P({
    layer: "hud",
    pts: rect(110, 120, 330, 96, 3, 3),
    fill: "#d9342b",
    stock: "sugar",
    lift: 9,
    rot: -3,
    jmp: 0,
    tin: tElles - 0.2,
    from: [-400, 0, -10],
    snd: "pop",
    flow: true,
    pivot: [275, 168],
    anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 6) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#fff6e0">RALENTI</text>`,
  });
  // le chronomètre : une seconde
  {
    const cx = 330,
      cy = 600,
      tin = tBattent - 0.2,
      g = { layer: "hud", jmp: 0, tin, from: [-500, 0, -20], snd: false };
    P({
      ...g,
      pts: rect(cx - 26, cy - 230, 52, 60, 2, 3),
      fill: "#8a94a6",
      stock: "sugar",
      lift: 6,
    });
    P({
      ...g,
      pts: oval(cx, cy, 190, 190, 40),
      smooth: true,
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 9,
      snd: "pop",
    });
    P({
      ...g,
      pts: oval(cx, cy, 158, 158, 40),
      smooth: true,
      fill: "#fffdf6",
      stock: "sugar",
      lift: 3,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<rect x="${w / 2 - 4}" y="10" width="8" height="${i % 3 ? 16 : 30}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
        ).join("") +
        `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">1 seconde</text>`,
    });
    P({
      ...g,
      pts: rect(cx - 6, cy - 130, 12, 140),
      fill: "#d9342b",
      stock: "sugar",
      lift: 4,
      pivot: [cx, cy],
      flow: true,
      anim: (t) => ({ r: 360 * lin(t, tCinq - 0.5, tSeconde + 0.3) }),
    });
    P({ ...g, pts: oval(cx, cy, 16, 16, 12), smooth: true, fill: INK, stock: "none", lift: 2 });
  }
  // le compteur des battements
  {
    const cx = 1290,
      cy = 110,
      n = (t) => Math.round((500 * lin(t, tCinq - 0.5, tSeconde + 0.3)) / 5) * 5,
      g = { layer: "hud", jmp: 0, tin: tBattent - 0.1, from: [0, -300, 6], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 520, 250, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 520, 74, 4, 3),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 11,
      rot: 2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#fff6e0">battements d'ailes</text>`,
    });
    compteur(cx + 110, cy + 100, 3, n, {
      layer: "hud",
      w: 90,
      h: 124,
      gap: 12,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tBattent - 0.05, from: [0, -300, 6] },
    });
    sfx(tCinq - 0.5, "compteur", 0.4);
    sfx(tSeconde + 0.3, "chime", 0.4);
  }
  S.cam = camKeys([
    [t0 - 0.2, { x: MX - 60, y: MY - 300, z: 1.5 }],
    [tElles - 0.3, { x: MX - 50, y: MY - 300, z: 1.4 }, "lin"],
    [tElles + 0.3, { x: MX - 80, y: MY - 250, z: 1.0 }, "io"],
    [FIN + 0.2, { x: MX - 100, y: MY - 260, z: 1.08 }, "lin"],
  ]);
}
// Décor E : l'eau qui ne bouge pas. Une flaque, un seau, une soucoupe sous un pot de fleurs ; la ponte ; puis, dans l'eau,
//           les larves qui grandissent et s'envolent. Enfin : on vide la soucoupe.
{
  const S = set(
    "E",
    [
      ["sky", 0],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.EAU1,
    tCherche = cue("e-4", "cherche"),
    tFlaque = cue("e-4", "flaque"),
    tSeau = cue("e-4", "seau"),
    tSouc = cue("e-4", "soucoupe"),
    tPot = cue("e-4", "pot"),
    tPond = cue("e-4", "pond"),
    tCent = cue("e-4", "cent"),
    tBebes = cue("e-4", "bébés"),
    tGrand = cue("e-4", "grandissent"),
    tEnvol = cue("e-4", "s'envolent"),
    F0 = T("f"),
    tMoins = cue("f-1", "moins"),
    tVide = cue("f-2", "vide"),
    tSoucoupes = cue("f-2", "soucoupes"),
    FIN = COUPE.CIEL1,
    Z2 = tBebes - 0.3,
    ZX = 5000;
  const GY = 880;
  const sousEau = (t) => t >= Z2 && t < F0;
  // le ciel du petit matin (ou l'eau, vue de dedans)
  for (const k of [0, 1])
    P({
      layer: "sky",
      pts: rect(-60, -60, 2040, 1200),
      fill: k ? "#3f93cc" : "#f6c9b0",
      stock: "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 1,
      show: (t) => (sousEau(t) ? 1 : 0) === k,
      defs: k
        ? `<linearGradient id="gEauE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3f4"/><stop offset=".3" stop-color="#63b8e4"/><stop offset="1" stop-color="#2a6aa8"/></linearGradient>`
        : `<linearGradient id="gCielE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb8e8"/><stop offset=".6" stop-color="#f6d9c0"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient>`,
      over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#${k ? "gEauE" : "gCielE"})"/>`,
    });
  // ===== endroit 1 : la terrasse =====
  P({
    pts: [
      [-600, 1300],
      [-600, 640],
      [300, 590],
      [1200, 650],
      [2100, 600],
      [2800, 650],
      [2800, 1300],
    ],
    smooth: true,
    fill: "#7fb86a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  arbre(160, 720, { s: 1.2, wind: 1 });
  P({
    pts: rect(-600, GY - 30, 3400, 600, 2, 3),
    fill: "#d9b48a",
    stock: "coton",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => {
      let s = `<rect width="${w}" height="14" fill="#b98f66"/>`;
      for (let x = 0; x < w; x += 260)
        s += `<rect x="${x}" width="6" height="${h}" fill="#b98f66" opacity=".6"/>`;
      return s;
    },
  });
  const FL = [430, GY + 60],
    SE = [1010, GY + 20],
    SO = [1640, GY + 10];
  // la flaque
  P({
    pts: blob(FL[0], FL[1], 230, 44, 18, 5, 0.12),
    smooth: true,
    fill: "#6fb0dc",
    stock: "coton",
    lift: 1,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.4}" rx="${w * 0.2}" ry="${h * 0.14}" fill="#dff4ff" opacity=".7"/>`,
  });
  // le seau
  P({
    pts: strip(
      curve(
        [
          [SE[0] - 120, SE[1] - 230],
          [SE[0], SE[1] - 330],
          [SE[0] + 120, SE[1] - 230],
        ],
        6,
      ),
      9,
    ),
    fill: "#5d6b80",
    stock: "none",
    lift: 2,
    jmp: 0,
  });
  P({
    pts: [
      [SE[0] - 130, SE[1] - 240],
      [SE[0] + 130, SE[1] - 240],
      [SE[0] + 100, SE[1]],
      [SE[0] - 100, SE[1]],
    ],
    fill: "#e0457b",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    extra: (w, h) =>
      `<rect width="${w}" height="24" fill="#b3345e"/><ellipse cx="${w / 2}" cy="20" rx="${w * 0.44}" ry="12" fill="#6fb0dc"/>`,
  });
  // le pot de fleurs sur sa soucoupe ; la soucoupe peut se vider (elle bascule)
  const vide = (t) => E(t, tVide - 0.1, tVide + 0.4) - E(t, tSoucoupes + 0.9, tSoucoupes + 1.3);
  group(
    {
      pivot: [SO[0], SO[1]],
      flow: true,
      anim: (t) => ({ y: -330 * vide(t), r: -5 * vide(t), x: -40 * vide(t) }),
    },
    () => {
      // le géranium
      for (let i = 0; i < 5; i++) {
        const x = SO[0] - 90 + i * 45,
          h = 150 + ((i * 53) % 80);
        P({
          pts: rect(x - 5, SO[1] - 250 - h, 10, h + 20),
          fill: "#4f9a52",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
        P({
          pts: blob(x, SO[1] - 260 - h, 44, 40, 10, i, 0.16),
          smooth: true,
          fill: i % 2 ? "#e0362c" : "#ff6f4a",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          pivot: [x, SO[1] - 240],
          flow: true,
          anim: (t) => ({ r: 3 * Math.sin(t * 1.5 + i) }),
        });
      }
      for (const d of [-1, 1])
        P({
          pts: blob(SO[0] + d * 120, SO[1] - 280, 70, 36, 10, d + 3, 0.1),
          smooth: true,
          fill: "#57b368",
          stock: "sugar",
          lift: 3,
          rot: d * 20,
          jmp: 0,
        });
      P({
        pts: [
          [SO[0] - 130, SO[1] - 250],
          [SO[0] + 130, SO[1] - 250],
          [SO[0] + 96, SO[1] - 34],
          [SO[0] - 96, SO[1] - 34],
        ],
        fill: "#c9703c",
        stock: "kraft",
        lift: 7,
        jmp: 0,
        extra: (w, h) => `<rect width="${w}" height="40" fill="#a85a2c"/>`,
      });
    },
  );
  // l'eau de la soucoupe (elle se renverse), puis la soucoupe
  const EGG = [SO[0] + 150, SO[1] - 30];
  group({ pivot: [SO[0] + 210, SO[1]], flow: true, anim: (t) => ({ r: 32 * vide(t) }) }, () => {
    P({
      pts: rect(SO[0] - 190, SO[1] - 36, 380, 14),
      fill: "#6fb0dc",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => t < tVide + 0.25,
    });
    // le radeau d'œufs posé sur l'eau
    for (let i = 0; i < 16; i++)
      P({
        pts: oval(EGG[0] - 44 + (i % 8) * 12, EGG[1] - 8 - Math.floor(i / 8) * 9, 6, 9, 8),
        smooth: true,
        fill: "#3a2a20",
        stock: "none",
        lift: 1,
        jmp: 0,
        tin: tPond + 0.1 + i * 0.07,
        from: [0, -40, 0],
        snd: i % 4 ? false : "tic",
        show: (t) => t < tVide + 0.25,
      });
    P({
      pts: [
        [SO[0] - 210, SO[1] - 30],
        [SO[0] + 210, SO[1] - 30],
        [SO[0] + 170, SO[1] + 6],
        [SO[0] - 170, SO[1] + 6],
      ],
      fill: "#b9622f",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
  });
  // l'eau renversée
  for (let i = 0; i < 9; i++)
    P({
      pts: gouttePts(SO[0] + 230, SO[1] - 10, 16 + (i % 3) * 5),
      smooth: true,
      fill: "#6fb0dc",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: [SO[0] + 230, SO[1] - 10],
      flow: true,
      show: (t) => t > tVide + 0.2 + i * 0.04 && t < tVide + 1.0 + i * 0.04,
      anim: (t) => {
        const k = lin(t, tVide + 0.2 + i * 0.04, tVide + 1.0 + i * 0.04);
        return { x: (60 + i * 26) * k, y: -70 * Math.sin(Math.PI * k) + 60 * k, s: 1 - 0.4 * k };
      },
    });
  sfx(tVide + 0.25, "plouf", 0.4);
  // le nounours qui vide la soucoupe
  nounours(SO[0] - 360, GY - 10, {
    s: 1.25,
    show: (t) => t >= F0 - 0.2,
    bras: (t, d) => (d > 0 ? 30 + 110 * vide(t) : 14 + 4 * Math.sin(t * 1.6)),
    anim: (t) => ({
      sy: 1 + 0.014 * Math.sin(t * 2.3),
      y: -24 * Math.abs(wob(t, tSoucoupes + 1.0, 2.4, 3)),
    }),
  });
  // les trois étiquettes posées : la flaque, le seau, la soucoupe
  [
    [FL[0], FL[1] - 150, "une flaque", tFlaque],
    [SE[0], SE[1] - 450, "un seau", tSeau],
    [SO[0] - 330, SO[1] - 360, "une soucoupe", tSouc],
  ].forEach(([x, y, txt, tin], i) =>
    P({
      pts: rect(x - txt.length * 14 - 30, y, txt.length * 28 + 60, 78, i + 2, 3),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 8,
      rot: i - 1,
      jmp: 0,
      tin: tin - 0.15,
      tout: tPond - 0.2,
      from: [0, 60, 0],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="48" fill="${INK}">${txt}</text>`,
    }),
  );
  // la moustique au ventre plein : elle visite les trois, puis se pose sur la soucoupe et pond
  const STOPS = [
    [t0, -200, 300],
    [tFlaque - 0.1, FL[0] + 40, FL[1] - 190],
    [tSeau - 0.1, SE[0] + 40, SE[1] - 420],
    [tSouc - 0.1, SO[0] + 120, SO[1] - 500],
    [tPot + 0.5, EGG[0] + 96, EGG[1] - 6],
  ];
  function me(t) {
    for (let i = STOPS.length - 1; i > 0; i--)
      if (t >= STOPS[i - 1][0]) {
        const [ta, xa, ya] = STOPS[i - 1],
          [tb, xb, yb] = STOPS[i],
          u = ease(lin(t, ta, tb));
        return {
          x: lerp(xa, xb, u) + 14 * Math.sin(t * 7) * (u < 1 ? 1 : 0),
          y: lerp(ya, yb, u) - 70 * Math.sin(Math.PI * u),
          vol: u < 1 || i < STOPS.length - 1,
        };
      }
    return { x: STOPS[0][1], y: STOPS[0][2], vol: true };
  }
  moustique(0, 0, {
    s: 1.2,
    vol: (t) => me(t).vol,
    ventre: (t) => 1 - 0.8 * E(t, tPond, tCent + 0.8),
    show: (t) => t < F0,
    anim: (t) => ({
      x: me(t).x,
      y: me(t).y,
      r: me(t).vol ? 7 * Math.sin(t * 8) : 0,
      sy: 1 + (me(t).vol ? 0 : 0.04 * Math.sin(t * 12)),
    }),
  });
  sfx(t0, "moustique", 0.35);
  // le compteur des œufs
  {
    const cx = 110,
      cy = 250,
      n = (t) => Math.round(120 * lin(t, tPond, tCent + 0.9)),
      g = {
        layer: "hud",
        jmp: 0,
        tin: tPond - 0.2,
        tout: Z2 - 0.1,
        from: [-600, 0, -6],
        to: [-640, 0, 6],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx, cy, 440, 250, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: -2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 440, 74, 4, 3),
      fill: "#3a2a20",
      stock: "sugar",
      lift: 11,
      rot: -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#fff6e0">œufs</text>`,
    });
    compteur(cx + 80, cy + 100, 3, n, {
      layer: "hud",
      w: 86,
      h: 124,
      gap: 12,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tPond - 0.15, tout: Z2 - 0.1, from: [-600, 0, -6], to: [-640, 0, 6] },
    });
    sfx(tPond + 0.1, "compteur", 0.35);
  }
  // ===== endroit 2 : dans l'eau de la soucoupe =====
  {
    const SY = 260; // la surface, vue de dessous
    // la surface et le fond en terre cuite
    P({
      pts: rect(ZX - 900, SY - 500, 3800, 500),
      fill: "#f6d9c0",
      stock: "coton",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.6,
    });
    P({
      pts: rect(ZX - 900, SY - 8, 3800, 18),
      fill: "#dff4ff",
      stock: "none",
      lift: 2,
      jmp: 0,
      res: 1,
    });
    P({
      pts: rect(ZX - 900, 960, 3800, 500, 2, 6),
      fill: "#b9622f",
      stock: "kraft",
      lift: 4,
      pad: 0,
      jmp: 0,
      res: 0.6,
    });
    for (let i = 0; i < 5; i++)
      P({
        pts: [
          [ZX + 200 + i * 400, SY],
          [ZX + 320 + i * 400, SY],
          [ZX + 120 + i * 400, 980],
          [ZX - 60 + i * 400, 980],
        ],
        fill: "#ffffff",
        stock: "none",
        alpha: 0.08,
        lift: 0,
        rim: false,
        jmp: 0,
      });
    // le radeau d'œufs, vu de côté
    for (let i = 0; i < 22; i++)
      P({
        pts: oval(ZX + 380 + i * 15, SY - 12, 8, 17, 8),
        smooth: true,
        fill: "#3a2a20",
        stock: "sugar",
        lift: 2,
        jmp: 0,
        pivot: [ZX + 380 + i * 15, SY],
        flow: true,
        anim: (t) => ({ y: 3 * Math.sin(t * 2 + i * 0.3) }),
      });
    // les larves : pendues sous la surface par leur petit tuyau, elles se tortillent et grandissent
    const LARV = [640, 900, 1150, 1400, 1640];
    const tEm = tEnvol - 0.5;
    LARV.forEach((lx, i) => {
      const x = ZX + lx,
        tin = tBebes - 0.1 + i * 0.12;
      group(
        {
          pivot: [x, SY],
          flow: true,
          show: (t) => t > tin && t < tEm + i * 0.14,
          anim: (t) => ({ s: 0.25 + 0.85 * E(t, tin, tGrand + 1.0), y: 6 * Math.sin(t * 3 + i) }),
        },
        () => {
          for (const k of [0, 1])
            P({
              pts: strip(
                curve(
                  [
                    [x, SY + 6],
                    [x + (k ? 26 : -22), SY + 90],
                    [x + (k ? -18 : 24), SY + 190],
                    [x + (k ? 16 : -10), SY + 280],
                  ],
                  6,
                ),
                34,
                52,
              ),
              fill: "#8a7a5a",
              stock: "sugar",
              lift: 3,
              jmp: 0,
              flow: true,
              show: (t) => Math.floor(t * 5 + i) % 2 === k,
              extra: (w, h) =>
                Array.from(
                  { length: 6 },
                  (_, j) =>
                    `<rect y="${(h * (j + 0.5)) / 6.4}" width="${w}" height="5" fill="#6a5a3e" opacity=".7"/>`,
                ).join(""),
            });
          // la tête, en bas, avec ses deux yeux
          P({
            pts: oval(x + 4, SY + 300, 34, 30, 14),
            smooth: true,
            fill: "#6a5a3e",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            extra: (w, h) =>
              `<circle cx="${w * 0.32}" cy="${h * 0.5}" r="6" fill="#fff"/><circle cx="${w * 0.68}" cy="${h * 0.5}" r="6" fill="#fff"/><circle cx="${w * 0.32}" cy="${h * 0.54}" r="3" fill="${INK}"/><circle cx="${w * 0.68}" cy="${h * 0.54}" r="3" fill="${INK}"/>`,
          });
        },
      );
      // puis l'adulte sort de l'eau et s'envole
      moustique(x, SY - 4, {
        s: 1.3,
        vers: i % 2 ? -1 : 1,
        vol: (t) => t > tEnvol + i * 0.14,
        show: (t) => t >= tEm + i * 0.14,
        anim: (t) => {
          const k = E(t, tEnvol + i * 0.14, tEnvol + 1.6 + i * 0.14);
          return {
            y: 240 * (1 - E(t, tEm + i * 0.14, tEnvol + i * 0.14)) - 700 * k * k,
            x: (i % 2 ? -1 : 1) * 260 * k + 20 * Math.sin(t * 8) * k,
            sy: 1,
          };
        },
      });
    });
    sfx(tBebes, "bulles", 0.3);
    sfx(tEnvol, "moustique", 0.4);
    // des bulles
    for (let i = 0; i < 8; i++)
      P({
        pts: oval(ZX + 200 + i * 240, 900, 10 + (i % 3) * 5, 10 + (i % 3) * 5, 10),
        smooth: true,
        fill: "#ffffff",
        stock: "none",
        alpha: 0.5,
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        anim: (t) => ({
          y: -modulo(t * (60 + i * 12) + i * 130, 640),
          x: 14 * Math.sin(t * 2 + i),
        }),
      });
  }
  label(110, 70, "de l'eau qui ne bouge pas", { tin: tCherche + 0.3, tout: tFlaque - 0.25 });
  label(110, 70, "les larves grandissent dans l'eau", { tin: tBebes + 0.2, tout: F0 - 0.25 });
  label(110, 70, "on vide les soucoupes !", { tin: tVide - 0.1, tout: FIN - 0.25 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 900, y: 520, z: 1.0 }],
    [tFlaque - 0.2, { x: 920, y: 520, z: 1.02 }, "lin"],
    [tFlaque + 0.3, { x: FL[0] + 120, y: 680, z: 1.5 }, "io"],
    [tSeau - 0.25, { x: FL[0] + 140, y: 680, z: 1.54 }, "lin"],
    [tSeau + 0.25, { x: SE[0] + 40, y: 600, z: 1.4 }, "io"],
    [tSouc - 0.25, { x: SE[0] + 60, y: 600, z: 1.44 }, "lin"],
    [tSouc + 0.3, { x: SO[0], y: 560, z: 1.3 }, "io"],
    [tPot + 0.4, { x: SO[0] + 20, y: 580, z: 1.36 }, "lin"],
    [tPond + 0.2, { x: EGG[0] - 60, y: EGG[1] - 120, z: 2.2 }, "io"],
    [Z2 - 0.01, { x: EGG[0] - 50, y: EGG[1] - 110, z: 2.5 }, "lin"],
    [Z2, { x: ZX + 1000, y: 560, z: 1.15 }, "hold"],
    [tGrand + 1.0, { x: ZX + 1100, y: 540, z: 1.0 }, "lin"],
    [tEnvol + 0.4, { x: ZX + 1120, y: 420, z: 1.0 }, "io"],
    [F0 - 0.01, { x: ZX + 1130, y: 380, z: 1.04 }, "lin"],
    [F0, { x: SO[0] - 160, y: 560, z: 1.25 }, "hold"],
    [tVide, { x: SO[0] - 140, y: 560, z: 1.3 }, "lin"],
    [tVide + 0.5, { x: SO[0] - 60, y: 600, z: 1.5 }, "io"],
    [FIN + 0.2, { x: SO[0] - 50, y: 590, z: 1.56 }, "lin"],
  ]);
}
// Décor C : le ciel du soir. Les hirondelles et les chauves-souris chassent : des centaines de moustiques chaque soir.
{
  const S = set(
    "C",
    [
      ["sky", 0],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.CIEL1,
    tHir = cue("f-2", "hirondelles"),
    tChauves = cue("f-2", "chauves"),
    tMangent = cue("f-2", "mangent"),
    tCentaines = cue("f-2", "centaines"),
    tSoir = cue("f-2", "soir"),
    tVive = cue("z-1", "Vive"),
    FIN = COUPE.MATIN1;
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#f08a5a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gCielC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a9a"/><stop offset=".5" stop-color="#e87a6a"/><stop offset="1" stop-color="#ffd07a"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gCielC)"/>`,
  });
  P({
    layer: "sky",
    pts: oval(1400, 820, 150, 150, 36),
    smooth: true,
    fill: "#ffe08a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  lueur(1400, 820, 620, 520, "#fff0b0", { layer: "sky", a: 0.7, res: 1 });
  for (let i = 0; i < 4; i++)
    cloud(-300, 150 + i * 90, 190 + i * 30, {
      layer: "sky",
      seed: i + 2,
      fill: i % 2 ? "#f6b0a0" : "#ffd0b0",
      jmp: 0,
      anim: (t) => ({ x: modulo(t * (12 + i * 5) + i * 620, 2700) }),
    });
  // les toits, les cheminées, le fil
  P({
    pts: (() => {
      const p = [[-400, 1300]];
      for (let i = 0; i < 12; i++) {
        const x = -400 + i * 260,
          h = 880 + ((i * 97) % 110);
        p.push([x, h], [x + 130, h - 110 - ((i * 53) % 60)], [x + 260, h]);
      }
      p.push([2800, 1300]);
      return p;
    })(),
    fill: "#3a2a4a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.75,
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, i) =>
          `<rect x="${f1(60 + i * 190)}" y="${f1(170 + ((i * 71) % 90))}" width="34" height="44" fill="#ffd07a" opacity="${i % 3 ? 0.9 : 0.3}"/>`,
      ).join(""),
  });
  for (const x of [300, 1180, 1760])
    P({ pts: rect(x, 760, 60, 150, 2, 3), fill: "#2a1e38", stock: "coton", lift: 5, jmp: 0 });
  const FY = 560;
  P({
    pts: strip(
      curve(
        [
          [-400, FY - 20],
          [700, FY + 40],
          [1500, FY + 10],
          [2600, FY - 30],
        ],
        10,
      ),
      6,
    ),
    fill: "#1d1626",
    stock: "none",
    lift: 2,
    jmp: 0,
  });
  // les moustiques du soir : un nuage de points qui dansent, et qui disparaissent quand un chasseur passe
  const NM = 30;
  const passes = [
    // [instant du passage, de gauche à droite ?, hauteur]
    [tHir - 0.2, 1, 330],
    [tHir + 0.7, -1, 440],
    [tChauves + 0.1, -1, 280],
    [tChauves + 0.9, 1, 400],
    [tMangent + 0.5, 1, 250],
    [tCentaines + 0.4, -1, 360],
  ];
  const DUR = 1.3;
  const px = (k, t) => {
    const [ta, dir] = passes[k],
      u = lin(t, ta, ta + DUR);
    return dir > 0 ? lerp(-300, 2300, u) : lerp(2300, -300, u);
  };
  const py = (k, t) =>
    passes[k][2] + 90 * Math.sin(lin(t, passes[k][0], passes[k][0] + DUR) * Math.PI * 2);
  for (let i = 0; i < NM; i++) {
    const x0 = 200 + ((i * 331) % 1560),
      y0 = 200 + ((i * 197) % 300),
      k = i % passes.length,
      // il est mangé quand le chasseur de son passage arrive à sa hauteur
      tMange = passes[k][0] + DUR * (passes[k][1] > 0 ? (x0 + 300) / 2600 : (2300 - x0) / 2600);
    P({
      pts: blob(x0, y0, 13, 7, 8, i, 0.1),
      smooth: true,
      fill: "#1d1626",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [x0, y0],
      flow: true,
      show: (t) => t < tMange,
      anim: (t) => ({
        x: 26 * Math.sin(t * 3.1 + i * 1.7) + 10 * Math.sin(t * 9 + i),
        y: 20 * Math.sin(t * 2.3 + i) + 8 * Math.cos(t * 11 + i),
        r: 20 * Math.sin(t * 5 + i),
      }),
      over: (w, h) =>
        `<path d="M${w * 0.5} ${h * 0.2}l-10 -14M${w * 0.5} ${h * 0.2}l8 -16" stroke="#dfeeff" stroke-width="3" opacity=".8"/>`,
    });
    if (i % 5 === 0) sfx(tMange, "pop", 0.25);
  }
  // les hirondelles (passes 0, 1, 4) et les chauves-souris (2, 3, 5)
  passes.forEach(([ta, dir], k) => {
    const bat = k === 2 || k === 3 || k === 5;
    const show = (t) => t > ta - 0.05 && t < ta + DUR + 0.05;
    const anim = (t) => ({
      x: px(k, t),
      y: py(k, t),
      sx: dir,
      r: dir * 12 * Math.cos(lin(t, ta, ta + DUR) * Math.PI * 2),
    });
    if (!bat)
      oiseauVol(0, 0, {
        s: 0.9,
        gorge: "#b5502c",
        queue: "fourche",
        bat: (t) => t * 6,
        show,
        anim,
      });
    else
      group({ pivot: [0, 0], flow: true, show, anim }, () => {
        // la chauve-souris : deux formes d'ailes, un petit corps, deux oreilles
        for (let w = 0; w < 2; w++)
          for (const d of [-1, 1])
            P({
              pts: [
                [0, -10],
                [d * 70, w ? -90 : -30],
                [d * 150, w ? -60 : 10],
                [d * 120, w ? -10 : 40],
                [d * 86, w ? -26 : 22],
                [d * 56, w ? 6 : 44],
                [d * 30, w ? -6 : 26],
                [0, 20],
              ],
              fill: "#2a1e38",
              stock: "sugar",
              lift: 3,
              jmp: 0,
              flow: true,
              show: (t) => Math.floor(t * 9) % 2 === w,
            });
        P({
          pts: oval(0, 0, 26, 34, 14),
          smooth: true,
          fill: "#3a2a4a",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        for (const d of [-1, 1])
          P({
            pts: [
              [d * 8, -26],
              [d * 26, -62],
              [d * 26, -22],
            ],
            fill: "#3a2a4a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
          });
        for (const d of [-1, 1])
          P({
            pts: oval(d * 9, -8, 4, 4, 8),
            smooth: true,
            fill: "#ffe08a",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
      });
    sfx(ta, "whoosh", 0.25);
  });
  // deux hirondelles repues sur le fil, à la fin
  for (const [x, v] of [
    [820, 1],
    [1010, -1],
  ])
    hirondelle(x, FY + 34, {
      s: 1.1,
      vers: v,
      gonfle: () => 1,
      show: (t) => t > tSoir + 0.2,
      tete: (t) => 6 * Math.sin(t * 2 + x),
      anim: (t) => ({
        sy: 1 - 0.15 * wob(t, tSoir + 0.2, 3, 5) + 0.02 * Math.sin(t * 3),
        y: -6 * Math.abs(Math.sin(t * 4)) * E(t, tVive, tVive + 0.2),
      }),
    });
  sfx(tSoir + 0.2, "hirondelles", 0.4);
  // le compteur : des centaines chaque soir
  {
    const cx = 1250,
      cy = 70,
      n = (t) => Math.round((300 * lin(t, tHir, tSoir + 0.2)) / 5) * 5,
      g = { layer: "hud", jmp: 0, tin: tHir - 0.3, from: [0, -300, 6], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 560, 250, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 560, 74, 4, 3),
      fill: "#3a2a4a",
      stock: "sugar",
      lift: 11,
      rot: 2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#fff6e0">moustiques mangés</text>`,
    });
    compteur(cx + 140, cy + 100, 3, n, {
      layer: "hud",
      w: 86,
      h: 124,
      gap: 12,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tHir - 0.25, from: [0, -300, 6] },
    });
    sfx(tHir, "compteur", 0.35);
    sfx(tMangent, "compteur", 0.3);
  }
  S.cam = camKeys([
    [t0 - 0.2, { x: 900, y: 560, z: 1.15 }],
    [tChauves, { x: 960, y: 520, z: 1.05 }, "lin"],
    [tSoir, { x: 1000, y: 500, z: 1.08 }, "lin"],
    [tSoir + 0.7, { x: 920, y: 500, z: 1.7 }, "io"],
    [FIN + 0.2, { x: 916, y: 490, z: 1.84 }, "lin"],
  ]);
}
