/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 70 : pourquoi les zèbres ont des rayures ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  LION1: cue("b-3", "loin") - 0.5, // ce que voit le lion
  RAYE: cue("b-5", "forme") - 0.4, // « mais il est rayé ! » : le flanc de près
  LOIN: cue("b-6", "lion") - 0.5, // à plus de cinquante mètres
  FEUILLE: cue("b-8", "Essaie") - 0.3, // l'expérience : la feuille de traits fins
  COULOIR: cue("b-8", "Pose") - 0.3, // au fond du couloir
  IDEES1: cue("b-10", "Tu") - 0.3, // le tableau des idées : la première est barrée
  FRAIS: cue("r-1", "rafraîchir") - 0.5, // deuxième idée : se rafraîchir
  CLIM: cue("r-2", "Un") - 0.25, // le zèbre climatisé
  TONNEAUX: cue("r-3", "Des") - 0.3, // les tonneaux au soleil
  IDEES2: cue("r-4", "Encore") - 0.3, // le tableau : la deuxième est barrée
  TAON1: cue("c-1", "mouches") - 0.5, // les taons
  FERME1: cue("c-2", "Comment") - 0.3, // l'expérience : les chevaux en manteau
  RALENTI1: cue("d-1", "rayures") - 0.5, // au ralenti : l'atterrissage raté
  JAPON: cue("v-1", "Alors") - 0.3, // les vaches peintes
  DESSIN1: cue("d-3", "Et") - 0.3, // chaque zèbre a son dessin
  ORDI: cue("i-2", "Des") - 0.3, // la photo et l'ordinateur
  ECRAN: cue("i-2", "ordinateur") - 0.5, // l'écran
  NUIT1: cue("e-1", "Alors") - 0.3, // la chambre : le pyjama rayé
};
// ===== pièces communes à l'épisode =====
const RAIE = "#23252e",
  BLANCZ = "#fbfbf6",
  BRUNC = "#a8683a",
  HERBE = "#e8c75a";
// des rayures découpées à la forme du papier : n bandes, penchées de `pente`, décalées par `seed`
const raies =
  (n, seed = 0, pente = 0.12, horiz = false) =>
  (w, h) =>
    Array.from({ length: n }, (_, k) => {
      const u = (k + 0.5) / n + (rnd(seed * 7 + k) - 0.5) * (0.4 / n),
        e = ((horiz ? h : w) / n) * (0.42 + 0.2 * rnd(seed * 3 + k));
      return horiz
        ? `<path d="M0 ${f1(h * u)}Q${f1(w / 2)} ${f1(h * u + h * pente * (rnd(seed + k) - 0.5))} ${w} ${f1(h * u)}" stroke="${RAIE}" stroke-width="${f1(e)}" fill="none"/>`
        : `<path d="M${f1(w * u - w * pente)} 0Q${f1(w * u + w * 0.5 * pente * (rnd(seed + k) - 0.5))} ${f1(h / 2)} ${f1(w * u + w * pente)} ${h}" stroke="${RAIE}" stroke-width="${f1(e)}" fill="none"/>`;
    }).join("");
// un cheval ou un zèbre ; (x, y) = ses sabots. o : s, d, robe ("zebre", "brun", "gris"), manteau ("noir", "blanc", "raye"), seed, tete(t), queue(t), anim, show, more(q, b)
function equide(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    robe = o.robe || "zebre",
    z = robe === "zebre",
    fill = z ? BLANCZ : robe === "gris" ? "#8d8f94" : BRUNC,
    sombre = z ? RAIE : robe === "gris" ? "#77797e" : "#6f4222",
    seed = o.seed ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue
    group(
      {
        pivot: q(-172, -262),
        flow: true,
        anim: (t) => ({ r: d * (o.queue ? o.queue(t) : 10 * Math.sin(t * 3 + x)) }),
      },
      () => {
        P({
          ...b,
          pts: strip([q(-172, -262), q(-214, -180), q(-206, -110)], 15 * s, 8 * s),
          smooth: true,
          fill,
          stock: "coton",
          lift: 2,
        });
        P({
          ...b,
          pts: oval(...q(-204, -92), 16 * s, 34 * s, 10),
          smooth: true,
          fill: sombre,
          stock: "coton",
          lift: 2,
        });
      },
    );
    // les pattes
    [-128, -84, 104, 148].forEach((dx, i) => {
      P({
        ...b,
        pts: strip([q(dx, -190), q(dx + (i % 2 ? 4 : -4), -90), q(dx, -10)], 30 * s, 24 * s),
        fill,
        stock: "coton",
        lift: i % 2 ? 3 : 2,
        extra: z ? raies(6, seed + i, 0.2, true) : undefined,
      });
      P({
        ...b,
        pts: rrect(...q(dx - 15 * d, -16), 30 * s, 18 * s, 5 * s, 2),
        fill: "#3a3f4c",
        stock: "sugar",
        lift: 2,
      });
    });
    // le cou, la crinière, la tête
    group(
      {
        pivot: q(120, -290),
        flow: true,
        anim: (t) => ({ r: d * (o.tete ? o.tete(t) : 3 * Math.sin(t * 1.3 + x)) }),
      },
      () => {
        P({
          ...b,
          pts: strip([q(104, -350), q(160, -440), q(196, -500)], 30 * s),
          smooth: true,
          fill: sombre,
          stock: "coton",
          lift: 2,
        });
        P({
          ...b,
          pts: strip([q(110, -270), q(180, -370), q(216, -450)], 110 * s, 74 * s),
          smooth: true,
          fill,
          stock: "coton",
          lift: 4,
          extra: z ? raies(6, seed + 9, 0.2, true) : undefined,
        });
        // l'oreille
        P({ ...b, pts: [q(196, -492), q(206, -560), q(236, -500)], fill, stock: "coton", lift: 3 });
        // la tête, penchée vers l'avant
        P({
          ...b,
          pts: tourne(oval(...q(274, -450), 92 * s, 50 * s, 18), ...q(210, -450), 26 * d),
          smooth: true,
          fill,
          stock: "coton",
          lift: 5,
          extra: z ? raies(5, seed + 5, 0.3) : undefined,
        });
        // le museau sombre et l'œil
        P({
          ...b,
          pts: tourne(oval(...q(346, -450), 30 * s, 36 * s, 14), ...q(210, -450), 26 * d),
          smooth: true,
          fill: z ? RAIE : "#5a3a22",
          stock: "coton",
          lift: 2,
        });
        P({
          ...b,
          pts: oval(...q(248, -452), 15 * s, 15 * s, 12),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
        });
        P({
          ...b,
          pts: oval(...q(252, -450), 8 * s, 8 * s, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
        });
      },
    );
    // le corps
    P({
      ...b,
      pts: oval(...q(0, -250), 190 * s, 100 * s, 24),
      smooth: true,
      fill,
      stock: "coton",
      lift: 5,
      extra: z ? raies(9, seed, 0.06) : undefined,
    });
    // le manteau (pour l'expérience)
    if (o.manteau)
      P({
        ...b,
        pts: rrect(x - 176 * s, y - 356 * s, 352 * s, 170 * s, 50 * s, 4),
        fill: o.manteau === "noir" ? "#2b2f3a" : BLANCZ,
        stock: "coton",
        lift: 4,
        extra: o.manteau === "raye" ? raies(9, 3, 0.04) : undefined,
        over: (w, h) =>
          `<path d="M${w * 0.5} ${h}v${-h * 0.2}" stroke="#c8553a" stroke-width="${10 * s}"/>`,
      });
    if (o.more) o.more(q, b);
  });
}
// un taon : une grosse mouche ; (x, y) = son milieu. o : s, anim, show, pose(t) (1 = posé, les ailes au repos)
function taon(x, y, o = {}) {
  const s = o.s ?? 1;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const e of [-1, 1])
      P({
        layer: o.layer,
        jmp: 0,
        pts: oval(x - 4 * s, y - 22 * s + e * 2, 30 * s, 13 * s, 12),
        smooth: true,
        fill: "#ffffff",
        alpha: 0.7,
        stock: "none",
        lift: 0,
        pivot: [x + 6 * s, y - 12 * s],
        rot: e * 24,
        flow: true,
        anim: (t) => ({
          sy: o.pose && o.pose(t) > 0.5 ? 1 : 0.3 + 0.7 * Math.abs(Math.sin(t * 50 + e)),
        }),
      });
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x - 10 * s, y, 34 * s, 20 * s, 14),
      smooth: true,
      fill: "#5a4a3a",
      stock: "coton",
      lift: 3,
      extra: (w, h) =>
        `<path d="M${w * 0.2} 0V${h}M${w * 0.4} 0V${h}M${w * 0.6} 0V${h}" stroke="#2f261c" stroke-width="${5 * s}"/>`,
    });
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x + 24 * s, y - 2 * s, 17 * s, 17 * s, 12),
      smooth: true,
      fill: "#3f3a34",
      stock: "coton",
      lift: 2,
    });
    for (const e of [-1, 1])
      P({
        layer: o.layer,
        jmp: 0,
        pts: oval(x + 30 * s, y - 4 * s + e * 9 * s, 8 * s, 8 * s, 10),
        smooth: true,
        fill: "#7fd06a",
        stock: "none",
        lift: 0,
      });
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
// le ciel, les collines, l'acacia et l'herbe de la savane
function fondSavane(x0, w, gy, o = {}) {
  P({
    pts: rect(x0, -900, w, 1900),
    fill: o.ciel || "#fbe6b8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 360, gy - 60, 3, 70, 320),
    fill: "#e9b98a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 250, gy - 60, 8, 40, 240),
    fill: "#dca86e",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 120, gy + 800, 9, 14, 150),
    fill: o.herbe || HERBE,
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from({ length: 60 }, (_, i) => {
        const cx = rnd(i * 2 + 1) * W,
          cy = 60 + rnd(i * 5 + 3) * 420;
        return `<path d="M${f1(cx)} ${f1(cy)}l-10 -44M${f1(cx)} ${f1(cy)}l4 -52M${f1(cx)} ${f1(cy)}l16 -40" stroke="#c9a53a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      }).join(""),
  });
}
// un acacia ; (x, y) = le pied
function acacia(x, y, s = 1) {
  P({
    pts: strip(
      [
        [x, y],
        [x + 20 * s, y - 220 * s],
        [x - 10 * s, y - 380 * s],
      ],
      46 * s,
      26 * s,
    ),
    smooth: true,
    fill: "#7a4f24",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: strip(
      [
        [x + 16 * s, y - 240 * s],
        [x + 130 * s, y - 350 * s],
      ],
      22 * s,
      12 * s,
    ),
    fill: "#7a4f24",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: oval(x, y - 420 * s, 330 * s, 76 * s, 20),
    smooth: true,
    fill: "#7fae5a",
    stock: "roche",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: oval(x + 90 * s, y - 470 * s, 210 * s, 56 * s, 18),
    smooth: true,
    fill: "#6f9a4c",
    stock: "roche",
    lift: 4,
    jmp: 0,
  });
}
// une touffe d'herbe haute ; (x, y) = le pied
const touffe = (x, y, s = 1, fill = "#d9b244") =>
  P({
    pts: [
      [x - 120 * s, y],
      [x - 100 * s, y - 150 * s],
      [x - 60 * s, y - 60 * s],
      [x - 30 * s, y - 210 * s],
      [x, y - 80 * s],
      [x + 40 * s, y - 230 * s],
      [x + 70 * s, y - 70 * s],
      [x + 110 * s, y - 170 * s],
      [x + 130 * s, y],
    ],
    fill,
    stock: "roche",
    lift: 5,
    jmp: 0,
    flow: true,
    pivot: [x, y],
    anim: (t) => ({ r: 2 * Math.sin(t * 1.4 + x) }),
  });
// la tête du lion : la crinière, le museau, les oreilles ; (x, y) = le menton
function lion(x, y, o = {}) {
  const s = o.s ?? 1;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      jmp: 0,
      pts: blob(x, y - 130 * s, 190 * s, 180 * s, 16, 5, 0.14),
      smooth: true,
      fill: "#a8632a",
      stock: "roche",
      lift: 4,
    });
    for (const e of [-1, 1])
      P({
        jmp: 0,
        pts: oval(x + e * 96 * s, y - 250 * s, 34 * s, 34 * s, 12),
        smooth: true,
        fill: "#e0a84e",
        stock: "coton",
        lift: 3,
      });
    P({
      jmp: 0,
      pts: oval(x, y - 124 * s, 124 * s, 116 * s, 20),
      smooth: true,
      fill: "#eab75c",
      stock: "coton",
      lift: 5,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.7}" rx="${w * 0.26}" ry="${h * 0.18}" fill="#fbe6c0"/><path d="M${w * 0.44} ${h * 0.6}h${w * 0.12}l${-w * 0.06} ${h * 0.07}Z" fill="${INK}"/><circle cx="${w * 0.32}" cy="${h * 0.42}" r="${12 * s}" fill="${INK}"/><circle cx="${w * 0.68}" cy="${h * 0.42}" r="${12 * s}" fill="${INK}"/><path d="M${w * 0.4} ${h * 0.76}q${w * 0.1} ${h * 0.08} ${w * 0.2} 0" stroke="${INK}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>`,
    });
  });
}
// ===== Décor S : la savane =====
{
  const S = set(
    "S",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = T("b"),
    GY = 880,
    NX = 1500,
    ZX = 620,
    tCheval = cue("a-1", "cheval"),
    tPyjama = cue("a-1", "pyjama"),
    tNon = cue("a-1", "non"),
    tZebre = cue("a-1", "zèbre"),
    tPourquoi = cue("a-1", "pourquoi"),
    tSavants = cue("b-1", "savants"),
    tCent = cue("b-1", "cent"),
    tPrem = cue("b-1", "Première"),
    tCacher = cue("b-1", "cacher"),
    tLions = cue("b-1", "lions"),
    tSeCacher = cue("b-2", "cacher"),
    tNoir = cue("b-2", "noir"),
    tHerbe = cue("b-2", "l'herbe"),
    tRaison = cue("b-3", "raison");
  fondSavane(-900, 3700, GY);
  lueur(1400, 180, 800, 520, "#fff3c8", { a: 0.8 });
  P({
    pts: oval(1400, 190, 100, 100, 22),
    smooth: true,
    fill: "#ffb84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  cloud(200, 140, 190, { drift: 10, wrap: 2600, fill: "#fff6e6" });
  acacia(180, GY - 60, 1.3);
  acacia(1900, GY - 80, 1.0);
  // le troupeau, au loin
  equide(-240, GY - 80, { s: 0.36, seed: 4, tete: (t) => 30 + 6 * Math.sin(t * 2) });
  equide(1760, GY - 90, { s: 0.34, d: -1, seed: 7 });
  equide(2300, GY - 80, { s: 0.36, d: -1, seed: 9, tete: (t) => 30 + 6 * Math.sin(t * 2.3) });
  // la touffe où le lion se cache
  lion(1100, GY - 40, {
    s: 0.8,
    show: (t) => t > tLions - 0.4,
    anim: (t) => ({
      s: 0.35 + 0.65 * E(t, tLions - 0.4, tLions),
      y: 60 * (1 - E(t, tLions - 0.4, tLions)) - 20 * wob(t, tLions, 4, 6) + 14 * Math.sin(t * 2),
    }),
  });
  touffe(1100, GY + 30, 1.5);
  // le zèbre vedette : il arrive, puis il essaie de se cacher derrière une touffe bien trop petite
  const cache = (t) => E(t, tCacher - 0.2, tCacher + 0.3);
  equide(ZX, GY + 30, {
    s: 1.0,
    seed: 2,
    tete: (t) => 3 * Math.sin(t * 1.4) + 30 * cache(t) + 10 * wob(t, tZebre, 3, 5),
    queue: (t) => 14 * Math.sin(t * 4),
    anim: (t) => ({
      x: -1300 * (1 - E(t, 0.1, tPyjama)) - 120 * cache(t),
      y: -16 * Math.abs(Math.sin(t * 8)) * (t < tPyjama ? 1 : 0) + 30 * cache(t),
      sy: 1 - 0.12 * cache(t),
    }),
  });
  touffe(ZX + 60, GY + 110, 0.9, "#d2a83a");
  // ----- la souris et le nounours explorateur -----
  souris(NX + 240, GY + 40, {
    s: 0.9,
    bras: (t, d) => 14 + 10 * Math.sin(t * 2),
    peur: (t) => t > tLions - 0.1 && t < tSeCacher,
  });
  nounours(NX, GY + 30, {
    s: 2,
    bras: (t, d) =>
      d < 0
        ? kf(t, [
            [tCheval - 0.2, 14],
            [tCheval + 0.1, 120],
            [tNon, 120],
            [tNon + 0.3, 30],
            [tHerbe - 0.2, 30],
            [tHerbe + 0.1, 110],
            [tRaison, 20],
          ])
        : 14,
    peur: (t) => (t > tNon - 0.1 && t < tZebre + 0.5) || (t > tLions - 0.1 && t < tSeCacher),
  });
  // le casque d'explorateur
  P({
    pts: oval(NX, GY + 30 - 440, 120, 60, 18),
    smooth: true,
    fill: "#e9dcb8",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  P({
    pts: rrect(NX - 160, GY + 30 - 430, 320, 34, 16, 3),
    fill: "#d9c99a",
    stock: "kraft",
    lift: 8,
    jmp: 0,
  });
  // le « ? » de Zoé
  P({
    pts: oval(ZX + 420, GY - 520, 66, 66, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tPourquoi,
    tout: T("g") - 0.1,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 32}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="94" fill="${INK}">?</text>`,
  });
  // ----- les cartes fixes à l'écran -----
  carteTxt(1380, 70, 440, 300, "+ DE 100 ANS", {
    tin: tCent - 0.3,
    tout: tPrem - 0.2,
    rot: 3,
    from: [80, -60, 10],
    ty: 0.86,
    fs: 54,
    dessin: (W, H) =>
      `<circle cx="${W * 0.42}" cy="${H * 0.36}" r="62" fill="#cfe8f5" stroke="${INK}" stroke-width="12"/><path d="M${W * 0.53} ${H * 0.5}l60 56" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><text x="${W * 0.42}" y="${H * 0.36 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="${INK}">?</text>`,
  });
  carteTxt(100, 80, 360, 200, "IDÉE 1", { tin: tPrem - 0.1, fs: 84, ty: 0.7 });
  S.cam = camKeys([
    [0, { x: 700, y: 560, z: 1.2 }],
    [tPyjama, { x: 760, y: 560, z: 1.25 }, "lin"],
    [tNon + 0.3, { x: ZX + 100, y: 520, z: 1.6 }, "io"],
    [tPourquoi, { x: ZX + 100, y: 520, z: 1.66 }, "lin"],
    [tPourquoi + 0.5, { x: 960, y: 540, z: 1.0 }, "io"],
    [T("g") + 0.3, { x: 970, y: 540, z: 1.04 }, "lin"],
    [B0 - 0.2, { x: 1100, y: 540, z: 1.2 }, "hold"],
    [tPrem - 0.3, { x: 1080, y: 540, z: 1.24 }, "lin"],
    [tPrem + 0.3, { x: 960, y: 540, z: 1.0 }, "io"],
    [tCacher, { x: 950, y: 540, z: 1.03 }, "lin"],
    [tCacher + 0.5, { x: ZX + 40, y: 640, z: 1.5 }, "io"],
    [tLions - 0.4, { x: ZX + 50, y: 640, z: 1.54 }, "lin"],
    [tLions + 0.1, { x: 1120, y: 640, z: 1.6 }, "io"],
    [tSeCacher, { x: 1120, y: 636, z: 1.66 }, "lin"],
    [tSeCacher + 0.5, { x: 900, y: 560, z: 1.1 }, "io"],
    [tHerbe, { x: 880, y: 560, z: 1.14 }, "lin"],
    [C.LION1 + 0.3, { x: ZX + 60, y: 620, z: 1.5 }, "io"],
    [C.RAYE - 0.1, { x: ZX - 20, y: 610, z: 2.3 }, "hold"],
    [C.LOIN + 0.3, { x: ZX + 30, y: 600, z: 2.5 }, "lin"],
  ]);
}
// ===== Décor V : ce que voit le lion, de loin =====
{
  const S = set(
    "V",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    V0 = C.LION1,
    tLoin = cue("b-3", "loin"),
    tForme = cue("b-3", "forme"),
    tGrise = cue("b-3", "grise"),
    tRepere = cue("b-3", "repère"),
    tRaye = cue("b-5", "rayé");
  fondSavane(-900, 3700, 760);
  acacia(300, 700, 1.0);
  acacia(1700, 690, 0.8);
  // le zèbre vu de loin : une grande forme grise sur l'herbe jaune
  equide(960, 800, {
    s: 0.9,
    robe: "gris",
    tete: (t) => 30 + 5 * Math.sin(t * 2),
    anim: (t) => ({ s: 1 + 0.06 * wob(t, tGrise, 4, 6) }),
  });
  // les jumelles du lion : un grand cache sombre percé d'un rond
  P({
    layer: "hud",
    pts: trouRond(-200, -200, 2320, 1480, 960, 540, 470),
    fill: "#3a2a1a",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  // les oreilles du lion, en bas : c'est lui qui regarde
  for (const e of [-1, 1])
    P({
      layer: "hud",
      pts: oval(960 + e * 330, 1090, 110, 110, 16),
      smooth: true,
      fill: "#a8632a",
      stock: "roche",
      lift: 6,
      jmp: 0,
      flow: true,
      anim: (t) => ({ y: -30 * wob(t, tRepere, 4, 6) + 8 * Math.sin(t * 2 + e) }),
    });
  // la cible : il la repère très bien
  P({
    layer: "hud",
    pts: anneau(960, 520, 250, 26),
    fill: "#d9342b",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tRepere - 0.15,
    tout: C.RAYE + 0.2,
    from: [0, 0, 40],
    snd: "pop",
    flow: true,
    pivot: [960, 520],
    anim: (t) => ({ s: 1 + 0.06 * Math.sin(t * 8) }),
  });
  sfx(tRepere, "chime", 0.3);
  S.cam = camKeys([
    [V0 - 0.2, { x: 960, y: 560, z: 1.0 }],
    [tForme, { x: 960, y: 560, z: 1.1 }, "lin"],
    [tGrise + 0.4, { x: 960, y: 580, z: 1.5 }, "io"],
    [C.RAYE + 0.3, { x: 960, y: 580, z: 1.6 }, "lin"],
  ]);
}
// ===== Décor M : les taons, sur le cheval et sur le zèbre =====
{
  const S = set("M", [["world", 1]], { res: 1.5 });
  const C = COUPE,
    M0 = C.TAON1,
    GY = 880,
    tMouches = cue("c-1", "mouches"),
    tTaons = cue("c-1", "taons"),
    tPiquent = cue("c-1", "piquent"),
    tMaladies = cue("c-1", "maladies"),
    tPosent = cue("c-1", "posent"),
    tMal = cue("c-1", "mal"),
    tRayures = cue("c-1", "rayures"),
    HX = 500, // l'antilope brune, sans rayures
    ZX = 1400; // le zèbre
  fondSavane(-900, 3700, GY);
  lueur(400, 180, 800, 520, "#fff3c8", { a: 0.8 });
  acacia(960, GY - 70, 1.2);
  // une cousine sans rayures : elle se fait piquer
  equide(HX, GY + 30, {
    s: 0.95,
    robe: "brun",
    tete: (t) =>
      4 * Math.sin(t * 1.4) - 16 * wob(t, tPiquent, 4, 5) - 10 * wob(t, tPiquent + 0.6, 4, 5),
    queue: (t) => 30 * Math.sin(t * 9),
    anim: (t) => ({ y: -30 * wob(t, tPiquent, 5, 6) - 20 * wob(t, tPiquent + 0.6, 5, 6) }),
  });
  equide(ZX, GY + 30, { s: 0.95, d: -1, seed: 2, queue: (t) => 16 * Math.sin(t * 5) });
  // les taons : ils tournent, puis ils se posent sur le pelage brun… et ratent le zèbre
  const CIBLES = [
    [HX - 60, GY - 250],
    [HX + 60, GY - 300],
    [HX + 150, GY - 400],
    [HX - 120, GY - 190],
  ];
  CIBLES.forEach(([cx, cy], i) => {
    const tp = tPiquent - 0.2 + i * 0.3;
    taon(0, 0, {
      s: 1.3,
      pose: (t) => (t > tp ? 1 : 0),
      anim: (t) => {
        const u = E(t, tp - 0.9, tp),
          ax = cx - 300 + 260 * Math.sin(t * 2.2 + i * 2),
          ay = cy - 260 + 110 * Math.sin(t * 3.1 + i);
        return { x: lerp(ax, cx, u), y: lerp(ay, cy, u), r: 20 * Math.sin(t * 5 + i) * (1 - u) };
      },
    });
    // la piqûre : un bouton rouge
    P({
      jmp: 0,
      pts: oval(cx - 30, cy + 26, 16, 16, 10),
      smooth: true,
      fill: "#e0473a",
      stock: "none",
      lift: 0,
      tin: tp + 0.3,
      snd: false,
    });
    sfx(tp, "pop", 0.24);
  });
  // autour du zèbre : ils arrivent, ils hésitent, ils repartent
  for (let i = 0; i < 4; i++)
    taon(0, 0, {
      s: 1.3,
      anim: (t) => {
        const u = modulo((t - tPosent) * 0.5 + i / 4, 1),
          vient = Math.sin(Math.PI * u);
        return {
          x: ZX - 40 + (i - 1.5) * 120 + 380 * (1 - vient) * (i % 2 ? 1 : -1),
          y: GY - 300 - 320 * (1 - vient) + 30 * Math.sin(t * 9 + i),
          r: 30 * Math.sin(t * 7 + i),
        };
      },
    });
  sfx(tMouches, "vibreur", 0.16);
  sfx(tPosent, "vibreur", 0.16);
  interdit(ZX - 20, GY - 250, 150, { tin: tMal - 0.1, tout: C.FERME1 });
  label(680, 90, "LES TAONS", { tin: tTaons - 0.1, tout: tMaladies - 0.2 });
  // les maladies : un thermomètre et une mine fatiguée, près de l'animal piqué
  P({
    pts: rect(HX - 380, GY - 620, 260, 220, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -4,
    tin: tMaladies - 0.2,
    tout: tPosent - 0.1,
    from: [-80, -60, -10],
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="76" fill="#bfe08a"/><path d="M${w * 0.34} ${h * 0.42}l24 10M${w * 0.66} ${h * 0.42}l-24 10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M${w * 0.38} ${h * 0.68}q${w * 0.12} -22 ${w * 0.24} 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="${w * 0.6}" y="${h * 0.6}" width="90" height="16" rx="8" fill="#e0473a" transform="rotate(-24 ${w * 0.6} ${h * 0.6})"/>`,
  });
  S.cam = camKeys([
    [M0 - 0.2, { x: 960, y: 520, z: 1.0 }],
    [tTaons - 0.2, { x: 950, y: 520, z: 1.04 }, "lin"],
    [tTaons + 0.3, { x: HX + 60, y: 500, z: 1.4 }, "io"],
    [tMaladies + 0.6, { x: HX + 40, y: 500, z: 1.46 }, "lin"],
    [tPosent + 0.3, { x: ZX - 60, y: 520, z: 1.4 }, "io"],
    [C.FERME1 + 0.3, { x: ZX - 80, y: 520, z: 1.46 }, "lin"],
  ]);
}
