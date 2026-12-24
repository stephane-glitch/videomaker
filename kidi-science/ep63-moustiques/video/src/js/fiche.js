/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor I : le carnet du naturaliste. Deux pages : la femelle (antennes fines, elle pique) et le mâle (antennes en
//           plumeau, il ne pique pas).
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["front", 1.2, 5],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.FICHE1,
    tElle = cue("b-1", "elle"),
    tSeules = cue("b-1", "seules"),
    tFemelles = cue("b-1", "femelles"),
    tPiquent = cue("b-1", "piquent"),
    tFilles = cue("b-2", "filles"),
    tMales = cue("b-2", "mâles"),
    tQuoi = cue("b-2", "quoi"),
    FIN = COUPE.FLEUR1;
  // le bureau en bois, le carnet ouvert
  P({
    pts: rect(-600, -500, 3200, 2100),
    fill: "#8a5f3a",
    stock: "board",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 400, 1300, 900, "#ffe9a0", { a: 0.45 });
  P({
    pts: rect(60, 90, 1800, 930, 3, 4),
    fill: "#5d4a3a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  for (const k of [0, 1])
    P({
      pts: rect(90 + k * 880, 110, 860, 890, k + 2, 3),
      fill: "#fbf6e6",
      stock: "coton",
      lift: 4,
      jmp: 0,
      res: 1,
      extra: (w, h) => {
        let s = "";
        for (let y = 60; y < h; y += 60)
          s += `<rect y="${y}" width="${w}" height="2" fill="#9fc4e6" opacity=".5"/>`;
        return s;
      },
    });
  // la spirale au milieu
  for (let i = 0; i < 14; i++)
    P({
      pts: oval(960, 150 + i * 62, 30, 14, 12),
      smooth: true,
      fill: "#8a94a6",
      stock: "sugar",
      lift: 6,
      jmp: 0,
    });
  // les deux titres
  for (const [k, txt, c] of [
    [0, "FEMELLE", "#e0457b"],
    [1, "MÂLE", "#2f9fd3"],
  ])
    P({
      pts: rect(300 + k * 900, 150, 420, 100, k + 5, 3),
      fill: c,
      stock: "sugar",
      lift: 5,
      rot: k ? 2 : -2,
      jmp: 0,
      tin: t0 + 0.25 + k * 0.2,
      from: [0, -80, 0],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="70" fill="#fff6e0">${txt}</text>`,
    });
  // les deux moustiques (bien vivants)
  const FX = 520,
    MX = 1400,
    MY = 700;
  moustique(FX, MY, {
    s: 2.3,
    tete: (t) => 4 * Math.sin(t * 2.3),
    trompe: (t) => 6 * Math.sin(t * 3) + 30 * Math.abs(wob(t, tPiquent, 3, 3)),
    anim: (t) => ({ sy: 1 + 0.02 * Math.sin(t * 3), y: -30 * Math.abs(wob(t, tPiquent, 2.6, 3)) }),
  });
  moustique(MX, MY, {
    s: 2.3,
    male: true,
    tete: (t) => 4 * Math.sin(t * 2.1 + 1) - 14 * E(t, tMales, tMales + 0.3),
    peur: (t) => t > tMales,
    anim: (t) => ({
      sy: 1 + 0.02 * Math.sin(t * 3 + 1),
      y: -24 * Math.abs(wob(t, tMales, 2.6, 3)),
    }),
  });
  // les légendes écrites sur la page
  const note = (x, y, txt, tin, rot = 0) =>
    P({
      pts: rect(x, y, txt.length * 25 + 40, 64),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot,
      jmp: 0,
      tin,
      from: [-40, 0, 0],
      snd: false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">${txt}</text>`,
    });
  note(130, 800, "antennes fines", tElle - 0.1, -2);
  note(1040, 800, "antennes en plumeau", tSeules + 0.2, 2);
  // les deux tampons
  const tampon = (x, y, txt, c, tin, rot) =>
    P({
      pts: rect(x, y, txt.length * 34 + 70, 110, 3, 3),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 9,
      rot,
      jmp: 0,
      tin,
      from: [0, -40, rot * 3],
      snd: "tic",
      pivot: [x + 160, y + 55],
      flow: true,
      anim: (t) => ({ s: 1 + 0.5 * Math.max(0, 1 - (t - tin) * 5) + 0.03 * Math.sin(t * 5) }),
      over: (w, h) =>
        `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="${c}" stroke-width="9"/><text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="${c}">${txt}</text>`,
    });
  tampon(480, 870, "PIQUE", "#d9342b", tPiquent - 0.05, -8);
  tampon(1180, 870, "NE PIQUE PAS", "#3f9a52", tPiquent + 0.55, 6);
  // l'assiette vide et la serviette du mâle : « ils mangent quoi ? »
  {
    const px = MX - 270,
      py = MY + 10,
      tin = tMales + 0.15;
    P({
      pts: oval(px, py, 130, 30, 24),
      smooth: true,
      fill: "#fffdf6",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin,
      from: [0, 90, 0],
      snd: "pop",
    });
    P({
      pts: oval(px, py - 4, 84, 18, 20),
      smooth: true,
      fill: "#e9eef2",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      tin,
      from: [0, 90, 0],
      snd: false,
    });
    P({
      pts: oval(MX + 150, MY - 420, 64, 64, 22),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tQuoi - 0.2,
      from: [0, 60, -20],
      snd: "pop",
      pivot: [MX + 150, MY - 420],
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 3.4), s: 1 + 0.3 * wob(t, tQuoi - 0.15, 3, 5) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${INK}">?</text>`,
    });
  }
  // un crayon et une loupe posés sur le bureau (flous, devant)
  P({
    layer: "front",
    pts: [
      [-80, 1040],
      [640, 1120],
      [634, 1170],
      [-86, 1090],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    extra: (w, h) => `<rect x="${w * 0.9}" width="${w * 0.1}" height="${h}" fill="#e9c99a"/>`,
  });
  P({
    layer: "front",
    pts: oval(1900, 1090, 170, 170, 30),
    smooth: true,
    fill: "#cfe9ff",
    stock: "none",
    alpha: 0.5,
    lift: 6,
    jmp: 0,
  });
  S.cam = camKeys([
    [t0 - 0.2, { x: 520, y: 500, z: 1.7 }],
    [tElle, { x: 500, y: 520, z: 1.55 }, "lin"],
    [tSeules + 0.3, { x: 960, y: 560, z: 1.02 }, "io"],
    [tFilles, { x: 960, y: 570, z: 1.06 }, "lin"],
    [tMales + 0.3, { x: 1330, y: 540, z: 1.5 }, "io"],
    [FIN + 0.2, { x: 1350, y: 520, z: 1.6 }, "lin"],
  ]);
}
// Décor F : les fleurs. Le mâle boit du nectar, comme un papillon ; la femelle aussi. Mais pour ses œufs, il lui faut
//           un ingrédient de plus : un peu de sang.
{
  const S = set(
    "F",
    [
      ["sky", 0],
      ["far", 0.4, 10],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.FLEUR1,
    tSucre = cue("b-3", "sucre"),
    tMale = cue("b-3", "mâle"),
    tNectar = cue("b-3", "nectar"),
    tPapillon = cue("b-3", "papillon"),
    tFemelle = cue("b-3", "femelle"),
    tMais = cue("b-3", "Mais"),
    tOeufs = cue("b-3", "œufs"),
    tIngr = cue("b-3", "ingrédient"),
    tSang = cue("b-3", "sang"),
    FIN = COUPE.EPIC1;
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#9fd8f4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gCielF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fbcec"/><stop offset=".7" stop-color="#d4f0f8"/><stop offset="1" stop-color="#cfe9a0"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gCielF)"/>`,
  });
  lueur(1500, 160, 520, 520, "#fff6c0", { layer: "sky", a: 0.8, res: 1 });
  // l'herbe floue du fond
  for (let i = 0; i < 22; i++) {
    const x = -400 + i * 150,
      h = 380 + ((i * 97) % 260);
    P({
      layer: "far",
      pts: [
        [x - 60, 1300],
        [x + (i % 2 ? 30 : -20), 1300 - h],
        [x + 60, 1300],
      ],
      smooth: true,
      fill: i % 2 ? "#6fbf5a" : "#57a84a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, 1300],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.2 + i) }),
    });
  }
  // une fleur : tige, feuilles, pétales autour d'un cœur ; (x, y) = le cœur
  const fleur = (x, y, n, rp, cp, cc, seed) =>
    group(
      { pivot: [x, 1250], flow: true, anim: (t) => ({ r: 1.6 * Math.sin(t * 1.4 + seed) }) },
      () => {
        P({
          pts: strip(
            curve(
              [
                [x, y],
                [x + 16, y + 260],
                [x - 10, 1250],
              ],
              6,
            ),
            22,
          ),
          fill: "#4f9a52",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        for (const d of [-1, 1])
          P({
            pts: [
              [x + 6, y + 300 + d * 40],
              [x + d * 130, y + 240 + d * 40],
              [x + d * 150, y + 330 + d * 40],
            ],
            smooth: true,
            fill: "#57b368",
            stock: "sugar",
            lift: 4,
            jmp: 0,
          });
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + seed;
          P({
            pts: blob(
              x + rp * 0.86 * Math.cos(a),
              y + rp * 0.86 * Math.sin(a) * 0.8,
              rp * 0.56,
              rp * 0.3,
              12,
              i,
              0.06,
            ),
            smooth: true,
            fill: i % 2 ? cp : cp,
            stock: "sugar",
            lift: 4 + (i % 2),
            rot: (a * 180) / Math.PI,
            jmp: 0,
          });
        }
        P({
          pts: oval(x, y, rp * 0.46, rp * 0.4, 18),
          smooth: true,
          fill: cc,
          stock: "roche",
          lift: 7,
          jmp: 0,
        });
      },
    );
  const F1 = [560, 640],
    F2 = [1130, 560],
    F3 = [1660, 660];
  fleur(F2[0], F2[1], 9, 150, "#b38fe8", "#f2b134", 0.4);
  fleur(F1[0], F1[1], 12, 190, "#fffdf6", "#ffd84a", 0);
  fleur(F3[0], F3[1], 7, 180, "#e0457b", "#3a2a20", 0.9);
  // le papillon sur la fleur du milieu
  {
    const [x, y] = [F2[0] + 10, F2[1] - 70];
    group(
      {
        pivot: [x, y + 60],
        flow: true,
        anim: (t) => ({ y: 4 * Math.sin(t * 2.4), r: 2 * Math.sin(t * 1.4 + 0.4) }),
      },
      () => {
        for (let k = 0; k < 2; k++)
          for (const d of [-1, 1])
            P({
              pts: [
                [x, y],
                [x + d * (k ? 50 : 120), y - 130],
                [x + d * (k ? 70 : 170), y - 30],
                [x + d * (k ? 44 : 110), y + 60],
              ],
              smooth: true,
              fill: "#ff9d3c",
              stock: "sugar",
              lift: 5,
              jmp: 0,
              flow: true,
              show: (t) => (Math.floor(t * 5) % 2 === 1) === !!k,
              extra: (w, h) =>
                `<circle cx="${w * 0.5}" cy="${h * 0.4}" r="${w * 0.14}" fill="#fff6e0"/><circle cx="${w * 0.5}" cy="${h * 0.76}" r="${w * 0.08}" fill="#3a2a20"/>`,
            });
        P({
          pts: rect(x - 9, y - 40, 18, 110, 2, 2),
          fill: "#3a2a20",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: strip(
            curve(
              [
                [x, y + 66],
                [x - 20, y + 86],
                [x - 6, y + 100],
                [x + 6, y + 88],
              ],
              5,
            ),
            5,
          ),
          fill: "#3a2a20",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
      },
    );
  }
  // le mâle arrive et boit dans la marguerite
  const arrive = (x0, y0, x1, y1, a, b) => (t) => {
    const u = EASES.out(lin(t, a, b));
    return {
      x: lerp(x0, x1, u) + 30 * Math.sin(t * 9) * (1 - u),
      y: lerp(y0, y1, u) - 150 * Math.sin(Math.PI * u),
      vol: u < 1,
    };
  };
  const pm = arrive(-200, 200, F1[0] + 70, F1[1] - 60, t0 + 0.1, tMale + 0.2);
  moustique(0, 0, {
    s: 1.5,
    male: true,
    vol: (t) => pm(t).vol,
    trompe: (t) => (pm(t).vol ? 40 : 10 + 6 * Math.sin(t * 8)),
    anim: (t) => ({ x: pm(t).x, y: pm(t).y, sy: 1 + (pm(t).vol ? 0 : 0.03 * Math.sin(t * 8)) }),
  });
  // la femelle arrive à son tour, sur le coquelicot ; à la fin, elle repart… vers nous
  const pf = arrive(2200, 100, F3[0] + 80, F3[1] - 60, tFemelle - 0.6, tFemelle + 0.3);
  const part = (t) => E(t, tSang + 0.1, FIN + 0.2);
  moustique(0, 0, {
    s: 1.5,
    vol: (t) => pf(t).vol || t > tSang + 0.1,
    peur: (t) => t > tIngr && t < tSang + 0.1,
    trompe: (t) => (pf(t).vol || t > tIngr ? 40 : 10 + 6 * Math.sin(t * 8 + 1)),
    tete: (t) => -12 * E(t, tIngr, tIngr + 0.3),
    show: (t) => t > tFemelle - 0.7,
    anim: (t) => ({
      x: pf(t).x - 500 * part(t),
      y: pf(t).y - 80 * Math.sin(Math.PI * part(t)) - 60 * part(t),
      s: 1 + 2.4 * part(t) ** 2,
    }),
  });
  sfx(t0 + 0.1, "moustique", 0.25);
  sfx(tFemelle - 0.6, "moustique", 0.25);
  sfx(tSang + 0.1, "moustique", 0.4);
  // « Du sucre ! » : des morceaux de sucre qui montent des fleurs
  for (let i = 0; i < 7; i++) {
    const [fx, fy] = [F1, F2, F3][i % 3],
      ti = tSucre - 0.1 + i * 0.5;
    P({
      pts: rect(fx - 24, fy - 150, 48, 48, i, 3),
      fill: "#fffdf6",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      snd: false,
      pivot: [fx, fy - 126],
      flow: true,
      show: (t) => t > ti && t < ti + 1.6 && t < tMais + 0.5,
      anim: (t) => {
        const k = lin(t, ti, ti + 1.6);
        return {
          x: 40 * Math.sin(k * 5 + i),
          y: -220 * k,
          r: 200 * k + i * 40,
          s: Math.min(1, k * 6) * (1 - k * 0.4),
          o: 1 - k * k,
        };
      },
    });
  }
  sfx(tSucre - 0.1, "chime", 0.3);
  // la recette des œufs
  {
    const cx = 560,
      cy = 130,
      g = { layer: "hud", jmp: 0, tin: tMais + 0.4, from: [0, -760, 8], snd: false };
    P({
      ...g,
      pts: rect(cx, cy, 640, 560, 4, 4),
      fill: "#fffdf6",
      stock: "coton",
      lift: 10,
      rot: 2,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx, cy, 640, 110, 4, 3),
      fill: "#e0457b",
      stock: "sugar",
      lift: 11,
      rot: 2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#fff6e0">recette des œufs</text>`,
    });
    // la ligne du sucre, puis celle du sang
    const ligne = (y, txt, tin, dessin) => {
      P({
        ...g,
        tin,
        from: [0, 50, 0],
        pts: rect(cx + 200, cy + y, 400, 90),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        rot: 2,
        over: (w, h) =>
          `<text x="0" y="${h * 0.7}" font-family="Fredoka" font-weight="700" font-size="52" fill="${INK}">${txt}</text>`,
      });
      dessin(cx + 110, cy + y + 40, tin);
    };
    ligne(160, "du sucre", tOeufs - 0.2, (x, y, tin) =>
      P({
        ...g,
        tin,
        from: [0, 50, 0],
        pts: rect(x - 34, y - 34, 68, 68, 2, 3),
        fill: "#eef3f8",
        stock: "sugar",
        lift: 4,
        rot: 12,
      }),
    );
    ligne(290, "un peu de sang", tSang - 0.3, (x, y, tin) =>
      P({
        ...g,
        tin,
        from: [0, -200, 0],
        snd: "goutte",
        pts: gouttePts(x, y + 6, 34),
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 5,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ s: 1 + 0.4 * wob(t, tSang - 0.25, 3, 4) + 0.05 * Math.sin(t * 6) }),
      }),
    );
    // les œufs, en bas de la carte
    for (let i = 0; i < 7; i++)
      P({
        ...g,
        tin: tSang + 0.15 + i * 0.05,
        from: [0, 40, 0],
        snd: i ? false : "pop",
        pts: oval(cx + 120 + i * 66, cy + 470 + (i % 2) * 10, 20, 30, 12),
        smooth: true,
        fill: "#5d4a3a",
        stock: "sugar",
        lift: 3,
        rot: (i - 3) * 6,
      });
  }
  label(110, 70, "le mâle boit du nectar", { tin: tNectar - 0.3, tout: tFemelle - 0.5 });
  label(110, 70, "la femelle aussi", { tin: tFemelle + 0.1, tout: tMais + 0.1 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 800, y: 520, z: 1.1 }],
    [tMale + 0.3, { x: F1[0] + 60, y: F1[1] - 100, z: 1.7 }, "io"],
    [tPapillon - 0.4, { x: F1[0] + 80, y: F1[1] - 100, z: 1.76 }, "lin"],
    [tPapillon + 0.1, { x: F2[0] - 100, y: F2[1] - 40, z: 1.35 }, "io"],
    [tFemelle - 0.3, { x: F2[0] - 80, y: F2[1] - 40, z: 1.38 }, "lin"],
    [tFemelle + 0.4, { x: F3[0] - 60, y: F3[1] - 110, z: 1.6 }, "io"],
    [tMais, { x: F3[0] - 80, y: F3[1] - 110, z: 1.64 }, "lin"],
    [tMais + 0.7, { x: 1250, y: 540, z: 1.0 }, "io"],
    [tSang, { x: 1270, y: 540, z: 1.04 }, "lin"],
    [FIN + 0.2, { x: 1300, y: 520, z: 1.14 }, "lin"],
  ]);
}
