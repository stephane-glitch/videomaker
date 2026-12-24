/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor K : en plein ciel. Sans carte ni téléphone, comment trouver le chemin ? Le Soleil le jour, les étoiles la nuit,
//           et une boussole dans la tête. Puis, dans les roseaux : le jeune coucou, énorme dans un tout petit nid,
//           qui part tout seul… et arrive en Afrique quand même.
{
  const S = set(
    "K",
    [
      ["sky", 0.05],
      ["far", 0.2],
      ["mid", 0.5],
      ["world", 1],
      ["front", 1.3, 4],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.CIE1,
    tCarte = cue("c-2", "carte"),
    tTel = cue("c-2", "téléphone"),
    tComment = cue("c-2", "Comment"),
    tSoleil = cue("c-3", "Soleil"),
    tEtoiles = cue("c-3", "étoiles"),
    tNuit = cue("c-3", "nuit"),
    tBoussole = cue("c-3", "boussole"),
    tTete = cue("c-3", "tête"),
    tSentent = cue("c-3", "sentent"),
    tNord = cue("c-3", "nord"),
    tPetits = cue("c-4", "petits"),
    tParents = cue("c-4", "parents"),
    tToujours = cue("c-5", "toujours"),
    tCoucou = cue("c-5", "coucou"),
    tSeul = cue("c-5", "seul"),
    tJamais = cue("c-5", "jamais"),
    tArrive = cue("c-5", "arrive"),
    tMeme = cue("c-5", "même"),
    Z2 = tToujours + 0.45, // on passe dans les roseaux
    FIN = COUPE.V1;
  const bump = (t, a, b) => E(t, a, a + (b - a) * 0.4) - E(t, b - (b - a) * 0.4, b);
  const nuit = (t) => E(t, tEtoiles - 0.7, tEtoiles + 0.1) - E(t, tPetits - 0.9, tPetits - 0.2);
  // --- le ciel du jour, et celui de la nuit par-dessus ---
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1700),
    fill: "#8fd3ff",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<linearGradient id="cielK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f95dc"/><stop offset=".6" stop-color="#a6d8f6"/><stop offset="1" stop-color="#e6f4f6"/></linearGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#cielK)"/>`,
  });
  P({
    layer: "sky",
    pts: rect(-240, -300, 2400, 1700),
    fill: "#141b4a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => nuit(t) > 0.01,
    anim: (t) => ({ a: nuit(t) }),
    defs: `<linearGradient id="cielK2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090d2a"/><stop offset=".6" stop-color="#1b2460"/><stop offset="1" stop-color="#3a3880"/></linearGradient>`,
    over: (w, h) =>
      `<rect width="${w}" height="${h}" fill="url(#cielK2)"/>` +
      Array.from(
        { length: 200 },
        (_, i) =>
          `<circle cx="${f1(rnd(i * 3 + 1) * w)}" cy="${f1(rnd(i * 7 + 2) * h)}" r="${f1(1.4 + 2.4 * rnd(i))}" fill="#fff6dc" opacity="${f1(0.4 + 0.6 * rnd(i + 3))}"/>`,
      ).join(""),
  });
  // le Soleil et ses rayons
  const SOX = 1520,
    SOY = 250;
  lueur(SOX, SOY, 520, 520, "#fff6c8", {
    layer: "sky",
    a: 0.9,
    mid: 0.36,
    flow: true,
    anim: (t) => ({ a: 1 - nuit(t), s: 1 + 0.2 * bump(t, tSoleil - 0.3, tSoleil + 1) }),
  });
  P({
    layer: "sky",
    pts: starPts(SOX, SOY, 150, 104, 14),
    fill: "#ffb23f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    show: (t) => nuit(t) < 0.9,
    anim: (t) => ({
      r: t * 16,
      s: 1 + 0.2 * bump(t, tSoleil - 0.3, tSoleil + 1),
      a: 1 - nuit(t),
      y: 500 * nuit(t),
    }),
  });
  P({
    layer: "sky",
    pts: oval(SOX, SOY, 96, 96, 30),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    show: (t) => nuit(t) < 0.9,
    anim: (t) => ({ a: 1 - nuit(t), y: 500 * nuit(t) }),
  });
  // la nuit : la casserole de la Grande Ourse, et l'étoile du Nord
  {
    const ET = [
        [1010, 330],
        [1110, 300],
        [1200, 330],
        [1290, 360],
        [1300, 450],
        [1420, 470],
        [1440, 370],
      ],
      PN = [1560, 130], // l'étoile du Nord
      tLigne = tEtoiles + 0.15;
    ET.forEach(([x, y], i) => {
      P({
        layer: "sky",
        pts: starPts(x, y, 22, 8, 4, i),
        fill: "#fff6c8",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => nuit(t) > 0.5,
        anim: (t) => ({ s: (0.8 + 0.3 * Math.sin(t * 4 + i)) * nuit(t) }),
      });
      {
        const n = ET[i === 6 ? 3 : i + 1];
        P({
          layer: "sky",
          pts: strip([[x, y], n], 4),
          fill: "#bfe3ff",
          stock: "none",
          alpha: 0.7,
          lift: 0,
          rim: false,
          jmp: 0,
          show: (t) => nuit(t) > 0.5 && t > tLigne + i * 0.09,
        });
      }
    });
    // des pointillés jusqu'à l'étoile du Nord
    for (let k = 1; k <= 5; k++)
      P({
        layer: "sky",
        pts: oval(lerp(ET[6][0], PN[0], k / 6), lerp(ET[6][1], PN[1], k / 6), 5, 5, 8),
        smooth: true,
        fill: "#bfe3ff",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        show: (t) => nuit(t) > 0.5 && t > tLigne + 0.7 + k * 0.07,
      });
    lueur(PN[0], PN[1], 120, 120, "#fff6c8", {
      layer: "sky",
      a: 0.8,
      mid: 0.4,
      flow: true,
      show: (t) => nuit(t) > 0.5,
      anim: (t) => ({ a: nuit(t), s: 0.8 + 0.3 * Math.sin(t * 5) }),
    });
    P({
      layer: "sky",
      pts: starPts(PN[0], PN[1], 44, 14, 4),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => nuit(t) > 0.5,
      anim: (t) => ({ s: (0.9 + 0.25 * Math.sin(t * 5)) * nuit(t), r: t * 20 }),
    });
    for (let i = 0; i < 22; i++) {
      const r = 6 + rnd(i * 2 + 1) * 8;
      P({
        layer: "sky",
        pts: starPts(rnd(i * 3 + 4) * 2000 - 50, rnd(i * 5 + 2) * 800 - 60, r, r * 0.36, 4, i),
        fill: "#ffffff",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => nuit(t) > 0.3,
        anim: (t) => ({ s: (0.75 + 0.45 * Math.sin(t * (1.6 + (i % 5) * 0.5) + i)) * nuit(t) }),
      });
    }
  }
  // --- tout en bas : la terre, très loin ---
  const crete = (x0, x1, step, f, yb) => {
    const pts = [];
    for (let x = x0; x <= x1; x += step) pts.push([x, f(x)]);
    pts.push([x1, yb], [x0, yb]);
    return pts;
  };
  P({
    layer: "far",
    pts: crete(-400, 6000, 80, (x) => 930 - 26 * Math.sin(x / 400) - 10 * Math.sin(x / 130), 1500),
    fill: "#8fc49a",
    stock: "coton",
    lift: 0,
    rim: false,
    jmp: 0,
    res: 0.75,
    extra: (w, h) =>
      Array.from(
        { length: 60 },
        (_, i) =>
          `<rect x="${f1(rnd(i * 3) * w)}" y="${f1(40 + rnd(i * 7) * 200)}" width="${f1(80 + rnd(i) * 160)}" height="${f1(30 + rnd(i + 2) * 40)}" fill="${["#a6cf7a", "#eed074", "#7fb167", "#d9c06a"][i % 4]}" opacity=".7" transform="skewX(-20)"/>`,
      ).join(""),
  });
  lueur(1000, 930, 1800, 110, "#ffffff", { layer: "far", a: 0.6, mid: 0.6, res: 0.5 });
  // la nuit tombe aussi sur la terre
  P({
    layer: "far",
    pts: rect(-400, 700, 6400, 900),
    fill: "#1b2460",
    stock: "none",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    res: 0.25,
    blend: "multiply",
    flow: true,
    show: (t) => nuit(t) > 0.01,
    anim: (t) => ({ a: 0.8 * nuit(t) }),
  });
  // les nuages qui défilent
  for (let i = 0; i < 6; i++)
    cloud(0, 0, 220 + (i % 3) * 70, {
      layer: i % 2 ? "mid" : "sky",
      fill: "#ffffff",
      flat: 0.3,
      seed: i * 7 + 1,
      anim: (t) => ({
        x: 2400 - modulo(t * (80 + i * 26) + i * 520, 3000),
        y: 160 + ((i * 151) % 620),
        a: 1 - 0.75 * nuit(t),
      }),
    });
  for (let i = 0; i < 3; i++)
    cloud(0, 0, 420, {
      layer: "front",
      fill: "#ffffff",
      flat: 0.3,
      seed: i * 3 + 20,
      alpha: 0.8,
      anim: (t) => ({
        x: 2700 - modulo(t * 330 + i * 1500, 4500),
        y: 960 + i * 50,
        a: 1 - 0.7 * nuit(t),
      }),
    });
  // --- l'hirondelle : elle vole sur place, c'est le paysage qui défile ---
  const HX = 760,
    HY = 540,
    HS = 1.5,
    vole = (t) => ({ y: 18 * Math.sin(t * 2.4), r: -4 + 3 * Math.sin(t * 2.4 + 1) });
  // ses petits la suivent (« ce sont leurs parents qui leur montrent la route ? »)
  for (let k = 0; k < 3; k++)
    oiseauVol(HX - 330 - k * 200, HY + 110 + k * 50, {
      s: 0.62,
      gorge: "#b5502c",
      bat: (t) => t * 8 + k * 0.4,
      show: (t) => t > tPetits - 0.5 && t < Z2,
      anim: (t) => ({
        x: -900 * (1 - EASES.out(lin(t, tPetits - 0.5 + k * 0.12, tPetits + 0.2 + k * 0.12))),
        y: 14 * Math.sin(t * 3 + k * 1.4),
        r: -4,
      }),
    });
  oiseauVol(HX, HY, {
    s: HS,
    gorge: "#b5502c",
    bat: (t) => t * 5.5,
    show: (t) => t < Z2,
    anim: vole,
  });
  // la boussole dans sa tête : une aiguille qui cherche le nord
  {
    const cx = HX + 70 * HS,
      cy = HY - 10 * HS,
      R = 74,
      g = { jmp: 0, res: 3 },
      on = (t) => t > tBoussole - 0.25 && t < tPetits - 0.7;
    group(
      {
        pivot: [cx, cy],
        flow: true,
        show: on,
        anim: (t) => ({
          ...vole(t),
          r: 0,
          s:
            EASES.back(lin(t, tBoussole - 0.25, tBoussole + 0.05)) *
            (1 - E(t, tPetits - 0.95, tPetits - 0.7)),
        }),
      },
      () => {
        P({
          ...g,
          pts: oval(cx, cy, R, R, 36),
          smooth: true,
          fill: "#f7f0dc",
          stock: "coton",
          lift: 12,
        });
        P({ ...g, pts: bague(cx, cy, R, 12, 48), fill: "#e2a93b", stock: "sugar", lift: 13 });
        P({
          ...g,
          pts: rect(cx - 16, cy - R + 14, 32, 30),
          fill: "none",
          stock: "none",
          lift: 0,
          rim: false,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#d9342b">N</text>`,
        });
        // l'aiguille : elle hésite, puis se cale sur le nord
        group(
          {
            pivot: [cx, cy],
            flow: true,
            anim: (t) => ({
              r: 130 * Math.exp(-(t - tBoussole) * 1.5) * Math.cos((t - tBoussole) * 9),
            }),
          },
          () => {
            P({
              ...g,
              pts: [
                [cx - 11, cy],
                [cx, cy - R + 46],
                [cx + 11, cy],
              ],
              fill: "#d9342b",
              stock: "none",
              lift: 3,
            });
            P({
              ...g,
              pts: [
                [cx - 11, cy],
                [cx, cy + R - 30],
                [cx + 11, cy],
              ],
              fill: "#2f6f8f",
              stock: "none",
              lift: 3,
            });
          },
        );
        P({ ...g, pts: oval(cx, cy, 8, 8, 10), smooth: true, fill: INK, stock: "none", lift: 4 });
      },
    );
    sfx(tBoussole - 0.2, "pop", 0.4);
    sfx(tBoussole, "tic", 0.4);
    // le nord : une grande flèche, et les lignes de l'aimant de la Terre
    for (let k = 0; k < 4; k++)
      P({
        layer: "sky",
        pts: bague(960, -1500, 1700 + k * 170, 7, 90),
        fill: "#bfe3ff",
        stock: "none",
        alpha: 0.5,
        lift: 0,
        rim: false,
        jmp: 0,
        res: 0.5,
        flow: true,
        show: (t) => t > tSentent - 0.3 && t < tPetits - 0.6,
        anim: (t) => ({
          a:
            0.75 *
            bump(t, tSentent - 0.3 + k * 0.12, tPetits - 0.6) *
            (0.6 + 0.4 * Math.sin(t * 5 - k)),
        }),
      });
    P({
      layer: "hud",
      pts: arrowPts(960, 260, 190, -90, 44),
      fill: "#d9342b",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      tin: tNord - 0.35,
      tout: tPetits - 0.7,
      from: [0, 120, 0],
      to: [0, -160, 0],
      snd: "pop",
    });
    P({
      layer: "hud",
      pts: rect(860, 270, 200, 96, 3, 3),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 12,
      jmp: 0,
      rot: -3,
      tin: tNord - 0.25,
      tout: tPetits - 0.7,
      from: [0, 120, 0],
      to: [0, -160, 0],
      snd: false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="62" fill="#d9342b">NORD</text>`,
    });
  }
  // --- « sans carte et sans téléphone ? » : la carte, le téléphone, et deux croix ---
  {
    const g = (tin) => ({
      layer: "hud",
      jmp: 0,
      tin,
      tout: tComment + 0.1,
      from: [200, -40, 14],
      to: [0, -200, 10],
    });
    P({
      ...g(tCarte - 0.3),
      pts: rect(1180, 300, 250, 190, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 9,
      rot: -6,
      over: (w, h) =>
        `<path d="M${w / 3} 0V${h}M${(2 * w) / 3} 0V${h}" stroke="#cfc8b4" stroke-width="4"/><path d="M30 ${h * 0.7}Q${w * 0.3} ${h * 0.2} ${w * 0.55} ${h * 0.5}T${w - 40} ${h * 0.3}" stroke="#d9342b" stroke-width="7" stroke-dasharray="10 9" fill="none"/><circle cx="${w - 40}" cy="${h * 0.3}" r="12" fill="#d9342b"/><path d="M20 ${h * 0.3}h60M${w * 0.6} ${h * 0.8}h70" stroke="#8fc49a" stroke-width="14" stroke-linecap="round"/>`,
    });
    P({
      ...g(tTel - 0.3),
      snd: false,
      pts: rrect(1520, 280, 140, 250, 22),
      fill: "#2a2c33",
      stock: "sugar",
      lift: 9,
      rot: 7,
      over: (w, h) =>
        `<rect x="12" y="24" width="${w - 24}" height="${h - 60}" rx="8" fill="#8fd3ff"/><path d="M${w / 2} ${h * 0.3}v${h * 0.26}M${w / 2 - 26} ${h * 0.48}l26 26l26 -26" stroke="#2f6f8f" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${w / 2}" cy="${h - 18}" r="9" fill="#55504a"/>`,
    });
    verdict(1305, 395, false, {
      layer: "hud",
      r: 64,
      tin: tCarte + 0.05,
      tout: tComment + 0.1,
      to: [0, -200, 10],
    });
    verdict(1590, 405, false, {
      layer: "hud",
      r: 64,
      tin: tTel + 0.3,
      tout: tComment + 0.1,
      to: [0, -200, 10],
    });
    P({
      layer: "hud",
      pts: oval(1060, 250, 110, 110, 30),
      smooth: true,
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      jmp: 0,
      tin: tComment + 0.15,
      tout: tSoleil - 0.45,
      from: [0, 80, -20],
      to: [0, -200, 10],
      snd: "pop",
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 3) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="190" fill="#d9342b">?</text>`,
    });
  }
  // ================= dans les roseaux : le nid, et le jeune coucou =================
  const NX = 4000,
    NY = 640;
  {
    // l'eau de l'étang et la rive
    P({
      pts: rect(NX - 1500, NY + 250, 3600, 700),
      fill: "#4aa3d9",
      stock: "fine",
      lift: 2,
      jmp: 0,
      res: 0.75,
      extra: (w, h) =>
        Array.from(
          { length: 16 },
          (_, i) =>
            `<path d="M${f1(rnd(i * 3) * w)} ${f1(60 + rnd(i * 7) * 300)}h${f1(80 + rnd(i) * 100)}" stroke="#bfe3ff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
        ).join(""),
    });
    P({
      pts: crete(NX - 1500, NX + 2100, 80, (x) => NY + 230 + 14 * Math.sin(x / 150), NY + 420),
      fill: "#7fbf5a",
      stock: "coton",
      lift: 4,
      jmp: 0,
      res: 1,
    });
    // les roseaux, derrière
    const roseau = (x, h, k, layer) => {
      const o = {
        layer,
        jmp: 0,
        pivot: [x, NY + 300],
        flow: true,
        anim: (t) => ({ r: 2.5 * Math.sin(t * 1.3 + k) }),
      };
      P({
        ...o,
        pts: strip(
          curve(
            [
              [x, NY + 300],
              [x + 8, NY + 300 - h * 0.5],
              [x - 6 + (k % 3) * 10, NY + 300 - h],
            ],
            4,
          ),
          14,
          6,
        ),
        fill: k % 2 ? "#5f8f4a" : "#6fa04a",
        stock: "sugar",
        lift: 4,
      });
      if (k % 3 !== 1)
        P({
          ...o,
          pts: rrect(x - 16 + (k % 3) * 10, NY + 300 - h - 86, 26, 96, 13),
          fill: "#6a4a30",
          stock: "sugar",
          lift: 5,
        });
      P({
        ...o,
        pts: [
          [x + 4, NY + 300 - h * 0.4],
          [x + 110, NY + 300 - h * 0.7],
          [x + 14, NY + 300 - h * 0.3],
        ],
        smooth: true,
        fill: "#6fa04a",
        stock: "sugar",
        lift: 3,
      });
    };
    for (let i = 0; i < 16; i++)
      roseau(NX - 760 + i * 110 + (i % 2) * 30, 560 + ((i * 97) % 240), i, "world");
    // le petit nid, accroché entre trois roseaux
    P({
      pts: [
        [NX - 110, NY + 20],
        [NX + 110, NY + 20],
        [NX + 90, NY + 120],
        [NX + 30, NY + 160],
        [NX - 30, NY + 160],
        [NX - 90, NY + 120],
      ],
      smooth: true,
      fill: "#b58a5a",
      stock: "kraft",
      lift: 8,
      jmp: 0,
      extra: (w, h) =>
        Array.from(
          { length: 9 },
          (_, i) =>
            `<path d="M0 ${h * (0.1 + i * 0.1)}Q${w / 2} ${h * (0.2 + i * 0.1)} ${w} ${h * (0.1 + i * 0.1)}" stroke="#8a6a3a" stroke-width="5" fill="none"/>`,
        ).join(""),
    });
  }
  // le jeune coucou : énorme, il déborde du nid ; son bec s'ouvre tout grand
  const tEnvolC = tSeul - 0.5;
  group(
    {
      pivot: [NX, NY + 40],
      flow: true,
      show: (t) => t < tEnvolC,
      anim: (t) => ({
        y: -10 * Math.abs(Math.sin(t * 5)),
        r: 3 * Math.sin(t * 2.5),
        s: 1 + 0.04 * Math.sin(t * 5),
      }),
    },
    () => {
      P({
        pts: blob(NX, NY - 60, 170, 130, 14, 3, 0.06),
        smooth: true,
        fill: "#8b8f9a",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        extra: (w, h) =>
          Array.from(
            { length: 8 },
            (_, i) =>
              `<path d="M${w * 0.2} ${h * (0.5 + i * 0.06)}Q${w / 2} ${h * (0.56 + i * 0.06)} ${w * 0.8} ${h * (0.5 + i * 0.06)}" stroke="#5d6067" stroke-width="6" fill="none"/>`,
          ).join("") +
          `<ellipse cx="${w / 2}" cy="${h * 0.8}" rx="${w * 0.36}" ry="${h * 0.3}" fill="#e6e2d6" opacity=".5"/>`,
      });
      P({
        pts: oval(NX + 30, NY - 190, 84, 76, 22),
        smooth: true,
        fill: "#8b8f9a",
        stock: "sugar",
        lift: 8,
        jmp: 0,
      });
      for (const d of [-1, 1]) {
        P({
          pts: oval(NX + 30 + d * 34, NY - 212, 15, 15, 12),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
        P({
          pts: oval(NX + 32 + d * 34, NY - 210, 7, 7, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          jmp: 0,
        });
      }
      // le bec grand ouvert : un losange orange
      P({
        pts: [
          [NX - 10, NY - 176],
          [NX + 30, NY - 210],
          [NX + 70, NY - 176],
          [NX + 30, NY - 118],
        ],
        smooth: true,
        fill: "#f2812e",
        stock: "sugar",
        lift: 9,
        jmp: 0,
        pivot: [NX + 30, NY - 176],
        flow: true,
        anim: (t) => ({ sy: 0.5 + 0.5 * Math.abs(Math.sin(t * 6)) }),
        extra: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.52}" rx="${w * 0.26}" ry="${h * 0.26}" fill="#b5301c"/>`,
      });
    },
  );
  // la toute petite maman adoptive, qui lui apporte à manger
  oiseauVol(NX - 250, NY - 330, {
    s: 0.42,
    dos: "#a8875a",
    ventre: "#f1e6cf",
    queue: "courte",
    bat: (t) => t * 10,
    show: (t) => t > Z2 - 0.2 && t < tEnvolC + 0.3,
    anim: (t) => {
      const u = modulo((t - Z2) * 0.9, 1);
      return {
        x: 190 * Math.sin(u * Math.PI),
        y: 150 * Math.sin(u * Math.PI) + 6 * Math.sin(t * 20),
        r: 20 * Math.cos(u * Math.PI),
      };
    },
  });
  // … puis il s'envole, tout seul
  oiseauVol(NX, NY - 120, {
    s: 1.2,
    dos: "#8b8f9a",
    ventre: "#e6e2d6",
    aile: "#6d7078",
    queue: "courte",
    bec: "#f2812e",
    bat: (t) => t * 4.5,
    show: (t) => t >= tEnvolC,
    anim: (t) => ({
      x: 900 * E(t, tEnvolC, tJamais + 0.6) + 60 * (t - tEnvolC),
      y: -220 * E(t, tEnvolC, tEnvolC + 0.9) + 16 * Math.sin(t * 2.6),
      r: -14 * (1 - E(t, tEnvolC, tEnvolC + 1)),
    }),
    more: (q, b) =>
      // son baluchon
      P({
        ...b,
        pts: oval(...q(-30, 60), 30 * 1.2, 26 * 1.2, 12),
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 4,
        extra: dots("p-pois", 1),
      }),
  });
  // la photo de famille : deux silhouettes inconnues
  {
    const cx = 1500,
      cy = 330,
      g = {
        layer: "hud",
        jmp: 0,
        tin: tJamais - 0.4,
        tout: tArrive - 0.35,
        from: [300, -40, 12],
        to: [320, -60, 10],
        snd: false,
      };
    P({
      ...g,
      pts: rect(cx - 220, cy - 200, 440, 420, 4, 4),
      fill: "#f7f0dc",
      stock: "coton",
      lift: 10,
      rot: 4,
      snd: "pop",
    });
    P({
      ...g,
      pts: rect(cx - 190, cy - 170, 380, 300),
      fill: "#bfe0e6",
      stock: "fine",
      lift: 0,
      rim: false,
      rot: 4,
    });
    for (const d of [-1, 1]) {
      P({
        ...g,
        pts: blob(cx + d * 86, cy + 20, 70, 96, 12, d + 3, 0.08),
        smooth: true,
        fill: "#5d6067",
        stock: "sugar",
        lift: 4,
        rot: 4,
      });
      P({
        ...g,
        pts: rect(cx + d * 86 - 40, cy - 40, 80, 110),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        rot: 4,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="#f7f0dc">?</text>`,
      });
    }
    P({
      ...g,
      pts: rect(cx - 190, cy + 140, 380, 70),
      fill: "none",
      stock: "none",
      lift: 0,
      rim: false,
      rot: 4,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">papa ? maman ?</text>`,
    });
  }
  // la petite carte : il est arrivé !
  {
    const cx = 1500,
      cy = 340,
      g = { layer: "hud", jmp: 0, tin: tArrive - 0.2, from: [300, -40, -12], snd: false };
    P({
      ...g,
      pts: rect(cx - 220, cy - 220, 440, 460, 4, 4),
      fill: "#5fb0dc",
      stock: "coton",
      lift: 10,
      rot: -3,
      snd: "pop",
    });
    P({
      ...g,
      pts: [
        [cx - 200, cy - 200],
        [cx + 60, cy - 200],
        [cx + 20, cy - 130],
        [cx - 90, cy - 110],
        [cx - 200, cy - 150],
      ],
      smooth: false,
      fill: "#a6cf7a",
      stock: "coton",
      lift: 3,
      rot: -3,
    });
    P({
      ...g,
      pts: blob(cx + 10, cy + 70, 170, 150, 12, 9, 0.12),
      smooth: true,
      fill: "#eec87a",
      stock: "coton",
      lift: 3,
      rot: -3,
      extra: (w, h) => `<rect x="0" y="${h * 0.55}" width="${w}" height="${h}" fill="#7fb167"/>`,
    });
    for (let k = 0; k < 6; k++)
      P({
        ...g,
        tin: tArrive - 0.1 + k * 0.08,
        pts: oval(cx - 110 + k * 22, cy - 150 + k * 44, 9, 9, 8),
        smooth: true,
        fill: "#d9342b",
        stock: "none",
        lift: 4,
      });
    verdict(cx + 60, cy + 130, true, { layer: "hud", r: 70, tin: tMeme - 0.1 });
  }
  label(110, 70, "le Soleil, le jour", { tin: tSoleil - 0.2, tout: tEtoiles - 0.6 });
  label(110, 70, "les étoiles, la nuit", { tin: tEtoiles - 0.1, tout: tBoussole - 0.5 });
  label(110, 70, "le coucou voyage tout seul", { tin: tCoucou - 0.1, tout: tJamais - 0.6 });
  sfx(tEtoiles - 0.3, "chime", 0.35);
  sfx(tSentent, "vibreur", 0.2);
  sfx(Z2 + 0.2, "chatons", 0.3);
  sfx(tEnvolC, "whoosh", 0.35);
  S.cam = camKeys([
    [t0 - 0.2, { x: 900, y: 520, z: 1.12 }],
    [tComment, { x: 960, y: 530, z: 1.0 }, "out"],
    [tSoleil - 0.3, { x: 980, y: 520, z: 1.04 }, "lin"],
    [tSoleil + 0.3, { x: 1060, y: 470, z: 1.0 }, "io"],
    [tBoussole - 0.5, { x: 1040, y: 440, z: 1.04 }, "lin"],
    [tBoussole + 0.2, { x: HX + 90, y: HY - 30, z: 1.9 }, "io"],
    [tSentent - 0.2, { x: HX + 100, y: HY - 36, z: 2.0 }, "lin"],
    [tNord, { x: 900, y: 480, z: 1.1 }, "io"],
    [tPetits - 0.4, { x: 880, y: 500, z: 1.12 }, "lin"],
    [tParents, { x: 640, y: 560, z: 1.06 }, "io"],
    [Z2 - 0.01, { x: 620, y: 570, z: 1.1 }, "lin"],
    [Z2, { x: NX + 40, y: NY - 80, z: 1.5 }, "hold"],
    [tCoucou + 0.2, { x: NX + 60, y: NY - 60, z: 1.24 }, "out"],
    [tEnvolC, { x: NX + 80, y: NY - 70, z: 1.2 }, "lin"],
    [tJamais + 0.6, { x: NX + 760, y: NY - 240, z: 1.1 }, "io"],
    [FIN + 0.2, { x: NX + 1300, y: NY - 260, z: 1.06 }, "lin"],
  ]);
  S.ones = (t) =>
    (t > tBoussole - 0.3 && t < tBoussole + 1.6) ||
    (t > tPetits - 0.6 && t < tPetits + 0.6) ||
    (t > tEnvolC - 0.2 && t < tEnvolC + 1.2) ||
    (t > tCarte - 0.4 && t < tComment + 0.4);
}
