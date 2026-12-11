/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor O : rester là-haut. Si la fusée s'arrêtait, elle retomberait ; alors elle se penche et fonce sur le côté,
//           si vite qu'elle tombe… tout autour de la Terre : c'est l'orbite.
{
  const S = set("O", [
    ["sky", 0],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const E0 = T("e"),
    tHaut = cue("e-1", "là-haut"),
    tArrete = cue("e-1", "s'arrête"),
    E2 = cue("e-2") - 0.25,
    tArretait = cue("e-2", "s'arrêtait"),
    tRetombe = cue("e-2", "retomberait"),
    tAlors = cue("e-2", "Alors"),
    tPenche = cue("e-2", "penche"),
    tFonce = cue("e-2", "fonce"),
    tCote = cue("e-2", "côté"),
    tVingt = cue("e-2", "vingt-huit"),
    tMille = cue("e-2", "mille"),
    E3 = cue("e-3") - 0.25,
    tTombe = cue("e-3", "tombe"),
    tTour = cue("e-3", "tour"),
    tToucher = cue("e-3", "toucher"),
    tOrbite = cue("e-3", "orbite"),
    E4 = cue("e-4") - 0.25,
    tHeure = cue("e-4", "heure"),
    tMeme = cue("e-4", "Même"),
    tFilm = cue("e-4", "film"),
    Z0 = T("z");
  const CX = 960,
    CY = 660,
    R = 270, // la Terre
    RO = 410, // l'orbite
    tChute = tArretait - 0.2,
    tPlouf = tRetombe + 0.15,
    tRetour = tAlors - 0.15,
    T1 = 4.2, // durée d'un tour (dans le film !)
    laps = (t) => {
      const d = t - tFonce;
      return d <= 0 ? 0 : d < 1.5 ? (d * d) / 3 / T1 : (d - 0.75) / T1;
    },
    ang = (t) => ((-90 + 360 * laps(t)) * Math.PI) / 180,
    // où est la fusée
    pos = (t) => {
      if (t < tChute) return [CX, lerp(CY - R - 20, CY - RO, EASES.out(lin(t, E0 - 0.2, tArrete)))];
      if (t < tRetour) return [CX, lerp(CY - RO, CY - R + 30, EASES.in(lin(t, tChute, tPlouf)))];
      return [CX + RO * Math.cos(ang(t)), CY + RO * Math.sin(ang(t))];
    };
  S.ones = (t) => t > tPlouf - 0.1 && t < tPlouf + 0.5;
  sfx(E0 + 0.1, "feu", 0.3);
  sfx(tArrete, "tic", 0.5);
  sfx(tChute + 0.2, "whoosh", 0.3);
  sfx(tPlouf, "plouf", 0.5);
  sfx(tRetour, "pop", 0.45);
  sfx(tFonce, "feu", 0.4);
  sfx(tFonce + 0.2, "whoosh", 0.35);
  sfx(tVingt - 0.3, "compteur", 0.35);
  sfx(tOrbite, "chime", 0.45);
  sfx(tHeure - 0.4, "compteur", 0.3);
  sfx(tMeme, "pop", 0.45);
  S.cam = camKeys([
    [E0, { x: CX, y: 380, z: 1.7 }, "hold"],
    [tArrete + 0.3, { x: CX, y: 330, z: 1.9 }],
    [tChute, { x: CX, y: 326, z: 1.95 }, "lin"],
    [tPlouf, { x: CX, y: 420, z: 1.5 }, "in"],
    [tRetour, { x: CX, y: 430, z: 1.45 }, "lin"],
    [tPenche, { x: CX + 40, y: 360, z: 1.7 }],
    [tFonce, { x: CX + 60, y: 356, z: 1.75 }, "lin"],
    [tCote + 0.5, { x: CX, y: 620, z: 0.98 }],
    [E4, { x: CX, y: 610, z: 1.04 }, "lin"],
    [tHeure, { x: CX + 30, y: 600, z: 0.96 }],
    [Z0, { x: CX + 40, y: 596, z: 1.0 }, "lin"],
  ]);
  cielEtoile("sky", { n: 60 });
  // le chemin déjà parcouru : des pointillés tout autour de la Terre
  for (let i = 1; i < 72; i++) {
    const a = ((-90 + i * 5) * Math.PI) / 180,
      x = CX + RO * Math.cos(a),
      y = CY + RO * Math.sin(a);
    P({
      pts: oval(x, y, 8, 8, 8),
      smooth: true,
      fill: "#ffd84a",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => 360 * laps(t) > i * 5 + 4,
      anim: (t) => ({
        s: 1 + 0.5 * Math.max(0, Math.sin(t * 4 - i * 0.3)) * E(t, tOrbite - 0.3, tOrbite),
      }),
    });
  }
  terre(CX, CY, R, { spin: 0.015 });
  // la chute (si elle s'arrêtait) : plouf dans l'océan
  eclabousse(tPlouf, CX, CY - R + 10, 10, { fill: "#8fd3ff", r: 12, v: 420 });
  onomato("PLOUF !", tPlouf, 1120, 130, { size: 140, dur: 0.9 });
  letters("?", CX + 110, CY - RO - 90, {
    size: 110,
    tin: tArrete,
    tout: tChute + 0.1,
    snd: false,
    jmp: 0,
    shift: 2,
  });
  verdict(CX + 150, CY - RO - 40, false, { r: 64, tin: E2 + 0.35, tout: tChute + 0.3, lift: 9 });
  // la fusée
  fusee(CX, CY - RO, {
    s: 0.66,
    show: (t) => t < tPlouf || t > tRetour,
    feu: (t) =>
      E(t, E0, E0 + 0.2) * (1 - E(t, tArrete - 0.2, tArrete)) +
      (t > tRetour ? E(t, tFonce - 0.1, tFonce + 0.2) : 0),
    anim: (t) => {
      const [x, y] = pos(t),
        penche = t > tRetour ? 90 * EASES.io(lin(t, tPenche - 0.3, tPenche + 0.4)) : 0;
      return {
        x: x - CX + (t > E2 + 0.3 && t < tChute ? 6 * Math.sin(t * 40) : 0),
        y: y - (CY - RO) + (t < tChute ? 7 * Math.sin(t * 3) : 0),
        r:
          (t > tFonce ? (ang(t) * 180) / Math.PI + 180 - 90 : 0) +
          penche +
          (t > tChute && t < tRetour ? 160 * EASES.in(lin(t, tChute, tPlouf)) : 0),
        s: t > tRetour ? EASES.back(lin(t, tRetour, tRetour + 0.3)) : 1,
      };
    },
  });
  // « elle tombe » : la flèche bleue montre vers où elle tombe, tout le temps
  P({
    pts: arrowPts(0, 0, 120, 0, 44),
    fill: POIDS,
    stock: "sugar",
    lift: 6,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tTombe - 0.25 && t < E4 + 0.3,
    anim: (t) => ({
      x: CX + (RO - 50) * Math.cos(ang(t)),
      y: CY + (RO - 50) * Math.sin(ang(t)),
      r: (ang(t) * 180) / Math.PI + 180,
      s: EASES.back(lin(t, tTombe - 0.25, tTombe + 0.05)) * (1 + 0.1 * Math.sin(t * 8)),
    }),
  });
  // le compteur de vitesse
  compteur(1180, 110, 5, (t) => 28000 * EASES.out(lin(t, tVingt - 0.4, tMille + 0.4)), {
    layer: "fixed",
    w: 70,
    h: 104,
    sep: 16,
    pad: false,
    g: { tin: tVingt - 0.4, tout: tTombe - 0.4, from: [0, -120, 6], res: 1 },
  });
  letters("km/h", 1640, 122, {
    size: 60,
    tin: tVingt - 0.2,
    tout: tTombe - 0.4,
    layer: "fixed",
    snd: false,
    jmp: 0,
    col: [["#fbf8f0", INK]],
  });
  letters("ORBITE", 120, 110, {
    size: 110,
    tin: tOrbite - 0.15,
    tout: E4 + 0.2,
    layer: "fixed",
    snd: false,
    jmp: 0,
  });
  // une heure et demie : l'horloge
  {
    const hx = 250,
      hy = 300,
      g = {
        layer: "fixed",
        tin: tHeure - 0.5,
        tout: Z0 - 0.05,
        from: [0, -140, 10],
        res: 1,
        jmp: 0,
      },
      tourne = (t) => EASES.io(lin(t, tHeure - 0.4, tHeure + 1.2));
    P({
      ...g,
      pts: oval(hx, hy, 150, 150, 30),
      smooth: true,
      fill: "#e4572e",
      stock: "sugar",
      lift: 7,
    });
    P({
      ...g,
      pts: oval(hx, hy, 122, 122, 30),
      smooth: true,
      fill: "#fbf8f0",
      lift: 2,
      snd: false,
      over: (w, h) =>
        Array.from(
          { length: 12 },
          (_, i) =>
            `<rect x="${w / 2 - 4}" y="10" width="8" height="${i % 3 ? 14 : 26}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
        ).join(""),
    });
    P({
      ...g,
      pts: rect(hx - 8, hy - 62, 16, 70),
      fill: INK,
      lift: 4,
      snd: false,
      pivot: [hx, hy],
      flow: true,
      anim: (t) => ({ r: 45 * tourne(t) }),
    });
    P({
      ...g,
      pts: rect(hx - 6, hy - 104, 12, 114),
      fill: "#d9482f",
      lift: 5,
      snd: false,
      pivot: [hx, hy],
      flow: true,
      anim: (t) => ({ r: 540 * tourne(t) }),
    });
  }
  // « même pas le temps de finir un film » : l'écran, le film pas fini, le pop-corn
  {
    const fx = 1420,
      fy = 200,
      g = {
        layer: "fixed",
        tin: tMeme - 0.2,
        tout: Z0 - 0.05,
        from: [200, -60, 10],
        res: 1,
        jmp: 0,
      };
    P({
      ...g,
      pts: rect(fx, fy, 400, 260, 3, 3),
      fill: "#2b2b2b",
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        `<rect x="18" y="18" width="${w - 36}" height="${h - 70}" fill="#8fd3ff"/><path d="M18 ${h - 52}L${w * 0.3} ${h * 0.34}L${w * 0.48} ${h - 80}L${w * 0.62} ${h * 0.44}L${w - 18} ${h - 52}Z" fill="#3a9d6e"/><circle cx="${w * 0.78}" cy="${h * 0.24}" r="22" fill="#ffd84a"/><rect x="18" y="${h - 34}" width="${w - 36}" height="12" rx="6" fill="#55514a"/><rect x="18" y="${h - 34}" width="${(w - 36) * 0.72}" height="12" rx="6" fill="#e4372e"/><circle cx="${18 + (w - 36) * 0.72}" cy="${h - 28}" r="12" fill="#fbf8f0"/>`,
    });
    [0, 1, 2].forEach((k) =>
      popcorn(fx + 110 + k * 90, fy + 330, {
        s: 0.7,
        seed: k + 3,
        layer: "fixed",
        res: 1,
        tin: tFilm - 0.3 + k * 0.1,
        tout: Z0 - 0.05,
        from: [0, 120, 30],
        jmp: 0,
        anim: (t) => ({ y: -30 * Math.abs(Math.sin(t * 6 + k)) }),
      }),
    );
  }
  label(110, 930, "elle tombe… tout autour de la Terre", { tin: tTour - 0.2, tout: tOrbite - 0.5 });
  label(110, 930, "un tour de Terre en 1 h 30 !", { tin: tHeure - 0.2, tout: Z0 - 0.15 });
}
