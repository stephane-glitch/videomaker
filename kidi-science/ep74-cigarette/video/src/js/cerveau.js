/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor N : la nicotine. 1. Elle monte des poumons au cerveau en dix secondes (un chrono).
//       2. Entre deux neurones : les clés et les serrures (rappel de l'épisode 72) ; la nicotine est une fausse clé,
//       le cerveau fabrique des serrures en plus, et quand elle manque, elles réclament. =====
{
  const S = set(
    "N",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const N0 = COUPE.NICOTINE,
    tNicotine = cue("e-2", "nicotine"),
    tMonte = cue("e-2", "monte"),
    tDix = cue("e-2", "dix"),
    CL = COUPE.CLES,
    tCles = cue("e-2", "clés"),
    tSerrures = cue("e-2", "serrures"),
    tMessagers = cue("e-3", "messagers"),
    tEmboitent = cue("e-3", "emboîtent"),
    FA = COUPE.FAUSSE,
    tFausse = cue("e-4", "fausse"),
    tOuvre = cue("e-4", "ouvre"),
    tAgreable = cue("e-4", "agréable"),
    HA = COUPE.HABITUE,
    tFabrique = cue("e-4", "fabrique"),
    MQ = COUPE.MANQUE,
    tManque = cue("e-4", "manque"),
    tReclame = cue("e-4", "réclame"),
    DO = COUPE.DONC,
    BRAIN = "#f2a6b8",
    BRAIN2 = "#d87a94",
    VERT2 = "#6f9a1e";
  // ---------- le fond ----------
  P({
    layer: "sky",
    pts: rect(-2000, -1400, 10000, 4400),
    fill: CORPS,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 6; k++)
    lueur(400 + (k % 2) * 1100, -100 + k * 340, 900, 560, k % 2 ? "#8a4a6a" : "#5a4a9a", {
      layer: "sky",
      a: 0.3,
    });
  // =====================================================================================
  // 1. LE VOYAGE : des poumons au cerveau
  // =====================================================================================
  const CX = 960,
    // le chemin du sang : du poumon au cerveau, par le cou
    VOIE = curve(
      [
        [CX + 150, 1420],
        [CX + 60, 1240],
        [CX + 10, 1040],
        [CX, 800],
        [CX, 600],
        [CX - 20, 470],
      ],
      8,
    ),
    tPart = tMonte - 0.35,
    tArrive = Math.min(CL - 0.35, tDix + 0.45),
    monte = (t) => E(t, tPart, tArrive);
  // la silhouette : la tête, le cou, les épaules
  {
    const sil = [];
    // la tête (un cercle, ouvert en bas pour le cou)
    for (let i = 0; i <= 26; i++) {
      const a = ((118 + (304 * i) / 26) * Math.PI) / 180;
      sil.push([CX + 430 * Math.cos(a), 250 + 410 * Math.sin(a)]);
    }
    // le cou, l'épaule droite, le bas, l'épaule gauche
    sil.push(
      [CX + 190, 760],
      [CX + 230, 880],
      [CX + 470, 960],
      [CX + 650, 1120],
      [CX + 690, 1500],
      [CX + 690, 2300],
    );
    sil.push(
      [CX - 690, 2300],
      [CX - 690, 1500],
      [CX - 650, 1120],
      [CX - 470, 960],
      [CX - 230, 880],
      [CX - 190, 760],
    );
    P({ pts: sil, smooth: true, fill: "#4c3f66", stock: "sugar", lift: 2, jmp: 0, res: 0.8 });
  }
  // les poumons
  for (const d of [-1, 1])
    P({
      pts: blob(CX + d * 210, 1400, 180, 260, 14, d + 3, 0.08),
      smooth: true,
      fill: ROSE,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [CX + d * 210, 1400],
      flow: true,
      anim: (t) => ({ s: 1 + 0.025 * Math.sin(t * 1.8) }),
    });
  // la fumée dans les poumons
  for (const d of [-1, 1])
    bouffee(CX + d * 210, 1420, 130, { seed: d + 4, n: 4, lift: 1, alpha: 0.8 });
  // le vaisseau
  P({ pts: strip(VOIE, 64, 64), fill: SANG2, stock: "sugar", lift: 3, jmp: 0, join: "round" });
  P({ pts: strip(VOIE, 40, 40), fill: SANG, stock: "none", lift: 0, jmp: 0, rim: false, shade: 0 });
  // le cerveau
  group(
    {
      pivot: [CX, 300],
      flow: true,
      anim: (t) => ({
        s: 1 + 0.07 * Math.max(0, wob(t, tArrive, 3.5, 5)),
        r: 1.5 * Math.sin(t * 1.4),
      }),
    },
    () => {
      P({
        pts: blob(CX, 240, 320, 240, 16, 4, 0.1),
        smooth: true,
        fill: BRAIN,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.14} ${h * 0.3}q${w * 0.1} ${h * 0.12} ${w * 0.2} 0t${w * 0.2} 0t${w * 0.2} 0M${w * 0.1} ${h * 0.74}q${w * 0.1} ${-h * 0.12} ${w * 0.2} 0t${w * 0.2} 0t${w * 0.2} 0t${w * 0.2} 0M${w * 0.5} ${h * 0.06}v${h * 0.16}" stroke="${BRAIN2}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
      });
      // ses yeux (ils s'écarquillent quand la nicotine arrive), sa bouche
      for (const d of [-1, 1]) {
        P({
          pts: oval(CX + d * 70, 240, 34, 34, 14),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          pivot: [CX + d * 70, 240],
          flow: true,
          anim: (t) => ({ s: 1 + 0.3 * E(t, tArrive - 0.1, tArrive + 0.15) }),
        });
        P({
          pts: oval(CX + d * 70, 244, 15, 15, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          flow: true,
          anim: (t) => ({ y: t < tArrive ? 10 : -2, x: 3 * Math.sin(t * 1.2) }),
        });
      }
      P({
        pts: rect(CX - 50, 300, 100, 60),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        show: (t) => t < tArrive,
        free: `<path d="M${CX - 26} 326q26 18 52 0" stroke="#7a1f2a" stroke-width="9" fill="none" stroke-linecap="round"/>`,
      });
      P({
        pts: rect(CX - 50, 300, 100, 60),
        fill: "none",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        show: (t) => t >= tArrive,
        free: `<ellipse cx="${CX}" cy="330" rx="17" ry="21" fill="#7a1f2a"/>`,
      });
    },
  );
  // la nicotine : cinq billes vertes, cachées dans la fumée, qui filent vers le haut
  for (let k = 0; k < 5; k++) {
    const depart = [CX + 210 - 60 + (k % 3) * 60, 1400 - 50 + 60 * (k % 2)],
      chez = [CX - 200 + k * 100, 96 + 44 * (k % 2)],
      tv = tNicotine - 0.2 + k * 0.08;
    bille(0, 0, 30, NICO, {
      lift: 6,
      show: (t) => t > tv && t < CL,
      anim: (t) => {
        const u = clamp(monte(t) * 1.25 - k * 0.06),
          v = clamp((monte(t) * 1.25 - k * 0.06 - 0.82) / 0.18),
          a = E(t, tv + 0.3, tPart + k * 0.05), // elle rejoint le vaisseau
          p = along(VOIE, clamp(u / 0.82)),
          x = lerp(lerp(depart[0], VOIE[0][0], a), lerp(p[0], chez[0], v), u > 0 ? 1 : 0),
          y = lerp(lerp(depart[1], VOIE[0][1], a), lerp(p[1], chez[1], v), u > 0 ? 1 : 0);
        return {
          x: x + 6 * Math.sin(t * 9 + k),
          y,
          s: 1 + 0.5 * Math.max(0, wob(t, tv, 3, 7)),
          r: 10 * Math.sin(t * 5 + k),
        };
      },
    });
    sfx(tv, "pop", 0.2);
  }
  sfx(tPart, "whoosh", 0.22);
  sfx(tArrive, "chime", 0.26);
  carte(960, 950, "la nicotine", {
    layer: "hud",
    fs: 78,
    res: 1,
    tin: tNicotine - 0.1,
    tout: tPart - 0.1,
    from: [0, 90, -5],
  });
  // le chrono : dix secondes
  const secondes = (t) => Math.round(10 * lin(t, tPart, tArrive));
  P({
    layer: "hud",
    pts: rrect(1370, 60, 430, 196, 28, 3),
    fill: "#3f6a3a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: tPart - 0.1,
    tout: CL,
    from: [90, 0, 5],
    over: (w, h) =>
      `<text x="${w * 0.8}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="#fff6e0">s</text>`,
  });
  compteur(1400, 90, 2, secondes, {
    layer: "hud",
    w: 96,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: tPart - 0.05, tout: CL, res: 1 },
  });
  sfx(tPart, "tic", 0.3);
  sfx(tPart + (tArrive - tPart) / 2, "tic", 0.3);
  // =====================================================================================
  // 2. ENTRE DEUX NEURONES : les clés et les serrures
  // =====================================================================================
  const X2 = 5000,
    BORD = X2 - 400, // le bord du neurone qui envoie
    FACE = X2 + 330, // le bord du neurone qui reçoit
    LW = 60,
    LH = 62,
    SY = [260, 400, 540, 680], // les quatre serrures de départ
    SY2 = [190, 330, 470, 610, 750], // celles que le cerveau fabrique en plus
    pDock = (j) => [tCles, tSerrures, tMessagers, tEmboitent][j] + 0.12, // les vraies clés
    gDock = (j) => tOuvre + j * 0.3, // les fausses
    gPart = (j) => tManque - 0.35 + j * 0.1,
    tNeuve = (i) => tFabrique - 0.15 + i * 0.2,
    allumee = (j, t) => (t > pDock(j) + 0.3 && t < FA) || (t > gDock(j) + 0.3 && t < gPart(j)),
    reclame = (t) => (t > tReclame - 0.5 && t < DO + 0.5 ? 1 : 0),
    plaisir = (t) => t > gDock(0) + 0.3 && t < gPart(0);
  lueur(X2, 500, 1100, 800, "#6a5aa8", { layer: "sky", a: 0.45 });
  // le neurone qui envoie (à gauche) et ses petits sacs de messagers
  P({
    pts: rrect(X2 - 1900, 90, 1500, 820, 300, 12),
    fill: "#f3c3a2",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    res: 0.8,
  });
  [
    [BORD - 150, 330],
    [BORD - 260, 520],
    [BORD - 140, 700],
  ].forEach(([x, y], k) =>
    P({
      pts: oval(x, y, 64, 64, 16),
      smooth: true,
      fill: "#ffe2b0",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ x: 8 * Math.sin(t * 1.3 + k), y: 8 * Math.sin(t * 1.7 + k * 2) }),
      over: (w, h) =>
        [0, 1, 2, 3]
          .map(
            (i) =>
              `<circle cx="${f1(w / 2 + 22 * Math.cos(i * 1.6))}" cy="${f1(h / 2 + 22 * Math.sin(i * 1.6))}" r="11" fill="#ff8fb0"/>`,
          )
          .join(""),
    }),
  );
  // le neurone qui reçoit (à droite), avec un visage
  group(
    {
      pivot: [FACE + 700, 500],
      flow: true,
      anim: (t) => ({
        x: 5 * reclame(t) * Math.sin(t * 38),
        s: 1 + 0.02 * Math.sin(t * 5) * (plaisir(t) ? 1 : 0),
      }),
    },
    () => {
      P({
        pts: rrect(FACE, 70, 1700, 860, 280, 12),
        fill: BRAIN,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        res: 0.8,
      });
      for (const d of [-1, 1]) {
        P({
          pts: oval(FACE + 330 + d * 64, 440, 36, 36, 14),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
        });
        P({
          pts: oval(FACE + 330 + d * 64, 444, 16, 16, 10),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          flow: true,
          anim: (t) => ({ x: -10 + 3 * Math.sin(t * 1.1), y: 2 * Math.sin(t * 0.9) }),
        });
        // les joues qui rosissent
        P({
          pts: oval(FACE + 330 + d * 130, 520, 34, 22, 12),
          smooth: true,
          fill: "#ff8fa6",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          alpha: 0.7,
          show: plaisir,
        });
        // les sourcils froncés quand il réclame
        P({
          pts: rect(FACE + 330 + d * 64 - 40, 380, 80, 30),
          fill: "none",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
          show: (t) => !!reclame(t),
          free: `<path d="M${FACE + 330 + d * 100} 384L${FACE + 330 + d * 28} 406" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`,
        });
      }
      const bouche = (d, show) =>
        P({
          pts: rect(FACE + 250, 520, 160, 90),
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
        `<path d="M${FACE + 300} 552q30 18 60 0" stroke="#7a1f2a" stroke-width="10" fill="none" stroke-linecap="round"/>`,
        (t) => !plaisir(t) && !reclame(t),
      );
      bouche(`<path d="M${FACE + 280} 540q50 66 100 0z" fill="#7a1f2a"/>`, plaisir);
      bouche(
        `<ellipse cx="${FACE + 330}" cy="566" rx="34" ry="28" fill="#7a1f2a"/>`,
        (t) => !!reclame(t),
      );
    },
  );
  // une serrure : sombre, ou allumée quand une clé tourne dedans ; quand la nicotine manque, elle tremble
  const serrure = (y, etat, o = {}) =>
    group(
      {
        pivot: [FACE + LW / 2 - 6, y],
        flow: true,
        show: o.show,
        anim: (t) => ({
          s:
            (o.t0 != null ? 1 + 0.5 * Math.max(0, wob(t, o.t0, 3.5, 6)) : 1) +
            0.25 * Math.max(0, wob(t, o.tOn ? o.tOn(t) : -9, 4, 7)),
          x: 6 * reclame(t) * Math.sin(t * 44 + y),
          r: 5 * reclame(t) * Math.sin(t * 31 + y),
        }),
      },
      () => {
        for (const on of [0, 1])
          P({
            pts: rrect(FACE - 6, y - LH / 2, LW, LH, 12, 3),
            fill: on ? JAUNE : "#b9607a",
            stock: "sugar",
            lift: 2,
            jmp: 0,
            show: (t) => !!etat(t) === !!on,
            over: (w, h) =>
              `<circle cx="${w * 0.42}" cy="${h * 0.4}" r="9" fill="${INK}"/><path d="M${w * 0.42} ${h * 0.4}l-7 19h14Z" fill="${INK}"/>`,
          });
      },
    );
  SY.forEach((y, j) => {
    serrure(y, (t) => allumee(j, t), { tOn: (t) => (t < FA ? pDock(j) + 0.3 : gDock(j) + 0.3) });
    lueur(FACE + 24, y, 110, 110, "#fff09a", {
      a: 0.9,
      flow: true,
      show: (t) => allumee(j, t),
      anim: (t) => ({ s: 0.7 + 0.4 * Math.abs(Math.sin(t * 7 + j)) }),
    });
    sfx(pDock(j) + 0.3, "tic", 0.34);
    sfx(gDock(j) + 0.3, "tic", 0.34);
  });
  SY2.forEach((y, i) => {
    serrure(y, () => false, { show: (t) => t > tNeuve(i), t0: tNeuve(i) });
    sfx(tNeuve(i), "pop", 0.26);
  });
  // une clé : l'anneau à gauche, la tige, le panneton à droite. La fausse est verte, et son panneton n'est pas le même.
  const cle = (fausse, o) =>
    P({
      pts: rect(-48, -24, 96, 48),
      fill: "none",
      stock: "none",
      lift: 3,
      shadow: true,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: o.show,
      anim: o.anim,
      free: fausse
        ? `<circle cx="-27" cy="0" r="17" fill="none" stroke="${NICO}" stroke-width="10"/><path d="M-9 0H42M22 0v16M36 0v-13" stroke="${NICO}" stroke-width="10" stroke-linecap="round"/>`
        : `<circle cx="-27" cy="0" r="17" fill="none" stroke="#ff7fa6" stroke-width="10"/><path d="M-9 0H42M24 0v16M38 0v12" stroke="#ff7fa6" stroke-width="10" stroke-linecap="round"/>`,
    });
  // les vraies clés : quatre trouvent leur serrure, les autres flottent
  SY.forEach((y, j) => {
    const y0 = 300 + j * 130,
      mx = X2 - 120 + 60 * rnd(j * 3),
      my = y + 60 * (rnd(j * 5) - 0.5);
    cle(false, {
      show: (t) => t >= CL && t < FA,
      anim: (t) => {
        const a = E(t, CL - 0.3 + j * 0.15, CL + 0.7 + j * 0.15),
          b = E(t, pDock(j) - 0.45, pDock(j));
        return {
          x: lerp(lerp(BORD - 10, mx, a), FACE - 10, b),
          y: lerp(lerp(y0, my, a), y, b) + 12 * Math.sin(t * 2.2 + j * 2) * (1 - b),
          r:
            30 * Math.sin(t * 1.4 + j * 1.3) * (1 - b) +
            90 * E(t, pDock(j) + 0.08, pDock(j) + 0.34),
        };
      },
    });
  });
  for (let i = 0; i < 7; i++) {
    const mx = BORD + 90 + 480 * rnd(i * 7 + 2),
      my = 180 + 660 * rnd(i * 3 + 1);
    cle(false, {
      show: (t) => t >= CL && t < FA,
      anim: (t) => ({
        x: mx + 30 * Math.sin(t * 0.9 + i),
        y: my + 26 * Math.sin(t * 1.3 + i * 2),
        r: 40 * Math.sin(t * 0.8 + i * 1.7),
        a: 0.75,
      }),
    });
  }
  // les fausses clés : elles arrivent d'en haut (par le sang) et ouvrent les serrures elles aussi
  SY.forEach((y, j) => {
    const mx = X2 + 60 - j * 70,
      my = 230 + j * 150;
    cle(true, {
      show: (t) => t >= FA && t < gPart(j) + 0.9,
      anim: (t) => {
        const a = E(t, FA - 0.15 + j * 0.12, FA + 0.75 + j * 0.12),
          b = E(t, gDock(j) - 0.45, gDock(j)),
          c = E(t, gPart(j), gPart(j) + 0.9); // elle manque : elle s'en va
        return {
          x: lerp(lerp(mx + 100, mx, a), FACE - 10, b) - 260 * c,
          y: lerp(lerp(-260, my, a), y, b) + 12 * Math.sin(t * 2.2 + j * 2) * (1 - b) - 300 * c,
          r:
            30 * Math.sin(t * 1.4 + j * 1.3) * (1 - b) +
            90 * E(t, gDock(j) + 0.08, gDock(j) + 0.34) +
            200 * c,
          a: 1 - E(t, gPart(j) + 0.4, gPart(j) + 0.9),
        };
      },
    });
  });
  // « une petite sensation agréable » : des éclats qui montent
  for (let k = 0; k < 8; k++) {
    const x = FACE + 120 + 90 * k,
      y = 760 - 60 * (k % 3);
    P({
      pts: starPts(x, y, 24, 9, 4, 0),
      fill: "#fff3a0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > gDock(k % 4) + 0.3 && t < gPart(0),
      anim: (t) => {
        const u = (((t * 0.6 + k / 8) % 1) + 1) % 1;
        return {
          y: -420 * u,
          x: 24 * Math.sin(u * 6 + k),
          s: 0.4 + 0.9 * Math.sin(Math.PI * u),
          r: 90 * u,
        };
      },
    });
  }
  sfx(gDock(0) + 0.35, "chime", 0.24);
  // elles réclament
  for (let k = 0; k < 3; k++)
    signe(FACE - 130 - k * 110, 250 + k * 190, "!", {
      tin: tReclame - 0.35 + k * 0.12,
      tout: DO,
      r: 46,
    });
  sfx(tReclame - 0.4, "vibreur", 0.3);
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // la nicotine sort de la fumée, dans les poumons
      [N0 - 0.3, { x: CX + 100, y: 1340, z: 1.3 }],
      [tPart, { x: CX + 120, y: 1330, z: 1.5 }, "lin"],
      // elle monte au cerveau
      [tArrive, { x: CX, y: 330, z: 1.2 }, "io"],
      [CL, { x: CX, y: 310, z: 1.26 }, "lin"],
    ]),
    cam2 = camKeys([
      // les clés et les serrures
      [CL, { x: X2 - 90, y: 500, z: 1.0 }],
      [FA - 0.02, { x: X2 - 20, y: 500, z: 1.14 }, "lin"],
      // la fausse clé
      [FA, { x: X2 + 150, y: 480, z: 1.46 }, "hold"],
      [HA - 0.02, { x: X2 + 200, y: 490, z: 1.6 }, "lin"],
      // des serrures en plus
      [HA, { x: X2 + 60, y: 500, z: 1.1 }, "hold"],
      [MQ - 0.02, { x: X2 + 150, y: 490, z: 1.26 }, "lin"],
      // elle manque : il réclame
      [MQ, { x: X2 + 300, y: 480, z: 1.6 }, "hold"],
      [DO + 0.3, { x: X2 + 330, y: 480, z: 1.8 }, "lin"],
    ]);
  S.cam = (t) => (t >= CL ? cam2(t) : cam1(t));
  S.ones = (t) => !!reclame(t);
}
