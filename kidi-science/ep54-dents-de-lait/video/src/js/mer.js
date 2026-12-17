/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : l'océan. Le requin change de dents toute sa vie ; nous, on n'a que deux jeux de dents.
{
  const S = set(
    "E",
    [
      ["board", 0.92],
      ["world", 1],
      ["front", 1.16, 3],
    ],
    { res: 1.6 },
  );
  const E0 = T("e"),
    tPerds = cue("e-1", "perds"),
    tRepousse = cue("e-1", "repousse"),
    E2 = cue("e-2"),
    tRequin = cue("e-2", "requin"),
    tChange = cue("e-2", "change"),
    tCertains = cue("e-2", "Certains"),
    tTrente = cue("e-2", "trente"),
    tMille = cue("e-2", "mille"),
    tNous = cue("e-2", "Nous"),
    tDeux = cue("e-2", "deux"),
    tJeux = cue("e-2", "jeux"),
    tDeuxieme = cue("e-2", "deuxième"),
    tDurer = cue("e-2", "durer"),
    tVie = cue("e-2", "vie", 1),
    K0 = cue("e-3") - 0.25;
  const RX = 760,
    RY = 520,
    nage = (t) => ({
      x: 1500 * (1 - EASES.out(lin(t, E0 + 0.2, E2 + 0.4))),
      y: 16 * Math.sin(t * 1.6),
      r: 1.5 * Math.sin(t * 1.6 + 1),
    });
  S.ones = (t) => t > tChange - 0.2 && t < tNous;
  sfx(E0 + 0.3, "bulles", 0.35);
  sfx(tRequin - 0.2, "whoosh", 0.3);
  for (let i = 0; i < 9; i++) sfx(tChange + i * 0.3, "tic", 0.3);
  sfx(tTrente - 0.1, "compteur", 0.35);
  sfx(tNous + 0.4, "pop", 0.4);
  sfx(tDeux + 0.1, "pop", 0.4);
  sfx(tDeuxieme, "chime", 0.35);
  S.cam = camKeys([
    [E0, { x: 1120, y: 520, z: 1.16 }],
    [E2, { x: 1040, y: 520, z: 1.04 }, "lin"],
    [tRequin + 0.6, { x: 800, y: 500, z: 1.75 }],
    [tNous - 0.15, { x: 790, y: 505, z: 1.9 }, "lin"],
    [tNous + 0.65, { x: -860, y: 500, z: 1.08 }],
    [tDeuxieme - 0.1, { x: -850, y: 500, z: 1.14 }, "lin"],
    [tDeuxieme + 0.6, { x: -640, y: 520, z: 1.55 }],
    [K0, { x: -636, y: 522, z: 1.66 }, "lin"],
  ]);
  // --- l'eau, la lumière qui tombe, le sable, les algues ---
  P({
    layer: "board",
    pts: rect(-2900, -500, 5800, 2080),
    fill: "#2c7aa6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  lueur(600, -100, 1500, 900, "#9fe6ff", { layer: "board", a: 0.6 });
  lueur(-900, -100, 1300, 800, "#9fe6ff", { layer: "board", a: 0.5 });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: [
        [-2200 + i * 760, -300],
        [-2060 + i * 760, -300],
        [-1700 + i * 760, 1200],
        [-1960 + i * 760, 1200],
      ],
      fill: "#ffffff",
      alpha: 0.07,
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.5 + i) }),
    });
  P({
    pts: band(-2900, 2900, 930, 1600, 5, 22, 260),
    smooth: true,
    fill: "#e9cf8e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 14; i++) {
    const x = -2500 + i * 380 + 90 * rnd(i),
      h = 190 + 150 * rnd(i + 5);
    P({
      pts: strip(
        curve(
          [
            [x, 960],
            [x + 26, 960 - h * 0.4],
            [x - 20, 960 - h * 0.75],
            [x + 10, 960 - h],
          ],
          6,
        ),
        40,
        12,
      ),
      smooth: true,
      fill: i % 2 ? "#2f8f5a" : "#3fa86a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, 960],
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 1.3 + i) }),
    });
  }
  bubbles(900, 100, 900, 800, 12, { fill: "#dff6ff" });
  // les dents usées, tombées sur le sable
  for (let i = 0; i < 16; i++) {
    const x = 380 + i * 34 + 20 * rnd(i),
      y = 940 - 18 * rnd(i + 3);
    P({
      pts: [
        [x - 15, y - 22],
        [x + 15, y - 22],
        [x, y + 14],
      ],
      fill: "#fdfcf6",
      stock: "fine",
      lift: 2,
      jmp: 0,
      rot: 360 * rnd(i * 3),
    });
  }
  // --- le requin ---
  requin(RX, RY, { anim: nage, machoire: (t) => -14 + 4 * Math.sin(t * 5) });
  // ses dents du haut : elles tombent l'une après l'autre, une neuve prend la place
  group({ pivot: [RX, RY], flow: true, anim: nage }, () => {
    for (let i = 0; i < 9; i++) {
      const u = i / 8,
        x = RX + lerp(-150, 270, u),
        y = RY + lerp(-22, 40, u),
        tk = (n) => tChange - 0.1 + i * 0.3 + n * 2.7; // cette dent tombe à ces instants
      for (let n = 0; n < 2; n++) {
        const t0 = tk(n);
        P({
          pts: [
            [x - 20, y - 4],
            [x + 20, y - 4],
            [x, y + 46],
          ],
          fill: "#fdfcf6",
          stock: "fine",
          lift: 3,
          jmp: 0,
          pivot: [x, y],
          flow: true,
          show: (t) => (n === 0 ? t < t0 + 1.2 : t > tk(0) + 0.1 && t < t0 + 1.2),
          anim: (t) =>
            t < t0
              ? {
                  sy: n === 0 ? 1 : EASES.back(lin(t, tk(0) + 0.1, tk(0) + 0.45)),
                  r: 6 * Math.sin(t * 30) * E(t, t0 - 0.25, t0),
                }
              : {
                  y: 80 * (t - t0) + 500 * (t - t0) ** 2,
                  x: -60 * (t - t0),
                  r: 260 * (t - t0),
                  a: 1 - lin(t, t0 + 0.9, t0 + 1.2),
                },
        });
      }
      P({
        pts: [
          [x - 20, y - 4],
          [x + 20, y - 4],
          [x, y + 46],
        ],
        fill: "#fdfcf6",
        stock: "fine",
        lift: 3,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        show: (t) => t > tk(1) + 0.1,
        anim: (t) => ({ sy: EASES.back(lin(t, tk(1) + 0.1, tk(1) + 0.45)) }),
      });
    }
  });
  // le compteur : trente mille dents dans une vie
  compteur(1180, 60, 5, (t) => 30000 * EASES.io(lin(t, tCertains, tMille + 0.3)), {
    layer: "fixed",
    w: 84,
    h: 124,
    sep: 22,
    pad: false,
    g: { tin: tCertains - 0.1, tout: tNous + 0.1, to: [0, -140, 0], res: 1 },
  });
  // --- nous : deux jeux de dents, pas un de plus ---
  const carte = (x, t0, titre, dessin, rot) => {
    const g = { tin: t0, from: [0, -400, rot * 3], jmp: 0.3, snd: false };
    for (const dx of [-120, 120])
      P({ ...g, pts: rect(x + dx - 5, -400, 10, 640), fill: "#e9d9a6", lift: 2 });
    P({
      ...g,
      pts: rect(x - 200, 230, 400, 470, x, 5),
      fill: "#f7f0dc",
      stock: "fine",
      lift: 12,
      rot,
      extra: dots("p-grid", 0.4),
      over: (w, h) =>
        `<text x="${w / 2}" y="76" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">${titre}</text>` +
        dessin(w, h),
      pivot: [x, 230],
      flow: true,
      anim: (t) => ({
        r: 2 * Math.sin(t * 1.5 + x) + 6 * wob(t, t0 + 0.2, 2, 3),
        s: x === -640 ? 1 + 0.12 * E(t, tDeuxieme, tDeuxieme + 0.4) : 1,
      }),
    });
  };
  const rangee = (n, wd, hh, fill) => (w, h) => {
    let s = `<rect x="${w * 0.1}" y="${h * 0.6}" width="${w * 0.8}" height="50" rx="25" fill="#f08a9a"/>`;
    for (let i = 0; i < n; i++)
      s += `<rect x="${f1(w * 0.14 + (i * (w * 0.72 - wd)) / (n - 1))}" y="${f1(h * 0.6 - hh + 14)}" width="${wd}" height="${hh}" rx="${wd * 0.3}" fill="${fill}" stroke="#d9cfb4" stroke-width="2"/>`;
    return (
      s +
      `<text x="${w / 2}" y="${h * 0.9}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="38" fill="#55607a">${n === 6 ? "20 dents de lait" : "32 grandes dents"}</text>`
    );
  };
  carte(-1100, tNous + 0.35, "jeu n° 1", rangee(6, 38, 50, "#fdfcf6"), -2);
  carte(-640, tDeux, "jeu n° 2", rangee(7, 44, 66, "#fbf3dc"), 2);
  carte(
    -180,
    tJeux + 0.25,
    "jeu n° 3",
    (w, h) =>
      `<text x="${w / 2}" y="${h * 0.64}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="150" fill="#b9b19a">?</text>`,
    -3,
  );
  interdit(-180, 470, 130, { tin: tJeux + 0.6 });
  lueur(-640, 460, 420, 420, "#fff6b0", {
    a: 0.8,
    flow: true,
    show: (t) => t > tDeuxieme,
    anim: (t) => ({ a: 0.4 + 0.3 * Math.sin(t * 5) }),
  });
  // premier plan flou : un rocher, des poissons qui passent
  P({
    layer: "front",
    pts: blob(1800, 1080, 360, 260, 12, 3, 0.2),
    smooth: true,
    fill: "#1f4a66",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  for (let i = 0; i < 3; i++)
    poisson(0, 0, {
      layer: "front",
      s: 0.8,
      fill: ["#f2b134", "#e4572e", "#f6d23a"][i],
      show: (t) => t < tNous + 0.3,
      anim: (t) => ({
        x: -300 + ((t * 150 + i * 700) % 2600),
        y: 150 + i * 60 + 20 * Math.sin(t * 2 + i),
      }),
    });
  label(110, 70, "il en repousse une autre ?", { tin: tRepousse - 0.3, tout: E2 + 0.5 });
  label(110, 70, "le requin : des dents toute la vie", {
    tin: tChange,
    tout: tCertains - 0.15,
    fs: 50,
  });
  label(110, 70, "jusqu'à 30 000 dents !", { tin: tTrente, tout: tNous - 0.15 });
  label(110, 70, "nous : deux jeux de dents", { tin: tDeux + 0.3, tout: tDeuxieme - 0.15 });
  label(110, 70, "le deuxième : pour toute la vie", { tin: tDurer, tout: K0 - 0.2, fs: 52 });
}

// Décor Z : la chambre, le soir. La dent sous l'oreiller, la petite souris… et le genou cogné contre le lit.
{
  const S = set(
    "Z",
    [
      ["board", 0.92],
      ["world", 1],
      ["front", 1.14, 2.6],
    ],
    { res: 1.7 },
  );
  const Z0 = T("z"),
    tGlisse = cue("z-1", "glisse"),
    tOreiller = cue("z-1", "l'oreiller"),
    tSouris = cue("z-1", "souris"),
    tAie = cue("z-1", "Aïe"),
    tCogne = cue("z-1", "cogné"),
    tMax = cue("z-1", "Max"),
    tBleus = cue("z-1", "bleus"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const SOL = 900,
    OX = 470,
    OY = 560; // l'oreiller
  S.ones = (t) => (t > tGlisse - 0.2 && t < tOreiller + 0.5) || (t > tAie - 0.2 && t < tAie + 0.8);
  S.jump = jumpAt([[tAie + 0.02, 1]]);
  sfx(tGlisse, "whoosh", 0.25);
  sfx(tOreiller + 0.3, "tic", 0.3);
  sfx(tSouris - 0.1, "pop", 0.35);
  sfx(tAie, "pop-gros", 0.45);
  sfx(tBleus - 0.3, "pop", 0.4);
  sfx(Z2 + 1.2, "chime", 0.3);
  S.cam = camKeys([
    [Z0, { x: 620, y: 560, z: 1.5 }],
    [tOreiller + 0.6, { x: 600, y: 560, z: 1.65 }, "lin"],
    [tSouris, { x: 1560, y: 800, z: 2.1 }],
    [tAie - 0.1, { x: 1566, y: 796, z: 2.2 }, "lin"],
    [tAie + 0.35, { x: 900, y: 640, z: 1.2 }],
    [tMax, { x: 910, y: 636, z: 1.26 }, "lin"],
    [tBleus - 0.5, { x: 1180, y: 430, z: 1.55 }],
    [Z2, { x: 1186, y: 428, z: 1.62 }, "lin"],
    [Z2 + 0.9, { x: 960, y: 560, z: 1.0 }],
    [END, { x: 960, y: 556, z: 1.07 }, "lin"],
  ]);
  // --- les murs dans la pénombre, la fenêtre et la lune ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 1420),
    fill: "#46508f",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.35),
  });
  P({
    pts: rect(-700, SOL, 3320, 700),
    fill: "#7a5a3e",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-planches", 1),
  });
  P({
    pts: rect(-700, SOL - 34, 3320, 40),
    fill: "#e9dfc8",
    stock: "fine",
    lift: 5,
    pad: 0,
    jmp: 0,
  });
  {
    const fx = 1150,
      fy = 110,
      fw = 420,
      fh = 440;
    P({
      pts: rect(fx, fy, fw, fh, 3, 2),
      fill: "#16224f",
      stock: "sugar",
      lift: 0,
      rim: false,
      jmp: 0.2,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<circle cx="${f1(30 + rnd(i) * (w - 60))}" cy="${f1(30 + rnd(i + 9) * (h - 60))}" r="${2 + (i % 3)}" fill="#fff6b0"/>`,
        ).join(""),
    });
    lueur(fx + 290, fy + 140, 200, 200, "#fff6b0", {
      a: 0.7,
      flow: true,
      anim: (t) => ({ a: 0.55 + 0.15 * Math.sin(t * 2) }),
    });
    P({
      pts: croissantPts(fx + 290, fy + 140, 70),
      smooth: true,
      fill: "#fff2a8",
      stock: "sugar",
      lift: 3,
      jmp: 0.3,
      rot: -110,
    });
    P({ pts: cadre(fx, fy, fw, fh, 6, 28), fill: "#e9dfc8", lift: 7, jmp: 0.3 });
    P({ pts: rect(fx + fw / 2 - 8, fy, 16, fh), fill: "#e9dfc8", lift: 5, jmp: 0.3 });
    for (const d of [-1, 1])
      P({
        pts: [
          [fx + (d < 0 ? -50 : fw - 60), fy - 40],
          [fx + (d < 0 ? 70 : fw + 50), fy - 40],
          [fx + (d < 0 ? 40 : fw + 60), fy + fh + 40],
          [fx + (d < 0 ? -60 : fw - 30), fy + fh + 40],
        ],
        fill: "#d9486e",
        stock: "sugar",
        lift: 9,
        jmp: 0.4,
        extra: dots("p-raies", 0.8),
        pivot: [fx + fw / 2, fy - 40],
        flow: true,
        anim: (t) => ({ r: 0.6 * Math.sin(t * 1.1 + d) }),
      });
  }
  lueur(1250, 620, 900, 520, "#8fa8ff", { a: 0.35 });
  // le cadre au mur : la dent de la famille
  P({
    pts: rect(700, 170, 230, 200, 4, 3),
    fill: "#f7f0dc",
    stock: "fine",
    lift: 5,
    jmp: 0.5,
    rot: -3,
    over: (w, h) =>
      `<path d="M${w * 0.3} ${h * 0.7}q-14 -70 20 -90q26 14 52 0q34 20 20 90q-10 -10 -16 -40q-30 10 -60 0q-6 30 -16 40z" fill="#fdfcf6" stroke="${INK}" stroke-width="5"/>`,
  });
  P({
    pts: cadre(700, 170, 230, 200, 4, 18),
    fill: "#e9b44c",
    stock: "sugar",
    lift: 7,
    jmp: 0.5,
    rot: -3,
  });
  // --- le lit ---
  P({ pts: rrect(110, 380, 80, 540, 24), fill: "#8a5a32", stock: "kraft", lift: 8, jmp: 0.4 });
  P({ pts: rrect(170, 660, 900, 190, 30), fill: "#f3ecd8", stock: "fine", lift: 7, jmp: 0.4 });
  for (const x of [190, 990])
    P({ pts: rect(x, 830, 46, 80, 3, 2), fill: "#6d4a2a", stock: "kraft", lift: 4, jmp: 0.4 });
  // la dent glissée sous l'oreiller
  dentLait(OX + 250, OY + 104, {
    s: 0.6,
    racine: false,
    snd: false,
    yeux: (t) => (t > tOreiller + 0.5 ? 1 : 0),
    anim: (t) => ({
      x: 420 * (1 - EASES.io(lin(t, tGlisse - 0.1, tOreiller + 0.3))),
      y: -60 * Math.sin(Math.PI * lin(t, tGlisse - 0.1, tOreiller + 0.3)) * 0.4,
      r: 90 * EASES.io(lin(t, tGlisse + 0.2, tOreiller + 0.3)),
    }),
  });
  // l'oreiller (il se soulève pour laisser passer la dent) et la couverture
  P({
    pts: rrect(OX - 250, OY - 70, 500, 180, 70),
    fill: "#fdfcf6",
    stock: "fine",
    lift: 9,
    jmp: 0.7,
    pivot: [OX - 230, OY + 100],
    flow: true,
    extra: dots("p-raies", 0.5),
    anim: (t) => ({
      r:
        -15 * (E(t, tGlisse - 0.3, tGlisse + 0.1) - E(t, tOreiller + 0.25, tOreiller + 0.5)) +
        3 * wob(t, tOreiller + 0.5, 3, 6),
    }),
  });
  P({
    pts: [
      [640, 640],
      [1090, 640],
      [1110, 800],
      [1090, 870],
      [620, 870],
      [600, 760],
    ],
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 10,
    jmp: 0.5,
    extra: dots("p-ging", 0.5),
  });
  P({ pts: rrect(600, 630, 520, 56, 26), fill: "#f6d23a", stock: "sugar", lift: 11, jmp: 0.5 });
  // la table de nuit et sa veilleuse
  P({
    pts: rrect(1640, 660, 200, 250, 12),
    fill: "#a8743f",
    stock: "kraft",
    lift: 7,
    jmp: 0.3,
    over: (w, h) =>
      `<rect x="20" y="30" width="${w - 40}" height="80" rx="8" fill="none" stroke="#6d4a2a" stroke-width="6"/><circle cx="${w / 2}" cy="70" r="10" fill="#e9b44c"/>`,
  });
  P({ pts: rect(1724, 560, 30, 100), fill: "#8f989f", lift: 3, jmp: 0.3 });
  P({
    pts: [
      [1660, 480],
      [1820, 480],
      [1790, 580],
      [1690, 580],
    ],
    fill: "#f6b24a",
    stock: "sugar",
    lift: 6,
    jmp: 0.3,
  });
  lueur(1740, 600, 420, 360, "#ffd98a", {
    a: 0.8,
    flow: true,
    anim: (t) => ({ a: 0.6 + 0.08 * Math.sin(t * 6) }),
  });
  // --- le trou de la petite souris, dans la plinthe ---
  P({
    pts: [
      [1400, SOL + 4],
      [1400, SOL - 70],
      [1440, SOL - 104],
      [1480, SOL - 70],
      [1480, SOL + 4],
    ],
    smooth: true,
    fill: "#1d1830",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  // la souris : elle pointe le nez, puis file vers le lit avec sa pièce
  group(
    {
      pivot: [1440, SOL],
      flow: true,
      show: (t) => t > tSouris - 0.3,
      anim: (t) => {
        const sort = EASES.back(lin(t, tSouris - 0.25, tSouris + 0.15)),
          peur = E(t, tAie, tAie + 0.12) - E(t, tMax + 0.6, tMax + 1),
          court = EASES.io(lin(t, Z2 + 1.0, Z2 + 2.6));
        return {
          x: 90 * sort * (1 - peur) - 620 * court,
          y: -18 * Math.abs(Math.sin((t - Z2) * 14)) * (court > 0 && court < 1 ? 1 : 0),
          sx: court > 0 ? -1 : 1,
          r: -4 * sort,
        };
      },
    },
    () => {
      P({
        pts: strip(
          curve(
            [
              [1360, SOL - 20],
              [1330, SOL - 50],
              [1300, SOL - 20],
              [1270, SOL - 44],
            ],
            5,
          ),
          8,
          4,
        ),
        smooth: true,
        fill: "#e8a0a8",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(1410, SOL - 44, 60, 44, 16),
        smooth: true,
        fill: "#b9b3ac",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      for (const d of [0, 1])
        P({
          pts: oval(1440 + d * 34, SOL - 96, 22, 22, 12),
          smooth: true,
          fill: "#b9b3ac",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="12" fill="#f6b8c0"/>`,
        });
      P({
        pts: [
          [1440, SOL - 88],
          [1500, SOL - 78],
          [1536, SOL - 40],
          [1500, SOL - 16],
          [1440, SOL - 20],
        ],
        smooth: true,
        fill: "#c9c3bc",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.5}" cy="${h * 0.36}" r="7" fill="${INK}"/><circle cx="${w * 0.94}" cy="${h * 0.62}" r="8" fill="#e8707e"/><path d="M${w * 0.76} ${h * 0.7}l34 -10M${w * 0.76} ${h * 0.76}l34 6" stroke="${INK}" stroke-width="3"/>`,
      });
      P({
        pts: oval(1500, SOL - 20, 26, 26, 14),
        smooth: true,
        fill: "#f6c21a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="17" fill="none" stroke="#c9931a" stroke-width="4"/><text x="${w / 2}" y="${h / 2 + 10}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#c9931a">1</text>`,
      });
    },
  );
  // « Aïe ! » : le genou contre le lit
  P({
    pts: starPts(1090, 860, 130, 56, 10, 0.2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    flow: true,
    show: (t) => t >= tAie && t < tAie + 0.35,
    anim: (t) => ({ s: 0.5 + 2.5 * (t - tAie), r: 70 * (t - tAie) }),
  });
  // les étoiles de douleur qui tournent autour du pied du lit
  for (let i = 0; i < 4; i++)
    P({
      pts: starPts(0, 0, 34, 13, 5, 0),
      fill: i % 2 ? "#ffd84a" : "#fff6b0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tAie + 0.3 && t < tBleus - 0.6,
      anim: (t) => {
        const a = (t - tAie) * 5 + (i * TAU) / 4;
        return {
          x: 1090 + 130 * Math.cos(a),
          y: 800 + 46 * Math.sin(a),
          r: t * 200,
          s: 0.8 + 0.3 * Math.sin(t * 9 + i),
        };
      },
    });
  onomato("AÏE !", tAie + 0.05, 1150, 620, { size: 110, dur: 1.4, k: 0, halo: 1.5 });
  // le bleu : sur un genou, une tache qui vire au bleu-violet
  {
    const g = { tin: tBleus - 0.6, from: [0, -90, -12], jmp: 0.3, snd: false };
    P({
      ...g,
      pts: oval(1180, 430, 210, 210, 30),
      smooth: true,
      fill: "#f7f0dc",
      stock: "fine",
      lift: 12,
    });
    P({
      ...g,
      pts: [
        [1060, 300],
        [1300, 300],
        [1290, 440],
        [1310, 560],
        [1050, 560],
        [1070, 440],
      ],
      smooth: true,
      fill: "#f2c9a0",
      stock: "sugar",
      lift: 4,
    });
    P({
      ...g,
      pts: blob(1180, 440, 70, 56, 12, 4, 0.18),
      smooth: true,
      fill: "#6a5ab8",
      alpha: 0.85,
      lift: 0,
      rim: false,
      pivot: [1180, 440],
      flow: true,
      anim: (t) => ({ s: 0.3 + 0.7 * E(t, tBleus - 0.5, tBleus + 0.6) }),
    });
    P({
      ...g,
      pts: blob(1186, 444, 36, 28, 10, 7, 0.2),
      smooth: true,
      fill: "#3f3a8a",
      alpha: 0.8,
      lift: 0,
      rim: false,
      pivot: [1186, 444],
      flow: true,
      anim: (t) => ({ s: 0.2 + 0.8 * E(t, tBleus - 0.3, tBleus + 0.8) }),
    });
    letters("?", 1330, 230, {
      size: 110,
      tin: tBleus,
      jmp: 0,
      shift: 2,
      anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
    });
  }
  // premier plan flou : le tapis et un jouet
  P({
    layer: "front",
    pts: oval(700, 1130, 620, 130, 30),
    smooth: true,
    fill: "#d9486e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: dots("p-pois", 0.8),
  });
  label(110, 70, "sous l'oreiller, pour la petite souris", {
    tin: tOreiller + 0.2,
    tout: tAie - 0.15,
    fs: 50,
  });
  label(250, 880, "la prochaine fois : les bleus", { tin: tProch - 0.3 });
}
