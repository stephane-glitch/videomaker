/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor D : dans le sang. Les globules rouges sont de petits camions à quatre sièges ; ils chargent l'oxygène
//       au quai (un petit sac des poumons) et le livrent au muscle. Le monoxyde de carbone (masqué) vole les sièges
//       et s'y accroche. À la fin (quelques jours après l'arrêt), il lâche prise et l'oxygène reprend sa place. =====
{
  const S = set(
    "D",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const GZ = COUPE.GAZ,
    tQuoi = cue("d-1", "quoi"),
    IN = COUPE.INVISIBLE,
    tInvisible = cue("d-2", "invisible"),
    tMonoxyde = cue("d-2", "monoxyde"),
    CA = COUPE.CAMIONS,
    tCamions = cue("d-2", "camions"),
    SI = COUPE.SIEGES,
    tOxy = cue("d-2", "oxygène"),
    MU = COUPE.MUSCLE,
    tMuscles = cue("d-2", "muscles"),
    VO = COUPE.VOLE,
    tVole = cue("d-4", "vole"),
    FO = COUPE.FORT,
    tAccroche = cue("d-4", "accroche"),
    tCents = cue("d-4", "cents"),
    RS = COUPE.RESULTAT,
    tPleins = cue("d-4", "pleins"),
    tMoins = cue("d-4", "moins"),
    tLivrer = cue("d-4", "livrer"),
    ES = COUPE.ESCALIER,
    JO = COUPE.JOURS,
    tJours = cue("f-2", "jours"),
    MO = COUPE.MOIS,
    X0 = -3000, // la fumée, vue de près
    ROAD = 780, // le bas du vaisseau : la route
    HAUT = 430, // son plafond
    DOCK = 620, // le quai : sous le petit sac d'air
    MUSC = 2500, // le muscle
    SX = [-128, -62, 4, 70], // les quatre sièges d'un camion
    SEATY = 108, // hauteur d'une bille assise
    R = 26,
    arc = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u)],
    cahot = (x) => -3 * Math.abs(Math.sin(x * 0.02));
  // ---------- les trajets des camions ----------
  const x1 = (t) =>
      kf(t, [
        [CA - 0.3, -300],
        [SI - 0.25, DOCK, "out"],
        [MU - 0.35, DOCK],
        [MU - 0.02, 1500, "in"],
        [MU + 0.9, MUSC, "out"],
        [VO, MUSC],
        [VO + 1, 3800, "in"],
      ]),
    x2 = (t) =>
      t > JO - 1
        ? DOCK
        : kf(t, [
            [CA - 0.3, -1200],
            [SI - 0.25, DOCK - 900, "out"],
            [VO - 0.3, DOCK - 900],
            [VO + 0.9, DOCK, "out"],
            [RS + 0.3, DOCK],
            [RS + 2.2, MUSC, "io"],
          ]),
    x0 = (t) =>
      kf(t, [
        [CA - 0.3, 600],
        [SI - 0.25, 1500, "out"],
        [SI + 0.4, 1500],
        [SI + 2, 3900, "in"],
      ]),
    x3 = (t) => x2(t) - 820;
  // ---------- le fond ----------
  P({
    layer: "sky",
    pts: rect(-5000, -1400, 10000, 3800),
    fill: CORPS,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 7; k++)
    lueur(-400 + k * 620, 60 + 900 * (k % 2), 900, 560, k % 2 ? "#8a4a6a" : "#5a4a9a", {
      layer: "sky",
      a: 0.3,
    });
  lueur(X0, 540, 1500, 900, "#6a5a9a", { layer: "sky", a: 0.4 });
  // ---------- 1. la fumée de près : le goudron, et un gaz qu'on ne voit pas ----------
  bouffee(X0, 540, 420, { n: 9, np: 18, seed: 3, lift: 2, alpha: 0.9 });
  bouffee(X0 + 520, 300, 240, { n: 5, seed: 5, lift: 1, alpha: 0.7 });
  bouffee(X0 - 430, 300, 220, { n: 5, seed: 8, lift: 1, alpha: 0.7 });
  // la goutte de goudron (on la connaît déjà)
  group(
    {
      pivot: [X0 - 560, 760],
      flow: true,
      anim: (t) => ({ sy: 1 + 0.04 * Math.sin(t * 3), r: 3 * Math.sin(t * 1.7) }),
    },
    () => {
      P({
        pts: blob(X0 - 560, 690, 96, 84, 14, 5, 0.1),
        smooth: true,
        fill: GOUD,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w / 2 - 28}" cy="${h / 2 - 12}" r="15" fill="#fff"/><circle cx="${w / 2 + 28}" cy="${h / 2 - 12}" r="15" fill="#fff"/><circle cx="${w / 2 - 23}" cy="${h / 2 - 10}" r="7" fill="${INK}"/><circle cx="${w / 2 + 33}" cy="${h / 2 - 10}" r="7" fill="${INK}"/><path d="M${w / 2 - 22} ${h / 2 + 26}q22 16 44 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      });
    },
  );
  signe(X0 - 60, 250, "?", { tin: tQuoi - 0.2, tout: IN - 0.3 });
  // les billes de gaz : d'abord un simple pointillé, puis on les voit (mauves, avec un masque de voleur)
  const GAZ0 = [
    [X0 - 150, 470],
    [X0 + 90, 380],
    [X0 + 190, 600],
    [X0 - 40, 660],
    [X0 + 330, 450],
  ];
  GAZ0.forEach(([gx, gy], k) => {
    const tv = tMonoxyde - 0.15 + k * 0.09;
    P({
      pts: oval(gx, gy, 62, 62, 20),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [gx, gy],
      flow: true,
      show: (t) => t > tInvisible - 0.5 + k * 0.1 && t < tv,
      free: `<circle cx="${gx}" cy="${gy}" r="54" fill="none" stroke="#fff6e0" stroke-width="6" stroke-dasharray="14 12" stroke-linecap="round"/>`,
      anim: (t) => ({
        r: t * 40,
        s: 1 + 0.06 * Math.sin(t * 6 + k),
        x: 12 * Math.sin(t * 1.3 + k),
        y: 10 * Math.sin(t * 1.7 + k * 2),
      }),
    });
    bille(gx, gy, 56, COGAZ, {
      masque: true,
      lift: 5,
      show: (t) => t >= tv && t < CA + 0.2,
      anim: (t) => ({
        s: 1 + 0.5 * Math.max(0, wob(t, tv, 3, 7)),
        x: 12 * Math.sin(t * 1.3 + k),
        y: 10 * Math.sin(t * 1.7 + k * 2),
        r: 6 * Math.sin(t * 2 + k),
      }),
    });
    sfx(tv, "pop", 0.22);
  });
  carte(960, 950, "le monoxyde de carbone", {
    layer: "hud",
    fs: 66,
    res: 1,
    tin: tMonoxyde - 0.1,
    tout: CA,
    from: [0, 90, -5],
  });
  // ---------- 2. le vaisseau : une route dans le sang ----------
  P({
    pts: rect(-2000, HAUT - 6, 7000, ROAD - HAUT + 12, 2, 1),
    fill: "#f3cdb4",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.6,
  });
  // de petites choses qui flottent dans le sang
  for (let k = 0; k < 22; k++) {
    const y = HAUT + 40 + 250 * rnd(k * 3);
    P({
      pts: oval(0, y, 9 + 8 * rnd(k), 7 + 5 * rnd(k * 5), 8),
      smooth: true,
      fill: k % 3 ? "#f8e2c8" : "#eab69c",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      flow: true,
      anim: (t) => ({
        x: -1500 + ((k * 290 + t * (50 + 40 * rnd(k * 7))) % 6000),
        y: 12 * Math.sin(t * 1.4 + k),
      }),
    });
  }
  // le plafond et la route
  P({
    pts: rect(-2000, HAUT - 50, 7000, 52, 3, 2),
    fill: SANG2,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.8,
  });
  P({
    pts: rect(-2000, ROAD, 7000, 64, 5, 2),
    fill: SANG2,
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 0.8,
  });
  for (let k = 0; k < 38; k++)
    P({
      pts: rrect(-1800 + k * 170, ROAD + 24, 90, 12, 5, 2),
      fill: "#f6c9c0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
    });
  // sous la route : la chair
  P({
    pts: rect(-2000, ROAD + 60, 7000, 700, 6, 2),
    fill: ROSE2,
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 0.6,
    over: (w, h) =>
      Array.from(
        { length: 60 },
        (_, i) =>
          `<rect x="${f1(i * 118 + 8)}" y="16" width="104" height="130" rx="26" fill="${ROSE}" opacity=".6"/>`,
      ).join(""),
  });
  // ---------- le quai : un petit sac d'air des poumons, posé sur le vaisseau ----------
  P({
    pts: blob(DOCK, 150, 470, 360, 18, 4, 0.06),
    smooth: true,
    fill: ROSE2,
    stock: "sugar",
    lift: 3,
    jmp: 0,
  });
  P({
    pts: blob(DOCK, 160, 420, 316, 18, 4, 0.06),
    smooth: true,
    fill: "#d3ecff",
    stock: "coton",
    lift: 0,
    jmp: 0,
  });
  // la fumée entre dans le sac
  for (let k = 0; k < 3; k++)
    bouffee(DOCK - 200 + k * 200, 20 + 50 * (k % 2), 150, {
      seed: k + 11,
      n: 4,
      lift: 1,
      alpha: 0.8,
      show: (t) => t > VO - 0.3 && t < ES + 0.5,
      anim: (t) => ({
        y: -500 * (1 - E(t, VO + 0.3, tVole - 0.6 + k * 0.1)) + 14 * Math.sin(t * 1.2 + k),
        x: 20 * Math.sin(t * 0.8 + k * 2),
      }),
    });
  // ---------- le muscle (il attend sa livraison) ----------
  const MY = 196, // le milieu du muscle
    t1Livre = Math.max(MU + 1.0, tMuscles - 0.1),
    t2Livre = Math.max(RS + 2.4, tLivrer - 0.4),
    content = (t) => t > t1Livre + 0.3 && t < VO,
    triste = (t) => t > tMoins - 0.2 && t < JO - 2;
  group(
    {
      pivot: [MUSC, MY + 190],
      flow: true,
      anim: (t) => ({
        sy:
          1 +
          0.06 * Math.max(0, wob(t, t1Livre + 0.3, 4, 5)) +
          (content(t) ? 0.03 * Math.sin(t * 6) : 0) -
          (triste(t) ? 0.07 * E(t, tMoins - 0.2, tMoins + 0.6) : 0),
        sx: 1 + (content(t) ? 0.03 * Math.sin(t * 6 + 1.5) : 0),
      }),
    },
    () => {
      // les tendons, puis le fuseau et ses fibres
      for (const d of [-1, 1])
        P({
          pts: rrect(MUSC + d * 470 - 80, MY - 24, 160, 48, 20, 2),
          fill: "#f4e6d2",
          stock: "sugar",
          lift: 2,
          jmp: 0,
        });
      const fus = (x) => 34 + 156 * Math.cos((Math.PI * x) / 900) ** 0.8,
        haut = [],
        bas = [];
      for (let i = 0; i <= 24; i++) {
        const x = -420 + 35 * i;
        haut.push([MUSC + x, MY - fus(x)]);
        bas.unshift([MUSC + x, MY + fus(x)]);
      }
      P({
        pts: [...haut, ...bas],
        smooth: true,
        fill: "#c2493f",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          [-2, -1, 0, 1, 2]
            .map(
              (j) =>
                `<path d="M${w * 0.03} ${h / 2}Q${w / 2} ${h / 2 + j * h * 0.44} ${w * 0.97} ${h / 2}" stroke="#9e372f" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`,
            )
            .join(""),
      });
      // les yeux
      P({
        pts: rect(MUSC - 110, 110, 220, 90),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        free: `<circle cx="${MUSC - 60}" cy="150" r="30" fill="#fff"/><circle cx="${MUSC + 60}" cy="150" r="30" fill="#fff"/>`,
      });
      for (const d of [-1, 1])
        P({
          pts: oval(MUSC + d * 60, 152, 14, 14, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          flow: true,
          // il regarde arriver le camion
          anim: (t) => ({
            x: t < VO ? clamp((x1(t) - MUSC) / 60, -12, 8) : clamp((x2(t) - MUSC) / 60, -12, 8),
            y: 8,
          }),
        });
      // la bouche : il attend / il est content / il est déçu
      const bouche = (d, show) =>
        P({
          pts: rect(MUSC - 80, 200, 160, 80),
          fill: "none",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          show,
          free: d,
        });
      bouche(
        `<path d="M${MUSC - 34} 240h68" stroke="#fff6e0" stroke-width="10" stroke-linecap="round"/>`,
        (t) => !content(t) && !triste(t),
      );
      bouche(
        `<path d="M${MUSC - 50} 222q50 62 100 0z" fill="#7a1f2a" stroke="#fff6e0" stroke-width="8" stroke-linejoin="round"/>`,
        content,
      );
      bouche(
        `<path d="M${MUSC - 44} 258q44 -40 88 0" stroke="#fff6e0" stroke-width="10" fill="none" stroke-linecap="round"/>`,
        triste,
      );
    },
  );
  // ---------- les camions ----------
  // xf(t) = où il est ; o.charge(y) = des passagers fixes ; o.show
  function camion(xf, o = {}) {
    const y = ROAD;
    return group(
      { pivot: [0, y], flow: true, show: o.show, anim: (t) => ({ x: xf(t), y: cahot(xf(t)) }) },
      () => {
        // les sièges (réservés à l'oxygène : un petit rond bleu sur le dossier)
        for (const sx of SX) {
          P({
            pts: rrect(sx - 30, y - 150, 14, 80, 6, 2),
            fill: "#ffe9e0",
            stock: "none",
            lift: 2,
            jmp: 0,
            over: (w, h) => `<circle cx="${w / 2}" cy="12" r="5" fill="${OXY}"/>`,
          });
          P({
            pts: rrect(sx - 30, y - 88, 60, 16, 7, 2),
            fill: "#ffe9e0",
            stock: "none",
            lift: 2,
            jmp: 0,
          });
        }
        // le plateau et la cabine
        P({
          pts: rrect(-176, y - 76, 304, 38, 14, 2),
          fill: SANG,
          stock: "sugar",
          lift: 3,
          jmp: 0,
        });
        P({
          pts: rrect(112, y - 184, 124, 146, 38, 3),
          fill: SANG,
          stock: "sugar",
          lift: 4,
          jmp: 0,
          over: (w, h) =>
            `<rect x="${w * 0.3}" y="${h * 0.14}" width="${w * 0.56}" height="${h * 0.4}" rx="16" fill="#ffe9e0"/>` +
            `<circle cx="${w * 0.5}" cy="${h * 0.34}" r="9" fill="${INK}"/><circle cx="${w * 0.74}" cy="${h * 0.34}" r="9" fill="${INK}"/>` +
            `<path d="M${w * 0.5} ${h * 0.7}q${w * 0.16} ${h * 0.1} ${w * 0.32} 0" stroke="#7a1f2a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
        });
        if (o.charge) o.charge(y);
        // les roues : des globules (un disque creusé au milieu)
        for (const dx of [-112, 160])
          P({
            pts: oval(dx, y - 31, 32, 31, 18),
            smooth: true,
            fill: SANG2,
            stock: "sugar",
            lift: 4,
            jmp: 0,
            pivot: [dx, y - 31],
            flow: true,
            anim: (t) => ({ r: xf(t) * 1.8 }),
            over: (w, h) =>
              `<ellipse cx="${w / 2}" cy="${h / 2}" rx="15" ry="14" fill="#8f2620"/><circle cx="${w / 2 + 9}" cy="${h / 2 - 6}" r="4" fill="#e8776c"/>`,
          });
      },
    );
  }
  const passagers = (col, masque) => (y) =>
    SX.forEach((sx, k) =>
      bille(sx + 2, y - SEATY, R, col, {
        masque,
        lift: 3,
        anim: (t) => ({ r: 5 * Math.sin(t * 2 + k) }),
      }),
    );
  camion(x0, { charge: passagers(OXY, false), show: (t) => t < MU });
  camion(x3, { charge: passagers(COGAZ, true), show: (t) => t >= RS && t < JO - 2 });
  camion(x1, { show: (t) => t < VO + 1 });
  camion(x2);
  for (const t of [SI - 0.25, MU + 0.9, VO + 0.9, RS + 2.2]) sfx(t - 0.45, "souffle", 0.16);
  // le petit moteur des camions, quand ils roulent
  sfx(CA - 0.1, "moteur", 0.14);
  sfx(MU - 0.3, "moteur", 0.14);
  sfx(RS + 0.3, "moteur", 0.14);
  // ---------- les billes d'oxygène ----------
  const siege = (xf, k, t) => [xf(t) + SX[k] + 2, ROAD - SEATY + cahot(xf(t))],
    quai = (k, t) => [DOCK - 150 + k * 100, 250 + 30 * (k % 2) + 12 * Math.sin(t * 2.2 + k * 1.3)];
  // le premier groupe : il monte dans le camion 1 et se fait livrer au muscle
  for (let k = 0; k < 4; k++) {
    const tk = tOxy - 0.7 + k * 0.2,
      uk = t1Livre + k * 0.16,
      chez = [MUSC - 150 + k * 100, 322 + 16 * (k % 2)];
    bille(0, 0, R, OXY, {
      lift: 5,
      show: (t) => t < VO,
      visage: (t) => (t > uk && t < uk + 0.45 ? 1 : 0),
      anim: (t) => {
        const p =
          t < tk
            ? quai(k, t)
            : t < tk + 0.4
              ? arc(quai(k, tk), siege(x1, k, t), lin(t, tk, tk + 0.4), 60)
              : t < uk
                ? siege(x1, k, t)
                : t < uk + 0.45
                  ? arc(siege(x1, k, t), chez, lin(t, uk, uk + 0.45), 120)
                  : chez;
        return {
          x: p[0],
          y: p[1],
          sy: 1 - 0.2 * Math.max(0, wob(t, tk + 0.4, 3, 7)),
          s: t > uk + 0.45 ? 1 - 0.25 * E(t, uk + 0.45, uk + 0.9) : 1,
        };
      },
    });
    sfx(tk + 0.4, "pop", 0.18);
    sfx(uk + 0.4, "goutte", 0.2);
  }
  // le deuxième groupe : il attend au quai… et se fait voler ses sièges
  const tTire = FO + 0.25,
    // elle prend son élan et lui rentre dedans, trois fois : 0 = en arrière, 1 = au contact
    tirage = (t) => (t > tTire && t < RS ? Math.abs(Math.sin((t - tTire) * 3.6)) ** 3 : 0),
    // quelques jours après l'arrêt : le gaz lâche les sièges un par un
    lache = (k) => tJours - 0.5 + k * 0.5;
  for (let k = 0; k < 4; k++) {
    // (tout se joue avant la coupe sur « il s'accroche » : personne n'est en l'air au changement de plan)
    const essai =
      tVole + 0.28 + (k === 3 ? 0 : 0.1 + k * 0.08) - Math.max(0, tVole + 0.54 - (FO - 0.75));
    bille(0, 0, R, OXY, {
      lift: 6,
      show: (t) => (t > VO - 0.5 && t < ES + 0.5) || t > JO - 1,
      visage: (t) => (t > JO - 1 ? 0 : k === 3 ? 0 : t < essai ? 0 : t < FO ? 1 : 2),
      anim: (t) => {
        let p;
        if (t > JO - 1) {
          // elle reprend sa place
          const r = lache(k) + 0.9;
          p =
            k === 3
              ? siege(x2, 3, t)
              : t < r
                ? quai(k, t)
                : t < r + 0.4
                  ? arc(quai(k, r), siege(x2, k, t), lin(t, r, r + 0.4), 60)
                  : siege(x2, k, t);
          return { x: p[0], y: p[1], sy: k < 3 ? 1 - 0.2 * Math.max(0, wob(t, r + 0.4, 3, 7)) : 1 };
        }
        if (k === 3) {
          // la seule qui trouve un siège ; elle sera la seule livrée
          p =
            t < essai
              ? quai(k, t)
              : t < essai + 0.4
                ? arc(quai(k, essai), siege(x2, 3, t), lin(t, essai, essai + 0.4), 60)
                : siege(x2, 3, t);
          if (t > t2Livre)
            p =
              t < t2Livre + 0.45
                ? arc(siege(x2, 3, t), [MUSC, 326], lin(t, t2Livre, t2Livre + 0.45), 120)
                : [MUSC, 326];
          return { x: p[0], y: p[1], s: t > t2Livre + 0.45 ? 0.8 : 1 };
        }
        // les autres sautent, trouvent la place prise et rebondissent
        const h = quai(k, t),
          u = lin(t, essai, essai + 0.6),
          saut = t > essai && t < essai + 0.6 ? Math.sin(Math.PI * u) : 0;
        p = [lerp(h[0], DOCK + SX[k] + 2, saut * 0.9), lerp(h[1], ROAD - SEATY - 2 * R, saut)];
        // la première essaie de déloger le voleur : elle prend son élan, elle pousse… rien à faire
        if (k === 0 && t > FO - 0.02 && t < RS)
          p = [DOCK + SX[0] + 2 - 2 * R - 64 + 62 * tirage(t), ROAD - SEATY - 6];
        return {
          x: p[0],
          y: p[1],
          sx: k === 0 && t > FO && t < RS ? 1 - 0.14 * tirage(t) ** 4 : 1,
        };
      },
    });
    if (k < 3) sfx(essai + 0.3, "poc", 0.2);
  }
  // ---------- le monoxyde de carbone : trois voleurs masqués ----------
  for (let k = 0; k < 3; k++) {
    const vient = tVole - 0.9 + k * 0.12,
      saute = tVole - 0.05 + k * 0.09,
      guet = (t) => [DOCK - 100 + k * 100, 120 + 40 * (k % 2) + 10 * Math.sin(t * 2.6 + k)];
    bille(0, 0, R, COGAZ, {
      masque: true,
      lift: 6,
      show: (t) => (t > vient && t < ES + 0.5) || (t > JO - 1 && t < lache(k) + 1.5),
      visage: (t) => (t > JO - 1 && t > lache(k) ? 3 : 0),
      anim: (t) => {
        if (t > JO - 1) {
          // il lâche prise et repart par où il est venu
          const l = lache(k),
            u = E(t, l, l + 1.4),
            s = siege(x2, k, t);
          return {
            x: s[0] + 60 * u * Math.sin(u * 5 + k) + (DOCK - 60 + k * 60 - s[0]) * u,
            y: lerp(s[1], -260, u),
            a: 1 - E(t, l + 0.9, l + 1.4),
            r: 200 * u,
          };
        }
        const p =
          t < saute
            ? [guet(t)[0], guet(t)[1] - 500 * (1 - E(t, vient, vient + 0.5))]
            : t < saute + 0.25
              ? arc(guet(saute), siege(x2, k, t), lin(t, saute, saute + 0.25), 30)
              : siege(x2, k, t);
        // on a beau le pousser : il s'écrase à peine et ne lâche pas
        const tir = k === 0 ? tirage(t) ** 4 : 0;
        return {
          x: p[0] + 3 * tir,
          y: p[1],
          sy: 1 + 0.05 * tir - 0.2 * Math.max(0, wob(t, saute + 0.25, 3, 7)),
          sx: 1 - 0.1 * tir,
          r: 4 * tir,
        };
      },
    });
    sfx(saute + 0.25, "poc", 0.24);
  }
  // ses deux mains agrippées au dossier du siège
  for (const d of [0, 1])
    P({
      pts: oval(DOCK + SX[0] - 26, ROAD - 126 + d * 20, 9, 7, 10),
      smooth: true,
      fill: COGAZ,
      stock: "none",
      lift: 2,
      jmp: 0,
      show: (t) => t > FO - 0.02 && t < RS,
    });
  // les éclats du choc
  for (let k = 0; k < 3; k++) {
    const tc = tTire + (Math.PI / 3.6) * (k + 0.5);
    burst(DOCK + SX[0] - R - 2, ROAD - SEATY - R - 16, 20, {
      tin: tc - 0.04,
      tout: tc + 0.2,
      fill: "#fff6e0",
      n: 8,
    });
    sfx(tc - 0.02, "poc", 0.3);
  }
  sfx(tVole - 0.1, "whoosh", 0.24);
  // ---------- « deux cents fois plus fort » ----------
  const n200 = (t) => Math.round(200 * E(t, tCents - 0.35, tCents + 0.45));
  P({
    layer: "hud",
    pts: rrect(1290, 56, 520, 196, 28, 3),
    fill: "#5b4a8a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: tCents - 0.45,
    tout: RS,
    from: [90, 0, 5],
    over: (w, h) =>
      `<text x="${w * 0.14}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="#fff6e0">×</text>`,
  });
  compteur(1290 + 150, 86, 3, n200, {
    layer: "hud",
    w: 96,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: tCents - 0.4, tout: RS, res: 1 },
  });
  sfx(tCents - 0.35, "compteur", 0.2);
  // ---------- quelques jours après l'arrêt ----------
  pageCal(330, 200, "quelques jours", { tin: JO + 0.1, tout: MO, fs: 54 });
  for (let k = 0; k < 3; k++) sfx(lache(k) + 1.3, "pop", 0.18);
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // qu'y a-t-il d'autre dans cette fumée ?
      [GZ - 0.3, { x: X0 - 360, y: 640, z: 1.5 }],
      [tQuoi, { x: X0 - 40, y: 520, z: 1.14 }, "io"],
      [IN - 0.02, { x: X0, y: 520, z: 1.2 }, "lin"],
      // un gaz invisible
      [IN, { x: X0 + 60, y: 500, z: 1.7 }, "hold"],
      [CA - 0.02, { x: X0 + 80, y: 510, z: 1.9 }, "lin"],
      // les camions
      [CA, { x: 700, y: 560, z: 0.8 }, "hold"],
      [SI - 0.02, { x: 900, y: 580, z: 0.9 }, "lin"],
      // les sièges
      [SI, { x: DOCK - 20, y: 540, z: 1.55 }, "hold"],
      [MU - 0.02, { x: DOCK, y: 560, z: 1.7 }, "lin"],
      // la livraison au muscle
      [MU, { x: MUSC - 480, y: 520, z: 1.1 }, "hold"],
      [MU + 0.9, { x: MUSC - 40, y: 470, z: 1.25 }, "out"],
      [VO - 0.02, { x: MUSC, y: 440, z: 1.36 }, "lin"],
      // et le gaz ?
      [VO, { x: DOCK - 40, y: 400, z: 1.12 }, "hold"],
      [tVole - 0.2, { x: DOCK, y: 470, z: 1.24 }, "io"],
      [FO - 0.02, { x: DOCK, y: 540, z: 1.36 }, "lin"],
      // il s'accroche
      [FO, { x: DOCK + SX[1] - 60, y: ROAD - 150, z: 2.5 }, "hold"],
      [RS - 0.02, { x: DOCK + SX[1] - 70, y: ROAD - 156, z: 2.7 }, "lin"],
      // des camions pleins, moins d'oxygène à livrer
      [RS, { x: DOCK + 100, y: 540, z: 1.0 }, "hold"],
      [RS + 0.3, { x: DOCK + 100, y: 540, z: 1.0 }],
      [RS + 2.2, { x: MUSC - 80, y: 480, z: 1.16 }, "io"],
      [ES + 0.3, { x: MUSC - 60, y: 460, z: 1.26 }, "lin"],
    ]),
    cam2 = camKeys([
      [JO - 0.3, { x: DOCK + 30, y: 470, z: 1.18 }],
      [MO + 0.3, { x: DOCK + 10, y: 500, z: 1.36 }, "lin"],
    ]);
  S.cam = (t) => (t > JO - 0.5 ? cam2(t) : cam1(t));
}
