/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S : la peau de la bulle, vue de très, très près. Un sandwich : une couche de savon, une couche d'eau,
//           une couche de savon. D'un côté l'air du jardin, de l'autre l'air enfermé dans la bulle.
{
  const S = set(
    "S",
    [
      ["far", 1, 16],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.SAND1,
    tSand = cue("c-2", "sandwich"),
    tC0 = cue("c-2", "couche", 0),
    tC1 = cue("c-2", "couche", 1),
    tC2 = cue("c-2", "couche", 2),
    tDedans = cue("c-2", "dedans"),
    tAir = cue("c-2", "l'air"),
    tUn = cue("c-3", "Un"),
    tLeau = cue("c-3", "l'eau"),
    tSans = cue("c-3", "Sans"),
    FIN = COUPE.FORM1;
  const X0 = 700,
    X1 = 1220; // la paroi de la bulle, entre ces deux lignes
  // derrière : le jardin, tout flou (on le voit à travers la bulle)
  P({
    layer: "far",
    pts: rect(-1200, -900, 4400, 2900),
    fill: "#bfe6c8",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    defs: `<linearGradient id="gDehors" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc0ee"/><stop offset=".5" stop-color="#c4e9f8"/><stop offset=".56" stop-color="#4f9a52"/><stop offset=".68" stop-color="#7cc96a"/><stop offset="1" stop-color="#8ad477"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gDehors)"/>`,
  });
  P({
    layer: "far",
    pts: oval(1820, 60, 150, 150, 24),
    smooth: true,
    fill: "#ffe680",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 0.4,
  });
  P({
    layer: "far",
    pts: blob(160, 330, 420, 400, 14, 3, 0.12),
    smooth: true,
    fill: "#3f9a52",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 0.4,
    pivot: [160, 700],
    flow: true,
    anim: (t) => ({ r: 1.6 * Math.sin(t * 1.3) }),
  });
  P({
    layer: "far",
    pts: rect(100, 600, 120, 500),
    fill: "#7a5236",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 0.4,
  });
  for (let i = 0; i < 3; i++)
    P({
      layer: "far",
      pts: blob(700 + i * 520, 120 + (i % 2) * 110, 230, 80, 10, i + 2, 0.2),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.4,
      flow: true,
      anim: (t) => ({ x: 40 * Math.sin(t * 0.3 + i) }),
    });
  // dedans : l'air enfermé dans la bulle (une teinte rosée par-dessus le jardin)
  P({
    pts: rect(X1 - 60, -900, 2300, 2900),
    fill: "#f6dff0",
    stock: "coton",
    alpha: 0.6,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // les petits grains d'air, des deux côtés
  for (let i = 0; i < 26; i++) {
    const left = i % 2,
      x = left ? -300 + ((i * 173) % 900) : X1 + 120 + ((i * 197) % 1100),
      y = -200 + ((i * 131) % 1500),
      r = 9 + (i % 3) * 3;
    P({
      pts: oval(x, y, r, r, 10),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      alpha: 0.75,
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: 46 * Math.sin(t * 0.9 + i * 1.3),
        y: 40 * Math.cos(t * 0.7 + i),
        s: 1 + 0.15 * Math.sin(t * 2 + i),
      }),
    });
  }
  // la paroi, d'abord toute simple : un film pâle
  P({
    pts: rect(X0, -700, X1 - X0, 2500),
    fill: "#d6effb",
    stock: "none",
    lift: 4,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<rect width="14" height="${h}" fill="#f6b0e0" opacity=".7"/><rect x="${w - 14}" width="14" height="${h}" fill="#9fe0c0" opacity=".8"/>`,
  });
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [X0 + 40 + i * 96, -200],
        [X0 + 70 + i * 96, -200],
        [X0 + 40 + i * 96, 120],
        [X0 + 10 + i * 96, 120],
      ],
      fill: "#ffffff",
      stock: "none",
      alpha: 0.5,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => t < tC1 + 0.3,
      anim: (t) => ({ y: modulo((t - t0) * (260 + i * 40) + i * 300, 1700) - 300 }),
    });
  // --- la couche d'eau, au milieu ---
  const XA = X0 + 130,
    XB = X1 - 130;
  P({
    pts: rect(XA, -700, XB - XA, 2500),
    fill: "#4f9fd0",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.5,
    tin: tC1 - 0.2,
    from: [0, 1400, 0],
    snd: "plouf",
  });
  for (let i = 0; i < 16; i++) {
    const x = XA + 62 + (i % 2) * 136,
      y = -250 + i * 100,
      r = 34;
    group(
      {
        pivot: [x, y],
        flow: true,
        show: (t) => t > tC1 + 0.1 + (i % 5) * 0.05,
        anim: (t) => ({
          x: 12 * Math.sin(t * 1.7 + i),
          y: 12 * Math.sin(t * 2.1 + i * 0.7),
          r: 10 * Math.sin(t * 1.3 + i),
          s: E(t, tC1 + 0.1 + (i % 5) * 0.05, tC1 + 0.4 + (i % 5) * 0.05),
        }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            pts: oval(x + d * 25, y - 27, 14, 14, 10),
            smooth: true,
            fill: "#fff",
            stock: "sugar",
            lift: 1,
            jmp: 0,
          });
        P({
          pts: oval(x, y, r, r, 18),
          smooth: true,
          fill: "#8fd3f4",
          stock: "sugar",
          lift: 3,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.44}" r="${w * 0.07}" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.44}" r="${w * 0.07}" fill="${INK}"/><path d="M${w * 0.36} ${h * 0.62}Q${w * 0.5} ${h * 0.78} ${w * 0.64} ${h * 0.62}" stroke="${INK}" stroke-width="${w * 0.06}" fill="none" stroke-linecap="round"/>`,
        });
      },
    );
  }
  // --- les deux couches de savon : des « épingles », la tête dans l'eau, la queue vers l'air ---
  const savon = (side, tin) => {
    const hx = side < 0 ? XA - 20 : XB + 20;
    for (let i = 0; i < 27; i++) {
      const y = -330 + i * 62,
        ti = tin - 0.15 + Math.abs(i - 14) * 0.03;
      group(
        {
          pivot: [hx, y],
          flow: true,
          show: (t) => t > ti,
          anim: (t) => ({
            s: E(t, ti, ti + 0.25) + 0.2 * wob(t, ti + 0.25, 3, 5),
            r: 7 * Math.sin(t * 2.6 + i * 0.8),
            x: side * 4 * Math.sin(t * 1.9 + i),
          }),
        },
        () => {
          P({
            pts: strip(
              curve(
                [
                  [hx + side * 16, y],
                  [hx + side * 46, y - 12],
                  [hx + side * 76, y + 10],
                  [hx + side * 104, y - 4],
                ],
                4,
              ),
              13,
              8,
            ),
            fill: "#f2b134",
            stock: "sugar",
            lift: 2,
            jmp: 0,
          });
          P({
            pts: oval(hx, y, 25, 25, 14),
            smooth: true,
            fill: "#ff7aa8",
            stock: "sugar",
            lift: 4,
            jmp: 0,
            extra: (w, h) =>
              `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="${w * 0.12}" fill="#fff" opacity=".7"/>`,
          });
        },
      );
    }
    sfx(tin - 0.1, "tic", 0.5);
  };
  savon(-1, tC0);
  savon(1, tC2);
  // --- le petit sandwich témoin (en haut à droite), puis le « sandwich à l'eau » de Zoé ---
  {
    const cx = 1560,
      cy = 250,
      g = (o) => ({ layer: "hud", jmp: 0, snd: false, ...o });
    const big = (t) => E(t, tUn - 0.3, tUn + 0.1),
      out = (t) => E(t, tSans - 0.05, tSans + 0.35);
    group(
      {
        pivot: [cx, cy],
        flow: true,
        show: (t) => t > tSand - 0.2,
        anim: (t) => ({
          x: -560 * big(t) + 1500 * out(t),
          y: 330 * big(t) - 200 * out(t),
          s:
            (0.2 + 0.8 * E(t, tSand - 0.2, tSand + 0.1) + 0.2 * wob(t, tSand + 0.1, 3, 5)) *
            (1 + 0.9 * big(t)),
          r: 4 * Math.sin(t * 2) + 300 * out(t),
        }),
      },
      () => {
        P(
          g({
            pts: oval(cx, cy + 108, 190, 30, 26),
            smooth: true,
            fill: "#fffdf6",
            stock: "sugar",
            lift: 6,
          }),
        );
        // la tranche du dessous
        P(
          g({
            pts: rect(cx - 130, cy + 40, 260, 56, 3, 5),
            fill: "#e2b56a",
            stock: "kraft",
            lift: 4,
            extra: (w, h) => `<rect y="${h - 12}" width="${w}" height="12" fill="#b9813a"/>`,
          }),
        );
        // l'eau au milieu : elle déborde et coule
        P(
          g({
            pts: rect(cx - 138, cy - 6, 276, 50, 2, 6),
            fill: "#4f9fd0",
            stock: "sugar",
            lift: 3,
            pivot: [cx, cy + 20],
            flow: true,
            anim: (t) => ({
              sx: 1 + 0.12 * big(t) + 0.03 * Math.sin(t * 9),
              sy: 1 - 0.3 * E(t, tLeau, tLeau + 0.5),
            }),
          }),
        );
        for (let i = 0; i < 6; i++)
          P(
            g({
              pts: gouttePts(cx - 120 + i * 48, cy + 50, 12),
              smooth: true,
              fill: "#4f9fd0",
              stock: "none",
              lift: 1,
              flow: true,
              show: (t) => t > tUn + i * 0.07,
              anim: (t) => ({ y: 110 * modulo((t - tUn) * 1.6 + i * 0.37, 1) ** 2 }),
            }),
          );
        // la tranche du dessus, qui glisse
        P(
          g({
            pts: rect(cx - 130, cy - 56, 260, 56, 7, 5),
            fill: "#e2b56a",
            stock: "kraft",
            lift: 5,
            pivot: [cx, cy - 28],
            flow: true,
            anim: (t) => ({
              x: 46 * E(t, tLeau, tLeau + 0.6),
              y: 18 * E(t, tLeau, tLeau + 0.6),
              r: 9 * E(t, tLeau, tLeau + 0.6),
            }),
            extra: (w, h) => `<rect width="${w}" height="12" fill="#b9813a"/>`,
          }),
        );
      },
    );
    sfx(tSand - 0.15, "pop", 0.4);
    sfx(tUn + 0.1, "goutte", 0.4);
    sfx(tSans, "whoosh", 0.35);
  }
  // une flèche qui montre la couche dont on parle
  for (const [x, a, b] of [
    [XA - 60, tC0 - 0.2, tC1 - 0.35],
    [(XA + XB) / 2, tC1 - 0.1, tC2 - 0.35],
    [XB + 60, tC2 - 0.1, tDedans - 0.3],
    [X1 + 330, tDedans - 0.05, tUn - 0.4],
  ])
    P({
      pts: [
        [x - 44, 270],
        [x + 44, 270],
        [x, 342],
      ],
      fill: "#d9342b",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: a,
      tout: b,
      from: [0, -120, 0],
      to: [0, -120, 0],
      snd: false,
      pivot: [x, 306],
      flow: true,
      anim: (t) => ({ y: 12 * Math.abs(Math.sin(t * 6)) }),
    });
  label(110, 70, "la peau de la bulle, de très près", { tin: t0 + 0.2, tout: tC0 - 0.5 });
  label(110, 70, "une couche de savon", { tin: tC0 - 0.2, tout: tC1 - 0.4 });
  label(110, 70, "une couche d'eau", { tin: tC1 - 0.1, tout: tC2 - 0.4 });
  label(110, 70, "encore une couche de savon", { tin: tC2 - 0.1, tout: tDedans - 0.35 });
  label(110, 70, "dedans : de l'air", { tin: tDedans - 0.05, tout: tUn - 0.4 });
  S.cam = camKeys([
    [t0 - 0.1, { x: 960, y: 520, z: 2.6 }],
    [tSand, { x: 960, y: 520, z: 1.3 }, "out"],
    [tC0 - 0.3, { x: 950, y: 510, z: 1.34 }, "lin"],
    [tC0 + 0.2, { x: 800, y: 520, z: 1.55 }, "io"],
    [tC1 - 0.3, { x: 790, y: 520, z: 1.6 }, "lin"],
    [tC1 + 0.2, { x: 960, y: 520, z: 1.55 }, "io"],
    [tC2 - 0.3, { x: 970, y: 520, z: 1.6 }, "lin"],
    [tC2 + 0.2, { x: 1120, y: 520, z: 1.55 }, "io"],
    [tDedans - 0.3, { x: 1130, y: 520, z: 1.6 }, "lin"],
    [tDedans + 0.3, { x: 1260, y: 520, z: 1.15 }, "io"],
    [tUn - 0.3, { x: 1240, y: 520, z: 1.18 }, "lin"],
    [tUn + 0.2, { x: 1000, y: 540, z: 1.0 }, "io"],
    [FIN + 0.2, { x: 980, y: 540, z: 1.04 }, "lin"],
  ]);
}
