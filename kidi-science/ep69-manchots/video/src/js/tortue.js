/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// le fond de tempête : ciel gris-bleu, crêtes pâles, glace
function fondTempete(x0, w, gy) {
  P({
    pts: rect(x0, -900, w, 1900),
    fill: "#9db3c8",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(x0, x0 + w, gy - 330, gy - 60, 3, 110, 260),
    fill: "#c3d5e4",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 200, gy - 60, 8, 60, 200),
    fill: "#b4cadc",
    stock: "coton",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(x0, x0 + w, gy - 110, gy + 800, 9, 12, 160),
    fill: "#e6f0f7",
    stock: "coton",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
}
// ===== Décor T : la tempête, vue de côté. Les manchots se serrent ; plus tard, la ola =====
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
    T0 = C.TORTUE1,
    T1 = C.DESSUS,
    O0 = C.OLA,
    O1 = C.OEUF1,
    GY = 860,
    tVent = cue("d-1", "vent"),
    tFort = cue("d-1", "fort"),
    tSerrent = cue("d-2", "serrent"),
    tEnsemble = cue("d-2", "ensemble"),
    tMilliers = cue("d-2", "milliers"),
    tOla = cue("w-5", "ola");
  fondTempete(-900, 3700, GY);
  // la troupe : onze manchots, du fond vers l'avant. Éparpillés d'abord, ils se serrent
  const rangs = [
    [GY - 150, 0.5, [690, 830, 960, 1090, 1230]],
    [GY - 70, 0.6, [760, 910, 1050, 1200]],
    [GY + 30, 0.72, [840, 1010, 1180]],
  ];
  let n = 0;
  for (const [y, s, xs] of rangs)
    xs.forEach((x, k) => {
      const i = n++,
        loin = (i % 2 ? 1 : -1) * (420 + 90 * (i % 5)) + (x - 960) * 1.1,
        dt = 0.08 * (i % 5),
        serre = (t) => E(t, tSerrent - 0.5 + dt, tEnsemble + 0.5 + dt),
        ordre = (x - 690) / 540;
      const olaU = (t) => {
        const u = (t - (tOla - 0.5) - ordre * 0.95) / 0.5;
        return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
      };
      manchot(x, y, {
        s,
        d: i % 3 === 0 ? -1 : 1,
        ailes: (t, e) =>
          6 + 4 * Math.sin(t * 2 + i) + 30 * wob(t, tFort + dt, 4, 5) + 130 * olaU(t),
        tete: (t) => 3 * Math.sin(t * 1.4 + i) + (i % 4 === 1 ? 14 : 0) * serre(t),
        anim: (t) => {
          const m = serre(t);
          return {
            x: loin * (1 - m) + 3 * Math.sin(t * 40 + i) * (t < O0 - 1 ? 1 : 0),
            y: -10 * Math.abs(Math.sin(t * 9 + i)) * (m > 0 && m < 1 ? 1 : 0) - 46 * olaU(t),
            r: -5 + 5 * Math.sin(t * 9 + i) * (m > 0 && m < 1 ? 1 : 0) + 2 * Math.sin(t * 3 + i),
          };
        },
      });
    });
  // la souris s'envole dans la bourrasque
  souris(0, 0, {
    s: 0.8,
    bras: (t, d) => 130,
    peur: () => true,
    show: (t) => t > tFort - 0.4 && t < tFort + 1.6,
    anim: (t) => {
      const u = lin(t, tFort - 0.3, tFort + 1.3);
      return { x: -200 + 2500 * u, y: 520 - 240 * Math.sin(Math.PI * u), r: 560 * u };
    },
  });
  sfx(tFort - 0.3, "whoosh", 0.4);
  // la neige emportée par le vent, devant et derrière
  rafales(-300, 2600, 34, (t) => t < T1 + 0.5, 2.6);
  rafales(-300, 2600, 12, (t) => t > O0 - 0.5, 1.6);
  S.cam = camKeys([
    [T0 - 0.1, { x: 960, y: 520, z: 1.0 }],
    [tFort, { x: 960, y: 520, z: 1.05 }, "lin"],
    [tSerrent - 0.3, { x: 950, y: 520, z: 1.08 }, "lin"],
    [tEnsemble + 0.5, { x: 960, y: 590, z: 1.45 }, "io"],
    [T1 + 0.3, { x: 960, y: 590, z: 1.55 }, "lin"],
    [O0 - 0.1, { x: 960, y: 580, z: 1.3 }, "hold"],
    [O1 + 0.3, { x: 960, y: 570, z: 1.42 }, "lin"],
  ]);
}
// ===== Décor U : la tortue vue de dessus. Ceux du bord passent au centre ; plus tard, la vague =====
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
    U0 = C.DESSUS,
    U1 = C.THERMO,
    W0 = C.VAGUE,
    W1 = C.OLA,
    CX = 960,
    CY = 560,
    R = 318,
    PAS = 58,
    tTortue = cue("d-2", "tortue"),
    tMilieu = cue("d-2", "milieu"),
    tChaud = cue("d-2", "chaud"),
    tTour = cue("d-2", "tour"),
    tBord = cue("d-2", "bord"),
    tCentre = cue("d-2", "centre"),
    tBousc = cue("w-3", "bousculent"),
    tNon = cue("w-4", "Non"),
    tPas = cue("w-4", "pas"),
    tSuit = cue("w-4", "suit"),
    tVoisin2 = cue("w-4", "voisin", 2),
    tTrente = cue("w-4", "trente"),
    tVague = cue("w-4", "vague"),
    tTraverse = cue("w-4", "traverse");
  // la glace vue d'en haut, avec ses congères
  P({
    pts: rect(-900, -900, 3700, 2900),
    fill: "#e9f3f9",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      Array.from({ length: 40 }, (_, i) => {
        const cx = rnd(i * 2 + 1) * w,
          cy = rnd(i * 5 + 3) * h;
        return `<path d="M${f1(cx)} ${f1(cy)}q${90 + (i % 3) * 40} ${-16 + (i % 4) * 8} ${200 + (i % 5) * 50} 0" stroke="#c4dceb" stroke-width="${8 + (i % 3) * 5}" fill="none" stroke-linecap="round" opacity=".8"/>`;
      }).join(""),
  });
  // l'ombre de la troupe
  P({
    pts: oval(CX + 14, CY + 18, R + 46, R + 40, 30),
    smooth: true,
    fill: "#b9d2e3",
    stock: "none",
    lift: 0,
    jmp: 0,
    alpha: 0.7,
  });
  // les places : une grille en nid d'abeilles dans un disque
  const places = [];
  for (let r = -7; r <= 7; r++)
    for (let c = -7; c <= 7; c++) {
      const x = (c + (r % 2 ? 0.5 : 0)) * PAS,
        y = r * PAS * 0.87;
      if (x * x + y * y < R * R) places.push([x, y]);
    }
  const proche = (px, py) =>
    places.reduce(
      (b, p, i) =>
        (p[0] - px) ** 2 + (p[1] - py) ** 2 < (places[b][0] - px) ** 2 + (places[b][1] - py) ** 2
          ? i
          : b,
      0,
    );
  // les échanges : un manchot du bord et un manchot du centre changent de place
  const paires = [
    [proche(-R, 0), proche(0, 0), tBord - 0.6, tCentre + 0.9],
    [proche(R * 0.6, -R * 0.75), proche(PAS * 2, -PAS * 1.8), tTour - 0.3, tBord + 0.8],
    [proche(R * 0.3, R * 0.9), proche(-PAS, PAS * 2), tTour + 0.3, tCentre + 0.4],
    [proche(-R * 0.7, -R * 0.6), proche(-PAS * 2, -PAS), tBord, tCentre + 1.4],
  ];
  const role = new Map();
  paires.forEach(([a, b, t0, t1], k) => {
    role.set(a, [b, t0, t1, 1, k]);
    role.set(b, [a, t0, t1, -1, k]);
  });
  // la vague : chaque manchot fait un petit pas quand elle passe
  const tW = [tPas - 0.15, tTrente + 0.2, tTraverse + 0.1, tTraverse + 2.3],
    vit = [118, 420, 520, 520],
    pasVague = (x, t) =>
      tW.reduce((a, t0, k) => a + E(t, t0 + (x + R) / vit[k], t0 + (x + R) / vit[k] + 0.32), 0),
    bondVague = (x, t) =>
      tW.reduce((a, t0, k) => {
        const u = (t - t0 - (x + R) / vit[k]) / 0.32;
        return a + (u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0);
      }, 0);
  const posMobile = (i, t) => {
    const [j, t0, t1, sens] = role.get(i),
      u = E(t, t0, t1),
      a = places[i],
      b = places[j],
      nx = -(b[1] - a[1]),
      ny = b[0] - a[0],
      L = Math.hypot(nx, ny) || 1,
      arc = 34 * sens * Math.sin(Math.PI * u);
    return [lerp(a[0], b[0], u) + (nx / L) * arc, lerp(a[1], b[1], u) + (ny / L) * arc, u];
  };
  const pos = (i, t) => {
    let [x, y] = places[i];
    if (role.has(i)) [x, y] = posMobile(i, t);
    else
      for (const [a, b] of paires)
        for (const m of [a, b]) {
          const [mx, my, u] = posMobile(m, t);
          if (u <= 0 || u >= 1) continue;
          const dx = x - mx,
            dy = y - my,
            d = Math.hypot(dx, dy) || 1,
            f = 26 * Math.exp(-((d / 62) ** 2)) * Math.sin(Math.PI * u);
          x += (dx / d) * f;
          y += (dy / d) * f;
        }
    return [x + 22 * pasVague(places[i][0], t), y];
  };
  // un manchot vu de dessus : un seul papier, le bec vers le haut ; `anim` le place et le tourne
  const dessus = (i, o = {}) => {
    const pts = oval(0, 0, 25, 28, 14).map(([x, y]) => (y < -24 ? [x * 0.5, -46] : [x, y]));
    return P({
      pts,
      smooth: true,
      fill: NOIRM,
      stock: "coton",
      lift: 3,
      jmp: 0,
      flow: true,
      ...o,
      over: (w, h) =>
        `<ellipse cx="${w * 0.2}" cy="${h * 0.62}" rx="${w * 0.12}" ry="${h * 0.22}" fill="#3d4250"/><ellipse cx="${w * 0.8}" cy="${h * 0.62}" rx="${w * 0.12}" ry="${h * 0.22}" fill="#3d4250"/>` +
        `<path d="M${w * 0.43} ${h * 0.24}L${w * 0.5} ${h * 0.03}L${w * 0.57} ${h * 0.24}Z" fill="#6a7080"/>` +
        `<circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.25}" fill="#1c1f27"/>` +
        `<ellipse cx="${w * 0.29}" cy="${h * 0.42}" rx="${w * 0.07}" ry="${h * 0.09}" fill="${JAUNEM}"/><ellipse cx="${w * 0.71}" cy="${h * 0.42}" rx="${w * 0.07}" ry="${h * 0.09}" fill="${JAUNEM}"/>` +
        (o.bonnet
          ? `<circle cx="${w / 2}" cy="${h * 0.4}" r="${w * 0.33}" fill="${o.bonnet}"/><circle cx="${w / 2}" cy="${h * 0.4}" r="${w * 0.1}" fill="#fff"/>`
          : "") +
        (o.neige
          ? Array.from(
              { length: 7 },
              (_, k) =>
                `<circle cx="${f1(w * (0.24 + 0.52 * rnd(i * 7 + k)))}" cy="${f1(h * (0.34 + 0.56 * rnd(i * 3 + k * 5)))}" r="${f1(2.6 + 3 * rnd(i + k))}" fill="#fff"/>`,
            ).join("")
          : ""),
    });
  };
  places.forEach((p, i) => {
    const bord = Math.hypot(p[0], p[1]) > R - PAS * 1.1,
      r0 = 90 + (rnd(i * 3 + 1) - 0.5) * 26,
      mob = role.get(i);
    dessus(i, {
      neige: bord,
      bonnet: mob && mob[4] === 0 ? (mob[3] > 0 ? "#e0473a" : "#4a8fd0") : null,
      anim: (t) => {
        const [x, y] = pos(i, t);
        let r = r0 + 4 * Math.sin(t * 2 + i);
        if (mob) {
          const u = E(t, mob[1], mob[2]);
          if (u > 0 && u < 1) {
            const [x2, y2] = pos(i, t + 0.05);
            r =
              lerp(
                r0,
                (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90,
                Math.sin(Math.PI * u) ** 0.5,
              ) +
              7 * Math.sin(t * 16);
          }
        }
        return {
          x: CX + x,
          y: CY + y,
          r,
          s: 1 + 0.16 * bondVague(p[0], t),
        };
      },
    });
  });
  // au milieu, il fait bien chaud
  lueur(CX, CY, 250, 250, "#ff8a3a", {
    a: 0.75,
    flow: true,
    show: (t) => t > tMilieu - 0.3 && t < U1 + 0.5,
    anim: (t) => ({ a: E(t, tMilieu - 0.3, tChaud + 0.2) * (0.85 + 0.15 * Math.sin(t * 4)) }),
  });
  sfx(tChaud, "chime", 0.25);
  // la neige emportée par le vent
  rafales(-300, 2600, 26, () => true, 2.2);
  sfx(tPas - 0.1, "pop", 0.24);
  sfx(tSuit, "pop", 0.2);
  sfx(tVoisin2, "pop", 0.2);
  // « ils se bousculent ? »
  P({
    layer: "hud",
    pts: oval(1500, 250, 80, 80, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tBousc - 0.2,
    tout: tNon + 0.2,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 40}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="116" fill="${INK}">?</text>`,
  });
  // toutes les trente à soixante secondes : la pendule
  carteTxt(1380, 70, 440, 330, "30 à 60 s", {
    tin: tTrente - 0.2,
    rot: 3,
    from: [80, -60, 10],
    ty: 0.9,
    fs: 62,
    dessin: (W, H) =>
      `<circle cx="${W / 2}" cy="${H * 0.38}" r="${H * 0.28}" fill="#fff" stroke="${INK}" stroke-width="8"/><path d="M${W / 2} ${H * 0.38}V${H * 0.17}M${W / 2} ${H * 0.38}L${W / 2 + H * 0.16} ${H * 0.44}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="${W / 2}" cy="${H * 0.38}" r="9" fill="#d9482f"/>`,
  });
  label(120, 100, "LA TORTUE", { tin: tTortue - 0.1, tout: tTour - 0.3 });
  label(120, 100, "LA VAGUE", { tin: tVague - 0.2, tout: W1 - 0.1 });
  S.cam = camKeys([
    [U0 - 0.1, { x: CX, y: CY - 20, z: 1.12 }],
    [tMilieu - 0.3, { x: CX, y: CY - 20, z: 1.2 }, "lin"],
    [tMilieu + 0.3, { x: CX, y: CY, z: 1.7 }, "io"],
    [tTour - 0.3, { x: CX, y: CY, z: 1.78 }, "lin"],
    [tTour + 0.3, { x: CX, y: CY - 10, z: 1.25 }, "io"],
    [tBord - 0.5, { x: CX - 20, y: CY - 10, z: 1.3 }, "lin"],
    [tBord, { x: CX - 230, y: CY, z: 2.0 }, "io"],
    [tCentre + 0.9, { x: CX - 20, y: CY, z: 2.1 }, "lin"],
    [U1 + 0.3, { x: CX, y: CY, z: 2.0 }, "lin"],
    [W0 - 0.1, { x: CX, y: CY - 20, z: 1.15 }, "hold"],
    [tNon, { x: CX, y: CY - 20, z: 1.22 }, "lin"],
    [tPas - 0.3, { x: CX - 250, y: CY, z: 2.5 }, "io"],
    [tVoisin2 + 0.6, { x: CX - 40, y: CY, z: 2.5 }, "lin"],
    [tTrente + 0.3, { x: CX, y: CY - 20, z: 1.12 }, "io"],
    [W1 + 0.3, { x: CX + 30, y: CY - 20, z: 1.2 }, "lin"],
  ]);
}
// ===== Décor V : au milieu de la tortue, trente-sept degrés ; au bord, moins quarante =====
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
    V0 = C.THERMO,
    V1 = C.DEHORS,
    V2 = C.DEDANS,
    FIN = C.VAGUE,
    GY = 940,
    X2 = 3200,
    tComment = cue("w-1", "comment"),
    tTrente = cue("w-2", "trente"),
    tDegres = cue("w-2", "degrés"),
    tQuar = cue("w-2", "quarante"),
    tCorps = cue("w-2", "corps");
  // ---------- 1) au milieu : serrés épaule contre épaule ----------
  fondTempete(-900, 3000, GY - 200);
  // le rang du fond, puis le rang de devant
  [
    [300, GY - 60, 1.0, 1],
    [620, GY - 70, 1.05, -1],
    [960, GY - 64, 1.0, 1],
    [1300, GY - 70, 1.05, -1],
    [1640, GY - 60, 1.0, 1],
  ].forEach(([x, y, s, d], i) =>
    manchot(x, y, {
      s,
      d,
      tete: (t) => 3 * Math.sin(t * 1.2 + i) + 6,
      anim: (t) => ({ r: 2 * Math.sin(t * 1.6 + i), y: 5 * Math.sin(t * 2 + i * 2) }),
    }),
  );
  // le nounours s'est glissé au milieu
  nounours(960, GY + 150, {
    s: 2.1,
    bras: (t, d) => 24 + 8 * Math.sin(t * 3 + d),
    show: (t) => t > V2 - 0.3,
    anim: (t) => ({
      y: 500 * (1 - E(t, V2 - 0.2, V2 + 0.3)) - 20 * wob(t, V2 + 0.3, 4, 6),
      r: 3 * Math.sin(t * 2),
    }),
  });
  [
    [130, GY + 150, 1.35, 1],
    [500, GY + 170, 1.4, -1],
    [1420, GY + 170, 1.4, 1],
    [1800, GY + 150, 1.35, -1],
  ].forEach(([x, y, s, d], i) =>
    manchot(x, y, {
      s,
      d,
      tete: (t) => 3 * Math.sin(t * 1.3 + i * 2) + 8,
      anim: (t) => ({
        r: 2 * Math.sin(t * 1.5 + i * 2),
        y: 6 * Math.sin(t * 2.1 + i),
        x: (i === 1 ? -70 : i === 2 ? 70 : 0) * E(t, V2 - 0.3, V2 + 0.2),
      }),
    }),
  );
  lueur(960, 620, 1300, 760, "#ff8a3a", {
    a: 0.9,
    flow: true,
    anim: (t) => ({ a: 0.8 + 0.1 * Math.sin(t * 3) }),
  });
  // ---------- 2) au bord : seul face au vent ----------
  fondTempete(X2 - 600, 3200, GY - 120);
  manchot(X2 + 900, GY - 60, {
    s: 1.25,
    d: -1,
    ailes: (t, e) => 4 + 3 * Math.sin(t * 30),
    tete: (t) => 12 + 2 * Math.sin(t * 30),
    anim: (t) => ({ x: 5 * Math.sin(t * 46), r: 6 }),
  });
  // la neige sur son dos et sur sa tête
  [
    [X2 + 900 + 14, GY - 60 - 598, 90, 30, 3],
    [X2 + 900 + 110, GY - 60 - 430, 44, 26, 5],
  ].forEach(([x, y, rx, ry, seed]) =>
    P({
      pts: blob(x, y, rx, ry, 11, seed, 0.14),
      smooth: true,
      fill: "#ffffff",
      stock: "coton",
      lift: 4,
      jmp: 0,
      flow: true,
      anim: (t) => ({ x: 5 * Math.sin(t * 46) }),
    }),
  );
  rafales(X2 - 300, 2600, 40, (t) => t > V1 - 0.5 && t < V2 + 0.5, 3);
  // ---------- le thermomètre, fixe à l'écran ----------
  const niv = (t) =>
    kf(t, [
      [V0, 0.42],
      [tTrente - 0.3, 0.42],
      [tDegres, 0.9],
      [V1 + 0.2, 0.9],
      [tQuar, 0.04],
      [V2, 0.04],
      [tCorps, 0.9],
    ]);
  thermometre(250, 500, { h: 560, zero: 0.45, layer: "hud", niveau: niv, fill: "#d9482f" });
  carteTxt(1400, 80, 420, 240, "37 °C", {
    tin: tTrente - 0.1,
    tout: V1 - 0.05,
    rot: 3,
    from: [80, -60, 10],
    ink: "#c0392b",
    fs: 110,
  });
  carteTxt(1400, 80, 420, 240, "−40 °C", {
    tin: tQuar - 0.3,
    tout: V2 - 0.05,
    rot: -3,
    from: [80, -60, 10],
    ink: "#2c5fa8",
    fs: 110,
  });
  carteTxt(1400, 80, 420, 240, "37 °C", {
    tin: tCorps - 0.6,
    rot: 3,
    from: [80, -60, 10],
    ink: "#c0392b",
    fs: 110,
  });
  sfx(tDegres, "chime", 0.3);
  S.cam = camKeys([
    [V0 - 0.1, { x: 960, y: 520, z: 1.0 }],
    [tTrente, { x: 960, y: 516, z: 1.08 }, "lin"],
    [tDegres + 0.3, { x: 960, y: 420, z: 1.3 }, "io"],
    [V1 - 0.02, { x: 960, y: 416, z: 1.34 }, "lin"],
    [V1, { x: X2 + 900, y: 480, z: 1.05 }, "hold"],
    [V2 - 0.02, { x: X2 + 880, y: 430, z: 1.3 }, "lin"],
    [V2, { x: 960, y: 560, z: 1.05 }, "hold"],
    [tCorps, { x: 960, y: 660, z: 1.3 }, "io"],
    [FIN + 0.3, { x: 960, y: 664, z: 1.36 }, "lin"],
  ]);
}
