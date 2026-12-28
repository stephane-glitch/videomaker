/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor M : la maman. 1) elle pêche en mer, sous la glace  2) elle revient en glissant sur le ventre, juste pour la naissance =====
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
    M0 = C.MER,
    M1 = C.RETOUR,
    FIN = C.CHANT,
    X2 = 3200,
    GY = 880,
    PX = X2 + 1330, // le papa
    tPartie = cue("e-4", "partie"),
    tPecher = cue("e-4", "pêcher"),
    tMer = cue("e-4", "mer"),
    tDizaines = cue("e-4", "dizaines"),
    tRevient = cue("e-4", "revient"),
    tVentre = cue("e-4", "ventre"),
    tPlein = cue("e-4", "plein"),
    tNaissance = cue("e-4", "naissance"),
    tPoussin = cue("e-4", "poussin");
  // ---------- 1) sous la glace ----------
  P({
    pts: rect(-900, -900, 3400, 2900),
    fill: "#1f5f9a",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      `<rect y="${h * 0.55}" width="${w}" height="${h}" fill="#17477a"/><rect y="${h * 0.7}" width="${w}" height="${h}" fill="#123a66"/>`,
  });
  // les rayons de lumière qui traversent la glace
  for (let i = 0; i < 5; i++)
    P({
      pts: [
        [200 + i * 380, 80],
        [330 + i * 380, 80],
        [170 + i * 380, 1100],
        [-40 + i * 380, 1100],
      ],
      fill: "#9fd6f2",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      alpha: 0.16,
      anim: (t) => ({ a: 0.1 + 0.08 * Math.sin(t * 1.3 + i * 2), x: 30 * Math.sin(t * 0.6 + i) }),
    });
  // le plafond de glace
  P({
    pts: band(-900, 2500, -900, 130, 5, 46, 150),
    fill: "#dff0fa",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: [
      [-900, -900],
      [2500, -900],
      [2500, 60],
      [2100, 150],
      [1700, 90],
      [1300, 170],
      [900, 100],
      [500, 180],
      [100, 110],
      [-300, 160],
      [-900, 80],
    ],
    smooth: true,
    fill: "#eef7fc",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 0.6,
  });
  // la maman nage : elle fonce sur les poissons
  const nage = (t) => t - M0,
    mx = (t) => 200 + 330 * nage(t) + 90 * E(t, tPecher - 0.2, tPecher + 0.3),
    my = (t) => 560 + 60 * Math.sin(nage(t) * 2.2);
  manchotProfil(0, 0, {
    s: 0.95,
    aile: (t) => 40 + 50 * Math.sin(t * 9),
    tete: (t) => -16 + 4 * Math.sin(t * 4),
    anim: (t) => ({ x: mx(t) - 200, y: my(t) + 30, r: 84 + 8 * Math.cos(nage(t) * 2.2) }),
  });
  // les poissons filent devant elle ; elle en attrape un
  for (let i = 0; i < 6; i++) {
    const pris = i === 0;
    poisson(0, 0, {
      s: 0.5 + 0.1 * (i % 3),
      fill: i % 2 ? "#c9d6e2" : "#aebfd0",
      belly: "#eef3f7",
      wag: (t) => 26 * Math.sin(t * 16 + i),
      big: () => true,
      show: (t) => !pris || t < tPecher + 0.25,
      anim: (t) => ({
        x: pris
          ? lerp(mx(tPecher - 1.2) + 560, mx(t) + 250, E(t, tPecher - 1.2, tPecher + 0.2))
          : 760 + i * 170 + 380 * nage(t) + 30 * Math.sin(t * 3 + i),
        y: pris
          ? lerp(600, my(t) - 30, E(t, tPecher - 0.6, tPecher + 0.2))
          : 380 + ((i * 137) % 420) + 40 * Math.sin(t * 2.4 + i * 2),
      }),
    });
  }
  sfx(tPecher + 0.2, "pop", 0.4);
  bubbles(0, 200, 1920, 800, 14, { fill: "#cfeaf8" });
  for (let i = 0; i < 7; i++)
    P({
      pts: oval(0, 0, 9 + (i % 3) * 3, 9 + (i % 3) * 3, 10),
      smooth: true,
      fill: "#dff3fb",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      alpha: 0.8,
      anim: (t) => {
        const u = modulo(t * 1.4 + i / 7, 1);
        return {
          x: mx(t - u * 0.5) - 360 - 120 * u,
          y: my(t - u * 0.5) - 20 - 90 * u + 16 * Math.sin(i * 3),
          a: 0.8 * (1 - u),
        };
      },
    });
  label(120, 920, "À DES DIZAINES DE KILOMÈTRES", { tin: tDizaines - 0.2, tout: M1 - 0.15 });
  // ---------- 2) le retour, dans la nuit polaire ----------
  fondBanquise(X2 - 600, 3400, GY, { nuit: true });
  P({
    pts: rect(X2 - 600, -900, 3400, 1300),
    fill: "none",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    free: Array.from(
      { length: 50 },
      (_, i) =>
        `<circle cx="${f1(X2 - 500 + rnd(i * 7 + 2) * 3200)}" cy="${f1(-700 + rnd(i * 5 + 3) * 1100)}" r="${f1(2 + 3 * rnd(i * 3 + 1))}" fill="#fff" opacity="${f1(0.4 + 0.5 * rnd(i))}"/>`,
    ).join(""),
  });
  // la colonie, au loin
  for (let i = 0; i < 9; i++)
    mini(X2 + 1500 + i * 96 + (i % 2) * 30, GY - 130 - (i % 3) * 26, {
      s: 0.42 + (i % 3) * 0.05,
      d: -1,
      anim: (t) => ({ r: 4 * Math.sin(t * 3 + i * 1.3) }),
    });
  // le papa, l'œuf sur les pieds
  manchot(PX, GY + 20, {
    s: 0.95,
    d: -1,
    ailes: (t, e) =>
      8 + 5 * Math.sin(t * 2) + 60 * wob(t, tPlein, 3, 4) + 50 * wob(t, tNaissance + 0.3, 3, 4),
    tete: (t) => 4 * Math.sin(t * 1.4) + 16 * E(t, tNaissance - 0.2, tNaissance + 0.2),
    anim: (t) => ({ y: -16 * wob(t, tPlein, 4, 6) }),
  });
  // l'œuf… qui se fend
  const eclos = (t) => E(t, tNaissance - 0.05, tNaissance + 0.2);
  P({
    pts: oval(PX - 8, GY - 22, 46, 60, 18),
    smooth: true,
    fill: "#fbf6e8",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    flow: true,
    pivot: [PX - 8, GY + 30],
    show: (t) => t < tNaissance + 0.25,
    anim: (t) => ({
      r: 7 * Math.sin(t * 26) * E(t, tNaissance - 0.7, tNaissance - 0.1),
      s: 1 - 0.3 * eclos(t),
    }),
    over: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.44}l${w * 0.14} ${h * 0.08}l${w * 0.12} ${-h * 0.1}l${w * 0.14} ${h * 0.1}l${w * 0.14} ${-h * 0.08}" stroke="#9a8a6a" stroke-width="4" fill="none"/>`,
  });
  // le poussin : gris, la tête noire au masque blanc
  group(
    {
      pivot: [PX - 8, GY + 20],
      flow: true,
      show: (t) => t > tNaissance,
      anim: (t) => ({ s: eclos(t) + 0.3 * wob(t, tNaissance + 0.2, 5, 6), r: 6 * Math.sin(t * 7) }),
    },
    () => {
      P({
        pts: oval(PX - 8, GY - 26, 48, 52, 16),
        smooth: true,
        fill: "#b9bfc9",
        stock: "coton",
        lift: 5,
        jmp: 0,
      });
      P({
        pts: oval(PX - 8, GY - 86, 36, 34, 14),
        smooth: true,
        fill: "#23262e",
        stock: "coton",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<ellipse cx="${w * 0.5}" cy="${h * 0.56}" rx="${w * 0.36}" ry="${h * 0.3}" fill="#fbfbf6"/><circle cx="${w * 0.36}" cy="${h * 0.5}" r="5" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.5}" r="5" fill="${INK}"/><path d="M${w * 0.44} ${h * 0.64}L${w * 0.5} ${h * 0.78}L${w * 0.56} ${h * 0.64}Z" fill="#4a4f5c"/>`,
      });
    },
  );
  // les morceaux de coquille
  eclabousse(tNaissance, PX - 8, GY - 40, 7, { fill: "#fbf6e8", r: 13, v: 420, seed: 4 });
  sfx(tNaissance, "pop", 0.45);
  // la maman arrive en glissant sur le ventre, puis elle se relève
  const glisse = (t) => E(t, M1 - 0.1, tPlein + 0.1),
    debout = (t) => E(t, tPlein + 0.1, tPlein + 0.5);
  manchotProfil(X2 + 770, GY + 8, {
    s: 0.95,
    ventre: 1,
    aile: (t) => 30 + 40 * Math.sin(t * 12) * (1 - debout(t)) + 60 * wob(t, tNaissance + 0.3, 3, 4),
    tete: (t) => -30 * (1 - debout(t)) + 4 * Math.sin(t * 1.4),
    anim: (t) => ({
      x: -1500 * (1 - glisse(t) ** 0.7),
      y: -150 * (1 - debout(t)) - 30 * Math.sin(Math.PI * debout(t)),
      r: 90 * (1 - debout(t)),
    }),
  });
  // la neige qu'elle soulève
  for (let i = 0; i < 8; i++)
    P({
      pts: oval(0, 0, 14 + (i % 3) * 5, 14 + (i % 3) * 5, 10),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > M1 - 0.2 && t < tPlein + 0.5,
      anim: (t) => {
        const u = modulo(t * 2.2 + i / 8, 1);
        return {
          x: X2 + 770 - 1500 * (1 - glisse(t) ** 0.7) - 150 - 260 * u,
          y: GY - 10 - 110 * Math.sin(Math.PI * u) * (0.5 + rnd(i)),
          a: (1 - u) * (1 - debout(t)),
        };
      },
    });
  sfx(M1, "whoosh", 0.3);
  rafales(X2 - 300, 2600, 10, () => true);
  S.cam = camKeys([
    [M0 - 0.1, { x: 760, y: 540, z: 1.1 }],
    [tPecher - 0.4, { x: 1000, y: 550, z: 1.25 }, "lin"],
    [tPecher + 0.3, { x: 1220, y: 560, z: 1.5 }, "io"],
    [M1 - 0.02, { x: 1420, y: 540, z: 1.2 }, "lin"],
    [M1, { x: X2 + 700, y: 600, z: 1.15 }, "hold"],
    [tPlein + 0.2, { x: X2 + 1040, y: 600, z: 1.25 }, "io"],
    [tNaissance - 0.4, { x: X2 + 1100, y: 600, z: 1.3 }, "lin"],
    [tNaissance + 0.1, { x: PX - 60, y: 760, z: 2.1 }, "io"],
    [FIN + 0.3, { x: PX - 60, y: 750, z: 2.2 }, "lin"],
  ]);
}
// ===== Décor Q : la colonie. Des milliers de manchots tous pareils… elle retrouve le papa à la voix =====
{
  const S = set(
    "Q",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    Q0 = C.CHANT,
    FIN = C.FIN1,
    GY = 940,
    MX = 300,
    tRetrouve = cue("e-5", "retrouve"),
    tMilliers = cue("e-5", "milliers"),
    tPareils = cue("e-5", "pareils"),
    tVoix = cue("e-6", "voix"),
    tChaque = cue("e-6", "Chaque"),
    tChant = cue("e-6", "chant"),
    tLui = cue("e-6", "lui");
  fondBanquise(-900, 3700, GY - 260, { nuit: true });
  // la foule : six rangs, du fond vers l'avant
  let papa = null;
  const rangs = 6,
    chanteurs = [];
  for (let r = 0; r < rangs; r++) {
    const s = 0.34 + r * 0.075,
      y = GY - 420 + r * 82,
      pas = 150 * s + 34,
      n = Math.ceil(2700 / pas);
    for (let k = 0; k < n; k++) {
      const x = -380 + k * pas + (r % 2) * pas * 0.5 + 14 * (rnd(r * 31 + k) - 0.5),
        id = r * 100 + k,
        estPapa = r === 3 && Math.abs(x - 1380) < pas / 2 && !papa;
      if (estPapa) papa = [x, y, s];
      else if (r > 0 && r < 5 && (id * 7) % 23 === 0 && x > 500 && x < 1800)
        chanteurs.push([x, y, s]);
      mini(x, y, {
        s,
        d: (r + k) % 3 === 0 ? -1 : 1,
        anim: (t) => ({
          r: 4 * Math.sin(t * 3 + id),
          y: estPapa
            ? -34 * Math.abs(Math.sin((t - tChant) * 7)) * E(t, tChant + 0.2, tChant + 0.5)
            : 0,
        }),
      });
    }
  }
  // une note de musique sur une pastille de couleur
  const note = (x0, y0, dx, dy, fill, t0, k = 1) =>
    P({
      pts: oval(0, 0, 30 * k, 30 * k, 14),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + 1.7,
      anim: (t) => {
        const u = lin(t, t0, t0 + 1.7);
        return {
          x: x0 + dx * u + 16 * Math.sin(u * 9 + x0),
          y: y0 + dy * u,
          s: E(u, 0, 0.12) * (1 - 0.3 * u),
          a: 1 - E(u, 0.75, 1),
          r: 14 * Math.sin(u * 8),
        };
      },
      over: (w, h) =>
        `<ellipse cx="${w * 0.4}" cy="${h * 0.68}" rx="${w * 0.15}" ry="${h * 0.11}" fill="${INK}"/><path d="M${w * 0.54} ${h * 0.68}V${h * 0.24}l${w * 0.18} ${h * 0.12}" stroke="${INK}" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/>`,
    });
  const AIR = ["#e0473a", "#ffd84a", "#4a8fd0"];
  // la maman, au premier plan : elle cherche, puis elle chante
  manchotProfil(MX, GY + 60, {
    s: 1.25,
    ventre: 1,
    aile: (t) => 8 + 5 * Math.sin(t * 2) + 50 * wob(t, tVoix - 0.1, 3, 4) + 60 * wob(t, tLui, 3, 4),
    tete: (t) =>
      (t < tVoix - 0.3 ? 14 * Math.sin((t - Q0) * 3.2) : 0) -
      22 * E(t, tVoix - 0.3, tVoix) * (1 - E(t, tChant, tChant + 0.4)),
    anim: (t) => ({ x: -500 * (1 - E(t, Q0 - 0.2, Q0 + 0.5)), r: 2 * Math.sin(t * 2) }),
  });
  AIR.forEach((c, k) => {
    note(MX + 250, GY - 500, 500, -150 - k * 30, c, tVoix - 0.1 + k * 0.22);
  });
  sfx(tVoix - 0.15, "appel", 0.34);
  // chacun a son chant : d'autres airs dans la foule
  chanteurs.slice(0, 4).forEach(([x, y, s], i) => {
    const cols = [
      ["#7fb56a", "#7fb56a"],
      ["#b98ad0", "#f0a24a"],
      ["#f0a24a", "#7fb56a"],
      ["#b98ad0", "#b98ad0"],
    ][i];
    cols.forEach((c, k) =>
      note(x, y - 170 * s, 60 - i * 40, -170, c, tChaque - 0.1 + i * 0.16 + k * 0.2, 0.7),
    );
  });
  // le papa répond : le même air que la maman
  if (papa) {
    const [x, y, s] = papa;
    lueur(x, y - 90 * s, 150, 170, "#ffd27a", {
      a: 0.8,
      flow: true,
      show: (t) => t > tChant,
      anim: (t) => ({ a: E(t, tChant, tChant + 0.4) * (0.75 + 0.25 * Math.sin(t * 6)) }),
    });
    AIR.forEach((c, k) => {
      note(x - 10, y - 170 * s, -260, -190 - k * 26, c, tChant + 0.1 + k * 0.22, 0.85);
    });
    sfx(tChant + 0.1, "appel", 0.3);
    sfx(tChant + 0.9, "chime", 0.24);
  }
  // « tous pareils ? »
  [
    [760, 250],
    [1180, 180],
    [1560, 280],
  ].forEach(([x, y], i) =>
    P({
      layer: "hud",
      pts: oval(x, y, 62, 62, 16),
      smooth: true,
      fill: "#ffd84a",
      stock: "sugar",
      lift: 8,
      jmp: 0,
      tin: tPareils - 0.3 + i * 0.14,
      tout: tVoix - 0.3,
      from: [0, 60, -20],
      anim: (t) => ({ r: 8 * Math.sin(t * 5 + i) }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 30}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="88" fill="${INK}">?</text>`,
    }),
  );
  rafales(-200, 2400, 10, () => true);
  const px = papa ? papa[0] : 1380,
    py = papa ? papa[1] : GY - 170;
  S.cam = camKeys([
    [Q0 - 0.1, { x: 700, y: 560, z: 1.0 }],
    [tMilliers, { x: 820, y: 560, z: 1.05 }, "lin"],
    [tPareils + 0.5, { x: 1260, y: 600, z: 1.3 }, "io"],
    [tVoix - 0.4, { x: 1280, y: 600, z: 1.34 }, "lin"],
    [tVoix, { x: 620, y: 520, z: 1.2 }, "io"],
    [tChaque, { x: 700, y: 520, z: 1.16 }, "lin"],
    [tChaque + 0.4, { x: 1100, y: 600, z: 1.1 }, "io"],
    [tChant, { x: 1120, y: 600, z: 1.14 }, "lin"],
    [tChant + 0.5, { x: px - 60, y: py - 110, z: 2.0 }, "io"],
    [FIN + 0.3, { x: px - 70, y: py - 110, z: 2.1 }, "lin"],
  ]);
}
