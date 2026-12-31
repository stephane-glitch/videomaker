/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor S : la comète. 1) De près : une grosse boule de glace sale. 2) De loin : elle tourne autour du Soleil sur une
//       route très allongée ; près de lui, sa glace s'évapore et elle sème de la poussière tout le long de sa route.
//       3) La Terre fait son tour : chaque année, à la même date, elle traverse cette route pleine de poussière. =====
{
  const S = set(
    "S",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.3 },
  );
  const S0 = COUPE.COMETE,
    tComete = cue("d-2", "comète"),
    tGlace = cue("d-2", "glace"),
    tSale = cue("d-2", "sale"),
    O0 = COUPE.ORBITE,
    tSoleil = cue("d-2", "Soleil"),
    tApproche = cue("d-2", "approche"),
    tEvapore = cue("d-2", "évapore"),
    tSeme = cue("d-2", "sème"),
    tLong = cue("d-2", "long"),
    tRoute = cue("d-2", "route"),
    S1 = COUPE.CAMION,
    // la Terre
    T0 = COUPE.TERRE,
    tAnnee = cue("d-4", "année"),
    tDate = cue("d-4", "date"),
    tTraverse = cue("d-4", "traverse"),
    tPleine = cue("d-4", "pleine"),
    T1 = COUPE.PLUIE,
    // le Soleil, la route de la comète (une ellipse très allongée), celle de la Terre (un rond)
    SX = 760,
    SY = 540,
    CXE = 1515,
    AE = 945,
    BE = 568,
    RT = 330,
    route = (e) => [CXE + AE * Math.cos(e), SY - BE * Math.sin(e)],
    // où en est la comète sur sa route (elle va bien plus vite près du Soleil)
    eCom = (t) =>
      t > S1 + 1
        ? 1.9 * Math.PI
        : kf(t, [
            [O0 - 0.3, 0.3 * Math.PI],
            [tApproche, 0.78 * Math.PI, "in"],
            [tEvapore, 1.0 * Math.PI, "lin"],
            [tSeme + 0.1, 1.22 * Math.PI, "lin"],
            [S1 + 0.4, 1.62 * Math.PI, "out"],
          ]),
    // le point où la route de la Terre croise celle de la comète
    EX = 0.805 * Math.PI,
    X = route(EX),
    PHI0 = Math.atan2(X[1] - SY, X[0] - SX),
    tX1 = tAnnee + 0.1,
    tX2 = tDate + 0.05,
    tX3 = tTraverse + 0.15,
    phi = (t) =>
      t < T0 - 1
        ? PHI0 + 1.2 + (t - O0) * 2.6 // pendant le passage de la comète : elle fait ses tours, tranquille
        : PHI0 +
          kf(t, [
            [T0 - 0.4, -TAU * 0.86],
            [tX1, 0, "lin"],
            [tX2, TAU, "lin"],
            [tX3, 2 * TAU, "out"],
            [T1 + 0.4, 2 * TAU + 0.05, "lin"],
          ]),
    terrePos = (t) => [SX + RT * Math.cos(phi(t)), SY + RT * Math.sin(phi(t))];
  // ---------- le fond : l'espace ----------
  P({
    layer: "sky",
    pts: rect(-2600, -1800, 14000, 4800),
    fill: "#0d1130",
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 7; k++)
    lueur(-600 + k * 900, 100 + 800 * rnd(k * 3), 1000, 760, k % 2 ? "#3a3f8a" : "#5a3a8a", {
      layer: "sky",
      a: 0.35,
    });
  semis(-1800, -1200, 4800, 2300, 260, { layer: "sky", r: 8, seed: 21 });
  // ================= 1) la comète, de près =================
  const KX = 8960,
    KY = 540;
  semis(7600, -200, 10400, 1300, 60, { r: 9, seed: 31 });
  // un halo de givre autour d'elle
  lueur(KX, KY, 760, 700, "#9fd0ff", { a: 0.4 });
  comete(KX, KY, 270, {
    res: 1,
    visage: (t) => (t < tComete - 0.1 ? 0 : 1),
    anim: (t) => ({
      r: 5 * Math.sin(t * 0.9),
      y: 14 * Math.sin(t * 1.3),
      s: 1 + 0.06 * Math.max(0, wob(t, tComete - 0.1, 3, 5)),
    }),
  });
  // « de glace » : des cristaux qui brillent dessus
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9 + 0.3,
      rr = 120 + 110 * rnd(k);
    P({
      pts: starPts(KX + rr * Math.cos(a), KY + rr * 0.8 * Math.sin(a), 30, 9, 4, 0),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [KX + rr * Math.cos(a), KY + rr * 0.8 * Math.sin(a)],
      flow: true,
      show: (t) => t > tGlace - 0.1 + k * 0.05,
      anim: (t) => ({ s: 0.5 + 0.6 * Math.abs(Math.sin(t * 4 + k)), r: 20 * Math.sin(t * 2 + k) }),
    });
  }
  // « sale » : de petits nuages de poussière qui s'en détachent
  for (let k = 0; k < 6; k++) {
    const a = -0.6 + k * 1.1;
    P({
      pts: blob(KX + 250 * Math.cos(a), KY + 220 * Math.sin(a), 46, 36, 9, k, 0.2),
      smooth: true,
      fill: "#8a7f78",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.8,
      pivot: [KX + 250 * Math.cos(a), KY + 220 * Math.sin(a)],
      flow: true,
      show: (t) => t > tSale - 0.1,
      anim: (t) => {
        const u = lin(t, tSale - 0.1, tSale + 1.4);
        return {
          x: 150 * Math.cos(a) * u,
          y: 130 * Math.sin(a) * u,
          s: 0.4 + 0.9 * u,
          a: 1 - 0.7 * u,
        };
      },
    });
  }
  carte(960, 940, "une comète", {
    layer: "hud",
    fs: 76,
    res: 1,
    tin: tComete - 0.05,
    tout: O0,
    from: [0, 90, -5],
  });
  sfx(tSale - 0.1, "souffle", 0.26);
  // ================= 2) et 3) le Soleil, la route de la comète, la route de la Terre =================
  // la route de la comète : des pointillés
  for (let k = 0; k < 96; k++) {
    const e0 = (k / 96) * TAU,
      e1 = ((k + 0.5) / 96) * TAU;
    P({
      pts: strip([route(e0), route(e1)], 6),
      fill: "#8fa4e8",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.55,
      res: 0.8,
    });
  }
  // la route de la Terre : un rond en pointillés (on la montre quand on parle d'elle)
  for (let k = 0; k < 44; k++) {
    const a0 = (k / 44) * TAU,
      a1 = ((k + 0.5) / 44) * TAU;
    P({
      pts: strip(
        [
          [SX + RT * Math.cos(a0), SY + RT * Math.sin(a0)],
          [SX + RT * Math.cos(a1), SY + RT * Math.sin(a1)],
        ],
        6,
      ),
      fill: "#7fd0a0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.75,
      show: (t) => t > T0 - 0.5,
    });
  }
  soleil(SX, SY, 112);
  // la poussière semée le long de la route : chaque grain apparaît quand la comète est passée par là
  const ND = 130;
  for (let k = 0; k < ND; k++) {
    const e = (k / ND) * TAU,
      p = route(e),
      dx = 26 * (rnd(k * 3 + 1) - 0.5),
      dy = 26 * (rnd(k * 5 + 2) - 0.5),
      r = 5 + 5 * rnd(k * 7);
    P({
      pts: starPts(p[0] + dx, p[1] + dy, r * 1.5, r * 0.6, 4, k),
      fill: k % 3 ? "#ffe9a0" : "#ffd070",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [p[0] + dx, p[1] + dy],
      flow: true,
      show: (t) => t > T0 - 0.5 || (e > 0.3 * Math.PI && eCom(t) > e + 0.03),
      anim: (t) => ({
        s: 0.7 + 0.5 * Math.abs(Math.sin(t * 3 + k * 1.7)),
        r: 40 * Math.sin(t + k),
      }),
    });
  }
  // plus serrée là où passe la Terre
  for (let k = 0; k < 26; k++) {
    const e = EX + (rnd(k * 3) - 0.5) * 0.16,
      p = route(e),
      px = p[0] + 70 * (rnd(k * 5 + 1) - 0.5),
      py = p[1] + 70 * (rnd(k * 7 + 2) - 0.5),
      r = 4 + 4 * rnd(k);
    P({
      pts: starPts(px, py, r * 1.5, r * 0.6, 4, k),
      fill: "#ffe9a0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [px, py],
      flow: true,
      show: (t) => t > T0 - 0.5,
      anim: (t) => ({ s: 0.7 + 0.5 * Math.abs(Math.sin(t * 3.4 + k)) }),
    });
  }
  // la comète sur sa route : sa queue pointe toujours à l'opposé du Soleil, et grandit quand elle s'en approche
  const comPos = (t) => route(eCom(t)),
    dist = (t) => {
      const p = comPos(t);
      return Math.hypot(p[0] - SX, p[1] - SY);
    },
    queue = (t) => clamp(1.55 - dist(t) / 620, 0, 1.25);
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const p = comPos(t);
        return { x: p[0], y: p[1] };
      },
    },
    () => {
      // la queue (deux voiles : le gaz, bleu ; la poussière, jaune pâle)
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => {
            const p = comPos(t);
            return { r: (Math.atan2(p[1] - SY, p[0] - SX) * 180) / Math.PI };
          },
        },
        () => {
          for (const [col, len, w, rot, al] of [
            ["#fff0b8", 420, 70, 12, 0.6],
            ["#a8d8ff", 520, 46, -4, 0.75],
          ])
            P({
              pts: [
                [0, -w / 2],
                [len, 0],
                [0, w / 2],
              ],
              fill: col,
              stock: "none",
              lift: 0,
              jmp: 0,
              rim: false,
              shade: 0,
              alpha: al,
              rot,
              pivot: [0, 0],
              flow: true,
              anim: (t) => ({
                sx: Math.max(0.001, queue(t)) * (1 + 0.05 * Math.sin(t * 9)),
                sy: 0.4 + 0.6 * Math.min(1, queue(t)),
              }),
            });
        },
      );
      lueur(0, 0, 150, 150, "#bfe0ff", {
        a: 0.7,
        flow: true,
        anim: (t) => ({ s: 0.6 + 0.9 * Math.min(1, queue(t)) }),
      });
      comete(0, 0, 40, {
        lift: 3,
        visage: (t) => (queue(t) > 0.7 ? 2 : queue(t) > 0.1 ? 1 : 0),
        anim: (t) => ({ r: 8 * Math.sin(t * 2) }),
      });
    },
  );
  sfx(tEvapore - 0.2, "gresille", 0.26);
  // la Terre sur sa route
  group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const p = terrePos(t);
        return { x: p[0], y: p[1] };
      },
    },
    () => {
      terre(0, 0, 40, { spin: 0.2 });
    },
  );
  // à chaque passage dans la poussière : un éclat
  for (const tx of [tX1, tX2, tX3]) {
    lueur(X[0], X[1], 220, 220, "#fff6c8", {
      a: 0.95,
      flow: true,
      show: (t) => t > tx - 0.05 && t < tx + 0.5,
      anim: (t) => ({ s: 0.3 + 1.2 * lin(t, tx - 0.05, tx + 0.5), a: 1 - lin(t, tx, tx + 0.5) }),
    });
    sfx(tx, "chime", 0.3);
  }
  // la Terre dans la poussière : de tout petits traits de lumière sur son bord
  for (let k = 0; k < 7; k++) {
    const a = -2.4 + k * 0.5,
      t0 = tX3 + 0.25 + k * 0.22;
    filante(
      X[0] + 150 * Math.cos(a),
      X[1] + 150 * Math.sin(a),
      X[0] + 44 * Math.cos(a),
      X[1] + 44 * Math.sin(a),
      t0,
      0.3,
      {
        len: 60,
        r: 7,
        reste: 0.15,
      },
    );
  }
  // le compteur des années, fixe à l'écran
  const annees = (t) => (t < tX1 ? 0 : t < tX2 ? 1 : t < tX3 ? 2 : 3);
  P({
    layer: "hud",
    pts: rrect(110, 110, 470, 170, 30, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tAnnee - 0.3,
    tout: T1,
    from: [-90, 0, -5],
    over: (w, h) =>
      `<text x="${w * 0.36}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="74" fill="#fff6e0">année</text>`,
  });
  compteur(456, 130, 1, annees, {
    layer: "hud",
    w: 92,
    h: 130,
    fill: "#fff6e0",
    jmp: 0,
    g: { tin: tX1 - 0.05, tout: T1, res: 1 },
  });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // la comète, de près
    [S0 - 0.3, { x: KX + 40, y: KY, z: 0.92 }],
    [tGlace, { x: KX + 20, y: KY, z: 1.0 }, "lin"],
    [O0 - 0.02, { x: KX, y: KY, z: 1.1 }, "lin"],
    // de loin : toute sa route
    [O0, { x: CXE - 40, y: SY, z: 0.6 }, "hold"],
    [tSoleil + 0.3, { x: CXE - 80, y: SY, z: 0.62 }, "lin"],
    [tApproche + 0.5, { x: SX + 200, y: SY - 60, z: 1.0 }, "io"],
    [tEvapore + 0.5, { x: SX + 60, y: SY, z: 1.16 }, "lin"],
    [tSeme + 0.6, { x: SX + 420, y: SY + 60, z: 0.8 }, "io"],
    [tRoute, { x: CXE - 60, y: SY, z: 0.6 }, "io"],
    [S1 + 0.3, { x: CXE - 40, y: SY, z: 0.58 }, "lin"],
    // la Terre fait ses tours
    [T0 - 0.3, { x: SX + 300, y: SY, z: 0.86 }, "hold"],
    [tX2, { x: SX + 220, y: SY - 30, z: 0.94 }, "lin"],
    [tX3 + 0.3, { x: X[0] + 40, y: X[1] + 60, z: 1.9 }, "io"],
    [T1 + 0.3, { x: X[0] + 30, y: X[1] + 40, z: 2.1 }, "lin"],
  ]);
  S.ones = (t) => (t > tApproche && t < tSeme + 0.5) || (t > T0 && t < T1);
}
