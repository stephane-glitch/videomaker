/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor I : les idées de Zoé, dans un cadre de nuages. 1) Le grain frotte, comme une allumette (non !).
//       2) La comète, c'est comme un camion de sable qui fuit (oui !). 3) Sept éléphants par jour : on les verrait tomber ! =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.4 },
  );
  cadreNuages("hud");
  // le fond commun : un ciel de jour
  P({
    pts: rect(-600, -500, 9600, 2100),
    fill: "#cfe8f7",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  // ================= 1) l'allumette =================
  const A0 = COUPE.ALLUMETTE,
    tFrottant = cue("c-2", "frottant"),
    tAllume = cue("c-2", "allume"),
    tAllumette = cue("c-2", "allumette"),
    tEssaye = cue("c-3", "essayé"),
    tNon = cue("c-3", "non"),
    A1 = COUPE.AIR,
    BY = 700, // le dessus de la boîte (le grattoir)
    GR = 95,
    gx = (t) =>
      kf(t, [
        [A0 - 0.3, 360],
        [tFrottant, 440, "lin"],
        [tAllume, 960, "lin"],
        [tAllumette + 0.6, 1120, "out"],
      ]),
    feu = (t) => t > tAllume - 0.05 && t < tNon - 0.05;
  // la table
  P({
    pts: rect(-600, 960, 3200, 800),
    fill: "#c99a6a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  // la boîte d'allumettes : le tiroir qui dépasse (avec ses allumettes), l'étui, le grattoir sur le dessus
  P({ pts: rect(1400, BY + 40, 330, 250, 3, 2), fill: "#e9dcc0", stock: "kraft", lift: 4, jmp: 0 });
  for (let k = 0; k < 5; k++) {
    P({
      pts: rect(1460, BY + 70 + k * 40, 250, 16, k, 1),
      fill: "#e8cf9a",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
    P({
      pts: oval(1696, BY + 78 + k * 40, 22, 17, 12),
      smooth: true,
      fill: "#d9342b",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  }
  P({
    pts: rect(240, BY, 1240, 300, 4, 2),
    fill: "#3d6fb8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      // l'étiquette : une étoile filante
      `<rect x="${w * 0.2}" y="${h * 0.3}" width="${w * 0.6}" height="${h * 0.58}" rx="16" fill="#fff6e0"/>` +
      `<path d="M${w * 0.3} ${h * 0.44}L${w * 0.6} ${h * 0.6}L${w * 0.6} ${h * 0.66}Z" fill="#ffd84a"/>` +
      `<path d="${poly(starPts(w * 0.62, h * 0.63, 46, 19, 5, -0.3))}" fill="#ffb02e"/>`,
  });
  P({
    pts: rect(240, BY - 6, 1240, 62, 5, 2),
    fill: "#6a3a2c",
    stock: "roche",
    lift: 7,
    jmp: 0,
    res: 1,
    extra: dots("p-half", 0.4),
  });
  // les étincelles du frottement
  for (let k = 0; k < 9; k++)
    P({
      pts: starPts(0, BY - 4, 32, 12, 4, k),
      fill: k % 2 ? "#ffd84a" : "#ff8a1f",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, BY - 4],
      flow: true,
      show: (t) => t > tFrottant - 0.1 && t < tAllume + 0.1,
      anim: (t) => {
        const u = (((t * 3.2 + k / 9) % 1) + 1) % 1;
        return {
          x: gx(t) - 70 - (90 + 60 * rnd(k)) * u,
          y: -(60 + 70 * rnd(k * 3)) * u + 120 * u * u,
          r: 300 * u,
          s: 1 - 0.6 * u,
        };
      },
    });
  // le grain : il frotte le grattoir, et s'allume
  group({ pivot: [0, BY - GR * 0.86], flow: true, anim: (t) => ({ x: gx(t) }) }, () => {
    group(
      {
        pivot: [0, BY - GR * 1.6],
        show: feu,
        flow: true,
        anim: (t) => ({ s: 0.3 + 0.7 * E(t, tAllume - 0.05, tAllume + 0.25) }),
      },
      () => {
        lueur(0, BY - GR * 1.7, 380, 380, "#ffb84a", { a: 0.75 });
        flammes(0, BY - GR * 1.05, 250, 250, { n: 3, lift: 3, show: feu });
      },
    );
    grain(0, BY - GR * 0.86, GR, {
      regard: 0.6,
      visage: (t) => (t < tAllume - 0.05 ? 1 : t < tNon - 0.05 ? 3 : 0),
      anim: (t) => ({
        r: t < tAllume ? -8 + 3 * Math.sin(t * 40) : 4 * Math.sin(t * 3),
        y: t < tAllume ? 2 * Math.sin(t * 50) : -8 * Math.abs(Math.sin(t * 3.4)),
      }),
    });
  });
  // « mais non » : la flamme s'éteint, un peu de fumée, et le panneau barré
  vapeur(1120, BY - 220, 3, {
    on: (t) => t > tNon - 0.05 && t < A1 + 0.4,
    h: 200,
    fill: "#b9b4c4",
  });
  interdit(1120, BY - 110, 230, { tin: tNon - 0.1, snd: "pop" });
  signe(1420, 330, "?", { tin: tAllumette + 0.3, tout: tEssaye + 0.6 });
  sfx(tFrottant, "gratte", 0.3);
  sfx(tAllume - 0.05, "feu", 0.3);
  // ================= 2) le camion de sable qui fuit =================
  const C0 = COUPE.CAMION,
    tCamion = cue("d-3", "camion"),
    tFuit = cue("d-3", "fuit"),
    tVoila = cue("d-4", "Voilà"),
    C1 = COUPE.TERRE,
    X2 = 3000,
    RY = 830, // la route
    cx = (t) => X2 + 760 + 290 * (t - C0); // le camion avance
  // les collines, la route
  P({
    pts: band(X2 - 600, X2 + 3000, 560, 1300, 5, 40, 300),
    smooth: true,
    fill: "#a8d68a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(X2 - 600, X2 + 3000, 660, 1300, 9, 30, 260),
    smooth: true,
    fill: "#8fc46a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (const [x, sc] of [
    [X2 + 300, 0.7],
    [X2 + 1250, 0.8],
    [X2 + 2050, 0.6],
    [X2 + 2500, 0.75],
  ])
    arbre(x, 690, { s: sc });
  maison(X2 + 1700, 690, { s: 0.5 });
  P({
    pts: rect(X2 - 600, RY - 40, 3600, 300, 3, 1),
    fill: "#6a6a72",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
    over: (w, h) =>
      Array.from(
        { length: 30 },
        (_, k) => `<rect x="${k * 130}" y="${h * 0.42}" width="70" height="12" fill="#f4f1e0"/>`,
      ).join(""),
  });
  // la traînée de sable, qui s'allonge derrière le camion
  P({
    pts: band(X2 + 200, X2 + 2600, RY - 22, RY + 6, 3, 8, 40),
    fill: "#e8cf8a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [X2 + 200, RY],
    flow: true,
    anim: (t) => ({ sx: clamp((cx(t) - 262 - (X2 + 200)) / 2400, 0.001, 1) }),
  });
  // le sable qui coule par le trou
  for (let k = 0; k < 7; k++)
    P({
      pts: oval(0, RY - 118, 9, 9, 8),
      smooth: true,
      fill: k % 2 ? "#e8cf8a" : "#d9b86a",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => {
        const u = (((t * 2.6 + k / 7) % 1) + 1) % 1;
        return { x: cx(t) - 262 - 30 * u + 8 * rnd(k), y: 100 * u * u };
      },
    });
  // le camion
  group(
    {
      pivot: [0, RY],
      flow: true,
      anim: (t) => ({ x: cx(t), y: -5 * Math.abs(Math.sin(t * 9)), r: 0.8 * Math.sin(t * 9) }),
    },
    () => {
      const b = { jmp: 0 };
      // la fumée du pot
      vapeur(230, RY - 250, 2, { h: 130, fill: "#b9b4c4" });
      // le tas de sable, la benne
      P({
        ...b,
        pts: blob(-110, RY - 262, 150, 62, 12, 5, 0.14),
        smooth: true,
        fill: "#e8cf8a",
        stock: "sugar",
        lift: 3,
      });
      P({
        ...b,
        pts: [
          [-280, RY - 260],
          [48, RY - 260],
          [30, RY - 110],
          [-262, RY - 110],
        ],
        fill: "#e0902e",
        stock: "sugar",
        lift: 5,
        over: (w, h) =>
          `<path d="M${w * 0.14} ${h * 0.1}v${h * 0.8}M${w * 0.4} ${h * 0.1}v${h * 0.8}M${w * 0.66} ${h * 0.1}v${h * 0.8}" stroke="#b96a1c" stroke-width="8"/><circle cx="${w * 0.03}" cy="${h * 0.93}" r="12" fill="#3a2a1c"/>`,
      });
      // le châssis, la cabine, le phare
      P({
        ...b,
        pts: rrect(-256, RY - 112, 500, 44, 10, 3),
        fill: "#3a3f4a",
        stock: "sugar",
        lift: 4,
      });
      P({
        ...b,
        pts: [
          [56, RY - 70],
          [56, RY - 240],
          [170, RY - 240],
          [236, RY - 160],
          [244, RY - 70],
        ],
        fill: "#ffd23f",
        stock: "sugar",
        lift: 6,
        over: (w, h) =>
          `<path d="M${w * 0.12} ${h * 0.1}h${w * 0.48}l${w * 0.3} ${h * 0.36}h${-w * 0.78}Z" fill="#bfe3f7"/><circle cx="${w * 0.34}" cy="${h * 0.34}" r="${h * 0.11}" fill="#b9b4c4"/><circle cx="${w * 0.27}" cy="${h * 0.24}" r="${h * 0.05}" fill="#b9b4c4"/><circle cx="${w * 0.41}" cy="${h * 0.24}" r="${h * 0.05}" fill="#b9b4c4"/>`,
      });
      P({
        ...b,
        pts: oval(238, RY - 96, 14, 18, 10),
        smooth: true,
        fill: "#fff6c8",
        stock: "sugar",
        lift: 3,
      });
      // les roues
      for (const wx of [-190, -70, 170])
        P({
          ...b,
          pts: oval(wx, RY - 52, 54, 54, 20),
          smooth: true,
          fill: "#2a2a30",
          stock: "roche",
          lift: 7,
          pivot: [wx, RY - 52],
          flow: true,
          anim: (t) => ({ r: (t - C0) * 300 }),
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.24}" fill="#c9d0dc"/><path d="M${w / 2} ${h * 0.28}v${h * 0.44}M${w * 0.28} ${h / 2}h${w * 0.44}" stroke="#6a7080" stroke-width="7"/>`,
        });
    },
  );
  verdict(X2 + 1500, 300, true, { r: 90, tin: tVoila - 0.05 });
  sfx(C0 + 0.1, "camion", 0.28);
  // ================= 3) sept éléphants en parachute =================
  const E0 = COUPE.PARACHUTES,
    tSept = cue("e-5", "Sept"),
    tJour = cue("e-5", "jour"),
    tVerrait = cue("e-5", "verrait"),
    tTomber = cue("e-5", "tomber"),
    E1 = COUPE.FINE,
    X3 = 6000,
    TOIT = 610; // le haut du toit de la maison du milieu
  cloud(X3 + 300, 200, 260, { fill: "#fff", lift: 2, drift: 12, wrap: 2600 });
  cloud(X3 + 1500, 330, 220, { fill: "#fff", lift: 2, drift: 8, wrap: 2600 });
  P({
    pts: band(X3 - 600, X3 + 3000, 890, 1400, 7, 30, 260),
    smooth: true,
    fill: "#8fc46a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  maison(X3 + 420, 930, { s: 0.5 });
  const mid = maison(X3 + 1000, 950, { s: 0.6 });
  maison(X3 + 1560, 930, { s: 0.48 });
  for (const [x, sc] of [
    [X3 + 130, 0.7],
    [X3 + 720, 0.55],
    [X3 + 1300, 0.6],
    [X3 + 1830, 0.75],
  ])
    arbre(x, 940, { s: sc * 0.8 });
  // un éléphant et son parachute ; (x, y) = ses pattes au moment de la coupe ; il descend à v px/s
  const para = (k, x, y, v, col, pose) => {
    const s = 0.78,
      // celui qui se pose sur le toit s'arrête là
      yy = (t) => (pose ? Math.min(y + v * (t - E0), pose) : y + v * (t - E0)),
      pos = (t) => pose && y + v * (t - E0) >= pose,
      tPose = pose ? E0 + (pose - y) / v : 1e9,
      HV = y - 330; // le bas de la voile
    group(
      {
        pivot: [x, HV - 60],
        flow: true,
        anim: (t) => ({
          y: yy(t) - y + (pos(t) ? -26 * Math.max(0, wob(t, tPose, 2.6, 4)) : 0),
          r: pos(t) ? 0 : 7 * Math.sin(t * 1.9 + k * 1.3),
        }),
      },
      () => {
        // les ficelles
        for (const d of [-1, 0, 1])
          P({
            pts: strip(
              [
                [x + d * 125, HV + 4],
                [x + d * 40, y - 150],
              ],
              5,
            ),
            fill: "#6a5a4a",
            stock: "none",
            lift: 0,
            jmp: 0,
            rim: false,
            shade: 0,
          });
        // la voile : un demi-rond à rayures ; elle s'affaisse quand il se pose
        P({
          pts: [
            ...Array.from({ length: 13 }, (_, i) => {
              const a = Math.PI + (i / 12) * Math.PI;
              return [x + 160 * Math.cos(a), HV + 130 * Math.sin(a)];
            }),
            [x + 107, HV + 22],
            [x + 53, HV],
            [x, HV + 22],
            [x - 53, HV],
            [x - 107, HV + 22],
          ],
          fill: col,
          stock: "sugar",
          lift: 5,
          jmp: 0,
          pivot: [x, HV + 20],
          flow: true,
          anim: (t) => ({
            sy: pos(t) ? 1 - 0.45 * E(t, tPose, tPose + 0.4) : 1 + 0.04 * Math.sin(t * 5 + k),
          }),
          over: (w, h) =>
            `<path d="M${w * 0.5} 0L${w * 0.33} ${h}h${w * 0.34}Z" fill="#fff" opacity=".75"/><path d="M${w * 0.14} ${h * 0.34}L${w * 0.08} ${h}h${-w * 0.08}Z" fill="#fff" opacity=".75"/><path d="M${w * 0.86} ${h * 0.34}L${w * 0.92} ${h}h${w * 0.08}Z" fill="#fff" opacity=".75"/>`,
        });
        elephant(x, y, { s });
      },
    );
  };
  para(0, X3 + 200, 600, 40, "#e0473a");
  para(1, X3 + 480, 470, 48, "#3d7fb8");
  para(2, X3 + 760, 640, 34, "#e0a23a");
  para(
    3,
    X3 + 1000,
    460,
    (mid.top[1] + 16 - 460) / (tTomber + 0.1 - E0),
    "#5f9a4c",
    mid.top[1] + 16,
  );
  para(4, X3 + 1270, 560, 44, "#e86a8a");
  para(5, X3 + 1540, 450, 40, "#6a5aa8");
  para(6, X3 + 1800, 620, 36, "#3d9a8a");
  onomato("BOING !", tTomber + 0.1, X3 + 1330, 800, { size: 100 });
  sfx(tTomber + 0.1, "pop-gros", 0.36);
  sfx(E0 + 0.1, "vent", 0.22);
  // ---------- la caméra ----------
  S.cam = camKeys([
    // l'allumette
    [A0 - 0.3, { x: 820, y: 600, z: 1.12 }],
    [tFrottant, { x: 860, y: 600, z: 1.16 }, "lin"],
    [tAllume + 0.2, { x: 1010, y: 580, z: 1.26 }, "io"],
    [tEssaye, { x: 1060, y: 580, z: 1.3 }, "lin"],
    [tNon + 0.2, { x: 1090, y: 590, z: 1.2 }, "io"],
    [A1 + 0.3, { x: 1100, y: 590, z: 1.16 }, "lin"],
    // le camion
    [C0 - 0.3, { x: X2 + 900, y: 600, z: 1.1 }, "hold"],
    [tFuit, { x: X2 + 1080, y: 620, z: 1.2 }, "lin"],
    [tVoila, { x: X2 + 1200, y: 600, z: 1.08 }, "io"],
    [C1 + 0.3, { x: X2 + 1300, y: 600, z: 1.05 }, "lin"],
    // les parachutes
    [E0 - 0.3, { x: X3 + 1000, y: 500, z: 0.96 }, "hold"],
    [tVerrait, { x: X3 + 1000, y: 520, z: 1.0 }, "lin"],
    [tTomber + 0.3, { x: X3 + 1010, y: 560, z: 1.16 }, "io"],
    [E1 + 0.3, { x: X3 + 1015, y: 565, z: 1.2 }, "lin"],
  ]);
  S.ones = (t) =>
    (t > tFrottant - 0.1 && t < tAllume + 0.4) || (t > tTomber - 0.2 && t < tTomber + 0.6);
}
