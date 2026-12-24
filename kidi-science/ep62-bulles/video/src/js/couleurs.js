/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor C : les couleurs de la bulle, sur un fond sombre pour bien les voir. Trois endroits : la grande bulle
//           (ses couleurs, puis l'eau qui coule, la bulle qui éclate, le doigt mouillé) ; le cheveu et la peau de la
//           bulle, cent fois plus fine ; la lumière qui rebondit sur le dessus et sur le dessous de cette peau.
{
  const S = set(
    "C",
    [
      ["sky", 0],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const t0 = COUPE.COUL1,
    tCoul = cue("e-1", "couleurs"),
    tPeint = cue("e-1", "peinture"),
    tPas = cue("e-2", "Pas"),
    tPeau = cue("e-2", "peau"),
    tCent = cue("e-2", "cent"),
    tFine = cue("e-2", "fine"),
    tCheveu = cue("e-2", "cheveu"),
    tLum = cue("e-2", "lumière"),
    tRebond = cue("e-2", "rebondit"),
    tDessus = cue("e-2", "dessus"),
    tAussi = cue("e-2", "aussi"),
    tDessous = cue("e-2", "dessous"),
    tReflets = cue("e-2", "reflets"),
    tMel = cue("e-2", "mélangent"),
    tEpais = cue("e-2", "l'épaisseur"),
    tRose = cue("e-2", "rose"),
    tVert = cue("e-2", "vert"),
    tBleu = cue("e-2", "bleu"),
    tE3 = cue("e-3", "Et"),
    tEclater = cue("e-3", "éclater"),
    tCoule = cue("e-4", "coule"),
    tBas = cue("e-4", "bas"),
    tEvap = cue("e-4", "s'évapore"),
    tDevient = cue("e-4", "devient"),
    tTrop = cue("e-4", "trop"),
    tPop = cue("e-4", "pop"),
    tMais = cue("e-4", "Mais"),
    tDoigt = cue("e-4", "doigt"),
    tMouille = cue("e-4", "mouillé"),
    tToucher = cue("e-4", "toucher"),
    tCrever = cue("e-4", "crever"),
    FIN = COUPE.JAR3,
    ZB = tPeau - 0.35, // vers le cheveu
    ZC = tLum - 0.5, // vers la lumière
    ZA = tE3 - 0.3, // retour à la grande bulle
    XB = 3200,
    XC = 6400;
  // ===== le fond : le soir, des lumières floues =====
  P({
    layer: "sky",
    pts: rect(-60, -60, 2040, 1200),
    fill: "#1d3a5c",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    defs: `<radialGradient id="gSoir" cx=".5" cy=".46" r=".8"><stop offset="0" stop-color="#2f5f8a"/><stop offset="1" stop-color="#12233c"/></radialGradient>`,
    over: (w, h) => `<rect width="${w}" height="${h}" fill="url(#gSoir)"/>`,
  });
  for (let i = 0; i < 12; i++) {
    const x = 80 + ((i * 331) % 1800),
      y = 60 + ((i * 197) % 960),
      r = 50 + (i % 4) * 26;
    P({
      layer: "sky",
      pts: oval(x, y, r, r, 18),
      smooth: true,
      fill: ["#ffd84a", "#8fd3ff", "#ff9db8", "#9fe0c0"][i % 4],
      stock: "none",
      alpha: 0.13,
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({
        s: 1 + 0.2 * Math.sin(t * 0.9 + i),
        x: 30 * Math.sin(t * 0.3 + i * 2),
        y: 20 * Math.cos(t * 0.4 + i),
      }),
    });
  }
  // une bulle aux couleurs qui tournent, dans un masque rond. opts : coule(t) 0..1 (les couleurs descendent, le haut pâlit), show
  const COLS = ["#ff5fa2", "#59d98a", "#4aa8ff", "#ffd84a", "#b07aff", "#3fe0d0"];
  const grandeBulle = (cx, cy, R, o = {}) => {
    const box = clipbox(cx - R, cy - R, 2 * R, 2 * R, "world", true),
      sh = o.show || (() => true),
      coule = o.coule || (() => 0);
    P({
      into: box,
      pts: rect(cx - R, cy - R, 2 * R, 2 * R),
      fill: "#cfeaff",
      stock: "none",
      alpha: 0.22,
      lift: 0,
      rim: false,
      jmp: 0,
      show: sh,
    });
    COLS.forEach((c, i) => {
      const a0 = (i / COLS.length) * TAU;
      P({
        into: box,
        pts: blob(cx, cy, R * 0.62, R * 0.3, 14, i + 3, 0.22),
        smooth: true,
        fill: c,
        stock: "none",
        alpha: 0.5,
        lift: 0,
        rim: false,
        jmp: 0,
        pivot: [cx, cy],
        flow: true,
        show: sh,
        anim: (t) => {
          const a = a0 + t * (0.5 + (i % 3) * 0.16),
            k = coule(t);
          return {
            x: R * 0.5 * Math.cos(a),
            y: R * 0.5 * Math.sin(a * 1.3) * (1 - 0.6 * k) + R * 0.62 * k,
            r: (a * 180) / Math.PI,
            s: 1 + 0.2 * Math.sin(t * 1.7 + i),
          };
        },
      });
    });
    // le haut qui pâlit quand la peau devient trop fine
    P({
      into: box,
      pts: rect(cx - R, cy - R, 2 * R, 2 * R),
      fill: "url(#gCap)",
      defs: `<linearGradient id="gCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fa" stop-opacity=".95"/><stop offset=".55" stop-color="#f4f7fa" stop-opacity=".8"/><stop offset="1" stop-color="#f4f7fa" stop-opacity="0"/></linearGradient>`,
      stock: "none",
      shade: 0,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [cx, cy - R],
      flow: true,
      show: (t) => sh(t) && coule(t) > 0.02,
      anim: (t) => ({ sy: 0.9 * coule(t) }),
    });
    // l'eau qui s'amasse en bas
    P({
      into: box,
      pts: rect(cx - R, cy - R, 2 * R, 2 * R),
      fill: "url(#gFond)",
      defs: `<linearGradient id="gFond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ff" stop-opacity="0"/><stop offset="1" stop-color="#2f8fe8" stop-opacity=".85"/></linearGradient>`,
      stock: "none",
      shade: 0,
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [cx, cy + R],
      flow: true,
      show: (t) => sh(t) && coule(t) > 0.02,
      anim: (t) => ({ sy: 0.3 * coule(t) }),
    });
    // le bord et les reflets
    bulleP(oval(cx, cy, R, R, 56), { show: sh });
  };
  // ===== endroit A : la grande bulle =====
  const AX = 960,
    AY = 530,
    AR = 330;
  const coule = (t) => (t < ZA ? 0 : E(t, tCoule - 0.2, tTrop + 0.4));
  grandeBulle(AX, AY, AR, { show: (t) => t < tPop, coule });
  // les gouttes qui glissent le long de la peau et tombent du bas
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1,
      a0 = side > 0 ? -0.5 : Math.PI + 0.5,
      ti = tCoule - 0.15 + i * 0.22;
    P({
      pts: gouttePts(0, 0, 13),
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => t > ti && t < Math.min(ti + 1.1, tPop),
      anim: (t) => {
        const k = lin(t, ti, ti + 1.1),
          a = lerp(a0, Math.PI / 2, k);
        return {
          x: AX + (AR - 6) * Math.cos(a),
          y: AY + (AR - 6) * Math.sin(a),
          r: side * 60 * (1 - k),
        };
      },
    });
  }
  for (let i = 0; i < 4; i++) {
    const ti = tBas + i * 0.6;
    P({
      pts: gouttePts(AX, AY + AR + 16, 18),
      smooth: true,
      fill: "#8fd3ff",
      stock: "none",
      lift: 1,
      jmp: 0,
      snd: false,
      pivot: [AX, AY + AR],
      flow: true,
      show: (t) => t > ti && t < Math.min(ti + 0.6, tPop),
      anim: (t) => {
        const k = lin(t, ti, ti + 0.6);
        return { s: Math.min(1, k * 3), y: k > 0.4 ? 520 * (k - 0.4) ** 2 * 6 : 0 };
      },
    });
    if (ti < tPop) sfx(ti + 0.3, "goutte", 0.22);
  }
  // la vapeur qui s'en va par le haut
  for (let i = 0; i < 5; i++) {
    const x = AX - 200 + i * 100,
      ti = tEvap - 0.2 + i * 0.13;
    P({
      pts: strip(
        curve(
          [
            [x, AY - AR - 20],
            [x + 22, AY - AR - 60],
            [x - 18, AY - AR - 104],
            [x + 12, AY - AR - 150],
          ],
          5,
        ),
        11,
        4,
      ),
      fill: "#ffffff",
      stock: "none",
      alpha: 0.7,
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      flow: true,
      show: (t) => t > ti && t < tPop,
      anim: (t) => {
        const k = modulo((t - ti) * 0.8, 1);
        return { y: -90 * k, o: 1 - k, sx: 1 + 0.4 * Math.sin(t * 5 + i) };
      },
    });
  }
  sfx(tEvap, "souffle", 0.22);
  // pop !
  eclat(AX, AY, tPop, { n: 16, r: 430, vol: 0.6 });
  eclat(AX, AY, tPop + 0.03, { n: 10, r: 250, vol: 0 });
  onomato("POP !", tPop, 700, 380, { size: 170, dur: 0.9 });
  sfx(tPop, "pop-gros", 0.5);
  // les pots de peinture de Zoé (non : il n'y a pas de peinture dans le savon)
  {
    const tin = tPeint - 0.2,
      tout = tPas + 0.45;
    [
      ["#ff5fa2", 1500, 0],
      ["#59d98a", 1650, 1],
      ["#4aa8ff", 1575, 2],
    ].forEach(([c, x, i]) => {
      const y = i === 2 ? 880 : 960,
        g = {
          jmp: 0,
          tin: tin + i * 0.1,
          tout: tout + i * 0.05,
          from: [0, 420, 0],
          to: [0, 520, 20 * (i - 1)],
          snd: i ? false : "pop",
        };
      P({
        ...g,
        pts: rect(x - 62, y - 120, 124, 120, i + 2, 3),
        fill: "#e9eef2",
        stock: "sugar",
        lift: 6,
        extra: (w, h) => `<rect y="${h * 0.3}" width="${w}" height="${h * 0.4}" fill="${c}"/>`,
      });
      P({
        ...g,
        snd: false,
        pts: oval(x, y - 120, 62, 16, 16),
        smooth: true,
        fill: c,
        stock: "sugar",
        lift: 7,
      });
    });
    // le pinceau
    P({
      pts: rect(1700, 640, 22, 260, 2, 2),
      fill: "#c9a26a",
      stock: "kraft",
      lift: 7,
      rot: 24,
      jmp: 0,
      tin: tin + 0.25,
      tout,
      from: [300, -100, 40],
      to: [0, 520, 60],
      snd: false,
      extra: (w, h) =>
        `<rect width="${w}" height="${h * 0.24}" fill="#ff5fa2"/><rect y="${h * 0.24}" width="${w}" height="${h * 0.08}" fill="#8a94a6"/>`,
    });
    // la croix : pas de peinture
    for (const d of [-1, 1])
      P({
        pts: strip(
          [
            [1575 - 150, 880 - d * 150],
            [1575 + 150, 880 + d * 150],
          ],
          34,
        ),
        fill: "#d9342b",
        stock: "sugar",
        lift: 10,
        jmp: 0,
        tin: tPas - 0.05 + (d > 0 ? 0.08 : 0),
        tout,
        from: [0, 0, d * 50],
        to: [0, 520, 0],
        snd: d > 0 ? "tic" : false,
      });
  }
  // --- la deuxième bulle et le doigt mouillé ---
  {
    const bx = 780,
      by = 540,
      R = 260,
      tIn = tMais - 0.2;
    grandeBulle(bx, by, R, { show: (t) => t > tIn });
    sfx(tIn, "bulles", 0.3);
    const push = (t) => E(t, tToucher - 0.35, tToucher + 0.05);
    group(
      {
        pivot: [bx + R, by],
        flow: true,
        show: (t) => t > tDoigt - 0.4,
        anim: (t) => ({
          x:
            900 * (1 - EASES.out(lin(t, tDoigt - 0.4, tDoigt + 0.1))) +
            150 -
            290 * push(t) +
            10 * Math.sin(t * 5) * push(t),
          y: 4 * Math.sin(t * 2.2),
        }),
      },
      () => {
        // la manche, la main fermée, le doigt tendu
        P({
          pts: rect(bx + R + 420, by - 100, 700, 200, 3, 4),
          fill: "#e0457b",
          stock: "sugar",
          lift: 5,
          jmp: 0,
        });
        P({
          pts: blob(bx + R + 360, by + 14, 130, 104, 18, 2, 0.05),
          smooth: true,
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 6,
          jmp: 0,
        });
        P({
          pts: [
            [bx + R + 300, by - 40],
            [bx + R + 40, by - 34],
            [bx + R + 6, by],
            [bx + R + 40, by + 34],
            [bx + R + 300, by + 40],
          ],
          smooth: true,
          fill: "#f2c9a0",
          stock: "sugar",
          lift: 7,
          jmp: 0,
          extra: (w, h) =>
            `<rect x="${w * 0.02}" y="${h * 0.2}" width="${w * 0.16}" height="${h * 0.42}" rx="14" fill="#fbe3cc"/>`,
        });
        // les gouttes d'eau sur le doigt
        for (const [dx, dy, r] of [
          [70, -44, 13],
          [150, 40, 11],
          [210, -46, 12],
          [110, 48, 9],
        ])
          P({
            pts: gouttePts(bx + R + dx, by + dy, r),
            smooth: true,
            fill: "#8fd3ff",
            stock: "none",
            lift: 2,
            jmp: 0,
            pivot: [bx + R + dx, by + dy],
            flow: true,
            anim: (t) => ({ s: 1 + 0.2 * Math.sin(t * 6 + dx) }),
          });
      },
    );
    // le signe « ça tient »
    P({
      pts: oval(bx + 330, by - 250, 76, 76, 26),
      smooth: true,
      fill: "#59c76a",
      stock: "sugar",
      lift: 9,
      jmp: 0,
      tin: tToucher + 0.2,
      from: [0, 80, -20],
      snd: "chime",
      pivot: [bx + 330, by - 250],
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * wob(t, tToucher + 0.25, 3, 5), r: 4 * Math.sin(t * 3) }),
      over: (w, h) =>
        `<path d="M${w * 0.26} ${h * 0.52}L${w * 0.44} ${h * 0.7}L${w * 0.76} ${h * 0.32}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    });
  }
  // ===== endroit B : le cheveu, et la peau de la bulle, cent fois plus fine =====
  {
    const hy = 330,
      H = 400,
      fy = 870;
    // le cheveu : un énorme tuyau brun, couvert d'écailles
    P({
      pts: rect(XB - 900, hy - H / 2, 3800, H, 2, 6),
      fill: "#7a4a2a",
      stock: "kraft",
      lift: 9,
      jmp: 0,
      res: 0.75,
      extra: (w, h) => {
        let s = `<rect width="${w}" height="${h * 0.16}" fill="#a86a3e"/><rect y="${h * 0.84}" width="${w}" height="${h * 0.16}" fill="#4e2e18"/>`;
        for (let i = 0; i < 46; i++)
          s += `<path d="M${i * 84} ${h * 0.2 + ((i * 53) % 60)}q50 ${40 + (i % 3) * 20} 6 ${h * 0.34}" stroke="#4e2e18" stroke-width="7" fill="none" opacity=".6"/>`;
        return s;
      },
    });
    // la peau de la bulle : un trait
    P({
      pts: rect(XB - 900, fy, 3800, 4),
      fill: "#bfe3ff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      res: 1,
      extra: (w, h) =>
        Array.from(
          { length: 40 },
          (_, i) => `<rect x="${i * 96}" width="48" height="${h}" fill="${COLS[i % 6]}"/>`,
        ).join(""),
    });
    lueur(XB + 960, fy, 900, 60, "#bfe3ff", { a: 0.5 });
    // les deux étiquettes posées et le « × 100 »
    const tag = (x, y, w, txt, tin, rot) =>
      P({
        pts: rect(x, y, w, 76, x, 3),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 8,
        rot,
        jmp: 0,
        tin,
        from: [0, 60, 0],
        snd: "pop",
        over: (W, HH) =>
          `<text x="${W / 2}" y="${HH * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${INK}">${txt}</text>`,
      });
    tag(XB + 760, fy - 110, 480, "la peau de la bulle", ZB + 0.3, -2);
    tag(XB + 380, hy - 38, 320, "un cheveu", tFine + 0.1, 2);
    P({
      pts: starPts(XB + 1430, 640, 150, 118, 14, 0.2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 10,
      jmp: 0,
      tin: tCheveu - 0.15,
      from: [0, 60, -40],
      snd: "chime",
      pivot: [XB + 1430, 640],
      flow: true,
      anim: (t) => ({
        s: 1 + 0.25 * wob(t, tCheveu - 0.1, 3, 4) + 0.03 * Math.sin(t * 6),
        r: 5 * Math.sin(t * 2.4),
      }),
      over: (w, h) =>
        `<text x="${w / 2}" y="${h * 0.62}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="84" fill="${INK}">× 100</text>`,
    });
  }
  // ===== endroit C : la lumière rebondit deux fois =====
  {
    const TOP = 600,
      P1 = [XC + 760, TOP],
      TH = [190, 120, 64],
      RES = ["#ff5fa2", "#59d98a", "#4aa8ff"];
    const etat = (t) => (t < tVert - 0.2 ? 0 : t < tBleu - 0.2 ? 1 : 2);
    // dehors (au-dessus) et dedans (au-dessous)
    P({
      pts: rect(XC - 900, TOP - 1400, 3800, 1400),
      fill: "#16304e",
      stock: "none",
      alpha: 0.5,
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.5,
    });
    P({
      pts: rect(XC - 900, TOP, 3800, 1400),
      fill: "#3a2a5a",
      stock: "none",
      alpha: 0.55,
      lift: 0,
      rim: false,
      jmp: 0,
      res: 0.5,
    });
    // la peau, à trois épaisseurs (formes de rechange)
    TH.forEach((th, k) => {
      P({
        pts: rect(XC - 900, TOP, 3800, th),
        fill: "#bfe3ff",
        stock: "coton",
        lift: 3,
        pad: 0,
        jmp: 0,
        res: 0.75,
        show: (t) => etat(t) === k,
        extra: (w, h) =>
          `<rect width="${w}" height="12" fill="#f6b0e0"/><rect y="${h - 12}" width="${w}" height="12" fill="#9fe0c0"/>`,
      });
      // la flèche double de l'épaisseur
      P({
        pts: rect(XC + 250, TOP + 6, 60, th - 12),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        jmp: 0,
        show: (t) => t > tEpais - 0.2 && etat(t) === k,
        over: (w, h) =>
          `<path d="M${w / 2} 6V${h - 6}M${w / 2 - 14} ${6 + th * 0.16}L${w / 2} 6L${w / 2 + 14} ${6 + th * 0.16}M${w / 2 - 14} ${h - 6 - th * 0.16}L${w / 2} ${h - 6}L${w / 2 + 14} ${h - 6 - th * 0.16}" stroke="#d9342b" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      });
    });
    sfx(tVert - 0.2, "tic", 0.5);
    sfx(tBleu - 0.2, "tic", 0.5);
    // un rayon : il pousse depuis son point de départ
    const rayon = (a, b, w, fill, tin, o = {}) =>
      P({
        pts: strip([a, b], w),
        fill,
        stock: "none",
        lift: o.lift ?? 2,
        rim: false,
        jmp: 0,
        snd: false,
        pivot: a,
        flow: true,
        show: (t) => t > tin && (o.show ? o.show(t) : true),
        anim: (t) => ({ s: E(t, tin, tin + (o.dur ?? 0.35)) }),
      });
    // le petit soleil d'où vient la lumière
    const SUN = [XC + 330, 150];
    lueur(SUN[0], SUN[1], 300, 300, "#fff6c0", { a: 0.7 });
    P({
      pts: starPts(SUN[0], SUN[1], 96, 66, 12, 0),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      pivot: SUN,
      flow: true,
      anim: (t) => ({ r: t * 20, s: 1 + 0.05 * Math.sin(t * 4) }),
    });
    const dirOut = [0.62, -0.78]; // les reflets repartent vers le haut à droite
    rayon(SUN, P1, 30, "#fff6c0", tLum - 0.1, { dur: 0.5 });
    // le premier reflet : sur le dessus
    const OUT1 = [P1[0] + dirOut[0] * 640, P1[1] + dirOut[1] * 640];
    rayon(P1, OUT1, 26, "#fff6c0", tDessus - 0.25, { show: (t) => t < tMel });
    sfx(tDessus - 0.25, "tic", 0.5);
    // le deuxième : il traverse la peau, rebondit sur le dessous, et ressort
    TH.forEach((th, k) => {
      const P2 = [P1[0] + th * 0.55, TOP + th - 6],
        P3 = [P1[0] + th * 1.1, TOP],
        OUT2 = [P3[0] + dirOut[0] * 640, P3[1] + dirOut[1] * 640],
        on = (t) => etat(t) === k;
      rayon(P1, P2, 20, "#fff6c0", tAussi - 0.2, { show: on, dur: 0.25 });
      rayon(P2, P3, 20, "#fff6c0", tDessous - 0.2, { show: on, dur: 0.25 });
      rayon(P3, OUT2, 26, "#fff6c0", tDessous + 0.05, { show: (t) => on(t) && t < tMel });
      // les deux reflets mélangés : ils prennent la même couleur, et un voile de cette couleur les réunit
      const d0 = k === 0 ? 0.35 : 0.01,
        tm = k === 0 ? tMel : tMel - 1;
      const M0 = [(P1[0] + P3[0]) / 2, TOP],
        M1 = [M0[0] + dirOut[0] * 640, M0[1] + dirOut[1] * 640];
      P({
        pts: strip([M0, M1], th * 0.86),
        fill: RES[k],
        stock: "none",
        alpha: 0.3,
        lift: 0,
        rim: false,
        jmp: 0,
        snd: false,
        pivot: M0,
        flow: true,
        show: (t) => t > tm && on(t),
        anim: (t) => ({ s: E(t, tm, tm + d0) }),
      });
      rayon(P1, OUT1, 30, RES[k], tm, { show: on, lift: 4, dur: d0 });
      rayon(P3, OUT2, 30, RES[k], tm, { show: on, lift: 4, dur: d0 });
      // les petits ronds aux points de rebond
      for (const [pt, tin] of [
        [P1, tDessus - 0.3],
        [P2, tDessous - 0.2],
      ])
        P({
          pts: starPts(pt[0], pt[1], 34, 14, 8, 0),
          fill: "#ffffff",
          stock: "none",
          lift: 1,
          jmp: 0,
          snd: false,
          pivot: pt,
          flow: true,
          show: (t) => t > tin && on(t),
          anim: (t) => ({ s: 0.8 + 0.3 * Math.sin(t * 9), r: t * 60 }),
        });
    });
    sfx(tDessous - 0.2, "tic", 0.5);
    sfx(tMel, "chime", 0.35);
    // l'œil qui regarde : son iris prend la couleur qu'il voit
    {
      const ex = XC + 760 + 95 + dirOut[0] * 720,
        ey = TOP + dirOut[1] * 720 + 6;
      group(
        {
          pivot: [ex, ey],
          flow: true,
          anim: (t) => ({ sy: modulo(t, 3.1) < 0.12 ? 0.15 : 1, r: -12 }),
        },
        () => {
          P({
            pts: [
              [ex - 130, ey],
              [ex - 60, ey - 70],
              [ex + 60, ey - 70],
              [ex + 130, ey],
              [ex + 60, ey + 70],
              [ex - 60, ey + 70],
            ],
            smooth: true,
            fill: "#fffdf6",
            stock: "sugar",
            lift: 7,
            jmp: 0,
          });
          ["#8a94a6", ...RES].forEach((c, k) =>
            P({
              pts: oval(ex - 10, ey + 6, 52, 52, 22),
              smooth: true,
              fill: c,
              stock: "sugar",
              lift: 2,
              jmp: 0,
              show: (t) => (t < tMel ? k === 0 : k === etat(t) + 1),
            }),
          );
          P({
            pts: oval(ex - 14, ey + 8, 24, 24, 16),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
          P({
            pts: oval(ex - 2, ey - 6, 9, 9, 10),
            smooth: true,
            fill: "#fff",
            stock: "none",
            lift: 0,
            rim: false,
            jmp: 0,
          });
        },
      );
    }
  }
  label(110, 70, "un reflet sur le dessus", { tin: tDessus - 0.3, tout: tAussi - 0.35 });
  label(110, 70, "un autre sur le dessous", { tin: tAussi - 0.1, tout: tReflets - 0.5 });
  label(110, 70, "les deux reflets se mélangent", { tin: tReflets - 0.25, tout: tEpais - 0.4 });
  label(110, 70, "peau épaisse : rose", { tin: tRose - 0.3, tout: tVert - 0.45 });
  label(110, 70, "plus fine : vert", { tin: tVert - 0.2, tout: tBleu - 0.45 });
  label(110, 70, "encore plus fine : bleu", { tin: tBleu - 0.2, tout: ZA - 0.25 });
  label(110, 70, "son eau coule vers le bas", { tin: tCoule - 0.2, tout: tEvap - 0.45 });
  label(110, 70, "avec un doigt mouillé : elle tient !", { tin: tToucher - 0.05, tout: FIN - 0.3 });
  S.cam = camKeys([
    [t0 - 0.2, { x: AX - 60, y: AY, z: 1.5 }],
    [tPeint - 0.3, { x: AX - 40, y: AY, z: 1.4 }, "lin"],
    [tPeint + 0.2, { x: AX + 150, y: AY + 40, z: 1.0 }, "io"],
    [ZB - 0.01, { x: AX + 160, y: AY + 40, z: 1.04 }, "lin"],
    [ZB, { x: XB + 960, y: 860, z: 2.6 }, "hold"],
    [tCent - 0.2, { x: XB + 980, y: 850, z: 2.5 }, "lin"],
    [tFine + 0.3, { x: XB + 960, y: 540, z: 1.0 }, "io"],
    [ZC - 0.01, { x: XB + 990, y: 540, z: 1.04 }, "lin"],
    [ZC, { x: XC + 760, y: 430, z: 1.12 }, "hold"],
    [tRebond, { x: XC + 780, y: 430, z: 1.08 }, "lin"],
    [tDessus + 0.2, { x: XC + 860, y: 520, z: 1.5 }, "io"],
    [tAussi - 0.2, { x: XC + 870, y: 530, z: 1.54 }, "lin"],
    [tDessous, { x: XC + 880, y: 620, z: 1.8 }, "io"],
    [tReflets - 0.3, { x: XC + 890, y: 620, z: 1.84 }, "lin"],
    [tReflets + 0.4, { x: XC + 960, y: 430, z: 1.1 }, "io"],
    [tEpais - 0.3, { x: XC + 970, y: 430, z: 1.12 }, "lin"],
    [tEpais + 0.4, { x: XC + 900, y: 480, z: 1.28 }, "io"],
    [ZA - 0.01, { x: XC + 920, y: 480, z: 1.34 }, "lin"],
    [ZA, { x: AX, y: AY - 20, z: 1.25 }, "hold"],
    [tCoule - 0.3, { x: AX, y: AY, z: 1.2 }, "lin"],
    [tBas, { x: AX, y: AY + 150, z: 1.5 }, "io"],
    [tEvap - 0.3, { x: AX, y: AY + 160, z: 1.54 }, "lin"],
    [tEvap + 0.3, { x: AX, y: AY - 190, z: 1.5 }, "io"],
    [tTrop, { x: AX, y: AY - 180, z: 1.56 }, "lin"],
    [tPop - 0.15, { x: AX, y: AY - 20, z: 1.2 }, "io"],
    [tPop + 0.05, { x: AX, y: AY, z: 1.05 }, "out"],
    [tMais, { x: AX - 20, y: AY, z: 1.08 }, "lin"],
    [tDoigt + 0.2, { x: AX + 40, y: AY + 10, z: 1.14 }, "io"],
    [tToucher - 0.3, { x: AX + 50, y: AY + 10, z: 1.16 }, "lin"],
    [tToucher + 0.2, { x: AX + 20, y: AY + 10, z: 1.5 }, "io"],
    [FIN + 0.2, { x: AX + 10, y: AY + 10, z: 1.58 }, "lin"],
  ]);
}
