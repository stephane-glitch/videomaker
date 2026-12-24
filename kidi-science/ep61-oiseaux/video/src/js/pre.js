/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor P : le pré. En été, l'air est plein d'insectes : c'est le garde-manger de l'hirondelle, qui les gobe en plein vol.
//           L'hiver arrive (neige, arbre nu, mare gelée) : les insectes disparaissent un à un. Au printemps, tout revient.
// Décor N : la savane, en Afrique : des insectes tout l'hiver.
// un moucheron : un point sombre et deux petites ailes ; il zigzague autour de (x, y)
function moucheron(x, y, i, o = {}) {
  const b = { layer: o.layer, jmp: 0, res: 2 },
    vole = (t) => ({
      x: 26 * Math.sin(t * (2.1 + (i % 5) * 0.4) + i * 1.7) + 12 * Math.sin(t * 7.3 + i),
      y: 20 * Math.cos(t * (1.7 + (i % 4) * 0.5) + i * 2.3) + 9 * Math.sin(t * 6.1 + i * 3),
    });
  return group(
    {
      pivot: [x, y],
      flow: true,
      show: o.show,
      anim: (t) => ({ ...vole(t), ...(o.anim ? o.anim(t) : {}) }),
    },
    () => {
      for (const d of [-1, 1])
        P({
          ...b,
          pts: oval(x + d * 10, y - 10, 12, 7, 8),
          smooth: true,
          fill: "#eef6ff",
          stock: "none",
          alpha: 0.85,
          lift: 0,
          rim: false,
          pivot: [x, y - 6],
          flow: true,
          anim: (t) => ({ r: d * (20 + 30 * Math.abs(Math.sin(t * 40 + i))) }),
        });
      P({
        ...b,
        pts: oval(x, y, 10, 7.5, 10),
        smooth: true,
        fill: o.fill || "#3a3430",
        stock: "none",
        lift: 1,
      });
    },
  );
}
{
  const S = set(
    "P",
    [
      ["sky", 0.06],
      ["far", 0.25],
      ["mid", 0.55],
      ["world", 1],
      ["front", 1.3, 3],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.PRE1,
    tGarde = cue("b-3", "garde-manger"),
    tHiron = cue("b-3", "L'hirondelle"),
    tInsectes = cue("b-3", "insectes"),
    tVol = cue("b-3", "vol"),
    tHiver = cue("b-3", "l'hiver"),
    tPresque = cue("b-3", "presque"),
    tMouch = cue("b-3", "moucheron"),
    tDonc = cue("b-4", "Donc"),
    tRepas = cue("b-4", "repas"),
    FIN1 = COUPE.SAV1,
    P2 = COUPE.PRE2,
    tRetour = cue("f-2", "retour"),
    tJournees = cue("f-2", "journées"),
    tLongues = cue("f-2", "longues"),
    tIdeal = cue("f-2", "l'idéal"),
    tBebes = cue("f-2", "bébés"),
    FIN2 = COUPE.GRA1;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const hiver = (t) => (t < 100 ? E(t, tHiver - 0.5, tHiver + 1.0) : 0), // 0 = été, 1 = hiver
    printemps = (t) => t > 100;
  const GY = 760;
  // --- le ciel : bleu d'été, puis gris d'hiver ---
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#8fd3ff",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f95dc"/><stop offset=".45" stop-color="#9fd6f6"/><stop offset=".66" stop-color="#eaf6ee"/><stop offset="1" stop-color="#eaf6ee"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielP)"/>`,
  });
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#c9d3de",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => hiver(t) > 0.01,
    anim: (t) => ({ a: hiver(t) }),
    defs: `<linearGradient id="cielP2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9db0"/><stop offset=".5" stop-color="#c9d3de"/><stop offset="1" stop-color="#eef2f6"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielP2)"/>`,
  });
  // le Soleil : haut en été ; au printemps, il descend lentement (les journées sont longues)
  const soleil = (t) =>
    printemps(t)
      ? {
          x: 500 * E(t, tJournees - 0.6, tLongues + 0.8),
          y: 260 * E(t, tJournees - 0.6, tLongues + 0.8),
        }
      : { a: 1 - hiver(t) * 0.8 };
  lueur(700, 220, 460, 460, "#fff6c8", {
    layer: "sky",
    a: 0.8,
    mid: 0.38,
    flow: true,
    anim: soleil,
  });
  P({
    layer: "sky",
    pts: oval(700, 220, 62, 62, 30),
    smooth: true,
    fill: "#ffe14d",
    stock: "none",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: soleil,
  });
  for (let i = 0; i < 4; i++)
    cloud(200 + i * 560, 140 + (i % 2) * 120, 230 + (i % 3) * 50, {
      layer: "sky",
      fill: "#ffffff",
      flat: 0.3,
      seed: i * 5 + 2,
      anim: (t) => ({ x: 10 * (t % 60) }),
    });
  // --- au loin : les collines, une ferme ---
  const crete = (x0, x1, step, f, yb) => {
    const pts = [];
    for (let x = x0; x <= x1; x += step) pts.push([x, f(x)]);
    pts.push([x1, yb], [x0, yb]);
    return pts;
  };
  const neigeSur = (o) => ({
    ...o,
    flow: true,
    show: (t) => hiver(t) > 0.01,
    anim: (t) => ({ a: hiver(t) }),
  });
  for (const [k, col, colH] of [
    [0, "#8fc49a", "#e3ebf0"],
    [1, "#6fb07a", "#f2f6f8"],
  ]) {
    const pts = crete(
      -400,
      2700,
      60,
      (x) => 640 + k * 50 - 70 * Math.sin(x / (480 - k * 130) + k * 2) - 24 * Math.sin(x / 150 + k),
      1400,
    );
    P({ layer: "far", pts, fill: col, stock: "coton", lift: k * 2, rim: k > 0, jmp: 0, res: 1 });
    P(
      neigeSur({
        layer: "far",
        pts,
        fill: colH,
        stock: "coton",
        lift: 0,
        rim: false,
        jmp: 0,
        res: 1,
      }),
    );
  }
  maison(330, 700, { layer: "far", s: 0.62, jmp: 0 });
  lueur(1200, 720, 1700, 100, "#ffffff", { layer: "far", a: 0.5, mid: 0.6, res: 0.5 });
  // --- le pré ---
  {
    const pts = crete(
      -500,
      2500,
      70,
      (x) => GY - 16 * Math.sin(x / 260 + 1) - 6 * Math.sin(x / 80),
      1500,
    );
    P({
      pts,
      fill: "#7fbf5a",
      stock: "coton",
      lift: 3,
      jmp: 0,
      res: 1,
      defs: `<linearGradient id="gPre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd06a"/><stop offset=".4" stop-color="#7fbf5a"/><stop offset="1" stop-color="#4f9a4a"/></linearGradient>`,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gPre)"/>`,
    });
    P(
      neigeSur({
        pts,
        fill: "#f6fafc",
        stock: "coton",
        lift: 0,
        rim: false,
        jmp: 0,
        res: 1,
        defs: `<linearGradient id="gNeige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfdde8"/></linearGradient>`,
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gNeige)"/>`,
      }),
    );
  }
  // la mare (elle gèle en hiver), ses roseaux
  const MX = 1480,
    MY = 900;
  P({
    pts: blob(MX, MY, 400, 86, 16, 3, 0.08),
    smooth: true,
    fill: "#5f8f4a",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
  });
  P({
    pts: blob(MX, MY + 6, 380, 74, 16, 3, 0.08),
    smooth: true,
    fill: "#4aa3d9",
    stock: "fine",
    lift: 0,
    rim: false,
    jmp: 0,
    extra: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.4}" rx="${w * 0.3}" ry="${h * 0.2}" fill="#8fd3ff" opacity=".7"/>`,
  });
  P(
    neigeSur({
      pts: blob(MX, MY + 6, 380, 74, 16, 3, 0.08),
      smooth: true,
      fill: "#dff1fb",
      stock: "fine",
      lift: 0,
      rim: false,
      jmp: 0,
      extra: (w, h) =>
        `<path d="M${w * 0.2} ${h * 0.5}l${w * 0.14} ${-h * 0.2}l${w * 0.1} ${h * 0.3}M${w * 0.56} ${h * 0.3}l${w * 0.16} ${h * 0.3}l${w * 0.1} ${-h * 0.16}" stroke="#ffffff" stroke-width="6" fill="none" stroke-linejoin="round"/>`,
    }),
  );
  for (let i = 0; i < 7; i++) {
    const x = MX + 250 + i * 34 + (i % 2) * 10,
      h = 150 + ((i * 37) % 80);
    P({
      pts: strip(
        curve(
          [
            [x, MY + 30],
            [x + 6, MY - h * 0.5],
            [x - 4 + (i % 3) * 8, MY - h],
          ],
          4,
        ),
        9,
        4,
      ),
      fill: "#5f8f4a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [x, MY + 30],
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 1.4 + i) }),
    });
    if (i % 2 === 0)
      P({
        pts: rrect(x - 12 + (i % 3) * 8, MY - h - 50, 20, 62, 10),
        fill: "#6a4a30",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        pivot: [x, MY + 30],
        flow: true,
        anim: (t) => ({ r: 3 * Math.sin(t * 1.4 + i) }),
      });
  }
  // la clôture
  for (let i = 0; i < 12; i++)
    P({
      pts: rect(-300 + i * 220, GY - 96, 22, 130, i, 3),
      fill: "#b58a5a",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: dots("p-planches", 0.5),
    });
  for (const dy of [-70, -22])
    for (const x0 of [-500, 1000])
      P({
        pts: rect(x0, GY + dy, 1520, 18, 3, 2),
        fill: "#c9a06a",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        res: 1,
      });
  // l'arbre : des feuilles en été, des fleurs roses au printemps, plus rien en hiver
  {
    const x = 260,
      y = GY + 60;
    ombreSol(x + 40, y + 16, 240, 30, { a: 0.4, color: "#1c3a1c" });
    P({
      pts: [
        [x - 34, y + 10],
        [x - 22, y - 330],
        [x + 22, y - 330],
        [x + 40, y + 10],
      ],
      fill: "#6a4a30",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      extra: dots("p-planches", 0.4),
    });
    for (const [dx, dy, r] of [
      [-120, -380, 9],
      [110, -400, 8],
      [0, -470, 7],
    ])
      P({
        pts: strip(
          [
            [x, y - 320],
            [x + dx, y + dy],
          ],
          22,
          9,
        ),
        fill: "#6a4a30",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
    for (const [i, dx, dy, r] of [
      [0, 0, -470, 190],
      [1, -150, -380, 140],
      [2, 150, -390, 150],
      [3, -50, -330, 120],
      [4, 80, -310, 110],
    ]) {
      const o = {
        pts: blob(x + dx, y + dy, r, r * 0.86, 12, i * 5 + 1, 0.14),
        smooth: true,
        stock: "coton",
        lift: 6,
        jmp: 0,
        flow: true,
        pivot: [x, y - 200],
      };
      P({
        ...o,
        fill: ["#4f9a4a", "#6fb167", "#3f8a4a"][i % 3],
        show: (t) => !printemps(t) && hiver(t) < 0.98,
        anim: (t) => ({ r: 1.5 * Math.sin(t * 1.2 + i), s: 1 - hiver(t) ** 2, a: 1 - hiver(t) }),
      });
      P({
        ...o,
        fill: ["#f6b0c8", "#f9c6d6", "#f29ab8"][i % 3],
        show: printemps,
        anim: (t) => ({ r: 1.5 * Math.sin(t * 1.2 + i) }),
        extra: (w, h) =>
          Array.from(
            { length: 9 },
            (_, k) =>
              `<circle cx="${f1(w * (0.15 + 0.7 * rnd(i * 9 + k)))}" cy="${f1(h * (0.15 + 0.7 * rnd(i * 7 + k + 3)))}" r="9" fill="#fff6f8"/>`,
          ).join(""),
      });
    }
  }
  // les fleurs du pré (pas en hiver)
  for (let i = 0; i < 26; i++) {
    const x = -200 + ((i * 197) % 2300),
      y = GY + 70 + ((i * 89) % 250),
      k = 0.7 + (y - GY) / 400,
      col = ["#ffffff", "#e4572e", "#f2b134", "#d9486e"][i % 4];
    if (Math.hypot((x - MX) / 440, (y - MY) / 110) < 1) continue;
    group(
      {
        pivot: [x, y],
        flow: true,
        show: (t) => hiver(t) < 0.9,
        anim: (t) => ({ r: 4 * Math.sin(t * 1.6 + i), s: 1 - hiver(t), a: 1 - hiver(t) }),
      },
      () => {
        P({
          pts: rect(x - 2.5 * k, y - 44 * k, 5 * k, 44 * k),
          fill: "#3f8a4a",
          stock: "none",
          lift: 1,
          jmp: 0,
        });
        P({
          pts: starPts(x, y - 48 * k, 17 * k, 9 * k, 7, i),
          fill: col,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: oval(x, y - 48 * k, 6 * k, 6 * k, 8),
          smooth: true,
          fill: i % 4 === 2 ? "#a9781c" : "#f2b134",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
      },
    );
  }
  // --- les insectes : le garde-manger ---
  // le vol de chasse de l'hirondelle : deux grandes boucles au-dessus du pré
  const tChasse = tHiron - 0.2,
    tFinChasse = tVol + 0.5,
    chemin = (u) => [-260 + 2500 * u, 430 + 190 * Math.sin(u * TAU * 1.5 + 0.4) - 60 * u],
    uCh = (t) => lin(t, tChasse, tFinChasse);
  const N = 30,
    GN = [];
  for (let i = 0; i < N; i++) {
    const proie = i < 14, // ceux-là sont sur son chemin : elle les gobe
      u = 0.12 + (i / 14) * 0.76,
      [cx, cy] = proie
        ? chemin(u)
        : i === 20
          ? [1230, 560]
          : [140 + ((i * 263) % 1700), 250 + ((i * 131) % 380)],
      tMange = proie ? tChasse + u * (tFinChasse - tChasse) : 1e9,
      tGele = tHiver + 0.5 + ((i * 7) % 16) * 0.1, // l'hiver : ils disparaissent un à un
      dernier = i === 20, // le dernier moucheron
      tRev = tRetour - 0.7 + (i % 15) * 0.09; // le printemps : ils reviennent
    GN.push([cx, cy]);
    moucheron(cx, cy, i, {
      show: (t) => (t < 100 ? t < Math.min(tMange, dernier ? 1e9 : tGele) : t > tRev),
      anim: dernier
        ? (t) => ({
            // le dernier grelotte, puis file vers le sud : l'hirondelle le suit
            x:
              3 * Math.sin(t * 50) * bump(t, tPresque, tDonc) +
              1500 * E(t, tDonc + 0.1, tRepas + 0.7) ** 2,
            y: -90 * E(t, tDonc + 0.1, tRepas + 0.7),
            s: 1 + 0.9 * E(t, tPresque, tMouch),
          })
        : undefined,
    });
    if (proie) {
      P({
        pts: starPts(cx, cy, 26, 8, 6, i),
        fill: "#fff6c8",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => t >= tMange && t < tMange + 0.25,
        anim: (t) => ({
          s: 0.5 + 2 * lin(t, tMange, tMange + 0.25),
          a: 1 - lin(t, tMange, tMange + 0.25),
        }),
      });
      if (i % 3 === 0) sfx(tMange, "pop", 0.3);
    }
  }
  // l'hirondelle : elle chasse en été, attend sur la clôture en hiver, repart
  {
    const PX2 = 1040,
      PY2 = GY - 96; // sa place sur la clôture
    oiseauVol(0, 0, {
      s: 0.8,
      gorge: "#b5502c",
      show: (t) => t > tChasse - 0.1 && t < tFinChasse + 0.2,
      bat: (t) => t * 7,
      plane: (t) => Math.sin(uCh(t) * TAU * 1.5 + 0.4 + 1.2) > 0.3,
      anim: (t) => {
        const u = uCh(t),
          [x, y] = chemin(u),
          [x2, y2] = chemin(u + 0.01);
        return { x, y, r: (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI };
      },
    });
    hirondelle(PX2, PY2, {
      s: 0.9,
      vers: 1,
      show: (t) => t > tHiver - 0.6 && t < tDonc + 0.45,
      anim: (t) => ({
        x: 3 * Math.sin(t * 48) * bump(t, tHiver + 0.6, tDonc),
        y: -200 * (1 - EASES.out(lin(t, tHiver - 0.6, tHiver - 0.2))),
      }),
      tete: (t) =>
        20 * Math.sin(t * 2.6) * bump(t, tHiver + 0.2, tPresque + 0.6) -
        10 * bump(t, tPresque + 0.4, tDonc + 0.3),
      gonfle: (t) => 0.6 * hiver(t),
      cligne: (t) => modulo(t, 2.3) < 0.12,
    });
    // son ventre gargouille
    for (let i = 0; i < 3; i++)
      P({
        pts: strip(
          curve(
            [
              [PX2 + 60 + i * 26, PY2 - 60],
              [PX2 + 74 + i * 26, PY2 - 74],
              [PX2 + 60 + i * 26, PY2 - 88],
              [PX2 + 74 + i * 26, PY2 - 102],
            ],
            4,
          ),
          6,
        ),
        fill: "#2a2320",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => t > tPresque - 0.3 && t < tDonc + 0.2 && Math.floor(t * 6 + i) % 3 !== 0,
        anim: (t) => ({ y: -8 * Math.sin(t * 9 + i) }),
      });
    oiseauVol(PX2, PY2 - 70, {
      s: 0.8,
      gorge: "#b5502c",
      show: (t) => t >= tDonc + 0.45 && t < FIN1 + 0.4,
      bat: (t) => t * 8,
      anim: (t) => ({
        x: 1300 * E(t, tDonc + 0.45, tRepas + 0.9) ** 1.6,
        y: -120 * E(t, tDonc + 0.45, tRepas + 0.9),
        r: -10,
      }),
    });
    // au printemps : elle revient chasser, le bec plein
    oiseauVol(0, 0, {
      s: 0.8,
      gorge: "#b5502c",
      show: printemps,
      bat: (t) => t * 7,
      anim: (t) => {
        const u = lin(t, P2 - 0.2, FIN2 + 0.3),
          x = 2200 - 2500 * u,
          y = 420 + 150 * Math.sin(u * 9);
        return { x, y, sx: -1, r: -12 * Math.cos(u * 9) };
      },
    });
    sfx(tPresque, "vibreur", 0.2);
  }
  // la neige qui tombe
  neigeTombe(40, { layer: "front", r: 12, v: 0.26, show: (t) => t < 100 && hiver(t) > 0.3 });
  // --- au printemps : la pendule (« les journées sont très longues ») ---
  {
    const cx = 1500,
      cy = 330,
      g = {
        layer: "hud",
        jmp: 0,
        tin: tJournees - 0.35,
        tout: tIdeal + 0.5,
        from: [300, -40, 12],
        to: [320, -60, 10],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx - 210, cy - 230, 420, 500, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 3,
      snd: "pop",
      extra: dots("p-grid", 0.4),
    });
    P({
      ...g,
      pts: oval(cx, cy - 30, 150, 150, 36),
      smooth: true,
      fill: "#fffdf6",
      stock: "fine",
      lift: 4,
      rot: 3,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<circle cx="${f1(w / 2 + 126 * Math.sin((i / 12) * TAU))}" cy="${f1(h / 2 - 126 * Math.cos((i / 12) * TAU))}" r="${i % 3 ? 5 : 9}" fill="${INK}"/>`,
        ).join(""),
    });
    P({
      ...g,
      pts: bague(cx, cy - 30, 150, 14, 48),
      fill: "#e4572e",
      stock: "sugar",
      lift: 5,
      rot: 3,
    });
    // les aiguilles : elles filent jusqu'à neuf heures du soir
    const heure = (t) => 12 + 9 * E(t, tJournees - 0.1, tLongues + 0.5);
    P({
      ...g,
      pts: rrect(cx - 7, cy - 120, 14, 100, 6),
      fill: INK,
      stock: "none",
      lift: 6,
      pivot: [cx, cy - 30],
      flow: true,
      anim: (t) => ({ r: heure(t) * 30 }),
    });
    P({
      ...g,
      pts: rrect(cx - 4, cy - 160, 8, 140, 4),
      fill: "#d9342b",
      stock: "none",
      lift: 7,
      pivot: [cx, cy - 30],
      flow: true,
      anim: (t) => ({ r: heure(t) * 360 }),
    });
    P({
      ...g,
      pts: rect(cx - 170, cy + 150, 340, 84),
      fill: "#2f6f8f",
      stock: "sugar",
      lift: 6,
      rot: 3,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#fff6e0">9 h du soir !</text>`,
    });
    sfx(tJournees - 0.1, "compteur", 0.3);
  }
  // --- premier plan flou : des herbes ---
  for (let i = 0; i < 9; i++) {
    const x = -200 + i * 290;
    P({
      layer: "front",
      pts: [
        [x - 26, 1120],
        [x - 6, 880 - (i % 3) * 50],
        [x + 22, 1120],
      ],
      smooth: true,
      fill: "#3f8a4a",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, 1120],
      flow: true,
      show: (t) => hiver(t) < 0.5,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.3 + i) }),
    });
  }
  label(110, 70, "son garde-manger : les insectes", { tin: tGarde - 0.3, tout: tHiver - 0.5 });
  sfx(t0 + 0.2, "vibreur", 0.16);
  sfx(tHiver - 0.3, "vent", 0.5);
  sfx(tHiver + 0.8, "glacons", 0.35);
  sfx(tDonc + 0.45, "whoosh", 0.3);
  sfx(tRetour - 0.6, "vibreur", 0.2);
  S.cam = (t) =>
    t < 100
      ? camKeys([
          [t0 - 0.2, { x: 900, y: 500, z: 1.16 }],
          [tHiron - 0.3, { x: 980, y: 480, z: 1.06 }, "out"],
          [tVol + 0.4, { x: 1060, y: 480, z: 1.0 }, "lin"],
          [tHiver + 1.0, { x: 1000, y: 520, z: 1.1 }, "io"],
          [tPresque + 0.3, { x: 1060, y: 560, z: 1.5 }, "io"],
          [tDonc, { x: 1080, y: 560, z: 1.56 }, "lin"],
          [tRepas + 0.4, { x: 1300, y: 520, z: 1.2 }, "io"],
          [FIN1 + 0.2, { x: 1400, y: 500, z: 1.16 }, "lin"],
        ])(t)
      : camKeys([
          [P2 - 0.2, { x: 1040, y: 520, z: 1.14 }],
          [tJournees - 0.5, { x: 960, y: 500, z: 1.04 }, "out"],
          [tIdeal, { x: 900, y: 500, z: 1.08 }, "lin"],
          [FIN2 + 0.2, { x: 700, y: 480, z: 1.2 }, "io"],
        ])(t);
  S.ones = (t) =>
    (t > tChasse - 0.2 && t < tFinChasse + 0.3) ||
    (t > tHiver - 0.6 && t < tHiver + 1.2) ||
    (t > tPresque && t < FIN1 + 0.4) ||
    (t > tJournees - 0.4 && t < tLongues + 0.6);
}
{
  // --- Décor N : la savane ---
  const S = set(
    "N",
    [
      ["sky", 0.06],
      ["far", 0.25],
      ["mid", 0.55],
      ["world", 1],
      ["front", 1.3, 3],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.SAV1,
    tInsectes = cue("b-5", "insectes"),
    tTout = cue("b-5", "tout"),
    FIN1 = COUPE.CAR1,
    F0 = COUPE.SAV2,
    tPourquoi = cue("f-1", "pourquoi"),
    tReviennent = cue("f-1", "reviennent"),
    FIN2 = COUPE.PRE2;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const GY = 780;
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1500),
    fill: "#ffd98a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb0e0"/><stop offset=".36" stop-color="#bfe0e6"/><stop offset=".6" stop-color="#ffe6a8"/><stop offset="1" stop-color="#ffd08a"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielN)"/>`,
  });
  lueur(1380, 330, 620, 620, "#fff6c8", { layer: "sky", a: 0.9, mid: 0.36 });
  P({
    layer: "sky",
    pts: oval(1380, 330, 120, 120, 36),
    smooth: true,
    fill: "#ffd23f",
    stock: "none",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 2) }),
  });
  // au loin : des collines bleutées, un troupeau
  const crete = (x0, x1, step, f, yb) => {
    const pts = [];
    for (let x = x0; x <= x1; x += step) pts.push([x, f(x)]);
    pts.push([x1, yb], [x0, yb]);
    return pts;
  };
  P({
    layer: "far",
    pts: crete(
      -400,
      2700,
      60,
      (x) => 640 - 60 * Math.sin(x / 520 + 2) - 20 * Math.sin(x / 170),
      1400,
    ),
    fill: "#c9b88a",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "far",
    pts: crete(-400, 2700, 60, (x) => 700 - 30 * Math.sin(x / 380), 1400),
    fill: "#d9b860",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  elephant(560, 716, {
    layer: "far",
    s: 0.32,
    fill: "#8a8f9a",
    anim: (t) => ({ x: 6 * (t % 40) }),
  });
  elephant(700, 720, { layer: "far", s: 0.2, fill: "#8a8f9a", anim: (t) => ({ x: 6 * (t % 40) }) });
  // une girafe, au loin
  {
    const x = 1850,
      y = 716,
      c = "#d9a441";
    P({
      layer: "far",
      pts: [
        [x - 40, y],
        [x - 34, y - 90],
        [x + 30, y - 96],
        [x + 40, y],
      ],
      fill: c,
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
    P({
      layer: "far",
      pts: strip(
        [
          [x + 20, y - 90],
          [x + 60, y - 230],
        ],
        22,
        14,
      ),
      fill: c,
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x + 20, y - 90],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 0.9) }),
      extra: dots("p-pois", 0.9),
    });
    P({
      layer: "far",
      pts: rrect(x + 46, y - 250, 46, 24, 10),
      fill: c,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x + 20, y - 90],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 0.9) }),
    });
    for (const dx of [-32, -12, 14, 32])
      P({
        layer: "far",
        pts: rect(x + dx - 5, y - 6, 10, 66),
        fill: c,
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
  }
  lueur(1200, 740, 1800, 90, "#ffe9a0", { layer: "far", a: 0.6, mid: 0.6, res: 0.5 });
  // les acacias : un tronc tordu, un parasol de feuilles
  const acacia = (x, y, sc, layer) => {
    ombreSol(x + 60 * sc, y + 10, 300 * sc, 26 * sc, { layer, a: 0.35, color: "#5a3a10" });
    P({
      layer,
      pts: strip(
        curve(
          [
            [x, y + 10],
            [x - 14 * sc, y - 150 * sc],
            [x + 30 * sc, y - 290 * sc],
          ],
          6,
        ),
        40 * sc,
        22 * sc,
      ),
      fill: "#5a3a26",
      stock: "sugar",
      lift: 4,
      jmp: 0,
    });
    for (const [dx, dy] of [
      [-150, -330],
      [160, -350],
    ])
      P({
        layer,
        pts: strip(
          [
            [x + 26 * sc, y - 270 * sc],
            [x + dx * sc, y + dy * sc],
          ],
          20 * sc,
          9 * sc,
        ),
        fill: "#5a3a26",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
    for (const [i, dx, dy, rx, ry] of [
      [0, 20, -400, 330, 70],
      [1, -150, -360, 190, 50],
      [2, 190, -370, 200, 54],
    ])
      P({
        layer,
        pts: blob(x + dx * sc, y + dy * sc, rx * sc, ry * sc, 14, i * 3 + x, 0.12),
        smooth: true,
        fill: ["#5f8f3a", "#6fa04a", "#4f7f34"][i],
        stock: "coton",
        lift: 6,
        jmp: 0,
        flow: true,
        pivot: [x, y - 300 * sc],
        anim: (t) => ({ r: 1.2 * Math.sin(t * 1 + i + x) }),
      });
  };
  acacia(1700, 800, 0.6, "mid");
  acacia(200, 790, 0.5, "mid");
  // le sol : l'herbe dorée
  P({
    pts: crete(-500, 2500, 70, (x) => GY - 12 * Math.sin(x / 300 + 1), 1500),
    fill: "#e0b04a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="gSav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eec864"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#b9842c"/></linearGradient>`,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gSav)"/>`,
  });
  // le grand acacia, au premier plan, avec sa branche où se pose l'hirondelle
  const AX = 620,
    AY = 1010;
  acacia(AX, AY, 1.25, "world");
  const BRX = AX + 240,
    BRY = AY - 300;
  P({
    pts: strip(
      curve(
        [
          [AX + 30, AY - 330],
          [AX + 150, AY - 310],
          [BRX + 130, BRY],
        ],
        5,
      ),
      20,
      10,
    ),
    fill: "#5a3a26",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  // une termitière, des touffes d'herbe
  P({
    pts: [
      [1380, GY + 150],
      [1400, GY + 10],
      [1440, GY - 70],
      [1474, GY - 10],
      [1510, GY + 150],
    ],
    smooth: true,
    fill: "#b5703a",
    stock: "roche",
    lift: 5,
    jmp: 0,
  });
  for (let i = 0; i < 30; i++) {
    const x = -300 + ((i * 181) % 2600),
      y = GY + 40 + ((i * 97) % 280),
      k = 0.6 + (y - GY) / 300;
    P({
      pts: [
        [x - 30 * k, y],
        [x - 18 * k, y - 70 * k],
        [x - 6 * k, y - 10 * k],
        [x + 4 * k, y - 96 * k],
        [x + 14 * k, y - 8 * k],
        [x + 26 * k, y - 60 * k],
        [x + 34 * k, y],
      ],
      fill: i % 2 ? "#c9942c" : "#eed074",
      stock: "none",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.5 + i) }),
    });
  }
  // --- les insectes, partout ---
  for (let i = 0; i < 40; i++)
    moucheron(200 + ((i * 263) % 1800), 220 + ((i * 131) % 460), i + 40, {
      fill: i % 5 ? "#3a3430" : "#b5502c",
    });
  // --- les hirondelles : elles arrivent, se régalent ; l'héroïne se pose sur la branche ---
  for (let i = 0; i < 7; i++)
    oiseauVol(0, 0, {
      s: 0.5 + (i % 3) * 0.1,
      gorge: "#b5502c",
      bat: (t) => t * 7 + i * 0.3,
      plane: (t) => Math.sin(t * 2.2 + i * 1.3) > 0.5,
      show: (t) => t < F0 + 60,
      anim: (t) => {
        const tt = t < 100 ? t - t0 : t - F0 + 3,
          dep = t > 100 ? 1700 * E(t, tReviennent - 0.1, FIN2 + 0.3) ** 2 : 0, // à la fin, elles repartent vers le nord
          x = -500 + modulo(tt * (300 + i * 40) + i * 420, 2900) - dep,
          y = 260 + ((i * 97) % 300) + 80 * Math.sin(tt * 2.2 + i * 1.3);
        return {
          x,
          y,
          r: 14 * Math.cos(tt * 2.2 + i * 1.3),
          sx: t > 100 && t > tReviennent - 0.1 ? -1 : 1,
        };
      },
    });
  hirondelle(BRX + 60, BRY - 8, {
    s: 0.95,
    vers: -1,
    anim: (t) => ({
      y: t < 100 ? -400 * (1 - EASES.out(lin(t, tInsectes - 0.6, tInsectes - 0.1))) : 0,
      r: 3 * Math.sin(t * 1.4),
    }),
    show: (t) => (t < 100 ? t > tInsectes - 0.6 : t < tReviennent + 0.2),
    tete: (t) =>
      16 * Math.sin(t * 2.1) + (t > 100 ? 30 * bump(t, tPourquoi - 0.2, tReviennent + 0.3) : 0),
    gonfle: (t) => 0.5 + 0.1 * Math.sin(t * 3),
    cligne: (t) => modulo(t, 2.4) < 0.12,
  });
  oiseauVol(BRX + 60, BRY - 70, {
    s: 0.85,
    gorge: "#b5502c",
    show: (t) => t > 100 && t >= tReviennent + 0.2,
    bat: (t) => t * 8,
    anim: (t) => ({
      x: -1500 * E(t, tReviennent + 0.2, FIN2 + 0.4) ** 1.5,
      y: -160 * E(t, tReviennent + 0.2, FIN2 + 0.4),
      sx: -1,
      r: 8,
    }),
  });
  // premier plan flou
  for (let i = 0; i < 7; i++) {
    const x = -100 + i * 340;
    P({
      layer: "front",
      pts: [
        [x - 30, 1130],
        [x - 4, 860 - (i % 3) * 60],
        [x + 26, 1130],
      ],
      smooth: true,
      fill: "#a9781c",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [x, 1130],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.2 + i) }),
    });
  }
  label(110, 70, "en Afrique : des insectes tout l'hiver", {
    tin: tInsectes - 0.2,
    tout: FIN1 - 0.25,
  });
  sfx(t0 + 0.3, "vibreur", 0.18);
  S.cam = (t) =>
    t < 100
      ? camKeys([
          [t0 - 0.2, { x: 800, y: 520, z: 1.2 }],
          [tInsectes, { x: 960, y: 520, z: 1.04 }, "out"],
          [tTout, { x: 1000, y: 500, z: 1.1 }, "lin"],
          [FIN1 + 0.2, { x: BRX + 100, y: BRY - 40, z: 1.5 }, "io"],
        ])(t)
      : camKeys([
          [F0 - 0.2, { x: BRX + 120, y: BRY - 60, z: 1.7 }],
          [tPourquoi - 0.2, { x: BRX + 100, y: BRY - 50, z: 1.5 }, "lin"],
          [tReviennent + 0.3, { x: 900, y: 500, z: 1.06 }, "io"],
          [FIN2 + 0.2, { x: 800, y: 480, z: 1.1 }, "lin"],
        ])(t);
  S.ones = (t) =>
    (t > tInsectes - 0.7 && t < tInsectes + 0.2) || (t > 100 && t > tReviennent - 0.2);
}
