/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : la terre du jardin, vue de dessus. L'éclaireuse part au hasard, trouve le gâteau, rentre en posant des gouttes
//           de parfum ; puis les autres suivent la piste et la renforcent.
// Décor M : une fourmi de tout près : ses antennes tâtent les gouttes de parfum.
// Décor F : le livre du Petit Poucet (il sème ses cailloux).
// Décor T : deux chemins vers le gâteau, un court et un long : le plus court gagne.
const TERRE = "#cda97c";
// le sol du jardin : de la terre, des taches plus sombres, des cailloux, des touffes d'herbe
function jardin(seed = 0) {
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: TERRE,
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "board",
      pts: blob(
        rnd(i * 3 + seed) * 1920,
        rnd(i * 5 + seed + 1) * 1080,
        150 + rnd(i) * 120,
        90 + rnd(i + 4) * 60,
        10,
        i + seed,
        0.2,
      ),
      smooth: true,
      fill: i % 2 ? "#c29c6e" : "#d6b48a",
      alpha: 0.7,
      lift: 0,
      jmp: 0,
      res: 1,
    });
  for (let i = 0; i < 12; i++)
    P({
      layer: "board",
      pts: blob(
        rnd(i * 7 + seed + 2) * 1920,
        rnd(i * 11 + seed + 3) * 1080,
        14 + rnd(i) * 16,
        11 + rnd(i + 2) * 10,
        7,
        i,
        0.2,
      ),
      smooth: true,
      fill: i % 3 ? "#a89a8a" : "#8f8272",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  for (let i = 0; i < 7; i++) {
    const x = [60, 1860, 980, 1500, 300, 1880, 40][i] + seed * 7,
      y = [80, 120, 1040, 1010, 1000, 700, 560][i];
    for (let k = 0; k < 3; k++)
      P({
        layer: "front",
        pts: [
          [x - 20 + k * 20, y + 30],
          [x - 34 + k * 34, y - 50 - (k % 2) * 20],
          [x + k * 20, y + 30],
        ],
        fill: k % 2 ? "#58983a" : "#7ab85a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [x - 10 + k * 20, y + 30],
        flow: true,
        anim: (t) => ({ r: 6 * Math.sin(t * 1.4 + i + k) }),
      });
  }
}
{
  const S = set("B", [
    ["board", 1],
    ["world", 1],
    ["front", 1.08, 2],
  ]);
  const B1 = cue("b-1", "début") - 0.4,
    tEcl = cue("b-1", "éclaireuse") - 0.2,
    tHasard = cue("b-1", "hasard"),
    tZig = cue("b-1", "zigzague"),
    tCherche = cue("b-1", "cherche"),
    tTrouve = cue("b-2", "trouve"),
    tRentre = cue("b-2", "rentre") - 0.2,
    tPosant = cue("b-2", "posant"),
    tGouttes = cue("b-2", "gouttes"),
    tVentre = cue("b-2", "ventre"),
    tPhero = cue("b-2", "phéromones"),
    F0 = cue("b-3") - 0.25,
    B4 = cue("b-4") - 0.25,
    tAutres = cue("b-4", "autres"),
    M0 = cue("b-4", "sentent") - 0.2,
    M1 = cue("b-4", "suivent") - 0.5,
    tSuivent = cue("b-4", "suivent"),
    tRetour = cue("b-4", "retour"),
    tRajoutent = cue("b-4", "rajoutent"),
    tPlus = cue("b-4", "Plus"),
    tFort = cue("b-4", "fort"),
    C0 = T("c");
  const NID = [250, 620],
    GAT = [1660, 400];
  // le trajet de l'éclaireuse à l'aller (elle cherche, elle zigzague)…
  const W = curve(
      [
        NID,
        [430, 430],
        [330, 250],
        [640, 190],
        [830, 390],
        [640, 640],
        [900, 820],
        [1190, 700],
        [1100, 450],
        [1380, 290],
        [1510, 530],
        [1610, 430],
      ],
      10,
    ),
    LW = longueur(W),
    // … et son retour, bien plus direct : c'est là qu'elle pose le parfum
    R = curve([[1600, 420], [1400, 480], [1150, 530], [900, 500], [650, 590], [430, 600], NID], 10),
    LR = longueur(R),
    RA = [...R].reverse(); // le même chemin, du nid vers le gâteau
  const tArrive = tPhero + 0.5, // elle est rentrée
    uW = (t) => EASES.io(lin(t, tEcl, tTrouve - 0.1)),
    uR = (t) => lin(t, tRentre, tArrive);
  const eclaireuse = (t) => {
    if (t < tRentre) {
      const p = pas(W, LW, uW(t) * LW, 1, t, 0);
      // arrivée au gâteau : un petit saut de joie
      return t > tTrouve - 0.1
        ? {
            ...p,
            y:
              p.y -
              26 * Math.abs(Math.sin((t - tTrouve + 0.1) * 9)) * (1 - lin(t, tTrouve, tRentre)),
            r: p.r,
          }
        : p;
    }
    return pas(R, LR, uR(t) * LR, 1, t, 0);
  };
  const VB = 190; // la vitesse des suiveuses
  sfx(tEcl, "pop", 0.4);
  sfx(tTrouve, "chime", 0.45);
  [0, 0.5, 1, 1.5, 2].forEach((d) => sfx(tPosant + d, "goutte", 0.35));
  sfx(tSuivent, "tic", 0.4);
  sfx(tFort - 0.2, "chime", 0.35);
  // la caméra suit l'éclaireuse pendant qu'elle cherche, puis de tout près quand elle pose son parfum
  const suit = [];
  for (let t = tEcl + 0.8; t < tTrouve - 0.5; t += 0.5) {
    const p = along(W, uW(t + 0.25));
    suit.push([t, { x: clamp(p[0], 520, 1400), y: clamp(p[1], 380, 700), z: 1.5 }, "lin"]);
  }
  const pres = (t, z) => {
    const p = along(R, uR(t));
    return { x: p[0] + 20, y: p[1], z };
  };
  S.cam = camKeys([
    [B1, { x: 520, y: 540, z: 1.45 }, "hold"],
    [tEcl + 0.3, { x: 510, y: 530, z: 1.5 }, "lin"],
    ...suit,
    [tTrouve, { x: 1500, y: 430, z: 1.8 }],
    [tRentre, { x: 1506, y: 434, z: 1.9 }, "lin"],
    [tPosant, { x: 1250, y: 500, z: 1.6 }],
    [tGouttes, { x: 960, y: 540, z: 1.0 }],
    [tVentre - 0.6, { x: 950, y: 544, z: 1.05 }, "lin"],
    [tVentre, pres(tVentre, 2.8)],
    [tVentre + 0.5, pres(tVentre + 0.5, 2.9), "lin"],
    [tPhero, pres(tPhero, 2.9), "lin"],
    [F0, { x: 520, y: 600, z: 2.0 }, "lin"],
    // b-4 : les autres fourmis
    [B4, { x: 440, y: 600, z: 1.8 }, "hold"],
    [M0, { x: 450, y: 600, z: 1.95 }, "lin"],
    [M1, { x: 620, y: 590, z: 1.5 }, "hold"],
    [tRetour, { x: 1280, y: 480, z: 1.5 }],
    [tRajoutent, { x: 1000, y: 520, z: 1.4 }, "lin"],
    [tPlus, { x: 960, y: 540, z: 1.0 }],
    [C0, { x: 954, y: 544, z: 1.06 }, "lin"],
  ]);
  jardin(3);
  fourmiliere(NID[0], NID[1]);
  // la part de gâteau tombée
  miette(GAT[0], GAT[1], { s: 2.2, anim: (t) => ({ s: 1 + 0.02 * Math.sin(t * 3) }) });
  // les traces de pas de l'éclaireuse (pour voir ses zigzags)
  gouttes(W, 70, { r: 4, fill: "#8a6a4a", show: (t, u) => t > tEcl && uW(t) > u + 0.01 && t < B4 });
  // la piste de parfum : une goutte tous les quelques pas, posée au retour
  gouttes(R, 28, {
    r: 10,
    show: (t, u) => uR(t) > u + 0.02,
    force: (t, u, i) => {
      const t0 = tRentre + (u + 0.02) * (tArrive - tRentre);
      return (
        (0.9 + 0.5 * Math.max(0, wob(t, t0, 3, 5))) *
        (1 + 0.9 * E(t, tRajoutent - 0.3, tFort + 0.3)) *
        (t > tFort - 0.3 ? 1 + 0.12 * Math.sin(t * 7 + i) : 1)
      );
    },
  });
  // le parfum qu'elles rajoutent au retour : de nouvelles gouttes, entre les premières
  gouttes(R, 27, {
    r: 9,
    show: (t, u) => t > tRajoutent - 0.4 + (1 - u) * 1.6,
    force: (t, u, i) =>
      EASES.back(lin(t, tRajoutent - 0.4 + (1 - u) * 1.6, tRajoutent - 0.1 + (1 - u) * 1.6)) *
      (1 + 0.6 * E(t, tPlus, tFort + 0.3)) *
      (t > tFort - 0.3 ? 1 + 0.12 * Math.sin(t * 7 + i) : 1),
  });
  // --- l'éclaireuse ---
  P({
    pts: oval(0, 0, 12, 10, 8),
    smooth: true,
    fill: "#f2c15a",
    lift: 1,
    jmp: 0,
    flow: true,
    show: (t) => t > tRentre - 0.3 && t < tArrive - 0.2,
    anim: (t) => {
      const q = eclaireuse(t),
        a = (q.r * Math.PI) / 180;
      return {
        x: q.x + 38 * Math.cos(a),
        y: q.y + 38 * Math.sin(a),
        s: Math.min(1, (tArrive - 0.2 - t) * 5),
      };
    },
  });
  fourmi({
    k: 1.7,
    lift: 2,
    show: (t) => t > tEcl && t < tArrive,
    anim: (t) => ({ ...eclaireuse(t), s: Math.min(1, (t - tEcl) * 4, (tArrive - t) * 5) }),
  });
  letters("?", 1380, 140, {
    size: 130,
    tin: tZig,
    tout: tTrouve - 0.3,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  letters("!", 1380, 140, {
    size: 150,
    tin: tTrouve,
    tout: tRentre + 0.6,
    shift: 1,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // --- les suiveuses : elles font la navette entre le nid et le gâteau ---
  for (let i = 0; i < 11; i++) {
    const t0 = i < 3 ? tAutres - 0.5 + i * 0.35 : tSuivent + 1.5 + (i - 3) * 0.6;
    fourmi({
      k: 1.5,
      lift: 2,
      show: (t) => t > t0,
      anim: (t) => {
        // les trois premières hésitent au bord de la piste jusqu'à ce qu'elles la sentent
        const tt =
            i < 3
              ? Math.max(0, t - (tSuivent - 0.3 + i * 0.6)) +
                Math.min(0.3 + (2 - i) * 0.5, (t - t0) * 0.4)
              : t - t0,
          u = ((tt * VB) / (2 * LR)) % 1,
          aller = u < 0.5,
          d = (aller ? u * 2 : 2 - u * 2) * LR,
          p = pas(RA, LR, d, aller ? 1 : -1, t, i);
        return { ...p, y: p.y + (aller ? -9 : 9), s: clamp(Math.min(d / 50, (t - t0) * 4), 0, 1) };
      },
    });
  }
  label(110, 930, "l'éclaireuse cherche, au hasard", {
    tin: tHasard - 0.2,
    tout: tTrouve - 0.3,
    fs: 56,
  });
  label(110, 930, "au retour, elle pose des gouttes de parfum", {
    tin: tGouttes - 0.2,
    tout: F0 - 0.15,
    fs: 52,
  });
  label(110, 930, "plus il y a de fourmis, plus la piste sent fort", {
    tin: tPlus + 0.3,
    tout: C0 - 0.3,
    fs: 52,
  });
}
{
  const S = set("M", [
    ["board", 1],
    ["world", 1],
  ]);
  const M0 = cue("b-4", "sentent") - 0.2,
    tAntennes = cue("b-4", "antennes"),
    M1 = cue("b-4", "suivent") - 0.5;
  const HX = 820,
    HY = 560,
    BRUN = "#3a2a22";
  sfx(M0 + 0.3, "tic", 0.4);
  sfx(M0 + 0.7, "tic", 0.4);
  sfx(tAntennes, "tic", 0.4);
  S.ones = () => true;
  S.cam = camKeys([
    [M0, { x: 960, y: 540, z: 1.0 }, "hold"],
    [M1, { x: 1040, y: 540, z: 1.12 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: TERRE,
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 6; i++)
    P({
      layer: "board",
      pts: blob(rnd(i * 3 + 2) * 1920, rnd(i * 5 + 4) * 1080, 260, 150, 10, i, 0.2),
      smooth: true,
      fill: i % 2 ? "#c29c6e" : "#d6b48a",
      alpha: 0.7,
      lift: 0,
      jmp: 0,
      res: 1,
    });
  // les gouttes de parfum, énormes vues d'ici
  for (let i = 0; i < 6; i++) {
    const x = 1130 + i * 170,
      y = HY + (i % 2 ? 26 : -22);
    P({
      pts: blob(x, y, 52, 44, 10, i, 0.12),
      smooth: true,
      fill: PARFUM,
      alpha: 0.92,
      stock: "sugar",
      lift: 1,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ s: 1 + 0.06 * Math.sin(t * 5 + i) }),
      over: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.34}" rx="${w * 0.12}" ry="${h * 0.09}" fill="#fff" opacity=".5"/>`,
    });
  }
  // de petites ondes violettes : l'odeur qui monte de la goutte
  ondes(1130, HY - 60, { dir: -90, r0: 20, r1: 120, half: 0.8, w: 9, fill: PARFUM, period: 0.8 });
  ondes(1300, HY - 20, { dir: -90, r0: 20, r1: 120, half: 0.8, w: 9, fill: PARFUM, period: 0.8 });
  // --- la fourmi (elle regarde à droite) ---
  group(
    {
      pivot: [HX, HY],
      flow: true,
      anim: (t) => ({
        x: -500 * (1 - EASES.out(lin(t, M0 - 0.2, M0 + 0.5))) + 5 * Math.sin(t * 5),
        r: 1.5 * Math.sin(t * 4),
      }),
    },
    () => {
      // les pattes de devant
      [-1, 1].forEach((d) =>
        P({
          pts: curveStrip(
            [
              [HX - 260, HY + d * 60],
              [HX - 180, HY + d * 250],
              [HX - 20, HY + d * 400],
            ],
            26,
          ),
          fill: BRUN,
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pivot: [HX - 260, HY + d * 60],
          flow: true,
          anim: (t) => ({ r: d * 5 * Math.sin(t * 8) }),
        }),
      );
      // le thorax
      P({
        pts: oval(HX - 300, HY, 200, 130, 20),
        smooth: true,
        fill: BRUN,
        stock: "sugar",
        lift: 4,
        jmp: 0,
        res: 1,
      });
      // les antennes : deux morceaux chacune, le bout tapote les gouttes
      [-1, 1].forEach((d) =>
        group(
          {
            pivot: [HX + 150, HY + d * 70],
            flow: true,
            anim: (t) => ({ r: d * (4 + 5 * Math.sin(t * 9 + (d > 0 ? 0 : 2))) }),
          },
          () => {
            P({
              pts: curveStrip(
                [
                  [HX + 150, HY + d * 70],
                  [HX + 250, HY + d * 190],
                ],
                22,
              ),
              fill: BRUN,
              stock: "sugar",
              lift: 3,
              jmp: 0,
            });
            P({
              pts: curveStrip(
                [
                  [HX + 250, HY + d * 190],
                  [HX + 360, HY + d * 130],
                  [HX + 430, HY + d * 40],
                ],
                18,
              ),
              fill: BRUN,
              stock: "sugar",
              lift: 3,
              jmp: 0,
              pivot: [HX + 250, HY + d * 190],
              flow: true,
              anim: (t) => ({ r: -d * (8 + 12 * Math.sin(t * 9 + (d > 0 ? 0 : 2))) }),
            });
            P({
              pts: oval(HX + 250, HY + d * 190, 16, 16, 10),
              smooth: true,
              fill: BRUN,
              lift: 1,
              jmp: 0,
            });
          },
        ),
      );
      // les mandibules
      [-1, 1].forEach((d) =>
        P({
          pts: curveStrip(
            [
              [HX + 190, HY + d * 40],
              [HX + 270, HY + d * 46],
              [HX + 300, HY + d * 8],
            ],
            20,
          ),
          fill: "#5a3a2a",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pivot: [HX + 190, HY + d * 40],
          flow: true,
          anim: (t) => ({ r: d * 6 * Math.sin(t * 6) }),
        }),
      );
      // la tête et les yeux
      P({
        pts: blob(HX, HY, 230, 200, 14, 2, 0.05),
        smooth: true,
        fill: BRUN,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1,
      });
      [-1, 1].forEach((d) =>
        P({
          pts: oval(HX + 70, HY + d * 110, 44, 56, 14),
          smooth: true,
          fill: "#fbf8f0",
          stock: "sugar",
          lift: 1,
          jmp: 0,
          over: (w, h) =>
            `<circle cx="${w * 0.64}" cy="${h * 0.5}" r="17" fill="${INK}"/><circle cx="${w * 0.7}" cy="${h * 0.4}" r="5" fill="#fff"/>`,
        }),
      );
    },
  );
  label(110, 930, "elles sentent le parfum avec leurs antennes", {
    tin: M0 + 0.35,
    tout: M1 - 0.1,
    fs: 52,
  });
}
{
  const S = set("F", [
    ["board", 1],
    ["world", 1],
  ]);
  const F0 = cue("b-3") - 0.25,
    tPoucet = cue("b-3", "Poucet"),
    tCailloux = cue("b-3", "cailloux"),
    F1 = cue("b-4") - 0.25;
  [0, 0.3, 0.6, 0.9].forEach((d) => sfx(tPoucet - 0.3 + d, "tic", 0.45));
  S.cam = camKeys([
    [F0, { x: 960, y: 540, z: 1.05 }, "hold"],
    [tCailloux, { x: 900, y: 600, z: 1.3 }, "lin"],
    [F1, { x: 880, y: 620, z: 1.4 }, "lin"],
  ]);
  // la table, le livre ouvert
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#b3572c",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(170, 70, 1580, 960, 30),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(200, 96, 1520, 908, 18),
    fill: "#f6efdc",
    stock: "fine",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  P({ pts: rect(952, 96, 16, 908), fill: "#d9cdb0", lift: 0, jmp: 0 });
  // l'image : la forêt, la nuit
  const cb = clipbox(260, 150, 1400, 800);
  P({
    into: cb,
    pts: rect(260, 150, 1400, 800),
    fill: "#24405a",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    into: cb,
    pts: oval(1480, 280, 70, 70, 20),
    smooth: true,
    fill: "#ffe9a0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  P({
    into: cb,
    pts: band(260, 1660, 700, 1000, 4, 16, 90),
    fill: "#2f5a48",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
  });
  const chemin = curve(
    [
      [240, 860],
      [600, 800],
      [960, 850],
      [1320, 790],
      [1700, 840],
    ],
    10,
  );
  P({ into: cb, pts: strip(chemin, 90), fill: "#c9b48a", stock: "kraft", lift: 0, jmp: 0, res: 1 });
  [330, 520, 760, 1040, 1250, 1560].forEach((x, k) =>
    sapin(x, 720 - (k % 2) * 40, {
      s: 1.5 + (k % 3) * 0.3,
      into: cb,
      fill: k % 2 ? "#2f7a55" : "#245e44",
    }),
  );
  // le Petit Poucet avance et sème ses cailloux blancs
  const xP = (t) => lerp(520, 1240, lin(t, F0, F1));
  for (let i = 0; i < 9; i++) {
    const x = 470 + i * 88,
      y = along(chemin, (x - 240) / 1460)[1] + 16;
    P({
      into: cb,
      pts: blob(x, y, 15, 12, 7, i, 0.15),
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => xP(t) > x + 50,
      anim: (t) => ({
        s: 1 + 0.5 * Math.max(0, wob(t, F0 + ((x + 50 - 520) / 720) * (F1 - F0), 4, 6)),
      }),
    });
  }
  personnage(0, 640, {
    s: 0.8,
    into: cb,
    suit: "#d9482f",
    pants: "#6d4a2a",
    coiffe: "court",
    hair: "#3a2a20",
    anim: (t) => ({ x: xP(t), y: -16 * Math.abs(Math.sin(t * 9)), r: 4 * Math.sin(t * 9) }),
    pose: (t) => ({
      aL: 20 + 30 * Math.sin(t * 9),
      aR: 40 - 30 * Math.sin(t * 9),
      lL: 16 * Math.sin(t * 9),
      lR: -16 * Math.sin(t * 9),
      look: [-4, 4],
    }),
  });
}
{
  const S = set("T", [
    ["board", 1],
    ["world", 1],
    ["front", 1.08, 2],
  ]);
  const T0 = cue("c-3") - 0.25,
    tDeux = cue("c-3", "deux"),
    tCourt = cue("c-3", "court"),
    tGagne = cue("c-3", "gagne"),
    tLes = cue("c-3", "Les"),
    tAllers = cue("c-3", "allers"),
    tAlors = cue("c-3", "alors"),
    tFort = cue("c-3", "fort"),
    tSavoir = cue("c-3", "savoir"),
    tRaccourci = cue("c-3", "raccourci"),
    D0 = T("d");
  const NID = [230, 330],
    GAT = [1690, 330];
  const COURT = curve([NID, [600, 290], [960, 350], [1320, 290], GAT], 10),
    LONG = curve([NID, [300, 640], [560, 900], [960, 985], [1360, 900], [1620, 640], GAT], 10),
    LC = longueur(COURT),
    LL = longueur(LONG),
    VT = 430,
    fC = VT / (2 * LC), // allers-retours par seconde, pour une fourmi
    fL = VT / (2 * LL);
  const NA = 6; // six fourmis sur chaque chemin au départ
  // combien d'allers-retours ont été faits sur chaque chemin ?
  const tours = (f, t) => {
    let n = 0;
    for (let i = 0; i < NA; i++) n += Math.max(0, Math.floor((t - T0 + 2) * f + i / NA));
    return n;
  };
  const baseC = tours(fC, T0),
    baseL = tours(fL, T0),
    nC = (t) => Math.max(0, tours(fC, t) - baseC),
    nL = (t) => Math.max(0, tours(fL, t) - baseL);
  // à partir de « alors », les fourmis du long chemin changent d'avis en repassant au nid
  const quitte = (i) => {
    const ts = tAlors + 0.2 + i * 0.25,
      k = Math.ceil((ts - T0 + 2) * fL + i / NA);
    return T0 - 2 + (k - i / NA) / fL; // l'instant où elle repasse au nid
  };
  sfx(tDeux, "pop", 0.4);
  sfx(tGagne, "chime", 0.4);
  sfx(tLes + 0.2, "compteur", 0.3);
  sfx(tFort, "pop-gros", 0.35);
  sfx(tRaccourci, "chime", 0.45);
  S.cam = camKeys([
    [T0, { x: 960, y: 580, z: 1.0 }, "hold"],
    [tDeux, { x: 960, y: 576, z: 1.04 }, "lin"],
    [tCourt, { x: 960, y: 360, z: 1.45 }],
    [tLes, { x: 966, y: 364, z: 1.52 }, "lin"],
    [tAllers, { x: 960, y: 580, z: 1.0 }],
    [tAlors, { x: 960, y: 576, z: 1.04 }, "lin"],
    [tFort, { x: 960, y: 420, z: 1.3 }],
    [tSavoir, { x: 966, y: 424, z: 1.36 }, "lin"],
    [tRaccourci, { x: 960, y: 560, z: 1.02 }],
    [D0, { x: 954, y: 556, z: 1.08 }, "lin"],
  ]);
  jardin(11);
  // une grande flaque au milieu : il faut la contourner
  P({
    pts: blob(960, 640, 470, 190, 14, 6, 0.12),
    smooth: true,
    fill: "#5fb0e0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
    over: (w, h) =>
      `<ellipse cx="${w * 0.4}" cy="${h * 0.36}" rx="${w * 0.18}" ry="${h * 0.07}" fill="#fff" opacity=".4"/>`,
  });
  P({
    pts: blob(1100, 660, 90, 50, 8, 2, 0.1),
    smooth: true,
    fill: "#58983a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    pivot: [1100, 660],
    flow: true,
    anim: (t) => ({ r: 5 * Math.sin(t * 0.8), x: 14 * Math.sin(t * 0.5) }),
  });
  fourmiliere(NID[0], NID[1], { s: 0.85 });
  miette(GAT[0], GAT[1], { s: 2 });
  // les deux pistes : au début, elles sentent pareil
  const fortC = (t) =>
      1 + 0.9 * E(t, tAlors - 0.2, tFort + 0.4) + (t > tFort ? 0.1 * Math.sin(t * 7) : 0),
    faibleL = (t) => 1 - 0.85 * E(t, tAlors, tSavoir + 0.6);
  gouttes(COURT, 26, {
    r: 9,
    force: (t, u, i) => fortC(t) * (1 + 0.5 * Math.max(0, wob(t, tGagne - 0.2 + u * 0.4, 3, 5))),
  });
  gouttes(LONG, 42, { r: 9, force: (t) => faibleL(t), show: (t) => faibleL(t) > 0.18 });
  // les fourmis du chemin court
  for (let i = 0; i < NA * 2; i++) {
    const t0 = i < NA ? -1e9 : quitte(i - NA); // celles qui arrivent du long chemin
    fourmi({
      k: 1.0,
      lift: 2,
      show: (t) => t > t0,
      anim: (t) => {
        const u = i < NA ? ((t - T0 + 2) * fC + i / NA) % 1 : ((t - t0) * fC) % 1,
          aller = u < 0.5,
          d = (aller ? u * 2 : 2 - u * 2) * LC,
          p = pas(COURT, LC, d, aller ? 1 : -1, t, i);
        return { ...p, y: p.y + (aller ? -8 : 8), s: clamp(d / 40, 0, 1) };
      },
    });
  }
  // celles du long chemin
  for (let i = 0; i < NA; i++) {
    const t1 = quitte(i);
    fourmi({
      k: 1.0,
      lift: 2,
      show: (t) => t < t1,
      anim: (t) => {
        const u = ((t - T0 + 2) * fL + i / NA) % 1,
          aller = u < 0.5,
          d = (aller ? u * 2 : 2 - u * 2) * LL,
          p = pas(LONG, LL, d, aller ? 1 : -1, t, i + 20);
        return { ...p, y: p.y + (aller ? -8 : 8), s: clamp(d / 40, 0, 1) };
      },
    });
  }
  // les deux compteurs d'allers-retours
  const g = { tin: tLes + 0.1, tout: tSavoir + 0.4, from: [0, -60, 6] };
  P({
    pts: rect(1400, 100, 220, 150, 3, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    snd: false,
    ...g,
  });
  compteur(1434, 122, 2, nC, { pad: false, h: 104, w: 70, g, jmp: 0 });
  P({
    pts: rect(850, 770, 220, 150, 5, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    snd: false,
    ...g,
  });
  compteur(884, 792, 2, nL, { pad: false, h: 104, w: 70, g, jmp: 0 });
  verdict(1510, 180, true, { r: 70, tin: tRaccourci, tout: D0 - 0.2, jmp: 0 });
  label(110, 930, "deux chemins : un court, un long", { tin: tDeux + 0.2, tout: tLes, fs: 56 });
  label(110, 60, "plus d'allers-retours sur le chemin court", {
    tin: tAllers + 0.3,
    tout: tAlors + 0.3,
    fs: 52,
    rot: -1.5,
  });
  label(110, 60, "son parfum devient plus fort : il gagne !", {
    tin: tFort - 0.2,
    tout: D0 - 0.3,
    fs: 52,
    rot: -1.5,
  });
}
