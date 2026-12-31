/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor N : une nuit d'août à la campagne. Le nounours et la souris, sur leur couverture, regardent la pluie
//       d'étoiles filantes (le village éteint ses lumières : le ciel devient bien noir). La liste de vœux.
//       Puis la boule de feu, le morceau qui arrive jusqu'au sol : une météorite. =====
{
  const S = set(
    "N",
    [
      ["sky", 0.15],
      ["far", 0.5],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const N0 = COUPE.PLUIE,
    tResultat = cue("d-4", "Résultat"),
    tPluie = cue("d-4", "pluie"),
    tConnue = cue("d-4", "connue"),
    tAout = cue("d-4", "août"),
    tCiel = cue("d-4", "ciel"),
    tNoir = cue("d-4", "noir"),
    tVoit = cue("d-4", "voit"),
    tCent = cue("d-4", "cent"),
    tHeure = cue("d-4", "heure"),
    L0 = COUPE.LISTE,
    tVoeux = cue("d-5", "vœux"),
    tPrepare = cue("d-5", "prépare"),
    tListe = cue("d-5", "liste"),
    L1 = COUPE.GROS,
    // la boule de feu
    B0 = COUPE.BOLIDE,
    tBoule = cue("e-2", "boule"),
    tFeu = cue("e-2", "feu"),
    tEvaporer = cue("e-2", "évaporer"),
    tEntier = cue("e-2", "entier"),
    tMorceau = cue("e-2", "morceau"),
    tSol = cue("e-2", "sol"),
    tMeteorite = cue("e-2", "météorite"),
    Q0 = COUPE.SOUVENT,
    tSouvent = cue("e-3", "souvent"),
    tRarement = cue("e-4", "rarement"),
    Q1 = COUPE.POUSSIERE,
    SOL = 850, // là où ils sont assis
    NX = 820,
    MX = 1130,
    PRES = Math.round((tConnue - 0.25) * 30) / 30 - 1 / 60, // coupe : on se rapproche des deux amis
    LARGE = Math.round((tCiel - 0.3) * 30) / 30 - 1 / 60, // coupe : le grand ciel
    noir = (t) => E(t, tNoir - 0.5, tNoir + 0.4); // le village s'éteint
  // ---------- le ciel ----------
  P({
    layer: "sky",
    pts: rect(-1200, -1300, 4400, 3300),
    fill: "#10173a",
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  lueur(960, 1250, 2400, 900, "#3a4a9a", { layer: "sky", a: 0.5 });
  // la pénombre du village (elle disparaît quand il s'éteint)
  lueur(420, 900, 1100, 520, "#ffb060", {
    layer: "sky",
    a: 0.5,
    flow: true,
    anim: (t) => ({ a: 1 - noir(t) }),
  });
  semis(-700, -900, 2700, 760, 110, { layer: "sky", r: 9, seed: 41 });
  // les étoiles en plus, qu'on ne voit que par ciel bien noir
  semis(-700, -900, 2700, 800, 170, { layer: "sky", r: 7, seed: 57, show: (t) => t > tNoir - 0.1 });
  for (let k = 0; k < 70; k++)
    P({
      layer: "sky",
      pts: oval(
        -300 + k * 40 + 40 * rnd(k),
        520 - k * 11 + 150 * (rnd(k * 3) - 0.5),
        3 + 3 * rnd(k * 5),
        3 + 3 * rnd(k * 5),
        8,
      ),
      smooth: true,
      fill: "#c7d2ff",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.6,
      show: (t) => t > tNoir - 0.1,
    });
  // ---------- la pluie d'étoiles filantes : elles semblent toutes partir du même coin du ciel ----------
  const RAD = [1320, 40],
    pluie = [
      // [instant, angle (degrés), départ, arrivée]
      [tResultat + 0.1, 160, 140, 760],
      [tPluie - 0.2, 100, 120, 620],
      [tPluie + 0.25, 130, 200, 900],
      [tPluie + 0.7, 195, 120, 700],
      [tPluie + 1.05, 75, 160, 600],
      [tPluie + 1.5, 145, 260, 1000],
      [tConnue + 0.1, 110, 140, 700],
      [tAout - 0.1, 170, 200, 820],
      [tAout + 0.5, 125, 180, 760],
      [tNoir + 0.1, 150, 160, 900],
      [tNoir + 0.35, 95, 140, 640],
      [tNoir + 0.6, 185, 200, 820],
      [tVoit, 118, 240, 900],
      [tVoit + 0.22, 165, 140, 760],
      [tVoit + 0.45, 80, 200, 660],
      [tVoit + 0.65, 138, 160, 880],
      [tCent - 0.15, 105, 220, 760],
      [tCent + 0.05, 155, 180, 940],
      [tCent + 0.25, 190, 160, 720],
      [tCent + 0.45, 128, 140, 820],
      [tHeure, 90, 180, 640],
      [tHeure + 0.2, 172, 220, 860],
      [L0 + 0.5, 140, 200, 820],
      [tPrepare, 112, 160, 700],
      [tListe + 0.3, 160, 180, 800],
    ];
  pluie.forEach(([t0, deg, d0, d1], k) => {
    const a = (deg * Math.PI) / 180;
    filante(
      RAD[0] + d0 * Math.cos(a),
      RAD[1] + d0 * Math.sin(a),
      RAD[0] + d1 * Math.cos(a),
      RAD[1] + d1 * Math.sin(a),
      t0,
      0.5,
      {
        layer: "sky",
        len: 240,
        r: 17,
        reste: 0.2,
      },
    );
    if (k % 3 === 0) sfx(t0, "chime", 0.16);
  });
  // ---------- au loin : les collines, le village et ses fenêtres ----------
  P({
    layer: "far",
    pts: band(-900, 3200, 700, 1500, 3, 60, 320),
    smooth: true,
    fill: "#161f48",
    stock: "coton",
    lift: 2,
    jmp: 0,
    res: 0.6,
  });
  for (let k = 0; k < 8; k++) {
    const hx = 60 + k * 86 + 30 * rnd(k),
      hw = 60 + 30 * rnd(k * 3),
      hh = 46 + 30 * rnd(k * 5),
      by = 742 - 10 * Math.sin(k);
    P({
      layer: "far",
      pts: [
        [hx, by],
        [hx, by - hh],
        [hx + hw / 2, by - hh - 30],
        [hx + hw, by - hh],
        [hx + hw, by],
      ],
      fill: "#0e1536",
      stock: "none",
      lift: 2,
      jmp: 0,
    });
    // la fenêtre allumée : elle s'éteint
    P({
      layer: "far",
      pts: rect(hx + hw * 0.34, by - hh * 0.7, hw * 0.3, hh * 0.34),
      fill: "#ffd590",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      show: (t) => t < tNoir - 0.45 + k * 0.09,
    });
  }
  // le clocher
  P({
    layer: "far",
    pts: [
      [430, 740],
      [430, 640],
      [455, 580],
      [480, 640],
      [480, 740],
    ],
    fill: "#0e1536",
    stock: "none",
    lift: 2,
    jmp: 0,
  });
  // ---------- le pré : la colline, la tente, l'arbre, les herbes ----------
  P({
    pts: band(-900, 3200, SOL - 40, 1700, 6, 26, 300),
    smooth: true,
    fill: "#1d3550",
    stock: "coton",
    lift: 4,
    jmp: 0,
    res: 0.7,
  });
  arbre(1700, SOL - 24, { s: 0.95, night: true });
  // la tente : une lampe dedans (elle s'éteint aussi)
  P({
    pts: [
      [230, SOL - 20],
      [420, SOL - 250],
      [610, SOL - 20],
    ],
    fill: "#c9603f",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) => `<path d="M${w / 2} ${h * 0.1}L${w * 0.4} ${h}h${w * 0.2}Z" fill="#7a3424"/>`,
  });
  lueur(420, SOL - 90, 330, 260, "#ffcf7a", {
    a: 0.7,
    flow: true,
    anim: (t) => ({ a: 1 - noir(t) }),
  });
  for (let k = 0; k < 26; k++) {
    const gx = -300 + k * 96 + 40 * rnd(k),
      gy = SOL - 20 + 80 * rnd(k * 3) + (k % 2) * 60;
    P({
      pts: [
        [gx - 16, gy],
        [gx - 8, gy - 34],
        [gx, gy - 8],
        [gx + 6, gy - 44],
        [gx + 14, gy - 6],
        [gx + 22, gy - 28],
        [gx + 26, gy],
      ],
      fill: k % 2 ? "#2a4a5a" : "#24405a",
      stock: "none",
      lift: 2,
      jmp: 0,
      pivot: [gx, gy],
      flow: true,
      anim: (t) => ({ r: 5 * Math.sin(t * 1.4 + k) }),
    });
  }
  // la couverture
  P({
    pts: [
      [NX - 210, SOL + 30],
      [NX - 170, SOL - 12],
      [MX + 150, SOL - 12],
      [MX + 200, SOL + 30],
    ],
    fill: "#c9404a",
    stock: "coton",
    lift: 3,
    jmp: 0,
    extra: dots("p-damier", 0.3),
  });
  // ---------- la boule de feu : elle traverse le ciel, se casse, et un morceau sombre continue jusqu'au sol ----------
  const F0 = B0 + 0.25,
    F1 = tFeu + 0.5, // elle se casse
    A = [-200, 40],
    Bp = [1180, 400],
    CH = [1560, SOL + 24], // là où tombe le morceau
    tChute = tSol - 0.1,
    fpos = (t) => {
      const u = lin(t, F0, F1);
      return [lerp(A[0], Bp[0], u), lerp(A[1], Bp[1], u)];
    },
    // le morceau : il ralentit, tombe presque droit
    mpos = (t) => {
      const u = lin(t, F1, tChute);
      return [lerp(Bp[0], CH[0], 1 - (1 - u) ** 1.6), lerp(Bp[1], CH[1], u ** 1.5)];
    },
    eclair = (t) =>
      Math.sin(Math.PI * lin(t, F0, F1 + 0.3)) ** 0.6 * (t > F0 && t < F1 + 0.3 ? 1 : 0);
  // la lumière qu'elle jette sur le paysage
  lueur(960, 500, 2400, 1500, "#bfffe0", {
    layer: "hud",
    a: 0.5,
    flow: true,
    show: (t) => t > F0 && t < F1 + 0.3,
    anim: (t) => ({ a: eclair(t) }),
  });
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > F0 && t < F1 + 0.05,
      anim: (t) => {
        const p = fpos(t);
        return { x: p[0], y: p[1], r: (Math.atan2(Bp[1] - A[1], Bp[0] - A[0]) * 180) / Math.PI };
      },
    },
    () => {
      const b = { stock: "none", lift: 0, jmp: 0, rim: false, shade: 0 };
      P({
        ...b,
        pts: [
          [-900, 0],
          [0, -56],
          [0, 56],
        ],
        fill: "#d8ffe8",
        alpha: 0.8,
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ sy: 1 + 0.15 * Math.sin(t * 40) }),
      });
      P({
        ...b,
        pts: [
          [-520, 0],
          [0, -30],
          [0, 30],
        ],
        fill: "#fffbe0",
      });
      lueur(0, 0, 330, 330, "#eaffd0", { a: 0.95 });
      P({
        ...b,
        pts: starPts(0, 0, 96, 44, 6, 0.2),
        fill: "#fffdf0",
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ r: t * 300, s: 1 + 0.15 * Math.sin(t * 31) }),
      });
      P({ ...b, pts: oval(0, 0, 44, 44, 16), smooth: true, fill: "#fffbe0" });
    },
  );
  // les étincelles qu'elle sème
  for (let k = 0; k < 12; k++) {
    const tk = F0 + ((k + 1) / 13) * (F1 - F0);
    P({
      pts: starPts(0, 0, 22, 9, 4, k),
      fill: k % 2 ? "#ffd84a" : "#ff8a1f",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tk && t < tk + 0.8,
      anim: (t) => {
        const p = fpos(tk),
          u = lin(t, tk, tk + 0.8);
        return {
          x: p[0] - 40 * u,
          y: p[1] + 30 + 150 * u * u + 30 * rnd(k),
          s: 1 - 0.8 * u,
          r: 300 * u,
        };
      },
    });
  }
  // elle se casse : trois morceaux brillants s'évaporent…
  for (let k = 0; k < 3; k++) {
    const a = 0.1 + k * 0.42;
    group(
      {
        pivot: [Bp[0], Bp[1]],
        flow: true,
        show: (t) => t > F1 && t < tEntier + 0.2,
        anim: (t) => {
          const u = lin(t, F1, tEntier + 0.2);
          return {
            x: 420 * Math.cos(a) * EASES.out(u),
            y: 420 * Math.sin(a) * EASES.out(u) * 0.7,
            s: 1 - 0.85 * u,
            a: 1 - u * u,
          };
        },
      },
      () => {
        lueur(Bp[0], Bp[1], 150, 150, "#ffe9a0", { a: 0.9 });
        P({
          pts: starPts(Bp[0], Bp[1], 40, 18, 5, k),
          fill: "#fff6c8",
          stock: "none",
          lift: 0,
          jmp: 0,
          rim: false,
          shade: 0,
        });
      },
    );
  }
  sfx(F0, "boule-feu", 0.4);
  sfx(F1, "pop-gros", 0.3);
  // … et un morceau sombre continue : des pointillés montrent sa chute
  for (let k = 0; k < 14; k++) {
    const tk = F1 + ((k + 0.5) / 14) * (tChute - F1),
      p = mpos(tk);
    P({
      pts: oval(p[0], p[1], 7, 7, 8),
      smooth: true,
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.75,
      show: (t) => t > tk + 0.05 && t < tChute + 0.9,
    });
  }
  group(
    {
      pivot: [0, 0],
      flow: true,
      show: (t) => t > F1 && t < tChute,
      anim: (t) => {
        const p = mpos(t);
        return { x: p[0], y: p[1], r: (t - F1) * 200 };
      },
    },
    () => {
      P({
        pts: blob(0, 0, 30, 26, 9, 3, 0.16),
        fill: "#fff6c8",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        alpha: 0.6,
      });
      P({ pts: blob(0, 0, 24, 20, 9, 3, 0.16), fill: "#2a2624", stock: "roche", lift: 2, jmp: 0 });
    },
  );
  // l'arrivée : un petit creux, de la poussière qui vole
  P({
    pts: oval(CH[0], CH[1] + 8, 80, 20, 16),
    smooth: true,
    fill: "#12223a",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    show: (t) => t >= tChute,
  });
  for (let k = 0; k < 7; k++) {
    const a = Math.PI + (k / 6) * Math.PI;
    P({
      pts: blob(CH[0], CH[1], 30, 24, 9, k, 0.2),
      smooth: true,
      fill: "#6a7a8a",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.8,
      pivot: [CH[0], CH[1]],
      flow: true,
      show: (t) => t >= tChute && t < tChute + 0.9,
      anim: (t) => {
        const u = lin(t, tChute, tChute + 0.9);
        return {
          x: 150 * Math.cos(a) * EASES.out(u),
          y: 110 * Math.sin(a) * EASES.out(u),
          s: 0.5 + u,
          a: 1 - u,
        };
      },
    });
  }
  sfx(tChute, "poc", 0.4);
  // la météorite : un petit caillou noir, tout content d'être arrivé
  grain(CH[0], CH[1] - 26, 44, {
    fill: "#2e2a28",
    fill2: "#5a504a",
    seed: 9,
    show: (t) => t >= tChute,
    visage: (t) => (t < tMeteorite - 0.2 ? 0 : 3),
    anim: (t) => ({
      y: -40 * Math.max(0, wob(t, tChute, 3, 5)) - 14 * Math.max(0, wob(t, tMeteorite - 0.1, 3, 5)),
      r: 6 * Math.sin(t * 2.2),
    }),
  });
  carte(1330, 930, "une météorite", {
    layer: "hud",
    fs: 72,
    res: 1,
    tin: tMeteorite - 0.1,
    tout: Q0 + 0.2,
    from: [0, 90, -5],
  });
  // « rarement » : la souris la met sous une cloche de verre, comme un trésor
  group(
    {
      pivot: [CH[0], CH[1]],
      flow: true,
      show: (t) => t > tRarement - 0.25,
      anim: (t) => ({
        y: kf(t, [
          [tRarement - 0.25, -420],
          [tRarement + 0.05, 0, "in"],
        ]),
        sy: 1 - 0.08 * Math.max(0, wob(t, tRarement + 0.05, 3, 6)),
      }),
    },
    () => {
      P({
        pts: [
          [CH[0] - 96, CH[1] + 14],
          [CH[0] - 96, CH[1] - 90],
          [CH[0] - 60, CH[1] - 150],
          [CH[0], CH[1] - 170],
          [CH[0] + 60, CH[1] - 150],
          [CH[0] + 96, CH[1] - 90],
          [CH[0] + 96, CH[1] + 14],
        ],
        smooth: true,
        fill: "#bfe6ff",
        stock: "none",
        lift: 4,
        jmp: 0,
        alpha: 0.34,
      });
      P({
        pts: oval(CH[0], CH[1] - 176, 16, 14, 10),
        smooth: true,
        fill: "#e6c36a",
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rect(CH[0] - 64, CH[1] - 136, 12, 70, 2, 1),
        fill: "#fff",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        alpha: 0.6,
        rot: 14,
      });
    },
  );
  sfx(tRarement + 0.05, "chime", 0.32);
  for (let k = 0; k < 4; k++)
    P({
      pts: starPts(CH[0] - 130 + k * 86, CH[1] - 200 - (k % 2) * 40, 22, 8, 4, 0),
      fill: "#fff6c8",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [CH[0] - 130 + k * 86, CH[1] - 200 - (k % 2) * 40],
      flow: true,
      show: (t) => t > tRarement + 0.1,
      anim: (t) => ({ s: 0.4 + 0.8 * Math.abs(Math.sin(t * 4 + k)) }),
    });
  signe(CH[0] + 40, CH[1] - 300, "?", { r: 40, tin: tSouvent - 0.1, tout: tRarement - 0.2 });
  // ---------- le nounours et la souris, sur la couverture ----------
  nounours(NX, SOL, {
    s: 1.25,
    visage: (t) =>
      t > F0 + 0.1 && t < tEvaporer
        ? 1
        : t > L0 && t < L1
          ? 0
          : t > tNoir - 0.3 && t < tNoir + 0.6
            ? 0
            : 0,
    bras: (t, d) =>
      t < L0
        ? d > 0
          ? 20 +
            120 * E(t, tPluie - 0.1, tPluie + 0.15) * (1 - E(t, PRES - 0.3, PRES)) +
            130 * E(t, tCent - 0.1, tCent + 0.1)
          : 20 + 130 * E(t, tCent - 0.1, tCent + 0.1)
        : t < L1
          ? d > 0
            ? 96
            : 20
          : 20 + 130 * E(t, F0 + 0.1, F0 + 0.3) * (1 - E(t, tEvaporer, tEvaporer + 0.4)),
    anim: (t) => ({
      y:
        -30 * Math.max(0, wob(t, tPluie - 0.1, 2.6, 4)) -
        30 * Math.max(0, wob(t, tCent - 0.05, 2.6, 4)) -
        44 * Math.max(0, wob(t, F0 + 0.1, 2.6, 4)),
      r: 2.5 * Math.sin(t * 1.6),
    }),
  });
  souris(MX, SOL - 4, {
    s: 0.95,
    peur: (t) => t > F0 + 0.1 && t < tEvaporer,
    bras: (t, d) =>
      t < B0
        ? d < 0
          ? 14 + 130 * E(t, tAout + 0.4, tAout + 0.6) * (1 - E(t, LARGE - 0.2, LARGE))
          : 14 + 130 * E(t, tVoit, tVoit + 0.2)
        : 14 +
          136 * E(t, F0 + 0.1, F0 + 0.3) * (1 - E(t, tEvaporer, tEvaporer + 0.4)) +
          100 * E(t, tRarement - 0.3, tRarement - 0.1) * (d > 0 ? 1 : 0),
    anim: (t) => ({
      // après la chute, elle court voir la météorite, par petits bonds
      x: kf(t, [
        [tChute + 0.2, 0],
        [tMeteorite + 0.3, CH[0] - 270 - MX, "io"],
      ]),
      y:
        -30 * Math.max(0, wob(t, F0 + 0.15, 2.6, 4)) -
        (t > tChute + 0.2 && t < tMeteorite + 0.3
          ? 40 * Math.abs(Math.sin((t - tChute - 0.2) * 9))
          : 0),
      r: 3 * Math.sin(t * 2.2),
    }),
  });
  // ---------- la liste de vœux : un long papier qui se déroule ----------
  const LX = NX + 150,
    LY = SOL - 150;
  group(
    {
      pivot: [LX, LY],
      flow: true,
      show: (t) => t > L0 - 0.05 && t < L1 + 0.4,
      anim: (t) => ({ r: 2 * Math.sin(t * 2) }),
    },
    () => {
      P({
        pts: rect(LX - 90, LY, 180, 520, 3, 2),
        fill: "#fffdf6",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1.6,
        pivot: [LX, LY],
        flow: true,
        anim: (t) => ({
          sy: kf(t, [
            [L0, 0.26],
            [tVoeux + 0.3, 0.42, "out"],
            [tPrepare, 0.46],
            [tListe + 0.3, 1, "io"],
          ]),
        }),
        over: (w, h) =>
          `<text x="${w / 2}" y="${46}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${ROUGE}">MES VŒUX</text>` +
          Array.from(
            { length: 14 },
            (_, k) =>
              `<text x="${16}" y="${92 + k * 31}" font-family="Fredoka" font-weight="700" font-size="20" fill="${INK}">${k + 1}.</text><rect x="${50}" y="${80 + k * 31}" width="${f1(60 + 60 * rnd(k))}" height="8" rx="4" fill="#8a94b0"/>`,
          ).join(""),
      });
      // le rouleau, au bout
      P({
        pts: rrect(LX - 100, LY - 14, 200, 30, 14, 3),
        fill: "#efe6d2",
        stock: "sugar",
        lift: 7,
        jmp: 0,
        pivot: [LX, LY],
        flow: true,
        anim: (t) => ({
          y:
            520 *
            kf(t, [
              [L0, 0.26],
              [tVoeux + 0.3, 0.42, "out"],
              [tPrepare, 0.46],
              [tListe + 0.3, 1, "io"],
            ]),
        }),
      });
    },
  );
  sfx(tListe, "glisse", 0.3);
  // ---------- « en août » : la page du calendrier ; « cent à l'heure » : le compteur ----------
  P({
    layer: "hud",
    pts: rrect(140, 110, 330, 300, 18, 4),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: tAout - 0.25,
    tout: LARGE,
    from: [-80, 0, -8],
    rot: -4,
    over: (w, h) =>
      `<rect width="${w}" height="${h * 0.3}" fill="${ROUGE}"/><circle cx="${w * 0.25}" cy="${h * 0.06}" r="10" fill="#8a2a22"/><circle cx="${w * 0.75}" cy="${h * 0.06}" r="10" fill="#8a2a22"/>` +
      `<text x="${w / 2}" y="${h * 0.76}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="120" fill="${INK}">AOÛT</text>`,
  });
  const vues = (t) => 100 * E(t, tVoit - 0.2, tCent + 0.3);
  P({
    layer: "hud",
    pts: rrect(110, 100, 640, 180, 34, 4),
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tVoit - 0.3,
    tout: L0,
    from: [-90, 0, -5],
    over: (w, h) =>
      `<text x="${w * 0.74}" y="${h * 0.66}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#fff6e0">en 1 heure</text>`,
  });
  compteur(140, 122, 3, vues, {
    layer: "hud",
    w: 84,
    h: 136,
    fill: "#fff6e0",
    jmp: 0,
    pad: false,
    g: { tin: tVoit - 0.25, tout: L0, res: 1 },
  });
  sfx(tVoit - 0.2, "compteur", 0.2);
  // ---------- la caméra ----------
  S.cam = camKeys([
    // la pluie d'étoiles filantes : le grand ciel
    [N0 - 0.3, { x: 980, y: 470, z: 0.96 }],
    [PRES - 0.02, { x: 1000, y: 440, z: 1.04 }, "lin"],
    // « la plus connue tombe en août » : les deux amis, de près
    [PRES, { x: NX + 110, y: SOL - 190, z: 1.8 }, "hold"],
    [LARGE - 0.02, { x: NX + 110, y: SOL - 200, z: 1.9 }, "lin"],
    // « par ciel bien noir » : le village s'éteint, le ciel se remplit
    [LARGE, { x: 900, y: 420, z: 0.9 }, "hold"],
    [tNoir + 0.4, { x: 940, y: 400, z: 0.94 }, "lin"],
    [L0 - 0.02, { x: 1000, y: 380, z: 1.02 }, "lin"],
    // la liste de vœux
    [L0, { x: NX + 130, y: SOL - 170, z: 1.7 }, "hold"],
    [tPrepare, { x: NX + 135, y: SOL - 165, z: 1.76 }, "lin"],
    [tListe + 0.4, { x: NX + 150, y: SOL + 40, z: 1.5 }, "io"],
    [L1 + 0.3, { x: NX + 150, y: SOL + 50, z: 1.46 }, "lin"],
    // la boule de feu
    [B0 - 0.3, { x: 940, y: 470, z: 0.94 }, "hold"],
    [F1, { x: 1000, y: 470, z: 0.98 }, "lin"],
    [tEntier, { x: 1160, y: 480, z: 1.08 }, "io"],
    [tChute, { x: CH[0] - 120, y: CH[1] - 190, z: 1.5 }, "io"],
    [tMeteorite + 0.2, { x: CH[0] - 60, y: CH[1] - 90, z: 2.3 }, "io"],
    [Q0 - 0.02, { x: CH[0] - 60, y: CH[1] - 90, z: 2.36 }, "lin"],
    // « ça arrive souvent ? »
    [Q0, { x: CH[0] - 130, y: CH[1] - 140, z: 1.7 }, "hold"],
    [tRarement, { x: CH[0] - 120, y: CH[1] - 140, z: 1.76 }, "lin"],
    [Q1 + 0.3, { x: CH[0] - 60, y: CH[1] - 120, z: 2.0 }, "io"],
  ]);
  S.ones = (t) =>
    (t > F0 - 0.1 && t < F1 + 0.5) ||
    (t > tChute - 0.3 && t < tChute + 0.6) ||
    (t > tListe - 0.1 && t < tListe + 0.6);
}
