/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor C : le pied de très près, vu de côté. Chaque vague est un pli ; dessous, la bave glisse ; ailleurs, elle colle =====
{
  const S = set(
    "C",
    [
      ["far", 0.35, 6],
      ["world", 1],
      ["front", 1.25, 4],
      ["hud", 0],
    ],
    { res: 2 },
  );
  const C0 = COUPE.PLI,
    GY = 800, // le dessus du sol
    EP = 30, // l'épaisseur de la bave
    K = 3.2,
    X0 = 900,
    tChaque = cue("b-10", "Chaque"),
    tPli = cue("b-10", "pli"),
    tEt = cue("b-10", "Et"),
    tArret = cue("b-10", "arrêt"),
    tBave = cue("b-4", "bave"),
    tQuoi = cue("b-4", "quoi"),
    tColle0 = cue("c-5", "colle"),
    tSpec = cue("c-5", "spéciale"),
    tSous = cue("c-5", "Sous"),
    tLiquide = cue("c-5", "liquide"),
    tGlisse = cue("c-5", "glisse"),
    tPartout = cue("c-5", "Partout"),
    tEpaisse = cue("c-5", "épaisse"),
    tColle = cue("c-5", "colle", 1),
    tIl = cue("c-6", "glisse"),
    tMeme = cue("c-6", "même"),
    tTricheur = cue("c-6", "tricheur"),
    END = COUPE.MUR,
    sx = (t) => X0 + 22 * (t - C0), // l'escargot avance doucement
    // les vagues : cinq plis qui courent sous le pied, de la queue (−640) vers la tête (+520), en coordonnées du pied
    NV = 5,
    ESP = 260,
    LV = NV * ESP,
    VV = 150,
    tD = tSous - 0.15,
    pos = (i, t) => modulo((t - tD) * VV + 240 + (i - 2) * ESP, LV) - 640,
    haut = (i, t) => Math.sin(Math.PI * clamp((pos(i, t) + 640) / 1160)) ** 0.5; // le pli naît à la queue et s'efface à la tête
  // ----- le fond : le ciel, la haie floue, des fleurs -----
  P({
    layer: "far",
    pts: rect(-1500, -1200, 5400, 2600),
    fill: "#cfe6f2",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  for (const [x, r, c] of [
    [-200, 520, "#6b9a52"],
    [700, 420, "#5d8a4a"],
    [1600, 560, "#6f9f56"],
    [2600, 460, "#5d8a4a"],
  ])
    P({
      layer: "far",
      pts: blob(x, 560, r, r * 0.8, 14, x, 0.14),
      smooth: true,
      fill: c,
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.4,
    });
  for (let i = 0; i < 9; i++)
    P({
      layer: "far",
      pts: oval(-300 + i * 420 + 200 * rnd(i), 500 + 160 * rnd(i * 3), 46, 46, 12),
      smooth: true,
      fill: ["#f6d0e0", "#fff3b8", "#ffffff"][i % 3],
      stock: "none",
      lift: 0,
      jmp: 0,
      res: 0.5,
    });
  lueur(900, 100, 1700, 800, "#ffffff", { a: 0.45 });
  // ----- le sol en coupe : la terre, des cailloux, des racines, un ver de terre curieux -----
  P({
    pts: band(-1500, 4000, GY, 2000, 6, 5, 160),
    fill: "#8a6238",
    stock: "roche",
    lift: 3,
    jmp: 0,
    res: 0.6,
  });
  P({
    pts: band(-1500, 4000, GY + 150, 2000, 9, 26, 200),
    fill: "#6f4d2a",
    stock: "roche",
    lift: 1,
    jmp: 0,
    res: 0.6,
  });
  for (let i = 0; i < 30; i++)
    P({
      pts: blob(
        -600 + rnd(i * 2.3 + 1) * 3600,
        GY + 50 + rnd(i * 5.1 + 2) * 230,
        14 + (i % 4) * 9,
        10 + (i % 3) * 7,
        8,
        i,
        0.2,
      ),
      smooth: true,
      fill: ["#b9a888", "#9c8e74", "#cfc2a4", "#7d6b52"][i % 4],
      stock: "roche",
      lift: 2,
      jmp: 0,
    });
  // le ver de terre : il sort la tête pour regarder passer l'escargot
  group(
    {
      pivot: [1560, GY + 220],
      flow: true,
      anim: (t) => ({
        y: 70 - 70 * E(t, tEt - 0.3, tEt + 0.3) + 6 * Math.sin(t * 3),
        r: 5 * Math.sin(t * 2),
      }),
    },
    () => {
      P({
        pts: strip(
          curve(
            [
              [1500, GY + 330],
              [1540, GY + 250],
              [1580, GY + 190],
              [1560, GY + 120],
            ],
            8,
          ),
          40,
          34,
        ),
        fill: "#e8a09a",
        stock: "coton",
        lift: 3,
        jmp: 0,
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".3"/>`,
      });
      P({
        pts: oval(1560, GY + 118, 20, 20, 12),
        smooth: true,
        fill: "#e8a09a",
        stock: "coton",
        lift: 3,
        jmp: 0,
        over: (w, h) => frimousse(w, h, 0.7),
      });
    },
  );
  // de l'herbe et des pâquerettes, derrière
  for (let i = 0; i < 26; i++) {
    const x = -500 + i * 150 + 90 * rnd(i * 3),
      hh = 90 + 120 * rnd(i * 7 + 1);
    P({
      pts: [
        [x - 16, GY + 6],
        [x - 4 + 30 * (rnd(i) - 0.5), GY - hh],
        [x + 16, GY + 6],
      ],
      fill: i % 2 ? "#6fa34c" : "#86b85c",
      stock: "roche",
      lift: 1,
      jmp: 0,
      pivot: [x, GY],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.5 + i) }),
    });
  }
  // ----- la bave -----
  // la couche épaisse : elle reste sur le sol, derrière l'escargot et sous son pied
  P({
    pts: rect(-1500, GY - EP, 3000, EP + 4),
    fill: "#7fc4d6",
    stock: "none",
    lift: 0,
    jmp: 0,
    res: 1,
    pivot: [-1500, GY],
    flow: true,
    anim: (t) => ({ sx: (sx(t) + 560 + 1500) / 3000 }),
    extra: (w, h) => `<rect width="${w}" height="${h * 0.3}" fill="#fff" opacity=".35"/>`,
  });
  // les fils de colle : partout où la bave est épaisse, elle accroche le pied au sol
  for (let k = 0; k < 64; k++) {
    const xk = X0 - 760 + k * 31;
    P({
      pts: rect(xk - 2.5, GY - EP - 2, 5, EP + 4),
      fill: "#ffffff",
      alpha: 0.8,
      stock: "none",
      lift: 0,
      jmp: 0,
      show: (t) => {
        if (t < tBave - 0.2) return false;
        const xf = xk - sx(t);
        if (xf < -640 || xf > 540) return false;
        for (let i = 0; i < NV; i++) if (Math.abs(xf - pos(i, t)) < 92) return false;
        return true;
      },
    });
  }
  // ----- l'escargot, énorme : on ne voit presque que son pied -----
  escargot(0, GY - EP, {
    s: K,
    anim: (t) => ({ x: sx(t) }),
    flaire: (t) => E(t, tTricheur - 0.2, tTricheur + 0.2),
  });
  // les plis : sous chacun, la bave devient liquide (claire, avec des gouttes qui roulent)
  const WP = 170,
    HPL = 54;
  for (let i = 0; i < NV; i++) {
    const arche = (extraH) => {
      const pts = [];
      for (let k = 0; k <= 20; k++) {
        const u = k / 20;
        pts.push([(u - 0.5) * WP, GY + 2 - (EP + HPL + extraH) * Math.sin(Math.PI * u) ** 0.8]);
      }
      return pts;
    };
    group(
      {
        pivot: [0, GY + 2],
        flow: true,
        anim: (t) => ({ x: sx(t) + pos(i, t), sy: Math.max(0.03, haut(i, t)) }),
      },
      () => {
        // le bord du pied soulevé (rouge comme le tapis pour le premier pli, pendant la comparaison)
        P({ pts: arche(14), fill: CORPS2, stock: "coton", lift: 0, jmp: 0, rim: false });
        if (i === 2)
          P({
            pts: arche(14),
            fill: "#c7503f",
            stock: "coton",
            lift: 0,
            jmp: 0,
            rim: false,
            show: (t) => t < tEt + 0.4,
            extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-raies)" opacity=".7"/>`,
          });
        P({
          pts: arche(0),
          fill: "#e4f7ff",
          stock: "none",
          lift: 0,
          jmp: 0,
          extra: (w, h) => `<rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#bfe8f6"/>`,
        });
        for (let g = 0; g < 4; g++)
          P({
            pts: oval(0, GY - 16, 9 - g, 6, 8),
            smooth: true,
            fill: "#ffffff",
            stock: "none",
            lift: 0,
            jmp: 0,
            flow: true,
            show: (t) => t > tBave - 0.2,
            anim: (t) => {
              const u = modulo(t * 1.6 + g / 4, 1);
              return {
                x: lerp(60, -60, u),
                y: -10 - 26 * Math.sin(Math.PI * u),
                a: Math.sin(Math.PI * u),
              };
            },
          });
      },
    );
  }
  // ----- la souris : elle touche la bave du bout d'un bâton (ça file), puis elle tire sur la queue de l'escargot -----
  const tire = (t) => E(t, tMeme - 0.3, tMeme + 0.1);
  souris(0, GY - EP - 6, {
    s: 1.25,
    bras: (t, d) => (d > 0 ? 80 + 14 * Math.sin(t * 20) * tire(t) : 14 + 66 * tire(t)),
    peur: (t) => t > tMeme,
    show: (t) => t > tBave - 0.6,
    anim: (t) => ({
      x:
        -900 * (1 - E(t, tBave - 0.6, tBave - 0.05)) +
        (t < tMeme - 0.3
          ? X0 - 1010 + 22 * (tBave - C0)
          : sx(t) - 880 + 4 * Math.sin(t * 30) * tire(t)),
      r: -14 * tire(t),
      y: -30 * Math.abs(wob(t, tBave, 3, 5)),
    }),
    more: (q, b) => {
      // son bâton, et le fil de bave qui s'étire au bout
      group(
        {
          pivot: q(60, -120),
          flow: true,
          show: (t) => t < tMeme - 0.3,
          anim: (t) => ({
            r: -20 + 52 * E(t, tBave - 0.1, tBave + 0.2) - 42 * E(t, tQuoi, tQuoi + 0.3),
          }),
        },
        () => {
          P({
            ...b,
            pts: rrect(...q(50, -134), 250, 16, 8, 2),
            fill: "#8a5a2c",
            stock: "kraft",
            lift: 3,
          });
        },
      );
    },
  });
  // le fil de bave collé au bâton
  P({
    pts: rect(0, GY - EP - 196, 8, 196),
    fill: "#bfe8f6",
    stock: "none",
    lift: 0,
    jmp: 0,
    pivot: [0, GY - EP],
    flow: true,
    show: (t) => t > tQuoi && t < tColle0 + 0.4,
    anim: (t) => ({
      x: X0 - 1010 + 22 * (tBave - C0) + 314,
      sy: 0.25 + 0.75 * E(t, tQuoi, tQuoi + 0.3),
      sx: 1 - 0.5 * E(t, tQuoi, tQuoi + 0.3),
    }),
  });
  sfx(tQuoi + 0.05, "glisse", 0.34);
  sfx(tGlisse - 0.1, "glisse", 0.3);
  // les notes de musique : l'escargot sifflote, l'air de rien
  for (let i = 0; i < 3; i++)
    P({
      pts: oval(0, 0, 40, 40, 12),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tTricheur - 0.1,
      free: `<text x="0" y="24" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="${INK}">♪</text>`,
      anim: (t) => {
        const u = modulo((t - tTricheur) * 0.6 + i / 3, 1);
        return {
          x: sx(t) + 860 + 120 * u,
          y: GY - 520 - 260 * u + 30 * Math.sin(u * 9 + i),
          a: Math.sin(Math.PI * u),
          r: 20 * Math.sin(u * 7 + i),
        };
      },
    });
  sfx(tTricheur, "chime", 0.3);
  // ----- les cartes (une seule à la fois) -----
  // le rappel : le tapis et son pli
  carteTxt(1380, 70, 440, 250, "", {
    tin: tChaque - 0.2,
    tout: tEt,
    rot: 3,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<path d="M${W * 0.08} ${H * 0.7}H${W * 0.36}Q${W * 0.5} ${H * 0.1} ${W * 0.64} ${H * 0.7}H${W * 0.92}" stroke="#c7503f" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${W * 0.62} ${H * 0.3}h${W * 0.2}m-22 -16l22 16l-22 16" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  });
  label(130, 90, "UN PLI = UNE VAGUE", { tin: tPli - 0.1, tout: tEt + 0.2, fs: 50 });
  pointInt(1640, 240, { layer: "hud", tin: tBave - 0.1, tout: tColle0 - 0.1 });
  // le pot de colle
  carteTxt(1420, 70, 360, 330, "", {
    tin: tColle0 - 0.15,
    tout: tSous - 0.2,
    rot: 4,
    from: [80, -60, 10],
    dessin: (W, H) =>
      `<rect x="${W * 0.3}" y="${H * 0.3}" width="${W * 0.4}" height="${H * 0.56}" rx="16" fill="#fffdf6" stroke="${INK}" stroke-width="6"/><path d="M${W * 0.4} ${H * 0.3}L${W * 0.5} ${H * 0.08}L${W * 0.6} ${H * 0.3}Z" fill="#e0473a"/><rect x="${W * 0.3}" y="${H * 0.46}" width="${W * 0.4}" height="${H * 0.2}" fill="#7fc4d6"/>`,
  });
  label(130, 90, "ÇA GLISSE", { tin: tGlisse - 0.15, tout: tPartout - 0.1, ink: "#1f7fa8" });
  label(130, 90, "ÇA COLLE", { tin: tColle - 0.15, tout: tIl - 0.2, ink: "#c0392b" });
  // ----- la caméra -----
  const cles = camKeys([
    [C0 - 0.2, { x: X0 - 60, y: 600, z: 1.5 }],
    [tPli, { x: X0 - 20, y: 610, z: 1.6 }, "lin"],
    [tEt + 0.4, { x: X0 + 40, y: 380, z: 0.86 }, "io"],
    [tBave - 0.5, { x: X0 + 120, y: 390, z: 0.9 }, "lin"],
    [tBave, { x: X0 - 500, y: 640, z: 1.5 }, "io"],
    [tColle0, { x: X0 - 470, y: 650, z: 1.56 }, "lin"],
    [tSous - 0.3, { x: X0 - 100, y: 600, z: 1.3 }, "io"],
    [tSous + 0.2, { x: X0, y: 740, z: 2.7 }, "io"],
    [tPartout - 0.2, { x: X0, y: 740, z: 2.7 }, "lin"],
    [tPartout + 0.5, { x: X0 + 440, y: 730, z: 2.0 }, "io"],
    [tColle + 0.6, { x: X0 + 470, y: 730, z: 2.1 }, "lin"],
    [tIl + 0.2, { x: X0 + 260, y: 420, z: 0.8 }, "io"],
    [tMeme, { x: X0 + 280, y: 430, z: 0.84 }, "lin"],
    [tMeme + 0.4, { x: X0 - 330, y: 560, z: 1.3 }, "io"],
    [tTricheur - 0.2, { x: X0 - 300, y: 560, z: 1.34 }, "lin"],
    [tTricheur + 0.3, { x: X0 + 1060, y: 300, z: 1.2 }, "io"],
    [END + 0.3, { x: X0 + 1090, y: 290, z: 1.26 }, "lin"],
  ]);
  // sous la vague : la caméra suit un pli (le troisième) pendant qu'on explique que la bave y devient liquide
  S.cam = (t) => {
    const c = cles(t),
      w =
        t < tEt + 0.5
          ? 1 - E(t, tEt - 0.3, tEt + 0.4)
          : E(t, tSous - 0.1, tSous + 0.4) * (1 - E(t, tPartout - 0.3, tPartout + 0.3));
    if (w <= 0) return c;
    const fx = sx(t) + pos(2, t);
    return { x: lerp(c.x, fx, w), y: c.y, z: c.z };
  };
}
