/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 71 : comment l'escargot avance sans pattes ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  DESSOUS1: cue("b-3", "Regarde") - 0.3, // le pied vu par-dessous, à travers la vitre
  BAVE1: cue("c-1", "tapis") - 0.6, // la bave : ça glisse, ça colle
  VITESSE1: cue("c-2", "Trop") - 0.3, // la course
  TETE1: cue("d-1", "Et") - 0.3, // la tête : les quatre antennes
  RAPE1: cue("d-3", "Et") - 0.3, // la langue : une râpe
  FIN1: cue("z-1", "Et") - 0.3, // la vitre : les salades
};
// ===== pièces communes à l'épisode =====
const CORPS = "#ecd3a0",
  COQ = "#c8763a",
  BAVE = "#e8f6ff";
// un escargot vu de côté ; (x, y) = sous le milieu du pied. o : s, d (1 = va vers la droite), rentre(t, i) (0..1 : l'antenne i est rentrée),
//   flaire(t) (les petites antennes s'agitent), anim, show, layer, more(q, b)
function escargot(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    [
      [176, -150, 186, -280, 1],
      [204, -146, 248, -262, 1],
      [226, -104, 270, -92, 0],
      [218, -88, 258, -62, 0],
    ].forEach(([x0, y0, x1, y1, grande], i) =>
      group(
        {
          pivot: q(x0, y0),
          flow: true,
          anim: (t) => ({
            s: grande ? 1 - 0.82 * (o.rentre ? o.rentre(t, i) : 0) : 1,
            r:
              d *
              (4 * Math.sin(t * 2 + i) +
                (grande ? 0 : 12 * Math.sin(t * 8 + i) * (o.flaire ? o.flaire(t) : 0))),
          }),
        },
        () => {
          P({
            ...b,
            pts: strip([q(x0, y0), q(x1, y1)], (grande ? 18 : 12) * s, (grande ? 12 : 9) * s),
            fill: CORPS,
            stock: "coton",
            lift: 2,
          });
          P({
            ...b,
            pts: oval(...q(x1, y1), (grande ? 15 : 9) * s, (grande ? 15 : 9) * s, 10),
            smooth: true,
            fill: grande ? INK : CORPS,
            stock: grande ? "none" : "coton",
            lift: grande ? 0 : 2,
          });
        },
      ),
    );
    group(
      { pivot: q(-40, -60), flow: true, anim: (t) => ({ r: d * 2.5 * Math.sin(t * 1.6 + x) }) },
      () =>
        P({
          ...b,
          pts: oval(...q(-50, -172), 142 * s, 130 * s, 24),
          smooth: true,
          fill: o.coquille || COQ,
          stock: "kraft",
          lift: 5,
          over: (w, h) =>
            `<path d="M${w * 0.5} ${h * 0.54}a${w * 0.07} ${h * 0.07} 0 1 1 ${w * 0.1} ${h * 0.05}a${w * 0.18} ${h * 0.18} 0 1 1 ${-w * 0.28} ${-h * 0.1}a${w * 0.32} ${h * 0.32} 0 1 1 ${w * 0.5} ${h * 0.2}" stroke="#8a4a22" stroke-width="${11 * s}" fill="none" stroke-linecap="round"/>`,
        }),
    );
    P({
      ...b,
      pts: [
        q(-204, 0),
        q(-164, -40),
        q(-40, -58),
        q(90, -66),
        q(150, -122),
        q(196, -160),
        q(234, -138),
        q(232, -70),
        q(206, -18),
        q(170, 0),
      ],
      smooth: true,
      fill: CORPS,
      stock: "coton",
      lift: 4,
      over: (w, h) =>
        `<path d="M${w * (d > 0 ? 0.9 : 0.1) - 10 * s} ${h * 0.5}q${10 * s} ${10 * s} ${20 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    });
    if (o.more) o.more(q, b);
  });
}
// une carte fixe à l'écran avec un grand texte
const carteTxt = (x, y, w, h, txt, o = {}) =>
  P({
    layer: "hud",
    jmp: 0,
    lift: 8,
    stock: "sugar",
    fill: "#fbf8f0",
    rot: -3,
    from: [-80, -60, -10],
    ...o,
    pts: rect(x, y, w, h, 3, 3),
    over: (W, H) =>
      (o.dessin ? o.dessin(W, H) : "") +
      `<text x="${W / 2}" y="${H * (o.ty ?? 0.68)}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${o.fs ?? 96}" fill="${o.ink || INK}">${txt}</text>`,
  });
const pointInt = (x, y, o = {}) =>
  P({
    pts: oval(x, y, 64, 64, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 31}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="90" fill="${INK}">?</text>`,
  });
// le dessous de l'escargot, vu à travers une vitre ; (cx, cy) = le milieu du pied, la tête en haut ; k = échelle
function dessous(cx, cy, k, o = {}) {
  return group({ pivot: [cx, cy], anim: o.anim, flow: true }, () => {
    // la coquille, derrière
    P({
      jmp: 0,
      pts: oval(cx + 10 * k, cy + 30 * k, 130 * k, 140 * k, 22),
      smooth: true,
      fill: "#a85f2c",
      stock: "kraft",
      lift: 2,
    });
    // les antennes
    for (const [dx, dy, r] of [
      [-36, -230, 12],
      [36, -230, 12],
      [-70, -190, 8],
      [70, -190, 8],
    ]) {
      P({
        jmp: 0,
        pts: strip(
          [
            [cx + dx * 0.5 * k, cy - 160 * k],
            [cx + dx * k, cy + dy * k],
          ],
          14 * k,
          9 * k,
        ),
        fill: CORPS,
        stock: "coton",
        lift: 2,
      });
      P({
        jmp: 0,
        pts: oval(cx + dx * k, cy + dy * k, r * k, r * k, 10),
        smooth: true,
        fill: r > 10 ? INK : CORPS,
        stock: "none",
        lift: 0,
      });
    }
    // le pied
    P({
      jmp: 0,
      pts: oval(cx, cy, 78 * k, 180 * k, 22),
      smooth: true,
      fill: "#f3dfb4",
      stock: "coton",
      lift: 3,
    });
    // les vagues : des bandes sombres qui montent de l'arrière vers l'avant
    for (let i = 0; i < 5; i++)
      P({
        jmp: 0,
        pts: rrect(cx - 70 * k, cy - 9 * k, 140 * k, 18 * k, 8 * k, 2),
        fill: "#c9a86a",
        stock: "none",
        lift: 0,
        pivot: [cx, cy],
        flow: true,
        anim: (t) => {
          const u = modulo(t * 0.5 + i / 5, 1),
            yy = lerp(150, -150, u);
          return {
            y: yy * k,
            sx: Math.sqrt(Math.max(0.05, 1 - (yy / 180) ** 2)),
            a: Math.sin(Math.PI * u),
          };
        },
      });
  });
}
// ===== Décor F : la fenêtre, l'escargot sur la vitre =====
{
  const S = set(
    "F",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = T("b"),
    NX = 300,
    GY = 1000,
    tEsc = cue("a-1", "escargot"),
    tVitre = cue("a-1", "vitre"),
    tPattes = cue("a-1", "pattes"),
    tComment = cue("a-1", "Comment"),
    tPied = cue("b-1", "pied"),
    tSeul = cue("b-1", "seul"),
    tLarge = cue("b-1", "large"),
    tDessous = cue("b-1", "dessous"),
    tOrteils = cue("b-2", "orteils"),
    tMuscles = cue("b-3", "muscles"),
    Z0 = C.FIN1,
    tMaint = cue("z-1", "maintenant"),
    tSalades = cue("z-2", "salades"),
    tMinutes = cue("z-2", "minutes"),
    tSauver = cue("z-2", "sauver"),
    END = SCHED.total,
    fin = (t) => t > Z0 - 0.5;
  // le mur de la chambre
  P({
    pts: rect(-900, -900, 3700, 2600),
    fill: "#f3d9b0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".1"/>`,
  });
  // le jardin, dehors : le ciel de pluie, la haie, la pelouse, les salades
  const WX = 620,
    WY = 60,
    WW = 1000,
    WH = 880;
  P({ pts: rect(WX, WY, WW, WH), fill: "#cfe0ea", stock: "coton", lift: 0, pad: 0, jmp: 0 });
  P({
    pts: band(WX, WX + WW, WY + 420, WY + 640, 3, 40, 160),
    fill: "#6f9a4c",
    stock: "roche",
    lift: 0,
    jmp: 0,
  });
  P({ pts: rect(WX, WY + 600, WW, 280), fill: "#9bc46a", stock: "roche", lift: 0, pad: 0, jmp: 0 });
  for (let i = 0; i < 4; i++)
    P({
      pts: blob(WX + 180 + i * 210, WY + 770, 80, 60, 12, i + 2, 0.2),
      smooth: true,
      fill: i % 2 ? "#7fc66a" : "#9bd67c",
      stock: "coton",
      lift: 2,
      jmp: 0,
      flow: true,
      pivot: [WX + 180 + i * 210, WY + 800],
      anim: (t) => ({
        x: 8 * Math.sin(t * 40) * E(t, tSalades, tSalades + 0.2),
        s: 1 + 0.12 * wob(t, tSalades + i * 0.06, 5, 7),
      }),
      over: (w, h) => frimousse(w, h, 1.6, { bouche: "o" }),
    });
  // la pluie, dehors
  for (let i = 0; i < 12; i++)
    P({
      pts: rrect(0, 0, 6, 40, 3, 2),
      fill: "#ffffff",
      alpha: 0.7,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.9 + rnd(i * 3 + 1), 1);
        return { x: WX + 40 + rnd(i * 7 + 2) * (WW - 80), y: WY + u * (WH - 60) };
      },
    });
  // l'escargot sur la vitre, vu par-dessous : il monte lentement, puis il fait demi-tour vers les salades
  const demi = (t) => E(t, tSalades - 0.4, tSalades + 0.5);
  const EX = WX + 750,
    EY = (t) =>
      WY + 620 - 3.2 * Math.min(t, tSalades) + 34 * (t > tSalades ? (t - tSalades) * demi(t) : 0);
  // sa trace de bave
  P({
    pts: rrect(EX - 30, WY + 240, 60, 640, 26, 3),
    fill: BAVE,
    alpha: 0.75,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [EX, WY + 880],
    flow: true,
    anim: (t) => ({ sy: (WY + 880 - (WY + 620 - 3.2 * Math.min(t, tSalades) + 120)) / 640 }),
  });
  dessous(EX, WY + 620, 1.0, {
    anim: (t) => ({ y: EY(t) - (WY + 620), r: 4 * Math.sin(t * 1.2) + 180 * demi(t) }),
  });
  // le cadre de la fenêtre et ses croisillons
  for (const [x, y, w, h] of [
    [WX - 40, WY - 40, WW + 80, 50],
    [WX - 40, WY + WH - 10, WW + 80, 60],
    [WX - 40, WY - 40, 50, WH + 90],
    [WX + WW - 10, WY - 40, 50, WH + 90],
    [WX + WW / 2 - 12, WY, 24, WH],
  ])
    P({ pts: rect(x, y, w, h, 3, 2), fill: "#fbf8f0", stock: "sugar", lift: 6, jmp: 0 });
  // les rideaux
  for (const e of [-1, 1])
    P({
      pts: [
        [WX + WW / 2 + e * (WW / 2 + 60), WY - 80],
        [WX + WW / 2 + e * (WW / 2 + 260), WY - 80],
        [WX + WW / 2 + e * (WW / 2 + 240), WY + WH + 60],
        [WX + WW / 2 + e * (WW / 2 + 90), WY + WH + 60],
      ],
      fill: "#e0473a",
      stock: "coton",
      lift: 6,
      jmp: 0,
      extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".3"/>`,
    });
  // ----- le nounours et la souris -----
  nounours(NX, GY + 60, {
    s: 2,
    bras: (t, d) =>
      d > 0
        ? kf(t, [
            [tEsc - 0.2, 14],
            [tEsc + 0.1, 130],
            [tPattes, 130],
            [tPattes + 0.3, 30],
            [Z0, 30],
            [tSalades, 30],
            [tSalades + 0.2, 150],
          ])
        : 14 + 136 * E(t, tSalades, tSalades + 0.2),
    peur: (t) => (t > tPattes - 0.1 && t < tComment + 0.8) || t > tSalades - 0.1,
    anim: (t) => ({
      y: -18 * wob(t, tEsc, 4, 6),
      x: -1100 * E(t, tSauver - 0.2, tSauver + 0.6),
      r: -8 * E(t, tSauver - 0.2, tSauver + 0.1),
    }),
  });
  souris(1780, GY + 40, {
    s: 0.9,
    bras: (t, d) => 14 + 10 * Math.sin(t * 2) + 120 * E(t, tSalades, tSalades + 0.2),
    peur: (t) => t > tSalades - 0.1,
    anim: (t) => ({ y: -30 * Math.abs(Math.sin((t - tSalades) * 8)) * (t > tSalades ? 1 : 0) }),
  });
  sfx(tSalades, "boing", 0.34);
  sfx(tSauver, "whoosh", 0.3);
  pointInt(EX + 260, WY + 300, { tin: tPattes, tout: T("g") - 0.1 });
  pointInt(EX + 260, WY + 240, { tin: tMaint - 0.2, tout: tSalades - 0.3 });
  // ----- les cartes -----
  label(120, 90, "LE PIED", { tin: tPied - 0.1, tout: tDessous + 0.8 });
  carteTxt(1420, 600, 400, 330, "", {
    tin: tOrteils - 0.3,
    tout: tMuscles + 0.6,
    rot: 3,
    from: [80, 60, 10],
    dessin: (W, H) =>
      `<path d="M${W * 0.3} ${H * 0.9}V${H * 0.42}q0 -40 60 -44q90 -4 100 60v${H * 0.34}Z" fill="#f3c9a8"/>` +
      [0, 1, 2, 3, 4]
        .map(
          (k) =>
            `<circle cx="${W * 0.34 + k * 34}" cy="${H * 0.26 - (k === 0 ? 10 : 0) + k * 6}" r="${k === 0 ? 24 : 17 - k}" fill="#f3c9a8"/>`,
        )
        .join(""),
  });
  interdit(1620, 765, 150, { layer: "hud", tin: tOrteils, tout: tMuscles + 0.6 });
  S.cam = camKeys([
    [0, { x: 1100, y: 540, z: 1.3 }],
    [tEsc, { x: 1120, y: 540, z: 1.34 }, "lin"],
    [tVitre, { x: EX, y: 560, z: 1.9 }, "io"],
    [tPattes, { x: EX, y: 550, z: 1.96 }, "lin"],
    [tComment + 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [T("g") + 0.3, { x: 970, y: 540, z: 1.04 }, "lin"],
    [B0 - 0.2, { x: 1000, y: 540, z: 1.2 }, "hold"],
    [tPied, { x: 1010, y: 540, z: 1.24 }, "lin"],
    [tSeul, { x: EX, y: 560, z: 2.2 }, "io"],
    [tDessous + 0.6, { x: EX, y: 540, z: 2.3 }, "lin"],
    [tOrteils, { x: EX + 120, y: 560, z: 1.6 }, "io"],
    [C.DESSOUS1 + 0.3, { x: EX + 100, y: 550, z: 1.9 }, "lin"],
    [Z0 - 0.2, { x: 960, y: 540, z: 1.1 }, "hold"],
    [tMaint, { x: 980, y: 540, z: 1.14 }, "lin"],
    [tSalades - 0.3, { x: EX, y: 420, z: 1.6 }, "io"],
    [tSalades + 0.4, { x: EX, y: 640, z: 1.25 }, "io"],
    [tMinutes, { x: EX, y: 650, z: 1.3 }, "lin"],
    [tSauver + 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [END, { x: 1000, y: 560, z: 1.12 }, "lin"],
  ]);
}
// ===== Décor P : le pied par-dessous, de très près =====
{
  const S = set("P", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    P0 = C.DESSOUS1,
    tVagues = cue("b-3", "vagues"),
    tCourent = cue("b-3", "courent"),
    tArriere = cue("b-3", "l'arrière"),
    tAvant = cue("b-3", "l'avant"),
    tChaque = cue("b-3", "Chaque"),
    tPousse = cue("b-3", "pousse"),
    tBave = cue("b-4", "bave"),
    tQuoi = cue("b-4", "quoi"),
    CY = 560;
  // la vitre : le jardin flou derrière, des gouttes
  P({
    pts: rect(-900, -900, 3700, 2600),
    fill: "#cfe0ea",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 2800, 700, 1900, 3, 60, 300),
    fill: "#b4d49a",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 300, 1300, 700, "#ffffff", { a: 0.6 });
  for (let i = 0; i < 14; i++)
    P({
      pts: gouttePts(60 + rnd(i * 3 + 1) * 1800, 60 + rnd(i * 7 + 2) * 960, 10 + (i % 3) * 5),
      smooth: true,
      fill: "#ffffff",
      alpha: 0.6,
      stock: "none",
      lift: 0,
      jmp: 0,
    });
  // l'escargot vu par-dessous, couché : la queue à gauche, la tête à droite. Il avance par petits pas.
  const pas = (t) => {
    const n = (t - P0) * 1.25,
      k = Math.floor(n);
    return (k + E(n - k, 0.3, 0.8)) * 14;
  };
  const X0 = 820;
  // la trace de bave, derrière lui
  P({
    pts: rrect(-900, CY - 150, 1300, 300, 140, 4),
    fill: BAVE,
    alpha: 0.8,
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    anim: (t) => ({ x: pas(t) - 60, s: 1 + 0.03 * wob(t, tBave, 4, 6) }),
    extra: (w, h) =>
      Array.from(
        { length: 12 },
        (_, k) =>
          `<ellipse cx="${w * (0.1 + k * 0.075)}" cy="${h * (0.3 + 0.4 * rnd(k))}" rx="34" ry="10" fill="#fff" opacity=".8"/>`,
      ).join(""),
  });
  group({ pivot: [X0, CY], flow: true, anim: (t) => ({ x: pas(t) }) }, () => {
    // la coquille, derrière
    P({
      jmp: 0,
      pts: oval(X0 - 60, CY - 20, 400, 360, 26),
      smooth: true,
      fill: "#a85f2c",
      stock: "kraft",
      lift: 2,
      over: (w, h) =>
        `<path d="M${w * 0.5} ${h * 0.5}a${w * 0.1} ${h * 0.1} 0 1 1 ${w * 0.12} ${h * 0.06}a${w * 0.22} ${h * 0.22} 0 1 1 ${-w * 0.32} ${-h * 0.1}" stroke="#7a3f1c" stroke-width="16" fill="none" opacity=".5"/>`,
    });
    // les antennes
    for (const [dy, len, r] of [
      [-70, 250, 30],
      [70, 250, 30],
      [-150, 150, 20],
      [150, 150, 20],
    ]) {
      P({
        jmp: 0,
        pts: strip(
          [
            [X0 + 480, CY + dy * 0.5],
            [X0 + 480 + len, CY + dy],
          ],
          36,
          24,
        ),
        fill: CORPS,
        stock: "coton",
        lift: 2,
        pivot: [X0 + 480, CY + dy * 0.5],
        flow: true,
        anim: (t) => ({ r: 4 * Math.sin(t * 2 + dy) }),
      });
      P({
        jmp: 0,
        pts: oval(X0 + 480 + len, CY + dy, r, r, 12),
        smooth: true,
        fill: r > 24 ? INK : CORPS,
        stock: "none",
        lift: 0,
        pivot: [X0 + 480, CY + dy * 0.5],
        flow: true,
        anim: (t) => ({ r: 4 * Math.sin(t * 2 + dy) }),
      });
    }
    // le pied : large et plat
    P({
      jmp: 0,
      pts: oval(X0, CY, 560, 230, 30),
      smooth: true,
      fill: "#f3dfb4",
      stock: "coton",
      lift: 4,
    });
    // la bouche, tout devant
    P({
      jmp: 0,
      pts: oval(X0 + 470, CY, 26, 44, 12),
      smooth: true,
      fill: "#d9a86c",
      stock: "none",
      lift: 0,
    });
    // les vagues : des bandes plus sombres qui courent de l'arrière vers l'avant
    for (let i = 0; i < 7; i++)
      P({
        jmp: 0,
        pts: rrect(X0 - 34, CY - 214, 68, 428, 30, 3),
        fill: "#c9a86a",
        stock: "none",
        lift: 0,
        pivot: [X0, CY],
        flow: true,
        anim: (t) => {
          const u = modulo((t - P0) * 0.36 + i / 7, 1),
            xx = lerp(-500, 500, u);
          return {
            x: xx,
            sy: Math.sqrt(Math.max(0.03, 1 - (xx / 560) ** 2)),
            a: 0.85 * Math.sin(Math.PI * u),
          };
        },
      });
  });
  // de l'arrière vers l'avant : la grande flèche
  P({
    jmp: 0,
    pts: arrowPts(500, 940, 900, 0, 50),
    fill: "#e0473a",
    stock: "sugar",
    lift: 6,
    tin: tArriere - 0.2,
    tout: tChaque + 0.2,
    from: [-200, 0, 0],
    snd: "pop",
  });
  // chaque vague le pousse : un petit « hop » à chaque pas
  for (let k = 0; k < 4; k++) sfx(tChaque + k * 0.8, "tic", 0.22);
  label(120, 90, "DES VAGUES", { tin: tVagues - 0.1, tout: tArriere - 0.4 });
  pointInt(300, 300, { tin: tBave, tout: C.BAVE1 });
  S.cam = camKeys([
    [P0 - 0.2, { x: 960, y: 540, z: 1.0 }],
    [tVagues, { x: 980, y: 540, z: 1.05 }, "lin"],
    [tVagues + 0.4, { x: 900, y: 560, z: 1.5 }, "io"],
    [tArriere - 0.3, { x: 960, y: 560, z: 1.56 }, "lin"],
    [tArriere + 0.2, { x: 1000, y: 600, z: 1.0 }, "io"],
    [tChaque, { x: 1010, y: 600, z: 1.04 }, "lin"],
    [tChaque + 0.4, { x: 1250, y: 560, z: 1.4 }, "io"],
    [tBave - 0.3, { x: 1290, y: 560, z: 1.44 }, "lin"],
    [tBave + 0.3, { x: 520, y: 560, z: 1.3 }, "io"],
    [C.BAVE1 + 0.3, { x: 500, y: 560, z: 1.36 }, "lin"],
  ]);
}
