/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : l'espace, avec le trou noir. L'accroche (une étoile étirée comme un spaghetti, puis avalée), « ce n'est pas
//           vraiment un trou », tout ce qui passe trop près tombe dedans ; puis la fusée et la lumière qui n'arrivent
//           pas à s'échapper.
// Décor K : le podium de la vitesse : la lumière est la championne du monde.
const NUIT = "#10142e",
  FEU = "#f2812e",
  OR = "#ffd84a";
// le trou noir : un rond tout noir, entouré d'un anneau de gaz brûlant qui tourne. (x, y) = centre
// o : s, anim, show, glow(t) → 0..1 (l'anneau s'allume), gaz (nombre de bouffées qui tournent)
function trouNoir(x, y, o = {}) {
  const s = o.s ?? 1,
    glow = (t) => (o.glow ? o.glow(t) : 1),
    n = o.gaz ?? 10,
    TILT = (-14 * Math.PI) / 180;
  const bouffee = (i, devant) =>
    P({
      layer: o.layer,
      pts: blob(0, 0, 34 * s, 16 * s, 8, i, 0.2),
      smooth: true,
      fill: i % 3 ? "#ffb45a" : "#fff0b0",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => Math.sin(t * 2.2 + (i / n) * TAU) > 0 === devant && glow(t) > 0.05,
      anim: (t) => {
        const a = t * 2.2 + (i / n) * TAU,
          ex = (250 - (i % 3) * 40) * s * Math.cos(a),
          ey = (80 - (i % 3) * 13) * s * Math.sin(a);
        return {
          x: x + ex * Math.cos(TILT) - ey * Math.sin(TILT),
          y: y + ex * Math.sin(TILT) + ey * Math.cos(TILT),
          r: -14 + (Math.atan2(Math.cos(a) * 0.32, -Math.sin(a)) * 180) / Math.PI,
          a: glow(t),
        };
      },
    });
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: oval(x, y, 300 * s, 100 * s, 30),
      smooth: true,
      fill: FEU,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      rot: -14,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ a: glow(t), sx: 1 + 0.03 * Math.sin(t * 5) }),
    });
    P({
      layer: o.layer,
      pts: oval(x, y, 215 * s, 64 * s, 30),
      smooth: true,
      fill: OR,
      stock: "sugar",
      lift: 0,
      jmp: 0,
      rot: -14,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ a: glow(t) }),
    });
    for (let i = 0; i < n; i++) bouffee(i, false);
    P({
      layer: o.layer,
      pts: oval(x, y, 116 * s, 116 * s, 30),
      smooth: true,
      fill: "#ffe9a0",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: glow(t) }),
    });
    P({
      layer: o.layer,
      pts: oval(x, y, 106 * s, 106 * s, 30),
      smooth: true,
      fill: "#05060c",
      lift: 0,
      jmp: 0,
    });
    for (let i = 0; i < n; i++) bouffee(i, true);
  });
}
// une spirale qui tombe dans le trou noir : part à la distance r0, fait `tours` tours, finit au centre
const spirale = (cx, cy, r0, a0, tours, aplati = 0.75) => {
  const pts = [];
  for (let k = 0; k <= 140; k++) {
    const u = k / 140,
      a = a0 + u * tours * TAU,
      r = r0 * (1 - u) ** 1.25;
    pts.push([cx + r * Math.cos(a), cy + aplati * r * Math.sin(a)]);
  }
  return pts;
};
// une fusée (elle pointe vers le haut) ; (x, y) = son milieu. o : s, anim, show, feu(t) → 0..1 (la flamme)
function fusee(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la flamme
    [
      [FEU, 1],
      [OR, 0.55],
    ].forEach(([c, k], j) =>
      P({
        layer: o.layer,
        pts: [q(-26 * k, 86), q(0, 86 + 150 * k), q(26 * k, 86)],
        smooth: true,
        fill: c,
        lift: 0,
        jmp: 0,
        pivot: q(0, 86),
        flow: true,
        anim: (t) => ({
          sy: (o.feu ? o.feu(t) : 1) * (0.8 + 0.3 * Math.sin(t * 31 + j)),
          sx: 0.9 + 0.15 * Math.sin(t * 27 + j),
        }),
      }),
    );
    [-1, 1].forEach((d) =>
      P({
        layer: o.layer,
        pts: [q(d * 30, 30), q(d * 66, 96), q(d * 30, 86)],
        fill: "#d9482f",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      }),
    );
    P({
      layer: o.layer,
      pts: [q(-36, -50), q(0, -130), q(36, -50)],
      smooth: true,
      fill: "#d9482f",
      stock: "sugar",
      lift: 3,
      jmp: 0,
    });
    P({
      layer: o.layer,
      pts: rrect(x - 36 * s, y - 60 * s, 72 * s, 150 * s, 18 * s),
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      over: (w, h) =>
        `<circle cx="${w / 2}" cy="${h * 0.36}" r="${15 * s}" fill="#8fd3ff" stroke="#2f4a7a" stroke-width="${5 * s}"/>`,
    });
  });
}
{
  const S = set("A", [
    ["sky", 0],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const tEtire1 = cue("a-1", "s'étire"),
    tEtire2 = cue("a-1", "s'étire", 1),
    tSpag = cue("a-1", "spaghetti"),
    tPouf = cue("a-1", "pouf"),
    tAvalee = cue("a-1", "avalée"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    B0 = T("b"),
    tVraiment = cue("b-1", "vraiment"),
    tTrou = cue("b-1", "trou", 1),
    tEcrase = cue("b-1", "écrasé"),
    tSerre1 = cue("b-1", "serré"),
    tSerre2 = cue("b-1", "serré", 1),
    tAttire = cue("b-1", "attire"),
    tPres = cue("b-1", "près"),
    B2 = cue("b-2") - 0.25,
    B3 = cue("b-3") - 0.25,
    tFort = cue("b-3", "fort"),
    tRien = cue("b-3", "rien"),
    tEchapper = cue("b-3", "s'échapper"),
    tMeme = cue("b-3", "Même"),
    tLumiere = cue("b-3", "lumière"),
    tNoir = cue("b-3", "noir", 1),
    B4 = cue("b-4") - 0.25;
  const H = [1320, 540];
  // --- l'étoile de l'accroche : un chapelet de perles collées (une boule), qui s'étire en spaghetti le long de la spirale ---
  const SP = curve(
      [
        [-160, 290],
        [300, 320],
        [700, 410],
        [1000, 640],
        [1260, 830],
        [1600, 810],
        [1790, 610],
        [1660, 380],
        [1400, 320],
        [1190, 420],
        [1170, 560],
        [1270, 620],
        H,
      ],
      12,
    ),
    NPERLES = 30;
  const tete = (t) =>
      t < tEtire1
        ? 0.2 * lin(t, -1, tEtire1) + 0.02
        : t < tSpag
          ? lerp(0.22, 0.6, lin(t, tEtire1, tSpag))
          : lerp(0.6, 1 + 31 * (30 / 4300), EASES.in(lin(t, tSpag, tAvalee))),
    LSP = (() => {
      let l = 0;
      for (let i = 1; i < SP.length; i++)
        l += Math.hypot(SP[i][0] - SP[i - 1][0], SP[i][1] - SP[i - 1][1]);
      return l;
    })(),
    EMAX = 30 / LSP, // l'écart entre deux perles quand le spaghetti est tout étiré (30 pixels)
    ecart = (t) =>
      t < tEtire1 - 0.2
        ? 0
        : t < tEtire2
          ? 0.32 * EMAX * EASES.out(lin(t, tEtire1 - 0.2, tEtire1 + 0.5))
          : t < tSpag
            ? lerp(0.32, 0.7, EASES.out(lin(t, tEtire2 - 0.2, tEtire2 + 0.5))) * EMAX
            : lerp(0.7, 1, lin(t, tSpag, tPouf)) * EMAX;
  sfx(0.2, "vent", 0.12);
  sfx(tEtire1 - 0.1, "gonfle", 0.3);
  sfx(tEtire2 - 0.1, "gonfle", 0.35);
  sfx(tSpag, "whoosh", 0.35);
  sfx(tPouf, "pop-gros", 0.5);
  sfx(tAvalee, "goutte", 0.5);
  sfx(tTrou + 0.1, "pop", 0.45);
  sfx(tEcrase, "craque", 0.3);
  sfx(tSerre1, "tic", 0.5);
  sfx(tSerre2, "tic", 0.5);
  sfx(tAttire, "whoosh", 0.3);
  sfx(tRien - 0.4, "feu", 0.3);
  sfx(tEchapper, "whoosh", 0.3);
  sfx(tLumiere - 0.2, "zap", 0.3);
  sfx(tNoir, "pop-gros", 0.35);
  // la caméra accompagne l'étoile, de moins en moins : à la fin elle regarde le trou noir
  const vers = (t, k, z) => {
    const p = along(SP, clamp(tete(t) - 10 * ecart(t), 0, 1));
    return { x: lerp(p[0], 1100, k), y: lerp(p[1], 540, k), z };
  };
  S.cam = camKeys([
    [0, vers(0, 0.2, 1.5)],
    [tEtire1 - 0.3, vers(tEtire1 - 0.3, 0.2, 1.5), "lin"],
    [tEtire1 + 0.6, vers(tEtire1 + 0.6, 0.4, 1.3)],
    [tEtire2, vers(tEtire2, 0.6, 1.15), "lin"],
    [tSpag, { x: 1100, y: 560, z: 1.0 }, "lin"],
    [tPouf - 0.3, { x: 1140, y: 560, z: 1.06 }, "lin"],
    [tAvalee, { x: H[0], y: H[1], z: 2.0 }],
    [tDis, { x: H[0] - 10, y: H[1], z: 2.1 }, "lin"],
    [tDis + 0.9, { x: 1040, y: 540, z: 1.0 }],
    [G0, { x: 1030, y: 540, z: 1.06 }, "lin"],
    // b-1
    [B0, { x: 1100, y: 540, z: 1.2 }, "hold"],
    [tVraiment, { x: 1090, y: 540, z: 1.26 }, "lin"],
    [tTrou, { x: 860, y: 500, z: 1.5 }],
    [tEcrase - 0.5, { x: 866, y: 500, z: 1.56 }, "lin"],
    [tEcrase, { x: H[0], y: H[1], z: 1.9 }],
    [tSerre2 + 0.4, { x: H[0], y: H[1], z: 2.3 }, "lin"],
    [tAttire + 0.2, { x: 1040, y: 540, z: 1.0 }],
    [B2, { x: 1060, y: 540, z: 1.1 }, "lin"],
    // b-3
    [B3, { x: 1000, y: 540, z: 1.05 }, "hold"],
    [tRien, { x: 960, y: 520, z: 1.2 }, "lin"],
    [tEchapper + 0.4, { x: 1150, y: 520, z: 1.4 }],
    [tMeme, { x: 940, y: 560, z: 1.0 }],
    [tLumiere + 0.5, { x: 950, y: 556, z: 1.05 }, "lin"],
    [tNoir, { x: 1240, y: 560, z: 1.6 }],
    [B4, { x: 1250, y: 556, z: 1.68 }, "lin"],
  ]);
  cielEtoile("sky", { n: 60 });
  // une lointaine nébuleuse, pour la profondeur
  P({
    layer: "sky",
    pts: blob(420, 760, 420, 220, 12, 3, 0.25),
    smooth: true,
    fill: "#4a2f7a",
    alpha: 0.35,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "sky",
    pts: blob(1500, 200, 380, 170, 12, 8, 0.25),
    smooth: true,
    fill: "#1f5a8a",
    alpha: 0.3,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  // --- le trou noir ---
  trouNoir(H[0], H[1], {
    anim: (t) => ({
      s:
        1 +
        0.03 * Math.sin(t * 3) +
        0.25 * Math.max(0, wob(t, tPouf, 2.5, 4)) +
        0.08 * Math.max(0, wob(t, tSerre1, 3, 6)) +
        0.08 * Math.max(0, wob(t, tSerre2, 3, 6)),
    }),
  });
  // --- l'étoile-spaghetti ---
  const hookOn = (t) => t < tAvalee + 0.4;
  P({
    pts: starPts(0, 0, 150, 96, 12),
    fill: "#ffb83a",
    lift: 0,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t < tEtire2,
    anim: (t) => {
      const p = along(SP, tete(t));
      return {
        x: p[0],
        y: p[1],
        r: t * 30,
        s: (1 + 0.06 * Math.sin(t * 5)) * (1 - E(t, tEtire1 - 0.2, tEtire2 - 0.2)),
      };
    },
  });
  for (let i = NPERLES - 1; i >= 0; i--)
    P({
      pts: oval(0, 0, 74, 74, 16),
      smooth: true,
      fill: i === 0 ? "#ffe066" : i % 2 ? OR : "#ffcf3a",
      lift: i === 0 ? 3 : 0,
      jmp: 0,
      flow: true,
      show: hookOn,
      anim: (t) => {
        const u = tete(t) - i * ecart(t),
          p = along(SP, clamp(u, 0, 1)),
          k = clamp(ecart(t) / EMAX, 0, 1);
        return {
          x: p[0],
          y: p[1],
          s: lerp(1, 0.3, Math.sqrt(k)) * clamp((1 - u) * 14, 0, 1) * (u < 0 ? 0 : 1),
        };
      },
    });
  burst(H[0], H[1], 170, { tin: tAvalee - 0.05, tout: tAvalee + 0.25, fill: OR, n: 14 });
  letters("POUF !", 760, 120, {
    size: 130,
    tin: tPouf,
    tout: tDis - 0.1,
    layer: "fixed",
    jmp: 0,
    snd: false,
  });
  letters("?", 520, 200, {
    size: 170,
    tin: tDis + 0.6,
    tout: G0 + 0.2,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- b-1 : « ce n'est pas vraiment un trou » : la carte du trou dans le jardin, barrée ---
  P({
    pts: rect(520, 330, 400, 320, 3, 3),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 8,
    jmp: 0.3,
    rot: -5,
    tin: B0 + 0.5,
    tout: tEcrase - 0.4,
    from: [-80, -40, -12],
    over: (w, h) =>
      `<rect x="0" y="${h * 0.5}" width="${w}" height="${h * 0.5}" fill="#6aa84a"/><ellipse cx="${w * 0.5}" cy="${h * 0.66}" rx="${w * 0.28}" ry="${h * 0.12}" fill="#3a2418"/><ellipse cx="${w * 0.82}" cy="${h * 0.7}" rx="${w * 0.14}" ry="${h * 0.09}" fill="#8a5a3a"/>` +
      `<path d="M${w * 0.2} ${h * 0.2}L${w * 0.36} ${h * 0.56}" stroke="#8a5a3a" stroke-width="12" stroke-linecap="round"/><path d="M${w * 0.33} ${h * 0.5}l${w * 0.1} ${h * 0.04}l${-w * 0.02} ${h * 0.14}l${-w * 0.1} ${-h * 0.06}z" fill="#8a8f98"/>`,
  });
  verdict(880, 360, false, { r: 64, tin: tTrou - 0.1, tout: tEcrase - 0.4, jmp: 0 });
  // « tout est écrasé, serré, serré » : quatre flèches qui poussent vers le centre
  [0, 90, 180, 270].forEach((deg, k) => {
    const a = (deg * Math.PI) / 180;
    force(H[0] - 330 * Math.cos(a), H[1] - 330 * Math.sin(a), 170, deg, "#fbf8f0", {
      w: 40,
      tin: tEcrase - 0.15 + k * 0.05,
      tout: tAttire - 0.3,
      snd: false,
      from: [-60 * Math.cos(a), -60 * Math.sin(a), 0],
      anim: (t) => {
        const p =
          26 * (Math.max(0, wob(t, tSerre1, 3, 5)) + Math.max(0, wob(t, tSerre2, 3, 5))) +
          8 * Math.sin(t * 7);
        return { x: p * Math.cos(a), y: p * Math.sin(a) };
      },
    });
  });
  // « tout ce qui passe trop près » : un caillou, un satellite… et une chaussette
  const chute = (i, t0, dur, r0, a0) => {
    const sp = spirale(H[0], H[1], r0, a0, 1.3);
    return (t) => {
      const u = EASES.in(lin(t, t0, t0 + dur)),
        p = along(sp, u);
      return {
        x: p[0],
        y: p[1],
        r: t * (120 + i * 60),
        s: clamp((1 - u) * 5, 0, 1) * clamp((t - t0) * 6, 0, 1),
      };
    };
  };
  const tJ = tAttire - 0.3;
  P({
    pts: blob(0, 0, 54, 44, 9, 4, 0.22),
    smooth: true,
    fill: "#8f8272",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tJ && t < tJ + 2.6,
    anim: chute(0, tJ, 2.4, 1000, Math.PI * 0.9),
  });
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tJ + 0.4 && t < tJ + 3.0,
      anim: chute(1, tJ + 0.4, 2.4, 1050, Math.PI * 1.5),
    },
    () => {
      [-1, 1].forEach((d) =>
        P({
          pts: rect(d * 70 - 34, -22, 68, 44),
          fill: "#2f6fd0",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          over: (w, h) =>
            `<path d="M${w / 3} 0v${h}M${(2 * w) / 3} 0v${h}M0 ${h / 2}h${w}" stroke="#bfe6ff" stroke-width="3"/>`,
        }),
      );
      P({ pts: rrect(-34, -30, 68, 60, 12), fill: "#c9ccd2", stock: "sugar", lift: 3, jmp: 0 });
    },
  );
  P({
    pts: [
      [-20, -70],
      [24, -70],
      [26, 10],
      [70, 34],
      [60, 66],
      [-6, 60],
      [-24, 30],
    ],
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tJ + 0.9 && t < tJ + 3.6,
    anim: chute(2, tJ + 0.9, 2.5, 980, Math.PI * 0.35),
    over: (w, h) =>
      [0.16, 0.34, 0.52]
        .map(
          (k) => `<path d="M${w * 0.06} ${h * k}h${w * 0.44}" stroke="#fbf8f0" stroke-width="9"/>`,
        )
        .join(""),
  });
  // --- b-3 : la fusée fonce… et retombe quand même ---
  const spF = spirale(H[0], H[1], 520, Math.PI * 1.08, 0.9);
  fusee(0, 0, {
    s: 0.8,
    show: (t) => t > B3 - 0.5 && t < tMeme + 0.3,
    feu: (t) => 0.7 + 0.6 * E(t, tRien - 0.6, tRien),
    anim: (t) => {
      // elle part de près du trou noir, pousse vers l'extérieur de toutes ses forces, puis glisse en arrière
      const pousse = 150 * E(t, tFort, tRien + 0.3) * (1 - E(t, tEchapper - 0.5, tEchapper)),
        u = EASES.in(lin(t, tEchapper - 0.5, tMeme + 0.2)),
        p = along(spF, u),
        a = Math.atan2(p[1] - H[1], p[0] - H[0]);
      return {
        x: p[0] + pousse * Math.cos(a) + 4 * Math.sin(t * 40),
        y: p[1] + pousse * Math.sin(a),
        r: (a * 180) / Math.PI + 90 + 6 * Math.sin(t * 9) * u,
        s: clamp((1 - u) * 4, 0, 1),
      };
    },
  });
  // --- « même pas la lumière » : la lampe torche. Ses rayons partent… et retombent dans le trou noir ---
  const LX = 640,
    LY = 800;
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > tMeme - 0.3,
      anim: (t) => ({
        y: 500 * (1 - EASES.back(lin(t, tMeme - 0.3, tMeme + 0.1))),
        r: 14 + 3 * Math.sin(t * 2),
      }),
    },
    () => {
      P({ pts: rrect(LX, LY - 30, 190, 60, 16), fill: "#2f6fd0", stock: "sugar", lift: 4, jmp: 0 });
      P({
        pts: [
          [LX - 70, LY - 58],
          [LX + 10, LY - 32],
          [LX + 10, LY + 32],
          [LX - 70, LY + 58],
        ],
        fill: "#c9ccd2",
        stock: "sugar",
        lift: 5,
        jmp: 0,
      });
      P({ pts: oval(LX - 70, LY, 16, 54, 12), smooth: true, fill: "#fff0b0", lift: 1, jmp: 0 });
    },
  );
  const RAY = curve(
    [
      [LX - 80, LY + 0],
      [LX - 330, LY - 80],
      [LX - 400, LY - 340],
      [LX - 100, LY - 560],
      [H[0] - 420, H[1] - 290],
      [H[0] - 160, H[1] - 90],
      H,
    ],
    12,
  );
  for (let i = 0; i < 16; i++)
    P({
      pts: [
        [-34, -14],
        [12, -14],
        [38, 0],
        [12, 14],
        [-34, 14],
      ],
      smooth: true,
      fill: i % 2 ? OR : "#fff6c8",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tLumiere - 0.4,
      anim: (t) => {
        const u = ((((t - tLumiere + 0.4) * 0.45 + i / 16) % 1) + 1) % 1,
          p = along(RAY, u);
        const parti = (t - tLumiere + 0.4) * 0.45; // au début, seuls les rayons déjà sortis de la lampe se voient
        return {
          x: p[0],
          y: p[1],
          r: p[2],
          s: clamp(Math.min(u * 10, (1 - u) * 6), 0, 1) * (parti >= 1 || u <= parti ? 1 : 0),
        };
      },
    });
  label(110, 930, "il attire tout ce qui passe trop près", {
    tin: tAttire + 0.4,
    tout: B2 - 0.2,
    fs: 56,
  });
  label(110, 60, "rien ne ressort : même pas la lumière !", {
    tin: tLumiere + 0.5,
    tout: B4 - 0.2,
    fs: 54,
    rot: -1.5,
  });
}
{
  const S = set("K", [
    ["board", 1],
    ["world", 1],
  ]);
  const K0 = cue("b-4") - 0.25,
    tChampionne = cue("b-4", "championne"),
    tVitesse = cue("b-4", "vitesse"),
    C0 = T("c");
  sfx(K0 + 0.2, "pop", 0.4);
  sfx(tChampionne, "chime", 0.45);
  sfx(tVitesse, "pop-gros", 0.35);
  S.cam = camKeys([
    [K0, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tChampionne, { x: 960, y: 500, z: 1.2 }, "lin"],
    [tVitesse, { x: 960, y: 420, z: 1.55 }],
    [C0, { x: 960, y: 416, z: 1.62 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  // des rayons de projecteur
  [-1, 1].forEach((d) =>
    P({
      layer: "board",
      pts: [
        [960 + d * 900, -200],
        [960 + d * 120, 900],
        [960 + d * 520, 900],
      ],
      fill: "#fff0b0",
      alpha: 0.14,
      lift: 0,
      jmp: 0,
      res: 1,
      pivot: [960 + d * 900, -200],
      flow: true,
      anim: (t) => ({ r: d * 3 * Math.sin(t * 1.2) }),
    }),
  );
  // le podium
  [
    [640, 760, 300, "#c9ccd2", "2"],
    [1280, 820, 300, "#c98f4a", "3"],
    [960, 660, 320, OR, "1"],
  ].forEach(([x, y, w, c, n]) =>
    P({
      pts: rect(x - w / 2, y, w, 1100 - y, 3, 2),
      fill: c,
      stock: "sugar",
      lift: 5,
      jmp: 0,
      over: (W, Hh) =>
        `<text x="${W / 2}" y="130" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="${INK}" opacity=".75">${n}</text>`,
    }),
  );
  // 1re : la lumière (un éclair tout jaune, avec sa médaille)
  group(
    {
      pivot: [960, 660],
      flow: true,
      anim: (t) => ({
        y:
          -700 * (1 - EASES.back(lin(t, K0 + 0.1, K0 + 0.5))) -
          40 * Math.abs(Math.sin((t - K0) * 6)) * (t > tChampionne ? 1 : 0.3),
        r: 4 * Math.sin(t * 5),
      }),
    },
    () => {
      P({
        pts: starPts(960, 500, 150, 70, 10),
        fill: "#fff6c8",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [960, 500],
        flow: true,
        anim: (t) => ({ r: t * 50 }),
      });
      P({
        pts: oval(960, 500, 84, 84, 20),
        smooth: true,
        fill: OR,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="9" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="9" fill="${INK}"/><path d="M${w * 0.3} ${h * 0.6}q${w * 0.2} ${h * 0.22} ${w * 0.4} 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      });
      P({
        pts: [
          [930, 560],
          [960, 640],
          [990, 560],
        ],
        fill: "#d9482f",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: oval(960, 640, 30, 30, 14),
        smooth: true,
        fill: "#f2b134",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.68}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">1</text>`,
      });
    },
  );
  // 2e : la fusée, 3e : l'escargot
  fusee(640, 650, {
    s: 0.75,
    feu: () => 0.5,
    anim: (t) => ({ y: 700 * (1 - EASES.out(lin(t, K0 + 0.2, K0 + 0.6))) + 4 * Math.sin(t * 3) }),
  });
  group(
    {
      pivot: [1280, 820],
      flow: true,
      anim: (t) => ({
        x: 600 * (1 - EASES.out(lin(t, K0 + 0.3, K0 + 1.6))),
        y: 2 * Math.sin(t * 2),
      }),
    },
    () => {
      P({ pts: rrect(1190, 780, 200, 44, 22), fill: "#e0a878", stock: "sugar", lift: 3, jmp: 0 });
      [0, 1].forEach((k) =>
        P({
          pts: rect(1204 + k * 18, 730, 7, 56),
          fill: "#e0a878",
          lift: 1,
          jmp: 0,
          pivot: [1208 + k * 18, 786],
          flow: true,
          anim: (t) => ({ r: 8 * Math.sin(t * 3 + k) }),
        }),
      );
      P({
        pts: oval(1310, 760, 62, 62, 18),
        smooth: true,
        fill: "#a8703a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.5} ${h * 0.5}m-20 0a20 20 0 1 1 40 0a34 34 0 1 1 -68 0" stroke="#6d4a2a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      });
    },
  );
  // des confettis
  for (let i = 0; i < 26; i++)
    P({
      pts: rect(0, 0, 18, 26, i, 3),
      fill: ["#d9486e", "#3a9d6e", OR, "#8fd3ff", "#f2812e"][i % 5],
      lift: 1,
      jmp: 0,
      pivot: [9, 13],
      flow: true,
      show: (t) => t > tChampionne - 0.2,
      anim: (t) => {
        const u = ((((t - tChampionne) * (0.35 + 0.2 * rnd(i)) + rnd(i * 3)) % 1) + 1) % 1;
        return {
          x: 200 + rnd(i * 7 + 1) * 1520 + 40 * Math.sin(t * 2 + i),
          y: -60 + 1100 * u,
          r: t * (120 + i * 20),
        };
      },
    });
  label(110, 930, "la lumière : 300 000 kilomètres par seconde", {
    tin: tChampionne + 0.3,
    tout: C0 - 0.2,
    fs: 52,
  });
}
