/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor M : la bave (zone 1 : le sol ; zone 2 : le mur et le plafond ; zone 3 : la lame de rasoir) =====
{
  const S = set(
    "M",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    M0 = C.BAVE1,
    GY = 860,
    tTapis = cue("c-1", "tapis"),
    tGlisse = cue("c-1", "glisse"),
    tAvance = cue("c-1", "avance"),
    tColle = cue("c-1", "colle"),
    tArrete = cue("c-1", "s'arrête"),
    tGrace = cue("c-1", "Grâce"),
    tMurs = cue("c-1", "murs"),
    tPlafond = cue("c-1", "plafond"),
    tLame = cue("c-1", "lame"),
    tRasoir = cue("c-1", "rasoir"),
    tCouper = cue("c-1", "couper");
  // le jardin : le ciel, la haie, la terre
  P({
    pts: rect(-900, -900, 8600, 1900),
    fill: "#d6ecf5",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 7700, 380, 700, 3, 60, 260),
    fill: "#7fae5a",
    stock: "roche",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-900, 7700, GY - 30, 1800, 9, 10, 170),
    fill: "#b98f5c",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  cloud(300, 150, 200, { drift: 10, wrap: 2600 });
  // ---------- zone 1 : ça glisse, ça colle ----------
  const avance = (t) => 520 * E(t, tGlisse - 0.3, tColle - 0.2);
  // le tapis de bave : il se déroule sous l'escargot
  P({
    pts: rrect(140, GY - 14, 1200, 30, 14, 3),
    fill: BAVE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [140, GY],
    flow: true,
    anim: (t) => ({ sx: 0.36 + 0.5 * (avance(t) / 520) }),
    extra: (w, h) =>
      Array.from(
        { length: 16 },
        (_, k) =>
          `<ellipse cx="${w * (0.03 + k * 0.06)}" cy="${h * 0.4}" rx="22" ry="5" fill="#fff"/>`,
      ).join(""),
  });
  escargot(520, GY - 10, {
    s: 1.0,
    anim: (t) => ({ x: avance(t), sx: 1 + 0.04 * Math.sin(t * 6) * (t < tColle ? 1 : 0), x2: 0 }),
  });
  // la souris pousse de toutes ses forces : il ne bouge plus
  souris(1040 - 500, GY + 30, {
    s: 0.9,
    bras: (t, d) => 100,
    show: (t) => t > tColle - 0.5,
    anim: (t) => ({
      x:
        -700 * (1 - E(t, tColle - 0.5, tColle)) +
        250 +
        8 * Math.sin(t * 30) * E(t, tColle, tColle + 0.2),
      r: 14 * E(t, tColle, tColle + 0.2),
    }),
  });
  sfx(tGlisse - 0.2, "whoosh", 0.22);
  sfx(tColle, "pop", 0.3);
  carteTxt(1380, 80, 440, 200, "ÇA GLISSE", {
    tin: tGlisse - 0.15,
    tout: tColle - 0.3,
    rot: 3,
    from: [80, -60, 10],
    fs: 70,
    ty: 0.66,
    ink: "#2c7fb8",
  });
  carteTxt(1380, 80, 440, 200, "ÇA COLLE", {
    tin: tColle - 0.1,
    tout: tGrace,
    rot: -3,
    from: [0, -200, 14],
    fs: 70,
    ty: 0.66,
    ink: "#c0392b",
  });
  // ---------- zone 2 : le mur et le plafond ----------
  const X2 = 2800;
  // le mur de briques et l'avancée du toit
  P({
    pts: rect(X2 + 700, 0, 420, GY, 3, 3),
    fill: "#c8553a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-briques)" opacity=".5"/>`,
  });
  P({
    pts: rect(X2 + 100, -60, 1500, 90, 3, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 5,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  // la trace : sur le mur, puis sous le plafond
  P({
    pts: rect(X2 + 686, 40, 20, GY - 40),
    fill: BAVE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [X2 + 696, GY],
    flow: true,
    anim: (t) => ({ sy: E(t, tGrace, tPlafond - 0.2) }),
  });
  P({
    pts: rect(X2 + 160, 26, 540, 20),
    fill: BAVE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [X2 + 700, 36],
    flow: true,
    anim: (t) => ({ sx: E(t, tPlafond - 0.2, tLame) }),
  });
  // l'escargot grimpe (tourné d'un quart de tour), puis marche la tête en bas
  escargot(X2 + 690, GY - 200, {
    s: 0.9,
    anim: (t) => {
      const m = E(t, tGrace, tPlafond - 0.2),
        p = E(t, tPlafond - 0.2, tLame);
      return {
        r: -90 - 90 * E(t, tPlafond - 0.4, tPlafond),
        y: -(GY - 440) * m - 190 * E(t, tPlafond - 0.4, tPlafond),
        x: -420 * p,
      };
    },
  });
  // ---------- zone 3 : la lame de rasoir ----------
  const X3 = 5600;
  P({
    pts: [
      [X3 + 300, GY],
      [X3 + 940, GY - 330],
      [X3 + 960, GY - 330],
      [X3 + 1600, GY],
    ],
    fill: "#c9d2da",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.5} 0L${w * 0.2} ${h}M${w * 0.5} 0L${w * 0.8} ${h}" stroke="#fff" stroke-width="10" opacity=".7"/>`,
  });
  // l'éclat du tranchant
  P({
    pts: starPts(X3 + 950, GY - 340, 60, 20, 4),
    fill: "#ffffff",
    stock: "none",
    lift: 0,
    jmp: 0,
    flow: true,
    pivot: [X3 + 950, GY - 340],
    anim: (t) => ({ s: 0.6 + 0.5 * Math.abs(Math.sin(t * 3)), r: t * 60 }),
  });
  // l'escargot passe par-dessus : il monte un côté, redescend l'autre
  escargot(X3 + 950, GY - 336, {
    s: 0.8,
    anim: (t) => {
      const u = E(t, tLame - 0.3, tCouper + 0.6),
        dx = lerp(-520, 520, u),
        up = 1 - Math.abs(dx) / 640;
      return { x: dx, y: 330 * (1 - up) - 6, r: dx < -10 ? -27 : dx > 10 ? 27 : 0 };
    },
  });
  sfx(tRasoir, "chime", 0.3);
  // la souris n'ose pas regarder
  souris(X3 + 1500, GY + 30, {
    s: 0.9,
    bras: (t, d) => 150,
    peur: () => true,
    anim: (t) => ({ y: -20 * wob(t, tCouper, 4, 6) }),
  });
  S.cam = camKeys([
    [M0 - 0.2, { x: 800, y: 600, z: 1.3 }],
    [tGlisse, { x: 860, y: 600, z: 1.34 }, "lin"],
    [tColle - 0.3, { x: 1100, y: 600, z: 1.3 }, "lin"],
    [tColle + 0.3, { x: 1000, y: 640, z: 1.5 }, "io"],
    [tGrace - 0.2, { x: 1000, y: 640, z: 1.54 }, "lin"],
    [tGrace + 0.25, { x: X2 + 800, y: 560, z: 1.1 }, "io"],
    [tMurs, { x: X2 + 800, y: 460, z: 1.14 }, "lin"],
    [tPlafond, { x: X2 + 640, y: 260, z: 1.5 }, "io"],
    [tLame - 0.3, { x: X2 + 440, y: 250, z: 1.54 }, "lin"],
    [tLame + 0.15, { x: X3 + 950, y: 600, z: 1.1 }, "io"],
    [tRasoir, { x: X3 + 950, y: 600, z: 1.14 }, "lin"],
    [tRasoir + 0.5, { x: X3 + 950, y: 560, z: 1.6 }, "io"],
    [C.VITESSE1 + 0.3, { x: X3 + 1000, y: 580, z: 1.5 }, "lin"],
  ]);
}
// ===== Décor V : la course (zone 1 : la règle ; zone 2 : la chambre à traverser) =====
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
    V0 = C.VITESSE1,
    GY = 860,
    tVite = cue("c-2", "vite"),
    tPresse = cue("c-3", "pressé"),
    tCenti = cue("c-3", "centimètre"),
    tSeconde = cue("c-3", "seconde"),
    tTraverser = cue("c-3", "traverser"),
    tChambre = cue("c-3", "chambre"),
    tMinutes = cue("c-3", "minutes");
  // ---------- zone 1 : la règle ----------
  P({
    pts: rect(-900, -900, 3200, 1900),
    fill: "#fbe9c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: rect(-900, GY - 20, 3200, 900),
    fill: "#c99a5c",
    stock: "kraft",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".3"/>`,
  });
  // la règle : un centimètre fait ici 200 pixels
  P({
    pts: rect(200, GY - 30, 1600, 110, 3, 3),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 41 },
        (_, k) =>
          `<path d="M${40 + k * 38} 0v${k % 5 ? 26 : 50}" stroke="${INK}" stroke-width="${k % 5 ? 4 : 7}"/>`,
      ).join("") +
      Array.from(
        { length: 9 },
        (_, k) =>
          `<text x="${40 + k * 190}" y="96" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">${k}</text>`,
      ).join(""),
  });
  // l'escargot pressé, avec son casque de course : un centimètre (190 pixels) par seconde
  escargot(330, GY - 36, {
    s: 0.7,
    anim: (t) => ({
      x:
        190 * Math.max(0, t - tPresse + 0.3) * (t < tTraverser ? 1 : 0) +
        (t >= tTraverser ? 190 * (tTraverser - tPresse + 0.3) : 0),
      sx: 1 + 0.05 * Math.sin(t * 10),
    }),
    more: (q, b) => {
      P({
        ...b,
        pts: oval(...q(196, -176), 50, 34, 14),
        smooth: true,
        fill: "#e0473a",
        stock: "sugar",
        lift: 5,
        extra: (w, h) => `<rect y="${h * 0.4}" width="${w}" height="${h * 0.2}" fill="#fff"/>`,
      });
    },
  });
  // les traits de vitesse (il est pressé, lui)
  for (let i = 0; i < 3; i++)
    P({
      pts: rrect(0, 0, 90 - i * 20, 10, 5, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tPresse - 0.2 && t < tTraverser,
      anim: (t) => ({
        x: 100 + 190 * Math.max(0, t - tPresse + 0.3) - i * 20,
        y: GY - 200 + i * 44,
        a: 0.5 + 0.5 * Math.sin(t * 12 + i),
      }),
    });
  sfx(tPresse, "whoosh", 0.2);
  // le chronomètre, fixe à l'écran : une seconde, un centimètre
  carteTxt(1380, 70, 440, 330, "", {
    tin: tCenti - 0.3,
    tout: tTraverser - 0.2,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<circle cx="${W / 2}" cy="${H * 0.56}" r="120" fill="#fff" stroke="${INK}" stroke-width="12"/><rect x="${W / 2 - 20}" y="${H * 0.08}" width="40" height="34" fill="${INK}"/>`,
  });
  P({
    layer: "hud",
    pts: rrect(1594, 150, 12, 110, 6, 2),
    fill: "#e0473a",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [1600, 255],
    tin: tCenti - 0.3,
    tout: tTraverser - 0.2,
    snd: false,
    flow: true,
    anim: (t) => ({ r: 6 * Math.floor(Math.max(0, t - tPresse + 0.3) * 1) * 6 + 0 }),
  });
  for (let k = 1; k <= 4; k++) sfx(tPresse - 0.3 + k, "tic", 0.3);
  label(120, 90, "1 CM PAR SECONDE", { tin: tCenti - 0.1, tout: tTraverser - 0.3 });
  // ---------- zone 2 : la chambre à traverser ----------
  const X2 = 3400;
  P({
    pts: rect(X2 - 400, -900, 3000, 1900),
    fill: "#f3d9b0",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".1"/>`,
  });
  P({
    pts: rect(X2 - 400, GY - 20, 3000, 900),
    fill: "#c99a5c",
    stock: "kraft",
    lift: 3,
    pad: 0,
    jmp: 0,
    res: 0.6,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".3"/>`,
  });
  // le lit, à gauche ; la porte, à droite
  P({
    pts: rrect(X2 - 80, GY - 260, 520, 250, 30, 4),
    fill: "#4a8fd0",
    stock: "coton",
    lift: 4,
    jmp: 0,
  });
  P({
    pts: rrect(X2 - 120, GY - 400, 70, 400, 20, 3),
    fill: "#a8683a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rrect(X2 - 40, GY - 330, 190, 90, 40, 3),
    fill: "#fbf8f0",
    stock: "coton",
    lift: 5,
    jmp: 0,
  });
  P({
    pts: rect(X2 + 1560, GY - 640, 300, 630, 3, 3),
    fill: "#a8683a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    over: (w, h) => `<circle cx="${w * 0.16}" cy="${h * 0.54}" r="16" fill="#ffd84a"/>`,
  });
  // le tapis
  P({
    pts: oval(X2 + 960, GY + 30, 420, 60, 20),
    smooth: true,
    fill: "#e0473a",
    stock: "coton",
    lift: 2,
    jmp: 0,
  });
  // l'horloge qui file
  P({
    pts: oval(X2 + 960, 260, 150, 150, 26),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, k) =>
          `<circle cx="${w / 2 + Math.sin((k * Math.PI) / 6) * w * 0.4}" cy="${h / 2 - Math.cos((k * Math.PI) / 6) * h * 0.4}" r="7" fill="${INK}"/>`,
      ).join(""),
  });
  P({
    pts: rrect(X2 + 954, 150, 12, 116, 6, 2),
    fill: "#e0473a",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [X2 + 960, 260],
    flow: true,
    anim: (t) => ({ r: 300 * Math.max(0, t - tTraverser) }),
  });
  P({
    pts: rrect(X2 + 952, 190, 16, 76, 6, 2),
    fill: INK,
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [X2 + 960, 260],
    flow: true,
    anim: (t) => ({ r: 25 * Math.max(0, t - tTraverser) }),
  });
  // le petit escargot et sa trace : il traverse toute la pièce
  const trav = (t) => E(t, tTraverser, C.TETE1 + 0.3);
  P({
    pts: rect(X2 + 460, GY - 22, 1100, 12),
    fill: BAVE,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [X2 + 460, GY - 16],
    flow: true,
    anim: (t) => ({ sx: trav(t) }),
  });
  escargot(X2 + 470, GY - 20, { s: 0.3, anim: (t) => ({ x: 1100 * trav(t) }) });
  // le nounours attend sur le lit… et s'endort
  nounours(X2 + 250, GY - 200, {
    s: 1.3,
    bras: () => 20,
    anim: (t) => ({ r: 8 * E(t, tMinutes - 0.3, tMinutes + 0.4) }),
  });
  for (let i = 0; i < 3; i++)
    P({
      pts: rect(X2 + 360 + i * 50, GY - 620 - i * 70, 50 + i * 12, 50 + i * 12),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      tin: tMinutes + i * 0.25,
      snd: false,
      free: `<text x="${X2 + 360 + i * 50}" y="${GY - 580 - i * 70}" font-family="Fredoka" font-weight="700" font-size="${50 + i * 14}" fill="${INK}">z</text>`,
    });
  S.cam = camKeys([
    [V0 - 0.2, { x: 700, y: 620, z: 1.4 }],
    [tPresse, { x: 720, y: 620, z: 1.46 }, "lin"],
    [tCenti, { x: 800, y: 640, z: 1.3 }, "io"],
    [tTraverser - 0.25, { x: 1100, y: 640, z: 1.3 }, "lin"],
    [tTraverser + 0.2, { x: X2 + 960, y: 520, z: 1.0 }, "io"],
    [tMinutes, { x: X2 + 960, y: 520, z: 1.04 }, "lin"],
    [tMinutes + 0.5, { x: X2 + 700, y: 560, z: 1.25 }, "io"],
    [C.TETE1 + 0.3, { x: X2 + 720, y: 560, z: 1.3 }, "lin"],
  ]);
}
// ===== Décor T : la tête, les quatre antennes =====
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
    T0 = C.TETE1,
    tYeux = cue("d-1", "yeux"),
    tBout = cue("d-2", "bout"),
    tAntennes = cue("d-2", "antennes"),
    tFroles = cue("d-2", "frôles"),
    tRentre = cue("d-2", "rentre"),
    tGant = cue("d-2", "gant"),
    tPetites = cue("d-2", "petites"),
    tSentir = cue("d-2", "sentir"),
    tGouter = cue("d-2", "goûter"),
    HX = 700,
    HY = 700;
  P({
    pts: rect(-900, -900, 3700, 2600),
    fill: "#cfe8d6",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 300, 1300, 800, "#ffffff", { a: 0.7 });
  P({
    pts: band(-900, 2800, 900, 1900, 5, 12, 170),
    fill: "#9bc46a",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  // la coquille, derrière, et le cou
  P({
    pts: oval(HX - 560, HY - 60, 460, 430, 28),
    smooth: true,
    fill: COQ,
    stock: "kraft",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.6} ${h * 0.5}a${w * 0.1} ${h * 0.1} 0 1 1 ${w * 0.12} ${h * 0.06}a${w * 0.24} ${h * 0.24} 0 1 1 ${-w * 0.36} ${-h * 0.1}" stroke="#8a4a22" stroke-width="22" fill="none" stroke-linecap="round"/>`,
  });
  // les deux grandes antennes : un œil au bout ; celle de droite rentre quand la souris la frôle
  const rentre = (t) => E(t, tRentre - 0.1, tRentre + 0.25) * (1 - E(t, tPetites - 0.6, tPetites));
  [
    [HX - 30, HY - 190, HX - 110, HY - 620, 0],
    [HX + 170, HY - 180, HX + 300, HY - 590, 1],
  ].forEach(([x0, y0, x1, y1, k]) =>
    group(
      {
        pivot: [x0, y0],
        flow: true,
        anim: (t) => ({
          sy: k ? 1 - 0.8 * rentre(t) : 1,
          sx: k ? 1 + 0.3 * rentre(t) : 1,
          r: 4 * Math.sin(t * 1.6 + k) + (k ? 0 : 10 * wob(t, tRentre, 4, 6)),
        }),
      },
      () => {
        P({
          jmp: 0,
          pts: strip(
            [
              [x0, y0],
              [x1, y1],
            ],
            80,
            54,
          ),
          fill: CORPS,
          stock: "coton",
          lift: 3,
        });
        P({
          jmp: 0,
          pts: oval(x1, y1, 64, 64, 18),
          smooth: true,
          fill: CORPS,
          stock: "coton",
          lift: 4,
          over: (w, h) =>
            `<circle cx="${w / 2}" cy="${h / 2}" r="34" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.4}" r="10" fill="#fff"/>`,
        });
      },
    ),
  );
  // les deux petites, en bas : elles s'agitent pour sentir
  [
    [HX + 300, HY - 30, HX + 470, HY + 10],
    [HX + 280, HY + 60, HX + 430, HY + 130],
  ].forEach(([x0, y0, x1, y1], k) =>
    group(
      {
        pivot: [x0, y0],
        flow: true,
        anim: (t) => ({
          r:
            4 * Math.sin(t * 2 + k) +
            14 * Math.sin(t * 9 + k * 2) * E(t, tPetites - 0.1, tPetites + 0.2),
          s: 1 + 0.2 * wob(t, tPetites + k * 0.1, 4, 6),
        }),
      },
      () => {
        P({
          jmp: 0,
          pts: strip(
            [
              [x0, y0],
              [x1, y1],
            ],
            54,
            40,
          ),
          fill: CORPS,
          stock: "coton",
          lift: 3,
        });
        P({
          jmp: 0,
          pts: oval(x1, y1, 30, 30, 14),
          smooth: true,
          fill: "#f6e3bc",
          stock: "coton",
          lift: 3,
        });
      },
    ),
  );
  // la tête
  P({
    pts: blob(HX + 60, HY - 20, 330, 270, 18, 4, 0.06),
    smooth: true,
    fill: CORPS,
    stock: "coton",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.7} ${h * 0.66}q${w * 0.07} ${h * 0.07} ${w * 0.14} 0" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="${w * 0.6}" cy="${h * 0.6}" rx="${w * 0.07}" ry="${h * 0.05}" fill="#f0a8a0" opacity=".6"/>`,
  });
  // la souris frôle l'œil du bout de la patte
  souris(HX + 640, HY - 360, {
    s: 1.1,
    bras: (t, d) => (d < 0 ? 100 : 14),
    show: (t) => t > tFroles - 0.8 && t < tPetites,
    anim: (t) => ({
      x: 800 * (1 - E(t, tFroles - 0.8, tFroles)) + 900 * E(t, tPetites - 0.5, tPetites),
      y: -20 * wob(t, tRentre, 4, 6),
    }),
  });
  P({
    pts: rrect(HX + 420, HY - 300, 260, 60, 20, 3),
    fill: "#8a5a2c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    show: (t) => t > tFroles - 0.8 && t < tPetites,
    flow: true,
    anim: (t) => ({
      x: 800 * (1 - E(t, tFroles - 0.8, tFroles)) + 900 * E(t, tPetites - 0.5, tPetites),
    }),
  });
  sfx(tRentre, "boing", 0.34);
  // la fraise : son odeur arrive jusqu'aux petites antennes
  group(
    {
      pivot: [HX + 900, HY + 100],
      flow: true,
      show: (t) => t > tPetites - 0.4,
      anim: (t) => ({ x: 700 * (1 - E(t, tPetites - 0.4, tPetites)), r: 6 * Math.sin(t * 2) }),
    },
    () => {
      P({
        jmp: 0,
        pts: [
          [HX + 800, HY + 20],
          [HX + 1000, HY + 20],
          [HX + 900, HY + 230],
        ],
        smooth: true,
        fill: "#e0473a",
        stock: "coton",
        lift: 5,
        over: (w, h) =>
          Array.from(
            { length: 9 },
            (_, k) =>
              `<circle cx="${w * (0.3 + (k % 3) * 0.2)}" cy="${h * (0.2 + Math.floor(k / 3) * 0.2)}" r="6" fill="#ffd84a"/>`,
          ).join(""),
      });
      P({
        jmp: 0,
        pts: starPts(HX + 900, HY + 20, 70, 26, 5),
        fill: "#5f9a4c",
        stock: "coton",
        lift: 3,
      });
    },
  );
  for (let i = 0; i < 4; i++)
    P({
      pts: strip(
        [
          [0, -40],
          [14, 0],
          [0, 40],
        ],
        12,
      ),
      smooth: true,
      fill: "#f0a8c0",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tSentir - 0.2,
      anim: (t) => {
        const u = modulo((t - tSentir) * 0.7 + i / 4, 1);
        return {
          x: HX + 780 - 280 * u,
          y: HY + 90 + 20 * Math.sin(u * 9 + i),
          a: Math.sin(Math.PI * u),
          s: 0.6 + 0.8 * u,
        };
      },
    });
  // comme un doigt de gant : le gant, fixe à l'écran
  carteTxt(100, 80, 360, 330, "", {
    tin: tGant - 0.4,
    tout: tPetites - 0.2,
    dessin: (W, H) =>
      `<rect x="${W * 0.3}" y="${H * 0.46}" width="${W * 0.4}" height="${H * 0.42}" rx="24" fill="#4a8fd0"/>` +
      [0, 1, 2, 3]
        .map(
          (k) =>
            `<rect x="${W * 0.3 + k * W * 0.1}" y="${H * (k === 1 ? 0.4 : 0.16)}" width="${W * 0.085}" height="${H * (k === 1 ? 0.12 : 0.36)}" rx="14" fill="#4a8fd0"/>`,
        )
        .join("") +
      `<rect x="${W * 0.18}" y="${H * 0.5}" width="${W * 0.14}" height="${H * 0.12}" rx="14" fill="#4a8fd0"/>`,
  });
  label(120, 90, "LES YEUX", { tin: tBout - 0.1, tout: tFroles - 0.6 });
  pointInt(HX + 520, HY - 520, { tin: tYeux - 0.2, tout: tBout });
  S.cam = camKeys([
    [T0 - 0.2, { x: 800, y: 600, z: 1.0 }],
    [tBout, { x: 820, y: 600, z: 1.05 }, "lin"],
    [tBout + 0.4, { x: 800, y: 260, z: 1.5 }, "io"],
    [tFroles - 0.5, { x: 820, y: 260, z: 1.54 }, "lin"],
    [tFroles, { x: 1040, y: 320, z: 1.4 }, "io"],
    [tGant + 0.6, { x: 1040, y: 330, z: 1.46 }, "lin"],
    [tPetites, { x: 1180, y: 760, z: 1.4 }, "io"],
    [C.RAPE1 + 0.3, { x: 1200, y: 760, z: 1.5 }, "lin"],
  ]);
}
// ===== Décor R : la langue, une râpe couverte de dents =====
{
  const S = set(
    "R",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    R0 = C.RAPE1,
    tMange = cue("d-3", "mange"),
    tLangue = cue("d-4", "langue"),
    tMilliers = cue("d-4", "milliers"),
    tDents = cue("d-4", "dents"),
    tRape = cue("d-4", "râpe"),
    tFromage = cue("d-4", "fromage"),
    tFeuilles = cue("d-4", "feuilles"),
    E0 = T("e"),
    tBrosse = cue("e-1", "brosse"),
    tBesoin = cue("e-2", "besoin"),
    tUsent = cue("e-2", "s'usent"),
    tPoussent = cue("e-2", "poussent"),
    tDerriere = cue("e-2", "derrière"),
    LY = 700; // le dessus de la langue
  // l'intérieur de la bouche
  P({
    pts: rect(-900, -900, 3700, 2600),
    fill: "#f0b8a8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 300, 1300, 700, "#ffe3d6", { a: 0.7 });
  // la feuille de salade, au-dessus : elle se fait râper
  const rape = (t) => E(t, tFeuilles - 0.6, tFeuilles + 2.5);
  P({
    pts: blob(1000, 380, 560, 260, 16, 3, 0.12),
    smooth: true,
    fill: "#8fce6a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    flow: true,
    pivot: [1000, 640],
    anim: (t) => ({
      y: 80 - 60 * Math.sin(t * 1.2),
      sy: 1 - 0.3 * rape(t),
      x: 30 * Math.sin(t * 2),
    }),
    over: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.5}H${w * 0.9}M${w * 0.3} ${h * 0.5}l${-w * 0.08} ${-h * 0.3}M${w * 0.5} ${h * 0.5}l${-w * 0.06} ${-h * 0.36}M${w * 0.7} ${h * 0.5}l${w * 0.06} ${-h * 0.32}" stroke="#5f9a4c" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  });
  // les miettes de feuille
  for (let i = 0; i < 10; i++)
    P({
      pts: oval(0, 0, 14, 9, 8),
      smooth: true,
      fill: "#8fce6a",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tRape - 0.2 && t < E0 + 0.5,
      anim: (t) => {
        const u = modulo((t - tRape) * 0.9 + i / 10, 1);
        return {
          x: 700 + i * 60 - 300 * u,
          y: LY - 60 - 120 * Math.sin(Math.PI * u),
          r: 400 * u,
          a: Math.sin(Math.PI * u),
        };
      },
    });
  // la langue : un ruban rose qui avance comme un tapis roulant
  P({
    pts: band(-900, 2800, LY, 1900, 4, 16, 240),
    fill: "#e87a8a",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.6,
  });
  // les dents : des rangées de petites pointes blanches qui avancent vers la gauche ; devant, elles sont usées et tombent ; derrière, des neuves poussent
  const PASD = 96,
    NB = 30;
  for (let i = 0; i < NB; i++)
    for (const use of [0, 1])
      P({
        pts: [
          [-34, 0],
          [-6, use ? -34 : -78],
          [10, use ? -30 : -70],
          [34, 0],
        ],
        smooth: true,
        fill: use ? "#d9d2c4" : "#fffdf6",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        flow: true,
        pivot: [0, 0],
        anim: (t) => {
          const xx = modulo(i * PASD - (t - R0) * 80, NB * PASD) - 300, // de 2580 (derrière, à droite) à −300 (devant, à gauche)
            u = xx / (NB * PASD - 300),
            vieux = xx < 520,
            pousse = E(xx, 2300, 2000), // elle sort de la langue en arrivant
            tombe = E(xx, 120, -200);
          return {
            x: xx,
            y: LY + 6 + 60 * (1 - pousse) + 400 * tombe * tombe,
            r: -60 * tombe,
            a: (use ? (vieux ? 1 : 0) : vieux ? 0 : 1) * (1 - E(xx, -100, -300)),
            s: 0.9 + 0.2 * Math.sin(i),
          };
        },
      });
  sfx(tRape, "gratte", 0.3);
  sfx(tFeuilles, "gratte", 0.3);
  // la râpe à fromage, fixe à l'écran
  carteTxt(1420, 70, 400, 330, "", {
    tin: tRape - 0.3,
    tout: E0,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<rect x="${W * 0.3}" y="${H * 0.14}" width="${W * 0.4}" height="${H * 0.6}" rx="12" fill="#c9ccd2"/>` +
      Array.from(
        { length: 12 },
        (_, k) =>
          `<ellipse cx="${W * (0.37 + (k % 3) * 0.13)}" cy="${H * (0.22 + Math.floor(k / 3) * 0.13)}" rx="12" ry="7" fill="#5a5f6c"/>`,
      ).join("") +
      `<rect x="${W * 0.42}" y="${H * 0.74}" width="${W * 0.16}" height="${H * 0.18}" rx="10" fill="#e0473a"/><path d="M${W * 0.74} ${H * 0.5}l${W * 0.16} ${H * 0.3}h${-W * 0.22}Z" fill="#ffd84a"/>`,
  });
  label(120, 90, "DES MILLIERS DE DENTS", { tin: tMilliers - 0.1, tout: tRape - 0.5 });
  // la brosse à dents de Zoé : pas besoin
  carteTxt(100, 80, 400, 260, "", {
    tin: tBrosse - 0.3,
    tout: tUsent + 0.2,
    dessin: (W, H) =>
      `<rect x="${W * 0.12}" y="${H * 0.52}" width="${W * 0.76}" height="26" rx="13" fill="#4a8fd0" transform="rotate(-12 ${W / 2} ${H / 2})"/><rect x="${W * 0.14}" y="${H * 0.36}" width="${W * 0.24}" height="44" rx="6" fill="#fff" stroke="#c9ccd2" stroke-width="4" transform="rotate(-12 ${W / 2} ${H / 2})"/>`,
  });
  interdit(300, 210, 120, { layer: "hud", tin: tBesoin - 0.1, tout: tUsent + 0.2 });
  // les flèches : devant, elles s'usent ; derrière, elles poussent
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(300, 500, 170, 90, 34),
    fill: "#8a8478",
    stock: "sugar",
    lift: 6,
    tin: tUsent - 0.15,
    tout: C.FIN1,
    from: [0, -100, 0],
    snd: "pop",
  });
  P({
    layer: "hud",
    jmp: 0,
    pts: arrowPts(1640, 660, 170, -90, 34),
    fill: "#2e9a4a",
    stock: "sugar",
    lift: 6,
    tin: tPoussent - 0.15,
    tout: C.FIN1,
    from: [0, 100, 0],
    snd: "pop",
  });
  pointInt(300, 300, { tin: tMange - 0.2, tout: tLangue });
  S.cam = camKeys([
    [R0 - 0.2, { x: 960, y: 560, z: 1.0 }],
    [tLangue, { x: 980, y: 560, z: 1.05 }, "lin"],
    [tLangue + 0.4, { x: 1000, y: 680, z: 1.5 }, "io"],
    [tRape - 0.3, { x: 1040, y: 680, z: 1.56 }, "lin"],
    [tRape + 0.3, { x: 960, y: 540, z: 1.0 }, "io"],
    [tFeuilles, { x: 960, y: 540, z: 1.04 }, "lin"],
    [tFeuilles + 0.5, { x: 900, y: 600, z: 1.4 }, "io"],
    [E0, { x: 920, y: 600, z: 1.44 }, "lin"],
    [E0 + 0.6, { x: 960, y: 560, z: 1.05 }, "io"],
    [tUsent - 0.3, { x: 960, y: 560, z: 1.08 }, "lin"],
    [tUsent + 0.2, { x: 520, y: 680, z: 1.5 }, "io"],
    [tPoussent - 0.2, { x: 540, y: 680, z: 1.54 }, "lin"],
    [tPoussent + 0.3, { x: 1500, y: 680, z: 1.5 }, "io"],
    [C.FIN1 + 0.3, { x: 1480, y: 680, z: 1.56 }, "lin"],
  ]);
}
