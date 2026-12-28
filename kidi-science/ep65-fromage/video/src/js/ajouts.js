/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== pièces en plus pour la refonte du 28/12/2026 =====
// une vache laitière blanche à taches noires, vue de profil ; (x, y) = ses sabots. o : s, d, tete(t), queue(t), anim, show
function vacheLait(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    X0 = (a, b) => Math.min(q(a, 0)[0], q(b, 0)[0]),
    BL = "#fbf8f0";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    group(
      {
        pivot: q(-200, -300),
        flow: true,
        anim: (t) => ({ r: d * (o.queue ? o.queue(t) : 12 * Math.sin(t * 3 + x)) }),
      },
      () => {
        P({
          jmp: 0,
          pts: strip([q(-200, -300), q(-236, -200), q(-226, -110)], 12 * s, 8 * s),
          smooth: true,
          fill: BL,
          stock: "coton",
          lift: 2,
        });
        P({
          jmp: 0,
          pts: oval(...q(-224, -92), 16 * s, 30 * s, 10),
          smooth: true,
          fill: INK,
          stock: "coton",
          lift: 2,
        });
      },
    );
    for (const dx of [-150, -96, 96, 150])
      P({
        jmp: 0,
        pts: rect(X0(dx - 17, dx + 17), y - 170 * s, 34 * s, 170 * s, dx, 2),
        fill: Math.abs(dx) > 100 ? BL : "#e6e0d2",
        stock: "coton",
        lift: 2,
        over: (w, h) => `<rect y="${h - 22 * s}" width="${w}" height="${22 * s}" fill="#5a4630"/>`,
      });
    P({
      jmp: 0,
      pts: oval(...q(-70, -150), 50 * s, 38 * s, 12),
      smooth: true,
      fill: "#f0a8b0",
      stock: "coton",
      lift: 2,
    });
    P({
      jmp: 0,
      pts: rrect(X0(-210, 210), y - 380 * s, 420 * s, 230 * s, 90 * s, 6),
      fill: BL,
      stock: "coton",
      lift: 5,
      extra: (w, h) =>
        `<ellipse cx="${w * (d > 0 ? 0.26 : 0.74)}" cy="${h * 0.3}" rx="${w * 0.17}" ry="${h * 0.3}" fill="${INK}"/><ellipse cx="${w * (d > 0 ? 0.62 : 0.38)}" cy="${h * 0.72}" rx="${w * 0.14}" ry="${h * 0.3}" fill="${INK}"/><ellipse cx="${w * (d > 0 ? 0.84 : 0.16)}" cy="${h * 0.16}" rx="${w * 0.1}" ry="${h * 0.2}" fill="${INK}"/>`,
    });
    group(
      {
        pivot: q(190, -330),
        flow: true,
        anim: (t) => ({ r: d * (o.tete ? o.tete(t) : 4 * Math.sin(t * 1.4 + x)) }),
      },
      () => {
        for (const e of [-1, 1])
          P({
            jmp: 0,
            pts: [q(214 + e * 34, -430), q(226 + e * 60, -486), q(238 + e * 30, -436)],
            fill: "#e9dcc0",
            stock: "sugar",
            lift: 2,
          });
        P({
          jmp: 0,
          pts: rrect(X0(180, 300), y - 440 * s, 120 * s, 170 * s, 44 * s, 5),
          fill: BL,
          stock: "coton",
          lift: 5,
          over: (w, h) =>
            `<ellipse cx="${w * (d > 0 ? 0.2 : 0.8)}" cy="${h * 0.2}" rx="${w * 0.3}" ry="${h * 0.3}" fill="${INK}"/><circle cx="${w * (d > 0 ? 0.62 : 0.38)}" cy="${h * 0.32}" r="${8 * s}" fill="${INK}"/>`,
        });
        P({
          jmp: 0,
          pts: oval(...q(246, -292), 62 * s, 40 * s, 14),
          smooth: true,
          fill: "#f0a8b0",
          stock: "coton",
          lift: 5,
          over: (w, h) =>
            `<circle cx="${w * 0.34}" cy="${h * 0.42}" r="${6 * s}" fill="#a85a66"/><circle cx="${w * 0.66}" cy="${h * 0.42}" r="${6 * s}" fill="#a85a66"/>`,
        });
      },
    );
  });
}
// une tranche d'emmental (la pâte et sa croûte) avec n trous ; (x, y) = le milieu du bas. o : w, h, plus les options de P
const tranche = (x, y, n, o = {}) => {
  const w = o.w ?? 360,
    h = o.h ?? 230;
  return P({
    pts: rrect(x - w / 2, y - h, w, h, 40, 5),
    fill: JAUNE,
    stock: "coton",
    lift: 6,
    jmp: 0,
    ...o,
    extra: (W, H) =>
      `<rect width="${W}" height="${H}" rx="40" fill="none" stroke="${CROUTE}" stroke-width="22"/>` +
      trousSvg(
        W,
        H,
        [
          [0.3, 0.4, 30],
          [0.66, 0.56, 34],
          [0.5, 0.26, 20],
          [0.22, 0.7, 22],
          [0.8, 0.3, 24],
          [0.44, 0.72, 26],
          [0.84, 0.76, 16],
          [0.16, 0.26, 14],
          [0.62, 0.84, 14],
        ].slice(0, n),
        (w / 360) * 1,
      ) +
      (o.visage
        ? `<g transform="translate(${W * 0.25} ${H * 0.2}) scale(1.6)">${frimousse(W * 0.3, H * 0.4, 1.6, { bouche: "o" })}</g>`
        : ""),
  });
};
// une carte avec un grand texte, fixe à l'écran
const carteAj = (x, y, w, h, txt, o = {}) =>
  P({
    layer: "hud",
    jmp: 0,
    lift: 8,
    stock: "sugar",
    fill: "#fbf8f0",
    rot: 3,
    from: [80, -60, 10],
    ...o,
    pts: rect(x, y, w, h, 3, 3),
    over: (W, H) =>
      `<text x="${W / 2}" y="${H * (o.ty ?? 0.68)}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${o.fs ?? 84}" fill="${o.ink || INK}">${txt}</text>`,
  });
// le cadre de nuages : ce que Zoé imagine
function cadreNuages65() {
  for (let i = 0; i < 26; i++) {
    const per = (i / 26) * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer: "hud",
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill: "#fffdf6",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
}
// ===== Décor T : mille litres de lait pour une meule. 1) les bidons dans la cour  2) cinq baignoires =====
{
  const S = set(
    "T",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    T0 = C.MILLE,
    T1 = C.BAINS,
    FIN = C.TOUJOURS,
    GY = 880,
    X2 = 3200,
    tFalloir = cue("b-5", "falloir"),
    tLait = cue("b-5", "lait"),
    tMille = cue("b-6", "mille"),
    tSeule = cue("b-6", "seule"),
    tRemplir = cue("b-7", "remplir"),
    tCinq = cue("b-7", "cinq"),
    tBaign = cue("b-7", "baignoires");
  // ---------- 1) la cour de la ferme ----------
  P({
    pts: rect(-900, -900, 3400, 1900),
    fill: "#cfe6f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 2500, GY - 260, GY - 20, 4, 70, 240),
    fill: "#9cc47a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-900, 2500, GY - 70, GY + 800, 9, 12, 160),
    fill: "#7fb56a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  cloud(500, 150, 200, { drift: 10, wrap: 2600 });
  // la grange
  P({
    pts: rect(-200, GY - 560, 520, 560, 2, 2),
    fill: "#b5533c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: [
      [-250, GY - 550],
      [60, GY - 760],
      [370, GY - 550],
    ],
    fill: "#7a3a2a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  // la meule, sur son chariot, et la vache qui a tout donné
  P({ pts: rect(330, GY - 40, 560, 26, 2, 2), fill: "#8a5a2c", stock: "kraft", lift: 4, jmp: 0 });
  for (const dx of [400, 820])
    P({
      pts: oval(dx, GY - 6, 40, 40, 14),
      smooth: true,
      fill: "#5a4630",
      stock: "kraft",
      lift: 5,
      jmp: 0,
    });
  meule(610, GY - 40, { s: 0.9, anim: (t) => ({ s: 1 + 0.05 * wob(t, T0 + 0.3, 4, 6) }) });
  vacheLait(1620, GY + 40, {
    s: 0.8,
    d: -1,
    tete: (t) => 4 * Math.sin(t * 1.4) - 12 * wob(t, tMille, 3, 4),
    anim: (t) => ({ y: -14 * wob(t, tSeule, 4, 6) }),
  });
  // les bidons de lait : ils arrivent par rangées
  for (let i = 0; i < 12; i++) {
    const col = i % 6,
      row = Math.floor(i / 6),
      x = 760 + col * 104 + row * 50,
      y = GY + 30 + row * 90,
      tc = tFalloir - 0.2 + i * 0.16;
    P({
      pts: [
        [x - 38, y],
        [x - 38, y - 110],
        [x - 22, y - 140],
        [x - 22, y - 164],
        [x + 22, y - 164],
        [x + 22, y - 140],
        [x + 38, y - 110],
        [x + 38, y],
      ],
      fill: "#c9ced6",
      stock: "sugar",
      lift: 4 + row,
      jmp: 0,
      tin: tc,
      from: [0, -300, i % 2 ? 8 : -8],
      snd: i % 3 ? false : "tic",
      over: (w, h) =>
        `<rect x="0" y="${h * 0.4}" width="${w}" height="8" fill="#8a909c"/><rect x="${w * 0.2}" y="0" width="${w * 0.6}" height="10" fill="#8a909c"/>`,
    });
  }
  // le compteur
  carteAj(1320, 90, 520, 230, "1 000 LITRES", {
    tin: tMille - 0.2,
    tout: T1 - 0.05,
    fs: 68,
    ty: 0.64,
    ink: "#2c5fa8",
  });
  // ---------- 2) cinq baignoires ----------
  fondCuisine(X2 - 600, 3200);
  P({
    pts: rect(X2 - 600, GY - 40, 3200, 900, 3, 2),
    fill: "#d9cbb2",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 5; i++) {
    const x = X2 + 250 + i * 356,
      tc = T1 + 0.1 + i * 0.3,
      g = { tin: tc, from: [0, -500, i % 2 ? 6 : -6], snd: "pop" };
    // les pieds
    for (const e of [-1, 1])
      P({
        pts: oval(x + e * 110, GY - 30, 22, 22, 10),
        smooth: true,
        fill: "#c9a24a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        ...g,
      });
    // la cuve
    P({
      pts: [
        [x - 170, GY - 250],
        [x + 170, GY - 250],
        [x + 150, GY - 80],
        [x + 110, GY - 40],
        [x - 110, GY - 40],
        [x - 150, GY - 80],
      ],
      smooth: true,
      fill: "#c9d9e6",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      ...g,
    });
    // le rebord et le lait
    P({
      pts: rrect(x - 184, GY - 284, 368, 60, 24, 3),
      fill: "#b4c8d8",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      ...g,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.5}" rx="${w * 0.45}" ry="${h * 0.34}" fill="#fffdf4"/>`,
    });
    // le robinet
    P({
      pts: strip(
        [
          [x + 120, GY - 276],
          [x + 120, GY - 340],
          [x + 70, GY - 340],
        ],
        12,
      ),
      fill: "#c9a24a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      ...g,
    });
  }
  // la souris plonge dans la troisième
  souris(X2 + 250 + 2 * 356, GY - 290, {
    s: 0.8,
    bras: (t, d) => 130,
    show: (t) => t > tBaign - 0.6,
    anim: (t) => {
      const u = lin(t, tBaign - 0.6, tBaign);
      return { y: -500 * (1 - u * u) + 150 * E(t, tBaign, tBaign + 0.15), r: 360 * u };
    },
  });
  eclabousse(tBaign, X2 + 250 + 2 * 356, GY - 270, 9, { fill: "#f3ead2", r: 14, v: 560, seed: 3 });
  sfx(tBaign, "plouf", 0.45);
  carteAj(80, 80, 430, 230, "× 5", {
    tin: tCinq - 0.2,
    fs: 130,
    ty: 0.72,
    rot: -3,
    from: [-80, -60, -10],
    ink: "#2c5fa8",
  });
  S.cam = camKeys([
    [T0 - 0.1, { x: 700, y: 600, z: 1.3 }],
    [tFalloir, { x: 760, y: 620, z: 1.36 }, "lin"],
    [tLait + 0.2, { x: 1060, y: 600, z: 1.05 }, "io"],
    [tMille - 0.2, { x: 1070, y: 600, z: 1.08 }, "lin"],
    [tMille + 0.4, { x: 1100, y: 700, z: 1.45 }, "io"],
    [T1 - 0.02, { x: 1120, y: 700, z: 1.52 }, "lin"],
    [T1, { x: X2 + 700, y: 600, z: 1.2 }, "hold"],
    [tBaign - 0.4, { x: X2 + 1240, y: 600, z: 1.2 }, "lin"],
    [tBaign + 0.2, { x: X2 + 960, y: 640, z: 1.04 }, "io"],
    [FIN + 0.3, { x: X2 + 960, y: 640, z: 1.07 }, "lin"],
  ]);
}
// ===== Décor U : la fausse piste. Le fromager creuse les trous à la petite cuillère ? =====
{
  const S = set(
    "U",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    U0 = C.CUILLERE,
    FIN = C.VIENNENT,
    GY = 860,
    WX = 420, // le gros morceau de fromage
    NX = 1480,
    tCreuse = cue("f-2", "creuse"),
    tCuill = cue("f-2", "cuillère"),
    tRate = cue("f-3", "Raté"),
    tPersonne = cue("f-3", "Personne"),
    tMeule = cue("f-3", "meule"),
    trous = [
      [WX + 190, GY - 190, 44],
      [WX + 400, GY - 130, 52],
      [WX + 560, GY - 210, 38],
      [WX + 300, GY - 290, 34],
      [WX + 620, GY - 90, 30],
    ],
    tTrou = (k) => tCreuse - 0.1 + k * 0.42;
  fondCuisine(-900, 3700);
  planTravail(-900, 3700, GY);
  // le morceau de fromage, encore plein
  P({
    pts: [
      [WX, GY - 4],
      [WX + 60, GY - 380],
      [WX + 720, GY - 250],
      [WX + 740, GY - 4],
    ],
    fill: JAUNE,
    stock: "coton",
    lift: 6,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="20" fill="#f8e28a" opacity=".8"/>`,
  });
  // les trous creusés un par un, et les boules de fromage qui s'entassent
  trous.forEach(([x, y, r], k) => {
    P({
      pts: oval(x, y, r, r * 0.86, 14),
      smooth: true,
      fill: "#c99a1c",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [x, y],
      show: (t) => t > tTrou(k),
      anim: (t) => ({ s: E(t, tTrou(k), tTrou(k) + 0.15) + 0.2 * wob(t, tTrou(k) + 0.15, 5, 7) }),
    });
    P({
      pts: oval(0, 0, r * 0.8, r * 0.8, 12),
      smooth: true,
      fill: "#f0c94a",
      stock: "coton",
      lift: 5,
      jmp: 0,
      flow: true,
      show: (t) => t > tTrou(k),
      anim: (t) => {
        const u = lin(t, tTrou(k), tTrou(k) + 0.5),
          xf = 1020 + k * 52,
          yf = GY - 34 - (k % 2) * 46;
        return { x: lerp(x, xf, u), y: lerp(y, yf, u) - 260 * Math.sin(Math.PI * u), r: 400 * u };
      },
    });
    sfx(tTrou(k), "pop", 0.3);
  });
  // la cuillère : elle saute d'un trou à l'autre
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t < FIN + 0.3,
      anim: (t) => {
        let x = 1100,
          y = GY - 420,
          r = 30;
        trous.forEach(([tx, ty], k) => {
          const u = E(t, tTrou(k) - 0.3, tTrou(k));
          x = lerp(x, tx + 30, u);
          y = lerp(y, ty - 40, u);
        });
        const lache = E(t, tRate, tRate + 0.4);
        return {
          x: x + 200 * lache,
          y: y + (GY - 60 - y) * lache * lache,
          r: r + 20 * Math.sin(t * 16) * (t > tCreuse - 0.3 && t < tRate ? 1 : 0) + 120 * lache,
        };
      },
    },
    () => {
      P({
        pts: rrect(-12, -250, 24, 220, 10, 3),
        fill: "#c9ced6",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: oval(0, 0, 40, 54, 14),
        smooth: true,
        fill: "#dfe4ea",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
    },
  );
  // le fromager : le nounours et sa toque
  nounours(NX, GY + 60, {
    s: 2,
    bras: (t, d) =>
      (d < 0 ? 70 + 30 * Math.sin(t * 13) * (t < tRate ? 1 : 0) : 20) + 60 * wob(t, tRate, 3, 4),
    peur: (t) => t > tRate - 0.1 && t < tMeule,
    anim: (t) => ({
      r:
        4 * Math.sin(t * 3) +
        8 * Math.sin(t * 12) * E(t, tPersonne - 0.2, tPersonne) * (1 - E(t, tMeule, tMeule + 0.3)),
    }),
  });
  toque(NX, GY - 386, {
    s: 1.75,
    anim: (t) => ({ r: 4 * Math.sin(t * 3), y: -30 * wob(t, tRate, 3, 4) }),
  });
  interdit(WX + 380, GY - 190, 300, { tin: tRate - 0.05, snd: "pop-gros" });
  cadreNuages65();
  S.cam = camKeys([
    [U0 - 0.1, { x: 960, y: 540, z: 1.05 }],
    [tCreuse, { x: 900, y: 560, z: 1.2 }, "io"],
    [tCuill + 0.3, { x: 820, y: 600, z: 1.45 }, "lin"],
    [tRate, { x: 880, y: 580, z: 1.2 }, "io"],
    [tPersonne, { x: 900, y: 570, z: 1.16 }, "lin"],
    [tPersonne + 0.4, { x: NX - 120, y: 480, z: 1.5 }, "io"],
    [FIN + 0.3, { x: NX - 120, y: 476, z: 1.56 }, "lin"],
  ]);
}
// ===== Décor P : comme les levures du pain. La pâte lève dans son saladier =====
{
  const S = set(
    "P",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    P0 = C.PAIN,
    FIN = C.COINCE1,
    GY = 860,
    BX = 820,
    tLev = cue("c-2", "levures"),
    tPain = cue("c-2", "pain"),
    tGagne = cue("c-3", "Gagné"),
    leve = (t) => E(t, P0, tGagne + 0.4);
  fondCuisine(-900, 3700);
  planTravail(-900, 3700, GY);
  // la pâte qui gonfle, pleine de bulles
  P({
    pts: blob(BX, GY - 250, 330, 250, 14, 4, 0.06),
    smooth: true,
    fill: "#f1dfb6",
    stock: "coton",
    lift: 4,
    jmp: 0,
    flow: true,
    pivot: [BX, GY - 150],
    anim: (t) => ({ s: 0.8 + 0.3 * leve(t), sy: 1 + 0.08 * Math.sin(t * 3) }),
    extra: (w, h) =>
      Array.from(
        { length: 14 },
        (_, k) =>
          `<circle cx="${f1(w * (0.14 + 0.72 * rnd(k * 3 + 1)))}" cy="${f1(h * (0.1 + 0.5 * rnd(k * 7 + 2)))}" r="${f1(12 + 18 * rnd(k))}" fill="#e2c98f"/>`,
      ).join(""),
  });
  // le saladier
  P({
    pts: [
      [BX - 380, GY - 260],
      [BX + 380, GY - 260],
      [BX + 330, GY - 110],
      [BX + 220, GY - 10],
      [BX - 220, GY - 10],
      [BX - 330, GY - 110],
    ],
    smooth: true,
    fill: "#c9653a",
    stock: "roche",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect y="${h * 0.12}" width="${w}" height="${h * 0.1}" fill="#e8a070" opacity=".7"/>`,
  });
  // deux levures au travail : elles rotent leur gaz
  [
    [BX - 150, GY - 470, 1.0, 0],
    [BX + 170, GY - 450, 0.9, 0.3],
  ].forEach(([x, y, s, dt], i) => {
    levure(x, y, {
      s,
      toque: true,
      etats: ["plein", "rot"],
      etat: (t) => (t > tLev + 0.75 + dt && t < tLev + 1.15 + dt ? "rot" : "plein"),
      anim: (t) => ({
        y: -150 * leve(t) - 30 * wob(t, tLev + 0.75 + dt, 4, 6),
        r: 6 * Math.sin(t * 2.4 + i * 2),
      }),
    });
    bullesMontent(x, y - 260, tLev + 0.75 + dt, 3, { r: 30, haut: 420 });
    bullesMontent(x, y - 260, tGagne + 0.2 + dt, 3, { r: 26, haut: 420 });
  });
  // le pain cuit, à côté
  P({
    pts: blob(1480, GY - 90, 250, 100, 12, 6, 0.06),
    smooth: true,
    fill: "#b9743a",
    stock: "roche",
    lift: 5,
    jmp: 0,
    tin: tPain - 0.3,
    from: [400, 0, 10],
    snd: "pop",
    extra: (w, h) =>
      [0.3, 0.5, 0.7]
        .map(
          (u) =>
            `<path d="M${w * (u - 0.06)} ${h * 0.24}L${w * (u + 0.06)} ${h * 0.6}" stroke="#f1dfb6" stroke-width="14" stroke-linecap="round"/>`,
        )
        .join(""),
  });
  burst(1480, 330, 120, { tin: tGagne, tout: FIN, fill: "#ffd84a" });
  S.cam = camKeys([
    [P0 - 0.1, { x: 900, y: 520, z: 1.2 }],
    [tLev + 0.6, { x: 860, y: 440, z: 1.4 }, "io"],
    [tPain, { x: 900, y: 480, z: 1.3 }, "lin"],
    [tGagne, { x: 1080, y: 520, z: 1.1 }, "io"],
    [FIN + 0.3, { x: 1090, y: 520, z: 1.16 }, "lin"],
  ]);
}
// ===== Décor W : de la cave chaude à la cave froide. Les bactéries s'endorment, les bulles ne grossissent plus =====
{
  const S = set(
    "W",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    W0 = C.CAVES,
    FIN = C.ICI,
    GY = 900,
    X1 = 760, // la meule dans la cave chaude
    X2 = 3000, // sa place dans la cave froide
    tEclater = cue("k-1", "éclater"),
    tNon = cue("k-2", "Non"),
    tAssez = cue("k-2", "assez"),
    tDeplace = cue("k-2", "déplace"),
    tFroide = cue("k-2", "froide"),
    tBact = cue("k-2", "bactéries"),
    tDorment = cue("k-2", "s'endorment"),
    tBulles = cue("k-2", "bulles"),
    tGrossir = cue("k-2", "grossir"),
    roule = (t) => E(t, tDeplace - 0.4, tFroide + 0.4),
    cx = (t) => lerp(X1, X2, roule(t));
  fondCave(-900, 5600, GY);
  // la cave chaude : une lueur orange ; la cave froide : un voile bleu
  lueur(700, 420, 1300, 760, "#ff9a4a", { a: 0.75 });
  P({
    pts: rect(2020, -700, 2800, 2500),
    fill: "#4f8fd0",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    alpha: 0.34,
    res: 0.4,
  });
  // le mur entre les deux, et sa porte
  P({ pts: rect(1800, -700, 220, 1120, 2, 2), fill: "#5a4638", stock: "roche", lift: 6, jmp: 0 });
  P({ pts: rect(1770, 380, 280, 60, 2, 2), fill: "#3d2f26", stock: "kraft", lift: 7, jmp: 0 });
  // les thermomètres des deux caves
  thermometre(1560, 330, { h: 360, zero: 0.1, fill: "#d9482f", niveau: () => 0.82 });
  thermometre(2300, 330, { h: 360, zero: 0.1, fill: "#2463b4", niveau: () => 0.36 });
  // quelques flocons sur le mur froid
  for (let i = 0; i < 7; i++)
    P({
      pts: starPts(2500 + i * 260, 160 + (i % 3) * 120, 34, 12, 6),
      fill: "#e6f3fb",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [2500 + i * 260, 160 + (i % 3) * 120],
      anim: (t) => ({ r: 10 * Math.sin(t * 1.5 + i), s: 1 + 0.1 * Math.sin(t * 2 + i) }),
    });
  // d'autres meules sur les planches du fond
  for (const [x, y, b] of [
    [200, 420, 1],
    [1240, 420, 1],
    [2620, 420, 1],
    [3560, 420, 1],
  ])
    meule(x, y, { s: 0.6, b, lift: 3 });
  for (const x of [-100, 2400])
    P({
      pts: rect(x, 420, 1900, 26, 2, 2),
      fill: "#8a6a4a",
      stock: "kraft",
      lift: 3,
      jmp: 0,
      res: 0.7,
    });
  // le fromager pousse le chariot
  nounours(0, 0, {
    s: 1.9,
    bras: (t, d) => 70 + 8 * Math.sin(t * 10) * (roule(t) > 0 && roule(t) < 1 ? 1 : 0),
    peur: (t) => t > tEclater - 0.3 && t < tNon,
    anim: (t) => ({
      x: cx(t) - 520,
      y: GY + 50 - 12 * Math.abs(Math.sin(t * 9)) * (roule(t) > 0 && roule(t) < 1 ? 1 : 0),
      r: 4 * (roule(t) > 0 && roule(t) < 1 ? 1 : 0),
    }),
  });
  toque(0, 0, {
    s: 1.66,
    anim: (t) => ({
      x: cx(t) - 520 + 16 * (roule(t) > 0 && roule(t) < 1 ? 1 : 0),
      y: GY + 50 - 424 - 12 * Math.abs(Math.sin(t * 9)) * (roule(t) > 0 && roule(t) < 1 ? 1 : 0),
    }),
  });
  // le chariot et la meule gonflée
  P({
    pts: rect(-310, -44, 620, 28, 2, 2),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: cx(t), y: GY }),
  });
  for (const dx of [-220, 220])
    P({
      pts: oval(0, 0, 44, 44, 14),
      smooth: true,
      fill: "#5a4630",
      stock: "kraft",
      lift: 5,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: cx(t) + dx, y: GY - 8, r: (cx(t) - X1) * 1.3 }),
      over: (w, h) =>
        `<path d="M${w / 2} 6V${h - 6}M6 ${h / 2}H${w - 6}" stroke="#c9a24a" stroke-width="6"/>`,
    });
  meule(0, 0, {
    s: 1.0,
    b: 1,
    anim: (t) => ({
      x: cx(t),
      y: GY - 44,
      s: 1 + 0.05 * Math.sin(t * 22) * (t > tEclater - 0.5 && t < tNon ? 1 : 0),
    }),
  });
  // « elle ne va pas éclater ? »
  P({
    pts: oval(X1 + 380, GY - 420, 70, 70, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tEclater - 0.4,
    tout: tNon + 0.2,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 34}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="100" fill="${INK}">?</text>`,
  });
  // dans la cave froide : une fenêtre ronde sur la pâte. La bactérie s'endort, la bulle ne grossit plus
  const LX = X2 + 40,
    LY = 430,
    dort = (t) => E(t, tDorment - 0.3, tDorment + 0.3);
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > tBact - 0.5,
      anim: (t) => ({ s: E(t, tBact - 0.5, tBact - 0.1) + 0.15 * wob(t, tBact - 0.1, 4, 6) }),
    },
    () => {
      P({
        pts: oval(LX, LY, 290, 290, 30),
        smooth: true,
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: oval(LX, LY, 264, 264, 30),
        smooth: true,
        fill: JAUNE,
        stock: "coton",
        lift: 1,
        jmp: 0,
      });
      // la bulle : elle grossit… puis plus du tout
      P({
        pts: oval(LX + 110, LY + 70, 84, 84, 20),
        smooth: true,
        fill: "#dff0f6",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [LX + 110, LY + 70],
        anim: (t) => ({
          s: 0.7 + 0.3 * E(t, tBact - 0.4, tDorment) + 0.04 * Math.sin(t * 9) * (1 - dort(t)),
        }),
        over: (w, h) =>
          `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.14}" ry="${h * 0.1}" fill="#fff"/>`,
      });
      bacterie(LX - 90, LY - 40, {
        s: 0.9,
        etats: ["miam", "plein"],
        etat: (t) => (dort(t) > 0.5 ? "plein" : "miam"),
        anim: (t) => ({
          r: -10 + 6 * Math.sin(t * 6) * (1 - dort(t)) + 18 * dort(t),
          y: 10 * dort(t),
        }),
      });
    },
  );
  letters("Zzz", LX - 120, LY - 330, {
    size: 80,
    tin: tDorment + 0.1,
    dt: 0.22,
    snd: false,
    anim: (t, st, i) => ({ y: -10 * Math.sin(t * 2 + i) }),
  });
  sfx(tDeplace - 0.3, "whoosh", 0.22);
  sfx(tDorment, "chime", 0.25);
  label(120, 100, "LA CAVE FROIDE", { tin: tFroide - 0.2, tout: tBulles - 0.2 });
  S.cam = (t) => {
    const c = camKeys([
      [W0 - 0.1, { x: X1 + 60, y: 600, z: 1.3 }],
      [tNon, { x: X1 + 40, y: 600, z: 1.38 }, "lin"],
      [tAssez + 0.3, { x: X1 - 60, y: 560, z: 1.05 }, "io"],
      [tDeplace - 0.4, { x: X1 - 60, y: 560, z: 1.08 }, "lin"],
      [tFroide + 0.5, { x: X2 - 160, y: 560, z: 1.08 }, "lin"],
      [tBact - 0.2, { x: X2 - 160, y: 560, z: 1.1 }, "lin"],
      [tBact + 0.3, { x: LX, y: LY + 20, z: 1.5 }, "io"],
      [tGrossir, { x: LX + 30, y: LY + 30, z: 1.7 }, "lin"],
      [FIN + 0.3, { x: LX + 30, y: LY + 30, z: 1.76 }, "lin"],
    ])(t);
    // pendant le trajet, la caméra suit le chariot
    const r = roule(t),
      k = Math.sin(Math.PI * r);
    return { ...c, x: lerp(c.x, cx(t) - 160, r > 0 && r < 1 ? Math.min(1, k * 3) : 0) };
  };
}
// ===== Décor Y : les trous se faisaient rares. 1) quatre tranches, de moins en moins de trous  2) la machine à traire, trop propre  3) la pincée de poudre de foin =====
{
  const S = set(
    "Y",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    Y0 = C.RARES,
    Y1 = C.MACHINE,
    Y2 = C.PINCEE,
    FIN = C.TAPE1,
    GY = 880,
    X2 = 3200,
    X3 = 6400,
    tQuinze = cue("h-2", "quinze"),
    tRares = cue("h-2", "rares"),
    tMach = cue("h-2", "machines"),
    tPropres = cue("h-2", "propres"),
    tRien = cue("h-2", "rien"),
    tTombe = cue("h-2", "tombe"),
    tTrop = cue("h-3", "Trop"),
    tTrous3 = cue("h-3", "trous"),
    tAjout = cue("h-4", "ajoutent"),
    tPincee = cue("h-4", "pincée"),
    tFoin = cue("h-4", "foin"),
    tPlus = cue("h-4", "Plus"),
    tMettent = cue("h-4", "mettent"),
    tPlus2 = cue("h-4", "plus", 1),
    tTrous4 = cue("h-4", "trous");
  // ---------- 1) la cave : de moins en moins de trous ----------
  fondCave(-900, 3400, GY - 180);
  lueur(960, 300, 1100, 600, "#ffcf8a", { a: 0.5 });
  [9, 5, 2, 0].forEach((n, i) => {
    const x = 250 + i * 370,
      tc = tQuinze - 0.3 + i * ((tRares - tQuinze) / 3);
    tranche(x, GY - 190, n, {
      w: 330,
      tin: tc,
      from: [0, -400, i % 2 ? 6 : -6],
      snd: "pop",
      rot: i % 2 ? 2 : -2,
    });
  });
  // la flèche des années
  P({
    pts: arrowPts(120, GY - 80, 1380, 0, 26),
    fill: "#d9482f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [120, GY - 80],
    show: (t) => t > tQuinze - 0.2,
    anim: (t) => ({ sx: E(t, tQuinze - 0.2, tRares) }),
  });
  nounours(1790, GY + 180, {
    s: 1.8,
    bras: (t, d) => (d < 0 ? 100 + 16 * Math.sin(t * 9) : 20),
    peur: (t) => t > tRares - 0.3,
    anim: (t) => ({ r: 4 * Math.sin(t * 3), y: -20 * wob(t, tRares, 4, 6) }),
  });
  toque(1790, GY + 180 - 400, {
    s: 1.58,
    anim: (t) => ({ r: 4 * Math.sin(t * 3), y: -20 * wob(t, tRares, 4, 6) }),
  });
  // ---------- 2) l'étable moderne : la machine à traire ----------
  P({
    pts: rect(X2 - 600, -900, 3200, 1900),
    fill: "#e9eef2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(X2 - 600, GY - 30, 3200, 900, 3, 2),
    fill: "#b9c2c9",
    stock: "coton",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // une fenêtre et son rayon de soleil, où danse la poussière de foin
  fenetre(X2 + 760, 90, 420, 340, {});
  P({
    pts: [
      [X2 + 780, 420],
      [X2 + 1160, 420],
      [X2 + 1420, GY],
      [X2 + 760, GY],
    ],
    fill: "#fff3c8",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.35,
  });
  vacheLait(X2 + 560, GY + 30, {
    s: 0.95,
    tete: (t) => 4 * Math.sin(t * 1.4),
    queue: (t) => 16 * Math.sin(t * 4),
  });
  // la cuve fermée
  const TX = X2 + 1500;
  P({
    pts: rrect(TX - 190, GY - 470, 380, 470, 60, 6),
    fill: "#c9ced6",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    over: (w, h) =>
      `<rect x="${w * 0.1}" y="${h * 0.1}" width="${w * 0.14}" height="${h * 0.7}" rx="12" fill="#fff" opacity=".6"/><circle cx="${w * 0.62}" cy="${h * 0.34}" r="${w * 0.14}" fill="#fbfbf6" stroke="#5a6070" stroke-width="8"/><path d="M${w * 0.62} ${h * 0.34}l${w * 0.07} ${-h * 0.05}" stroke="#d9482f" stroke-width="8" stroke-linecap="round"/>`,
  });
  P({
    pts: rrect(TX - 210, GY - 510, 420, 56, 20, 3),
    fill: "#8a909c",
    stock: "sugar",
    lift: 7,
    jmp: 0,
  });
  // les gobelets sous le pis et le tuyau fermé jusqu'à la cuve
  const tuyau = [
    [X2 + 490, GY - 96],
    [X2 + 490, GY - 30],
    [X2 + 900, GY - 30],
    [X2 + 1200, GY - 30],
    [TX - 260, GY - 120],
    [TX - 260, GY - 560],
    [TX - 60, GY - 600],
    [TX - 40, GY - 510],
  ];
  P({ pts: strip(tuyau, 26), smooth: false, fill: "#dfe6ee", stock: "sugar", lift: 4, jmp: 0 });
  for (const dx of [-36, -12, 12, 36])
    P({
      pts: rrect(X2 + 490 + dx - 9, GY - 150, 18, 60, 8, 3),
      fill: "#8a909c",
      stock: "sugar",
      lift: 5,
      jmp: 0,
    });
  // le lait qui file dans le tuyau
  for (let i = 0; i < 9; i++)
    P({
      pts: oval(0, 0, 9, 9, 8),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const [x, y] = along(tuyau, modulo(t * 0.4 + i / 9, 1));
        return { x, y };
      },
    });
  // la poussière de foin : elle tombe… et rebondit sur le tuyau et sur le couvercle
  for (let i = 0; i < 16; i++) {
    const x0 = X2 + 700 + rnd(i * 3 + 1) * 900,
      ySol = x0 > TX - 230 ? GY - 520 : GY - 50;
    P({
      pts: rect(-9, -4, 18, 8, i, 1),
      fill: "#a8894a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.42 + rnd(i * 7 + 2), 1),
          chute = Math.min(1, u / 0.62),
          rebond = u > 0.62 ? (u - 0.62) / 0.38 : 0;
        return {
          x: x0 + 30 * Math.sin(u * 9 + i) + 120 * rebond * (i % 2 ? 1 : -1),
          y: lerp(380, ySol, chute * chute) - 110 * Math.sin(Math.PI * rebond),
          r: 400 * u,
          a: 1 - E(u, 0.85, 1),
        };
      },
    });
  }
  // tout brille : trop propre
  for (let i = 0; i < 6; i++)
    P({
      pts: starPts(TX - 150 + (i % 3) * 150, GY - 420 + Math.floor(i / 3) * 220, 30, 9, 4),
      fill: "#ffffff",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      flow: true,
      pivot: [TX - 150 + (i % 3) * 150, GY - 420 + Math.floor(i / 3) * 220],
      show: (t) => t > tPropres - 0.3,
      anim: (t) => ({
        s: Math.abs(Math.sin(t * 4 + i * 1.1)) * E(t, tPropres - 0.3, tPropres),
        r: t * 60,
      }),
    });
  // la tranche sans trou, toute triste
  tranche(X2 + 1000, 400, 0, {
    w: 320,
    h: 210,
    layer: "hud",
    tin: tTrop - 0.1,
    tout: Y2 - 0.05,
    from: [0, -200, 8],
    rot: -4,
    visage: true,
    snd: "pop",
  });
  interdit(TX, GY - 640, 100, { tin: tRien - 0.1, tout: Y2, snd: "pop" });
  P({
    pts: rect(TX - 36, GY - 652, 72, 24, 1, 1),
    fill: "#a8894a",
    stock: "none",
    lift: 5,
    jmp: 0,
    tin: tRien - 0.2,
    tout: Y2,
  });
  label(120, 100, "TROP PROPRE", { tin: tTrop - 0.1, tout: Y2 - 0.15 });
  // ---------- 3) la fromagerie : la pincée de poudre de foin ----------
  P({
    pts: rect(X3 - 600, -900, 3200, 1900),
    fill: "#f1e6d2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(X3 - 600, GY - 30, 3200, 900, 3, 2),
    fill: "#b99a78",
    stock: "kraft",
    lift: 2,
    pad: 0,
    jmp: 0,
    res: 0.6,
  });
  // le chaudron de cuivre, plein de lait
  const CX3 = X3 + 620;
  P({
    pts: [
      [CX3 - 400, GY - 420],
      [CX3 + 400, GY - 420],
      [CX3 + 360, GY - 160],
      [CX3 + 230, GY - 30],
      [CX3 - 230, GY - 30],
      [CX3 - 360, GY - 160],
    ],
    smooth: true,
    fill: "#c9743a",
    stock: "roche",
    lift: 6,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="${w * 0.1}" y="${h * 0.14}" width="${w * 0.1}" height="${h * 0.6}" rx="20" fill="#f0b080" opacity=".6"/>`,
  });
  P({
    pts: oval(CX3, GY - 426, 390, 50, 20),
    smooth: true,
    fill: "#fbf6e6",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ sy: 1 + 0.1 * Math.sin(t * 3) }),
  });
  // le fromager et son petit pot de poudre de foin
  nounours(X3 + 1300, GY + 120, {
    s: 2,
    bras: (t, d) => (d < 0 ? 40 + 80 * E(t, tAjout - 0.3, tPincee) : 20),
    anim: (t) => ({
      r: -6 * E(t, tAjout - 0.3, tPincee) * (1 - E(t, tPlus - 0.3, tPlus)) + 3 * Math.sin(t * 2),
    }),
  });
  toque(X3 + 1300, GY + 120 - 446, {
    s: 1.75,
    anim: (t) => ({
      r: -6 * E(t, tAjout - 0.3, tPincee) * (1 - E(t, tPlus - 0.3, tPlus)),
      x: -40 * E(t, tAjout - 0.3, tPincee) * (1 - E(t, tPlus - 0.3, tPlus)),
    }),
  });
  const verse = (t) => E(t, tPincee - 0.3, tPincee) * (1 - E(t, tPlus - 0.4, tPlus - 0.1));
  P({
    pts: rrect(-50, -70, 100, 140, 16, 3),
    fill: "#e9dcc0",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    flow: true,
    anim: (t) => ({
      x: lerp(
        X3 + 1130,
        CX3 + 250,
        E(t, tAjout - 0.3, tPincee - 0.2) - E(t, tPlus - 0.3, tPlus + 0.2),
      ),
      y: lerp(
        GY - 470,
        GY - 580,
        E(t, tAjout - 0.3, tPincee - 0.2) - E(t, tPlus - 0.3, tPlus + 0.2),
      ),
      r: -110 * verse(t),
    }),
    over: (w, h) =>
      `<rect width="${w}" height="${h * 0.16}" fill="#8a5a2c"/><text x="${w / 2}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#6f5a2a">FOIN</text>`,
  });
  // la pincée qui tombe dans le lait
  for (let i = 0; i < 9; i++)
    P({
      pts: rect(-7, -3, 14, 6, i, 1),
      fill: "#a8894a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tPincee - 0.1 && t < tPlus,
      anim: (t) => {
        const u = modulo((t - tPincee) * 1.2 + i / 9, 1);
        return {
          x: CX3 + 170 + (i - 4) * 12 + 14 * Math.sin(u * 8 + i),
          y: lerp(GY - 560, GY - 430, u),
          r: 300 * u,
          a: verse(t) * (1 - E(u, 0.8, 1)),
        };
      },
    });
  sfx(tPincee, "tic", 0.4);
  // plus ils en mettent, plus il y a de trous : trois doses, trois tranches
  [
    [2, 1, tPlus - 0.1],
    [5, 3, tMettent - 0.2],
    [9, 6, tPlus2 - 0.1],
  ].forEach(([n, grains, tc], i) => {
    const x = X3 + 1640 + i * 0,
      y = 250 + i * 270;
    tranche(X3 + 1830, y, n, {
      w: 300,
      h: 200,
      tin: tc + 0.25,
      from: [300, 0, 8],
      snd: "pop",
    });
    // la dose : un petit tas de grains
    P({
      pts: rect(X3 + 1500, y - 150, 150, 110, i, 2),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      tin: tc,
      from: [300, 0, -8],
      over: (w, h) =>
        Array.from(
          { length: grains },
          (_, k) =>
            `<rect x="${f1(w * (0.16 + 0.68 * rnd(k * 3 + i)))}" y="${f1(h * (0.3 + 0.4 * rnd(k * 7 + i)))}" width="20" height="9" fill="#a8894a" transform="rotate(${f1(60 * rnd(k))} ${w / 2} ${h / 2})"/>`,
        ).join(""),
    });
  });
  label(120, 100, "UNE PINCÉE DE FOIN", { tin: tPincee - 0.2, tout: tPlus - 0.3 });
  S.cam = camKeys([
    [Y0 - 0.1, { x: 700, y: 520, z: 1.2 }],
    [tRares, { x: 1160, y: 540, z: 1.2 }, "lin"],
    [tRares + 0.3, { x: 1000, y: 560, z: 1.0 }, "io"],
    [Y1 - 0.02, { x: 1010, y: 560, z: 1.04 }, "lin"],
    [Y1, { x: X2 + 760, y: 560, z: 1.15 }, "hold"],
    [tPropres - 0.3, { x: X2 + 800, y: 560, z: 1.2 }, "lin"],
    [tPropres + 0.3, { x: X2 + 1280, y: 520, z: 1.3 }, "io"],
    [tTrop - 0.2, { x: X2 + 1300, y: 520, z: 1.34 }, "lin"],
    [tTrop + 0.3, { x: X2 + 1100, y: 540, z: 1.05 }, "io"],
    [Y2 - 0.02, { x: X2 + 1110, y: 540, z: 1.1 }, "lin"],
    [Y2, { x: X3 + 900, y: 520, z: 1.05 }, "hold"],
    [tAjout, { x: X3 + 900, y: 516, z: 1.1 }, "lin"],
    [tPincee, { x: X3 + 800, y: 400, z: 1.6 }, "io"],
    [tPlus - 0.4, { x: X3 + 800, y: 400, z: 1.66 }, "lin"],
    [tPlus + 0.1, { x: X3 + 1300, y: 540, z: 1.0 }, "io"],
    [tTrous4, { x: X3 + 1480, y: 470, z: 1.08 }, "lin"],
    [FIN + 0.3, { x: X3 + 1500, y: 470, z: 1.1 }, "lin"],
  ]);
}
