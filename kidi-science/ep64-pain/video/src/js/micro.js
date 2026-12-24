/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// un grain de farine : gros caillou blanc tout rond
const grainFarine = (x, y, r, seed, o = {}) =>
  P({
    jmp: 0,
    ...o,
    pts: blob(x, y, r, r * 0.86, 12, seed, 0.1),
    smooth: true,
    fill: "#fbf8f0",
    stock: "coton",
    lift: o.lift ?? 5,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.62}" cy="${h * 0.66}" rx="${w * 0.34}" ry="${h * 0.3}" fill="#e6dcc4" opacity=".6"/><ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="${w * 0.16}" ry="${h * 0.1}" fill="#fff" opacity=".9"/>`,
  });
// le fond « dans la pâte »
const fondPate = (x, y, w, h, fill = "#f3e0ae") =>
  P({
    pts: rect(x, y, w, h),
    fill,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (W, H) =>
      Array.from({ length: 46 }, (_, i) => {
        const cx = f1(rnd(i * 3 + 1) * W),
          cy = f1(rnd(i * 5 + 2) * H),
          r = 60 + rnd(i * 7 + 3) * 160;
        return `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r)}" ry="${f1(r * 0.6)}" fill="${i % 2 ? "#fff" : "#d9b978"}" opacity="${i % 2 ? 0.22 : 0.2}" transform="rotate(${f1(rnd(i) * 180)} ${cx} ${cy})"/>`;
      }).join(""),
  });
// des bulles de gaz qui sortent d'une levure et montent
const rotBulles = (x, y, t0, n, o = {}) => {
  for (let i = 0; i < n; i++) {
    const ti = t0 + i * (o.dt ?? 0.16),
      dx = (rnd(i * 3 + x) - 0.5) * (o.large ?? 160),
      r = (o.r ?? 26) * (0.7 + 0.7 * rnd(i + y));
    bulleGaz(x, y, r, {
      layer: o.layer,
      flow: true,
      show: (t) => t > ti && t < ti + (o.vie ?? 2.6),
      anim: (t) => {
        const u = lin(t, ti, ti + (o.vie ?? 2.6));
        return {
          y: -(o.haut ?? 620) * (1 - (1 - u) ** 1.6),
          x: dx * u + 16 * Math.sin(u * 8 + i),
          s: 0.25 + 0.95 * E(u, 0, 0.25),
          a: 1 - E(u, 0.8, 1),
        };
      },
    });
  }
};
// ===== Décor L : dans la pâte, les levures =====
{
  const S = set(
    "L",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tLev = cue("b-1", "levures"),
    tRev = cue("b-3", "réveillent"),
    tFaim = cue("b-3", "faim"),
    tQuoi = cue("b-4", "quoi"),
    tLe = cue("b-5", "Le"),
    tSucre = cue("b-5", "sucre"),
    tCache = cue("b-5", "caché"),
    tQuand = cue("b-5", "quand"),
    tMange = cue("b-5", "mangé"),
    tRej = cue("b-5", "rejettent"),
    tGaz = cue("b-5", "gaz", 1),
    tRot = cue("c-1", "rots"),
    tOn = cue("c-2", "On"),
    ZB = tLe - 0.15; // on passe aux grains de farine
  fondPate(-900, -700, 3800, 2500);
  // quelques grains de farine au bord
  for (const [x, y, r, sd] of [
    [80, 180, 120, 1],
    [1840, 950, 150, 2],
    [1780, 120, 90, 3],
    [120, 1000, 110, 4],
    [-260, 560, 140, 5],
    [2200, 520, 150, 6],
  ])
    grainFarine(x, y, r, sd, { lift: 3 });
  // --- les levures : la vedette au milieu, les autres autour ---
  const CAST = [
    [960, 570, 1.5],
    [420, 370, 1.0],
    [1500, 350, 1.05],
    [330, 790, 0.9],
    [1590, 780, 1.1],
    [720, 220, 0.7],
    [1240, 880, 0.8],
    [1160, 210, 0.62],
  ];
  CAST.forEach(([x, y, s], i) => {
    const t0 = C.LEV1 + 0.12 + i * 0.13,
      wake = tRev - 0.15 + i * 0.14,
      vedette = i === 0,
      etat = (t) =>
        t < C.REV1 - 0.5
          ? "eveil"
          : t < wake
            ? "dort"
            : t < tFaim - 0.2
              ? "eveil"
              : t < C.SOUF1 + 0.5
                ? "faim"
                : vedette && t > tRot - 0.02 && t < tRot + 0.7
                  ? "rot"
                  : "plein";
    levure(x, y, {
      s,
      etats: vedette
        ? ["eveil", "dort", "faim", "plein", "rot"]
        : ["eveil", "dort", "faim", "plein"],
      etat,
      toque: true,
      toqueAnim: (t) => ({
        r:
          etat(t) === "dort"
            ? 24
            : vedette
              ? 14 * E(t, tOn, tOn + 0.25) * (1 - E(t, tOn + 0.6, tOn + 0.85))
              : 0,
        y:
          etat(t) === "dort"
            ? 6 * s
            : -26 * s * wob(t, wake, 4, 6) - (vedette ? 30 * wob(t, tRot, 4, 6) : 0),
      }),
      couverts: (t) => t > tFaim - 0.2 && t < C.SOUF1 + 0.5,
      show: (t) => t > t0,
      anim: (t) => {
        const e = etat(t);
        if (t < C.REV1 - 0.5)
          return {
            s: 0.4 + 0.6 * E(t, t0, t0 + 0.16) + 0.25 * wob(t, t0 + 0.16, 4.5, 7),
            y: 9 * Math.sin(t * 4 + i * 1.7),
            r: 6 * Math.sin(t * 2.6 + i),
          };
        if (e === "dort") return { sy: 1 + 0.035 * Math.sin(t * 2 + i), r: -10 + (i % 3) * 8 };
        if (t < C.SOUF1 + 0.5)
          return {
            s: 1 + 0.22 * wob(t, wake, 4, 6),
            r: -8 * wob(t, wake, 3, 5) + (t > tFaim - 0.2 ? 4 * Math.sin(t * 11 + i) : 0),
            x: t > tQuoi - 0.5 ? 14 * Math.sin((t - tQuoi) * 5 + i) : 0,
            y: 6 * Math.sin(t * 3.4 + i * 1.7),
          };
        // le rot
        return vedette
          ? {
              sx: 1.14 - 0.12 * E(t, tRot, tRot + 0.12) + 0.1 * wob(t, tRot + 0.12, 4, 6),
              sy: 1 + 0.12 * E(t, tRot - 0.3, tRot) * (1 - E(t, tRot, tRot + 0.12)),
              r: 12 * E(t, tOn, tOn + 0.25) * (1 - E(t, tOn + 0.6, tOn + 0.85)),
              y: 5 * Math.sin(t * 3),
            }
          : {
              sx: 1.12,
              y:
                t > tRot + 0.2
                  ? -16 * Math.abs(Math.sin((t - tRot) * 7 + i)) * (1 - E(t, tRot + 1, tRot + 1.6))
                  : 0,
              r: 5 * Math.sin(t * 2.2 + i),
            };
      },
      more: (q, b) => {
        // le « z » du dormeur
        for (let k = 0; k < 2; k++)
          P({
            ...b,
            pts: rect(q(58, -96)[0], q(58, -96)[1], 44 * s, 44 * s),
            fill: "none",
            stock: "none",
            lift: 0,
            flow: true,
            show: (t) => etat(t) === "dort",
            anim: (t) => {
              const u = modulo(t * 0.7 + k * 0.5 + i * 0.3, 1);
              return { x: 40 * s * u, y: -90 * s * u, s: 0.6 + 0.8 * u, a: Math.sin(Math.PI * u) };
            },
            free: `<text x="${q(58, -96)[0] + 22 * s}" y="${q(58, -96)[1] + 36 * s}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${44 * s}" fill="#5a6ab0">z</text>`,
          });
        // la cuillère en bois de la vedette (au début)
        if (vedette)
          P({
            ...b,
            pts: [
              q(96, 60),
              q(86, -30),
              q(74, -56),
              q(80, -92),
              q(104, -100),
              q(122, -80),
              q(116, -50),
              q(104, -30),
              q(110, 60),
            ],
            smooth: true,
            fill: "#b0763a",
            stock: "kraft",
            lift: 4,
            pivot: q(100, 50),
            flow: true,
            show: (t) => t < C.REV1 - 0.5,
            anim: (t) => ({ r: 14 * Math.sin(t * 6) }),
          });
      },
    });
    sfx(t0, "pop", 0.18);
    if (i % 2 === 0) sfx(wake, "pop", 0.2);
  });
  label(640, 120, "LES LEVURES", { tin: tLev - 0.1, tout: C.LOUPE1 - 0.15 });
  // le « ? » des affamées
  P({
    pts: oval(1200, 330, 60, 60, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tQuoi - 0.3,
    tout: ZB,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="86" fill="${INK}">?</text>`,
  });
  sfx(tFaim - 0.1, "ronron", 0.25);
  // le rot de la vedette
  onomato("ROT !", tRot, 1230, 520, { size: 120, halo: 1.5, dur: 1.5 });
  rotBulles(960, 360, tRot + 0.05, 4, { r: 40, large: 300, haut: 600, dt: 0.12 });
  sfx(tRot, "rot", 0.55);
  // ===== plus loin : le sucre caché dans la farine =====
  const BX0 = 5000;
  fondPate(BX0 - 900, -700, 3800, 2500);
  // les morceaux de sucre, cachés derrière les grains
  const SUCRES = [
    // [d'où il sort, où il se montre, à quel instant, qui le mange, quand]
    [3700, 430, 3480, 400, 0.0, 0, 1.65],
    [3850, 700, 3590, 790, 0.18, 1, 1.9],
    [4060, 380, 3900, 560, 0.36, 0, 2.5],
    [4300, 560, 4420, 300, 0.5, 2, 2.15],
    [4150, 760, 3830, 880, 0.66, 1, 2.75],
  ].map(([x0, y0, x1, y1, dt, qui, miam]) => [
    x0 + 2000,
    y0,
    x1 + 2000,
    y1,
    tSucre + 0.1 + dt,
    qui,
    tSucre + miam,
  ]);
  SUCRES.forEach(([x0, y0, x1, y1, ts, qui, tm], i) => {
    P({
      pts: hexa(x0, y0, 56, 0.3 + i),
      fill: "#ffffff",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t > ZB - 0.3 && t < tm,
      anim: (t) => {
        const u = E(t, ts, ts + 0.3);
        return {
          x: (x1 - x0) * u,
          y: (y1 - y0) * u - 16 * wob(t, ts + 0.3, 4, 6),
          r: 40 * u + 6 * Math.sin(t * 4 + i),
          s: 1 - 0.5 * E(t, tm - 0.12, tm),
        };
      },
      over: (w, h) =>
        `<path d="M${w / 2} 0L${w / 2} ${h}M0 ${h * 0.25}L${w} ${h * 0.75}M0 ${h * 0.75}L${w} ${h * 0.25}" stroke="#f29ab8" stroke-width="5" opacity=".7"/><circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#f6b0c8"/><path d="M${w * 0.24} ${h * 0.2}l${w * 0.12} ${-h * 0.08}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    });
    sfx(ts, "tic", 0.18);
    sfx(tm, "craque", 0.2);
  });
  for (const [x, y, r, sd, mot] of [
    [3700, 430, 170, 11],
    [4060, 380, 150, 12],
    [4300, 560, 180, 13, "FARINE"],
    [3850, 700, 160, 14],
    [4150, 760, 130, 15],
    [4640, 900, 120, 16],
    [4700, 160, 100, 17],
  ]) {
    grainFarine(x + 2000, y, r, sd);
    if (mot)
      P({
        pts: rect(x + 2000 - 120, y - 46, 240, 80),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        rot: -8,
        free: `<text x="${x + 2000}" y="${y + 18}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#b9a98c">${mot}</text>`,
      });
  }
  // les trois gourmandes
  const GOUR = [
    // [départ, étapes [x, y, instant]…, échelle]
    [
      4700,
      480,
      1.3,
      [
        [5480, 420],
        [5900, 580],
      ],
      [1.65, 2.5],
    ],
    [
      4700,
      940,
      1.1,
      [
        [5590, 810],
        [5830, 900],
      ],
      [1.9, 2.75],
    ],
    [
      7150,
      260,
      1.0,
      [
        [6420, 320],
        [6420, 320],
      ],
      [2.15, 2.15],
    ],
  ];
  GOUR.forEach(([x0, y0, s, pts, tms], i) => {
    const t1 = tSucre + tms[0],
      t2 = tSucre + tms[1],
      d = i === 2 ? -1 : 1,
      tr = tRej + 0.1 + i * 0.42, // son premier rot
      rots = [tr, tr + 1.3],
      enRot = (t) => rots.some((r) => t > r - 0.03 && t < r + 0.4),
      etat = (t) =>
        t < t1 - 0.22
          ? "faim"
          : t < t1
            ? "miam"
            : t < t1 + 0.35
              ? Math.floor(t * 9) % 2
                ? "mache"
                : "miam"
              : t < t2 - 0.2
                ? "faim"
                : t < t2
                  ? "miam"
                  : t < tMange - 0.1
                    ? Math.floor(t * 9) % 2
                      ? "mache"
                      : "miam"
                    : enRot(t)
                      ? "rot"
                      : "plein";
    // devant la bouche : là où elle s'arrête pour manger
    const ax = pts[0][0] - d * 30 * s,
      ay = pts[0][1] - 16 * s,
      bx = pts[1][0] - d * 30 * s,
      by = pts[1][1] - 16 * s;
    levure(x0, y0, {
      s,
      etats: ["faim", "miam", "mache", "plein", "rot"],
      etat,
      toque: true,
      couverts: (t) => t < tMange - 0.1,
      show: (t) => t > ZB - 0.3,
      anim: (t) => {
        const u = E(t, tCache - 0.1 + i * 0.1, t1),
          v = E(t, t1 + 0.3, t2),
          gros = E(t, tMange - 0.2, tMange + 0.1);
        return {
          x: (ax - x0) * u + (bx - ax) * v,
          y:
            (ay - y0) * u +
            (by - ay) * v -
            22 * Math.abs(Math.sin(u * 9)) * (u < 1 ? 1 : 0) +
            6 * Math.sin(t * 3 + i),
          sx: (1 + 0.18 * gros) * (enRot(t) ? 0.92 : 1),
          sy: 1 + 0.06 * gros + (enRot(t) ? 0.08 : 0),
          r: 5 * Math.sin(t * 2.4 + i),
        };
      },
    });
    for (const r of rots) {
      rotBulles(bx + d * 10, by - 150 * s, r, 3, { r: 30 * s, large: 180, haut: 640 });
      sfx(r, "rot", 0.34);
    }
  });
  label(520, 110, "LE GAZ CARBONIQUE", { tin: tGaz - 0.15, tout: C.SOUF1 - 0.15 });
  // ===== la caméra =====
  S.cam = (t) =>
    t < C.LOUPE1 + 0.5
      ? camKeys([
          [C.LEV1 - 0.1, { x: 960, y: 560, z: 2.6 }],
          [C.LEV1 + 0.6, { x: 960, y: 550, z: 1.12 }, "out"],
          [tLev, { x: 960, y: 545, z: 1.2 }, "lin"],
          [C.LOUPE1 + 0.3, { x: 960, y: 540, z: 1.26 }, "lin"],
        ])(t)
      : t < ZB
        ? camKeys([
            [C.REV1 - 0.1, { x: 960, y: 570, z: 2.4 }],
            [C.REV1 + 0.5, { x: 960, y: 550, z: 1.2 }, "out"],
            [tFaim - 0.2, { x: 960, y: 545, z: 1.12 }, "lin"],
            [tFaim + 0.3, { x: 960, y: 570, z: 1.9 }, "io"],
            [tQuoi - 0.6, { x: 960, y: 570, z: 1.96 }, "lin"],
            [tQuoi - 0.1, { x: 1000, y: 540, z: 1.3 }, "io"],
            [ZB, { x: 1010, y: 540, z: 1.34 }, "lin"],
          ])(t)
        : t < C.SOUF1 + 0.5
          ? camKeys([
              [ZB, { x: BX0 + 1000, y: 540, z: 1.5 }],
              [tCache + 0.3, { x: BX0 + 960, y: 540, z: 1.3 }, "lin"],
              [tQuand, { x: BX0 + 760, y: 600, z: 1.5 }, "io"],
              [tMange, { x: BX0 + 800, y: 620, z: 1.56 }, "lin"],
              [tRej, { x: BX0 + 940, y: 520, z: 1.1 }, "io"],
              [C.SOUF1 + 0.3, { x: BX0 + 950, y: 500, z: 1.14 }, "lin"],
            ])(t)
          : camKeys([
              [C.ROT1 - 0.1, { x: 960, y: 560, z: 2.0 }],
              [tRot, { x: 960, y: 555, z: 2.1 }, "lin"],
              [tRot + 0.25, { x: 980, y: 500, z: 1.5 }, "out"],
              [tOn, { x: 980, y: 500, z: 1.56 }, "lin"],
              [C.PATE1 + 0.3, { x: 970, y: 520, z: 1.7 }, "lin"],
            ])(t);
  S.ones = (t) => (t > tSucre && t < tMange) || (t > tRot - 0.2 && t < tRot + 0.6);
}
// ===== Décor C : la famille des champignons =====
{
  const S = set(
    "C",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tMin = cue("b-3", "minuscules"),
    GY = 850;
  P({
    layer: "sky",
    pts: rect(-300, -300, 2600, 1700),
    fill: "#2f6b4f",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="${60 + i * 290}" y="0" width="${70 + (i % 3) * 30}" height="${h}" fill="#24553f" opacity=".8"/>`,
      ).join("") +
      Array.from(
        { length: 16 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i + 1) * w)}" cy="${f1(rnd(i * 3 + 2) * h * 0.5)}" rx="${150 + (i % 4) * 40}" ry="90" fill="#3f8a5f" opacity=".5"/>`,
      ).join(""),
  });
  lueur(700, 300, 900, 600, "#fff3c4", { a: 0.35, layer: "sky" });
  // le sol : mousse et feuilles
  P({
    pts: [
      [-300, 1300],
      [-300, GY - 20],
      [300, GY - 50],
      [900, GY - 20],
      [1500, GY - 46],
      [2300, GY - 10],
      [2300, 1300],
    ],
    smooth: true,
    fill: "#5a9a4a",
    stock: "roche",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      Array.from(
        { length: 26 },
        (_, i) =>
          `<ellipse cx="${f1(rnd(i * 2 + 1) * w)}" cy="${f1(70 + rnd(i * 5 + 3) * (h - 100))}" rx="26" ry="12" fill="${["#c98a3c", "#e4572e", "#f2b134"][i % 3]}" opacity=".85" transform="rotate(${i * 37})"/>`,
      ).join(""),
  });
  // un champignon : pied avec un visage, chapeau
  const champi = (x, h, chapeau, o = {}) => {
    const t0 = o.t0,
      wC = h * (o.large ?? 0.8),
      hC = h * 0.42;
    group(
      {
        pivot: [x, GY],
        show: (t) => t > t0,
        anim: (t) => ({
          sy: 0.2 + 0.8 * E(t, t0, t0 + 0.14) + 0.2 * wob(t, t0 + 0.14, 4.5, 6),
          r: 2 * Math.sin(t * 2 + x),
        }),
      },
      () => {
        P({
          pts: [
            [x - h * 0.13, GY + 10],
            [x - h * 0.1, GY - h * 0.62],
            [x + h * 0.1, GY - h * 0.62],
            [x + h * 0.14, GY + 10],
          ],
          smooth: false,
          fill: "#f3ead8",
          stock: "coton",
          lift: 5,
          jmp: 0,
          over: (w, hh) => frimousse(w, hh * 0.9, Math.max(0.5, h / 420)),
        });
        const cap = [];
        for (let i = 0; i <= 16; i++) {
          const a = Math.PI + (i / 16) * Math.PI;
          cap.push([x + (Math.cos(a) * wC) / 2, GY - h * 0.56 + Math.sin(a) * hC]);
        }
        cap.push([x + wC * 0.42, GY - h * 0.5], [x - wC * 0.42, GY - h * 0.5]);
        P({
          pts: cap,
          smooth: true,
          fill: chapeau,
          stock: "roche",
          lift: 7,
          jmp: 0,
          extra: (w, hh) =>
            (o.pois
              ? [
                  [0.24, 0.5, 0.07],
                  [0.46, 0.28, 0.09],
                  [0.7, 0.46, 0.07],
                  [0.58, 0.7, 0.05],
                  [0.34, 0.76, 0.045],
                ]
                  .map(
                    ([u, v, r]) =>
                      `<circle cx="${w * u}" cy="${hh * v}" r="${w * r}" fill="#fbf8f0"/>`,
                  )
                  .join("")
              : `<ellipse cx="${w * 0.36}" cy="${hh * 0.34}" rx="${w * 0.22}" ry="${hh * 0.16}" fill="#fff" opacity=".25"/>`) +
            `<rect x="0" y="${hh * 0.86}" width="${w}" height="${hh * 0.14}" fill="#000" opacity=".12"/>`,
        });
      },
    );
    sfx(t0, "pop", 0.24);
  };
  champi(330, 540, "#9a5f2c", { t0: C.CHAMP1 + 0.15 });
  champi(760, 380, "#d9382f", { t0: C.CHAMP1 + 0.4, pois: true });
  champi(1080, 230, "#f2b134", { t0: C.CHAMP1 + 0.62, large: 0.95 });
  champi(1290, 120, "#b9814a", { t0: C.CHAMP1 + 0.8 });
  // tout au bout, sous la loupe : la levure
  {
    const LX = 1590,
      LY = 600,
      R = 170,
      vis = (t) => t > tMin - 0.05;
    P({
      pts: rect(LX + 110, LY + 110, 190, 34),
      fill: "#8a5a2b",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      rot: 42,
      pivot: [LX, LY],
      show: vis,
    });
    const lb = clipbox(LX - R, LY - R, 2 * R, 2 * R, "world", true);
    P({
      into: lb,
      pts: oval(LX, LY, R + 4, R + 4, 20),
      smooth: true,
      fill: "#f6e6b8",
      stock: "coton",
      lift: 0,
      jmp: 0,
      show: vis,
    });
    levure(LX, LY + 24, {
      s: 1.25,
      into: lb,
      toque: true,
      show: vis,
      anim: (t) => ({
        y: 7 * Math.sin(t * 5),
        r: 9 * Math.sin(t * 3.4),
        s: 1 + 0.25 * wob(t, tMin, 4, 6),
      }),
    });
    P({
      pts: bague(LX, LY, R + 16, 26),
      fill: "#3a3a44",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tMin - 0.05,
      snd: "chime",
      from: [0, -40, 20],
    });
    // une flèche : « la plus petite, c'est elle »
    P({
      pts: arrowPts(LX - 430, LY - 20, 200, 0, 34),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      tin: tMin + 0.25,
      from: [-80, 0, 0],
      anim: (t) => ({ x: 12 * Math.sin(t * 7) }),
    });
  }
  // la pancarte, fixe à l'écran
  P({
    layer: "hud",
    pts: rect(470, 44, 980, 112, 3, 3),
    fill: "#d9a86c",
    stock: "kraft",
    lift: 8,
    jmp: 0,
    tin: C.CHAMP1 + 0.3,
    from: [0, -160, -3],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="${INK}">LA FAMILLE DES CHAMPIGNONS</text><circle cx="26" cy="${h / 2}" r="9" fill="#6f4720"/><circle cx="${w - 26}" cy="${h / 2}" r="9" fill="#6f4720"/>`,
  });
  S.cam = camKeys([
    [C.CHAMP1 - 0.2, { x: 900, y: 560, z: 1.06 }],
    [tMin - 0.1, { x: 960, y: 560, z: 1.0 }, "lin"],
    [tMin + 0.5, { x: 1250, y: 600, z: 1.5 }, "io"],
    [C.FRIGO1 + 0.3, { x: 1280, y: 600, z: 1.58 }, "lin"],
  ]);
}
// ===== Décor F : le frigo, puis l'intérieur du cube de levure =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    tCube = cue("b-3", "cube"),
    tIl = cue("b-3", "il"),
    tMil = cue("b-3", "milliards"),
    tFrais = cue("b-3", "frais"),
    tDorm = cue("b-3", "dorment"),
    ZI = tIl - 0.1; // on entre dans le cube
  // --- le frigo ouvert ---
  P({
    pts: rect(-400, -300, 2720, 1700),
    fill: "#dcecf3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#p-raies)" opacity=".12"/><rect x="0" y="0" width="330" height="${h}" fill="#c3dbe6"/><rect x="${w - 330}" y="0" width="330" height="${h}" fill="#c3dbe6"/>`,
  });
  lueur(960, 60, 900, 380, "#ffffff", { a: 0.7 });
  // deux clayettes de verre
  const SH = [430, 830];
  // ce qu'il y a dessus
  const pot = (x, y, w, h, fill, o = {}) =>
    P({
      pts: rrect(x - w / 2, y - h, w, h, o.r ?? 14, 3),
      fill,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: o.over,
    });
  // le lait
  pot(420, SH[0], 130, 250, "#fbf8f0", {
    r: 20,
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="34" fill="#3f7fb0"/><rect x="14" y="${h * 0.4}" width="${w - 28}" height="70" fill="#3f7fb0" opacity=".85"/><text x="${w / 2}" y="${h * 0.4 + 48}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="#fff">LAIT</text>`,
  });
  // le beurre
  pot(700, SH[0], 210, 84, "#f7df7a", {
    over: (w, h) => `<rect x="0" y="${h * 0.6}" width="${w}" height="${h * 0.4}" fill="#fbf8f0"/>`,
  });
  // les œufs
  for (let i = 0; i < 4; i++)
    P({
      pts: oval(1000 + i * 78, SH[0] - 56, 32, 42, 14),
      smooth: true,
      fill: i % 2 ? "#f3dcc0" : "#fbf3e4",
      stock: "coton",
      lift: 4,
      jmp: 0,
    });
  pot(1117, SH[0], 340, 44, "#b9a98c", { r: 10 });
  // la confiture
  pot(1470, SH[0], 130, 170, "#c2314a", {
    over: (w, h) =>
      `<rect x="0" y="0" width="${w}" height="28" fill="#f2b134"/><rect x="14" y="${h * 0.42}" width="${w - 28}" height="54" fill="#fbf8f0"/>`,
  });
  // la salade
  P({
    pts: blob(470, SH[1] - 96, 170, 104, 14, 3, 0.16),
    smooth: true,
    fill: "#7cc05a",
    stock: "coton",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.7}Q${w * 0.4} ${h * 0.2} ${w * 0.5} ${h * 0.8}Q${w * 0.64} ${h * 0.2} ${w * 0.84} ${h * 0.66}" stroke="#a9dd84" stroke-width="12" fill="none"/>`,
  });
  // les carottes
  for (let i = 0; i < 3; i++)
    P({
      pts: [
        [1330 + i * 70, SH[1] - 16],
        [1350 + i * 70, SH[1] - 50],
        [1560 + i * 50, SH[1] - 40 - i * 4],
        [1350 + i * 70, SH[1] - 6],
      ],
      smooth: true,
      fill: "#f08a2e",
      stock: "coton",
      lift: 4 + i,
      jmp: 0,
      rot: -i * 9,
      pivot: [1340 + i * 70, SH[1] - 20],
    });
  // le cube de levure, bien au frais : il dort
  cubeLevure(960, SH[1], {
    s: 1.7,
    visage: "dort",
    anim: (t) => ({ sy: 1 + 0.02 * Math.sin(t * 2.4), r: 1.5 * wob(t, tCube, 4, 5) }),
  });
  for (const y of SH)
    P({
      pts: rect(-80, y, 2080, 22),
      fill: "#eaf6fb",
      alpha: 0.9,
      stock: "none",
      lift: 4,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="5" fill="#fff"/>`,
    });
  // le froid : la pastille « 4 °C »
  P({
    pts: oval(1640, 640, 96, 96, 20),
    smooth: true,
    fill: "#3f7fb0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="64" fill="#fff">4 °C</text>`,
    anim: (t) => ({ r: 4 * Math.sin(t * 2) }),
  });
  for (let i = 0; i < 3; i++)
    flocon(1500 + i * 150, 230 + (i % 2) * 90, {
      r: 34 + i * 6,
      anim: (t) => ({ r: t * 20 * (i % 2 ? 1 : -1) }),
    });
  // --- dans le cube : des milliards de levures endormies ---
  const IX = 6000;
  fondPate(IX - 500, -500, 2920, 2080, "#e9dcb6");
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 9; c++) {
      const x = IX + 80 + c * 220 + (r % 2) * 110,
        y = 90 + r * 190,
        i = r * 9 + c,
        bonnet = i % 4 === 1;
      levure(x, y, {
        s: 0.98 + 0.14 * rnd(i),
        etats: ["dort"],
        bourgeon: i % 3 !== 0,
        fill: i % 2 ? "#f2d98c" : "#eed08a",
        anim: (t) => ({ sy: 1 + 0.03 * Math.sin(t * 2 + i), r: (rnd(i * 3) - 0.5) * 24 }),
        more: bonnet
          ? (q, b) => {
              P({
                ...b,
                pts: [q(-46, -44), q(0, -78), q(44, -48), q(76, -108), q(60, -40)],
                smooth: true,
                fill: "#5a6ab0",
                stock: "coton",
                lift: 4,
              });
              P({
                ...b,
                pts: oval(q(76, -108)[0], q(76, -108)[1], 14, 14, 10),
                smooth: true,
                fill: "#fbf8f0",
                lift: 3,
              });
            }
          : undefined,
      });
    }
  // le voile bleu du froid
  P({
    pts: rect(IX - 500, -500, 2920, 2080),
    fill: "#8fc4ea",
    alpha: 0.2,
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  // les « z » qui montent
  for (let k = 0; k < 7; k++) {
    const x = IX + 240 + k * 250,
      y = 300 + (k % 3) * 240;
    P({
      pts: rect(x, y, 70, 70),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tFrais - 0.2,
      anim: (t) => {
        const u = modulo(t * 0.6 + k * 0.37, 1);
        return { x: 50 * u, y: -130 * u, s: 0.6 + 0.9 * u, a: Math.sin(Math.PI * u) };
      },
      free: `<text x="${x + 35}" y="${y + 58}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="72" fill="#3f5aa8">Z</text>`,
    });
  }
  sfx(tDorm, "ronron", 0.3);
  // le compteur : dix milliards dans un gramme
  compteur(531, 96, 11, (t) => 1e10 * E(t, ZI + 0.25, tMil + 0.15) ** 3, {
    layer: "hud",
    w: 64,
    h: 96,
    sep: 22,
    pad: false,
    g: { tin: ZI + 0.15, tout: tFrais - 0.25, from: [0, -140, 0] },
  });
  sfx(ZI + 0.25, "compteur", 0.3);
  label(520, 240, "10 milliards dans 1 gramme", { tin: tMil + 0.1, tout: tFrais - 0.2, fs: 50 });
  S.cam = (t) =>
    t < ZI
      ? camKeys([
          [C.FRIGO1 - 0.2, { x: 960, y: 560, z: 1.08 }],
          [tCube - 0.2, { x: 960, y: 580, z: 1.2 }, "lin"],
          [ZI - 0.15, { x: 960, y: 700, z: 2.6 }, "io"],
          [ZI, { x: 960, y: 720, z: 5 }, "in"],
        ])(t)
      : camKeys([
          [ZI, { x: IX + 960, y: 540, z: 2.2 }],
          [ZI + 0.5, { x: IX + 960, y: 540, z: 1.0 }, "out"],
          [tFrais - 0.2, { x: IX + 960, y: 545, z: 1.06 }, "lin"],
          [tFrais + 0.5, { x: IX + 900, y: 600, z: 1.7 }, "io"],
          [C.MEL1 + 0.3, { x: IX + 880, y: 610, z: 1.86 }, "lin"],
        ])(t);
}
