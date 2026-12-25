/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 69 : pourquoi les manchots n'ont pas froid aux pieds ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  PATTE1: cue("c-1", "Oui") - 0.3, // la patte en coupe : le sang chaud et le sang froid
  MANTEAU1: cue("c-3", "reste") - 0.5, // le manteau en coupe : la graisse et les plumes
  TORTUE1: cue("d-1", "Et") - 0.3, // la tempête : la tortue
  OEUF1: cue("d-3", "Et") - 0.3, // la nuit polaire : l'œuf sur les pieds
  FIN1: cue("z-1", "Bon") - 0.3, // la banquise : les chaussettes
};
// ===== pièces communes à l'épisode =====
const NOIRM = "#2b2f3a",
  BLANCM = "#fbfbf6",
  JAUNEM = "#ffc83a",
  GLACE = "#d8f0fb",
  CHAUD = "#e0473a",
  FROID = "#5b8fd0";
// un manchot empereur ; (x, y) = ses pieds. o : s, d (1 = regarde à droite), ailes(t, e), tete(t), anim, show, layer, more(q, b)
function manchot(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    if (!o.sansPieds)
      for (const e of [-1, 1])
        P({
          ...b,
          pts: oval(...q(e * 38 + 10, -8), 40 * s, 15 * s, 10),
          smooth: true,
          fill: "#3a3f4c",
          stock: "sugar",
          lift: 2,
        });
    P({
      ...b,
      pts: oval(...q(0, -196), 112 * s, 192 * s, 22),
      smooth: true,
      fill: NOIRM,
      stock: "coton",
      lift: 5,
    });
    P({
      ...b,
      pts: oval(...q(16, -176), 84 * s, 162 * s, 20),
      smooth: true,
      fill: BLANCM,
      stock: "coton",
      lift: 1,
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.04}" rx="${w * 0.52}" ry="${h * 0.2}" fill="${JAUNEM}" opacity=".85"/>`,
    });
    for (const e of [-1, 1])
      group(
        {
          pivot: q(e * 92, -290),
          flow: true,
          anim: (t) => ({ r: -e * d * (o.ailes ? o.ailes(t, e) : 8 + 6 * Math.sin(t * 2 + x)) }),
        },
        () =>
          P({
            ...b,
            pts: oval(...q(e * 108, -196), 26 * s, 104 * s, 14),
            smooth: true,
            fill: NOIRM,
            stock: "coton",
            lift: 4,
          }),
      );
    group(
      {
        pivot: q(0, -350),
        flow: true,
        anim: (t) => ({ r: (o.tete ? o.tete(t) : 3 * Math.sin(t * 1.4 + x)) * d }),
      },
      () => {
        P({
          ...b,
          pts: [q(54, -424), q(160, -404), q(56, -388)],
          fill: "#4a4f5c",
          stock: "sugar",
          lift: 2,
        });
        P({
          ...b,
          pts: oval(...q(0, -404), 76 * s, 72 * s, 18),
          smooth: true,
          fill: NOIRM,
          stock: "coton",
          lift: 5,
          over: (w, h) =>
            `<ellipse cx="${w * (d > 0 ? 0.3 : 0.7)}" cy="${h * 0.66}" rx="${w * 0.15}" ry="${h * 0.2}" fill="${JAUNEM}"/><circle cx="${w * (d > 0 ? 0.66 : 0.34)}" cy="${h * 0.42}" r="${10 * s}" fill="#fff"/><circle cx="${w * (d > 0 ? 0.68 : 0.32)}" cy="${h * 0.42}" r="${5.4 * s}" fill="${INK}"/>`,
        });
      },
    );
    if (o.more) o.more(q, b);
  });
}
// un manchot de la foule : trois papiers ; (x, y) = ses pieds
function mini(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      jmp: 0,
      pts: [
        [x + d * 20 * s, y - 150 * s],
        [x + d * 62 * s, y - 140 * s],
        [x + d * 22 * s, y - 130 * s],
      ],
      fill: "#4a4f5c",
      stock: "none",
      lift: 0,
    });
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x, y - 84 * s, 42 * s, 86 * s, 14),
      smooth: true,
      fill: o.fill || NOIRM,
      stock: "coton",
      lift: 3,
    });
    P({
      layer: o.layer,
      jmp: 0,
      pts: oval(x + d * 8 * s, y - 70 * s, 28 * s, 58 * s, 12),
      smooth: true,
      fill: BLANCM,
      stock: "none",
      lift: 0,
      extra: (w, h) =>
        `<ellipse cx="${w / 2}" cy="0" rx="${w * 0.5}" ry="${h * 0.2}" fill="${JAUNEM}"/>`,
    });
    if (o.more) o.more();
  });
}
// un glaçon ; (x, y) = son milieu
const glacon = (x, y, w, o = {}) =>
  P({
    jmp: 0,
    flow: true,
    snd: false,
    ...o,
    pts: rrect(x - w / 2, y - w / 2, w, w, w * 0.18, 3),
    fill: GLACE,
    stock: "sugar",
    lift: o.lift ?? 4,
    alpha: o.alpha ?? 0.92,
    pivot: [x, y],
    extra: (W, H) =>
      `<path d="M${W * 0.16} ${H * 0.34}L${W * 0.4} ${H * 0.14}" stroke="#fff" stroke-width="${w * 0.08}" stroke-linecap="round"/>`,
  });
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
// le ciel, les icebergs et la glace ; o.nuit : la nuit polaire
function fondBanquise(x0, w, gy, o = {}) {
  P({
    pts: rect(x0, -900, w, 1900),
    fill: o.nuit ? "#1f2a52" : "#cfe3f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 330, gy - 60, 3, 110, 260),
    fill: o.nuit ? "#5b6fa8" : "#eaf5fb",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 220, gy - 60, 8, 60, 200),
    fill: o.nuit ? "#7f93c6" : "#d6ecf7",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 90, gy + 800, 9, 12, 160),
    fill: o.nuit ? "#b9c8e6" : "#f4fafd",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
    extra: (W, H) =>
      Array.from({ length: 18 }, (_, i) => {
        const cx = rnd(i * 2 + 1) * W,
          cy = 130 + rnd(i * 5 + 3) * 300;
        return `<path d="M${f1(cx)} ${f1(cy)}l${60 + (i % 3) * 30} ${10 - (i % 4) * 8}l${40} ${14}" stroke="#a9cfe6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
      }).join(""),
  });
}
// la neige que le vent emporte
function rafales(x0, w, n, show, force = 1) {
  for (let i = 0; i < n; i++)
    P({
      pts: oval(0, 0, 7 + (i % 3) * 3, 7 + (i % 3) * 3, 10),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show,
      anim: (t) => {
        const u = modulo(t * (0.12 + 0.05 * (i % 4)) * force + rnd(i * 7 + 1), 1);
        return {
          x: x0 + (force > 1 ? w * u : rnd(i * 3 + 2) * w + 60 * Math.sin(t * 1.3 + i)),
          y: force > 1 ? -100 + rnd(i * 3 + 2) * 1300 + 80 * Math.sin(u * 9 + i) : -120 + 1300 * u,
        };
      },
    });
}
// ===== Décor I : la banquise =====
{
  const S = set(
    "I",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    B0 = T("b"),
    GY = 880,
    NX = 1420,
    HX = 640,
    tBrrr = cue("a-1", "Brrr"),
    tGeles = cue("a-1", "gelés"),
    tComment = cue("a-1", "Comment"),
    tPing = cue("a-1", "pingouin"),
    tNus = cue("a-1", "nus"),
    tManchot = cue("b-1", "manchot"),
    tPing2 = cue("b-1", "pingouin"),
    tNord = cue("b-1", "nord"),
    tVole = cue("b-1", "vole"),
    tEmp = cue("b-1", "empereur"),
    tAnt = cue("b-1", "Antarctique"),
    tQuar = cue("b-1", "quarante"),
    tMoins = cue("b-2", "Moins"),
    tGlacons = cue("b-2", "glaçons"),
    tPresque = cue("b-3", "Presque"),
    tFroids = cue("b-3", "froids"),
    tZero = cue("b-3", "zéro"),
    tAstuce = cue("b-3", "astuce"),
    tAstuce2 = cue("b-4", "astuce"),
    Z1 = C.FIN1,
    tChauss = cue("z-1", "chaussettes"),
    tPaires = cue("z-2", "paires"),
    tSerre = cue("z-2", "serre"),
    tNounours = cue("z-2", "nounours"),
    tTortue = cue("z-2", "tortue");
  const debut = (t) => t < C.PATTE1 + 0.5,
    fin = (t) => t > Z1 - 0.5;
  fondBanquise(-900, 3700, GY);
  lueur(1500, 200, 800, 520, "#fff6d8", { a: 0.7 });
  P({
    pts: oval(1500, 220, 80, 80, 22),
    smooth: true,
    fill: "#ffe9a8",
    stock: "sugar",
    lift: 2,
    jmp: 0,
  });
  cloud(300, 150, 200, { drift: 12, wrap: 2600 });
  // la colonie, au loin : elle se dandine
  for (let i = 0; i < 9; i++)
    mini(-200 + i * 150 + (i % 2) * 40, GY - 130 - (i % 3) * 30, {
      s: 0.5 + (i % 3) * 0.06,
      d: i % 2 ? 1 : -1,
      anim: (t) => ({ r: 5 * Math.sin(t * 4 + i * 1.3), x: 20 * Math.sin(t * 0.5 + i) }),
    });
  for (let i = 0; i < 5; i++)
    mini(1750 + i * 130, GY - 140 - (i % 2) * 30, {
      s: 0.52,
      d: -1,
      anim: (t) => ({ r: 5 * Math.sin(t * 4 + i * 1.7) }),
    });
  // le manchot vedette
  const pose = (t) => E(t, tEmp - 0.2, tEmp + 0.1) * (1 - E(t, tMoins - 0.3, tMoins));
  manchot(HX, GY + 20, {
    s: 1.0,
    ailes: (t, e) => 8 + 5 * Math.sin(t * 2) + 70 * pose(t) + 40 * wob(t, tNus, 3, 5),
    tete: (t) => 4 * Math.sin(t * 1.4) - 12 * pose(t),
    anim: (t) => ({
      r: 3 * Math.sin(t * 3) * (debut(t) ? 1 : 0.4),
      y: -30 * wob(t, tManchot, 4, 6),
    }),
  });
  // Zoé imagine ses pieds en glaçons
  for (const e of [-1, 1])
    glacon(HX + e * 40 + 10, GY + 4, 84, {
      lift: 6,
      show: (t) => t > tGlacons - 0.15 && t < tPresque + 0.3,
      anim: (t) => ({
        s:
          E(t, tGlacons - 0.15, tGlacons) +
          0.3 * wob(t, tGlacons, 5, 7) -
          E(t, tPresque, tPresque + 0.3),
      }),
    });
  sfx(tGlacons, "glacons", 0.3);
  // l'astuce : une étoile
  burst(HX + 250, GY - 150, 76, { tin: tAstuce - 0.05, tout: tAstuce + 1.4, fill: "#ffd84a" });
  sfx(tAstuce, "chime", 0.3);
  // ----- la souris et le nounours -----
  const tremble = (t) => (debut(t) && t < tComment ? 1 : 0) + (fin(t) && t < tChauss ? 0.7 : 0);
  souris(NX + 250, GY + 40, {
    s: 0.9,
    bras: (t, d) => 14 + 10 * Math.sin(t * 2),
    anim: (t) => ({ x: -150 * E(t, tSerre, tSerre + 0.5), y: -20 * wob(t, tSerre + 0.5, 4, 6) }),
  });
  nounours(NX, GY + 30, {
    s: 2,
    bras: (t, d) =>
      debut(t)
        ? d < 0
          ? kf(t, [
              [tComment - 0.2, 20],
              [tComment + 0.2, 110],
              [tNus + 0.5, 110],
              [tNus + 0.9, 20],
            ])
          : 20
        : 16 + 24 * E(t, tSerre, tSerre + 0.4),
    peur: (t) =>
      (debut(t) && t < tComment - 0.3) ||
      (t > tMoins - 0.1 && t < tPresque) ||
      (fin(t) && t > tPaires - 0.2 && t < tSerre),
    anim: (t) => ({ x: 6 * Math.sin(t * 44) * tremble(t), y: -18 * wob(t, tChauss, 4, 6) }),
  });
  // les pieds gelés du nounours : deux glaçons… puis des chaussettes
  for (const e of [-1, 1]) {
    glacon(NX + e * 92, GY + 16, 120, {
      lift: 7,
      show: (t) => t < tChauss + 0.2,
      anim: (t) => ({
        x: 6 * Math.sin(t * 44) * tremble(t),
        s: 1 - E(t, tChauss - 0.1, tChauss + 0.2),
      }),
    });
    P({
      pts: [
        [NX + e * 92 - 46, GY - 70],
        [NX + e * 92 + 46, GY - 70],
        [NX + e * 92 + 46, GY + 20],
        [NX + e * 92 + 46 + e * 50, GY + 30],
        [NX + e * 92 + 46 + e * 50, GY + 76],
        [NX + e * 92 - 46, GY + 76],
      ],
      smooth: true,
      fill: "#e0473a",
      stock: "coton",
      lift: 7,
      jmp: 0,
      flow: true,
      pivot: [NX + e * 92, GY],
      show: (t) => t > tChauss - 0.1,
      anim: (t) => ({ s: E(t, tChauss - 0.1, tChauss + 0.1) + 0.3 * wob(t, tChauss + 0.1, 5, 7) }),
      extra: (w, h) =>
        `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".5"/><rect width="${w}" height="${h * 0.2}" fill="#fff" opacity=".8"/>`,
    });
    // la deuxième paire : sur les oreilles
    P({
      pts: rrect(NX + e * 104 - 34, GY + 30 - 520, 68, 110, 26, 3),
      fill: "#4a8fd0",
      stock: "coton",
      lift: 8,
      jmp: 0,
      flow: true,
      rot: e * 16,
      pivot: [NX + e * 104, GY + 30 - 420],
      show: (t) => t > tPaires - 0.1,
      anim: (t) => ({ s: E(t, tPaires - 0.1, tPaires + 0.1) + 0.3 * wob(t, tPaires + 0.1, 5, 7) }),
      extra: (w, h) =>
        `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".5"/><rect width="${w}" height="${h * 0.2}" fill="#fff" opacity=".8"/>`,
    });
  }
  sfx(tChauss, "pop", 0.34);
  sfx(tPaires, "pop", 0.34);
  // faire la tortue : tout le monde se serre contre le nounours
  [
    [NX - 620, 0.62, 1, 0],
    [NX - 480, 0.7, 1, 0.1],
    [NX + 560, 0.66, -1, 0.05],
    [NX + 700, 0.6, -1, 0.15],
  ].forEach(([x, s, d, dt], i) =>
    mini(x, GY + 60, {
      s: s * 1.5,
      d,
      show: (t) => t > tSerre - 0.2,
      anim: (t) => ({
        x:
          (d > 0 ? -900 : 900) * (1 - E(t, tSerre - 0.2 + dt, tSerre + 0.5 + dt)) +
          d * (300 - i * 10) * E(t, tNounours, tNounours + 0.6),
        r: 5 * Math.sin(t * 5 + i),
        y: -14 * Math.abs(Math.sin(t * 5 + i)),
      }),
    }),
  );
  lueur(NX, GY - 200, 620, 460, "#ffb070", {
    a: 0.6,
    flow: true,
    show: (t) => t > tNounours,
    anim: (t) => ({ a: E(t, tNounours, tTortue + 0.6) }),
  });
  sfx(tNounours + 0.5, "boing", 0.3);
  // le « ? » de Zoé
  P({
    pts: oval(HX + 260, GY - 520, 66, 66, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tNus,
    tout: T("g") - 0.1,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 32}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="94" fill="${INK}">?</text>`,
  });
  // ----- les cartes fixes à l'écran -----
  // le pingouin du nord : il vole
  carteTxt(1380, 70, 440, 330, "AU NORD", {
    tin: tPing2 - 0.1,
    tout: tEmp - 0.3,
    rot: 3,
    from: [80, -60, 10],
    ty: 0.9,
    fs: 60,
    dessin: (W, H) =>
      `<rect x="20" y="20" width="${W - 40}" height="${H * 0.62}" fill="#cfe3f2"/><ellipse cx="${W / 2}" cy="${H * 0.36}" rx="70" ry="30" fill="${NOIRM}"/><ellipse cx="${W / 2 + 6}" cy="${H * 0.4}" rx="50" ry="16" fill="#fff"/><path d="M${W / 2 - 20} ${H * 0.3}l-70 -70l110 50Z" fill="${NOIRM}"/><path d="M${W / 2 + 60} ${H * 0.34}l44 -4l-40 16Z" fill="${NOIRM}"/><circle cx="${W / 2 + 44}" cy="${H * 0.33}" r="5" fill="#fff"/>`,
  });
  label(120, 100, "LE MANCHOT EMPEREUR", { tin: tEmp - 0.1, tout: tQuar - 0.4 });
  carteTxt(1400, 80, 420, 240, "−40 °C", {
    tin: tQuar - 0.3,
    tout: tGlacons - 0.3,
    rot: 3,
    from: [80, -60, 10],
    ink: "#2c5fa8",
    fs: 110,
  });
  carteTxt(110, 620, 380, 220, "0 °C", {
    tin: tZero - 0.25,
    tout: C.PATTE1,
    ink: "#2c5fa8",
    fs: 110,
  });
  rafales(-200, 2400, 14, () => true);
  S.cam = camKeys([
    [0, { x: NX - 60, y: 600, z: 1.5 }],
    [tGeles, { x: NX - 60, y: 640, z: 1.56 }, "lin"],
    [tComment + 0.3, { x: 960, y: 540, z: 1.0 }, "io"],
    [tPing, { x: 960, y: 540, z: 1.03 }, "lin"],
    [tNus, { x: HX + 40, y: 700, z: 1.6 }, "io"],
    [T("g") + 0.3, { x: HX + 40, y: 710, z: 1.7 }, "lin"],
    [B0 - 0.2, { x: HX + 100, y: 520, z: 1.3 }, "hold"],
    [tPing2 - 0.3, { x: HX + 110, y: 520, z: 1.34 }, "lin"],
    [tPing2 + 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [tEmp - 0.3, { x: 960, y: 536, z: 1.04 }, "lin"],
    [tEmp + 0.2, { x: HX + 160, y: 500, z: 1.4 }, "io"],
    [tQuar - 0.3, { x: HX + 170, y: 500, z: 1.44 }, "lin"],
    [tQuar + 0.2, { x: 900, y: 540, z: 1.05 }, "io"],
    [tMoins, { x: 900, y: 540, z: 1.08 }, "lin"],
    [tGlacons, { x: HX + 60, y: 760, z: 1.9 }, "io"],
    [tPresque + 0.3, { x: HX + 60, y: 756, z: 1.96 }, "lin"],
    [tFroids, { x: HX + 100, y: 640, z: 1.4 }, "io"],
    [tAstuce, { x: HX + 100, y: 640, z: 1.44 }, "lin"],
    [tAstuce + 0.4, { x: HX + 60, y: 760, z: 1.8 }, "io"],
    [C.PATTE1 + 0.3, { x: HX + 60, y: 770, z: 2.0 }, "lin"],
    [Z1 - 0.2, { x: NX - 40, y: 640, z: 1.4 }, "hold"],
    [tChauss, { x: NX - 40, y: 660, z: 1.46 }, "lin"],
    [tChauss + 0.4, { x: NX, y: 800, z: 1.8 }, "io"],
    [tPaires - 0.3, { x: NX, y: 800, z: 1.84 }, "lin"],
    [tPaires + 0.2, { x: NX, y: 520, z: 1.6 }, "io"],
    [tSerre - 0.2, { x: NX, y: 520, z: 1.64 }, "lin"],
    [tSerre + 0.5, { x: NX - 60, y: 560, z: 1.05 }, "io"],
    [tTortue, { x: NX - 60, y: 560, z: 1.1 }, "lin"],
    [tTortue + 0.8, { x: NX, y: 600, z: 1.3 }, "io"],
    [SCHED.total, { x: NX, y: 596, z: 1.36 }, "lin"],
  ]);
}
