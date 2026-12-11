/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor D : au pied de la fusée. 1) sur quoi pousse-t-elle ? ni sur le sol, ni sur l'air : sur ses propres gaz… et elle décolle ;
//           2) pourquoi est-elle si grande ? presque tout son poids, c'est le carburant et l'oxygène (vue en coupe).
// Décor S : là-haut. 1) dans l'espace, le moteur marche encore mieux ; sans oxygène rien ne brûle (la bougie), alors elle
//           emporte le sien ; 2) quand un réservoir est vide, elle le largue : les étages.
{
  const S = set("D", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const D0 = T("d"),
    tSol1 = cue("d-1", "sol"),
    D2 = cue("d-2") - 0.25,
    tNon = cue("d-2", "non"),
    tSol = cue("d-2", "sol"),
    tAir = cue("d-2", "l'air"),
    tPousse = cue("d-2", "pousse"),
    tGaz = cue("d-2", "gaz"),
    tPreuve = cue("d-2", "preuve"),
    tEspace = cue("d-2", "l'espace"),
    D4 = cue("d-4") - 0.25,
    tGrande = cue("d-4", "grande"),
    D5 = cue("d-5") - 0.25,
    tPresque = cue("d-5", "presque"),
    tReserv = cue("d-5", "réservoirs"),
    Q0 = cue("d-5", "quand") - 0.35;
  const RX = 960,
    SOL = 800,
    X2 = 5000,
    feu = (t) => E(t, tPousse - 0.2, tPousse + 0.3),
    monte = (t) => -3400 * EASES.in(lin(t, tGaz - 0.5, tEspace + 0.3));
  sfx(tSol1, "tic", 0.4);
  sfx(tSol, "zap", 0.22);
  sfx(tAir, "zap", 0.22);
  sfx(tPousse - 0.2, "feu", 0.5);
  sfx(tGaz - 0.3, "whoosh", 0.4);
  sfx(tGrande - 0.6, "pop", 0.4);
  [0, 1, 2, 3].forEach((k) => sfx(tPresque + k * 0.22, "tic", 0.45));
  const cam = camKeys([
    [D0, { x: RX, y: 700, z: 1.7 }, "hold"],
    [D2, { x: RX, y: 706, z: 1.8 }, "lin"],
    [tSol + 0.5, { x: RX + 20, y: 700, z: 1.75 }, "lin"],
    [tAir, { x: RX + 150, y: 380, z: 1.3 }],
    [tPousse - 0.3, { x: RX + 140, y: 390, z: 1.33 }, "lin"],
    [tPousse + 0.3, { x: RX, y: 560, z: 1.15 }],
    [tGaz - 0.5, { x: RX, y: 540, z: 1.12 }, "lin"],
    [tEspace + 0.3, { x: RX, y: 540, z: 1.12 }, "lin"],
    // 2) si grande !
    [D4, { x: X2 + 190, y: SOL + 10, z: 5.5 }, "hold"],
    [D4 + 0.8, { x: X2 + 190, y: SOL + 4, z: 5.2 }, "lin"],
    [tGrande + 0.2, { x: X2 + 40, y: 470, z: 1.0 }],
    [D5, { x: X2 + 30, y: 470, z: 1.04 }, "lin"],
    [tPresque, { x: X2, y: 470, z: 1.5 }],
    [Q0, { x: X2, y: 440, z: 1.6 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = cam(t),
      suit = t < D4 ? monte(t) * 0.93 : 0; // la caméra suit la fusée qui monte
    return {
      x: c.x + 5 * Math.sin(t * 43) * (t < D4 ? feu(t) : 0),
      y: c.y + suit + 4 * Math.sin(t * 37) * (t < D4 ? feu(t) : 0),
      z: c.z,
    };
  };
  // ===== 1) sur quoi pousse-t-elle ? =====
  pasDeTir(RX, SOL);
  // le ciel devient noir tout là-haut
  P({
    layer: "board",
    pts: band(RX - 1700, RX + 1700, -3900, -2300, 3, 60, 200),
    fill: "#10142e",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 12; i++) {
    const d = i % 2 ? 1 : -1;
    P({
      pts: blob(0, 0, 90, 70, 9, i, 0.22),
      smooth: true,
      fill: "#fbf8f0",
      lift: 3,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => feu(t) > 0.1 && t < D4,
      anim: (t) => {
        const u = (((t * 0.9 + i / 12) % 1) + 1) % 1;
        return {
          x: RX + d * (60 + 620 * u),
          y: SOL + 20 - 90 * u * u,
          s: (0.4 + 1.5 * u) * feu(t),
          a: 1 - u,
        };
      },
    });
  }
  lanceur(RX, SOL, {
    s: 0.9,
    feu,
    show: (t) => t < D4,
    anim: (t) => ({
      y: monte(t) - 14 * Math.abs(Math.sin((t - D0) * 7)) * (t < D2 ? 1 : 0),
      x: 3 * Math.sin(t * 50) * feu(t),
    }),
  });
  // « elle pousse sur le sol ? » : trois petites flèches qui appuient par terre
  [-70, 0, 70].forEach((dx, k) =>
    force(RX + dx, SOL - 10, 70, 90, GAZ, {
      w: 34,
      tin: tSol1 - 0.3 + k * 0.08,
      tout: tSol + 0.7,
      anim: (t) => ({ y: 10 * Math.abs(Math.sin((t - D0) * 7 + k)) }),
    }),
  );
  letters("?", RX + 150, SOL - 210, {
    size: 110,
    tin: tSol1 + 0.2,
    tout: tNon + 0.1,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  verdict(RX + 170, SOL - 60, false, { r: 60, tin: tSol - 0.1, tout: tPousse - 0.2, lift: 9 });
  // « ni sur l'air »
  cloud(RX + 420, 330, 300, { seed: 77 });
  [0, 1].forEach((k) =>
    force(RX + 120, 300 + k * 80, 120, 0, GAZ, {
      w: 34,
      tin: tAir - 0.45 + k * 0.08,
      tout: tAir + 0.8,
    }),
  );
  verdict(RX + 420, 330, false, { r: 66, tin: tAir - 0.05, tout: tPousse - 0.2, lift: 9 });
  // « sur ses propres gaz »
  force(RX + 230, SOL - 150, 200, 90, GAZ, {
    w: 60,
    tin: tPousse + 0.1,
    tout: tEspace + 0.5,
    anim: (t) => ({ y: monte(t) }),
  });
  force(RX + 230, SOL - 330, 220, -90, POUSSEE, {
    w: 60,
    tin: tPousse + 0.35,
    tout: tEspace + 0.5,
    anim: (t) => ({ y: monte(t), s: 1 + 0.05 * Math.sin(t * 6) }),
  });
  verdict(520, 300, true, {
    r: 76,
    tin: tGaz - 0.25,
    tout: tEspace - 0.4,
    lift: 9,
    layer: "fixed",
  });
  // ===== 2) si grande ! =====
  pasDeTir(X2, SOL);
  lanceur(X2, SOL, { s: 0.9, coupe: (t) => E(t, D5 + 0.1, tPresque) });
  elephant(X2 + 190, SOL + 44, { s: 0.17, anim: (t) => ({ y: -5 * Math.abs(Math.sin(t * 6)) }) });
  // les quatre réservoirs, entourés l'un après l'autre
  [
    [-46, -408, 92, 120],
    [-46, -276, 92, 216],
    [-44, -550, 88, 46],
    [-44, -498, 88, 58],
  ].forEach(([dx, dy, w, h], k) => {
    const x = X2 + dx * 0.9,
      y = SOL + dy * 0.9,
      ww = w * 0.9,
      hh = h * 0.9,
      t0 = tPresque + 0.1 + k * 0.22;
    P({
      pts: [
        [x - 8, y - 8],
        [x + ww + 8, y - 8],
        [x + ww + 8, y + hh + 8],
        [x - 8, y + hh + 8],
        [x - 8, y - 8],
        [x, y],
        [x, y + hh],
        [x + ww, y + hh],
        [x + ww, y],
        [x, y],
      ],
      fill: "#ffd84a",
      lift: 6,
      jmp: 0,
      tin: t0,
      tout: Q0 + 0.2,
      from: [0, 0, 0],
      snd: false,
      pivot: [x + ww / 2, y + hh / 2],
      flow: true,
      anim: (t) => ({ s: 1 + 0.25 * Math.max(0, wob(t, t0, 4, 6)) }),
    });
  });
  // les boosters aussi sont pleins de poudre
  [-1, 1].forEach((d) =>
    P({
      pts: rrect(X2 + d * 81 - 15, SOL - 370, 30, 340, 12),
      fill: "#c9a23a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > D5 + 0.1,
      anim: (t) => ({ a: E(t, D5 + 0.1, tPresque) }),
    }),
  );
  // le passager, tout en haut
  force(X2 + 170, SOL - 570, 110, 180, "#ffd84a", { w: 40, tin: tReserv + 0.5, tout: Q0 + 0.2 });
  label(110, 930, "elle pousse sur ses propres gaz", { tin: tGaz - 0.3, tout: tEspace - 0.5 });
  label(110, 930, "presque tout son poids : carburant et oxygène", {
    tin: tPresque + 0.3,
    tout: Q0 - 0.15,
    fs: 50,
  });
}
{
  const S = set("S", [
    ["sky", 0],
    ["board", 0.5],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const S0 = cue("d-2", "l'espace") - 0.35,
    tEspace = cue("d-2", "l'espace"),
    tRien = cue("d-2", "rien"),
    tMarche = cue("d-2", "marche"),
    tMieux = cue("d-2", "mieux"),
    D3 = cue("d-3") - 0.25,
    tPasAir = cue("d-3", "d'air"),
    tSans = cue("d-3", "sans"),
    tBrule = cue("d-3", "brûle"),
    tAlors = cue("d-3", "Alors"),
    tEmporte = cue("d-3", "emporte"),
    tOxy = cue("d-3", "oxygène", 1),
    tGeant = cue("d-3", "géant"),
    D4 = cue("d-4") - 0.25,
    Q0 = cue("d-5", "quand") - 0.35,
    tVide = cue("d-5", "vide"),
    tHop = cue("d-5", "hop"),
    tLargue = cue("d-5", "largue"),
    tLegere = cue("d-5", "légère"),
    tEtages = cue("d-5", "étages"),
    E0 = T("e");
  const RX = 1060,
    RY = 960, // la fusée dans l'espace (sans ses propulseurs, déjà largués)
    X2 = 5000,
    Y2 = 780,
    BX = 500, // la bougie
    BY = 600,
    tSep1 = tHop - 0.1,
    tSep2 = tLargue + 0.25,
    coupe = (t) => E(t, tAlors, tAlors + 0.6) * (1 - E(t, D4 - 0.3, D4)),
    file = (t) =>
      -260 * E(t, tLegere - 0.3, tEtages) - 900 * EASES.in(lin(t, tEtages + 0.6, E0 + 0.3));
  sfx(S0 + 0.1, "feu", 0.3);
  sfx(tMieux, "chime", 0.4);
  sfx(tBrule - 0.1, "souffle", 0.4);
  sfx(tAlors + 0.2, "pop", 0.4);
  sfx(tOxy, "chime", 0.35);
  sfx(Q0 + 0.2, "feu", 0.3);
  sfx(tSep1, "pop-gros", 0.45);
  sfx(tSep2, "pop-gros", 0.45);
  sfx(tLegere, "whoosh", 0.35);
  sfx(tEtages + 0.3, "pop", 0.4);
  S.cam = camKeys([
    [S0, { x: 960, y: 600, z: 1.0 }, "hold"],
    [tRien - 0.3, { x: 960, y: 590, z: 1.06 }, "lin"],
    [tRien + 0.3, { x: 560, y: 480, z: 1.3 }],
    [tMarche - 0.2, { x: 540, y: 470, z: 1.34 }, "lin"],
    [tMarche + 0.4, { x: 1000, y: 620, z: 1.1 }],
    [D3, { x: 1000, y: 616, z: 1.14 }, "lin"],
    [tPasAir, { x: 640, y: 580, z: 1.5 }],
    [tBrule + 0.5, { x: 620, y: 570, z: 1.6 }, "lin"],
    [tAlors + 0.6, { x: RX - 60, y: 620, z: 1.25 }],
    [tOxy - 0.3, { x: RX - 60, y: 616, z: 1.3 }, "lin"],
    [tOxy + 0.4, { x: RX, y: 650, z: 1.45 }],
    [D4, { x: RX, y: 660, z: 1.52 }, "lin"],
    // 2) les étages
    [Q0, { x: X2, y: 520, z: 1.0 }, "hold"],
    [tHop, { x: X2 + 10, y: 510, z: 1.06 }, "lin"],
    [tLargue + 1.0, { x: X2 + 20, y: 470, z: 0.92 }],
    [tEtages, { x: X2 + 40, y: 300, z: 1.2 }],
    [E0, { x: X2 + 50, y: 200, z: 1.3 }, "lin"],
  ]);
  cielEtoile("sky", { n: 60 });
  // des poussières d'étoiles qui défilent : on avance !
  neigeTombe(22, {
    layer: "sky",
    r: 5,
    v: 0.22,
    fill: "#ffffff",
    alpha: 0.8,
    x0: -100,
    x1: 2020,
    y0: -100,
    y1: 1180,
    seed: 5,
  });
  // ===== 1) dans l'espace =====
  lanceur(RX, RY, {
    s: 0.85,
    boosters: () => 1,
    feu: (t) => (0.8 + 0.35 * E(t, tMarche, tMieux)) * (t < D4 + 0.5 ? 1 : 0),
    coupe,
    show: (t) => t < D4 + 0.5,
    anim: (t) => ({
      y: 8 * Math.sin(t * 1.7) - 40 * E(t, tMarche, tMieux),
      x: 2 * Math.sin(t * 47),
    }),
  });
  verdict(RX + 250, 420, true, { r: 80, tin: tMieux - 0.1, tout: D3 + 0.2, lift: 9 });
  // « rien du tout » : un panneau perdu dans le vide
  letters("RIEN", 360, 420, {
    size: 90,
    tin: tRien - 0.1,
    tout: tMarche + 0.2,
    snd: false,
    jmp: 0,
    col: [["#27316a", "#8fa0d8"]],
  });
  // la bougie : sans air, elle s'éteint
  group(
    {
      pivot: [BX, BY],
      flow: true,
      show: (t) => t > D3 - 0.2 && t < tEmporte,
      anim: (t) => ({
        x:
          -700 * (1 - EASES.out(lin(t, D3 - 0.2, D3 + 0.5))) -
          900 * EASES.in(lin(t, tAlors, tEmporte)),
        y: 14 * Math.sin(t * 1.9),
        r: 5 * Math.sin(t * 1.3),
      }),
    },
    () => {
      P({
        pts: rrect(BX - 34, BY - 60, 68, 190, 14),
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        over: (w, h) => frimousse(w, h * 0.7, 1.3, { bouche: "o" }),
      });
      P({ pts: rect(BX - 3, BY - 84, 6, 28), fill: INK, lift: 1, jmp: 0 });
      group(
        {
          pivot: [BX, BY - 80],
          flow: true,
          show: (t) => t < tBrule + 0.1,
          anim: (t) => ({
            s:
              (1 - 0.5 * E(t, tPasAir - 0.2, tSans) - 0.5 * E(t, tSans, tBrule)) *
              (1 + 0.12 * Math.sin(t * 23)),
          }),
        },
        () => flammes(BX, BY - 80, 70, 110, { n: 1 }),
      );
      // la petite fumée
      [0, 1, 2].forEach((k) =>
        P({
          pts: blob(BX, BY - 110, 22, 18, 8, k, 0.25),
          smooth: true,
          fill: "#b9b3a4",
          alpha: 0.85,
          lift: 1,
          jmp: 0,
          pivot: [BX, BY - 110],
          flow: true,
          show: (t) => t > tBrule + k * 0.15 && t < tBrule + 1.2 + k * 0.15,
          anim: (t) => ({
            y: -140 * lin(t, tBrule + k * 0.15, tBrule + 1.2 + k * 0.15),
            x: 20 * Math.sin(t * 5 + k),
            s: 0.6 + lin(t, tBrule, tBrule + 1.2),
            a: 1 - lin(t, tBrule + 0.5, tBrule + 1.3),
          }),
        }),
      );
    },
  );
  letters("PFFT…", BX - 150, BY - 330, {
    size: 80,
    tin: tBrule,
    tout: tAlors + 0.1,
    snd: false,
    jmp: 0,
  });
  // le réservoir d'oxygène, montré du doigt
  force(RX - 200, RY - 296, 130, 0, "#7fb6ee", { w: 46, tin: tOxy - 0.2, tout: D4 - 0.1 });
  letters("OXYGÈNE", RX - 630, RY - 342, {
    size: 56,
    tin: tOxy - 0.1,
    tout: D4 - 0.1,
    snd: false,
    jmp: 0,
    col: [["#7fb6ee", INK]],
  });
  force(RX + 200, RY - 140, 130, 180, "#f2a05a", { w: 46, tin: tGeant - 0.6, tout: D4 - 0.1 });
  letters("CARBURANT", RX + 212, RY - 180, {
    size: 44,
    tin: tGeant - 0.5,
    tout: D4 - 0.1,
    snd: false,
    jmp: 0,
    col: [["#f2a05a", INK]],
  });
  // ===== 2) les étages =====
  // la Terre, toute ronde, en bas
  P({
    pts: oval(X2, 3300, 2500, 2500, 60),
    smooth: true,
    fill: "#8fd3ff",
    alpha: 0.35,
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(X2, 3340, 2460, 2460, 60),
    smooth: true,
    fill: "#2f7fc0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  [-700, 300, 900].forEach((dx, i) =>
    cloud(X2 + dx, 1010 + (i % 2) * 60 + Math.abs(dx) * 0.08, 380, { seed: i + 61 }),
  );
  lanceur(X2, Y2, {
    s: 0.7,
    feu: (t) => (t < tVide ? 0.9 : 0.9 - 0.5 * E(t, tVide - 0.3, tSep1)),
    feu2: (t) => E(t, tSep2 + 0.3, tSep2 + 0.7) * (1 + 0.2 * E(t, tLegere - 0.3, tLegere)),
    boosters: (t) => EASES.out(lin(t, tSep1, tSep1 + 1.6)),
    etage: (t) => EASES.out(lin(t, tSep2, tSep2 + 1.8)),
    coiffe: (t) => EASES.out(lin(t, tEtages + 0.3, tEtages + 1.4)),
    show: (t) => t > Q0 - 0.5,
    anim: (t) => ({
      r: 8,
      y: file(t) + 6 * Math.sin(t * 2.1),
      x: -file(t) * 0.14 + 2 * Math.sin(t * 45),
      s: 1 + 0.03 * Math.max(0, wob(t, tSep1, 4, 6), wob(t, tSep2, 4, 6)),
    }),
  });
  [
    [tSep1, -150, -120],
    [tSep1, 150, -120],
    [tSep2, 0, -280],
  ].forEach(([t0, dx, dy], k) =>
    P({
      pts: starPts(X2 + dx, Y2 + dy, 70, 26, 8, k),
      fill: "#ffffff",
      lift: 7,
      jmp: 0,
      tin: t0,
      tout: t0 + 0.2,
      from: [0, 0, 40],
      snd: false,
    }),
  );
  letters("1", X2 - 420, 660, {
    size: 100,
    tin: tSep1 + 0.5,
    tout: tEtages + 0.5,
    snd: false,
    jmp: 0,
    shift: 1,
  });
  letters("2", X2 + 330, 560, {
    size: 100,
    tin: tSep2 + 0.6,
    tout: tEtages + 0.5,
    snd: false,
    jmp: 0,
    shift: 4,
  });
  onomato("HOP !", tSep1, 1240, 160, { size: 140, dur: 0.8 });
  label(110, 930, "dans l'espace : pas d'air… donc pas d'oxygène", {
    tin: tPasAir - 0.2,
    tout: tAlors - 0.1,
    fs: 50,
  });
  label(110, 930, "réservoir vide ? largué ! ce sont les étages", {
    tin: tEtages - 0.3,
    tout: E0 - 0.15,
    fs: 50,
  });
}
