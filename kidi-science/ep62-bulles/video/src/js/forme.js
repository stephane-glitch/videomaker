/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : sur le cahier. La peau de la bulle se resserre, comme un ballon ; puis le concours des formes :
//           pour enfermer le même air, la boule est celle qui demande le moins de peau (le cube : un quart en plus).
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["front", 1.2, 4],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.FORM1,
    tPeau = cue("d-1", "peau"),
    tResserre = cue("d-1", "resserre"),
    tComme = cue("d-1", "comme"),
    tBallon = cue("d-1", "ballon"),
    tGonfle = cue("d-1", "gonfle"),
    tOr = cue("d-1", "Or"),
    tEnferme = cue("d-1", "enferme"),
    tMoins = cue("d-1", "moins"),
    tBoule = cue("d-1", "boule"),
    tDonc = cue("d-2", "Donc"),
    tRadine = cue("d-2", "radine"),
    tEco = cue("d-3", "Économe"),
    tPour = cue("d-3", "Pour"),
    tCube = cue("d-3", "cube"),
    tQuart = cue("d-3", "quart"),
    FIN = COUPE.COUL1,
    Z2 = tOr - 0.15,
    X = 3200;
  // le cahier : une grande feuille quadrillée, une marge rouge
  P({
    pts: rect(-700, -600, 6600, 2300),
    fill: "#fbf6e6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => {
      let s = "";
      for (let x = 0; x < w; x += 60)
        s += `<rect x="${x}" width="2" height="${h}" fill="#9fc4e6" opacity=".55"/>`;
      for (let y = 0; y < h; y += 60)
        s += `<rect y="${y}" width="${w}" height="2" fill="#9fc4e6" opacity=".55"/>`;
      return s;
    },
  });
  for (const x of [-120, X - 260])
    P({
      pts: rect(x, -600, 6, 2300),
      fill: "#e0457b",
      stock: "none",
      alpha: 0.7,
      lift: 0,
      rim: false,
      jmp: 0,
    });
  // un crayon et une gomme posés en bas (flous, devant)
  for (const ox of [0, X]) {
    P({
      layer: "front",
      pts: [
        [ox + 200, 1130],
        [ox + 900, 1060],
        [ox + 906, 1110],
        [ox + 206, 1180],
      ],
      fill: "#f2b134",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      extra: (w, h) =>
        `<rect x="${w * 0.9}" width="${w * 0.1}" height="${h}" fill="#e9c99a"/><rect width="${w * 0.06}" height="${h}" fill="#e0457b"/>`,
    });
    P({
      layer: "front",
      pts: rect(ox + 1500, 1090, 220, 110, 3, 4),
      fill: "#ff8fb0",
      stock: "sugar",
      lift: 8,
      rot: 12,
      jmp: 0,
    });
  }
  // une flèche rouge qui pousse vers un centre (cx, cy), posée à la distance d
  const fleches = (cx, cy, d, n, show, o = {}) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + (o.a0 ?? 0),
        c = Math.cos(a),
        s = Math.sin(a),
        x = cx + d * c,
        y = cy + d * s;
      P({
        pts: [
          [x - 30 * c, y - 30 * s],
          [x + 22 * c + 20 * s, y + 22 * s - 20 * c],
          [x + 8 * c + 8 * s, y + 8 * s - 8 * c],
          [x + 46 * c + 8 * s, y + 46 * s - 8 * c],
          [x + 46 * c - 8 * s, y + 46 * s + 8 * c],
          [x + 8 * c - 8 * s, y + 8 * s + 8 * c],
          [x + 22 * c - 20 * s, y + 22 * s + 20 * c],
        ],
        fill: "#d9342b",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        snd: false,
        pivot: [x, y],
        flow: true,
        show,
        anim: (t) => ({
          x: -16 * c * Math.abs(Math.sin(t * 5)),
          y: -16 * s * Math.abs(Math.sin(t * 5)),
        }),
      });
    }
  };
  // ===== endroit 1 : la bulle et le ballon =====
  const BX = 560,
    BY = 540;
  bulleP(oval(BX, BY, 190, 190, 44), {
    pivot: [BX, BY],
    flow: true,
    anim: (t) => ({ s: 1 - 0.05 * Math.abs(Math.sin(t * 5)), y: 10 * Math.sin(t * 1.6) }),
  });
  fleches(BX, BY, 262, 8, (t) => t > tPeau - 0.2 && t < Z2);
  sfx(tPeau - 0.2, "tic", 0.4);
  // le ballon de baudruche qu'on gonfle (trois souffles)
  {
    const cx = 1390,
      cy = 500,
      g = (t) =>
        0.3 +
        0.25 * E(t, tComme, tComme + 0.25) +
        0.25 * E(t, tBallon, tBallon + 0.25) +
        0.2 * E(t, tGonfle, tGonfle + 0.25) +
        0.05 * wob(t, tGonfle + 0.25, 3, 4);
    // la ficelle
    P({
      pts: strip(
        curve(
          [
            [cx, cy + 250],
            [cx - 24, cy + 340],
            [cx + 20, cy + 430],
            [cx - 10, cy + 540],
          ],
          6,
        ),
        5,
      ),
      fill: "#5d4a3a",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [cx, cy + 250],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.4), y: -250 * (1 - g(t)) }),
    });
    group(
      { pivot: [cx, cy + 250], flow: true, anim: (t) => ({ s: g(t), r: 3 * Math.sin(t * 1.4) }) },
      () => {
        P({
          pts: [
            [cx - 22, cy + 268],
            [cx + 22, cy + 268],
            [cx, cy + 236],
          ],
          fill: "#b3261f",
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: blob(cx, cy, 210, 250, 40, 0, 0),
          smooth: true,
          fill: "#e0362c",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<path d="M${w * 0.22} ${h * 0.4}Q${w * 0.24} ${h * 0.18} ${w * 0.44} ${h * 0.12}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".75"/>`,
        });
      },
    );
    fleches(cx, cy, 300, 6, (t) => t > tGonfle + 0.3 && t < Z2, { a0: 0.5 });
    for (const ts of [tComme, tBallon, tGonfle]) sfx(ts, "gonfle", 0.4);
  }
  label(110, 70, "la peau se resserre", { tin: tResserre - 0.3, tout: Z2 - 0.3 });
  // ===== endroit 2 : le concours des formes =====
  const SY = 620; // la ligne où elles sont posées
  P({ pts: rect(X - 200, SY, 2300, 14, 2, 2), fill: "#5d4a3a", stock: "none", lift: 1, jmp: 0 });
  const perso = [
    { x: X + 330, c: "#9a6fc0", n: 6, nom: "pyramide" },
    { x: X + 930, c: "#f08a3c", n: 5, nom: "cube" },
    { x: X + 1530, c: "#5fb8ea", n: 4, nom: "boule" },
  ];
  const regard = (t) =>
    (t > tBoule && t < tPour ? 1 : 0) + (t > tRadine ? 0.6 * Math.sin(t * 7) : 0);
  perso.forEach((p, i) => {
    const tin = Z2 + 0.15 + i * 0.12,
      cy = SY - 130;
    group(
      {
        pivot: [p.x, SY],
        flow: true,
        show: (t) => t > tin,
        anim: (t) => ({
          y:
            -620 * (1 - EASES.out(lin(t, tin, tin + 0.3))) -
            (i === 2 ? 46 * Math.abs(wob(t, tBoule, 2.4, 2.4)) : 0),
          sy: 1 - 0.14 * wob(t, tin + 0.3, 3, 5) + 0.015 * Math.sin(t * 2.4 + i),
          sx: 1 + 0.1 * wob(t, tin + 0.3, 3, 5),
          r: i < 2 ? 3 * E(t, tBoule, tBoule + 0.3) * (i ? 1 : -1) * 0 : 0,
        }),
      },
      () => {
        const pts =
          i === 0
            ? [
                [p.x, SY - 290],
                [p.x + 160, SY],
                [p.x - 160, SY],
              ]
            : i === 1
              ? rect(p.x - 125, SY - 250, 250, 250, 3, 2)
              : oval(p.x, SY - 140, 140, 140, 40);
        P({
          pts,
          smooth: i === 2,
          fill: p.c,
          stock: "sugar",
          lift: 7,
          jmp: 0,
          extra:
            i === 2
              ? (w, h) =>
                  `<path d="M${w * 0.2} ${h * 0.42}Q${w * 0.22} ${h * 0.2} ${w * 0.42} ${h * 0.14}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`
              : i === 1
                ? (w, h) => `<path d="M0 0H${w}V${h * 0.12}H0Z" fill="#fff" opacity=".25"/>`
                : undefined,
        });
        // les yeux et la bouche
        const ey = i === 0 ? SY - 120 : cy - 10;
        for (const d of [-1, 1]) {
          P({
            pts: oval(p.x + d * 34, ey, 20, 22, 14),
            smooth: true,
            fill: "#fff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
          P({
            pts: oval(p.x + d * 34, ey + 2, 9, 9, 10),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            show: (t) => modulo(t + i * 0.7, 2.9) > 0.13,
            anim: (t) => ({
              x:
                i === 2
                  ? 7 * (t > tRadine ? Math.sin(t * 7) : 0)
                  : 8 * regard(t) * (t > tRadine ? 0 : 1) + (t > tRadine ? 8 : 0),
            }),
          });
        }
        P({
          pts: rect(p.x - 26, ey + 40, 52, 22),
          fill: "none",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
          over: (w, h) =>
            i === 2
              ? `<path d="M2 4Q${w / 2} ${h + 8} ${w - 2} 4" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`
              : `<path d="M4 ${h - 6}Q${w / 2} ${h - 16} ${w - 4} ${h - 6}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
        // l'étiquette « même air »
        P({
          pts: rect(p.x - 86, SY - (i === 0 ? 70 : 76), 172, 50, i + 2, 2),
          fill: "#fffdf6",
          stock: "sugar",
          lift: 3,
          rot: i - 1,
          jmp: 0,
          tin: tEnferme - 0.2 + i * 0.1,
          from: [0, 40, 0],
          snd: i ? false : "pop",
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">même air</text>`,
        });
      },
    );
    sfx(tin + 0.3, "tic", 0.45);
    // le ruban de « peau » déroulé sous chaque forme : des carrés de même taille
    for (let k = 0; k < p.n; k++) {
      const bx = p.x - 150 + k * 76,
        by = SY + 70,
        tk = tMoins - 0.2 + i * 0.12 + k * 0.07,
        quart = i === 1 && k === 4;
      for (const rouge of quart ? [0, 1] : [0])
        P({
          pts: rect(bx, by, quart ? 70 : 72, 60, k + i, 2),
          fill: rouge ? "#d9342b" : "#ffd84a",
          stock: "sugar",
          lift: rouge ? 6 : 4,
          jmp: 0,
          tin: rouge ? tQuart - 0.1 : tk,
          from: rouge ? [0, -90, 20] : [-60, 0, 0],
          snd: rouge ? "pop" : false,
          pivot: [bx + 36, by + 30],
          flow: true,
          anim: rouge
            ? (t) => ({ s: 1 + 0.3 * wob(t, tQuart - 0.05, 3, 4) + 0.06 * Math.sin(t * 8) })
            : undefined,
          extra: (w, h) =>
            `<rect x="${w - 4}" width="4" height="${h}" fill="#5d4a3a" opacity=".35"/>`,
          over: rouge
            ? (w, h) =>
                `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="#fff">+¼</text>`
            : undefined,
        });
    }
    if (i === 0) sfx(tMoins - 0.1, "compteur", 0.35);
  });
  // le mot « peau » à gauche des rubans
  P({
    pts: rect(X - 60, SY + 70, 190, 60),
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    tin: tMoins - 0.3,
    from: [-80, 0, 0],
    snd: false,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">peau :</text>`,
  });
  // la couronne de la boule
  {
    const bx = perso[2].x,
      top = SY - 280;
    P({
      pts: [
        [bx - 70, top + 14],
        [bx - 78, top - 60],
        [bx - 36, top - 22],
        [bx, top - 76],
        [bx + 36, top - 22],
        [bx + 78, top - 60],
        [bx + 70, top + 14],
      ],
      fill: "#ffd84a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tBoule - 0.05,
      from: [0, -260, -30],
      snd: "chime",
      pivot: [bx, top],
      flow: true,
      anim: (t) => ({
        y: -46 * Math.abs(wob(t, tBoule, 2.4, 2.4)) + 10 * wob(t, tBoule + 0.2, 3, 4),
        r: -8 + 4 * Math.sin(t * 2.4),
      }),
      extra: (w, h) =>
        `<circle cx="${w * 0.5}" cy="${h * 0.7}" r="9" fill="#e0457b"/><circle cx="${w * 0.24}" cy="${h * 0.74}" r="7" fill="#2f9fd3"/><circle cx="${w * 0.76}" cy="${h * 0.74}" r="7" fill="#2f9fd3"/>`,
    });
    // la tirelire de la « radine »
    const px = bx + 250,
      py = SY - 70;
    group(
      {
        pivot: [px, SY],
        flow: true,
        show: (t) => t > tRadine - 0.2 && t < tPour + 0.4,
        anim: (t) => ({
          x:
            500 * (1 - EASES.out(lin(t, tRadine - 0.2, tRadine + 0.1))) +
            700 * E(t, tPour - 0.1, tPour + 0.35),
          sy: 1 - 0.15 * wob(t, tRadine + 0.1, 3, 5),
          r: 4 * Math.sin(t * 5),
        }),
      },
      () => {
        for (const d of [-1, 1])
          P({
            pts: rect(px + d * 50 - 14, SY - 30, 28, 30),
            fill: "#e0789a",
            stock: "sugar",
            lift: 2,
            jmp: 0,
          });
        P({
          pts: blob(px, py, 110, 78, 22, 0, 0),
          smooth: true,
          fill: "#ff9db8",
          stock: "sugar",
          lift: 6,
          jmp: 0,
          extra: (w, h) =>
            `<rect x="${w * 0.4}" y="${h * 0.1}" width="${w * 0.2}" height="8" fill="#b3486a"/><circle cx="${w * 0.2}" cy="${h * 0.4}" r="7" fill="${INK}"/>`,
        });
        P({
          pts: oval(px - 104, py + 6, 30, 26, 12),
          smooth: true,
          fill: "#ff7aa0",
          stock: "sugar",
          lift: 7,
          jmp: 0,
          extra: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h / 2}" r="5" fill="#b3486a"/><circle cx="${w * 0.66}" cy="${h / 2}" r="5" fill="#b3486a"/>`,
        });
        P({
          pts: [
            [px - 60, py - 60],
            [px - 40, py - 104],
            [px - 20, py - 66],
          ],
          fill: "#ff7aa0",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        // une pièce qui tombe dedans
        P({
          pts: oval(px, py - 200, 24, 24, 14),
          smooth: true,
          fill: "#ffd84a",
          stock: "sugar",
          lift: 8,
          jmp: 0,
          flow: true,
          show: (t) => modulo(t - tRadine, 0.7) < 0.4,
          anim: (t) => ({ y: 150 * (modulo(t - tRadine, 0.7) / 0.4) ** 2 }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.3}" fill="none" stroke="#c9921c" stroke-width="4"/>`,
        });
      },
    );
    sfx(tRadine + 0.05, "chime", 0.3);
  }
  label(110, 70, "le moins de peau : la boule !", { tin: tBoule - 0.35, tout: tDonc + 0.3 });
  label(110, 70, "le cube : un quart de peau en plus", { tin: tQuart - 0.25, tout: FIN - 0.3 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 700, y: 540, z: 1.5 }],
    [tComme - 0.2, { x: 660, y: 540, z: 1.42 }, "lin"],
    [tComme + 0.4, { x: 1010, y: 560, z: 1.02 }, "io"],
    [Z2 - 0.01, { x: 1040, y: 560, z: 1.08 }, "lin"],
    [Z2, { x: X + 930, y: 560, z: 1.16 }, "hold"],
    [tMoins - 0.3, { x: X + 930, y: 570, z: 1.1 }, "out"],
    [tMoins + 0.4, { x: X + 930, y: 620, z: 1.1 }, "io"],
    [tBoule - 0.2, { x: X + 940, y: 620, z: 1.13 }, "lin"],
    [tBoule + 0.3, { x: X + 1330, y: 500, z: 1.45 }, "io"],
    [tRadine - 0.4, { x: X + 1340, y: 500, z: 1.5 }, "lin"],
    [tRadine + 0.1, { x: X + 1600, y: 500, z: 1.6 }, "io"],
    [tPour - 0.1, { x: X + 1610, y: 500, z: 1.66 }, "lin"],
    [tPour + 0.5, { x: X + 1180, y: 600, z: 1.38 }, "io"],
    [FIN + 0.2, { x: X + 1160, y: 610, z: 1.46 }, "lin"],
  ]);
}
