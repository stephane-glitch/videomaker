/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== pièces en plus pour l'épisode 69 =====
// le pingouin (le petit pingouin torda, celui du nord) ; (x, y) = milieu du corps, tourné vers la droite.
// o : s, vol(t) → 0 posé, debout | 1 en vol, anim, show, layer
function pingouin(x, y, o = {}) {
  const s = o.s ?? 1,
    vol = o.vol || (() => 1),
    b = { layer: o.layer, jmp: 0 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    group({ pivot: [x, y + 10 * s], flow: true, anim: (t) => ({ r: -62 * (1 - vol(t)) }) }, () => {
      // la queue
      P({
        ...b,
        pts: [
          [x - 40 * s, y - 8 * s],
          [x - 78 * s, y + 2 * s],
          [x - 40 * s, y + 10 * s],
        ],
        fill: NOIRM,
        stock: "none",
        lift: 1,
      });
      // les pattes
      P({
        ...b,
        pts: [
          [x - 30 * s, y + 14 * s],
          [x - 60 * s, y + 30 * s],
          [x - 34 * s, y + 26 * s],
        ],
        fill: "#3a3f4c",
        stock: "none",
        lift: 0,
      });
      P({
        ...b,
        pts: oval(x, y, 50 * s, 27 * s, 18),
        smooth: true,
        fill: NOIRM,
        stock: "coton",
        lift: 3,
        over: (w, h) =>
          `<ellipse cx="${w * 0.52}" cy="${h * 0.84}" rx="${w * 0.42}" ry="${h * 0.3}" fill="${BLANCM}"/>`,
      });
      // la tête et le gros bec noir à trait blanc
      P({
        ...b,
        pts: [
          [x + 56 * s, y - 28 * s],
          [x + 92 * s, y - 24 * s],
          [x + 98 * s, y - 10 * s],
          [x + 58 * s, y - 2 * s],
        ],
        fill: "#23262e",
        stock: "sugar",
        lift: 2,
        over: (w, h) =>
          `<path d="M${w * 0.62} ${h * 0.12}L${w * 0.6} ${h * 0.86}" stroke="#fff" stroke-width="${4 * s}" stroke-linecap="round"/>`,
      });
      P({
        ...b,
        pts: oval(x + 44 * s, y - 16 * s, 22 * s, 20 * s, 14),
        smooth: true,
        fill: NOIRM,
        stock: "coton",
        lift: 3,
        over: (w, h) =>
          `<circle cx="${w * 0.62}" cy="${h * 0.4}" r="${5 * s}" fill="#fff"/><circle cx="${w * 0.66}" cy="${h * 0.4}" r="${2.6 * s}" fill="${INK}"/>`,
      });
      // l'aile : repliée quand il est posé, elle bat quand il vole
      group(
        {
          pivot: [x + 4 * s, y - 8 * s],
          flow: true,
          anim: (t) => ({
            r: lerp(-118, 38 * Math.sin(t * 17 + x), vol(t)),
            sy: lerp(0.55, 1, vol(t)),
          }),
        },
        () =>
          P({
            ...b,
            pts: [
              [x - 18 * s, y - 6 * s],
              [x + 22 * s, y - 6 * s],
              [x - 6 * s, y - 92 * s],
            ],
            smooth: false,
            fill: "#3a3f4c",
            stock: "coton",
            lift: 4,
          }),
      );
    });
  });
}
// un manchot empereur vu de profil, tourné vers la droite ; (x, y) = son talon.
// o : s, penche(t) → angle (négatif : il bascule en arrière, sur les talons et la queue), aile(t), tete(t), ventre (1 = ventre plein),
//     anim, show, layer, more(q, b)
function manchotProfil(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    b = { layer: o.layer, jmp: 0 },
    V = o.ventre ?? 0;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    group({ pivot: [x, y], flow: true, anim: (t) => ({ r: o.penche ? o.penche(t) : 0 }) }, () => {
      // la queue : courte et raide
      P({
        ...b,
        pts: [q(-34, -70), q(-112, -22), q(-20, -34)],
        fill: "#23262e",
        stock: "sugar",
        lift: 2,
      });
      // la patte : le talon en arrière, les doigts vers l'avant
      P({
        ...b,
        pts: [q(-12, -40), q(22, -40), q(26, -14), q(96, -12), q(100, 0), q(-8, 0), q(-16, -10)],
        fill: "#3a3f4c",
        stock: "sugar",
        lift: 3,
        over: (w, h) =>
          `<path d="M${w * 0.62} ${h * 0.74}h${w * 0.3}M${w * 0.5} ${h * 0.86}h${w * 0.3}" stroke="#23262e" stroke-width="${3 * s}" stroke-linecap="round"/>`,
      });
      // le corps
      P({
        ...b,
        pts: oval(...q(10, -214), 104 * s, 190 * s, 22),
        smooth: true,
        fill: NOIRM,
        stock: "coton",
        lift: 5,
      });
      // le ventre blanc, côté droit
      P({
        ...b,
        pts: oval(...q(46 + V * 14, -196), (66 + V * 26) * s, 160 * s, 20),
        smooth: true,
        fill: BLANCM,
        stock: "coton",
        lift: 1,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.56}" cy="${h * 0.03}" rx="${w * 0.5}" ry="${h * 0.17}" fill="${JAUNEM}" opacity=".85"/>`,
      });
      // l'aileron
      group(
        {
          pivot: q(4, -300),
          flow: true,
          anim: (t) => ({ r: o.aile ? o.aile(t) : 6 + 5 * Math.sin(t * 2 + x) }),
        },
        () =>
          P({
            ...b,
            pts: oval(...q(-6, -200), 30 * s, 104 * s, 14),
            smooth: true,
            fill: "#23262e",
            stock: "coton",
            lift: 4,
          }),
      );
      // la tête
      group(
        {
          pivot: q(14, -370),
          flow: true,
          anim: (t) => ({ r: o.tete ? o.tete(t) : 3 * Math.sin(t * 1.4 + x) }),
        },
        () => {
          P({
            ...b,
            pts: [q(66, -440), q(176, -416), q(66, -400)],
            fill: "#4a4f5c",
            stock: "sugar",
            lift: 2,
            over: (w, h) =>
              `<path d="M${w * 0.1} ${h * 0.7}L${w * 0.7} ${h * 0.62}" stroke="#f0a24a" stroke-width="${5 * s}" stroke-linecap="round"/>`,
          });
          P({
            ...b,
            pts: oval(...q(16, -420), 74 * s, 70 * s, 18),
            smooth: true,
            fill: NOIRM,
            stock: "coton",
            lift: 5,
            over: (w, h) =>
              `<ellipse cx="${w * 0.34}" cy="${h * 0.7}" rx="${w * 0.16}" ry="${h * 0.22}" fill="${JAUNEM}"/><circle cx="${w * 0.68}" cy="${h * 0.4}" r="${10 * s}" fill="#fff"/><circle cx="${w * 0.71}" cy="${h * 0.4}" r="${5.4 * s}" fill="${INK}"/>`,
          });
        },
      );
      if (o.more) o.more(q, b);
    });
  });
}
// ===== Décor N : le globe. Le pingouin vit au nord, et il vole ; le manchot empereur vit tout en bas, en Antarctique =====
{
  const S = set(
    "N",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const N0 = COUPE.GLOBE,
    FIN = COUPE.BANQ2,
    GX = 960,
    GC = 720,
    R = 430,
    tPing = cue("b-1", "pingouin"),
    tNord = cue("b-1", "nord"),
    tVole = cue("b-1", "vole"),
    tEmp = cue("b-1", "empereur"),
    tAnt = cue("b-1", "Antarctique"),
    tQuar = cue("b-1", "quarante"),
    tourne = (t) => 180 * E(t, tVole + 0.55, tEmp + 0.1);
  // la nuit de l'espace et ses étoiles
  P({
    pts: rect(-900, -900, 3700, 2900),
    fill: "#1c2447",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      Array.from({ length: 70 }, (_, i) => {
        const r = 2 + 4 * rnd(i * 3 + 1);
        return `<circle cx="${f1(rnd(i * 7 + 2) * w)}" cy="${f1(rnd(i * 5 + 3) * h)}" r="${f1(r)}" fill="#fff" opacity="${f1(0.4 + 0.5 * rnd(i))}"/>`;
      }).join(""),
  });
  lueur(GX, GC, R + 150, R + 150, "#8fc4ff", { a: 0.45 });
  group({ pivot: [GX, GC], flow: true, anim: (t) => ({ r: tourne(t) }) }, () => {
    // la mer
    P({
      pts: oval(GX, GC, R, R, 40),
      smooth: true,
      fill: "#4f9fd2",
      stock: "coton",
      lift: 6,
      jmp: 0,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#fff" opacity=".13"/>`,
    });
    // les continents
    [
      [-170, -150, 150, 110, 3],
      [150, -70, 120, 150, 5],
      [-60, 90, 130, 90, 8],
      [210, 150, 90, 70, 11],
      [-250, 60, 70, 110, 13],
    ].forEach(([dx, dy, rx, ry, seed]) =>
      P({
        pts: blob(GX + dx, GC + dy, rx, ry, 11, seed, 0.22),
        smooth: true,
        fill: seed % 2 ? "#86b96c" : "#9cc47a",
        stock: "coton",
        lift: 2,
        jmp: 0,
      }),
    );
    // la glace du nord (petite) et celle du sud (grande : l'Antarctique)
    P({
      pts: blob(GX, GC - R + 66, 170, 58, 12, 4, 0.1),
      smooth: true,
      fill: "#f6fbff",
      stock: "coton",
      lift: 3,
      jmp: 0,
    });
    P({
      pts: blob(GX, GC + R - 84, 250, 80, 14, 9, 0.08),
      smooth: true,
      fill: "#f6fbff",
      stock: "coton",
      lift: 3,
      jmp: 0,
    });
    // le pingouin : posé sur la glace du nord, puis il s'envole et tourne au-dessus
    const vol = (t) => E(t, tVole - 0.35, tVole - 0.05);
    pingouin(GX, GC - R - 6, {
      s: 1.15,
      vol,
      anim: (t) => {
        const v = vol(t),
          a = (t - tVole) * 2.6;
        return {
          x: v * 280 * Math.sin(a),
          y: -v * (150 + 50 * Math.sin(a * 2)) - 16 * wob(t, tPing + 0.3, 4, 6),
          sx: v > 0.5 && Math.cos(a) < 0 ? -1 : 1,
        };
      },
    });
    // le manchot : la tête en bas… tant que le globe n'a pas tourné
    group({ pivot: [GX, GC], flow: true, anim: () => ({ r: 180 }) }, () => {
      manchot(GX, GC - R + 26, {
        s: 0.62,
        ailes: (t, e) => 8 + 5 * Math.sin(t * 2) + 60 * wob(t, tAnt, 3, 4),
        anim: (t) => ({ r: 4 * Math.sin(t * 3.4), y: -20 * wob(t, tEmp + 0.2, 4, 6) }),
      });
      for (const [dx, sc, d] of [
        [-150, 0.5, 1],
        [140, 0.46, -1],
        [-90, 0.42, -1],
      ])
        mini(GX + dx, GC - R + 40 + Math.abs(dx) * 0.12, {
          s: sc,
          d,
          anim: (t) => ({ r: 5 * Math.sin(t * 4 + dx) }),
        });
    });
  });
  sfx(tVole - 0.3, "whoosh", 0.22);
  // un peu de neige qui passe
  rafales(-200, 2400, 9, (t) => t > tEmp);
  label(120, 100, "AU NORD : LE PINGOUIN", { tin: tNord - 0.3, tout: tVole + 0.5 });
  label(120, 100, "AU SUD : LE MANCHOT", { tin: tEmp + 0.15, tout: tQuar - 0.45 });
  carteTxt(1400, 80, 420, 240, "−40 °C", {
    tin: tQuar - 0.3,
    rot: 3,
    from: [80, -60, 10],
    ink: "#2c5fa8",
    fs: 110,
  });
  S.cam = camKeys([
    [N0 - 0.1, { x: 960, y: 330, z: 1.12 }],
    [tNord - 0.2, { x: 960, y: 320, z: 1.18 }, "lin"],
    [tNord + 0.3, { x: 960, y: 250, z: 1.6 }, "io"],
    [tVole - 0.3, { x: 960, y: 246, z: 1.66 }, "lin"],
    [tVole + 0.3, { x: 960, y: 300, z: 1.2 }, "io"],
    [tEmp + 0.1, { x: 960, y: 330, z: 1.14 }, "lin"],
    [tAnt - 0.2, { x: 960, y: 326, z: 1.18 }, "lin"],
    [tAnt + 0.4, { x: 960, y: 190, z: 1.9 }, "io"],
    [FIN + 0.3, { x: 960, y: 186, z: 2.0 }, "lin"],
  ]);
}
