/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : la carte du voyage. De la France à l'Afrique centrale : près de six mille kilomètres, la mer à traverser,
//           puis le Sahara. La caméra descend le long de la route, derrière l'hirondelle.
{
  const S = set(
    "C",
    [
      ["world", 1],
      ["front", 1.2, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.CAR1,
    tVoyage = cue("c-1", "voyage"),
    tPres = cue("c-1", "Près"),
    tKm = cue("c-1", "kilomètres"),
    tMer = cue("c-1", "mer"),
    tDesert = cue("c-1", "désert"),
    tSahara = cue("c-1", "Sahara"),
    tMois = cue("c-1", "mois"),
    tAiles = cue("c-1", "d'ailes"),
    FIN = COUPE.CIE1;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  // --- la mer ---
  P({
    pts: rect(-1400, -900, 4700, 3400),
    fill: "#4f9fd0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    defs: `<linearGradient id="gMer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb0dc"/><stop offset="1" stop-color="#3f8fc4"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gMer)"/>`,
  });
  // les vaguelettes
  for (let i = 0; i < 40; i++) {
    const x = -900 + ((i * 397) % 3600),
      y = -300 + ((i * 211) % 2300);
    P({
      pts: strip(
        curve(
          [
            [x - 30, y],
            [x - 10, y - 7],
            [x + 10, y],
            [x + 30, y - 7],
          ],
          4,
        ),
        5,
      ),
      fill: "#bfe3ff",
      stock: "none",
      alpha: 0.8,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 14 * Math.sin(t * 1.4 + i), a: 0.5 + 0.5 * Math.sin(t * 1.8 + i * 2) }),
    });
  }
  // --- l'Europe ---
  P({
    pts: [
      [-1400, -900],
      [3300, -900],
      [3300, 430],
      [1900, 400],
      [1560, 470],
      [1400, 560],
      [1340, 470],
      [1260, 360],
      [1140, 330],
      [1180, 440],
      [1260, 540],
      [1240, 600],
      [1150, 540],
      [1040, 420],
      [960, 330],
      [860, 320],
      [760, 380],
      [690, 420],
      [640, 500],
      [520, 550],
      [440, 540],
      [380, 470],
      [370, 320],
      [520, 290],
      [640, 290],
      [650, 200],
      [600, 110],
      [520, 60],
      [560, 0],
      [660, -40],
      [600, -200],
      [-1400, -300],
    ],
    smooth: false,
    fill: "#a6cf7a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    res: 1,
    art:
      // les Pyrénées et les Alpes : de petits triangles
      [
        [560, 296],
        [610, 300],
        [660, 296],
        [900, 250],
        [950, 230],
        [1000, 250],
        [1050, 240],
      ]
        .map(
          ([x, y]) =>
            `<path d="M${x - 26} ${y + 22}L${x} ${y - 24}L${x + 26} ${y + 22}Z" fill="#8a9a8a"/><path d="M${x - 9} ${y - 8}L${x} ${y - 24}L${x + 9} ${y - 8}Z" fill="#ffffff"/>`,
        )
        .join("") +
      `<text x="1250" y="150" font-family="Fredoka" font-weight="700" font-size="110" fill="#7fb05a" letter-spacing="14">EUROPE</text>` +
      Array.from(
        { length: 30 },
        (_, i) =>
          `<ellipse cx="${f1(-200 + ((i * 331) % 2600))}" cy="${f1(-500 + ((i * 173) % 700))}" rx="${f1(60 + (i % 4) * 30)}" ry="${f1(26 + (i % 3) * 10)}" fill="#8fc06a" opacity=".6"/>`,
      ).join(""),
  });
  // --- l'Afrique : le sable du Sahara en haut, la savane, puis la forêt ---
  const AFR = [
    [470, 578],
    [640, 560],
    [820, 556],
    [960, 540],
    [1010, 600],
    [1100, 640],
    [1250, 650],
    [1400, 620],
    [1620, 640],
    [1760, 700],
    [1900, 1000],
    [2100, 1300],
    [2400, 1500],
    [2300, 2500],
    [1100, 2500],
    [980, 1700],
    [1000, 1480],
    [900, 1400],
    [700, 1420],
    [460, 1400],
    [260, 1320],
    [150, 1180],
    [120, 1040],
    [200, 880],
    [300, 740],
    [380, 620],
  ];
  P({
    pts: AFR,
    smooth: true,
    fill: "#f1d08a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gAfr" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="1700"><stop offset="0" stop-color="#f3d896"/><stop offset=".36" stop-color="#eec87a"/><stop offset=".46" stop-color="#d9c06a"/><stop offset=".56" stop-color="#9fc46a"/><stop offset=".72" stop-color="#5fa04f"/><stop offset="1" stop-color="#3f8a4a"/></linearGradient>`,
    art:
      `<rect x="-200" y="400" width="3000" height="2300" fill="url(#gAfr)"/>` +
      // les dunes du Sahara
      Array.from({ length: 46 }, (_, i) => {
        const x = 200 + ((i * 263) % 1800),
          y = 640 + ((i * 127) % 380);
        return `<path d="M${x - 46} ${y + 10}Q${x - 10} ${y - 26} ${x + 20} ${y - 6}T${x + 60} ${y + 10}" stroke="#d9a85a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      }).join("") +
      // les arbres de la savane et de la forêt
      Array.from({ length: 60 }, (_, i) => {
        const x = 150 + ((i * 197) % 2000),
          y = 1130 + ((i * 89) % 600),
          r = 16 + (i % 3) * 7;
        return `<rect x="${x - 3}" y="${y}" width="6" height="${r}" fill="#6a4a30"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.3}" ry="${r * 0.8}" fill="${y > 1330 ? "#2f7a3a" : "#5f9a3a"}"/>`;
      }).join("") +
      `<text x="1180" y="1010" font-family="Fredoka" font-weight="700" font-size="130" fill="#c9a04a" letter-spacing="16">AFRIQUE</text>` +
      // un grand fleuve
      `<path d="M520 1330Q700 1200 900 1230T1260 1120" stroke="#5fb0dc" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  });
  // des îles : les Baléares, la Corse et la Sardaigne
  for (const [x, y, rx, ry] of [
    [760, 470, 30, 14],
    [1080, 430, 18, 34],
    [1086, 510, 22, 40],
  ])
    P({
      pts: blob(x, y, rx, ry, 9, x, 0.14),
      smooth: true,
      fill: "#a6cf7a",
      stock: "coton",
      lift: 4,
      jmp: 0,
    });
  // --- la route : des pointillés, de la France à l'Afrique centrale ---
  const ROUTE = curve(
    [
      [690, 190],
      [720, 330],
      [770, 520],
      [800, 700],
      [850, 900],
      [900, 1100],
      [960, 1290],
      [1040, 1440],
    ],
    10,
  );
  const tTrace = tPres - 0.3, // la route se dessine
    trace = (t) => E(t, tTrace, tKm + 0.35),
    // l'hirondelle : elle part, traverse la mer, le désert, arrive
    vol = (t) =>
      kf(t, [
        [t0 + 0.3, 0],
        [tTrace, 0.05, "io"],
        [tMer - 0.5, 0.14, "io"],
        [tMer + 0.5, 0.3, "io"],
        [tDesert - 0.2, 0.36, "lin"],
        [tSahara + 0.6, 0.62, "io"],
        [tMois + 0.2, 0.8, "io"],
        [tAiles + 0.3, 1, "out"],
      ]);
  for (let i = 0; i < 44; i++) {
    const u = (i + 0.5) / 44,
      [x, y] = along(ROUTE, u);
    P({
      pts: oval(x, y, 9, 9, 10),
      smooth: true,
      fill: "#d9342b",
      stock: "none",
      lift: 2,
      jmp: 0,
      show: (t) => trace(t) > u,
    });
  }
  // le départ : la maison ; l'arrivée : un acacia
  maison(630, 180, { s: 0.34, jmp: 0 });
  {
    const [x, y] = [1090, 1470];
    P({
      pts: strip(
        [
          [x, y + 40],
          [x - 6, y - 30],
        ],
        16,
        10,
      ),
      fill: "#5a3a26",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
    P({
      pts: blob(x - 4, y - 50, 90, 26, 12, 3, 0.12),
      smooth: true,
      fill: "#3f7a34",
      stock: "coton",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: starPts(x - 110, y - 10, 46, 20, 5, -0.3),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tAiles + 0.2,
      from: [0, -60, 40],
      snd: "chime",
      flow: true,
      anim: (t) => ({ r: 10 * Math.sin(t * 3) }),
    });
  }
  // un voilier sur la mer, une caravane de chameaux dans le désert
  {
    const bx = 560,
      by = 470;
    group(
      {
        pivot: [bx, by],
        flow: true,
        anim: (t) => ({ x: 14 * (t - t0), y: 4 * Math.sin(t * 2.4), r: 4 * Math.sin(t * 2.4) }),
      },
      () => {
        P({
          pts: [
            [bx - 34, by],
            [bx + 34, by],
            [bx + 22, by + 20],
            [bx - 22, by + 20],
          ],
          fill: "#b5502c",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: [
            [bx - 2, by - 4],
            [bx - 2, by - 70],
            [bx + 34, by - 8],
          ],
          fill: "#fdfcf6",
          stock: "fine",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: [
            [bx - 8, by - 4],
            [bx - 8, by - 56],
            [bx - 30, by - 8],
          ],
          fill: "#f7f0dc",
          stock: "fine",
          lift: 6,
          jmp: 0,
        });
      },
    );
    for (let k = 0; k < 3; k++) {
      const cx = 1180 + k * 96,
        cy = 840 + k * 10;
      group(
        {
          pivot: [cx, cy],
          flow: true,
          anim: (t) => ({ x: -16 * (t - tDesert), y: -5 * Math.abs(Math.sin(t * 4 + k)) }),
        },
        () => {
          ombreSol(cx, cy + 4, 44, 8, { a: 0.4, color: "#8a5a1c" });
          for (const dx of [-22, -8, 10, 24])
            P({
              pts: rect(cx + dx - 3, cy - 30, 6, 32),
              fill: "#a9743a",
              stock: "none",
              lift: 3,
              jmp: 0,
            });
          P({
            pts: blob(cx, cy - 44, 36, 20, 9, k, 0.1),
            smooth: true,
            fill: "#c98a4a",
            stock: "sugar",
            lift: 5,
            jmp: 0,
          });
          P({
            pts: oval(cx - 2, cy - 68, 15, 15, 10),
            smooth: true,
            fill: "#c98a4a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
          });
          P({
            pts: strip(
              [
                [cx - 30, cy - 50],
                [cx - 50, cy - 86],
              ],
              12,
              9,
            ),
            fill: "#c98a4a",
            stock: "sugar",
            lift: 4,
            jmp: 0,
          });
          P({
            pts: rrect(cx - 72, cy - 98, 30, 16, 7),
            fill: "#c98a4a",
            stock: "sugar",
            lift: 5,
            jmp: 0,
          });
        },
      );
    }
    // le soleil du désert
    lueur(1560, 700, 260, 260, "#fff6c8", { a: 0.7, mid: 0.4 });
    P({
      pts: starPts(1560, 700, 74, 54, 12),
      fill: "#ffb23f",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: t * 20 }),
    });
    P({
      pts: oval(1560, 700, 50, 50, 20),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
    });
  }
  // --- l'hirondelle, vue d'au-dessus de la carte ---
  {
    const p = (t) => along(ROUTE, vol(t));
    ombreSol(0, 0, 46, 14, {
      a: 0.4,
      color: "#1c2a4a",
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const [x, y] = p(t);
        return { x: x + 26, y: y + 44 };
      },
    });
    oiseauVol(0, 0, {
      s: 0.62,
      gorge: "#b5502c",
      bat: (t) => t * 7,
      anim: (t) => {
        const [x, y, a] = p(t);
        return { x, y: y - 30 + 6 * Math.sin(t * 5), r: a - 90 + 62 };
      },
    });
  }
  // la rose des vents, dans un coin de la carte
  {
    const x = 1560,
      y = 130;
    P({
      pts: oval(x, y, 96, 96, 30),
      smooth: true,
      fill: "#f7f0dc",
      stock: "coton",
      lift: 8,
      jmp: 0,
    });
    P({
      pts: starPts(x, y, 80, 20, 4, -Math.PI / 2),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 9,
      jmp: 0,
    });
    P({
      pts: [
        [x - 14, y],
        [x, y - 80],
        [x + 14, y],
      ],
      fill: "#d9342b",
      stock: "sugar",
      lift: 10,
      jmp: 0,
    });
    P({
      pts: rect(x - 24, y - 150, 48, 50),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.84}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="48" fill="#fff6e0">N</text>`,
    });
  }
  // --- le compteur des kilomètres ---
  {
    const cx = 1160,
      cy = 56,
      km = (t) => Math.round((6000 * trace(t)) / 10) * 10,
      g = {
        layer: "hud",
        jmp: 0,
        tin: tTrace - 0.25,
        tout: tMer - 0.35,
        from: [0, -220, 6],
        to: [0, -240, 4],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx, cy, 660, 150, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 1.5,
      snd: "pop",
      extra: dots("p-grid", 0.4),
    });
    compteur(cx + 40, cy + 22, 4, km, {
      layer: "hud",
      w: 78,
      h: 106,
      gap: 8,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tTrace - 0.2, tout: tMer - 0.35, from: [0, -220, 6], to: [0, -240, 4] },
    });
    P({
      ...g,
      pts: rect(cx + 400, cy + 36, 230, 84),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot: 1.5,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="60" fill="${INK}">km</text>`,
    });
    sfx(tTrace, "compteur", 0.4);
    sfx(tTrace + 0.6, "compteur", 0.35);
  }
  // --- le calendrier : plus d'un mois de route ---
  {
    const cx = 1320,
      cy = 60,
      jours = (t) => Math.round(35 * E(t, tMois - 0.6, tAiles + 0.2)),
      g = { layer: "hud", jmp: 0, tin: tMois - 0.9, from: [0, -260, -6], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 440, 250, 5, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: -2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 440, 70, 5, 3),
      fill: "#d9342b",
      stock: "sugar",
      lift: 11,
      rot: -2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="#fff6e0">jours de voyage</text>`,
    });
    compteur(cx + 128, cy + 96, 2, jours, {
      layer: "hud",
      w: 86,
      h: 124,
      gap: 12,
      pad: false,
      jmp: 0,
      fill: "#fffdf6",
      g: { tin: tMois - 0.85, from: [0, -260, -6] },
    });
    sfx(tMois - 0.5, "compteur", 0.35);
  }
  label(110, 70, "la mer Méditerranée", { tin: tMer - 0.3, tout: tDesert - 0.3 });
  label(110, 70, "le désert du Sahara", { tin: tSahara - 0.5, tout: tMois - 1.0 });
  sfx(tMer - 0.4, "plouf", 0.25);
  sfx(tDesert, "vent", 0.4);
  S.cam = camKeys([
    [t0 - 0.2, { x: 760, y: 240, z: 1.9 }],
    [tVoyage, { x: 780, y: 260, z: 1.7 }, "lin"],
    [tTrace + 0.5, { x: 1000, y: 800, z: 0.62 }, "io"],
    [tKm + 0.5, { x: 1010, y: 810, z: 0.64 }, "lin"],
    [tMer + 0.1, { x: 800, y: 470, z: 1.6 }, "io"],
    [tDesert - 0.3, { x: 820, y: 500, z: 1.66 }, "lin"],
    [tSahara, { x: 980, y: 820, z: 1.3 }, "io"],
    [tMois - 0.7, { x: 1000, y: 880, z: 1.34 }, "lin"],
    [tAiles + 0.1, { x: 1000, y: 1330, z: 1.4 }, "io"],
    [FIN + 0.2, { x: 1010, y: 1360, z: 1.48 }, "lin"],
  ]);
  S.ones = (t) => (t > tTrace - 0.3 && t < tKm + 0.6) || (t > tMois - 1 && t < tAiles + 0.6);
}
