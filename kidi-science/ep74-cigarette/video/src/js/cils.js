/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// ===== Décor C : dans un tuyau des poumons. La paroi est tapissée de cils : de petits poils qui battent et poussent
//       les saletés vers la sortie, comme un tapis roulant. La fumée les endort, les saletés s'entassent ;
//       il ne reste que la toux pour tout chasser. À la fin (quelques mois après l'arrêt), ils balaient à nouveau. =====
{
  const S = set(
    "C",
    [
      ["sky", 0.1],
      ["world", 1],
      ["hud", 0],
    ],
    { res: 1.5 },
  );
  const M0 = COUPE.MENAGE,
    tMenage = cue("c-1", "ménage"),
    C0 = COUPE.CILS,
    tCils = cue("c-2", "cils"),
    tPoils = cue("c-2", "poils"),
    BA = COUPE.BATTENT,
    TA = COUPE.TAPIS,
    tHaut = cue("c-2", "haut"),
    tTapis = cue("c-2", "tapis", 1),
    tJour = cue("c-2", "Jour"),
    tNuit = cue("c-2", "nuit"),
    BL = COUPE.BALAIS,
    tBalais = cue("c-3", "balais"),
    tTrop = cue("c-3", "Trop"),
    EN = COUPE.ENDORT,
    tEndort = cue("c-4", "endort"),
    tMoins = cue("c-4", "moins"),
    tTout = cue("c-4", "tout"),
    tRestent = cue("c-4", "restent"),
    SO = COUPE.SORTENT,
    tSortent = cue("c-5", "sortent"),
    TX = COUPE.TOUX,
    tToussant = cue("c-6", "toussant"),
    MA = COUPE.MATIN,
    RE = COUPE.REVEIL,
    tReveilles = cue("c-6", "réveillés"),
    tChasser = cue("c-6", "chasser"),
    GZ = COUPE.GAZ,
    // quelques mois après l'arrêt
    MO = COUPE.MOIS,
    tMois = cue("f-2", "mois"),
    tBalayer = cue("f-2", "balayer"),
    RO = COUPE.ROSES,
    BASE = 790, // le pied des cils
    HC = 124, // leur hauteur
    PAS = 30,
    NC = 92,
    X0 = -330,
    // l'entrain des cils : 1 = ils balaient ; 0 = ils dorment
    actif = (t) =>
      t < EN
        ? 1
        : t < RE
          ? 1 - E(t, tEndort - 0.2, tTout + 0.2)
          : t < MO - 1
            ? 0.4 * E(t, tReveilles - 0.6, tReveilles + 0.2)
            : 0.5 + 0.5 * E(t, tMois, tBalayer),
    // les deux quintes de toux : un grand coup de vent vers la sortie (à gauche)
    // (la seconde finit, « KOF ! » compris, avant le passage filé vers le plan suivant)
    quintes = [TX + 0.12, tChasser - 0.35],
    vent = (t) =>
      quintes.reduce(
        (m, q) =>
          Math.max(m, t > q && t < q + 1.1 ? Math.sin(Math.PI * lin(t, q, q + 1.1)) ** 0.7 : 0),
        0,
      );
  // le chemin parcouru par le tapis roulant (on additionne l'entrain image par image)
  const DIST = [0];
  for (let i = 1; i <= Math.ceil(SCHED.total * 30) + 2; i++)
    DIST[i] = DIST[i - 1] + actif(i / 30) / 30;
  const avance = (t) => DIST[Math.max(0, Math.round(t * 30))] ?? 0;
  // les poussières ne roulent qu'une fois posées sur le tapis
  const roule = (t) => Math.max(0, avance(t) - avance(C0 + 0.5));
  // ---------- le fond : l'intérieur du tuyau ----------
  P({
    layer: "sky",
    pts: rect(-1500, -1000, 5000, 3200),
    fill: "#4a2f44",
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.3,
  });
  for (let k = 0; k < 5; k++)
    lueur(-300 + k * 620, 300 + 200 * rnd(k), 900, 600, k % 2 ? "#b05f7a" : "#8a5fb0", {
      layer: "sky",
      a: 0.3,
    });
  // la paroi du haut (on en voit le bord) et la paroi du bas, avec ses cellules
  const paroi = (y, h, haut) =>
    P({
      pts: rect(-700, y, 3400, h, 3, 2),
      fill: ROSE2,
      stock: "sugar",
      lift: 3,
      jmp: 0,
      res: 0.8,
      over: (w, hh) =>
        Array.from(
          { length: 40 },
          (_, i) =>
            `<rect x="${f1(i * 86 + 6)}" y="${haut ? hh - 116 : 12}" width="76" height="104" rx="20" fill="${ROSE}"/><circle cx="${f1(i * 86 + 44)}" cy="${haut ? hh - 60 : 68}" r="15" fill="${ROSE2}"/>`,
        ).join(""),
    });
  paroi(-500, 520, true);
  // les cils de la paroi du haut (ils pendent ; on ne les anime pas un par un : une frange qui ondule)
  for (let k = 0; k < 46; k++)
    P({
      pts: rrect(-320 + k * 60, 20, 12, 90, 5, 2),
      fill: "#ffe9dc",
      stock: "none",
      lift: 1,
      jmp: 0,
      pivot: [-314 + k * 60, 20],
      flow: true,
      anim: (t) => ({
        r: 22 * actif(t) * Math.sin(t * 8 - k * 0.6) - 50 * vent(t) + 30 * (1 - actif(t)),
      }),
    });
  const V_TAPIS = 300; // px par seconde quand les cils balaient
  // ---------- la fumée (elle arrive par la droite et s'installe) ----------
  for (let k = 0; k < 6; k++)
    bouffee(300 + k * 330, 330 + 90 * (k % 2), 200, {
      seed: k + 1,
      n: 5,
      lift: 2,
      alpha: 0.8,
      show: (t) => (t > EN - 0.2 && t < MA) || (t > RE - 0.5 && t < GZ + 0.4),
      anim: (t) => ({
        x:
          t < MA
            ? 2400 * (1 - E(t, EN - 0.2, tEndort + 0.5 + k * 0.1)) - 700 * vent(t)
            : -900 * vent(t) + 60 * Math.sin(t * 0.7 + k),
        y: 20 * Math.sin(t * 1.3 + k),
        a: t < MA ? 1 : 0.7,
      }),
    });
  // ---------- le mucus : une couche collante posée sur les cils, qui porte les saletés ----------
  {
    const haut = [],
      bas = [];
    for (let i = 0; i <= 68; i++) {
      const x = -700 + i * 50;
      haut.push([x, BASE - HC - 40 + 7 * Math.sin(i * 0.9)]);
      bas.unshift([x, BASE - HC + 16 + 6 * Math.sin(i * 1.3 + 1)]);
    }
    P({
      pts: [...haut, ...bas],
      smooth: true,
      fill: "#f6f0b4",
      stock: "none",
      lift: 1,
      jmp: 0,
      alpha: 0.62,
      flow: true,
      anim: (t) => ({
        x: -((V_TAPIS * avance(t)) % 100),
        y: 5 * Math.sin(t * 3) + 46 * (1 - actif(t)),
      }),
    });
  }
  // ---------- les saletés : des poussières à visage, portées vers la sortie (à gauche) ----------
  const W = 2700,
    V = V_TAPIS,
    // au début, elles flottent dans le tuyau ; elles se posent sur le tapis à « les cils »
    flotte = (t) => 1 - E(t, C0 + 0.1, C0 + 0.9);
  for (let k = 0; k < 8; k++) {
    const x0 = X0 + ((k + 0.5) / 8) * W + 60 * rnd(k),
      r = 30 + 12 * rnd(k * 3);
    bille(0, 0, r, k % 2 ? "#8a7f78" : "#6f6660", {
      lift: 4,
      visage: (t) => (vent(t) > 0.2 ? 1 : actif(t) < 0.3 ? 0 : 2),
      anim: (t) => {
        // elle avance avec le tapis ; un coup de toux l'emporte
        const emporte = quintes.reduce((s, q) => s + 2600 * E(t, q + 0.15, q + 1.0), 0),
          x = X0 + ((((x0 - X0 - V * roule(t)) % W) + W) % W) - emporte,
          sommeil = 1 - actif(t);
        const fl = flotte(t);
        return {
          x: x + 40 * fl * Math.sin(t * 1.1 + k),
          y:
            BASE -
            HC -
            34 -
            r * 0.7 +
            44 * sommeil -
            10 * Math.abs(Math.sin(t * 9 + k)) * actif(t) * (1 - fl) -
            120 * vent(t) -
            fl * (170 + 150 * rnd(k * 7) + 30 * Math.sin(t * 1.7 + k * 2)),
          r: -320 * roule(t) + 200 * vent(t) + 14 * fl * Math.sin(t * 1.3 + k),
        };
      },
    });
  }
  // ---------- les cils : chacun pivote à son pied ; à « des balais ! », ils en portent un ----------
  for (let k = 0; k < NC; k++) {
    const cx = X0 + k * PAS;
    group(
      {
        pivot: [cx, BASE],
        flow: true,
        anim: (t) => {
          const a = actif(t);
          // le battement : un coup rapide vers la gauche, un retour lent (une vague passe de cil en cil)
          // (amplitude × pas de phase assez petits pour que deux voisins ne se croisent jamais)
          const ph = t * 9 - k * 0.3,
            coup = Math.sin(ph) + 0.25 * Math.sin(2 * ph);
          return {
            r: -6 + 17 * a * coup + 62 * (1 - a) * (k % 2 ? 1 : 0.86) - 66 * vent(t),
            sy: 1 - 0.1 * (1 - a),
          };
        },
      },
      () => {
        P({
          pts: rrect(cx - 6, BASE - HC, 12, HC + 6, 6, 2),
          fill: k % 2 ? "#ffe9dc" : "#fff3ea",
          stock: "none",
          lift: 2,
          jmp: 0,
        });
        // le petit balai
        P({
          pts: [
            [cx - 7, BASE - HC],
            [cx + 7, BASE - HC],
            [cx + 17, BASE - HC - 30],
            [cx - 17, BASE - HC - 30],
          ],
          fill: "#e6c36a",
          stock: "none",
          lift: 1,
          jmp: 0,
          show: (t) => t > tBalais - 0.15 + (k % 12) * 0.02 && t < EN,
          over: (w, h) =>
            `<path d="M${w * 0.3} 0v${h}M${w * 0.5} 0v${h}M${w * 0.7} 0v${h}" stroke="#b9903a" stroke-width="2"/>`,
        });
      },
    );
  }
  // celles qui s'entassent quand les cils dorment
  const TASX = 1150;
  for (let k = 0; k < 9; k++) {
    const tx = TASX + (k % 5) * 62 - 130 + (k > 4 ? 30 : 0),
      ty = BASE - 70 - (k > 4 ? 56 : 0),
      t0 = tMoins + (k / 9) * (tRestent + 0.4 - tMoins),
      r = 30 + 8 * rnd(k);
    bille(tx, 0, r, k % 2 ? "#7a7068" : "#8a7f78", {
      lift: 5,
      show: (t) => (t > t0 && t < MA) || (t > RE - 0.5 && t < GZ + 0.4),
      visage: (t) => (vent(t) > 0.2 ? 1 : 0),
      anim: (t) => {
        const q = t < MA ? quintes[0] : quintes[1],
          parti = E(t, q + 0.15 + k * 0.03, q + 0.9 + k * 0.03);
        return {
          x: -2400 * parti,
          y:
            kf(t, [
              [t0, 200],
              [t0 + 0.5, ty, "in"],
            ]) -
            (t < t0 + 0.5 ? 0 : 0) -
            500 * Math.sin(Math.PI * Math.min(1, parti * 1.4)) * (parti > 0 ? 0.5 : 0),
          sy: 1 - 0.14 * Math.max(0, wob(t, t0 + 0.5, 3, 6)),
          r: 500 * parti,
        };
      },
    });
  }
  paroi(BASE - 6, 700, false);
  sfx(tBalais - 0.15, "pop", 0.3);
  // le frottement des cils : de tout près, puis sur le tapis roulant, puis avec les balais
  sfx(BA, "balai", 0.3);
  sfx(TA + 0.2, "balai", 0.16);
  sfx(BL + 0.3, "balai", 0.2);
  sfx(MO + 0.6, "balai", 0.2);
  // ils dorment : de petits « z » qui montent
  for (let k = 0; k < 5; k++)
    P({
      pts: rect(700 + k * 190, BASE - 150, 60, 60, 2, 1),
      fill: "none",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [730 + k * 190, BASE - 120],
      flow: true,
      show: (t) => (t > tTout - 0.3 && t < TX) || (t > RE && t < tReveilles - 0.3),
      free: `<text x="${730 + k * 190}" y="${BASE - 110}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${40 + 8 * (k % 2)}" fill="#fff6e0">z</text>`,
      anim: (t) => {
        const u = (((t * 0.5 + k / 5) % 1) + 1) % 1;
        return {
          y: -170 * u,
          x: 30 * Math.sin(u * 6 + k),
          a: Math.sin(Math.PI * u),
          s: 0.6 + 0.7 * u,
        };
      },
    });
  // le vent de la toux : de grands traits qui filent vers la sortie
  for (let k = 0; k < 16; k++) {
    const y = 80 + 36 * k,
      len = 300 + 300 * rnd(k);
    P({
      pts: [
        [0, y - 7],
        [len, y],
        [0, y + 7],
      ],
      fill: "#fff6e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.7,
      flow: true,
      show: (t) => vent(t) > 0.02,
      anim: (t) => {
        const q = quintes.find((qq) => t > qq && t < qq + 1.1) ?? 0,
          u = ((((t - q) * (1.6 + rnd(k)) + rnd(k * 3)) % 1) + 1) % 1;
        return { x: 2500 - 3200 * u, a: vent(t) };
      },
    });
  }
  quintes.forEach((q, k) => {
    // (la première toux s'entend ici ; son « KOF ! » s'affiche au plan suivant, à la fenêtre du monsieur)
    if (k) onomato("KOF !", q + 0.1, 520, 300, { size: 150, k, dur: 0.75 });
    sfx(q, "toux", 0.4);
    sfx(q + 0.05, "whoosh", 0.36);
  });
  // la flèche : la sortie est par là
  P({
    layer: "hud",
    pts: arrowPts(470, 190, 250, 190, 64),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tHaut - 0.5,
    tout: BL,
    from: [80, 0, 0],
    flow: true,
    anim: (t) => ({ x: -16 * Math.abs(Math.sin(t * 5)) }),
  });
  signe(TASX + 20, BASE - 330, "?", { tin: tSortent - 0.3, tout: TX - 0.3 });
  // « jour et nuit » : un soleil, puis une lune
  P({
    layer: "hud",
    pts: oval(1700, 180, 86, 86, 26),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tJour - 0.15,
    tout: tNuit - 0.1,
    from: [0, -120, 0],
    to: [0, -120, 0],
  });
  P({
    layer: "hud",
    pts: oval(1700, 180, 86, 86, 26),
    smooth: true,
    fill: "#2f3a5a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    res: 1,
    tin: tNuit - 0.1,
    tout: BL,
    from: [0, -120, 0],
    snd: false,
  });
  P({
    layer: "hud",
    pts: lunePts(1700, 180, 60, 26, -14, 54),
    fill: "#fbf3cf",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    res: 1,
    tin: tNuit - 0.1,
    tout: BL,
    from: [0, -120, 0],
    snd: false,
  });
  // la nuit (« pendant la nuit, les cils se sont un peu réveillés »)
  lueur(960, 540, 2600, 1600, "#1a2050", {
    layer: "hud",
    a: 0.5,
    blend: "multiply",
    show: (t) => t > RE - 0.3 && t < tChasser,
  });
  P({
    layer: "hud",
    pts: lunePts(1700, 180, 70, 30, -16, 62),
    fill: "#fbf3cf",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
    tin: RE + 0.1,
    tout: tChasser,
    from: [0, -120, 0],
  });
  // quelques mois après : la page du calendrier, des éclats de propre
  pageCal(330, 200, "quelques mois", { tin: MO + 0.1, tout: RO, fs: 54 });
  for (let k = 0; k < 7; k++)
    P({
      pts: starPts(300 + k * 230, BASE - 220 - 60 * (k % 2), 26, 9, 4, 0),
      fill: "#fff6e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [300 + k * 230, BASE - 220 - 60 * (k % 2)],
      flow: true,
      show: (t) => t > tBalayer - 0.3 && t > MO,
      anim: (t) => ({ s: 0.3 + 0.9 * Math.abs(Math.sin(t * 5 + k)) }),
    });
  // ---------- la caméra ----------
  const cam1 = camKeys([
      // personne ne fait le ménage ? des poussières flottent dans le tuyau
      [M0 - 0.3, { x: 1040, y: 470, z: 1.0 }],
      [C0 - 0.02, { x: 980, y: 490, z: 1.08 }, "lin"],
      // si : les cils (les poussières se posent dessus)
      [C0, { x: 1000, y: BASE - 150, z: 1.55 }, "hold"],
      [BA - 0.02, { x: 930, y: BASE - 140, z: 1.7 }, "lin"],
      // ils battent, de tout près
      [BA, { x: 900, y: BASE - 70, z: 2.5 }, "hold"],
      [TA - 0.02, { x: 880, y: BASE - 74, z: 2.7 }, "lin"],
      // le tapis roulant
      [TA, { x: 1000, y: 540, z: 1.12 }, "hold"],
      [BL - 0.02, { x: 860, y: 560, z: 1.2 }, "lin"],
      // des balais !
      [BL, { x: 960, y: BASE - 130, z: 1.8 }, "hold"],
      [tTrop, { x: 990, y: BASE - 130, z: 1.9 }, "lin"],
      [EN - 0.02, { x: 1040, y: BASE - 140, z: 1.7 }, "io"],
      // la fumée les endort
      [EN, { x: 1060, y: 520, z: 0.94 }, "hold"],
      [tEndort + 0.4, { x: 1020, y: 540, z: 1.0 }, "lin"],
      [tTout, { x: 1100, y: BASE - 120, z: 1.6 }, "io"],
      [SO - 0.02, { x: 1130, y: BASE - 120, z: 1.66 }, "lin"],
      // comment elles sortent ?
      [SO, { x: TASX + 20, y: BASE - 180, z: 2.0 }, "hold"],
      [TX - 0.02, { x: TASX + 20, y: BASE - 180, z: 2.14 }, "lin"],
      // de force : en toussant
      [TX, { x: 960, y: 520, z: 0.92 }, "hold"],
      [MA + 0.3, { x: 900, y: 520, z: 0.98 }, "lin"],
      // la nuit : ils se réveillent un peu
      [RE - 0.3, { x: 1000, y: BASE - 150, z: 1.5 }, "hold"],
      [tReveilles + 0.3, { x: 1040, y: BASE - 150, z: 1.6 }, "lin"],
      [tChasser, { x: 980, y: 530, z: 0.96 }, "io"],
      [GZ + 0.3, { x: 900, y: 520, z: 1.0 }, "lin"],
    ]),
    cam2 = camKeys([
      [MO - 0.3, { x: 1000, y: 560, z: 1.06 }],
      [tBalayer, { x: 940, y: 600, z: 1.3 }, "lin"],
      [RO + 0.3, { x: 900, y: 610, z: 1.4 }, "lin"],
    ]);
  S.cam = (t) => (t > MO - 0.5 ? cam2(t) : cam1(t));
  S.ones = (t) => vent(t) > 0.01 || (t > BA && t < TA);
}
