/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor R : l'air écrasé. Le grain fonce (il est au milieu de l'image, c'est l'air qui lui arrive dessus).
//       Les molécules d'air n'ont pas le temps de s'écarter : elles s'entassent devant lui, serrées, et elles chauffent
//       (bleu, puis orange, puis presque blanc). Retour plus tard : « là-haut, des milliers de degrés », et ça brille. =====
{
  const S = set(
    "R",
    [
      ["sky", 0.1],
      ["far", 0.4],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.8 },
  );
  const R0 = COUPE.AIR,
    tVa = cue("c-3", "va"),
    tTemps = cue("c-3", "temps"),
    tEcarter = cue("c-3", "écarter"),
    tEcrase = cue("c-3", "écrasé"),
    tEcraseV = cue("c-3", "écrase", 1),
    tChauffe = cue("c-3", "chauffe"),
    Q0 = COUPE.CHAUFFE,
    tChauffeQ = cue("c-4", "chauffe"),
    tEcraseQ = cue("c-4", "écrasé"),
    R1 = COUPE.POMPE,
    // le retour : là-haut
    L0 = COUPE.LAHAUT,
    tPareil = cue("c-5", "pareil"),
    tMille = cue("c-5", "mille"),
    tPire = cue("c-5", "pire"),
    tMonte = cue("c-5", "monte"),
    tMilliers = cue("c-5", "milliers"),
    tDegres = cue("c-5", "degrés"),
    tBriller = cue("c-5", "briller"),
    L1 = COUPE.TRAIT,
    // le dernier retour : le grain s'évapore dans l'air brûlant
    V0 = COUPE.EVAPORE,
    tEvapore = cue("c-7", "évapore"),
    V1 = COUPE.FINI,
    fond = (t) => (t < V0 ? 0 : E(t, V0 + 0.15, V1 - 0.05)), // 0 → 1 : il a fondu
    GX = 700,
    GY = 540,
    RG = 150;
  // ---------- le fond : le noir de la très haute altitude, la Terre tout en bas ----------
  P({
    layer: "sky",
    pts: rect(-1600, -900, 5200, 2900),
    fill: "#0b0f28",
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  semis(-900, -500, 2900, 900, 80, { layer: "sky", r: 8, seed: 12 });
  // l'horizon rond de la Terre, et la fine couche bleue de l'air
  lueur(960, 2250, 2600, 1200, "#4a8ad8", { layer: "sky", a: 0.7 });
  P({
    layer: "far",
    pts: oval(960, 3700, 2800, 2800, 90),
    smooth: true,
    fill: "#2a5a9a",
    stock: "coton",
    lift: 0,
    jmp: 0,
    res: 0.5,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, k) =>
          `<ellipse cx="${f1(w * (0.3 + 0.05 * k))}" cy="${f1(h * (0.012 + 0.006 * rnd(k)))}" rx="${f1(90 + 80 * rnd(k * 3))}" ry="${f1(16 + 10 * rnd(k))}" fill="${k % 2 ? "#5fa36a" : "#e8eef8"}" opacity=".7"/>`,
      ).join(""),
  });
  // les traits de vitesse : tout l'air défile vers le grain
  traitsVitesse(-300, -100, 2600, 1180, 26, 2400, { layer: "far", len: 380, fill: "#8fb8ff" });
  // ---------- les molécules qui passent au large (en haut et en bas) : elles filent sans être gênées ----------
  for (let k = 0; k < 14; k++) {
    const haut = k % 2 === 0,
      y = haut ? 60 + 190 * rnd(k * 3 + 1) : 830 + 200 * rnd(k * 3 + 1),
      v = 1500 + 500 * rnd(k * 7),
      ph = 3200 * rnd(k * 5 + 2);
    molAir(0, y, 26, {
      anim: (t) => ({ x: 2500 - ((((t * v + ph) % 3200) + 3200) % 3200) }),
    });
  }
  // ---------- la traînée lumineuse derrière le grain (elle s'allume quand l'air brille) ----------
  const brille = (t) => (t < L0 ? 0 : E(t, tBriller - 0.6, tBriller + 0.3));
  P({
    pts: [
      [GX - 2600, GY],
      [GX + 150, GY - 120],
      [GX + 210, GY],
      [GX + 150, GY + 120],
    ],
    fill: "#fff3b0",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    res: 0.6,
    pivot: [GX, GY],
    flow: true,
    show: (t) => t > L0,
    anim: (t) => ({ a: 0.95 * brille(t), sy: 0.6 + 0.5 * brille(t) + 0.06 * Math.sin(t * 30) }),
  });
  // ---------- le coussin d'air écrasé : les places où les molécules s'entassent, devant le grain ----------
  const places = [];
  [
    [RG + 36, 16, 4],
    [RG + 86, 13, 5],
    [RG + 136, 11, 6],
  ].forEach(([rad, pas, n], j) => {
    for (let i = -n; i <= n; i++)
      places.push({
        rad,
        ang: i * pas,
        j,
        ordre: j * 2 + Math.abs(i) * 0.9 + rnd(j * 31 + i + 40) * 0.6,
      });
  });
  places.sort((a, b) => a.ordre - b.ordre);
  const N = places.length,
    tPlein = tEcrase - 0.25, // tout le monde est entassé juste avant « écrasé »
    chaleur = (t) =>
      t < L0
        ? 0.62 * E(t, tEcraseV - 0.3, tChauffe + 0.2) // orange à « ça chauffe »
        : 0.62 + 0.38 * E(t, tMille - 0.2, tPire + 0.2); // blanc à « mille fois pire »
  places.forEach((p, i) => {
    const a = (p.ang * Math.PI) / 180,
      sx = GX + p.rad * Math.cos(a),
      sy = GY + p.rad * Math.sin(a),
      arrive = tVa + 0.35 + (i / N) * (tPlein - tVa - 0.35),
      lane = GY + (sy - GY) * 0.85 + 40 * (rnd(i * 3) - 0.5);
    molAir(sx, sy, 27, {
      chaud: (t) => (t < arrive + 0.3 ? 0 : chaleur(t) * (p.j === 0 ? 1.15 : p.j === 1 ? 1 : 0.86)),
      anim: (t) => {
        if (t < arrive) {
          // elle arrive de la droite, à toute vitesse, sur sa ligne
          const d = (arrive - t) * 1700;
          return { x: d, y: (lane - sy) * Math.min(1, d / 300), o: d > 2400 ? 0 : 1 };
        }
        // entassée : elle s'écrase contre les autres, puis tremble (de plus en plus fort quand elle chauffe)
        const c = chaleur(t),
          tr = 2 + 7 * c,
          ec = 1 - 0.24 * E(t, arrive, arrive + 0.25);
        return {
          x: -14 * Math.max(0, wob(t, arrive, 3, 6)) + tr * Math.sin(t * 41 + i * 2.1),
          y: tr * Math.sin(t * 37 + i * 1.3),
          sx: ec,
          sy: 2 - ec - 0.06,
          r: p.ang,
        };
      },
    });
  });
  // la lueur de l'air chaud, devant le grain : orange, puis blanche, puis éblouissante
  lueur(GX + RG + 70, GY, 420, 520, "#ff8a1f", {
    a: 0.75,
    flow: true,
    anim: (t) => ({
      a: chaleur(t) < 0.05 ? 0 : Math.min(1, chaleur(t) * 1.3) * (0.85 + 0.15 * Math.sin(t * 17)),
    }),
  });
  lueur(GX + RG + 60, GY, 560, 640, "#fff6d0", {
    a: 0.95,
    flow: true,
    show: (t) => t > L0,
    anim: (t) => ({
      a: E(t, tMille - 0.2, tPire + 0.3) * 0.6 + 0.4 * brille(t),
      s: 1 + 1.3 * brille(t) + 0.05 * Math.sin(t * 23),
    }),
  });
  // des rayons, quand ça brille
  P({
    pts: starPts(GX + RG + 40, GY, 760, 150, 12, 0.2),
    fill: "#fffbe0",
    stock: "none",
    lift: 0,
    jmp: 0,
    rim: false,
    shade: 0,
    res: 0.6,
    alpha: 0.55,
    pivot: [GX + RG + 40, GY],
    flow: true,
    show: (t) => t > tBriller - 0.5,
    anim: (t) => ({ s: 0.3 + 0.75 * brille(t) + 0.04 * Math.sin(t * 19), r: t * 24, a: brille(t) }),
  });
  // ---------- le grain ----------
  grain(GX, GY, RG, {
    regard: 0.9,
    visage: (t) => (t < tEcraseV - 0.2 ? 1 : t < L0 ? 2 : t < tBriller - 0.4 ? 2 : 3),
    show: (t) => fond(t) < 0.97,
    anim: (t) => ({
      x: 4 * Math.sin(t * 47) + 40 * fond(t),
      y: 4 * Math.sin(t * 39) + 10 * Math.sin(t * 2.6),
      r: 3 * Math.sin(t * 4) + 40 * fond(t),
      s: 1 - 0.9 * fond(t),
    }),
  });
  // la vapeur du grain : de petits nuages gris qui partent en arrière
  for (let k = 0; k < 10; k++)
    P({
      pts: blob(GX - 40, GY, 60, 46, 9, k, 0.2),
      smooth: true,
      fill: k % 2 ? "#b9b0a8" : "#d8d0c8",
      stock: "coton",
      lift: 2,
      jmp: 0,
      alpha: 0.85,
      pivot: [GX - 40, GY],
      flow: true,
      show: (t) => t > V0 + 0.1 && t < V1 + 0.3,
      anim: (t) => {
        const u = (((t * 1.5 + k / 10) % 1) + 1) % 1;
        return {
          x: -700 * u,
          y: (k - 4.5) * 44 * u,
          s: (0.3 + 1.1 * u) * (1 - 0.6 * fond(t)),
          a: 1 - u,
        };
      },
    });
  sfx(V0 + 0.2, "gresille", 0.3);
  // des gouttes de sueur qui s'envolent derrière lui quand ça chauffe
  for (let k = 0; k < 5; k++)
    P({
      pts: gouttePts(GX - RG - 30, GY - 120 + k * 60, 16),
      fill: "#9fd8ff",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      rot: 90,
      pivot: [GX - RG - 30, GY - 120 + k * 60],
      flow: true,
      show: (t) => chaleur(t) > 0.3,
      anim: (t) => {
        const u = (((t * 1.3 + k * 0.23) % 1) + 1) % 1;
        return { x: -520 * u, y: (k - 2) * 40 * u, a: 1 - u, s: 1 - 0.4 * u };
      },
    });
  // ---------- les cartes ----------
  carte(1420, 190, "pas le temps de s'écarter !", {
    layer: "hud",
    fs: 58,
    res: 1,
    tin: tTemps - 0.25,
    tout: tEcrase - 0.35,
    rot: 2,
  });
  carte(1480, 190, "de l'air écrasé", {
    layer: "hud",
    fs: 64,
    res: 1,
    tin: tEcrase - 0.15,
    tout: tEcraseV - 0.45,
    rot: -2,
  });
  signe(GX + 520, GY - 150, "?", { tin: tChauffeQ - 0.1, tout: R1 + 0.3, r: 34 });
  sfx(R0 + 0.1, "whoosh", 0.3);
  sfx(tChauffe, "gresille", 0.3);
  // ---------- le thermomètre (« des milliers de degrés ») : il grimpe, et son bout éclate ----------
  const TX = 1640,
    TY0 = 880, // le bas
    TH = 620, // la hauteur du tube
    niveau = (t) => 0.12 + 0.88 * E(t, tMonte - 0.3, tDegres + 0.1),
    th = { layer: "hud", jmp: 0, res: 1, tin: tMonte - 0.5, tout: L1, from: [140, 0, 4] };
  P({
    ...th,
    pts: rrect(TX - 46, TY0 - TH - 40, 92, TH + 60, 44, 6),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
  });
  P({
    ...th,
    snd: false,
    pts: oval(TX, TY0 + 30, 74, 74, 22),
    smooth: true,
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
  });
  P({
    ...th,
    snd: false,
    pts: oval(TX, TY0 + 30, 52, 52, 20),
    smooth: true,
    fill: ROUGE,
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
  });
  P({
    ...th,
    snd: false,
    pts: rect(TX - 22, TY0 - TH, 44, TH + 10),
    fill: ROUGE,
    stock: "none",
    lift: 0,
    rim: false,
    shade: 0,
    pivot: [TX, TY0 + 10],
    flow: true,
    anim: (t) => ({ sy: niveau(t) }),
  });
  for (let k = 0; k < 6; k++)
    P({
      ...th,
      snd: false,
      pts: rect(TX + 30, TY0 - 40 - k * 104, 34, 8),
      fill: INK,
      stock: "none",
      lift: 0,
      rim: false,
      shade: 0,
    });
  // le bout qui éclate
  aie(TX, TY0 - TH - 30, tDegres + 0.1, { layer: "hud", n: 7, R: 190, r: 26 });
  sfx(tDegres + 0.1, "pop", 0.4);
  carte(1130, 140, "des milliers de degrés", {
    layer: "hud",
    fs: 62,
    res: 1,
    tin: tMilliers - 0.1,
    tout: L1,
    rot: -2,
  });
  sfx(tBriller - 0.3, "chime", 0.34);
  // ---------- la caméra ----------
  S.cam = camKeys([
    // l'air arrive, s'entasse
    [R0 - 0.3, { x: 1000, y: 540, z: 0.92 }],
    [tTemps, { x: 980, y: 540, z: 1.0 }, "lin"],
    [tEcrase - 0.3, { x: GX + 260, y: GY, z: 1.3 }, "io"],
    [tEcraseV - 0.4, { x: GX + 250, y: GY, z: 1.36 }, "lin"],
    [tChauffe + 0.2, { x: GX + 210, y: GY, z: 1.6 }, "io"],
    [Q0 - 0.02, { x: GX + 210, y: GY, z: 1.64 }, "lin"],
    // la question de Zoé : les molécules de tout près
    [Q0, { x: GX + 250, y: GY - 30, z: 2.5 }, "hold"],
    [R1 + 0.3, { x: GX + 270, y: GY - 40, z: 2.75 }, "lin"],
    // là-haut : c'est pareil, en mille fois pire
    [L0 - 0.3, { x: GX + 300, y: GY + 20, z: 1.1 }, "hold"],
    [tMille, { x: GX + 280, y: GY + 20, z: 1.2 }, "lin"],
    [tPire + 0.3, { x: GX + 240, y: GY, z: 1.42 }, "io"],
    [tMonte - 0.3, { x: GX + 250, y: GY, z: 1.42 }, "lin"],
    [tMonte + 0.3, { x: GX + 420, y: GY + 20, z: 0.95 }, "io"],
    [tBriller - 0.5, { x: GX + 400, y: GY + 20, z: 0.9 }, "lin"],
    [tBriller + 0.3, { x: GX + 200, y: GY + 60, z: 0.62 }, "io"],
    [L1 + 0.3, { x: GX + 160, y: GY + 60, z: 0.58 }, "lin"],
    // le grain s'évapore
    [V0 - 0.02, { x: GX + 60, y: GY, z: 1.1 }, "hold"],
    [V1 + 0.3, { x: GX + 100, y: GY, z: 1.5 }, "lin"],
  ]);
  S.ones = (t) => t < tEcrase || (t > L0 && t < L1) || (t > V0 && t < V1);
}
