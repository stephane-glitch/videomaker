/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// un pré vert sous un ciel clair (l'essai des tonneaux, la ferme du Japon)
function fondPre(x0, w, gy, o = {}) {
  P({
    pts: rect(x0, -900, w, 1900),
    fill: o.ciel || "#cfe6f5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 240, gy - 20, 4, 70, 240),
    fill: o.colline || "#9cc47a",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 70, gy + 800, 9, 12, 160),
    fill: o.herbe || "#7fb56a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
}
// ===== Décor F : deuxième idée, se rafraîchir. 1) le flanc au soleil : le noir chauffe, le blanc moins  2) le zèbre climatisé =====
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
    F0 = C.FRAIS,
    F1 = C.CLIM,
    FIN = C.TONNEAUX,
    X2 = 3200,
    SY = 560, // le dessus du pelage
    tSoleil = cue("r-1", "soleil"),
    tNoir = cue("r-1", "noir"),
    tChauffe = cue("r-1", "chauffe"),
    tBlanc = cue("r-1", "blanc"),
    tEntre = cue("r-1", "Entre"),
    tCourant = cue("r-1", "courant"),
    tClim = cue("r-2", "climatisé");
  // ---------- 1) le pelage de très près, sous le soleil ----------
  P({
    pts: rect(-900, -900, 3400, 2900),
    fill: "#fbe6b8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 60, 900, 520, "#fff0b0", { a: 0.9 });
  P({
    pts: oval(960, 110, 120, 120, 26),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 3) + 0.2 * wob(t, tSoleil, 4, 6) }),
  });
  // les rayons qui tombent sur le dos
  for (let i = 0; i < 7; i++)
    P({
      pts: rect(-9, 0, 18, 120),
      fill: "#f7c948",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      alpha: 0.8,
      anim: (t) => {
        const u = modulo(t * 0.9 + i / 7, 1);
        return { x: 300 + i * 220, y: 180 + 260 * u, a: 0.8 * Math.sin(Math.PI * u) };
      },
    });
  // le pelage : de larges bandes noires et blanches
  const BW = 280,
    bandes = [-200, 80, 360, 640, 920, 1200, 1480, 1760, 2040];
  bandes.forEach((x, i) =>
    P({
      pts: rect(x, SY, BW + 4, 900, i, 2),
      fill: i % 2 ? BLANCZ : RAIE,
      stock: "coton",
      lift: i % 2 ? 2 : 3,
      jmp: 0,
      res: 0.8,
      extra: (w, h) =>
        Array.from(
          { length: 16 },
          (_, k) =>
            `<path d="M${f1(rnd(i * 9 + k) * w)} ${f1(10 + rnd(k * 3 + i) * 200)}v${20 + (k % 3) * 12}" stroke="${i % 2 ? "#d9d6c8" : "#3d404c"}" stroke-width="5" stroke-linecap="round"/>`,
        ).join(""),
    }),
  );
  // le noir chauffe : une lueur rouge et un petit thermomètre haut ; le blanc : un thermomètre plus bas
  const chaud = (t) => E(t, tChauffe - 0.3, tChauffe + 0.4);
  bandes.forEach((x, i) => {
    if (i % 2 || x < 0 || x > 1800) return;
    lueur(x + BW / 2, SY + 60, 200, 150, "#ff5a36", {
      a: 0.8,
      flow: true,
      show: (t) => t > tChauffe - 0.3,
      anim: (t) => ({ a: chaud(t) * (0.7 + 0.2 * Math.sin(t * 5 + i)) }),
    });
    // l'air chaud qui monte au-dessus du noir
    for (let k = 0; k < 3; k++)
      P({
        pts: strip(
          [
            [0, 0],
            [14, -34],
            [-10, -68],
            [8, -100],
          ],
          9,
        ),
        smooth: true,
        fill: "#e8563a",
        stock: "none",
        lift: 0,
        jmp: 0,
        flow: true,
        show: (t) => t > tChauffe - 0.2,
        anim: (t) => {
          const u = modulo(t * 0.8 + k / 3 + i * 0.13, 1);
          return {
            x: x + 60 + k * 80,
            y: SY - 10 - 170 * u,
            a: chaud(t) * Math.sin(Math.PI * u) * 0.9,
            sx: 1 + 0.3 * Math.sin(t * 6 + k),
          };
        },
      });
  });
  // les deux thermomètres, plantés dans une bande noire et une bande blanche
  thermometre(500, 420, {
    h: 330,
    zero: 0.2,
    fill: "#d9482f",
    niveau: (t) => 0.3 + 0.62 * chaud(t),
    g: { tin: tNoir - 0.3, from: [0, -200, 0] },
  });
  thermometre(780, 420, {
    h: 330,
    zero: 0.2,
    fill: "#2463b4",
    niveau: (t) => 0.3 + 0.22 * E(t, tBlanc - 0.3, tBlanc + 0.4),
    g: { tin: tBlanc - 0.4, from: [0, -200, 0] },
  });
  // entre les deux, un petit courant d'air : des flèches qui tournent du blanc vers le noir
  [1000, 1560].forEach((cx, j) => {
    for (let k = 0; k < 4; k++)
      P({
        pts: arrowPts(-34, 0, 68, 0, 15),
        fill: "#4a8fd0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        flow: true,
        show: (t) => t > tEntre - 0.1,
        anim: (t) => {
          const a = (j ? -1 : 1) * (t * 2.4 + (k * Math.PI) / 2),
            ap = E(t, tEntre - 0.1 + k * 0.1, tEntre + 0.3 + k * 0.1);
          return {
            x: cx + 130 * Math.cos(a),
            y: SY - 150 + 80 * Math.sin(a),
            r: (a * 180) / Math.PI + (j ? -90 : 90),
            a: ap,
            s: 0.7 + 0.3 * ap,
          };
        },
      });
  });
  sfx(tChauffe, "gresille", 0.25);
  sfx(tCourant, "souffle", 0.3);
  // ---------- 2) le zèbre climatisé ----------
  fondSavane(X2 - 600, 3200, 860);
  lueur(X2 + 1400, 180, 800, 520, "#fff3c8", { a: 0.8 });
  acacia(X2 + 250, 800, 1.0);
  const ZX = X2 + 940,
    ZY = 890;
  equide(ZX, ZY, {
    s: 1.25,
    seed: 5,
    tete: (t) => -8 + 4 * Math.sin(t * 2),
    queue: (t) => 30 + 16 * Math.sin(t * 9),
    anim: (t) => ({ y: -20 * wob(t, F1 + 0.2, 4, 6) }),
  });
  // le ventilateur posé sur son dos
  P({
    pts: rect(ZX - 60, ZY - 470, 26, 130),
    fill: "#7a7f8c",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: oval(ZX - 47, ZY - 500, 120, 120, 24),
    smooth: true,
    fill: "#dfe6ee",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    alpha: 0.85,
  });
  group({ pivot: [ZX - 47, ZY - 500], flow: true, anim: (t) => ({ r: t * 900 }) }, () => {
    for (let k = 0; k < 3; k++)
      P({
        pts: oval(
          ZX - 47 + 56 * Math.cos((k * 2 * Math.PI) / 3),
          ZY - 500 + 56 * Math.sin((k * 2 * Math.PI) / 3),
          54,
          24,
          12,
        ),
        smooth: true,
        fill: "#4a8fd0",
        stock: "sugar",
        lift: 5,
        jmp: 0,
        rot: k * 120,
        pivot: [
          ZX - 47 + 56 * Math.cos((k * 2 * Math.PI) / 3),
          ZY - 500 + 56 * Math.sin((k * 2 * Math.PI) / 3),
        ],
      });
  });
  // le vent frais et ses flocons
  for (let i = 0; i < 12; i++)
    P({
      pts: starPts(0, 0, 16, 6, 6),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const u = modulo(t * 0.9 + i / 12, 1);
        return {
          x: ZX + 60 + 560 * u,
          y: ZY - 520 + (i % 4) * 44 + 40 * Math.sin(u * 8 + i),
          a: Math.sin(Math.PI * u),
          r: t * 120,
        };
      },
    });
  // le nounours profite du frais : son chapeau s'envole presque
  nounours(X2 + 1560, ZY + 30, {
    s: 1.8,
    bras: (t, d) => 40 + 16 * Math.sin(t * 5 + d),
    anim: (t) => ({ r: 4 * Math.sin(t * 3), y: -18 * wob(t, tClim, 4, 6) }),
  });
  sfx(F1, "souffle", 0.35);
  S.cam = camKeys([
    [F0 - 0.1, { x: 960, y: 400, z: 1.0 }],
    [tNoir - 0.3, { x: 960, y: 410, z: 1.05 }, "lin"],
    [tNoir + 0.2, { x: 640, y: 460, z: 1.5 }, "io"],
    [tEntre - 0.4, { x: 660, y: 460, z: 1.56 }, "lin"],
    [tEntre + 0.2, { x: 1240, y: 440, z: 1.3 }, "io"],
    [F1 - 0.02, { x: 1260, y: 440, z: 1.36 }, "lin"],
    [F1, { x: X2 + 1000, y: 540, z: 1.1 }, "hold"],
    [FIN + 0.3, { x: X2 + 960, y: 500, z: 1.3 }, "lin"],
  ]);
}
// ===== Décor B : l'essai des tonneaux pleins d'eau, en plein soleil =====
{
  const S = set(
    "B",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = C.TONNEAUX,
    FIN = C.IDEES2,
    GY = 860,
    tTeste = cue("r-3", "testé"),
    tTonn = cue("r-3", "tonneaux"),
    tEau = cue("r-3", "eau"),
    tUnNoir = cue("r-3", "noir"),
    tUnBlanc = cue("r-3", "blanc"),
    tUnGris = cue("r-3", "gris"),
    tUnRaye = cue("r-3", "rayé"),
    tSoleil = cue("r-3", "soleil"),
    tLeRaye = cue("r-3", "rayé", 1),
    tPlus = cue("r-3", "plus"),
    tFrais = cue("r-3", "frais"),
    TX = [520, 860, 1200, 1540],
    quand = [tUnNoir, tUnBlanc, tUnGris, tUnRaye],
    couleurs = [RAIE, BLANCZ, "#9a9da6", BLANCZ],
    niveaux = [0.92, 0.6, 0.76, 0.76];
  fondPre(-900, 3700, GY);
  lueur(1560, 120, 800, 520, "#fff3c8", { a: 0.9 });
  P({
    pts: oval(1640, 150, 110, 110, 26),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 3) + 0.3 * wob(t, tSoleil, 4, 6) }),
  });
  // le chercheur et son carnet
  savant(190, GY + 60, {
    s: 0.86,
    lunettes: true,
    pose: (t) => ({
      aL: 20 + 70 * E(t, tTonn - 0.3, tTonn) * (1 - E(t, tSoleil - 0.3, tSoleil)),
      aR: 30 + 10 * Math.sin(t * 3),
      head: 5 * Math.sin(t * 1.5),
      brows: t > tLeRaye ? 1 : 0,
      mouth: t > tFrais - 0.2 ? 1 : 0,
      look: [1, 0],
    }),
    anim: (t) => ({ y: -14 * wob(t, tTeste, 4, 6) }),
  });
  TX.forEach((x, i) => {
    const tc = quand[i] - 0.35,
      g = { tin: tc, from: [0, -500, i % 2 ? 8 : -8], snd: "pop" },
      monte = (t) => E(t, tSoleil - 0.2, tLeRaye);
    // le tréteau
    P({
      pts: [
        [x - 120, GY + 30],
        [x - 90, GY - 60],
        [x + 90, GY - 60],
        [x + 120, GY + 30],
        [x + 96, GY + 30],
        [x + 74, GY - 36],
        [x - 74, GY - 36],
        [x - 96, GY + 30],
      ],
      fill: "#8a5a2c",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
    // le tonneau, habillé de sa robe
    P({
      pts: rrect(x - 130, GY - 290, 260, 240, 60, 6),
      fill: couleurs[i],
      stock: "coton",
      lift: 5,
      jmp: 0,
      ...g,
      extra: i === 3 ? raies(7, 4, 0.06) : undefined,
      over: (w, h) =>
        `<rect x="0" y="${h * 0.14}" width="${w}" height="10" fill="#7a7f8c" opacity=".7"/><rect x="0" y="${h * 0.8}" width="${w}" height="10" fill="#7a7f8c" opacity=".7"/>`,
    });
    // son thermomètre
    thermometre(x, GY - 430, {
      h: 300,
      zero: 0.12,
      fill: "#d9482f",
      niveau: (t) => 0.3 + (niveaux[i] - 0.3) * monte(t),
      g: { tin: tc + 0.15, from: [0, -400, 0] },
    });
  });
  // le rayé n'est pas plus frais : il fait jeu égal avec le gris
  P({
    pts: rect(TX[2] + 110, GY - 560, 120, 90, 2, 2),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    rot: -3,
    tin: tPlus - 0.3,
    from: [0, -80, 10],
    snd: "pop",
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="96" fill="${INK}">=</text>`,
  });
  // un flocon barré : pas de fraîcheur en plus
  P({
    pts: starPts(TX[3] + 190, GY - 420, 70, 24, 6),
    fill: "#bfe0f2",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    tin: tFrais - 0.4,
    from: [80, 0, 30],
  });
  interdit(TX[3] + 190, GY - 420, 100, { tin: tFrais - 0.2, snd: "pop-gros" });
  label(120, 100, "DES TONNEAUX PLEINS D'EAU", { tin: tTonn - 0.1, tout: tUnNoir - 0.5 });
  S.cam = camKeys([
    [B0 - 0.1, { x: 560, y: 560, z: 1.3 }],
    [tTonn, { x: 600, y: 560, z: 1.36 }, "lin"],
    [tUnNoir - 0.3, { x: 700, y: 520, z: 1.4 }, "io"],
    [tUnRaye + 0.3, { x: 1360, y: 520, z: 1.4 }, "lin"],
    [tSoleil, { x: 1030, y: 480, z: 1.0 }, "io"],
    [tLeRaye - 0.3, { x: 1030, y: 476, z: 1.04 }, "lin"],
    [tLeRaye + 0.3, { x: 1390, y: 440, z: 1.55 }, "io"],
    [FIN + 0.3, { x: 1410, y: 440, z: 1.64 }, "lin"],
  ]);
}
// une vache noire, vue de profil ; (x, y) = ses sabots. o : s, d, peinte(t) → 0..1 (les rayures blanches apparaissent de l'avant vers l'arrière),
//     tete(t), queue(t), anim, show
function vache(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    NOIRV = "#2b2c33";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue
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
          fill: NOIRV,
          stock: "coton",
          lift: 2,
        });
        P({
          jmp: 0,
          pts: oval(...q(-224, -92), 16 * s, 30 * s, 10),
          smooth: true,
          fill: "#17181c",
          stock: "coton",
          lift: 2,
        });
      },
    );
    // les pattes
    for (const dx of [-150, -96, 96, 150])
      P({
        jmp: 0,
        pts: rect(
          Math.min(q(dx - 17, 0)[0], q(dx + 17, 0)[0]),
          y - 170 * s,
          34 * s,
          170 * s,
          dx,
          2,
        ),
        fill: Math.abs(dx) > 100 ? NOIRV : "#17181c",
        stock: "coton",
        lift: 2,
        over: (w, h) => `<rect y="${h - 22 * s}" width="${w}" height="${22 * s}" fill="#5a4630"/>`,
      });
    // le pis
    P({
      jmp: 0,
      pts: oval(...q(-70, -150), 46 * s, 34 * s, 12),
      smooth: true,
      fill: "#f0a8b0",
      stock: "coton",
      lift: 2,
    });
    // le corps
    const corps = rrect(
      Math.min(q(-210, 0)[0], q(210, 0)[0]),
      y - 380 * s,
      420 * s,
      230 * s,
      90 * s,
      6,
    );
    P({ jmp: 0, pts: corps, fill: NOIRV, stock: "coton", lift: 5 });
    if (o.peinte) {
      // les rayures blanches, sous un cache noir qui se retire
      P({
        jmp: 0,
        pts: corps,
        fill: NOIRV,
        stock: "coton",
        lift: 0,
        show: (t) => o.peinte(t) > 0.01,
        extra: (w, h) =>
          Array.from(
            { length: 7 },
            (_, k) =>
              `<path d="M${f1(w * (0.1 + k * 0.13))} ${-4}Q${f1(w * (0.12 + k * 0.13) + 10 * (k % 2 ? 1 : -1))} ${h / 2} ${f1(w * (0.09 + k * 0.13))} ${h + 4}" stroke="#fbfbf6" stroke-width="${f1(w * 0.055)}" fill="none"/>`,
          ).join(""),
      });
      P({
        jmp: 0,
        pts: corps,
        fill: NOIRV,
        stock: "coton",
        lift: 0,
        flow: true,
        rim: false,
        pivot: d > 0 ? q(-210, -265) : q(-210, -265),
        show: (t) => o.peinte(t) < 0.99,
        anim: (t) => ({ sx: 1 - o.peinte(t) }),
      });
    }
    // la tête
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
          pts: oval(...q(170, -400), 34 * s, 18 * s, 10),
          smooth: true,
          fill: NOIRV,
          stock: "coton",
          lift: 3,
          rot: -20 * d,
          pivot: q(170, -400),
        });
        P({
          jmp: 0,
          pts: rrect(
            Math.min(q(180, 0)[0], q(300, 0)[0]),
            y - 440 * s,
            120 * s,
            170 * s,
            44 * s,
            5,
          ),
          fill: NOIRV,
          stock: "coton",
          lift: 5,
          over: (w, h) =>
            `<circle cx="${w * (d > 0 ? 0.6 : 0.4)}" cy="${h * 0.3}" r="${11 * s}" fill="#fff"/><circle cx="${w * (d > 0 ? 0.64 : 0.36)}" cy="${h * 0.3}" r="${6 * s}" fill="${INK}"/>`,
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
    if (o.more) o.more(q);
  });
}
// ===== Décor J : au Japon, des vaches noires peintes de rayures blanches =====
{
  const S = set(
    "J",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    J0 = C.JAPON,
    FIN = C.DESSIN1,
    GY = 880,
    VX = [420, 1080, 1700],
    tMarch = cue("v-1", "marcherait"),
    tQui = cue("v-1", "qui"),
    tJapon = cue("v-2", "Japon"),
    tPeint = cue("v-2", "peint"),
    tBlanches = cue("v-2", "blanches"),
    tVaches = cue("v-2", "vaches"),
    tResultat = cue("v-2", "Résultat"),
    tDeux = cue("v-2", "deux"),
    tMouches = cue("v-2", "mouches"),
    tDeguis = cue("v-3", "déguisées"),
    tAutres = cue("v-3", "autres"),
    tRire = cue("v-3", "rire");
  fondPre(-900, 3700, GY, { ciel: "#f6e6da", colline: "#a9cc88" });
  // le soleil rouge et la grande montagne au sommet blanc
  P({
    pts: oval(420, 210, 120, 120, 26),
    smooth: true,
    fill: "#e0473a",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    pts: [
      [760, GY - 180],
      [1150, 150],
      [1250, 150],
      [1640, GY - 180],
    ],
    fill: "#7f9cc8",
    stock: "coton",
    lift: 1,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.36} ${h * 0.28}L${w * 0.445} 0H${w * 0.555}L${w * 0.64} ${h * 0.28}L${w * 0.57} ${h * 0.2}L${w * 0.5} ${h * 0.3}L${w * 0.43} ${h * 0.2}Z" fill="#fbfbf6"/>`,
  });
  // un cerisier en fleurs
  P({ pts: rect(-40, GY - 330, 44, 330, 2, 2), fill: "#6f4a2e", stock: "kraft", lift: 3, jmp: 0 });
  for (const [dx, dy, r] of [
    [-90, -420, 150],
    [70, -470, 170],
    [-10, -560, 140],
  ])
    P({
      pts: blob(-20 + dx, GY + dy, r, r * 0.8, 12, r, 0.14),
      smooth: true,
      fill: "#f4b6c6",
      stock: "coton",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: 2 * Math.sin(t * 1.2 + dx) }),
    });
  // la barrière
  P({
    pts: rect(-900, GY - 190, 3700, 22),
    fill: "#e9dcc0",
    stock: "kraft",
    lift: 2,
    jmp: 0,
    res: 0.7,
  });
  for (let i = 0; i < 14; i++)
    P({
      pts: rect(-600 + i * 250, GY - 240, 30, 220, i, 2),
      fill: "#e9dcc0",
      stock: "kraft",
      lift: 3,
      jmp: 0,
    });
  // les trois vaches : la première reste noire, la deuxième est peinte, la troisième rigole
  const peinte = (t) => E(t, tPeint - 0.3, tVaches + 0.3),
    rit = (t) => (t > tAutres ? 1 : 0);
  vache(VX[0], GY + 30, {
    s: 0.8,
    tete: (t) => 4 * Math.sin(t * 1.4) + 8 * Math.sin(t * 16) * rit(t) - 10 * rit(t),
    queue: (t) => 30 * Math.sin(t * 8),
    anim: (t) => ({ y: -10 * Math.abs(Math.sin(t * 16)) * rit(t) }),
  });
  vache(VX[1], GY + 40, {
    s: 0.86,
    peinte,
    tete: (t) => 4 * Math.sin(t * 1.3 + 1) - 12 * wob(t, tDeguis, 3, 4),
    queue: (t) => 10 * Math.sin(t * 3),
    anim: (t) => ({ y: -16 * wob(t, tVaches + 0.3, 4, 6) }),
  });
  vache(VX[2], GY + 30, {
    s: 0.8,
    d: -1,
    tete: (t) => 4 * Math.sin(t * 1.5 + 2) + 8 * Math.sin(t * 17 + 1) * rit(t) - 10 * rit(t),
    queue: (t) => 30 * Math.sin(t * 8 + 2),
    anim: (t) => ({ y: -10 * Math.abs(Math.sin(t * 17 + 1)) * rit(t) }),
  });
  // le pinceau et le pot de peinture du chercheur
  P({
    pts: rrect(VX[1] - 380, GY - 60, 110, 110, 14, 3),
    fill: "#d9dde4",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) => `<rect width="${w}" height="${h * 0.24}" fill="#fbfbf6"/>`,
  });
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tPeint - 0.6 && t < tResultat,
      anim: (t) => ({
        x: lerp(VX[1] + 180, VX[1] - 190, peinte(t)),
        y: GY - 310 + 70 * Math.sin(t * 14),
        r: 160,
        a: 1 - E(t, tResultat - 0.3, tResultat),
      }),
    },
    () => {
      P({ pts: rect(-12, -40, 24, 250), fill: "#b98a58", stock: "kraft", lift: 7, jmp: 0 });
      P({ pts: rrect(-28, -110, 56, 80, 12, 3), fill: "#fbfbf6", stock: "sugar", lift: 7, jmp: 0 });
    },
  );
  sfx(tPeint - 0.2, "gratte", 0.3);
  // les mouches : huit autour de chaque vache ; sur la vache peinte, la moitié s'en va
  const part = (t) => E(t, tDeux - 0.2, tMouches + 0.2);
  for (const v of [0, 1])
    for (let i = 0; i < 8; i++) {
      const fuit = v === 1 && i % 2 === 0;
      taon(0, 0, {
        s: 0.52,
        anim: (t) => {
          const a = t * (2 + (i % 3) * 0.6) + i * 0.9,
            R = 150 + (i % 4) * 34,
            f = fuit ? part(t) : 0;
          return {
            x: VX[v] + R * Math.cos(a) + f * (700 + i * 60),
            y: GY - 300 + R * 0.55 * Math.sin(a * 1.3) - f * (500 + i * 30),
            r: 20 * Math.sin(a),
          };
        },
      });
    }
  // les compteurs
  [
    [VX[0], "8", "#d9482f"],
    [VX[1], "4", "#2f8f4a"],
  ].forEach(([x, txt, ink], i) =>
    P({
      pts: rect(x - 70, GY - 640, 140, 130, i, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      rot: i ? 3 : -3,
      tin: tDeux - 0.1 + i * 0.5,
      tout: tDeguis - 0.2,
      from: [0, -80, 10],
      snd: "pop",
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="${ink}">${txt}</text>`,
    }),
  );
  onomato("HA HA !", tRire - 0.3, 1160, 110, { size: 110 });
  label(120, 100, "AU JAPON", { tin: tJapon - 0.2, tout: tPeint - 0.3 });
  sfx(tAutres + 0.2, "boing", 0.3);
  S.cam = camKeys([
    [J0 - 0.1, { x: 900, y: 540, z: 1.0 }],
    [tQui, { x: 760, y: 560, z: 1.2 }, "lin"],
    [tJapon + 0.2, { x: 1040, y: 440, z: 1.05 }, "io"],
    [tPeint - 0.4, { x: 1040, y: 444, z: 1.1 }, "lin"],
    [tPeint + 0.2, { x: VX[1] + 20, y: 600, z: 1.7 }, "io"],
    [tResultat - 0.2, { x: VX[1] - 20, y: 600, z: 1.76 }, "lin"],
    [tResultat + 0.4, { x: 750, y: 500, z: 1.15 }, "io"],
    [tDeguis - 0.3, { x: 760, y: 500, z: 1.2 }, "lin"],
    [tDeguis + 0.2, { x: VX[1] + 60, y: 620, z: 1.6 }, "io"],
    [tAutres - 0.2, { x: VX[1] + 70, y: 620, z: 1.64 }, "lin"],
    [tAutres + 0.3, { x: 1060, y: 540, z: 1.0 }, "io"],
    [FIN + 0.3, { x: 1070, y: 540, z: 1.06 }, "lin"],
  ]);
}
// ===== Décor O : la photo, puis l'ordinateur qui reconnaît le zèbre à ses rayures =====
{
  const S = set(
    "O",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    O0 = C.ORDI,
    O1 = C.ECRAN,
    FIN = C.NUIT1,
    X2 = 3200,
    GY = 880,
    tPhoto = cue("i-2", "photographient"),
    tOrdi = cue("i-2", "ordinateur"),
    tRecon = cue("i-2", "reconnaît"),
    tChacun = cue("i-2", "chacun"),
    tRay = cue("i-2", "rayures");
  // ---------- 1) la photo ----------
  fondSavane(-900, 3400, GY);
  lueur(1400, 180, 800, 520, "#fff3c8", { a: 0.8 });
  acacia(1750, GY - 70, 1.1);
  equide(1120, GY + 20, {
    s: 1.0,
    d: -1,
    seed: 15,
    tete: (t) => 3 * Math.sin(t * 1.4) - 10 * wob(t, tPhoto + 0.3, 3, 4),
  });
  // la souris et son appareil photo sur pied
  souris(330, GY + 40, { s: 1.0, bras: (t, d) => (d > 0 ? 70 : 14) });
  P({
    pts: [
      [470, GY + 40],
      [520, GY - 150],
      [540, GY - 150],
      [590, GY + 40],
      [570, GY + 40],
      [530, GY - 120],
      [490, GY + 40],
    ],
    fill: "#5a4630",
    stock: "kraft",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: rrect(460, GY - 250, 150, 104, 16, 3),
    fill: "#3a3f4c",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.6}" cy="${h * 0.54}" r="${h * 0.32}" fill="#9fd0e0" stroke="#23252e" stroke-width="8"/><rect x="${w * 0.12}" y="${-h * 0.0}" width="${w * 0.24}" height="${h * 0.16}" fill="#d9482f"/>`,
  });
  flash([tPhoto + 0.25], {});
  sfx(tPhoto + 0.25, "pop-gros", 0.4);
  // ---------- 2) l'écran ----------
  P({
    pts: rect(X2 - 600, -900, 3200, 2900),
    fill: "#3d4656",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  // l'ordinateur : le cadre, le pied, l'écran clair
  P({ pts: rect(X2 + 860, 900, 200, 130), fill: "#8a909c", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: rrect(X2 + 620, 1010, 680, 50, 20, 3),
    fill: "#8a909c",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(X2 + 170, 90, 1580, 840, 40, 5),
    fill: "#23252e",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  P({ pts: rect(X2 + 210, 130, 1500, 760), fill: "#eef4f8", stock: "none", lift: 0, jmp: 0 });
  // à gauche : la photo du flanc
  P({
    pts: rect(X2 + 270, 200, 560, 420, 2, 2),
    fill: BLANCZ,
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: raies(9, 15, 0.1),
  });
  // la barre de lecture qui passe sur la photo
  P({
    pts: rect(X2 + 262, 190, 14, 440),
    fill: "#e0473a",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    show: (t) => t < tChacun,
    anim: (t) => ({ x: 560 * modulo((t - O1) * 0.9, 1), a: 0.9 }),
  });
  // à droite : le code tiré des rayures, qui s'écrit barre par barre
  P({
    pts: rect(X2 + 950, 200, 700, 300, 4, 2),
    fill: "#ffffff",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  for (let k = 0; k < 22; k++) {
    const wB = 8 + 14 * rnd(k * 5 + 2),
      xB = X2 + 990 + k * 28;
    P({
      pts: rect(xB, 240, wB, 220),
      fill: INK,
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      pivot: [xB, 460],
      show: (t) => t > O1 + 0.1 + k * 0.05,
      anim: (t) => ({ sy: E(t, O1 + 0.1 + k * 0.05, O1 + 0.3 + k * 0.05) }),
    });
  }
  // la fiche : c'est bien lui
  P({
    pts: rect(X2 + 950, 560, 700, 280, 6, 2),
    fill: "#dff3df",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    tin: tRecon - 0.1,
    from: [0, 200, 6],
    snd: "chime",
    over: (w, h) =>
      `<text x="${w * 0.62}" y="${h * 0.46}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="76" fill="${INK}">ZÈBRE N° 27</text><text x="${w * 0.62}" y="${h * 0.8}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="56" fill="#2f8f4a">c'est lui !</text>`,
  });
  // sa photo d'identité sur la fiche
  P({
    pts: rect(X2 + 980, 590, 200, 220, 3, 2),
    fill: BLANCZ,
    stock: "coton",
    lift: 6,
    jmp: 0,
    tin: tRecon,
    from: [0, 200, 6],
    extra: raies(5, 15, 0.1),
    over: (w, h) =>
      `<ellipse cx="${w / 2}" cy="${h * 0.56}" rx="${w * 0.3}" ry="${h * 0.36}" fill="#fbfbf6" stroke="${INK}" stroke-width="6"/><path d="M${w * 0.3} ${h * 0.44}h${w * 0.4}M${w * 0.28} ${h * 0.56}h${w * 0.44}M${w * 0.32} ${h * 0.68}h${w * 0.36}" stroke="#23252e" stroke-width="10"/><circle cx="${w * 0.4}" cy="${h * 0.5}" r="6" fill="#fff"/><circle cx="${w * 0.6}" cy="${h * 0.5}" r="6" fill="#fff"/><ellipse cx="${w / 2}" cy="${h * 0.84}" rx="${w * 0.2}" ry="${h * 0.1}" fill="#23252e"/>`,
  });
  verdict(X2 + 1590, 600, true, { r: 54, tin: tChacun });
  S.cam = camKeys([
    [O0 - 0.1, { x: 800, y: 560, z: 1.1 }],
    [tPhoto + 0.2, { x: 780, y: 560, z: 1.2 }, "lin"],
    [O1 - 0.02, { x: 900, y: 540, z: 1.3 }, "io"],
    [O1, { x: X2 + 960, y: 520, z: 1.0 }, "hold"],
    [tRecon - 0.3, { x: X2 + 960, y: 516, z: 1.05 }, "lin"],
    [tRecon + 0.3, { x: X2 + 1220, y: 580, z: 1.45 }, "io"],
    [FIN + 0.3, { x: X2 + 1240, y: 590, z: 1.55 }, "lin"],
  ]);
}
