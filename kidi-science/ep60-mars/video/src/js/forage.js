/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : le robot au travail, de tout près. 1) le bras perce la roche ; 2) la carotte de roche est rangée dans un
//           petit tube (la tête du robot vient regarder) ; 3) la roche aux drôles de taches.
{
  const S = set(
    "F",
    [
      ["far", 0.4, 5],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.FOR1,
    tPerce = cue("d-1", "perce"),
    tRoches = cue("d-1", "roches"),
    tRange = cue("d-1", "range"),
    tEch = cue("d-1", "échantillons"),
    tTubes = cue("d-1", "tubes"),
    tTrouve = cue("d-2", "trouvé"),
    tChose = cue("d-2", "chose"),
    tDes = cue("d-3", "Des"),
    tDroles = cue("d-3", "drôles"),
    tTaches = cue("d-3", "taches"),
    FIN = COUPE.LAB1,
    Z2 = tRange - 0.3, // on passe aux tubes
    Z3 = tDes - 0.25; // puis à la roche tachetée
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const blanc = "#f4f0e4",
    acier = "#4d5157";
  // --- au loin, flou : le ciel de Mars et les falaises (pour les trois endroits du décor) ---
  P({
    layer: "far",
    pts: rect(-800, -600, 6400, 2200),
    fill: "#ecc199",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
    defs: `<linearGradient id="cielF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c6248"/><stop offset=".4" stop-color="#d49a72"/><stop offset=".62" stop-color="#f6dcbd"/><stop offset="1" stop-color="#f6dcbd"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielF)"/>`,
  });
  for (const [x, w, h, c] of [
    [300, 700, 250, "#b8683f"],
    [1350, 520, 190, "#c27245"],
    [2150, 600, 280, "#b8683f"],
    [3000, 640, 220, "#c27245"],
  ])
    P({
      layer: "far",
      pts: [
        [x - w * 0.6, 1000],
        [x - w * 0.5, 620 - h * 0.3],
        [x - w * 0.42, 620 - h],
        [x + w * 0.4, 620 - h * 0.96],
        [x + w * 0.5, 620 - h * 0.3],
        [x + w * 0.62, 1000],
      ],
      fill: c,
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.5,
    });
  // ================= 1) le forage =================
  const GY = 820,
    RX = 980, // là où l'on perce
    RY = 648; // le dessus de la roche
  // le sol
  P({
    pts: crLigne(
      -500,
      2500,
      90,
      (x) => GY - 40 + 12 * Math.sin(x / 210),
      () => 1600,
    ),
    fill: "#c2632e",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gSolF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98148"/><stop offset=".4" stop-color="#bd5e2a"/><stop offset="1" stop-color="#96461a"/></linearGradient>`,
    extra: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gSolF)"/>`;
      for (let i = 0; i < 120; i++)
        d += `<ellipse cx="${f1(rnd(i * 3 + 2) * w)}" cy="${f1(h * rnd(i * 5 + 1) ** 0.7 * 0.6)}" rx="${f1(6 + 14 * rnd(i))}" ry="${f1(4 + 7 * rnd(i + 1))}" fill="${i % 3 ? "#8f421c" : "#e6a56e"}" opacity=".7"/>`;
      return d;
    },
  });
  // le foret (derrière la roche : il s'enfonce dedans) — trois formes de rechange pour le faire tourner
  const tTouche = tPerce - 0.12,
    tSort = tRoches + 0.55,
    enfonce = (t) => 74 * (E(t, tTouche, tRoches + 0.3) - E(t, tSort, tSort + 0.3)),
    leve = (t) => 170 * (1 - E(t, t0 + 0.05, tTouche)) + 150 * E(t, tSort + 0.1, tSort + 0.55),
    tipY = (t) => RY - 4 + enfonce(t) - leve(t),
    tourne = (t) => t > tTouche - 0.25 && t < tSort + 0.25,
    vib = (t) => (t > tTouche && t < tSort ? 2.2 * Math.sin(t * 190) : 0);
  for (let k = 0; k < 3; k++)
    P({
      pts: [
        [RX - 17, RY - 150],
        [RX + 17, RY - 150],
        [RX + 17, RY - 22],
        [RX, RY],
        [RX - 17, RY - 22],
      ],
      fill: "#8b9097",
      stock: "fine",
      lift: 4,
      jmp: 0,
      res: 2,
      flow: true,
      show: (t) => (tourne(t) ? Math.floor(t * 24) % 3 : 0) === k,
      anim: (t) => ({ y: tipY(t) - RY, x: vib(t) }),
      extra: (w, h) =>
        Array.from(
          { length: 8 },
          (_, i) =>
            `<path d="M-4 ${f1(i * 22 - 12 + k * 7.3)}L${w + 4} ${f1(i * 22 + 2 + k * 7.3)}" stroke="#4d5157" stroke-width="7"/>`,
        ).join(""),
    });
  // la roche : une grande dalle à couches, avec le trou du forage
  P({
    pts: [
      [600, GY + 40],
      [640, RY + 30],
      [720, RY - 6],
      [900, RY - 14],
      [1180, RY - 4],
      [1460, RY - 18],
      [1590, RY + 16],
      [1650, GY + 40],
    ],
    fill: "#b8603a",
    stock: "roche",
    lift: 6,
    jmp: 0,
    res: 2,
    extra: (w, h) =>
      `<path d="M0 0H${w}V${h * 0.2}Q${w * 0.5} ${h * 0.12} 0 ${h * 0.24}Z" fill="#dc9468"/>` +
      [0.36, 0.52, 0.7, 0.86]
        .map(
          (k, i) =>
            `<path d="M0 ${h * k}Q${w * 0.3} ${h * (k - 0.05)} ${w * 0.6} ${h * k}T${w} ${h * (k - 0.02)}" stroke="${i % 2 ? "#8f421c" : "#d08a5c"}" stroke-width="${9 + i * 2}" fill="none" opacity=".6"/>`,
        )
        .join("") +
      `<path d="M${w * 0.74} 0L${w * 0.7} ${h}L${w} ${h}V0Z" fill="#5a2410" opacity=".28"/>`,
  });
  ombreSol(1130, GY + 34, 560, 30, { a: 0.5 });
  P({
    pts: oval(RX, RY - 2, 30, 9, 14),
    smooth: true,
    fill: "#4a1f0c",
    stock: "none",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 2,
    show: (t) => t > tTouche + 0.2,
  });
  // la poussière et les éclats du forage
  for (let i = 0; i < 12; i++)
    P({
      pts:
        i % 3
          ? blob(0, 0, 26, 18, 8, i, 0.2)
          : [
              [0, -9],
              [9, 5],
              [-8, 6],
            ],
      smooth: i % 3 > 0,
      fill: i % 3 ? "#f1cfa8" : "#8f421c",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tTouche && t < tSort + 0.5,
      anim: (t) => {
        const u = modulo((t - tTouche) * 1.9 + i / 12, 1),
          a = -Math.PI / 2 + (i - 5.5) * 0.24;
        return {
          x: RX + 170 * Math.cos(a) * u,
          y: RY - 6 + 150 * Math.sin(a) * u + 150 * u * u,
          s: i % 3 ? 0.5 + 1.2 * u : 1,
          r: 400 * u,
          a: (t < tSort ? 0.9 : 0.9 * (1 - lin(t, tSort, tSort + 0.5))) * (1 - u),
        };
      },
    });
  // le robot, à gauche : le coin de son châssis, une grande roue
  ombreSol(240, GY + 20, 420, 36, { a: 0.55 });
  P({
    pts: strip(
      curve(
        [
          [360, GY - 150],
          [280, 470],
          [60, 420],
        ],
        6,
      ),
      46,
    ),
    fill: acier,
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({
    pts: oval(360, GY - 150, 172, 172, 36),
    smooth: true,
    fill: "#3a3b3f",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    extra: (w, h) => {
      const c = w / 2,
        r = 172;
      let d = `<circle cx="${c}" cy="${c}" r="${r * 0.74}" fill="#5d6067"/>`;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * TAU + 0.3;
        d += `<path d="M${c + r * 0.22 * Math.cos(a)} ${c + r * 0.22 * Math.sin(a)}Q${c + r * 0.5 * Math.cos(a + 0.7)} ${c + r * 0.5 * Math.sin(a + 0.7)} ${c + r * 0.72 * Math.cos(a + 0.5)} ${c + r * 0.72 * Math.sin(a + 0.5)}" stroke="#c3c8cd" stroke-width="16" fill="none" stroke-linecap="round"/>`;
      }
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * TAU;
        d += `<path d="M${c + r * 0.82 * Math.cos(a)} ${c + r * 0.82 * Math.sin(a)}L${c + r * Math.cos(a + 0.08)} ${c + r * Math.sin(a + 0.08)}" stroke="#1f2023" stroke-width="12"/>`;
      }
      return (
        d +
        `<circle cx="${c}" cy="${c}" r="${r * 0.24}" fill="#c3c8cd"/><circle cx="${c}" cy="${c}" r="${r * 0.1}" fill="#3a3b3f"/>`
      );
    },
  });
  P({
    pts: rrect(-420, 250, 760, 250, 30),
    fill: blanc,
    stock: "fine",
    lift: 10,
    jmp: 0,
    over: (w, h) =>
      `<rect x="0" y="${h - 50}" width="${w}" height="50" fill="#b9b3a2"/><rect x="${w - 330}" y="44" width="230" height="84" rx="14" fill="#2f6f8f"/><rect x="${w - 312}" y="62" width="74" height="46" rx="8" fill="#bfe3ff"/>` +
      [0, 1, 2]
        .map((i) => `<circle cx="${w - 80 - i * 52}" cy="${h - 96}" r="12" fill="#e2a93b"/>`)
        .join(""),
  });
  // le bras : deux segments articulés, calculés pour que le foret arrive pile au-dessus de la roche
  const SH = [330, 400],
    L1 = 430,
    L2 = 400,
    poignet = (t) => [RX + vib(t), tipY(t) - 236],
    coude = (t) => {
      const [wx, wy] = poignet(t),
        dx = wx - SH[0],
        dy = wy - SH[1],
        d = Math.min(Math.hypot(dx, dy), L1 + L2 - 1),
        a = Math.atan2(dy, dx) - Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
      return [SH[0] + L1 * Math.cos(a), SH[1] + L1 * Math.sin(a)];
    },
    deg = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  P({
    pts: rrect(SH[0] - 20, SH[1] - 28, L2 + 40, 56, 26),
    fill: "#d8d2c2",
    stock: "fine",
    lift: 11,
    jmp: 0,
    pivot: SH,
    flow: true,
    anim: (t) => {
      const e = coude(t);
      return { x: e[0] - SH[0], y: e[1] - SH[1], r: deg(e, poignet(t)) };
    },
    over: (w, h) =>
      `<rect x="${w * 0.3}" y="${h * 0.3}" width="${w * 0.4}" height="${h * 0.4}" rx="8" fill="#b9b3a2"/>`,
  });
  P({
    pts: rrect(SH[0] - 24, SH[1] - 34, L1 + 48, 68, 30),
    fill: blanc,
    stock: "fine",
    lift: 12,
    jmp: 0,
    pivot: SH,
    flow: true,
    anim: (t) => ({ r: deg(SH, coude(t)) }),
    over: (w, h) =>
      `<rect x="${w * 0.24}" y="${h * 0.34}" width="${w * 0.5}" height="${h * 0.32}" rx="8" fill="#d8d2c2"/>`,
  });
  P({
    pts: oval(SH[0], SH[1], 52, 52, 22),
    smooth: true,
    fill: acier,
    stock: "sugar",
    lift: 13,
    jmp: 0,
  });
  P({
    pts: oval(SH[0], SH[1], 20, 20, 14),
    smooth: true,
    fill: "#e2a93b",
    stock: "sugar",
    lift: 14,
    jmp: 0,
  });
  P({
    pts: oval(SH[0], SH[1], 42, 42, 20),
    smooth: true,
    fill: acier,
    stock: "sugar",
    lift: 13,
    jmp: 0,
    flow: true,
    anim: (t) => {
      const e = coude(t);
      return { x: e[0] - SH[0], y: e[1] - SH[1] };
    },
  });
  // la tourelle, au bout du bras : elle tient le foret
  group(
    {
      pivot: [RX, RY - 236],
      flow: true,
      anim: (t) => ({ x: vib(t), y: tipY(t) - RY }),
    },
    () => {
      P({
        pts: rrect(RX - 34, RY - 172, 68, 34, 8),
        fill: acier,
        stock: "sugar",
        lift: 12,
        jmp: 0,
      });
      P({
        pts: rrect(RX - 120, RY - 320, 240, 160, 30),
        fill: blanc,
        stock: "fine",
        lift: 14,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.3}" cy="${h * 0.5}" r="40" fill="#2a2c33"/><circle cx="${w * 0.3}" cy="${h * 0.5}" r="20" fill="#8fd3ff"/><circle cx="${w * 0.26}" cy="${h * 0.44}" r="7" fill="#fff"/><rect x="${w * 0.6}" y="${h * 0.22}" width="${w * 0.26}" height="${h * 0.5}" rx="10" fill="#e2a93b"/><rect x="${w * 0.64}" y="${h * 0.3}" width="${w * 0.18}" height="${h * 0.1}" rx="4" fill="#a9781c"/>`,
      });
      // le voyant : rouge pendant le forage
      P({
        pts: oval(RX + 84, RY - 296, 13, 13, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "none",
        lift: 15,
        jmp: 0,
        flow: true,
        show: (t) => tourne(t) && Math.floor(t * 8) % 2 === 0,
      });
    },
  );
  sfx(tTouche, "perceuse", 0.3);
  sfx(tSort + 0.1, "pop", 0.35);
  // ================= 2) les tubes =================
  const TX = 2600 + 960, // le milieu de la scène des tubes
    TY = 560;
  P({
    pts: rect(TX - 1500, -500, 3000, 2200),
    fill: blanc,
    stock: "fine",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    over: (w, h) => {
      let d = "";
      for (let i = 0; i < 8; i++)
        d += `<path d="M${i * 420 + 60} 0V${h}" stroke="#d8d2c2" stroke-width="8"/>`;
      for (let j = 0; j < 6; j++)
        d += `<path d="M0 ${j * 400 + 130}H${w}" stroke="#d8d2c2" stroke-width="8"/>`;
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 6; j++)
          d += `<circle cx="${i * 420 + 96}" cy="${j * 400 + 166}" r="10" fill="#b9b3a2"/>`;
      return d;
    },
  });
  lueur(TX - 300, TY - 260, 900, 600, "#ffffff", { a: 0.35, res: 0.5 });
  // le porte-tubes
  P({
    pts: rrect(TX - 560, TY + 250, 1120, 110, 30),
    fill: "#2a2c33",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({ pts: rrect(TX - 600, TY + 330, 1200, 60, 20), fill: acier, stock: "sugar", lift: 8, jmp: 0 });
  const tTombe = tRange + 0.25, // la carotte tombe dans le tube
    tDans = tTombe + 0.32,
    tBouchon = tEch + 0.55; // le bouchon se pose
  const tube = (i) => {
    const x = TX - 420 + i * 210,
      plein = i < 2,
      moi = i === 2;
    group(
      {
        pivot: [x, TY + 300],
        flow: true,
        anim: (t) =>
          moi
            ? {
                y: 12 * wob(t, tDans, 4, 7) + 10 * wob(t, tBouchon + 0.12, 4, 7),
                r: 2.5 * wob(t, tDans, 3, 5),
              }
            : { r: 0.8 * Math.sin(t * 1.3 + i) },
      },
      () => {
        // la roche dans le tube (on la voit par la petite fenêtre)
        P({
          pts: rrect(x - 28, TY - 20, 56, 250, 14),
          fill: ["#a8553a", "#8f6a52", "#b8603a", "#3a3b3f", "#3a3b3f"][i],
          stock: "roche",
          lift: 0,
          rim: false,
          jmp: 0,
          res: 2,
          show: (t) => plein || (moi && t >= tDans),
          extra: (w, h) =>
            moi
              ? `<circle cx="${w * 0.4}" cy="${h * 0.3}" r="10" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="4"/><circle cx="${w * 0.6}" cy="${h * 0.6}" r="8" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="4"/>`
              : "",
        });
        P({
          pts: rrect(x - 62, TY - 70, 124, 380, 40),
          fill: "#c9cdd2",
          stock: "fine",
          lift: 9,
          jmp: 0,
          res: 2,
          defs: `<linearGradient id="gTube" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f2"/><stop offset=".5" stop-color="#c9cdd2"/><stop offset="1" stop-color="#8b9097"/></linearGradient>`,
          // la fenêtre : un trou dans le tube
          extra: (w, h) =>
            `<rect width="${w}" height="${h}" fill="url(#gTube)"/><path d="M${w / 2 - 22} ${h * 0.2}h44a12 12 0 0 1 12 12v${h * 0.5}a12 12 0 0 1 -12 12h-44a12 12 0 0 1 -12 -12v${-h * 0.5}a12 12 0 0 1 12 -12z" fill="#1f2023"/>` +
            `<text x="${w / 2}" y="${h * 0.93}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#4d5157">${i + 1}</text>`,
        });
        // la fenêtre laisse voir la roche : on la redessine par-dessus, plus petite
        P({
          pts: rrect(x - 30, TY + 12, 60, 196, 12),
          fill: plein ? ["#a8553a", "#8f6a52"][i] : "#b8603a",
          stock: "roche",
          lift: 0,
          rim: false,
          jmp: 0,
          res: 2,
          show: (t) => plein || (moi && t >= tDans),
          extra: (w, h) =>
            moi
              ? `<circle cx="${w * 0.4}" cy="${h * 0.3}" r="11" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="5"/><circle cx="${w * 0.62}" cy="${h * 0.62}" r="9" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="5"/><circle cx="${w * 0.3}" cy="${h * 0.8}" r="7" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="4"/>`
              : `<path d="M0 ${h * 0.4}L${w} ${h * 0.3}M0 ${h * 0.7}L${w} ${h * 0.62}" stroke="#5a2410" stroke-width="6" opacity=".4"/>`,
        });
        // le bouchon doré
        P({
          pts: rrect(x - 70, TY - 104, 140, 50, 16),
          fill: "#e2a93b",
          stock: "sugar",
          lift: 11,
          jmp: 0,
          res: 2,
          flow: true,
          show: (t) => plein || (moi && t > tBouchon - 0.35),
          anim: (t) =>
            moi
              ? {
                  y: -260 * (1 - EASES.in(lin(t, tBouchon - 0.35, tBouchon + 0.1))),
                  r: -30 * (1 - lin(t, tBouchon - 0.35, tBouchon + 0.1)),
                }
              : null,
          over: (w, h) =>
            `<rect x="10" y="${h * 0.3}" width="${w - 20}" height="8" rx="4" fill="#a9781c"/>`,
        });
        // le voyant vert
        P({
          pts: oval(x, TY + 356, 12, 12, 12),
          smooth: true,
          fill: "#3a9d6e",
          stock: "none",
          lift: 12,
          jmp: 0,
          show: (t) => plein || (moi && t > tBouchon + 0.12),
        });
      },
    );
  };
  for (let i = 0; i < 5; i++) tube(i);
  // la carotte de roche : elle descend de la tourelle et tombe dans le tube numéro 3
  {
    const x = TX,
      y0 = TY - 430;
    P({
      pts: rrect(x - 130, y0 - 170, 260, 150, 28),
      fill: blanc,
      stock: "fine",
      lift: 14,
      jmp: 0,
      flow: true,
      show: (t) => t < tBouchon - 0.3,
      anim: (t) => ({
        y: -40 * E(t, tDans, tDans + 0.4) - 300 * E(t, tBouchon - 0.75, tBouchon - 0.35),
        x: 6 * Math.sin(t * 3),
      }),
      over: (w, h) =>
        `<circle cx="${w * 0.28}" cy="${h * 0.5}" r="36" fill="#2a2c33"/><circle cx="${w * 0.28}" cy="${h * 0.5}" r="18" fill="#8fd3ff"/><rect x="${w * 0.6}" y="${h * 0.24}" width="${w * 0.26}" height="${h * 0.5}" rx="10" fill="#e2a93b"/>`,
    });
    P({
      pts: rrect(x - 26, y0 - 20, 52, 190, 12),
      fill: "#b8603a",
      stock: "roche",
      lift: 10,
      jmp: 0,
      res: 2,
      flow: true,
      show: (t) => t < tDans,
      anim: (t) => ({
        y: 500 * EASES.in(lin(t, tTombe, tDans)),
        x: 6 * Math.sin(t * 3) * (1 - lin(t, tTombe, tDans)),
      }),
      extra: (w, h) =>
        `<circle cx="${w * 0.4}" cy="${h * 0.3}" r="10" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="5"/><circle cx="${w * 0.62}" cy="${h * 0.62}" r="8" fill="#f1e0c8" stroke="#3a2a2a" stroke-width="5"/>`,
    });
    sfx(tDans, "pop-gros", 0.35);
    sfx(tBouchon + 0.1, "tic", 0.6);
    sfx(tBouchon + 0.15, "chime", 0.3);
  }
  // la tête du robot vient regarder (« il a trouvé quelque chose ? »)
  {
    const hx = TX + 640,
      hy = TY - 170,
      tVient = lineEnd("d-1") + 0.05;
    group(
      {
        pivot: [hx + 200, hy - 200],
        flow: true,
        show: (t) => t > tVient - 0.05,
        anim: (t) => ({
          x: 700 * (1 - EASES.back(lin(t, tVient, tVient + 0.45))),
          y: -260 * (1 - EASES.out(lin(t, tVient, tVient + 0.45))),
          r:
            14 * (1 - E(t, tVient, tVient + 0.5)) -
            9 * bump(t, tTrouve - 0.2, tDes) +
            4 * Math.sin(t * 2.2),
        }),
      },
      () => {
        P({
          pts: rrect(hx + 150, hy - 60, 90, 700, 20),
          fill: "#c9c3b2",
          stock: "fine",
          lift: 8,
          jmp: 0,
        });
        P({
          pts: rrect(hx - 190, hy - 150, 470, 270, 50),
          fill: blanc,
          stock: "fine",
          lift: 12,
          jmp: 0,
          over: (w, h) =>
            `<rect x="34" y="34" width="${w - 68}" height="${h - 68}" rx="36" fill="#2a2c33"/><circle cx="${w * 0.32}" cy="${h / 2}" r="66" fill="#fdfcf6"/><circle cx="${w * 0.69}" cy="${h / 2}" r="66" fill="#fdfcf6"/>`,
        });
        const regard = (t) => (t < tChose - 0.1 ? [-22, 16] : [-6 + 4 * Math.sin(t * 3), 2]),
          cligne = (t) =>
            (t > tChose - 0.12 && t < tChose + 0.02) || (t > tChose + 0.5 && t < tChose + 0.62);
        for (const k of [0.32, 0.69]) {
          P({
            pts: oval(hx - 190 + 470 * k, hy - 15, 33, 33, 18),
            smooth: true,
            fill: "#1c1d22",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            flow: true,
            show: (t) => !cligne(t),
            anim: (t) => ({ x: regard(t)[0], y: regard(t)[1] }),
            over: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="10" fill="#fff"/>`,
          });
          P({
            pts: rrect(hx - 190 + 470 * k - 62, hy - 26, 124, 22, 10),
            fill: "#2a2c33",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
            show: cligne,
          });
        }
        P({
          pts: rrect(hx - 206, hy - 178, 502, 46, 20),
          fill: "#d8d2c2",
          stock: "fine",
          lift: 14,
          jmp: 0,
        });
      },
    );
    sfx(tVient, "whoosh", 0.3);
    sfx(tVient + 0.35, "robot", 0.5);
  }
  // ================= 3) la roche aux drôles de taches =================
  const QX = 5400 + 960,
    QY = 540;
  P({
    pts: rect(QX - 1500, QY - 1000, 3000, 2000),
    fill: "#b0563a",
    stock: "roche",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.75,
    defs: `<radialGradient id="gRoc" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#c4683f"/><stop offset="1" stop-color="#8f3f26"/></radialGradient>`,
    over: (w, h) => {
      let d = `<rect width="${w}" height="${h}" fill="url(#gRoc)"/>`;
      for (let i = 0; i < 300; i++)
        d += `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(2 + 5 * rnd(i))}" fill="${i % 4 ? "#7a321c" : "#d98a62"}" opacity=".6"/>`;
      // les grains noirs, comme des graines de pavot
      for (let i = 0; i < 90; i++)
        d += `<circle cx="${f1(rnd(i * 5 + 3) * w)}" cy="${f1(rnd(i * 11 + 4) * h)}" r="${f1(3 + 3 * rnd(i))}" fill="#2a1a16"/>`;
      return d;
    },
  });
  // deux veines blanches, en travers
  for (const [y, a] of [
    [-330, 5],
    [370, -4],
  ])
    P({
      pts: crLigne(
        QX - 1500,
        QX + 1500,
        90,
        (x) => QY + y + 16 * Math.sin(x / 140) + (x - QX) * 0.04 * a,
        (x) => QY + y + 100 + 22 * Math.sin(x / 170 + 1) + (x - QX) * 0.04 * a,
      ),
      smooth: true,
      fill: "#f3ead8",
      stock: "roche",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
    });
  // les taches « léopard » : claires au milieu, cernées de sombre
  const TACHES = [
    [-420, -90, 62],
    [-250, 90, 44],
    [-120, -120, 70],
    [40, 70, 52],
    [190, -60, 46],
    [330, 110, 66],
    [470, -110, 50],
    [-560, 130, 40],
    [600, 60, 36],
    [-20, -230, 34],
    [250, 250, 38],
    [-330, 250, 46],
  ];
  TACHES.forEach(([dx, dy, r], i) => {
    const tk = tDroles - 0.35 + i * 0.09;
    P({
      pts: blob(QX + dx, QY + dy, r, r * 0.82, 10, i * 3, 0.14),
      smooth: true,
      fill: "#f1e0c8",
      stock: "roche",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 2,
      flow: true,
      anim: (t) => ({ s: 1 + 0.28 * wob(t, tk, 3.4, 6) }),
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.47}" ry="${h * 0.47}" fill="none" stroke="#2f1f1c" stroke-width="${Math.max(7, r * 0.2)}"/><ellipse cx="${w * 0.44}" cy="${h * 0.42}" rx="${w * 0.2}" ry="${h * 0.16}" fill="#fff8ea" opacity=".7"/>`,
    });
    if (i % 3 === 0) sfx(tk, "pop", 0.3);
  });
  // la lumière de la caméra du robot, qui balaie la roche
  lueur(QX, QY, 420, 420, "#fff6dc", {
    a: 0.4,
    mid: 0.5,
    flow: true,
    anim: (t) => ({ x: -520 + 520 * (t - Z3) + 60 * Math.sin(t * 3), y: 50 * Math.sin(t * 1.7) }),
  });
  label(110, 70, "des échantillons, dans des tubes", {
    tin: tEch - 0.15,
    tout: lineEnd("d-1") + 0.25,
  });
  label(110, 70, "de drôles de taches", { tin: tDroles - 0.1, tout: FIN - 0.25 });
  S.cam = camKeys([
    [t0 - 0.2, { x: 960, y: 500, z: 1.0 }],
    [tPerce, { x: 990, y: 520, z: 1.12 }, "out"],
    [Z2 - 0.01, { x: 1020, y: 560, z: 1.42 }, "lin"],
    [Z2, { x: TX - 60, y: TY - 120, z: 0.94 }, "hold"],
    [tEch, { x: TX - 20, y: TY - 30, z: 1.0 }, "out"],
    [tTubes + 0.3, { x: TX, y: TY + 40, z: 1.24 }, "io"],
    [lineEnd("d-1") + 0.3, { x: TX + 10, y: TY + 40, z: 1.26 }, "lin"],
    [tTrouve, { x: TX + 300, y: TY - 80, z: 1.0 }, "io"],
    [Z3 - 0.01, { x: TX + 330, y: TY - 90, z: 1.06 }, "lin"],
    [Z3, { x: QX - 140, y: QY, z: 1.0 }, "hold"],
    [tTaches + 0.2, { x: QX + 40, y: QY - 10, z: 1.2 }, "io"],
    [FIN + 0.2, { x: QX + 90, y: QY - 10, z: 1.3 }, "lin"],
  ]);
  S.jump = jumpAt([
    [tDans, 0.35],
    [tBouchon + 0.1, 0.4],
  ]);
  S.ones = (t) =>
    t < tSort + 0.6 ||
    (t > tTombe - 0.1 && t < tBouchon + 0.5) ||
    (t > lineEnd("d-1") && t < lineEnd("d-1") + 0.6) ||
    (t > tDroles - 0.4 && t < tDroles + 1.4);
}
