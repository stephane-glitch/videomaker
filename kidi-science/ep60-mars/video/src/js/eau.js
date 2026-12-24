/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor U : sous l'eau du lac d'autrefois. Le petit bonhomme vert en plongée (non !), puis, dans le rond du
//           microscope : des microbes, qui nagent, se tortillent et se coupent en deux.
{
  const S = set(
    "U",
    [
      ["world", 1],
      ["front", 1.3, 4],
      ["mask", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.EAU1,
    tPas = cue("m-2", "Pas"),
    tBons = cue("m-2", "bonshommes"),
    tVerts = cue("m-2", "verts"),
    tMicrobes = cue("m-2", "microbes"),
    tVivants = cue("m-2", "vivants"),
    tPetits = cue("m-2", "petits"),
    tVoit = cue("m-2", "voit"),
    tMicroscope = cue("m-2", "microscope"),
    FIN = COUPE.VOY1,
    tMic = tMicrobes - 0.4; // on passe dans le microscope
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // --- l'eau : claire en haut, sombre en bas ---
  P({
    pts: rect(-500, -600, 2920, 2400),
    fill: "#2f8fc0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<linearGradient id="gEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaf2"/><stop offset=".22" stop-color="#6cc4e0"/><stop offset=".55" stop-color="#2f8fc0"/><stop offset="1" stop-color="#0f4a72"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gEau)"/>`,
  });
  // les rayons du soleil, qui dansent
  for (let i = 0; i < 6; i++) {
    const x = 60 + i * 340;
    P({
      pts: [
        [x, -620],
        [x + 130, -620],
        [x + 420 + i * 20, 1300],
        [x + 130 + i * 20, 1300],
      ],
      fill: "url(#gRay)",
      defs: `<linearGradient id="gRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`,
      stock: "none",
      shade: 0,
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.5,
      blend: "screen",
      pivot: [x + 60, -620],
      flow: true,
      anim: (t) => ({
        r: 3 * Math.sin(t * 0.7 + i * 1.3),
        a: 0.55 + 0.35 * Math.sin(t * 1.1 + i * 2),
      }),
    });
  }
  // la surface, vue d'en dessous : des vagues claires
  for (let k = 0; k < 2; k++)
    P({
      pts: crLigne(
        -500,
        2500,
        60,
        (x) => -640,
        (x) => -330 + 22 * Math.sin(x / 120 + k * 2) + k * 34,
      ),
      smooth: true,
      fill: k ? "#dff6fa" : "#f6fdff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      alpha: k ? 0.6 : 0.9,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.9 + k * 1.7), y: 8 * Math.sin(t * 1.6 + k) }),
    });
  // les grains en suspension
  for (let i = 0; i < 26; i++)
    P({
      pts: oval(0, 0, 4 + (i % 3) * 2, 4 + (i % 3) * 2, 8),
      smooth: true,
      fill: "#e6f7fa",
      stock: "none",
      alpha: 0.55,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({
        x: -200 + ((i * 257) % 2300) + 24 * Math.sin(t * 0.6 + i),
        y: modulo(i * 173 - t * (14 + (i % 5) * 6), 1700) - 400,
      }),
    });
  // --- le fond du lac : du sable, des galets, des rochers ronds ---
  const FY = 1010;
  for (const [x, r, c] of [
    [200, 190, "#1f6a8a"],
    [1250, 240, "#1a5f80"],
    [1900, 170, "#1f6a8a"],
  ])
    P({
      pts: blob(x, FY + 30, r, r * 0.6, 10, x, 0.14),
      smooth: true,
      fill: c,
      stock: "roche",
      lift: 2,
      jmp: 0,
    });
  P({
    pts: crLigne(
      -500,
      2500,
      80,
      (x) => FY + 16 * Math.sin(x / 190) + 8 * Math.sin(x / 61),
      (x) => 1900,
    ),
    fill: "#c9b48a",
    stock: "roche",
    lift: 4,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gFond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7b890"/><stop offset=".3" stop-color="#8fa08a"/><stop offset="1" stop-color="#4f7a7c"/></linearGradient>`,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gFond)"/>`,
  });
  for (let i = 0; i < 16; i++) {
    const x = -300 + i * 170 + rnd(i) * 80,
      r = 26 + rnd(i * 3) * 40;
    P({
      pts: blob(x, FY + 40 + rnd(i * 5) * 60, r, r * 0.66, 11, i, 0.07),
      smooth: true,
      fill: ["#8fa3a0", "#6f8a8c", "#a8b09a", "#5f7f86"][i % 4],
      stock: "roche",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.26}" ry="${h * 0.13}" fill="#fff" opacity=".25"/>`,
    });
  }
  bubbles(-100, -300, 2100, 1400, 26, { r: 9, fill: "#eafaff", alpha: 0.8, speed: 110, jmp: 0 });
  // les bulles du plongeon, tout au début
  for (let i = 0; i < 22; i++)
    P({
      pts: oval(0, 0, 10 + (i % 4) * 7, 10 + (i % 4) * 7, 12),
      smooth: true,
      fill: "#f2fdff",
      stock: "none",
      alpha: 0.85,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t < t0 + 2.2,
      anim: (t) => {
        const u = lin(t, t0 - 0.2 + (i % 5) * 0.06, t0 + 1.5 + (i % 7) * 0.1);
        return {
          x: 960 + (i - 11) * 46 + 60 * Math.sin(u * 5 + i),
          y: 500 - 900 * u + ((i * 67) % 340),
          s: 1 - 0.5 * u,
          a: 1 - u * u,
        };
      },
    });
  // --- le petit bonhomme vert en plongée : masque et tuba ---
  {
    const ax = 1180,
      ay = 720,
      tArr = tPas - 0.5,
      tFuit = tVerts + 0.2,
      s = 0.9;
    group(
      {
        pivot: [ax, ay - 150],
        flow: true,
        show: (t) => t > tArr - 0.1 && t < tFuit + 0.6,
        anim: (t) => ({
          x: 900 * (1 - EASES.out(lin(t, tArr, tArr + 0.6))) + 20 * Math.sin(t * 2.6),
          y: 16 * Math.sin(t * 3.4) - 1100 * lin(t, tFuit, tFuit + 0.55) ** 2,
          r: -18 + 6 * Math.sin(t * 3.4) + 20 * wob(t, tVerts - 0.2, 4, 5),
        }),
      },
      () => {
        alienVert(ax, ay, {
          s,
          bras: (t, d) => 70 + 50 * Math.sin(t * 9 + d * 1.5),
          yeux: (t) => (t > tVerts - 0.25 ? 1 : 0),
        });
        // le masque et le tuba
        P({
          pts: rrect(ax - 78 * s, ay - 232 * s, 156 * s, 76 * s, 30 * s),
          fill: "#bfeaf2",
          stock: "none",
          alpha: 0.35,
          lift: 9,
          jmp: 0,
        });
        P({
          pts: strip(
            rrect(ax - 78 * s, ay - 232 * s, 156 * s, 76 * s, 30 * s).concat([
              rrect(ax - 78 * s, ay - 232 * s, 156 * s, 76 * s, 30 * s)[0],
            ]),
            10 * s,
          ),
          fill: "#e4572e",
          stock: "sugar",
          lift: 10,
          jmp: 0,
        });
        P({
          pts: strip(
            curve(
              [
                [ax - 40 * s, ay - 150 * s],
                [ax - 110 * s, ay - 170 * s],
                [ax - 120 * s, ay - 260 * s],
                [ax - 116 * s, ay - 340 * s],
              ],
              6,
            ),
            14 * s,
          ),
          fill: "#f2b134",
          stock: "sugar",
          lift: 7,
          jmp: 0,
        });
      },
    );
    interdit(ax, ay - 150, 190, { tin: tVerts - 0.3, tout: tFuit + 0.35, to: [0, -200, 20] });
    sfx(tArr, "bulles", 0.5);
    sfx(tFuit, "whoosh", 0.35);
  }
  // --- dans le microscope (plus loin à droite dans le décor) ---
  const MX = 5000,
    MY = 540,
    MR = 474;
  P({
    pts: rect(MX - 1400, MY - 1000, 2800, 2000),
    fill: "#c6ebe2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<radialGradient id="gMic" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e6f8f0"/><stop offset="1" stop-color="#9fd6cc"/></radialGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#gMic)"/>` +
      Array.from(
        { length: 40 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(20 + 60 * rnd(i))}" fill="#ffffff" opacity="${f1(0.1 + 0.16 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  // un bâtonnet, avec son fouet qui ondule (trois formes de rechange)
  const batonnet = (i, col, clair, len, path) => {
    group({ pivot: [MX, MY], flow: true, anim: path }, () => {
      for (let k = 0; k < 3; k++)
        P({
          pts: strip(
            Array.from({ length: 14 }, (_, j) => [
              MX - len / 2 - j * 14,
              MY + 16 * Math.sin(j * 0.9 + (k * TAU) / 3) * Math.min(1, j / 3),
            ]),
            9,
            3,
          ),
          fill: col,
          stock: "none",
          lift: 2,
          jmp: 0,
          res: 2,
          show: (t) => Math.floor(t * 12 + i) % 3 === k,
        });
      P({
        pts: rrect(MX - len / 2, MY - 30, len, 60, 30, 8),
        fill: col,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 2,
        extra: (w, h) =>
          `<rect x="${h * 0.22}" y="${h * 0.22}" width="${w - h * 0.44}" height="${h * 0.56}" rx="${h * 0.28}" fill="${clair}"/><circle cx="${w * 0.3}" cy="${h * 0.5}" r="${h * 0.12}" fill="${col}"/><circle cx="${w * 0.52}" cy="${h * 0.42}" r="${h * 0.09}" fill="${col}"/><circle cx="${w * 0.7}" cy="${h * 0.56}" r="${h * 0.1}" fill="${col}"/>`,
      });
    });
  };
  batonnet(0, "#2f9a8a", "#8fd9c8", 170, (t) => ({
    x: -250 + 60 * (t - tMic) + 30 * Math.sin(t * 1.1),
    y: -180 + 40 * Math.sin(t * 0.8),
    r: -12 + 14 * Math.sin(t * 1.6),
  }));
  batonnet(1, "#6a7fd0", "#b9c6f2", 130, (t) => ({
    x: 330 - 44 * (t - tMic),
    y: 210 + 30 * Math.sin(t * 1.3 + 1),
    r: 190 + 12 * Math.sin(t * 1.9 + 2),
  }));
  batonnet(2, "#2f9a8a", "#8fd9c8", 110, (t) => ({
    x: 120 + 30 * (t - tMic),
    y: -330 + 20 * Math.sin(t * 1.5),
    r: 30 + 10 * Math.sin(t * 2.1),
  }));
  // les microbes ronds, en chapelet ; l'un d'eux se coupe en deux (« des êtres vivants »)
  {
    const cx = MX - 60,
      cy = MY + 60,
      tDiv = tVivants - 0.35,
      div = (t) => E(t, tDiv, tDiv + 0.9);
    group(
      {
        pivot: [cx, cy],
        flow: true,
        anim: (t) => ({
          x: 26 * Math.sin(t * 0.7),
          y: 18 * Math.sin(t * 0.9 + 1),
          r: 8 * Math.sin(t * 0.6),
        }),
      },
      () => {
        for (let i = 0; i < 5; i++) {
          const bx = cx - 160 + i * 70,
            by = cy + (i % 2 ? -16 : 12),
            dernier = i === 4;
          for (const half of dernier ? [-1, 1] : [0])
            P({
              pts: oval(bx, by, 36, 36, 20),
              smooth: true,
              fill: "#e86a8a",
              stock: "sugar",
              lift: 6,
              jmp: 0,
              res: 2,
              flow: true,
              anim: (t) => ({
                s: 1 + 0.06 * Math.sin(t * 5 + i * 1.4),
                ...(dernier
                  ? {
                      x: half * 38 * div(t) + (half > 0 ? 0 : 0),
                      sx: 1 + 0.5 * bump(t, tDiv - 0.3, tDiv + 0.5) * (1 - div(t)),
                      y: -half * 8 * div(t),
                    }
                  : {}),
              }),
              extra: (w, h) =>
                `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.3}" fill="#f6b0c0"/><circle cx="${w * 0.42}" cy="${h * 0.44}" r="${w * 0.1}" fill="#e86a8a"/>`,
            });
        }
      },
    );
    sfx(tDiv + 0.45, "pop", 0.45);
  }
  // le microbe en tire-bouchon
  for (let k = 0; k < 3; k++)
    P({
      pts: strip(
        Array.from({ length: 26 }, (_, j) => [
          MX + 60 + j * 11,
          MY - 60 + 24 * Math.sin(j * 0.7 + (k * TAU) / 3),
        ]),
        15,
      ),
      fill: "#d9b23a",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 2,
      pivot: [MX + 200, MY - 60],
      flow: true,
      show: (t) => Math.floor(t * 10) % 3 === k,
      anim: (t) => ({
        x: 70 - 36 * (t - tMic) + 10 * Math.sin(t * 2),
        y: -40 + 18 * Math.sin(t * 1.2),
        r: -24,
      }),
    });
  // de tout petits grains qui s'agitent
  for (let i = 0; i < 18; i++)
    P({
      pts: oval(0, 0, 7 + (i % 3) * 4, 7 + (i % 3) * 4, 10),
      smooth: true,
      fill: i % 2 ? "#8fd9c8" : "#f6b0c0",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      anim: (t) => ({
        x: MX - 430 + ((i * 211) % 860) + 16 * Math.sin(t * 2.3 + i * 1.7),
        y: MY - 400 + ((i * 127) % 800) + 16 * Math.cos(t * 1.9 + i * 2.3),
      }),
    });
  // --- le rond du microscope : tout le reste est noir ---
  const dans = (t) => t >= tMic;
  P({
    layer: "mask",
    pts: trouRond(-120, -120, 2160, 1320, 960, 540, MR),
    fill: "#12161f",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 1,
    show: dans,
  });
  P({
    layer: "mask",
    pts: bague(960, 540, MR + 10, 24),
    fill: "#e2a93b",
    stock: "sugar",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    show: dans,
  });
  P({
    layer: "mask",
    pts: oval(960, 540, MR + 2, MR + 2, 40),
    smooth: true,
    fill: "url(#gVigM)",
    defs: `<radialGradient id="gVigM"><stop offset=".8" stop-color="#0b2a2a" stop-opacity="0"/><stop offset="1" stop-color="#0b2a2a" stop-opacity=".55"/></radialGradient>`,
    stock: "none",
    shade: 0,
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
    show: dans,
  });
  // l'échelle : un millième de millimètre
  P({
    layer: "mask",
    pts: rect(1050, 820, 180, 60),
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    show: dans,
    over: (w, h) =>
      `<path d="M10 14v16M10 22h${w - 20}M${w - 10} 14v16" stroke="#1c3a3a" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${w / 2}" y="${h - 2}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="26" fill="#1c3a3a">0,001 mm</text>`,
  });
  // le microscope, sur une petite carte (« qu'au microscope »)
  {
    const cx = 250,
      cy = 800,
      g = { layer: "mask", jmp: 0, tin: tMicroscope - 0.5, from: [-320, 0, -14], snd: false };
    P({
      ...g,
      pts: rect(cx - 150, cy - 190, 300, 380, 5, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: -4,
      snd: "pop",
    });
    P({
      ...g,
      pts: rrect(cx - 96, cy + 118, 200, 30, 12),
      fill: "#2a2c33",
      stock: "sugar",
      lift: 4,
      rot: -4,
    });
    P({
      ...g,
      pts: strip(
        curve(
          [
            [cx + 64, cy + 124],
            [cx + 100, cy + 16],
            [cx + 56, cy - 84],
            [cx - 34, cy - 112],
          ],
          6,
        ),
        26,
      ),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 5,
      rot: -4,
    });
    P({
      ...g,
      pts: rrect(cx - 96, cy + 50, 160, 16, 6),
      fill: "#2a2c33",
      stock: "sugar",
      lift: 6,
      rot: -4,
    });
    P({
      ...g,
      pts: strip(
        [
          [cx - 78, cy - 150],
          [cx - 30, cy - 6],
        ],
        50,
      ),
      fill: "#aebac0",
      stock: "fine",
      lift: 7,
      rot: -4,
    });
    P({
      ...g,
      pts: strip(
        [
          [cx - 92, cy - 190],
          [cx - 78, cy - 148],
        ],
        36,
      ),
      fill: "#2a2c33",
      stock: "sugar",
      lift: 8,
      rot: -4,
    });
    P({
      ...g,
      pts: strip(
        [
          [cx - 30, cy - 8],
          [cx - 20, cy + 26],
        ],
        30,
      ),
      fill: "#e2a93b",
      stock: "sugar",
      lift: 8,
      rot: -4,
    });
  }
  label(110, 70, "des microbes", { tin: tMicrobes - 0.1, tout: tPetits - 0.2 });
  sfx(tMic, "whoosh", 0.4);
  sfx(t0 + 0.05, "plouf", 0.5);
  sfx(t0 + 0.3, "bulles", 0.5);
  S.cam = camKeys([
    [t0 - 0.2, { x: 960, y: 120, z: 1.1 }],
    [tPas - 0.3, { x: 980, y: 560, z: 1.0 }, "out"],
    [tVerts + 0.2, { x: 1040, y: 590, z: 1.12 }, "lin"],
    [tMic - 0.01, { x: 620, y: 1020, z: 5 }, "in"],
    [tMic, { x: MX, y: MY, z: 0.62 }, "hold"],
    [tMic + 0.45, { x: MX, y: MY, z: 1.0 }, "out"],
    [tVivants - 0.6, { x: MX + 10, y: MY + 6, z: 1.04 }, "lin"],
    [tVivants + 0.1, { x: MX + 60, y: MY + 50, z: 1.5 }, "io"],
    [tPetits + 0.4, { x: MX + 70, y: MY + 56, z: 1.56 }, "lin"],
    [tVoit, { x: MX, y: MY, z: 1.0 }, "io"],
    [FIN + 0.2, { x: MX - 20, y: MY, z: 1.08 }, "lin"],
  ]);
  S.ones = (t) =>
    t < t0 + 0.8 ||
    (t > tPas - 0.6 && t < tMic + 0.6) ||
    (t > tVivants - 0.5 && t < tVivants + 0.8);
}
