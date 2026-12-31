/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor L : la savane, en fin de journée. Cinq lycaons se réveillent, se rassemblent,
//       éternuent l'un après l'autre (on compte les voix)… et la meute part chasser. =====
{
  const S = set(
    "L",
    [
      ["sky", 0.1],
      ["loin", 0.4],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const AN = COUPE.ANIMAUX,
    tEternuent0 = cue("e-5", "éternuent"),
    LY = COUPE.LYCAONS,
    tLycaons = cue("e-6", "lycaons"),
    tSauvages = cue("e-6", "sauvages"),
    tEternuent = cue("e-6", "éternuent"),
    RA = COUPE.RASSEMBLE,
    tRassemblent = cue("e-6", "rassemblent"),
    VO = COUPE.VOTE,
    tPartir = cue("e-6", "partir"),
    FN = COUPE.FIN,
    SOL = 860,
    // le premier éternuement (le chef), puis le vote : quatre éternuements
    AT0 = tEternuent + 0.1,
    VT = [VO + 0.75, VO + 1.3, VO + 1.85, VO + 2.4],
    DEPART = tPartir + 0.25,
    // les cinq lycaons : où ils dorment, où ils se rassemblent, quand ils éternuent
    MEUTE = [
      { x0: 420, x1: 640, sn: [VT[1]], s: 0.9 },
      { x0: 800, x1: 900, sn: [VT[3]], s: 1.0 },
      { x0: 1160, x1: 1180, sn: [AT0, VT[0]], s: 1.12 }, // le chef
      { x0: 1540, x1: 1460, sn: [VT[2]], s: 0.96 },
      { x0: 1860, x1: 1730, sn: [], s: 0.88 },
    ];
  // un lycaon vu de profil, tourné vers la droite ; (x, y) = le sol sous son ventre. o : s, debout(t) → 0 couché .. 1 debout,
  //     sn (instants où il éternue), queue(t), anim, show
  function lycaon(x, y, o = {}) {
    const s = o.s ?? 1,
      q = (dx, dy) => [x + dx * s, y + dy * s],
      O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n),
      deb = o.debout || (() => 1),
      sn = o.sn || [],
      tchi = (t) => sn.reduce((m, e) => Math.max(m, Math.max(0, wob(t, e, 3, 5))), 0),
      H = 120; // la hauteur des pattes
    return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
      // les pattes (elles se replient quand il est couché)
      for (const dx of [-112, -76, 70, 104])
        P({
          pts: strip([q(dx, -H - 10), q(dx + 4, 0)], 22 * s, 16 * s),
          fill: dx === -76 || dx === 70 ? "#3a2c22" : "#c98f4a",
          stock: "kraft",
          lift: 2,
          jmp: 0,
          pivot: q(dx, -H - 10),
          flow: true,
          anim: (t) => ({
            sy: 0.12 + 0.88 * deb(t),
            y: (1 - deb(t)) * H * s,
            r: 8 * Math.sin(t * 9 + dx) * (o.trotte && o.trotte(t) ? 1 : 0),
          }),
        });
      // le corps, la queue, le cou et la tête : ils montent quand il se lève
      group(
        { pivot: q(0, -H), flow: true, anim: (t) => ({ y: (1 - deb(t)) * (H - 26) * s }) },
        () => {
          // la queue (son bout est blanc)
          group(
            {
              pivot: q(-130, -H - 40),
              flow: true,
              anim: (t) => ({ r: (o.queue ? o.queue(t) : 0) + 10 * Math.sin(t * 2 + x) }),
            },
            () => {
              P({
                pts: strip([q(-130, -H - 40), q(-200, -H + 20)], 20 * s, 26 * s),
                fill: "#3a2c22",
                stock: "kraft",
                lift: 2,
                jmp: 0,
              });
              P({
                pts: O(-206, -H + 30, 20, 26),
                smooth: true,
                fill: "#fffdf6",
                stock: "coton",
                lift: 2,
                jmp: 0,
              });
            },
          );
          // le corps tacheté
          P({
            pts: O(0, -H - 40, 150, 62, 20),
            smooth: true,
            fill: "#c98f4a",
            stock: "kraft",
            lift: 4,
            jmp: 0,
            over: (w, h) =>
              `<ellipse cx="${w * 0.24}" cy="${h * 0.4}" rx="${w * 0.12}" ry="${h * 0.24}" fill="#3a2c22"/><ellipse cx="${w * 0.52}" cy="${h * 0.66}" rx="${w * 0.14}" ry="${h * 0.2}" fill="#3a2c22"/><ellipse cx="${w * 0.74}" cy="${h * 0.34}" rx="${w * 0.1}" ry="${h * 0.2}" fill="#3a2c22"/><ellipse cx="${w * 0.4}" cy="${h * 0.3}" rx="${w * 0.07}" ry="${h * 0.14}" fill="#fffdf6"/><ellipse cx="${w * 0.66}" cy="${h * 0.7}" rx="${w * 0.07}" ry="${h * 0.13}" fill="#fffdf6"/>`,
          });
          // le cou et la tête : la tête plonge quand il éternue
          group(
            {
              pivot: q(120, -H - 60),
              flow: true,
              anim: (t) => ({ r: 26 * tchi(t) - 14 * (1 - deb(t)) + 3 * Math.sin(t * 1.4 + x) }),
            },
            () => {
              P({
                pts: strip([q(110, -H - 50), q(176, -H - 120)], 62 * s, 50 * s),
                fill: "#c98f4a",
                stock: "kraft",
                lift: 3,
                jmp: 0,
              });
              // les grandes oreilles rondes
              for (const d of [0, 1])
                P({
                  pts: O(160 + d * 54, -H - 196, 34, 42),
                  smooth: true,
                  fill: "#3a2c22",
                  stock: "kraft",
                  lift: 3,
                  jmp: 0,
                  pivot: q(160 + d * 54, -H - 160),
                  flow: true,
                  anim: (t) => ({
                    r:
                      (d ? 8 : -8) +
                      12 * Math.sin(t * 3 + x + d) * (deb(t) < 0.5 ? 0.4 : 1) -
                      30 * tchi(t),
                  }),
                  over: (w, h) =>
                    `<ellipse cx="${w / 2}" cy="${h * 0.56}" rx="${w * 0.26}" ry="${h * 0.3}" fill="#e9b9a0"/>`,
                });
              // la tête, le museau sombre, l'œil, la truffe
              P({
                pts: O(196, -H - 138, 58, 50),
                smooth: true,
                fill: "#c98f4a",
                stock: "kraft",
                lift: 4,
                jmp: 0,
              });
              P({
                pts: O(250, -H - 122, 44, 30),
                smooth: true,
                fill: "#3a2c22",
                stock: "kraft",
                lift: 3,
                jmp: 0,
              });
              P({
                pts: O(290, -H - 128, 12, 10, 8),
                smooth: true,
                fill: "#17120e",
                stock: "none",
                lift: 1,
                jmp: 0,
              });
              for (const ferme of [0, 1])
                P({
                  pts: O(206, -H - 148, 12, ferme ? 3 : 12, 10),
                  smooth: true,
                  fill: ferme ? "#17120e" : "#fffdf6",
                  stock: "none",
                  lift: 1,
                  jmp: 0,
                  show: (t) => (deb(t) < 0.3 || tchi(t) > 0.2) === !!ferme,
                  over: ferme
                    ? undefined
                    : (w, h) =>
                        `<circle cx="${w * 0.6}" cy="${h * 0.5}" r="${h * 0.3}" fill="#17120e"/>`,
                });
            },
          );
        },
      );
    });
  }
  // ---------- le ciel du soir, le soleil bas, les collines ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1200, 6000, 3400),
    fill: "#f7b46a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  lueur(960, 300, 2400, 700, "#ffd98a", { layer: "sky", a: 0.8 });
  P({
    layer: "sky",
    pts: oval(1380, 560, 210, 210, 28),
    smooth: true,
    fill: "#ffe98a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  P({
    layer: "loin",
    pts: band(-1500, 4500, 640, 1400, 7, 50, 420),
    smooth: true,
    fill: "#c97f3a",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.5,
  });
  // un acacia : un tronc fin, une ombrelle plate
  const acacia = (x, y, s, layer) => {
    P({
      layer,
      pts: strip(
        curve(
          [
            [x, y],
            [x + 20 * s, y - 180 * s],
            [x - 10 * s, y - 330 * s],
          ],
          6,
        ),
        34 * s,
        18 * s,
      ),
      fill: "#5a3a22",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    P({
      layer,
      pts: strip(
        [
          [x - 4 * s, y - 250 * s],
          [x + 130 * s, y - 350 * s],
        ],
        14 * s,
        8 * s,
      ),
      fill: "#5a3a22",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
    for (let k = 0; k < 4; k++)
      P({
        layer,
        pts: blob(
          x - 150 * s + k * 110 * s,
          y - 370 * s - 16 * s * (k % 2),
          130 * s,
          44 * s,
          12,
          k + 2,
          0.12,
        ),
        smooth: true,
        fill: k % 2 ? "#6f8f3a" : "#5f7f34",
        stock: "coton",
        lift: 3,
        jmp: 0,
      });
  };
  acacia(240, 700, 1.3, "loin");
  acacia(2100, 680, 0.9, "loin");
  // le sol, les touffes d'herbe sèche
  P({
    pts: rect(-1500, SOL - 40, 6000, 1000, 4, 3),
    fill: "#e0a04a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 0.5,
  });
  const touffe = (x, y, s) => {
    for (let k = 0; k < 5; k++)
      P({
        pts: [
          [x + (k - 2) * 16 * s, y],
          [x + (k - 2) * 30 * s, y - (70 + 20 * (k % 2)) * s],
          [x + (k - 2) * 16 * s + 12 * s, y],
        ],
        fill: k % 2 ? "#c9b04a" : "#b89a3a",
        stock: "none",
        lift: 1,
        jmp: 0,
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ r: 4 * Math.sin(t * 1.5 + x + k) }),
      });
  };
  [
    [120, SOL - 30, 1],
    [660, SOL - 36, 0.8],
    [1320, SOL - 34, 0.9],
    [2020, SOL - 30, 1.1],
  ].forEach(([x, y, s]) => touffe(x, y, s));
  // ---------- la meute ----------
  const lever = (k) => (k === 2 ? tLycaons - 0.3 : RA + 0.15 + (k % 3) * 0.12),
    part = (t) => lin(t, DEPART, DEPART + 1.3);
  MEUTE.forEach((m, k) => {
    const xr = (t) => lerp(m.x0, m.x1, E(t, RA + 0.4 + k * 0.05, tRassemblent + 0.5));
    lycaon(0, 0, {
      s: m.s,
      sn: m.sn,
      debout: (t) => E(t, lever(k), lever(k) + 0.35),
      queue: (t) => (t > RA ? 24 * Math.sin(t * 12 + k) : 0),
      trotte: (t) => (t > RA + 0.4 && t < tRassemblent + 0.5) || t > DEPART,
      anim: (t) => ({
        x: xr(t) + 2600 * part(t) ** 1.6,
        y:
          SOL +
          20 * (k % 2) -
          12 *
            Math.abs(Math.sin(t * 10 + k)) *
            ((t > RA + 0.4 && t < tRassemblent + 0.5) || t > DEPART ? 1 : 0),
      }),
    });
    m.sn.forEach((e, j) => {
      // le petit nuage de l'éternuement, devant la truffe
      souffle(e, m.x1 + 300 * m.s, SOL + 20 * (k % 2) - 250 * m.s, -10, {
        n: 3,
        portee: 150,
        dur: 0.5,
        gouttes: 4,
        s: 0.6,
      });
      sfx(e - 0.02, "lycaon", 0.4);
      onomato("tchi !", e, m.x1 > 1100 ? 1180 : 420, 150 + 60 * ((k + j) % 2), {
        size: 84,
        k: k + j,
        dur: 0.5,
        halo: 1.2,
      });
    });
  });
  // la poussière du départ
  for (let k = 0; k < 8; k++)
    P({
      pts: blob(0, 0, 80, 50, 10, k + 2, 0.14),
      smooth: true,
      fill: "#f0c98a",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.8,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > DEPART + 0.1 + k * 0.06 && t < DEPART + 2.2,
      anim: (t) => {
        const v = lin(t, DEPART + 0.1 + k * 0.06, DEPART + 2.0);
        return { x: 760 + k * 130 + 200 * v, y: SOL - 30 - 120 * v, s: 0.4 + 1.2 * v, a: 1 - v };
      },
    });
  sfx(DEPART, "whoosh", 0.34);
  // ---------- les étiquettes, le compte des voix ----------
  signe(1500, 300, "?", { tin: tEternuent0 - 0.2, tout: LY - 0.3 });
  carte(960, 960, "des lycaons", {
    layer: "hud",
    fs: 78,
    res: 1,
    tin: tLycaons - 0.1,
    tout: tEternuent - 0.4,
    from: [0, 90, -5],
  });
  batons(VT, { x: 130, y: 100, tout: FN });
  // ---------- la caméra ----------
  S.cam = camKeys([
    // et les animaux ?
    [AN, { x: 1100, y: 560, z: 0.9 }],
    [LY - 0.02, { x: 1140, y: 570, z: 0.98 }, "lin"],
    // les lycaons : le chef se lève… et éternue
    [LY, { x: 1250, y: SOL - 200, z: 1.7 }, "hold"],
    [tEternuent, { x: 1290, y: SOL - 210, z: 1.86 }, "lin"],
    [RA - 0.02, { x: 1300, y: SOL - 210, z: 1.9 }, "lin"],
    // ils se rassemblent
    [RA, { x: 1140, y: 560, z: 0.9 }, "hold"],
    [VO - 0.02, { x: 1180, y: 590, z: 1.04 }, "lin"],
    // le vote
    [VO, { x: 1230, y: SOL - 190, z: 1.26 }, "hold"],
    [DEPART, { x: 1240, y: SOL - 190, z: 1.34 }, "lin"],
    [DEPART + 1.2, { x: 1340, y: 580, z: 1.06 }, "io"],
    [FN + 0.3, { x: 1360, y: 580, z: 1.08 }, "lin"],
  ]);
  S.ones = (t) => VT.some((e) => t > e - 0.05 && t < e + 0.4) || (t > AT0 - 0.05 && t < AT0 + 0.4);
}
