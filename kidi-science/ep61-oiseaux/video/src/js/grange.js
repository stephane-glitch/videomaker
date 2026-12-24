/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor H : la grange, au printemps. L'hirondelle rentre par la grande porte et retrouve son nid de l'année d'avant,
//           collé sous la poutre. Une maison d'été, une maison d'hiver : la belle vie.
{
  const S = set(
    "H",
    [
      ["out", 0.5],
      ["world", 1],
      ["front", 1.3, 5],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.GRA1,
    tRetrouve = cue("f-2", "retrouve"),
    tNid = cue("f-2", "nid"),
    tAnnee = cue("f-2", "l'année"),
    tEte = cue("z-1", "d'été"),
    tHiver = cue("z-1", "d'hiver"),
    tBelle = cue("z-1", "belle"),
    FIN = COUPE.FIL2;
  const NX = 1210,
    NY = 330, // le bord du nid
    tLand = tRetrouve + 0.25;
  // ===== dehors, par la grande porte : le printemps =====
  P({
    layer: "out",
    pts: rect(-600, -300, 2200, 1700),
    fill: "#9fd8f4",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
  });
  P({
    layer: "out",
    pts: oval(520, 330, 70, 70, 26),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  lueur(520, 330, 380, 380, "#fff6c0", { layer: "out", a: 0.7 });
  for (let i = 0; i < 3; i++)
    cloud(-200, 240 + i * 90, 110 + i * 30, {
      layer: "out",
      seed: i + 2,
      jmp: 0,
      anim: (t) => ({ x: modulo((t - t0) * (26 + i * 10) + i * 420, 1500) }),
    });
  P({
    layer: "out",
    pts: [
      [-600, 1400],
      [-600, 700],
      [-100, 640],
      [400, 690],
      [900, 630],
      [1500, 700],
      [1500, 1400],
    ],
    smooth: true,
    fill: "#8fcf6a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.75,
  });
  // le pommier en fleurs
  P({
    layer: "out",
    pts: strip(
      curve(
        [
          [300, 780],
          [310, 640],
          [290, 540],
        ],
        5,
      ),
      44,
      26,
    ),
    fill: "#7a5236",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  [
    [290, 470, 150, "#f7c6d9"],
    [190, 530, 100, "#fbd9e6"],
    [400, 520, 110, "#f4b4cc"],
  ].forEach(([x, y, r, c], i) =>
    P({
      layer: "out",
      pts: blob(x, y, r, r * 0.8, 13, i + 3, 0.2),
      smooth: true,
      fill: c,
      stock: "coton",
      lift: 4,
      jmp: 0,
      pivot: [x, y + r],
      flow: true,
      anim: (t) => ({ r: 1.6 * Math.sin(t * 1.8 + i) }),
      extra: (w, h) =>
        Array.from(
          { length: 14 },
          (_, k) =>
            `<circle cx="${f1(rnd(k * 3 + i) * w)}" cy="${f1(rnd(k * 7 + i) * h)}" r="9" fill="#fff" opacity=".8"/>`,
        ).join(""),
    }),
  );
  // des fleurs dans l'herbe
  for (let i = 0; i < 12; i++) {
    const x = -60 + i * 78,
      y = 760 + ((i * 53) % 90);
    P({
      layer: "out",
      pts: starPts(x, y, 15, 7, 6, i),
      fill: ["#fff", "#ffd84a", "#ff8fb0"][i % 3],
      stock: "none",
      lift: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 2.4 + i) }),
    });
  }
  // ===== la grange =====
  // le mur du fond en planches, percé de la grande porte (x 120..640, y 250..960)
  const DX0 = 120,
    DX1 = 640,
    DY0 = 250,
    GY = 960;
  const planches = (x, y, w, h, seed) =>
    P({
      pts: rect(x, y, w, h, seed, 3),
      fill: "#6a452c",
      stock: "board",
      lift: 0,
      pad: 0,
      jmp: 0,
      res: 0.75,
      extra: (W, H) => {
        let s = "";
        for (let u = 0; u < W; u += 112)
          s += `<rect x="${u}" y="0" width="7" height="${H}" fill="#4e3423" opacity=".7"/><rect x="${u + 40 + ((u * 7) % 50)}" y="${(u * 13) % H}" width="4" height="70" fill="#5f4028" opacity=".5"/>`;
        return s;
      },
    });
  planches(-700, -500, DX0 + 700, 1700, 1);
  planches(DX0 - 4, -500, DX1 - DX0 + 8, DY0 + 500, 2);
  planches(DX1, -500, 2200, 1700, 3);
  // le cadre de la porte
  for (const [x, y, w, h] of [
    [DX0 - 30, DY0 - 30, 34, GY - DY0 + 30],
    [DX1 - 4, DY0 - 30, 34, GY - DY0 + 30],
    [DX0 - 30, DY0 - 34, DX1 - DX0 + 60, 36],
  ])
    P({ pts: rect(x, y, w, h, x, 2), fill: "#5a3c26", stock: "board", lift: 6, jmp: 0 });
  // le battant ouvert, plaqué contre le mur
  P({
    pts: rect(DX1 + 40, DY0, 250, GY - DY0, 4, 3),
    fill: "#a9763f",
    stock: "kraft",
    lift: 9,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M10 10L${w - 10} ${h - 10}M${w - 10} 10L10 ${h - 10}" stroke="#5a3c26" stroke-width="22"/><rect x="0" y="0" width="${w}" height="20" fill="#5a3c26"/><rect x="0" y="${h - 20}" width="${w}" height="20" fill="#5a3c26"/>`,
  });
  // le sol de terre battue et la lumière qui entre
  P({
    pts: rect(-700, GY, 3600, 500, 2, 3),
    fill: "#b08a56",
    stock: "kraft",
    lift: 6,
    pad: 0,
    jmp: 0,
    res: 0.75,
  });
  P({
    pts: [
      [DX0, GY],
      [DX1, GY],
      [DX1 + 520, GY + 300],
      [DX0 + 160, GY + 300],
    ],
    fill: "#ffe9a0",
    stock: "none",
    alpha: 0.5,
    lift: 0,
    rim: false,
    jmp: 0,
  });
  lueur(DX1 + 60, 620, 760, 660, "#fff0b0", { a: 0.6 });
  lueur(1900, 380, 1100, 900, "#2a180c", { a: 0.5, blend: "multiply" });
  lueur(-300, 300, 520, 900, "#2a180c", { a: 0.45, blend: "multiply" });
  // les poussières qui dansent dans la lumière
  for (let i = 0; i < 16; i++) {
    const x = DX0 + 60 + ((i * 97) % 760),
      y = 330 + ((i * 59) % 560);
    P({
      pts: oval(x, y, 4, 4, 8),
      smooth: true,
      fill: "#fff6d0",
      stock: "none",
      alpha: 0.85,
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x: 30 * Math.sin(t * 0.7 + i),
        y: -modulo(t * (14 + (i % 5) * 5) + i * 40, 240) + 120,
        s: 0.7 + 0.5 * Math.sin(t * 2 + i),
      }),
    });
  }
  // la grande poutre, le poteau, la jambe de force
  const PX = 1330; // le poteau
  P({ pts: rect(PX, 170, 96, GY - 160, 3, 3), fill: "#5a3c26", stock: "board", lift: 9, jmp: 0 });
  P({
    pts: [
      [PX + 96, 420],
      [PX + 130, 420],
      [PX + 420, 190],
      [PX + 380, 180],
    ],
    fill: "#5a3c26",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: rect(-700, 80, 3600, 110, 5, 4),
    fill: "#4e3423",
    stock: "board",
    lift: 12,
    jmp: 0,
    res: 1,
    extra: (w, h) => `<rect y="${h - 16}" width="${w}" height="16" fill="#3a2618" opacity=".6"/>`,
  });
  // la lanterne pendue à la poutre
  {
    const x = 1720,
      y = 190;
    lueur(x, y + 150, 260, 260, "#ffd07a", { a: 0.6 });
    group({ pivot: [x, y], flow: true, anim: (t) => ({ r: 3 * Math.sin(t * 1.6) }) }, () => {
      P({ pts: rect(x - 2, y, 4, 96), fill: "#2a2320", stock: "none", lift: 1, jmp: 0 });
      P({
        pts: [
          [x - 34, y + 96],
          [x + 34, y + 96],
          [x + 44, y + 200],
          [x - 44, y + 200],
        ],
        fill: "#ffe08a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="${w * 0.46}" width="${w * 0.08}" height="${h}" fill="#2a2320"/><path d="M${w * 0.5} ${h * 0.84}q-16 -30 0 -52q16 22 0 52Z" fill="#ff9d3c"/>`,
      });
      P({
        pts: rect(x - 46, y + 84, 92, 16, 2, 2),
        fill: "#2a2320",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: rect(x - 50, y + 196, 100, 16, 2, 2),
        fill: "#2a2320",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
    });
  }
  // les bottes de paille, la fourche
  {
    const botte = (x, y, w, h, seed) =>
      P({
        pts: rect(x, y, w, h, seed, 5),
        fill: "#e6bf52",
        stock: "kraft",
        lift: 7,
        jmp: 0,
        extra: (W, H) =>
          Array.from(
            { length: 26 },
            (_, i) =>
              `<rect x="${f1(rnd(i * 3 + seed) * W)}" y="${f1(rnd(i * 5 + seed) * H)}" width="${f1(30 + rnd(i) * 50)}" height="4" fill="${i % 2 ? "#c99a34" : "#f6dc82"}"/>`,
          ).join("") +
          `<rect x="${W * 0.24}" width="9" height="${H}" fill="#b5502c"/><rect x="${W * 0.72}" width="9" height="${H}" fill="#b5502c"/>`,
      });
    botte(1500, 790, 330, 176, 2);
    botte(1800, 800, 330, 166, 5);
    botte(1640, 630, 330, 170, 8);
    P({
      pts: strip(
        [
          [1990, 960],
          [1930, 480],
        ],
        14,
      ),
      fill: "#9a6a3a",
      stock: "kraft",
      lift: 6,
      jmp: 0,
    });
    for (const d of [-26, 0, 26])
      P({
        pts: strip(
          curve(
            [
              [1932, 490],
              [1928 + d, 450],
              [1920 + d * 1.3, 380],
            ],
            4,
          ),
          8,
          4,
        ),
        fill: "#8a94a6",
        stock: "none",
        lift: 5,
        jmp: 0,
      });
  }
  // ===== le nid, collé sous la poutre contre le poteau =====
  // l'hirondelle qui arrive par la porte
  {
    const VOL = curve(
      [
        [330, 560],
        [520, 470],
        [760, 560],
        [980, 470],
        [NX - 60, NY - 150],
        [NX - 6, NY - 66],
      ],
      10,
    );
    const u = (t) => E(t, t0 + 0.1, tLand);
    oiseauVol(0, 0, {
      s: 0.62,
      gorge: "#b5502c",
      queue: "fourche",
      bat: (t) => t * 6,
      show: (t) => t < tLand,
      anim: (t) => {
        const [x, y, a] = along(VOL, u(t));
        return { x, y, r: clamp(a, -40, 40), s: 0.7 + 0.45 * u(t) };
      },
    });
    sfx(t0 + 0.15, "whoosh", 0.3);
  }
  // la photo de famille de l'an dernier, punaisée au poteau
  group(
    {
      pivot: [PX + 48, NY + 150],
      flow: true,
      anim: (t) => ({
        r: 4 + 7 * wob(t, tLand, 2.4, 3) + 9 * wob(t, tAnnee - 0.2, 3, 4),
        s: 1 + 0.12 * wob(t, tAnnee - 0.2, 3, 5),
      }),
    },
    () => {
      P({
        pts: rect(PX - 12, NY + 150, 120, 104, 3, 2),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<rect x="9" y="9" width="${w - 18}" height="${h - 30}" fill="#bfe1f2"/><path d="M${w * 0.2} ${h * 0.66}Q${w * 0.5} ${h * 0.98} ${w * 0.8} ${h * 0.66}Z" fill="#8a6a50"/>` +
          [0.34, 0.5, 0.66]
            .map(
              (u) =>
                `<circle cx="${w * u}" cy="${h * 0.56}" r="12" fill="#27345e"/><path d="M${w * u - 8} ${h * 0.56}L${w * u} ${h * 0.44}L${w * u + 8} ${h * 0.56}Z" fill="#ffd84a"/>`,
            )
            .join(""),
      });
      P({
        pts: oval(PX + 48, NY + 156, 8, 8, 10),
        smooth: true,
        fill: "#d9342b",
        stock: "none",
        lift: 3,
        jmp: 0,
      });
    },
  );
  // l'hirondelle posée dans son nid
  const HX = NX + 4,
    HY = NY + 44;
  hirondelle(HX, HY, {
    s: 0.92,
    vers: -1,
    show: (t) => t >= tLand,
    tete: (t) => 5 * Math.sin(t * 2.1) * (1 - E(t, tBelle - 0.3, tBelle - 0.1)),
    aile: (t) =>
      0.5 * Math.max(0, Math.sin((t - tLand) * 9)) * (1 - E(t, tLand + 0.2, tLand + 0.9)),
    cligne: (t) => modulo(t, 2.1) < 0.12 || t > tBelle + 0.05,
    anim: (t) => ({
      sy: 1 - 0.16 * wob(t, tLand, 3, 5) + 0.014 * Math.sin(t * 2.6),
      sx: 1 + 0.12 * wob(t, tLand, 3, 5),
    }),
  });
  // les lunettes de soleil (de profil : un verre, une branche) : « la belle vie ! »
  {
    const ex = HX - 27 * 0.92,
      ey = HY - 136 * 0.92,
      g = { jmp: 0, tin: tBelle - 0.05, from: [0, -90, -30] };
    P({
      ...g,
      pts: strip(
        [
          [ex + 10, ey - 5],
          [ex + 52, ey - 9],
        ],
        5,
      ),
      fill: "#1d1d24",
      stock: "none",
      lift: 1,
      snd: false,
    });
    P({
      ...g,
      pts: [
        [ex - 19, ey - 13],
        [ex + 15, ey - 13],
        [ex + 13, ey + 7],
        [ex + 2, ey + 13],
        [ex - 15, ey + 9],
      ],
      smooth: true,
      fill: "#1d1d24",
      stock: "sugar",
      lift: 3,
      snd: "pop",
      extra: (w, h) =>
        `<path d="M${w * 0.24} ${h * 0.3}L${w * 0.5} ${h * 0.62}" stroke="#fff" stroke-width="3.5" opacity=".7"/>`,
    });
    // le petit parasol en papier planté dans le nid
    const ux = NX + 78,
      uy = NY - 96;
    group(
      {
        pivot: [ux, NY + 10],
        flow: true,
        anim: (t) => ({ r: 14 + 10 * wob(t, tBelle + 0.2, 2.6, 4) + 2 * Math.sin(t * 2) }),
      },
      () => {
        P({
          pts: rect(ux - 2.5, uy, 5, 110),
          fill: "#e9dcc4",
          stock: "none",
          lift: 1,
          jmp: 0,
          tin: tBelle + 0.15,
          from: [0, 80, 0],
          snd: false,
        });
        P({
          pts: [
            [ux - 58, uy + 16],
            [ux, uy - 22],
            [ux + 58, uy + 16],
          ],
          fill: "#ff6f7d",
          stock: "sugar",
          lift: 4,
          jmp: 0,
          tin: tBelle + 0.15,
          from: [0, 80, 0],
          snd: "pop",
          extra: (w, h) =>
            `<path d="M${w * 0.5} 0L${w * 0.3} ${h}H${w * 0.42}Z" fill="#fff6e0"/><path d="M${w * 0.5} 0L${w * 0.58} ${h}H${w * 0.7}Z" fill="#fff6e0"/>`,
        });
      },
    );
  }
  // le nid de boue : une demi-coupe faite de petites boulettes
  P({
    pts: [
      [NX - 120, NY],
      [NX + 124, NY],
      [NX + 124, NY + 60],
      [NX + 70, NY + 124],
      [NX - 30, NY + 126],
      [NX - 100, NY + 70],
    ],
    smooth: true,
    fill: "#8a6a50",
    stock: "roche",
    lift: 9,
    jmp: 0,
    pivot: [NX, NY + 60],
    flow: true,
    anim: (t) => ({ sy: 1 + 0.05 * wob(t, tLand, 3, 5) }),
    art: Array.from({ length: 40 }, (_, i) => {
      const x = NX - 110 + ((i * 47) % 230),
        y = NY + 10 + ((i * 31) % 110);
      return `<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="${i % 3 ? "#7a5c44" : "#a08268"}"/>`;
    }).join(""),
  });
  // des brins de paille qui dépassent
  for (const [dx, a] of [
    [-104, -150],
    [-70, -120],
    [96, -40],
    [60, -70],
  ])
    P({
      pts: strip(
        [
          [NX + dx, NY + 8],
          [
            NX + dx + 50 * Math.cos((a * Math.PI) / 180),
            NY + 8 + 50 * Math.sin((a * Math.PI) / 180),
          ],
        ],
        5,
      ),
      fill: "#e6bf52",
      stock: "none",
      lift: 2,
      jmp: 0,
    });
  // la toile d'araignée de l'hiver, qui tombe quand elle se pose
  P({
    pts: [
      [NX - 150, 190],
      [NX - 20, 190],
      [NX - 130, NY + 20],
    ],
    fill: "none",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    pivot: [NX - 150, 190],
    flow: true,
    show: (t) => t < tLand + 1.3,
    anim: (t) => {
      const k = E(t, tLand + 0.1, tLand + 1.2);
      return { y: 900 * k * k, r: -50 * k, x: -80 * k };
    },
    over: (w, h) =>
      `<path d="M0 0L${w} 0M0 0L${w * 0.16} ${h}M0 0L${w * 0.66} ${h * 0.5}M${w * 0.3} 0Q${w * 0.3} ${h * 0.3} ${w * 0.05} ${h * 0.34}M${w * 0.6} 0Q${w * 0.56} ${h * 0.56} ${w * 0.1} ${h * 0.66}" stroke="#fff" stroke-width="3.5" fill="none" opacity=".85"/>`,
  });
  // la poussière soulevée à l'atterrissage
  for (let i = 0; i < 6; i++) {
    const a = (-170 + i * 32) * (Math.PI / 180);
    P({
      pts: blob(NX, NY - 10, 26, 20, 9, i + 2, 0.2),
      smooth: true,
      fill: "#e9dcc4",
      stock: "none",
      alpha: 0.8,
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => t > tLand && t < tLand + 0.5,
      anim: (t) => {
        const k = lin(t, tLand, tLand + 0.5);
        return {
          x: 190 * Math.cos(a) * Math.sqrt(k),
          y: 60 + 50 * Math.sin(a) * k,
          s: 0.35 + 0.75 * Math.sin(Math.PI * k),
        };
      },
    });
  }
  sfx(tLand, "pop", 0.4);
  sfx(tLand + 0.3, "hirondelles", 0.4);
  // un petit cœur
  P({
    pts: [
      [NX - 150, NY - 150],
      [NX - 176, NY - 184],
      [NX - 150, NY - 196],
      [NX - 150, NY - 196],
      [NX - 124, NY - 184],
    ],
    smooth: true,
    fill: "#ff6f7d",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    tin: tNid - 0.1,
    tout: tEte - 0.5,
    from: [0, 60, -20],
    to: [0, -90, 20],
    snd: false,
    pivot: [NX - 150, NY - 170],
    flow: true,
    anim: (t) => ({ s: 1.3 + 0.25 * Math.sin(t * 9), x: -70, y: 90 - 40 * lin(t, tNid, tEte) }),
  });
  // ===== deux cartes postales punaisées : la maison d'été, la maison d'hiver =====
  const carte = (x, y, rot, tin, titre, fond, dessin) =>
    group(
      {
        pivot: [x + 150, y],
        flow: true,
        anim: (t) => ({ r: rot + 9 * wob(t, tin, 2.6, 4), s: 1 + 0.12 * wob(t, tin, 3, 5) }),
      },
      () => {
        P({
          pts: rect(x, y, 300, 250, x, 3),
          fill: "#fffdf6",
          stock: "sugar",
          lift: 8,
          jmp: 0,
          tin,
          from: [0, 120, 16],
          snd: "pop",
          over: (w, h) =>
            `<rect x="14" y="14" width="${w - 28}" height="${h - 84}" fill="${fond}"/>${dessin(w, h)}<text x="${w / 2}" y="${h - 22}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">${titre}</text>`,
        });
        P({
          pts: oval(x + 150, y + 10, 10, 10, 10),
          smooth: true,
          fill: "#d9342b",
          stock: "none",
          lift: 3,
          jmp: 0,
          tin: tin + 0.05,
          from: [0, 120, 16],
          snd: false,
        });
      },
    );
  carte(
    500,
    330,
    -5,
    tEte - 0.25,
    "ÉTÉ",
    "#bfe6f6",
    (w, h) =>
      `<rect x="14" y="${h * 0.48}" width="${w - 28}" height="${h * 0.19}" fill="#8fcf6a"/><rect x="${w * 0.3}" y="${h * 0.3}" width="${w * 0.4}" height="${h * 0.3}" fill="#b5502c"/><path d="M${w * 0.24} ${h * 0.32}L${w * 0.5} ${h * 0.12}L${w * 0.76} ${h * 0.32}Z" fill="#7a5236"/><rect x="${w * 0.44}" y="${h * 0.42}" width="${w * 0.12}" height="${h * 0.18}" fill="#4e3423"/><circle cx="${w * 0.84}" cy="${h * 0.18}" r="18" fill="#ffd84a"/>`,
  );
  carte(
    820,
    350,
    4,
    tHiver - 0.25,
    "HIVER",
    "#ffd9a0",
    (w, h) =>
      `<rect x="14" y="${h * 0.5}" width="${w - 28}" height="${h * 0.17}" fill="#e0b060"/><rect x="${w * 0.47}" y="${h * 0.3}" width="${w * 0.05}" height="${h * 0.26}" fill="#5a3c26"/><path d="M${w * 0.22} ${h * 0.34}Q${w * 0.5} ${h * 0.1} ${w * 0.78} ${h * 0.34}Q${w * 0.5} ${h * 0.26} ${w * 0.22} ${h * 0.34}Z" fill="#5a8a3a"/><circle cx="${w * 0.2}" cy="${h * 0.18}" r="20" fill="#ff8a3c"/>`,
  );
  label(110, 70, "le même nid que l'an dernier !", { tin: tNid - 0.5, tout: tEte - 0.6 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 640, y: 560, z: 1.12 }],
    [tLand - 0.1, { x: 1040, y: 430, z: 1.45 }, "io"],
    [tLand + 0.4, { x: 1120, y: 400, z: 1.62 }, "out"],
    [tEte - 0.55, { x: 1130, y: 395, z: 1.68 }, "lin"],
    [tEte + 0.1, { x: 940, y: 420, z: 1.42 }, "io"],
    [tBelle - 0.25, { x: 930, y: 420, z: 1.46 }, "lin"],
    [tBelle + 0.3, { x: 1130, y: 330, z: 2.1 }, "io"],
    [FIN + 0.2, { x: 1140, y: 325, z: 2.2 }, "lin"],
  ]);
}
