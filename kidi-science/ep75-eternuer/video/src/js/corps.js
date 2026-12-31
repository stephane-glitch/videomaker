/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor D : le corps en coupe, vu de face. Le compte à rebours de l'éternuement.
//       Trois : on inspire (les poumons se remplissent). Deux : tout se ferme (la gorge comme une porte, les yeux),
//       les muscles serrent les poumons, la pression monte. Un : la porte s'ouvre, l'air jaillit. =====
{
  const S = set(
    "D",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const TS = COUPE.TROIS,
    tInspires = cue("c-2", "inspires"),
    tPoumons = cue("c-2", "poumons"),
    TE = COUPE.TETE,
    DX = COUPE.DEUX,
    tFerme = cue("c-4", "ferme"),
    GO = COUPE.GORGE,
    tPorte = cue("c-4", "porte"),
    tClaque = cue("c-4", "gorge") + 0.45, // la porte claque
    PP = COUPE.PAUPIERES,
    tYeux = cue("c-4", "yeux"),
    MU = COUPE.MUSCLES,
    tSerrent = cue("c-4", "serrent"),
    PR = COUPE.PRESSION,
    tCoince = cue("c-4", "coincé"),
    tMonte = cue("c-4", "monte"),
    SD = COUPE.SODA,
    UN = COUPE.UN,
    tOuvre = cue("c-6", "s'ouvre"),
    JA = COUPE.JAILLIT,
    CX = 960,
    CORPS = "#f1d9bd",
    GY = 392, // la porte de la gorge
    // le volume des poumons : 1 = au repos
    vol = (t) =>
      t < DX - 1
        ? 0.86 + 0.34 * E(t, tInspires - 0.2, tPoumons + 0.9)
        : t < UN
          ? 1.2 - 0.14 * E(t, tSerrent - 0.1, tSerrent + 0.5)
          : 1.06 - 0.3 * E(t, tOuvre + 0.05, tOuvre + 0.5),
    fermee = (t) =>
      t < tOuvre
        ? E(t, tClaque - 0.2, tClaque) * (t > DX - 1 ? 1 : 0)
        : 1 - E(t, tOuvre, tOuvre + 0.12),
    serre = (t) =>
      t > DX - 1 && t < tOuvre + 0.3
        ? E(t, tSerrent - 0.1, tSerrent + 0.4) * (1 - E(t, tOuvre, tOuvre + 0.3))
        : 0,
    pression = (t) =>
      t > DX - 1 && t < tOuvre
        ? E(t, tSerrent, tMonte + 0.5)
        : t >= tOuvre
          ? 1 - E(t, tOuvre, tOuvre + 0.4)
          : 0,
    // l'air cogne sous la porte fermée
    COGNE = [0.55, 0.77, 1.05, 1.27].map((d) => tClaque + d),
    tMuscles = cue("c-4", "muscles"),
    yeuxFermes = (t) => (t > DX - 1 && t < JA + 1 ? E(t, tYeux - 0.2, tYeux) : 0);
  // ---------- le fond ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1500, 5000, 4200),
    fill: "#cfe3ee",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  // ---------- la silhouette : la tête, le cou, le buste ----------
  P({
    pts: rrect(CX - 430, 470, 860, 1300, 200, 10),
    fill: CORPS,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  P({
    pts: rect(CX - 100, 300, 200, 220, 2, 1),
    fill: CORPS,
    stock: "sugar",
    lift: 0,
    jmp: 0,
    rim: false,
  });
  P({
    pts: oval(CX, 130, 230, 220, 28),
    smooth: true,
    fill: CORPS,
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
  });
  // le visage : les yeux (et leurs paupières), le nez, la bouche
  for (const d of [-1, 1]) {
    P({
      pts: oval(CX + d * 86, 96, 40, 40, 16),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 0,
      jmp: 0,
    });
    P({
      pts: oval(CX + d * 86, 100, 17, 17, 10),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({
        y: t < TE ? -8 : 6,
        x: t > PP - 0.2 && t < tYeux ? 12 * Math.sin((t - PP) * 9) : 0,
      }),
    });
    // la paupière : elle tombe à « tes yeux aussi »
    P({
      pts: (() => {
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          const a = Math.PI + (i / 12) * Math.PI;
          pts.push([CX + d * 86 + 44 * Math.cos(a), 96 + 44 * Math.sin(a)]);
        }
        return pts;
      })(),
      smooth: true,
      fill: "#e6c8a6",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [CX + d * 86, 52],
      flow: true,
      anim: (t) => ({
        sy:
          0.25 +
          1.8 * yeuxFermes(t) +
          0.22 * Math.max(0, wob(t, tYeux, 4, 5)) +
          0.07 * yeuxFermes(t) * Math.sin(t * 24),
      }),
    });
  }
  P({
    pts: oval(CX, 170, 22, 16, 10),
    smooth: true,
    fill: "#e6b9a0",
    stock: "none",
    lift: 1,
    jmp: 0,
  });
  // la bouche : grande ouverte quand on inspire, serrée ensuite, ouverte au « tchoum »
  const bouche = (svg, show) =>
    P({
      pts: rect(CX - 70, 200, 140, 90),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show,
      free: svg,
    });
  bouche(
    `<ellipse cx="${CX}" cy="244" rx="34" ry="30" fill="#7a1f2a"/>`,
    (t) => t < TE || t > tOuvre,
  );
  bouche(
    `<path d="M${CX - 34} 244h68" stroke="#7a1f2a" stroke-width="10" stroke-linecap="round"/>`,
    (t) => t >= TE && t <= tOuvre,
  );
  // ---------- la trachée, la gorge ----------
  P({
    pts: strip(
      [
        [CX, 300],
        [CX, 640],
      ],
      92,
    ),
    fill: "#f7b9b2",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 9 },
        (_, i) =>
          `<rect x="0" y="${f1(110 + i * 26)}" width="${w}" height="9" fill="#e58f86" opacity=".7"/>`,
      ).join(""),
  });
  for (const d of [-1, 1])
    P({
      pts: strip(
        [
          [CX, 620],
          [CX + d * 120, 700],
        ],
        60,
        46,
      ),
      fill: "#f7b9b2",
      stock: "sugar",
      lift: 1,
      jmp: 0,
    });
  // ---------- les poumons ----------
  for (const d of [-1, 1])
    P({
      pts: blob(CX + d * 185, 800, 150, 230, 16, d + 3, 0.06),
      smooth: true,
      fill: "#f2a6a8",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [CX + d * 110, 690],
      flow: true,
      anim: (t) => ({
        sx: vol(t) * (1 - 0.06 * serre(t)),
        sy: vol(t),
        x: 3 * pression(t) * Math.sin(t * 50 + d),
      }),
    });
  // le diaphragme : un muscle en dôme sous les poumons ; il descend quand on inspire, il pousse quand on serre
  {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      pts.push([CX - 400 + 800 * u, 1090 - 70 * Math.sin(Math.PI * u)]);
    }
    for (let i = 16; i >= 0; i--) {
      const u = i / 16;
      pts.push([CX - 400 + 800 * u, 1140 - 70 * Math.sin(Math.PI * u)]);
    }
    P({
      pts,
      smooth: true,
      fill: "#c2493f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: 60 * (vol(t) - 0.86) - 80 * serre(t) }),
    });
  }
  // les muscles des côtés : deux bandes rouges qui serrent
  for (const d of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      pts.push([CX + d * (372 + 26 * Math.sin(Math.PI * u)), 600 + 440 * u]);
    }
    for (let i = 12; i >= 0; i--) {
      const u = i / 12;
      pts.push([CX + d * (410 + 10 * Math.sin(Math.PI * u)), 600 + 440 * u]);
    }
    P({
      pts,
      smooth: true,
      fill: "#c2493f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      anim: (t) => ({
        x:
          -d *
          (62 * serre(t) -
            30 * (vol(t) - 0.86) -
            26 *
              Math.sin(Math.PI * lin(t, tSerrent - 0.55, tSerrent - 0.05)) *
              (t > tSerrent - 0.55 && t < tSerrent - 0.05 ? 1 : 0)),
        sx: 1 + 0.5 * Math.max(0, wob(t, tMuscles, 3.5, 5)) + 0.12 * serre(t) * Math.sin(t * 30),
      }),
    });
  }
  // ---------- l'air : de petites billes bleues ----------
  const NB = 16,
    place = (k) => {
      const d = k % 2 ? 1 : -1,
        j = Math.floor(k / 2);
      return [CX + d * (130 + 46 * (j % 3)), 700 + 52 * Math.floor(j / 3) * 1.6 + 30 * (j % 2)];
    };
  for (let k = 0; k < NB; k++) {
    const [px, py] = place(k),
      t0 = tInspires - 0.5 + k * 0.09,
      t1 = tOuvre + 0.02 + k * 0.035;
    bille(0, 0, 21, "#8fd3ff", {
      lift: 5,
      visage: (t) => (pression(t) > 0.4 ? 1 : 0),
      show: (t) => t > t0 && t < t1 + 0.6,
      anim: (t) => {
        // elle entre par le haut, descend la trachée, se range dans un poumon
        const u = E(t, t0, t0 + 0.9),
          v = lin(t, t1, t1 + 0.6),
          enX = u < 0.6 ? CX + 20 * Math.sin(k) : lerp(CX, px, (u - 0.6) / 0.4),
          enY = u < 0.6 ? lerp(-140, 640, u / 0.6) : lerp(640, py, (u - 0.6) / 0.4),
          k2 = pression(t);
        if (v > 0) {
          // à la fin : elle remonte la trachée, sort par la bouche et jaillit vers nous
          if (v < 0.2) return { x: lerp(px, CX, v / 0.2), y: lerp(py, 630, v / 0.2), s: 0.86 };
          if (v < 0.45)
            return { x: CX + 10 * Math.sin(k * 2), y: lerp(630, 250, (v - 0.2) / 0.25), s: 0.86 };
          const w = (v - 0.45) / 0.55,
            ang = k * 2.4;
          return {
            x: CX + Math.cos(ang) * 1150 * w,
            y: 250 + Math.sin(ang) * 820 * w,
            s: 0.86 + 1.5 * w,
          };
        }
        return {
          x: enX + (6 + 10 * k2) * Math.sin(t * (4 + 26 * k2) + k * 1.7) * (u >= 1 ? 1 : 0),
          y:
            enY +
            (5 + 8 * k2) * Math.cos(t * (3 + 22 * k2) + k) * (u >= 1 ? 1 : 0) -
            30 * serre(t) * (u >= 1 ? 0.4 : 0),
          s: 1 - 0.14 * k2,
        };
      },
    });
  }
  // ---------- la porte de la gorge (elle claque, puis s'ouvre d'un coup) ----------
  P({
    pts: rrect(CX - 62, GY - 14, 16, 28, 6, 2),
    fill: "#8a5a34",
    stock: "kraft",
    lift: 2,
    jmp: 0,
  });
  P({
    pts: rrect(CX - 50, GY - 12, 104, 24, 8, 3),
    fill: "#c0694a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    pivot: [CX - 50, GY],
    flow: true,
    anim: (t) => ({
      r:
        -84 * (1 - fermee(t)) -
        6 * Math.max(0, wob(t, tClaque, 4, 6)) -
        COGNE.reduce((m, c) => m + 7 * Math.max(0, wob(t, c, 5, 8)), 0) +
        2.5 * pression(t) * Math.sin(t * 46) -
        16 * Math.max(0, wob(t, tOuvre + 0.12, 3, 4)),
    }),
    over: (w, h) => `<circle cx="${w * 0.84}" cy="${h * 0.5}" r="6" fill="#f2c230"/>`,
  });
  // deux billes d'air remontent et cognent sous la porte fermée (plan serré seulement)
  [-1, 1].forEach((d, k) => {
    const c0 = tClaque + 0.2 + k * 0.2,
      mes = COGNE.filter((_, i) => i % 2 === k);
    bille(CX + d * 22, 0, 19, "#8fd3ff", {
      lift: 4,
      visage: () => 1,
      show: (t) => t > c0 && t < PP,
      anim: (t) => {
        // elle arrive d'en bas, puis elle saute cogner la porte et retombe
        const saut = mes.reduce(
          (m, c) => Math.max(m, t < c ? EASES.out(lin(t, c - 0.16, c)) : 1 - lin(t, c, c + 0.2)),
          0,
        );
        return {
          y: GY + 36 + 62 * (1 - saut) + 160 * (1 - E(t, c0, c0 + 0.3)),
          x: 4 * Math.sin(t * 7 + k),
          sy: 1 - 0.18 * mes.reduce((m, c) => Math.max(m, Math.max(0, wob(t, c, 4, 9))), 0),
        };
      },
    });
  });
  COGNE.forEach((c) => sfx(c, "poc", 0.16));
  sfx(tClaque, "porte", 0.4);
  sfx(tOuvre, "pop-gros", 0.4);
  sfx(tOuvre + 0.05, "whoosh", 0.4);
  sfx(tInspires - 0.4, "souffle", 0.3);
  // le souffle qui sort par le haut
  souffle(tOuvre + 0.22, CX - 30, 250, 150, { n: 4, portee: 380, dur: 0.7, gouttes: 5 });
  souffle(tOuvre + 0.22, CX + 30, 250, 30, { n: 4, portee: 380, dur: 0.7, gouttes: 5 });
  // ---------- le compte à rebours ----------
  chiffre(3, { tin: TS + 0.15, tout: TE, fill: "#3a9d6e" });
  chiffre(2, { tin: DX + 0.1, tout: SD, fill: "#f2b134" });
  chiffre(1, { tin: UN + 0.1, tout: JA, fill: ROUGE });
  // ---------- la pression : un cadran dont l'aiguille monte dans le rouge ----------
  group({ layer: "hud", pivot: [260, 250], show: (t) => t > PR - 0.1 && t < SD }, () => {
    P({
      layer: "hud",
      pts: oval(260, 250, 170, 170, 28),
      smooth: true,
      fill: "#fffdf6",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      res: 1,
      tin: PR - 0.05,
      tout: SD,
      from: [-120, 0, -20],
    });
    P({
      layer: "hud",
      pts: rect(100, 90, 320, 320),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      res: 1,
      show: (t) => t > PR + 0.1 && t < SD,
      free: `<path d="M150 314a126 126 0 0 1 60 -172" stroke="#3a9d6e" stroke-width="26" fill="none"/><path d="M210 142a126 126 0 0 1 106 2" stroke="#f2b134" stroke-width="26" fill="none"/><path d="M316 144a126 126 0 0 1 54 170" stroke="#e0473a" stroke-width="26" fill="none"/>`,
    });
    P({
      layer: "hud",
      pts: [
        [252, 262],
        [260, 130],
        [268, 262],
      ],
      fill: INK,
      stock: "none",
      lift: 1,
      jmp: 0,
      res: 1,
      pivot: [260, 256],
      flow: true,
      show: (t) => t > PR + 0.1 && t < SD,
      anim: (t) => ({
        r:
          -110 +
          215 * E(t, PR + 0.2, tMonte + 0.6) +
          5 * Math.sin(t * 40) * E(t, tMonte, tMonte + 0.5),
      }),
    });
    P({
      layer: "hud",
      pts: oval(260, 256, 20, 20, 12),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 1,
      jmp: 0,
      res: 1,
      show: (t) => t > PR + 0.1 && t < SD,
    });
  });
  sfx(PR + 0.2, "gonfle", 0.3);
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // trois : tu inspires
      [TS, { x: CX, y: 560, z: 0.86 }],
      [tPoumons, { x: CX, y: 700, z: 1.04 }, "io"],
      [TE + 0.3, { x: CX, y: 760, z: 1.16 }, "lin"],
    ]),
    cam2 = camKeys([
      // deux : tout se ferme
      [DX, { x: CX, y: 600, z: 0.9 }],
      [GO - 0.02, { x: CX, y: 590, z: 0.96 }, "lin"],
      // la gorge, comme une porte
      [GO, { x: CX + 10, y: GY + 10, z: 2.7 }, "hold"],
      [PP - 0.02, { x: CX + 10, y: GY, z: 2.9 }, "lin"],
      // les yeux aussi
      [PP, { x: CX, y: 130, z: 2.1 }, "hold"],
      [MU - 0.02, { x: CX, y: 136, z: 2.24 }, "lin"],
      // les muscles serrent les poumons
      [MU, { x: CX, y: 820, z: 1.14 }, "hold"],
      [PR - 0.02, { x: CX, y: 830, z: 1.22 }, "lin"],
      // la pression monte
      [PR, { x: CX + 60, y: 700, z: 1.0 }, "hold"],
      [SD + 0.3, { x: CX + 40, y: 680, z: 1.12 }, "lin"],
    ]),
    cam3 = camKeys([
      // un : la porte s'ouvre d'un coup
      [UN, { x: CX, y: 620, z: 1.1 }],
      [tOuvre - 0.1, { x: CX, y: 520, z: 1.3 }, "io"],
      [JA + 0.3, { x: CX, y: 260, z: 1.2 }, "io"],
    ]);
  S.cam = (t) => (t < (TE + DX) / 2 ? cam1(t) : t < (SD + UN) / 2 ? cam2(t) : cam3(t));
  S.jump = jumpAt([
    [tClaque, 0.4],
    [tOuvre + 0.05, 0.8],
  ]);
  S.ones = (t) => pression(t) > 0.3 || (t > tOuvre - 0.1 && t < tOuvre + 0.8);
}
