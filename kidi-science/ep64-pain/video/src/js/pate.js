/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// un ballon de baudruche : (x, y) = le centre. o : r, fill, anim, show, layer
const ballonP = (x, y, r, fill, o = {}) =>
  group({ pivot: [x, y + r * 1.2], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      jmp: 0,
      pts: [
        [x - r * 0.16, y + r * 1.34],
        [x, y + r * 1.08],
        [x + r * 0.16, y + r * 1.34],
      ],
      fill,
      stock: "sugar",
      lift: 2,
    });
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x, y, r, r * 1.16, 20),
      smooth: true,
      fill,
      stock: "sugar",
      lift: o.lift ?? 4,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.32}" cy="${h * 0.26}" rx="${w * 0.12}" ry="${h * 0.16}" fill="#fff" opacity=".6" transform="rotate(28 ${w * 0.32} ${h * 0.26})"/><ellipse cx="${w * 0.6}" cy="${h * 0.7}" rx="${w * 0.36}" ry="${h * 0.26}" fill="#000" opacity=".08"/>`,
    });
  });
const BALLON_COL = ["#e4572e", "#f2b134", "#3f7fb0", "#3a9d6e", "#d9486e", "#8a5fc0"];
// ===== Décor P : la pâte en coupe, puis de très près =====
{
  const S = set(
    "P",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tEch = cue("c-2", "s'échapper"),
    tFilet = cue("c-2", "filet"),
    tElas = cue("c-2", "élastique"),
    tGlu = cue("c-2", "gluten"),
    tChaque = cue("c-2", "Chaque"),
    tPrise = cue("c-2", "prise"),
    tBallon = cue("c-2", "ballon"),
    tMil = cue("c-3", "milliards"),
    tGonf = cue("c-3", "gonfler"),
    B1 = C.BALLONS1,
    GY = 850,
    CX = 960,
    RX = 660;
  // le mur de la cuisine, le plan de travail
  P({
    pts: rect(-500, -500, 2920, 1400),
    fill: "#8fcdc3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-tiles)" opacity=".9"/>`,
  });
  lueur(500, 200, 900, 600, "#fff3c4", { a: 0.35 });
  // la hauteur de la pâte : à plat tant que les bulles s'échappent, puis elle gonfle
  const NH = 8,
    hMin = 300,
    hMax = 640,
    haut = (t) =>
      t < B1 - 0.5
        ? hMin - 16 * Math.abs(Math.sin((t - C.PATE1) * 2.4))
        : lerp(hMin, hMax, E(t, tMil - 0.2, tGonf + 0.9)),
    idx = (t) => (t < B1 - 0.5 ? 0 : Math.round(((haut(t) - hMin) / (hMax - hMin)) * (NH - 1)));
  const dome = (h, dr = 0) => {
    const pts = [];
    for (let i = 0; i <= 30; i++) {
      const a = Math.PI + (i / 30) * Math.PI;
      pts.push([
        CX + Math.cos(a) * (RX - dr) * (1 + 0.04 * Math.sin(a * 2)),
        GY - dr * 0.4 + Math.sin(a) * (h - dr),
      ]);
    }
    return pts;
  };
  for (let i = 0; i < NH; i++) {
    const h = lerp(hMin, hMax, i / (NH - 1));
    // la peau de la pâte, puis l'intérieur
    P({
      pts: dome(h),
      smooth: true,
      fill: "#e3c684",
      stock: "coton",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => idx(t) === i,
      anim: (t) => (t < B1 - 0.5 ? { sy: haut(t) / hMin } : {}),
      pivot: [CX, GY],
    });
    P({
      pts: dome(h, 34),
      smooth: true,
      fill: "#f6e6b8",
      stock: "coton",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => idx(t) === i,
      anim: (t) => (t < B1 - 0.5 ? { sy: haut(t) / hMin } : {}),
      pivot: [CX, GY],
    });
  }
  // --- les bulles qui s'échappent (avant le filet) ---
  for (let i = 0; i < 11; i++) {
    const x = CX + (rnd(i * 3 + 1) - 0.5) * 2 * (RX - 190),
      y0 = GY - 70 - rnd(i * 5 + 2) * 90,
      r = 34 + rnd(i * 7 + 3) * 26,
      per = 2.1 + rnd(i) * 0.8,
      ph = rnd(i * 11 + 5);
    bulleGaz(x, y0, r, {
      yeux: true,
      flow: true,
      lift: 2,
      show: (t) => t < B1 - 0.5,
      anim: (t) => {
        const u = modulo((t - C.PATE1 + 3) / per + ph, 1);
        return {
          y: -u * 640,
          x: 22 * Math.sin(u * 9 + i),
          s: 0.5 + 0.6 * E(u, 0, 0.3),
          a: E(u, 0, 0.08) * (1 - E(u, 0.82, 1)),
        };
      },
    });
  }
  for (let k = 0; k < 6; k++) sfx(C.PATE1 + 0.3 + k * 0.48, "pop", 0.14);
  // --- les petits ballons (après le filet) : ils restent dans la pâte, qui gonfle ---
  const POS = [
    [-0.72, 0.2],
    [-0.5, 0.48],
    [-0.42, 0.18],
    [-0.24, 0.72],
    [-0.16, 0.36],
    [0, 0.86],
    [0.04, 0.54],
    [0.1, 0.2],
    [0.28, 0.72],
    [0.34, 0.38],
    [0.52, 0.5],
    [0.6, 0.2],
    [0.76, 0.24],
    [-0.62, 0.34],
    [0.2, 0.92],
    [-0.3, 0.9],
  ];
  POS.forEach(([u, v], i) => {
    const t0 = B1 + 0.1 + ((i * 0.37) % 1.3),
      x = CX + u * (RX - 110),
      yy = (h) => GY - 60 - v * (h - 170) * Math.sqrt(Math.max(0.05, 1 - u * u * 0.9));
    ballonP(x, yy(hMin), 50, BALLON_COL[i % 6], {
      show: (t) => t > B1 - 0.5,
      anim: (t) => ({
        y: yy(haut(t)) - yy(hMin),
        s:
          0.34 +
          (0.66 + 0.5 * E(t, tMil - 0.2, tGonf + 0.9)) * E(t, t0, t0 + 0.3) +
          0.2 * wob(t, t0 + 0.3, 4, 6),
        r: 12 * Math.sin(t * 2 + i * 1.3),
      }),
    });
  });
  for (let k = 0; k < 5; k++) sfx(tMil - 0.1 + k * 0.42, "gonfle", 0.18);
  // le plan de travail
  P({
    pts: rect(-500, GY - 8, 2920, 70, 3, 2),
    fill: "#c98f52",
    stock: "board",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.8,
    extra: (w, h) => `<rect width="${w}" height="14" fill="#e0ad72"/>`,
  });
  P({
    pts: rect(-500, GY + 58, 2920, 500),
    fill: "#e7d6b4",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // ===== de très près : le filet de gluten =====
  const ZX = 6000;
  fondPate(ZX - 800, -700, 3520, 2500, "#f1dca4");
  const NET = "#cf9238",
    fils = [];
  for (let k = -4; k <= 4; k++)
    for (const d of [-1, 1]) {
      // un fil : une ligne en biais, un peu ondulée
      const cl = [];
      for (let j = 0; j <= 16; j++) {
        const u = j / 16 - 0.5,
          x = ZX + 960 + u * 2700,
          y = 540 + d * u * 2700 * 0.62 + k * 330 + 22 * Math.sin(j * 1.1 + k * 2 + d);
        cl.push([x, y]);
      }
      fils.push([cl, k, d]);
    }
  fils.forEach(([cl, k, d], i) => {
    const t0 = C.FILET1 + 0.25 + (i % 9) * 0.14 + (d > 0 ? 0.3 : 0);
    P({
      pts: strip(cl, 30),
      smooth: true,
      fill: NET,
      stock: "coton",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        const u = 1 - E(t, t0, t0 + 0.5),
          el = 0.5 * wob(t, tElas, 3.2, 3.5);
        return {
          x: -d * 2300 * u * (i % 2 ? 1 : -1),
          y: -2300 * 0.62 * u * (i % 2 ? 1 : -1) + el * 26 * Math.sin(k + d),
          sy: 1 + 0.2 * el,
        };
      },
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-hach)" opacity=".18"/>`,
    });
  });
  sfx(C.FILET1 + 0.3, "whoosh", 0.2);
  sfx(tElas, "boing", 0.4);
  label(660, 110, "LE GLUTEN", { tin: tGlu - 0.1, tout: tChaque + 0.5 });
  // trois bulles montent, et restent prises dans une maille : chacune devient un petit ballon
  [
    [ZX + 540, 560, 118, 0],
    [ZX + 960, 400, 132, 1],
    [ZX + 1390, 600, 110, 2],
  ].forEach(([x, y, r, i]) => {
    const t1 = tPrise - 0.25 + i * 0.22, // elle bute contre le filet
      t0 = t1 - 0.8;
    // la poche du filet autour de la bulle
    P({
      pts: bague(x, y, r + 10, 26, 60),
      fill: NET,
      stock: "coton",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > t1 && t < tBallon,
      anim: (t) => ({ s: 1 + 0.12 * wob(t, t1, 4, 6), y: -14 * wob(t, t1, 4, 6) }),
    });
    bulleGaz(x, y, r, {
      yeux: true,
      flow: true,
      lift: 2,
      show: (t) => t > t0 && t < tBallon,
      anim: (t) => ({
        y:
          900 * (1 - E(t, t0, t1)) ** 1.5 -
          18 * wob(t, t1, 4, 6) -
          10 * Math.abs(Math.sin((t - t1) * 5)) * (t > t1 + 0.6 ? 1 : 0),
        sx: 1 + 0.1 * wob(t, t1, 4, 6),
        sy: 1 - 0.1 * wob(t, t1, 4, 6),
      }),
    });
    ballonP(x, y, r, BALLON_COL[i], {
      show: (t) => t >= tBallon,
      anim: (t) => ({ s: 1 + 0.25 * wob(t, tBallon + i * 0.05, 4, 6), r: 6 * Math.sin(t * 3 + i) }),
    });
    sfx(t1, "boing", 0.3);
  });
  sfx(tBallon, "chime", 0.34);
  // ===== la caméra =====
  S.cam = (t) =>
    t < C.PETR1 + 0.5
      ? camKeys([
          [C.PATE1 - 0.2, { x: 960, y: 600, z: 1.16 }],
          [tEch, { x: 960, y: 520, z: 1.0 }, "lin"],
          [tEch + 0.4, { x: 900, y: 420, z: 1.5 }, "io"],
          [C.PETR1 + 0.3, { x: 890, y: 400, z: 1.56 }, "lin"],
        ])(t)
      : t < B1
        ? camKeys([
            [C.FILET1 - 0.1, { x: ZX + 960, y: 540, z: 2.2 }],
            [C.FILET1 + 0.5, { x: ZX + 960, y: 540, z: 1.0 }, "out"],
            [tChaque, { x: ZX + 960, y: 540, z: 1.06 }, "lin"],
            [tPrise, { x: ZX + 960, y: 520, z: 1.14 }, "lin"],
            [tBallon - 0.15, { x: ZX + 960, y: 500, z: 1.2 }, "lin"],
            [tBallon + 0.15, { x: ZX + 960, y: 470, z: 1.5 }, "out"],
            [B1, { x: ZX + 960, y: 466, z: 1.56 }, "lin"],
          ])(t)
        : camKeys([
            [B1, { x: 960, y: 620, z: 1.7 }],
            [tMil, { x: 960, y: 610, z: 1.5 }, "lin"],
            [tGonf + 0.9, { x: 960, y: 500, z: 1.0 }, "io"],
            [C.HEURE1 + 0.3, { x: 960, y: 490, z: 1.04 }, "lin"],
          ])(t);
  S.ones = (t) => t > C.FILET1 && t < C.FILET1 + 1.8;
}
// ===== Décor W : au chaud, au froid =====
{
  const S = set(
    "W",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tChaud = cue("c-4", "chaud"),
    tFroid = cue("c-4", "froid"),
    tRal = cue("c-4", "ralenti"),
    W0 = C.CHAUD1,
    GY = 800;
  // deux moitiés : le chaud à gauche, le froid à droite
  P({
    pts: rect(-500, -400, 1470, 1700),
    fill: "#f8cf8e",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".12"/>`,
  });
  P({
    pts: rect(950, -400, 1470, 1700),
    fill: "#b6daf0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".14"/>`,
  });
  lueur(300, 200, 800, 620, "#fff0a8", { a: 0.6 });
  lueur(1700, 240, 700, 560, "#ffffff", { a: 0.5 });
  // le soleil, côté chaud
  group({ pivot: [230, 190], anim: (t) => ({ r: t * 14 }) }, () => {
    P({ pts: starPts(230, 190, 170, 110, 12), fill: "#ffd84a", stock: "sugar", lift: 3, jmp: 0 });
  });
  P({
    pts: oval(230, 190, 104, 104, 22),
    smooth: true,
    fill: "#ffb52e",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) => frimousse(w, h, 1.5),
  });
  // la neige, côté froid
  for (let i = 0; i < 5; i++)
    flocon(1130 + i * 170, 130 + ((i * 97) % 200), {
      r: 40 + (i % 3) * 12,
      anim: (t) => ({ r: t * 16 * (i % 2 ? 1 : -1), y: 14 * Math.sin(t * 1.4 + i) }),
    });
  // les deux thermomètres et leurs pastilles
  thermometre(830, 520, {
    h: 330,
    fill: "#e4572e",
    niveau: (t) => 0.2 + 0.56 * E(t, W0, tChaud),
    zero: 0.14,
  });
  thermometre(1090, 520, {
    h: 330,
    fill: "#3f7fb0",
    niveau: (t) => 0.5 - 0.3 * E(t, tFroid - 0.5, tFroid + 0.2),
    zero: 0.14,
  });
  for (const [x, txt, col, t0] of [
    [700, "25 °C", "#e4572e", W0 + 0.6],
    [1220, "4 °C", "#3f7fb0", tFroid - 0.1],
  ])
    P({
      pts: oval(x, 300, 92, 92, 20),
      smooth: true,
      fill: col,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: t0,
      from: [0, -60, 20],
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 20}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${txt.length > 4 ? 52 : 60}" fill="#fff">${txt}</text>`,
    });
  // les deux saladiers
  const gC = (t) => 0.2 + 0.72 * E(t, W0 + 0.3, tFroid + 0.6) + 0.04 * wob(t, tFroid + 0.6, 3, 5),
    gF = (t) => 0.2 + 0.05 * E(t, W0 + 0.3, tRal + 1);
  saladier(400, GY - 160 * 0.86, { g: gC, k: 0.86 });
  saladier(1520, GY - 160 * 0.86, { g: gF, k: 0.86 });
  // les deux levures, vues à la loupe : l'une s'active, l'autre tourne au ralenti
  for (const [x, vite] of [
    [400, 1],
    [1520, 0],
  ]) {
    const R = 150,
      y = 300,
      v = vite ? 1 : 0.12,
      lb = clipbox(x - R, y - R, 2 * R, 2 * R, "world", true),
      vis = (t) => t > (vite ? W0 + 0.25 : tFroid);
    P({
      into: lb,
      pts: oval(x, y, R + 4, R + 4, 20),
      smooth: true,
      fill: vite ? "#f6e6b8" : "#e4ecf0",
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: vis,
    });
    levure(x - 10, y + 26, {
      s: 1.1,
      into: lb,
      toque: vite,
      etats: [vite ? "plein" : "dort"],
      show: vis,
      anim: (t) => ({
        y: 12 * Math.sin(t * 16 * v),
        r: 12 * Math.sin(t * 11 * v),
        sx: 1 + 0.06 * Math.sin(t * 16 * v),
      }),
      more: (q, b) => {
        if (vite) return;
        // le bonnet et l'écharpe de la frileuse
        P({
          ...b,
          pts: [q(-50, -40), q(-30, -84), q(20, -92), q(52, -52)],
          smooth: true,
          fill: "#d9486e",
          stock: "coton",
          lift: 4,
        });
        P({
          ...b,
          pts: oval(q(-4, -100)[0], q(-4, -100)[1], 16, 16, 10),
          smooth: true,
          fill: "#fbf8f0",
          lift: 3,
        });
        P({
          ...b,
          pts: rrect(q(-56, 22)[0], q(-56, 22)[1], 112 * 1.1, 26 * 1.1, 10, 3),
          fill: "#d9486e",
          stock: "coton",
          lift: 6,
        });
        P({
          ...b,
          pts: rect(q(30, 40)[0], q(30, 40)[1], 24, 58),
          fill: "#d9486e",
          stock: "coton",
          lift: 5,
        });
      },
    });
    // la bulle qu'elle fabrique : beaucoup au chaud, presque rien au froid
    for (let k = 0; k < (vite ? 5 : 1); k++)
      bulleGaz(x + 70, y - 10, 24, {
        into: lb,
        flow: true,
        show: vis,
        anim: (t) => {
          const u = modulo(t * (vite ? 1.5 : 0.22) + k * 0.2, 1);
          return {
            y: -200 * u,
            x: 30 * u + 10 * Math.sin(u * 9 + k),
            s: 0.3 + u,
            a: 1 - E(u, 0.7, 1),
          };
        },
      });
    P({
      pts: bague(x, y, R + 14, 24),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: vite ? W0 + 0.25 : tFroid,
      from: [0, -50, 12],
    });
  }
  // le sol : un tapis chaud, une plaque de glace
  P({
    pts: rect(-500, GY, 1470, 600, 2, 2),
    fill: "#c98f52",
    stock: "board",
    lift: 5,
    pad: 0,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: rect(950, GY, 1470, 600, 2, 2),
    fill: "#e8f4fa",
    stock: "sugar",
    lift: 5,
    pad: 0,
    jmp: 0,
    res: 0.7,
    extra: (w, h) =>
      `<path d="M0 30q120 -34 240 0t240 0t240 0t240 0t240 0t240 0V0H0Z" fill="#fff"/>`,
  });
  // la séparation
  P({
    pts: [
      [946, -400],
      [972, -400],
      [962, 200],
      [978, 700],
      [958, 1300],
      [940, 1300],
      [952, 700],
      [940, 200],
    ],
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 9,
    jmp: 0,
  });
  label(120, 880, "AU CHAUD", { tin: tChaud - 0.15, tout: tFroid - 0.25, fill: "#ffe2a8" });
  label(1360, 880, "AU FROID", { tin: tFroid, tout: C.EGYPTE1 - 0.15, fill: "#d6ecfa" });
  S.cam = camKeys([
    [W0 - 0.2, { x: 440, y: 480, z: 1.44 }],
    [tChaud + 0.3, { x: 450, y: 480, z: 1.5 }, "lin"],
    [tFroid + 0.25, { x: 960, y: 540, z: 1.0 }, "io"],
    [tRal, { x: 980, y: 540, z: 1.04 }, "lin"],
    [C.EGYPTE1 + 0.3, { x: 1400, y: 500, z: 1.6 }, "io"],
  ]);
}
