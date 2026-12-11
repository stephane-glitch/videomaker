/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Tout l'épisode est vu de dessus, à hauteur de fourmi.
// Décor A : la terrasse. La file de fourmis entre la fourmilière et la miette de gâteau (l'accroche), le doigt de Zoé
//           qui efface la piste, et le retour au nid quand la nuit tombe.
// Décor N : le ciel de nuit : les étoiles s'allument… et un trou noir pour la prochaine fois.
const PARFUM = "#9a55d6",
  NOIRE = "#2a2320";
// longueur d'un chemin (ligne brisée)
const longueur = (cl) => {
  let L = 0;
  for (let i = 1; i < cl.length; i++)
    L += Math.hypot(cl[i][0] - cl[i - 1][0], cl[i][1] - cl[i - 1][1]);
  return L;
};
// où est une fourmi qui a parcouru d pixels sur un chemin de longueur L ? sens = 1 (aller) ou -1 (retour)
const pas = (cl, L, d, sens, t, i) => {
  const p = along(cl, d / L);
  return {
    x: p[0],
    y: p[1] + 2.5 * Math.sin(t * 22 + i),
    r: p[2] + (sens < 0 ? 180 : 0) + 7 * Math.sin(t * 24 + i * 2),
  };
};
// des gouttes de parfum le long d'un chemin. o : r, show(t, u, i), force(t, u, i) → taille, layer
function gouttes(cl, n, o = {}) {
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n,
      p = along(cl, u),
      x = p[0] + (rnd(i * 3 + 1) - 0.5) * 10,
      y = p[1] + (rnd(i * 5 + 2) - 0.5) * 10,
      r = (o.r ?? 9) * (0.8 + 0.4 * rnd(i * 7 + 3));
    P({
      layer: o.layer,
      pts: oval(x, y, r, r * 0.85, 10),
      smooth: true,
      fill: o.fill || PARFUM,
      alpha: 0.9,
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => (o.show ? o.show(t, u, i) : true),
      anim: (t) => ({ s: o.force ? o.force(t, u, i) : 1 }),
    });
  }
}
// la fourmilière vue de dessus : un petit cratère de terre et son trou
function fourmiliere(x, y, o = {}) {
  const s = o.s ?? 1;
  P({
    layer: o.layer,
    pts: blob(x, y, 150 * s, 130 * s, 14, 3, 0.14),
    smooth: true,
    fill: "#a8744a",
    stock: "kraft",
    lift: 2,
    jmp: 0,
  });
  P({
    layer: o.layer,
    pts: blob(x, y, 100 * s, 86 * s, 12, 5, 0.1),
    smooth: true,
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 1,
    jmp: 0,
  });
  P({
    layer: o.layer,
    pts: oval(x, y, 50 * s, 42 * s, 14),
    smooth: true,
    fill: "#2e1c12",
    lift: 0,
    jmp: 0,
  });
}
// un morceau de gâteau tombé par terre
function miette(x, y, o = {}) {
  const s = o.s ?? 1;
  P({
    layer: o.layer,
    pts: blob(x, y, 46 * s, 38 * s, 9, 2, 0.2),
    smooth: true,
    fill: "#f2c15a",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    pivot: [x, y],
    flow: true,
    anim: o.anim,
    over: (w, h) =>
      `<circle cx="${w * 0.36}" cy="${h * 0.4}" r="${7 * s}" fill="#d9486e"/><circle cx="${w * 0.64}" cy="${h * 0.6}" r="${6 * s}" fill="#8a5a3a"/><circle cx="${w * 0.6}" cy="${h * 0.3}" r="${5 * s}" fill="#fbf8f0"/>`,
  });
}
{
  const S = set("A", [
    ["board", 1],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const tFourmis = cue("a-1", "fourmis"),
    tFile = cue("a-1", "file"),
    tLigne = cue("a-1", "ligne"),
    tGateau = cue("a-1", "gâteau"),
    tGPS = cue("a-1", "GPS"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    B0 = T("b"),
    tPasGPS = cue("b-1", "GPS"),
    tOdeur = cue("b-1", "odeur"),
    tDebut = cue("b-1", "début") - 0.4,
    C0 = T("c"),
    tEfface = cue("c-1", "j'efface"),
    tDoigt = cue("c-1", "doigt"),
    tEssaie = cue("c-2", "Essaie"),
    tVois = cue("c-2", "vois"),
    tArret = cue("c-2", "s'arrêtent"),
    tRond = cue("c-2", "rond"),
    tPuis = cue("c-2", "Puis"),
    tRetrouve = cue("c-2", "retrouve"),
    tFile2 = cue("c-2", "file"),
    C3 = cue("c-3") - 0.25,
    Z0 = T("z"),
    tNuit = cue("z-1", "nuit"),
    tRentrent = cue("z-1", "rentrent"),
    tMaison = cue("z-1", "maison"),
    tHaut = cue("z-1", "là-haut") - 0.3;
  const NID = [300, 760],
    MIE = [1215, 418];
  const CH = curve([NID, [480, 640], [640, 705], [820, 560], [1000, 605], [1110, 470], MIE], 10),
    L = longueur(CH),
    V = 125; // la vitesse des fourmis (pixels par seconde)
  // la zone que le doigt efface : autour de x = 760
  let gA = L,
    gB = 0;
  for (let k = 0; k <= 400; k++) {
    const p = along(CH, k / 400);
    if (Math.abs(p[0] - 760) < 78) {
      gA = Math.min(gA, (k / 400) * L);
      gB = Math.max(gB, (k / 400) * L);
    }
  }
  const tWipe = tDoigt + 0.15, // le doigt passe
    tLeader = tRetrouve - 0.55, // une fourmi ose traverser
    tLibre = tFile2 - 0.5; // la file repart
  const bout = (d) => clamp(Math.min(d / 40, (L - d) / 40), 0, 1); // elles sortent du trou, elles arrivent à la miette
  sfx(0.3, "vent", 0.12);
  sfx(tGPS, "pop", 0.5);
  sfx(tPasGPS + 0.3, "pop-gros", 0.35);
  sfx(tOdeur - 0.1, "chime", 0.4);
  sfx(tWipe - 0.25, "whoosh", 0.35);
  sfx(tWipe + 0.3, "whoosh", 0.25);
  sfx(tArret, "tic", 0.45);
  sfx(tRetrouve, "pop", 0.45);
  sfx(tFile2, "chime", 0.35);
  S.cam = camKeys([
    [0, { x: 780, y: 590, z: 1.12 }],
    [tFourmis, { x: 770, y: 594, z: 1.2 }, "lin"],
    [tFile, { x: 430, y: 710, z: 2.2 }],
    [tLigne + 0.3, { x: 800, y: 600, z: 2.2 }, "lin"],
    [tGateau + 0.2, { x: 1170, y: 440, z: 2.2 }, "lin"],
    [tGPS, { x: 980, y: 540, z: 1.9 }],
    [tDis, { x: 986, y: 536, z: 2.0 }, "lin"],
    [tDis + 0.7, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 544, z: 1.05 }, "lin"],
    // b-1 : « pas de GPS : elles suivent une odeur ! »
    [B0, { x: 960, y: 520, z: 1.7 }, "hold"],
    [tOdeur - 0.3, { x: 950, y: 524, z: 1.8 }, "lin"],
    [tOdeur + 0.4, { x: 780, y: 590, z: 1.25 }],
    [tDebut, { x: 776, y: 592, z: 1.3 }, "lin"],
    // c : le doigt efface la piste
    [C0, { x: 800, y: 590, z: 1.2 }, "hold"],
    [tEfface, { x: 796, y: 592, z: 1.28 }, "lin"],
    [tDoigt + 0.3, { x: 770, y: 620, z: 1.8 }],
    [tArret, { x: 766, y: 622, z: 1.9 }, "lin"],
    [tArret + 0.5, { x: 690, y: 660, z: 2.5 }],
    [tPuis - 0.2, { x: 694, y: 658, z: 2.6 }, "lin"],
    [tPuis + 0.4, { x: 760, y: 630, z: 2.0 }],
    [tFile2 - 0.3, { x: 780, y: 620, z: 2.1 }, "lin"],
    [tFile2 + 0.4, { x: 800, y: 590, z: 1.25 }],
    [C3, { x: 804, y: 588, z: 1.3 }, "lin"],
    // z : la nuit tombe, elles rentrent
    [Z0, { x: 800, y: 590, z: 1.15 }, "hold"],
    [tRentrent - 0.3, { x: 790, y: 596, z: 1.22 }, "lin"],
    [tRentrent + 0.4, { x: 400, y: 730, z: 2.1 }],
    [tHaut + 0.3, { x: 396, y: 728, z: 2.2 }, "lin"],
  ]);
  // --- les dalles de la terrasse, l'herbe ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#d8ccb6",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 9 },
        (_, k) => `<path d="M${k * 380 + 130} 0V${h}" stroke="#b8aa90" stroke-width="12"/>`,
      ).join("") +
      Array.from(
        { length: 6 },
        (_, k) => `<path d="M0 ${k * 380 + 210}H${w}" stroke="#b8aa90" stroke-width="12"/>`,
      ).join(""),
  });
  P({
    layer: "board",
    pts: band(-600, 2700, -500, 120, 4, 26, 60),
    fill: "#6aa84a",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "board",
      pts: blob(60 + i * 230, 110 + (i % 3) * 14, 46, 30, 8, i, 0.3),
      smooth: true,
      fill: i % 2 ? "#58983a" : "#7ab85a",
      stock: "sugar",
      lift: 1,
      jmp: 0,
      pivot: [60 + i * 230, 110],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.3 + i) }),
    });
  // la nappe du goûter, l'assiette et la part de gâteau
  P({
    pts: rect(1340, 60, 760, 1000, 3, 3),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    rot: 3,
    res: 1,
    extra: (w, h) => {
      let o = "";
      for (let a = 0; a < 8; a++)
        for (let b = 0; b < 10; b++)
          if ((a + b) % 2)
            o += `<rect x="${a * 100}" y="${b * 100}" width="100" height="100" fill="#d9482f" opacity=".8"/>`;
      return o;
    },
  });
  P({
    pts: oval(1660, 500, 190, 190, 30),
    smooth: true,
    fill: "#fbfdff",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.36}" fill="none" stroke="#bfd6ea" stroke-width="6"/>`,
  });
  P({
    pts: [
      [1570, 420],
      [1770, 470],
      [1620, 610],
    ],
    fill: "#f2c15a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    over: (w, h) =>
      `<path d="M${w * 0.1} ${h * 0.1}L${w * 0.9} ${h * 0.3}" stroke="#f6a5c0" stroke-width="22" stroke-linecap="round"/><circle cx="${w * 0.5}" cy="${h * 0.2}" r="12" fill="#d9486e"/>`,
  });
  // la fourmilière (entre deux dalles) et la miette
  fourmiliere(NID[0], NID[1], { s: 0.8 });
  miette(MIE[0] + 16, MIE[1] - 10, {
    anim: (t) => ({ r: 3 * Math.sin(t * 9), s: 1 + 0.03 * Math.sin(t * 7) }),
  });
  // --- la piste de parfum : invisible au début (c'est le mystère), elle apparaît quand Max dit « une odeur » ---
  gouttes(CH, 34, {
    r: 8,
    show: (t, u) => {
      if (t < tOdeur - 0.2 + u * 0.8) return false;
      const d = u * L;
      // le doigt l'efface ; la première fourmi qui retraverse la redépose
      if (d > gA - 6 && d < gB + 6)
        return t < tWipe || t > tLeader + 0.3 + ((d - gA) / (gB - gA)) * 1.3;
      return true;
    },
    force: (t, u) => 0.8 + 0.5 * Math.max(0, wob(t, tOdeur - 0.2 + u * 0.8, 3, 5)),
  });
  // --- l'accroche : la file qui va, et celles qui reviennent avec un bout de gâteau ---
  const hook = (t) => t < tDebut + 0.5;
  for (let i = 0; i < 11; i++)
    fourmi({
      k: 1.15,
      lift: 2,
      show: hook,
      anim: (t) => {
        const d = (((t * V) / L + i / 11) % 1) * L;
        return { ...pas(CH, L, d, 1, t, i), s: bout(d) };
      },
    });
  for (let i = 0; i < 6; i++) {
    const d = (t) => (1 - (((((t * V) / L + i / 6) % 1) + 1) % 1)) * L;
    P({
      pts: oval(0, 0, 9, 8, 8),
      smooth: true,
      fill: "#f2c15a",
      lift: 1,
      jmp: 0,
      flow: true,
      show: hook,
      anim: (t) => {
        const q = pas(CH, L, d(t), -1, t, i + 20),
          a = (q.r * Math.PI) / 180;
        return { x: q.x + 26 * Math.cos(a) + 10, y: q.y + 26 * Math.sin(a) + 14, s: bout(d(t)) };
      },
    });
    fourmi({
      k: 1.15,
      lift: 2,
      show: hook,
      anim: (t) => {
        const q = pas(CH, L, d(t), -1, t, i + 20);
        return { ...q, x: q.x + 10, y: q.y + 14, s: bout(d(t)) };
      },
    });
  }
  // « elles ont un GPS, ou quoi ? » : une épingle de carte au-dessus d'une fourmi
  // on choisit la fourmi qui sera au milieu de l'image à ce moment-là
  const frac = (v) => ((v % 1) + 1) % 1,
    iGPS = Math.round(frac(0.62 - ((tGPS + 0.5) * V) / L) * 11) % 11,
    gpsAt = (t) => along(CH, frac((t * V) / L + iGPS / 11));
  P({
    pts: [
      [0, 0],
      [-34, -62],
      [-30, -100],
      [0, -122],
      [30, -100],
      [34, -62],
    ],
    smooth: true,
    fill: "#d9482f",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    pivot: [0, 0],
    flow: true,
    show: (t) => t > tGPS - 0.15 && t < tPasGPS + 1.1,
    anim: (t) => {
      const p = gpsAt(t),
        out = E(t, tPasGPS + 0.5, tPasGPS + 1.0);
      return {
        x: p[0] + 300 * out,
        y: p[1] - 34 - 8 * Math.abs(Math.sin(t * 6)) + 700 * out * out,
        r: 200 * out,
        s: EASES.back(lin(t, tGPS - 0.15, tGPS + 0.15)),
      };
    },
    over: (w, h) => `<circle cx="${w / 2}" cy="${h * 0.36}" r="15" fill="#fbf8f0"/>`,
  });
  letters("?", 1380, 140, {
    size: 150,
    tin: tGPS + 0.3,
    tout: tDis + 0.9,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  verdict(1300, 220, false, {
    r: 70,
    tin: tPasGPS + 0.2,
    tout: tOdeur - 0.3,
    jmp: 0,
    layer: "fixed",
  });
  // --- c : le doigt de Zoé efface un bout de la piste ---
  // les fourmis de cette scène : celles qui partent du nid…
  const NB = 9;
  const libre = (i, t) => gA + 300 - i * 132 + V * (t - C0); // sa place si rien ne la gênait
  const bloquees = [];
  for (let i = 0; i < NB; i++) if (libre(i, tWipe) < gA - 10) bloquees.push(i);
  for (let i = 0; i < NB; i++) {
    const q = bloquees.indexOf(i), // son rang dans le bouchon (-1 : elle était déjà passée)
      mur = gA - 16 - q * 34,
      tRel = q === 0 ? tLeader : tLibre + (q - 1) * 0.42;
    fourmi({
      k: 1.15,
      lift: 2,
      show: (t) => t > C0 - 1 && t < C3 + 0.6,
      anim: (t) => {
        let d = libre(i, t),
          tourne = 0;
        if (q >= 0 && t >= tWipe) {
          if (t < tRel) {
            tourne = d > mur ? 1 : 0;
            d = Math.min(d, mur);
          } else {
            const tc = (gB - mur) / (V * 0.5); // la première traverse prudemment, puis repart à son allure
            d =
              q !== 0
                ? mur + V * (t - tRel)
                : t - tRel < tc
                  ? mur + V * 0.5 * (t - tRel)
                  : gB + V * (t - tRel - tc);
          }
        }
        const p = pas(CH, L, d, 1, t, i);
        if (tourne) {
          // elle a perdu l'odeur : elle tourne en rond
          const R = 20 + 9 * (q % 3),
            a = (t - tWipe) * (5 + (q % 2)) * (q % 2 ? -1 : 1) + q * 2;
          return {
            x: p.x + R * Math.cos(a) - R,
            y: p.y + R * Math.sin(a),
            r: (a * 180) / Math.PI + (q % 2 ? -90 : 90),
            s: bout(d),
          };
        }
        return { ...p, s: bout(d) };
      },
    });
  }
  // … et trois qui reviennent de la miette : elles aussi butent sur le trou dans la piste
  for (let j = 0; j < 3; j++) {
    const libreR = (t) => L - 60 - j * 170 - V * (t - C0),
      bloq = libreR(tWipe) > gB + 10,
      mur = gB + 18 + j * 34,
      tRel = tLibre + 0.3 + j * 0.3;
    fourmi({
      k: 1.15,
      lift: 2,
      show: (t) => t > C0 - 1 && t < C3 + 0.6,
      anim: (t) => {
        let d = libreR(t),
          tourne = 0;
        if (bloq && t >= tWipe) {
          if (t < tRel) {
            tourne = d < mur ? 1 : 0;
            d = Math.max(d, mur);
          } else d = mur - V * (t - tRel);
        }
        const p = pas(CH, L, d, -1, t, j + 40);
        if (tourne) {
          const R = 22 + 8 * j,
            a = (t - tWipe) * 5 * (j % 2 ? 1 : -1) + j * 2;
          return {
            x: p.x + R * Math.cos(a) + R,
            y: p.y + R * Math.sin(a),
            r: (a * 180) / Math.PI + (j % 2 ? 90 : -90),
            s: bout(d),
          };
        }
        return { ...p, s: bout(d) };
      },
    });
  }
  // des « ? » au-dessus du bouchon
  letters("???", 430, 190, {
    size: 110,
    tin: tRond - 0.3,
    tout: tPuis + 0.2,
    jmp: 0,
    snd: false,
    layer: "fixed",
    shift: 1,
  });
  // le doigt : il arrive par le bas, frotte deux fois, repart
  const FX = 760;
  group(
    {
      pivot: [FX, 1100],
      flow: true,
      show: (t) => t > tEfface - 0.5 && t < tVois + 0.6,
      anim: (t) => {
        const entre = EASES.out(lin(t, tEfface - 0.5, tWipe - 0.1)),
          frotte = t > tWipe - 0.1 && t < tEssaie + 0.4 ? Math.sin((t - tWipe + 0.1) * 9) : 0,
          sort = EASES.in(lin(t, tEssaie + 0.4, tVois + 0.6));
        return {
          y: 700 * (1 - entre) + 90 * frotte + 800 * sort,
          x: 26 * frotte,
          r: -6 + 5 * frotte,
        };
      },
    },
    () => {
      P({
        pts: rrect(FX - 70, 560, 140, 900, 70),
        fill: "#f2c9a0",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        res: 1,
      });
      P({ pts: rrect(FX - 44, 574, 88, 96, 40), fill: "#fbe3d0", stock: "sugar", lift: 1, jmp: 0 });
      P({ pts: rect(FX - 50, 800, 100, 8), fill: "#e0a878", lift: 0, jmp: 0 });
    },
  );
  // --- z : la nuit tombe, tout le monde rentre ---
  for (let i = 0; i < 10; i++)
    fourmi({
      k: 1.15,
      lift: 2,
      show: (t) => t > Z0 - 1,
      anim: (t) => {
        const d = L - 40 - i * 105 + 140 - V * 1.15 * (t - Z0);
        return { ...pas(CH, L, Math.max(0, d), -1, t, i + 60), s: bout(d) };
      },
    });
  P({
    layer: "front",
    pts: rect(-700, -600, 3600, 2400),
    fill: "#141a3a",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    flow: true,
    show: (t) => t > Z0 - 0.5,
    anim: (t) => ({ a: 0.6 * E(t, Z0 - 0.2, tRentrent + 0.5) }),
  });
  label(110, 930, "elles suivent une piste d'odeur", {
    tin: tOdeur + 0.3,
    tout: tDebut - 0.1,
    fs: 56,
  });
  label(110, 60, "piste effacée : elles ont perdu l'odeur", {
    tin: tArret + 0.2,
    tout: tPuis + 0.3,
    fs: 54,
    rot: -1.5,
  });
  label(110, 60, "une fourmi retrouve le chemin… et refait la piste", {
    tin: tRetrouve + 0.2,
    tout: C3 - 0.1,
    fs: 50,
    rot: -1.5,
  });
}
{
  const S = set("N", [
    ["sky", 0],
    ["world", 1],
  ]);
  const N0 = cue("z-1", "là-haut") - 0.3,
    tEtoiles = cue("z-1", "étoiles"),
    tDis = cue("z-1", "Dis"),
    tTrou = cue("z-1", "trou"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const HX = 1240,
    HY = 420;
  sfx(tEtoiles, "chime", 0.4);
  sfx(tTrou - 0.1, "whoosh", 0.3);
  sfx(tTrou + 0.2, "pop-gros", 0.4);
  S.cam = camKeys([
    [N0, { x: 960, y: 600, z: 1.0 }, "hold"],
    [tDis, { x: 960, y: 540, z: 1.06 }, "lin"],
    [tTrou + 0.2, { x: 1100, y: 480, z: 1.5 }],
    [Z2, { x: 1110, y: 476, z: 1.58 }, "lin"],
    [Z2 + 0.8, { x: 960, y: 540, z: 1.0 }],
    [END, { x: 960, y: 530, z: 1.05 }, "lin"],
  ]);
  cielEtoile("sky", { n: 40 });
  // les étoiles qui s'allument, une à une
  for (let i = 0; i < 26; i++) {
    const x = 80 + rnd(i * 3 + 7) * 1760,
      y = 60 + rnd(i * 5 + 9) * 700,
      r = 12 + rnd(i * 7) * 16,
      t0 = tEtoiles - 0.5 + i * 0.07;
    P({
      pts: starPts(x, y, r, r * 0.42, 4, i),
      fill: i % 4 ? "#ffffff" : "#ffe9a0",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0,
      anim: (t) => {
        // près du trou noir, les étoiles sont aspirées
        const near = Math.hypot(x - HX, y - HY) < 330 ? E(t, tTrou + 0.1, tTrou + 1.2) : 0;
        return {
          s: EASES.back(lin(t, t0, t0 + 0.3)) * (1 + 0.25 * Math.sin(t * 3 + i)) * (1 - near),
          x: (HX - x) * near,
          y: (HY - y) * near,
          r: 300 * near,
        };
      },
    });
  }
  // le trou noir : un rond tout noir, cerclé de lumière
  group(
    {
      pivot: [HX, HY],
      flow: true,
      show: (t) => t > tTrou - 0.15,
      anim: (t) => ({
        s: EASES.back(lin(t, tTrou - 0.15, tTrou + 0.25)) * (1 + 0.03 * Math.sin(t * 4)),
      }),
    },
    () => {
      P({
        pts: oval(HX, HY, 210, 70, 30),
        smooth: true,
        fill: "#f2812e",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        rot: -14,
        pivot: [HX, HY],
        flow: true,
        anim: (t) => ({ sx: 1 + 0.05 * Math.sin(t * 5) }),
      });
      P({
        pts: oval(HX, HY, 150, 44, 30),
        smooth: true,
        fill: "#ffd84a",
        stock: "sugar",
        lift: 0,
        jmp: 0,
        rot: -14,
      });
      P({ pts: oval(HX, HY, 114, 114, 30), smooth: true, fill: "#ffe9a0", lift: 0, jmp: 0 });
      P({ pts: oval(HX, HY, 104, 104, 30), smooth: true, fill: "#05060c", lift: 0, jmp: 0 });
    },
  );
  letters("?", 1470, 190, {
    size: 150,
    tin: tTrou + 0.4,
    tout: Z2 + 0.6,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  // les toits, en bas
  P({ pts: band(-200, 2200, 930, 1300, 3, 0, 300), fill: "#0a0d1e", lift: 0, jmp: 0, res: 1 });
  [
    [200, 300, 190],
    [620, 380, 150],
    [1500, 340, 210],
  ].forEach(([x, w, h]) => {
    P({ pts: rect(x, 950 - h, w, h + 200), fill: "#0a0d1e", lift: 0, jmp: 0 });
    P({
      pts: [
        [x - 30, 950 - h],
        [x + w / 2, 950 - h - 110],
        [x + w + 30, 950 - h],
      ],
      fill: "#0a0d1e",
      lift: 0,
      jmp: 0,
    });
    P({
      pts: rect(x + w * 0.3, 950 - h + 50, 60, 60),
      fill: "#ffd84a",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ a: 0.8 + 0.2 * Math.sin(t * 2 + x) }),
    });
  });
  label(190, 60, "La prochaine fois : c'est quoi, un trou noir ?", {
    tin: tProch + 0.2,
    fs: 54,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
