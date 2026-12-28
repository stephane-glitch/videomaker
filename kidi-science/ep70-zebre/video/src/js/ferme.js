/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor E : l'expérience, les chevaux en manteau =====
{
  const S = set(
    "E",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    E0 = C.FERME1,
    GY = 880,
    tSait = cue("c-2", "sait"),
    tCherch = cue("c-3", "chercheurs"),
    tHabille = cue("c-3", "habillé"),
    tRayes = cue("c-3", "rayés"),
    tArriv = cue("c-3", "arrivaient"),
    tAppro = cue("c-3", "s'approchaient"),
    tRataient = cue("c-3", "rataient"),
    tAtter = cue("c-3", "atterrissage"),
    tNoir = cue("c-3", "noir"),
    tBlanc = cue("c-3", "blanc"),
    tPosaient = cue("c-3", "posaient"),
    tSans = cue("c-3", "sans"),
    CH = [
      [960, "raye", tRayes - 0.3],
      [400, "noir", tNoir - 0.5],
      [1520, "blanc", tBlanc - 0.4],
    ],
    SC = 0.72;
  // le pré : ciel gris-bleu, haie, barrière, herbe verte
  P({
    pts: rect(-900, -900, 3700, 1900),
    fill: "#d6e8f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  P({
    pts: band(-900, 2800, 420, 700, 3, 50, 220),
    fill: "#6f9a4c",
    stock: "roche",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-900, 2800, 620, 1700, 9, 12, 150),
    fill: "#9bc46a",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  cloud(300, 150, 200, { drift: 10, wrap: 2600 });
  cloud(1300, 100, 160, { drift: 7, wrap: 2600 });
  // l'écurie
  P({
    pts: rect(-260, 300, 420, 360, 3, 3),
    fill: "#c8553a",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".4"/>`,
  });
  P({
    pts: [
      [-300, 310],
      [-50, 150],
      [200, 310],
    ],
    fill: "#7a4a3a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({ pts: rect(-110, 460, 140, 200), fill: "#5a3a22", stock: "kraft", lift: 2, jmp: 0 });
  // la barrière
  for (let i = 0; i < 22; i++)
    P({
      pts: rect(-800 + i * 170, 560, 40, 150, i, 3),
      fill: "#f3ead8",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  P({ pts: rect(-900, 600, 3700, 26), fill: "#e6dcc4", stock: "kraft", lift: 3, jmp: 0 });
  // les trois chevaux, qui broutent ; leur manteau arrive ensuite
  CH.forEach(([x, type, tm], i) => {
    equide(x, GY, {
      s: SC,
      robe: "brun",
      tete: (t) => 34 + 6 * Math.sin(t * 2 + i),
      queue: (t) => (type === "raye" ? 8 : 24) * Math.sin(t * (type === "raye" ? 3 : 8) + i),
    });
    P({
      pts: rrect(x - 176 * SC, GY - 356 * SC, 352 * SC, 170 * SC, 50 * SC, 4),
      fill: type === "noir" ? "#2b2f3a" : BLANCZ,
      stock: "coton",
      lift: 5,
      jmp: 0,
      tin: tm,
      from: [0, -500, 10],
      snd: "pop",
      extra: type === "raye" ? raies(9, 3, 0.04) : undefined,
    });
  });
  // les taons : sur le manteau rayé, ils arrivent, s'approchent… et ratent
  for (let i = 0; i < 4; i++) {
    const t0 = tArriv - 0.2 + i * 0.25,
      tr = tRataient + i * 0.22,
      cx = 960 - 90 + i * 60,
      cy = GY - 290 * SC;
    taon(0, 0, {
      s: 1.1,
      show: (t) => t > t0,
      anim: (t) => {
        const u = E(t, t0, tr),
          v = E(t, tr, tr + 0.7);
        return {
          x: lerp(cx + 500 - i * 260, cx, u) + (i % 2 ? 420 : -420) * v,
          y: lerp(60 + i * 40, cy - 40, u * u) - 300 * v + 60 * Math.sin(v * 9),
          r: 600 * v,
        };
      },
    });
    sfx(tr, i % 2 ? "boing" : "pop", 0.26);
  }
  // sur le noir et sur le blanc : ils se posent sans problème
  const POSES = [];
  [
    [400, tNoir + 0.1, 4],
    [1520, tBlanc + 0.2, 3],
  ].forEach(([hx, tb, n]) => {
    for (let i = 0; i < n; i++) {
      const tp = tb + 0.4 + i * 0.3,
        cx = hx - 80 + i * 56,
        cy = GY - (300 - (i % 2) * 50) * SC;
      POSES.push([hx, tp]);
      taon(0, 0, {
        s: 1.1,
        show: (t) => t > tp - 1,
        pose: (t) => (t > tp ? 1 : 0),
        anim: (t) => {
          const u = E(t, tp - 1, tp);
          return {
            x: lerp(cx + (i % 2 ? 300 : -300), cx, u),
            y: lerp(80, cy, u),
            r: 20 * Math.sin(t * 6 + i) * (1 - u),
          };
        },
      });
      sfx(tp, "tic", 0.24);
    }
  });
  // le compte des atterrissages, sous chaque cheval
  const compte = (x, times) => {
    for (let k = 0; k <= times.length; k++)
      P({
        pts: rect(x - 230, GY - 470, 130, 110, 3, 3),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        rot: -2,
        show: (t) =>
          t > tArriv - 0.3 &&
          t >= (k ? times[k - 1] : -1) &&
          t < (k < times.length ? times[k] : 1e9),
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="${k ? "#c0392b" : "#2e9a4a"}">${k}</text>`,
      });
  };
  compte(960, []);
  compte(
    400,
    POSES.filter((p) => p[0] === 400).map((p) => p[1]),
  );
  compte(
    1520,
    POSES.filter((p) => p[0] === 1520).map((p) => p[1]),
  );
  // la souris filme tout
  souris(1830, GY + 110, {
    s: 0.9,
    bras: (t, d) => (d < 0 ? 100 : 14),
    anim: (t) => ({ y: -20 * wob(t, tRataient, 4, 6) }),
  });
  for (const [a, b] of [
    [1700, GY + 110],
    [1740, GY + 110],
    [1720, GY - 60],
  ])
    P({
      pts: strip(
        [
          [1720, GY - 70],
          [a, b],
        ],
        10,
      ),
      fill: "#3a3f4c",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
  P({
    pts: rrect(1660, GY - 150, 120, 84, 12, 3),
    fill: "#3a3f4c",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.3}" cy="${h / 2}" r="24" fill="#8fd0f0" stroke="#fff" stroke-width="5"/><circle cx="${w * 0.82}" cy="${h * 0.24}" r="7" fill="#e0473a"/>`,
  });
  S.cam = camKeys([
    [E0 - 0.2, { x: 1100, y: 560, z: 1.15 }],
    [tHabille, { x: 1000, y: 560, z: 1.1 }, "lin"],
    [tRayes, { x: 960, y: 600, z: 1.5 }, "io"],
    [tRataient + 0.9, { x: 960, y: 560, z: 1.56 }, "lin"],
    [tNoir - 0.2, { x: 960, y: 540, z: 1.0 }, "io"],
    [tNoir + 0.3, { x: 480, y: 600, z: 1.5 }, "io"],
    [tBlanc - 0.2, { x: 490, y: 600, z: 1.54 }, "lin"],
    [tBlanc + 0.4, { x: 1460, y: 600, z: 1.5 }, "io"],
    [tSans, { x: 1450, y: 600, z: 1.54 }, "lin"],
    [tSans + 0.6, { x: 960, y: 560, z: 1.0 }, "io"],
    [C.RALENTI1 + 0.3, { x: 960, y: 564, z: 1.05 }, "lin"],
  ]);
}
// ===== Décor R : au ralenti, l'atterrissage raté sur les rayures =====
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
    R0 = C.RALENTI1,
    tEmbr = cue("d-1", "embrouillent"),
    tVite = cue("d-2", "vite"),
    tFreinent = cue("d-2", "freinent"),
    tTemps = cue("d-2", "temps"),
    tRebond = cue("d-2", "rebondissent"),
    SY = 600; // le haut du manteau rayé
  P({
    pts: rect(-900, -900, 3700, 2500),
    fill: "#d6e8f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
  });
  lueur(960, 200, 1200, 600, "#ffffff", { a: 0.7 });
  // le manteau rayé, de très près : de grandes rayures
  P({
    pts: band(-900, 2800, SY, 1900, 4, 14, 260),
    fill: BLANCZ,
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.6,
    extra: raies(11, 3, 0.02),
  });
  // les rayures tournent dans les yeux du taon : deux spirales
  const TX = (t) => {
    const u1 = E(t, tVite - 0.3, tTemps + 0.3),
      v = E(t, tRebond - 0.1, tRebond + 1.0);
    return lerp(1500, 960, u1) - 700 * v;
  };
  const TY = (t) => {
    const u1 = E(t, tVite - 0.3, tTemps + 0.3),
      v = E(t, tRebond - 0.1, tRebond + 1.0);
    return (
      lerp(200, SY - 70, u1 * u1) +
      30 * Math.sin(t * 5) * (1 - u1) -
      520 * Math.sin(Math.PI * Math.min(1, v * 1.2)) * (v > 0 ? 1 : 0) -
      200 * v
    );
  };
  taon(0, 0, {
    s: 4,
    anim: (t) => ({
      x: TX(t),
      y: TY(t),
      r: -20 * E(t, tVite - 0.3, tTemps) + 700 * E(t, tRebond - 0.1, tRebond + 1.0),
      sx: 1 - 0.3 * wob(t, tRebond - 0.1, 6, 8),
    }),
  });
  for (const e of [-1, 1])
    P({
      pts: oval(0, 0, 40, 40, 16),
      smooth: true,
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t < tRebond - 0.1,
      anim: (t) => ({
        x: TX(t) + 120 - 20 * E(t, tVite - 0.3, tTemps),
        y: TY(t) - 16 + e * 36,
        r: t * 400 * e,
      }),
      over: (w, h) =>
        `<path d="M${w / 2} ${h / 2}m0 -4a8 8 0 1 1 -8 8a16 16 0 1 1 16 16a24 24 0 1 1 -24 -24" stroke="${INK}" stroke-width="5" fill="none"/>`,
    });
  // il arrive trop vite : des traits de vitesse
  for (let i = 0; i < 4; i++)
    P({
      pts: rrect(0, 0, 200 - i * 30, 12, 6, 2),
      fill: "#ffffff",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      rot: -38,
      show: (t) => t > tVite - 0.2 && t < tRebond - 0.1,
      anim: (t) => ({
        x: TX(t) + 150 + i * 30,
        y: TY(t) - 150 - i * 44,
        a: 0.9 * E(t, tVite - 0.2, tVite),
      }),
    });
  sfx(tVite - 0.2, "whoosh", 0.3);
  // le choc
  burst(960, SY - 20, 150, {
    tin: tRebond - 0.1,
    tout: tRebond + 0.4,
    fill: "#ffd84a",
    snd: false,
  });
  sfx(tRebond - 0.1, "boing", 0.45);
  for (let i = 0; i < 3; i++)
    P({
      pts: starPts(0, 0, 30, 13, 5),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tRebond,
      anim: (t) => ({
        x: TX(t) + 90 * Math.cos(t * 6 + i * 2.1),
        y: TY(t) - 110 + 30 * Math.sin(t * 6 + i * 2.1),
        r: t * 200,
      }),
    });
  // le frein qui ne sert pas : un panneau fixe à l'écran
  carteTxt(100, 80, 360, 300, "", {
    tin: tFreinent - 0.2,
    tout: tRebond + 0.3,
    dessin: (W, H) =>
      `<circle cx="${W / 2}" cy="${H / 2}" r="100" fill="#3a3f4c"/><circle cx="${W / 2}" cy="${H / 2}" r="64" fill="#c9ccd2"/><circle cx="${W / 2}" cy="${H / 2}" r="20" fill="#3a3f4c"/><rect x="${W / 2 - 30}" y="${H / 2 - 122}" width="60" height="44" rx="8" fill="#e0473a"/>`,
  });
  interdit(280, 230, 140, { layer: "hud", tin: tFreinent, tout: tRebond + 0.3 });
  label(120, 100, "AU RALENTI", { tin: R0 + 0.3, tout: tVite - 0.4 });
  S.cam = camKeys([
    [R0 - 0.2, { x: 1300, y: 420, z: 1.3 }],
    [tVite - 0.3, { x: 1280, y: 420, z: 1.36 }, "lin"],
    [tTemps + 0.3, { x: 1000, y: 520, z: 1.2 }, "io"],
    [tRebond, { x: 980, y: 520, z: 1.24 }, "lin"],
    [tRebond + 0.8, { x: 800, y: 480, z: 1.0 }, "io"],
    [C.JAPON + 0.3, { x: 780, y: 480, z: 1.05 }, "lin"],
  ]);
}
// ===== Décor D : chaque zèbre a son dessin =====
{
  const S = set(
    "D",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    D0 = C.DESSIN1,
    GY = 860,
    tMemes = cue("d-3", "mêmes"),
    tAucun = cue("d-4", "Aucun"),
    tChaque = cue("d-4", "Chaque"),
    tDessin = cue("d-4", "dessin"),
    tEmpr = cue("d-4", "empreintes"),
    tPoils = cue("d-4", "poils"),
    tPeau = cue("d-4", "peau"),
    tNoire = cue("d-4", "noire"),
    tCode = cue("i-1", "code"),
    ZS = [
      [360, 2, 3],
      [960, 5, 13],
      [1560, 8, 7],
    ];
  fondSavane(-900, 3700, GY);
  lueur(1400, 180, 800, 520, "#fff3c8", { a: 0.8 });
  acacia(1900, GY - 70, 1.1);
  acacia(-100, GY - 80, 0.9);
  ZS.forEach(([x, seed, n], i) => {
    equide(x, GY + 20, {
      s: 0.74,
      seed: seed * 3 + n,
      tete: (t) => 3 * Math.sin(t * 1.4 + i) - 14 * wob(t, tChaque + i * 0.3, 3, 5),
      anim: (t) => ({ y: -24 * wob(t, tChaque + i * 0.3, 4, 6) }),
    });
    // sa carte : un code-barres qui n'est qu'à lui
    P({
      pts: rect(x - 130, GY - 560, 260, 170, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      rot: i * 3 - 3,
      tin: tChaque - 0.1 + i * 0.3,
      tout: tPoils - 0.3,
      from: [0, -80, 10],
      snd: "tic",
      extra: (w, h) =>
        `<g transform="translate(${w * 0.1} ${h * 0.14}) scale(0.8 0.72)">${raies(n, seed, 0.0)(w, h)}</g>`,
    });
    // « comme un code-barres ! » : les cartes reviennent
    P({
      pts: rect(x - 130, GY - 560, 260, 170, 3, 3),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      rot: i * 3 - 3,
      tin: tCode - 0.25 + i * 0.12,
      from: [0, -80, 10],
      snd: "tic",
      extra: (w, h) =>
        `<g transform="translate(${w * 0.1} ${h * 0.14}) scale(0.8 0.72)">${raies(n, seed, 0.0)(w, h)}</g>`,
    });
  });
  // le « ? » de Zoé
  P({
    pts: oval(960, 180, 66, 66, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: tMemes - 0.2,
    tout: tAucun,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 32}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="94" fill="${INK}">?</text>`,
  });
  // comme tes empreintes digitales : une carte fixe à l'écran
  carteTxt(1440, 70, 380, 330, "", {
    tin: tEmpr - 0.3,
    tout: tPoils - 0.3,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      Array.from(
        { length: 7 },
        (_, k) =>
          `<ellipse cx="${W / 2}" cy="${H * 0.54}" rx="${20 + k * 17}" ry="${26 + k * 20}" fill="none" stroke="#7a5a8a" stroke-width="8" stroke-dasharray="${60 + k * 30} ${10 + k * 3}"/>`,
      ).join(""),
  });
  // sous les poils, la peau est toute noire : une loupe sur le flanc
  group(
    {
      pivot: [960, GY - 170],
      flow: true,
      show: (t) => t > tPoils - 0.3 && t < tCode - 0.2,
      anim: (t) => ({
        s: E(t, tPoils - 0.3, tPoils) + 0.2 * wob(t, tPoils, 5, 7) - E(t, tCode - 0.5, tCode - 0.2),
      }),
    },
    () => {
      P({
        pts: strip(
          [
            [1060, GY - 80],
            [1180, GY + 40],
          ],
          34,
        ),
        fill: "#8a5a2c",
        stock: "kraft",
        lift: 6,
        jmp: 0,
      });
      P({
        pts: oval(960, GY - 170, 170, 170, 26),
        smooth: true,
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 7,
        jmp: 0,
      });
      P({
        pts: oval(960, GY - 170, 146, 146, 26),
        smooth: true,
        fill: "#2b2f3a",
        stock: "coton",
        lift: 1,
        jmp: 0,
        extra: (w, h) =>
          Array.from({ length: 26 }, (_, k) => {
            const hx = (k + 0.5) * (w / 26);
            return `<path d="M${f1(hx)} ${h * 0.4}l${k % 2 ? 6 : -6} ${-h * 0.5}" stroke="${Math.floor(k / 5) % 2 ? "#fbfbf6" : "#4a4f5c"}" stroke-width="7" stroke-linecap="round"/>`;
          }).join(""),
      });
    },
  );
  sfx(tPoils, "pop", 0.3);
  label(120, 100, "LA PEAU EST NOIRE", { tin: tPeau - 0.1, tout: tCode - 0.4 });
  S.cam = camKeys([
    [D0 - 0.2, { x: 960, y: 520, z: 1.0 }],
    [tAucun, { x: 960, y: 516, z: 1.05 }, "lin"],
    [tChaque + 0.2, { x: 700, y: 480, z: 1.3 }, "io"],
    [tDessin + 0.6, { x: 1200, y: 480, z: 1.3 }, "lin"],
    [tEmpr, { x: 960, y: 520, z: 1.0 }, "io"],
    [tPoils - 0.3, { x: 960, y: 516, z: 1.04 }, "lin"],
    [tPoils + 0.3, { x: 980, y: 660, z: 1.6 }, "io"],
    [tCode - 0.4, { x: 990, y: 660, z: 1.68 }, "lin"],
    [tCode + 0.1, { x: 960, y: 430, z: 1.2 }, "io"],
    [C.ORDI + 0.3, { x: 960, y: 420, z: 1.28 }, "lin"],
  ]);
}
// ===== Décor N : la chambre, le pyjama rayé =====
{
  const S = set(
    "N",
    [
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const C = COUPE,
    N0 = C.NUIT1,
    NX = 900,
    BY = 760, // le dessus du lit
    tPyjama = cue("e-1", "pyjama"),
    tMoustique = cue("e-1", "moustique"),
    tPique = cue("e-1", "pique"),
    tTaons = cue("e-2", "taons"),
    tMarche = cue("e-2", "marche"),
    tMoust2 = cue("e-2", "moustiques"),
    tProuve = cue("e-2", "prouvé"),
    Z0 = T("z"),
    tEssaie = cue("z-1", "j'essaie"),
    tScience = cue("z-1", "science"),
    tBonne = cue("z-2", "Bonne"),
    tZebre = cue("z-2", "zèbre"),
    END = SCHED.total;
  // le mur, la fenêtre, la lune
  P({
    pts: rect(-900, -900, 3700, 2600),
    fill: "#3d4a80",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-pois)" opacity=".12"/>`,
  });
  P({ pts: rect(1340, 140, 420, 440, 3, 3), fill: "#fbf8f0", stock: "sugar", lift: 5, jmp: 0 });
  P({
    pts: rect(1370, 170, 360, 380),
    fill: "#1f2a52",
    stock: "none",
    lift: 0,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w * 0.62}" cy="${h * 0.34}" r="62" fill="#fff6d0"/><circle cx="${w * 0.72}" cy="${h * 0.28}" r="52" fill="#1f2a52"/>` +
      Array.from(
        { length: 8 },
        (_, k) =>
          `<circle cx="${w * rnd(k * 3 + 1)}" cy="${h * rnd(k * 7 + 2)}" r="4" fill="#fff"/>`,
      ).join("") +
      `<path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fbf8f0" stroke-width="16"/>`,
  });
  lueur(1550, 360, 520, 420, "#bcd0ff", { a: 0.5 });
  // la lampe de chevet
  P({ pts: rect(240, 620, 300, 420, 3, 3), fill: "#8a5a2c", stock: "kraft", lift: 4, jmp: 0 });
  P({ pts: rect(372, 470, 30, 160), fill: "#c9ccd2", stock: "sugar", lift: 3, jmp: 0 });
  P({
    pts: [
      [300, 480],
      [340, 340],
      [440, 340],
      [480, 480],
    ],
    fill: "#ffd84a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  lueur(390, 420, 520, 420, "#ffe9a0", {
    a: 0.75,
    flow: true,
    anim: (t) => ({ a: 1 - E(t, tBonne + 0.6, tBonne + 1.0) }),
  });
  // la tête de lit
  P({
    pts: rrect(NX - 520, 380, 1040, 520, 60, 4),
    fill: "#a8683a",
    stock: "kraft",
    lift: 4,
    jmp: 0,
    extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-planches)" opacity=".3"/>`,
  });
  P({
    pts: rrect(NX - 300, 560, 600, 200, 60, 4),
    fill: "#fbf8f0",
    stock: "coton",
    lift: 3,
    jmp: 0,
  });
  // le nounours, assis dans son lit
  nounours(NX, BY + 260, {
    s: 2,
    bras: (t, d) =>
      30 +
      70 * E(t, tPyjama - 0.2, tPyjama + 0.1) * (1 - E(t, tMoustique, tMoustique + 0.3)) +
      80 * E(t, tScience - 0.2, tScience) * (1 - E(t, tBonne, tBonne + 0.4)),
    peur: (t) => t > tMoust2 - 0.1 && t < tProuve + 0.6,
    anim: (t) => ({
      y: -18 * wob(t, tPyjama, 4, 6) - 18 * wob(t, tScience, 4, 6),
      r: 1.5 * Math.sin(t * 1.4),
    }),
  });
  // la veste de pyjama rayée et le bonnet à oreilles de zèbre
  P({
    pts: oval(NX, BY + 260 - 150, 150, 130, 20),
    smooth: true,
    fill: BLANCZ,
    stock: "coton",
    lift: 4,
    jmp: 0,
    extra: raies(7, 4, 0.03),
  });
  P({
    pts: [
      [NX - 110, BY + 260 - 420],
      [NX + 20, BY + 260 - 600],
      [NX + 130, BY + 260 - 420],
    ],
    smooth: true,
    fill: BLANCZ,
    stock: "coton",
    lift: 8,
    jmp: 0,
    extra: raies(5, 6, 0.1, true),
  });
  for (const e of [-1, 1])
    P({
      pts: [
        [NX + e * 70 - 26, BY + 260 - 470],
        [NX + e * 92, BY + 260 - 570],
        [NX + e * 70 + 26, BY + 260 - 460],
      ],
      fill: BLANCZ,
      stock: "coton",
      lift: 7,
      jmp: 0,
      extra: raies(3, 2, 0.1, true),
    });
  // la couette rayée
  P({
    pts: rrect(NX - 560, BY, 1120, 700, 50, 4),
    fill: BLANCZ,
    stock: "coton",
    lift: 7,
    jmp: 0,
    extra: raies(12, 8, 0.03),
  });
  // les moustiques : ils tournent, ils hésitent
  const MQ = [
    [0, 0.0],
    [1, 2.1],
    [2, 4.2],
  ];
  MQ.forEach(([i, ph]) =>
    moustique(0, 0, {
      s: 0.8,
      vol: () => true,
      vers: i % 2 ? -1 : 1,
      peur: (t) => t > tMarche && t < tMoust2,
      anim: (t) => {
        const fuite =
            i === 0 ? E(t, tTaons, tMarche + 0.4) * (1 - E(t, tMoust2 - 0.3, tMoust2)) : 0,
          vise = i === 0 ? E(t, tBonne + 0.9, END - 0.6) : 0,
          ox = NX + 380 * Math.cos(t * 0.9 + ph) + 500 * fuite,
          oy = 330 + 110 * Math.sin(t * 1.7 + ph) - 200 * fuite;
        return {
          x: lerp(ox, NX + 60, vise),
          y: lerp(oy, BY + 260 - 330, vise),
          r: 10 * Math.sin(t * 5 + ph),
        };
      },
    }),
  );
  sfx(tMoustique, "vibreur", 0.14);
  sfx(tBonne + 1.0, "vibreur", 0.16);
  // contre les taons, ça marche : la carte du taon barré ; contre les moustiques : un grand « ? »
  carteTxt(100, 80, 340, 270, "", {
    tin: tTaons - 0.2,
    tout: tMoust2 - 0.3,
    dessin: (W, H) =>
      `<ellipse cx="${W * 0.46}" cy="${H * 0.56}" rx="80" ry="44" fill="#5a4a3a"/><circle cx="${W * 0.72}" cy="${H * 0.54}" r="34" fill="#3f3a34"/><circle cx="${W * 0.78}" cy="${H * 0.48}" r="14" fill="#7fd06a"/><ellipse cx="${W * 0.44}" cy="${H * 0.3}" rx="70" ry="24" fill="#cfe8f5" transform="rotate(-18 ${W * 0.44} ${H * 0.3})"/>`,
  });
  interdit(270, 215, 130, { layer: "hud", tin: tMarche - 0.2, tout: tMoust2 - 0.3 });
  carteTxt(100, 80, 340, 270, "?", {
    tin: tMoust2 - 0.1,
    tout: Z0 + 0.3,
    fs: 190,
    ty: 0.78,
    rot: 3,
    from: [0, -200, 14],
  });
  // pour la science : le carnet de notes
  P({
    pts: rect(NX + 250, BY - 260, 220, 280, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 9,
    jmp: 0,
    rot: 8,
    tin: tScience - 0.25,
    tout: tBonne + 0.3,
    from: [0, 200, 20],
    over: (w, h) =>
      `<rect width="${w}" height="46" fill="#4a8fd0"/><path d="M${w * 0.14} ${h * 0.36}h${w * 0.7}M${w * 0.14} ${h * 0.52}h${w * 0.6}M${w * 0.14} ${h * 0.68}h${w * 0.66}M${w * 0.14} ${h * 0.84}h${w * 0.4}" stroke="${INK}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
  });
  // on éteint : la chambre passe dans le noir, la lune reste
  P({
    layer: "hud",
    pts: rect(-100, -100, 2120, 1280),
    fill: "#0f1430",
    stock: "none",
    lift: 0,
    pad: 0,
    jmp: 0,
    flow: true,
    show: (t) => t > tBonne + 0.5,
    anim: (t) => ({ a: 0.62 * E(t, tBonne + 0.5, tBonne + 1.0) }),
  });
  sfx(tBonne + 0.6, "tic", 0.4);
  S.cam = camKeys([
    [N0 - 0.2, { x: 960, y: 560, z: 1.0 }],
    [tPyjama, { x: 950, y: 560, z: 1.05 }, "lin"],
    [tPyjama + 0.4, { x: NX, y: 600, z: 1.5 }, "io"],
    [tMoustique, { x: NX, y: 600, z: 1.54 }, "lin"],
    [tMoustique + 0.4, { x: 960, y: 480, z: 1.15 }, "io"],
    [tTaons, { x: 960, y: 480, z: 1.19 }, "lin"],
    [tMoust2, { x: 1000, y: 440, z: 1.3 }, "io"],
    [Z0, { x: 1000, y: 440, z: 1.34 }, "lin"],
    [tScience, { x: NX + 60, y: 560, z: 1.5 }, "io"],
    [tBonne, { x: NX + 60, y: 560, z: 1.54 }, "lin"],
    [tBonne + 0.8, { x: 960, y: 540, z: 1.0 }, "io"],
    [END - 0.8, { x: NX + 20, y: 480, z: 1.5 }, "io"],
    [END, { x: NX + 20, y: 478, z: 1.56 }, "lin"],
  ]);
}
