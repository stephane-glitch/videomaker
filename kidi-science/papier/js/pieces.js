/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs : bibliothèque de pièces commune aux épisodes */
// Bibliothèque de pièces en papier découpé. Elle s'enrichit à chaque épisode : toute pièce réutilisable
// (fenêtre, nuage, horloge, éclat, bulles…) est écrite ici plutôt que dans le décor d'un épisode.

// --- Fonds et accessoires de bricolage ---
const newsprint = (w, h) => {
  let s = `<g fill="#33302c" opacity=".38">`,
    k = 0;
  for (let y = 8; y < h; y += 12) {
    let x = 6;
    while (x < w - 10) {
      const ww = 8 + rnd(k++) * 30;
      s += `<rect x="${f1(x)}" y="${y}" width="${f1(Math.min(ww, w - 6 - x))}" height="5"/>`;
      x += ww + 6;
    }
  }
  return s + "</g>";
};
// le carton de fond (dépasse largement l'image pour les mouvements de caméra)
const board = (layer, fill = "#c4ab88", stock = "board") =>
  P({
    layer,
    pts: rect(-700, -500, 3320, 2080),
    fill,
    stock,
    lift: 0,
    pad: 0,
    jmp: 0,
  });
const tape = (x, y, rot, layer) =>
  P({
    layer,
    pts: rect(x, y, 130, 42, x, 3),
    fill: "#ead9a6",
    alpha: 0.82,
    lift: 2,
    rot,
    jmp: 0.3,
  });
// ruban adhésif qui suit un objet animé : g = { tin, from, … } de l'objet
const tapeG = (x, y, rot, g, layer) =>
  P({
    ...g,
    snd: false,
    layer,
    pts: rect(x, y, 130, 42, x, 3),
    fill: "#ead9a6",
    alpha: 0.82,
    lift: 26,
    rot,
  });
const brass = (x, y, layer, r = 15) =>
  P({
    layer,
    pts: blob(x, y, r, r, 12, x + y, 0.02),
    smooth: true,
    fill: "#d4a640",
    lift: 3,
    jmp: 0.2,
    over: (w, h) =>
      `<circle cx="${w / 2 - 4}" cy="${h / 2 - 4}" r="${r / 3}" fill="#fff0b8" opacity=".8"/><path d="M${w / 2 - r / 2} ${h / 2}h${r}" stroke="#8a6a1c" stroke-width="3"/>`,
  });
// punaise ronde de couleur
const pin = (x, y, layer, fill = "#d9482f", r = 13) =>
  P({
    layer,
    pts: oval(x, y, r, r, 14),
    smooth: true,
    fill,
    lift: 5,
    jmp: 0.2,
    over: (w, h) =>
      `<circle cx="${w / 2 - 4}" cy="${h / 2 - 4}" r="${r / 3}" fill="#fff" opacity=".6"/>`,
  });

// --- Ciel ---
// nuage déchiré ; drift = vitesse de dérive (px/s), wrap = largeur de la boucle
function cloud(x, y, w, o = {}) {
  return P({
    layer: o.layer,
    into: o.into,
    pts: blob(x, y, w, w * (o.flat ?? 0.36), o.n ?? 11, o.seed ?? x, 0.22),
    fill: o.fill || "#ffffff",
    torn: o.torn ?? 2,
    deckle: false,
    alpha: o.alpha ?? 0.95,
    lift: o.lift ?? 4,
    jmp: o.jmp ?? 0.6,
    flow: true,
    show: o.show,
    anim:
      o.anim ||
      (o.drift ? (t) => ({ x: (((t * o.drift) % o.wrap) + o.wrap) % o.wrap }) : undefined),
  });
}
// éclat en étoile derrière une onomatopée (« BOUM », « HIC »…) : entre en tournant, palpite deux poses
function burst(x, y, r, o = {}) {
  return P({
    layer: o.layer,
    res: o.res,
    pts: starPts(x, y, r, r * (o.inner ?? 0.62), o.n ?? 12, o.rot0 ?? 0.2),
    fill: o.fill || "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: o.jmp ?? 0,
    tin: o.tin,
    tout: o.tout,
    from: [0, 0, -40],
    to: o.to || [0, 0, 30],
    snd: o.snd ?? false,
    anim: (t, st) => ({ s: o.tin != null && t < o.tin + 0.5 ? [1.12, 1][st % 2] : 1 }),
  });
}
// petites bulles rondes qui montent en boucle dans une zone (limonade, verre d'eau, aquarium)
function bubbles(x, y, w, h, n, o = {}) {
  for (let i = 0; i < n; i++) {
    const r = (o.r ?? 6) * (0.7 + rnd(i + (o.seed ?? 0)) * 0.8);
    P({
      layer: o.layer,
      into: o.into,
      pts: oval(0, 0, r, r, 10),
      smooth: true,
      fill: o.fill || "#f2fbe8",
      alpha: o.alpha,
      lift: 1,
      jmp: o.jmp ?? 1,
      flow: true,
      show: o.show,
      anim: (t) => {
        const sp = (o.speed ?? 70) * (0.7 + rnd(i * 3 + 1) * 0.6);
        const u = (((t * sp + rnd(i * 7 + 2) * h) % h) + h) % h;
        return {
          x: x + rnd(i * 5 + 3) * w + Math.sin(t * 2.2 + i) * 5,
          y: y + h - u,
          s: 0.6 + 0.4 * Math.min(1, u / 40),
        };
      },
    });
  }
}

// --- Maison ---
// fenêtre à croisillons avec son ciel ; inside(box, x, y, w, h) y pose nuages, éclairs… (P({ into: box }))
function fenetre(x, y, w, h, o = {}) {
  const L = o.layer;
  P({ layer: L, pts: rect(x, y, w, h, 5, 3), fill: "#fbf8f0", lift: 6, jmp: 0.4 });
  const m = 24;
  P({
    layer: L,
    pts: rect(x + m, y + m, w - 2 * m, h - 2 * m, 6, 2),
    fill: o.sky || "#a8d5ee",
    stock: "sugar",
    lift: 2,
    jmp: 0.4,
  });
  // ce qui est posé dans `box` (nuages, éclairs…) est masqué par le cadre de la fenêtre
  const box = clipbox(x + m, y + m, w - 2 * m, h - 2 * m, L);
  if (o.inside) o.inside(box, x + m, y + m, w - 2 * m, h - 2 * m);
  P({
    layer: L,
    pts: rect(x + w / 2 - 8, y + m, 16, h - 2 * m, 7, 1),
    fill: "#fbf8f0",
    lift: 4,
    jmp: 0.5,
  });
  P({
    layer: L,
    pts: rect(x + m, y + h / 2 - 8, w - 2 * m, 16, 8, 1),
    fill: "#fbf8f0",
    lift: 4,
    jmp: 0.5,
  });
  // rebord
  P({
    layer: L,
    pts: rect(x - 18, y + h - 6, w + 36, 26, 9, 2),
    fill: "#efe6d2",
    lift: 7,
    jmp: 0.4,
  });
  return box;
}
// horloge murale : la trotteuse avance d'un cran par seconde
function horloge(x, y, r, o = {}) {
  const L = o.layer,
    j = o.jmp ?? 0.8;
  P({
    layer: L,
    pts: oval(x, y, r, r, 30),
    smooth: true,
    fill: o.fill || "#e4572e",
    lift: 7,
    jmp: j,
  });
  P({
    layer: L,
    pts: oval(x, y, r * 0.81, r * 0.81, 30),
    smooth: true,
    fill: "#fbf8f0",
    lift: 2,
    jmp: j,
    over: (w, h) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<rect x="${w / 2 - 3}" y="8" width="6" height="${i % 3 ? 10 : 18}" fill="${INK}" transform="rotate(${i * 30} ${w / 2} ${h / 2})"/>`,
      ).join(""),
  });
  P({
    layer: L,
    pts: rect(x - 5.5, y - r * 0.42, 11, r * 0.48),
    fill: INK,
    lift: 4,
    pivot: [x, y],
    rot: o.hour ?? 60,
    jmp: j,
  });
  P({
    layer: L,
    pts: rect(x - 4, y - r * 0.7, 8, r * 0.77),
    fill: "#d9482f",
    lift: 5,
    pivot: [x, y],
    jmp: j,
    anim: (t) => ({ r: Math.floor(t) * 6 + 12 * wob(t, Math.floor(t), 7, 14) }),
  });
  brass(x, y, L, r * 0.085);
}
// verre d'eau avec paille ; `slosh(t, pose)` renvoie 0…4 (forme de rechange de la surface : 2 = à plat)
function verre(x, y, w, h, slosh, o = {}) {
  P({ layer: o.layer, pts: rect(x, y, w, h, 3, 2), fill: "#d6ecf7", alpha: 0.5, lift: 7 });
  const top0 = y + h * 0.35;
  for (let k = 0; k < 5; k++) {
    const tilt = (k - 2) * 12,
      top = [];
    for (let i = 0; i <= 8; i++)
      top.push([x + 6 + (i * (w - 12)) / 8, top0 + tilt * (1 - i / 4) + Math.sin(i * 1.3 + k) * 5]);
    P({
      layer: o.layer,
      pts: top.concat([
        [x + w - 6, y + h - 8],
        [x + 6, y + h - 8],
      ]),
      fill: o.water || "#5fb0e0",
      alpha: 0.82,
      lift: 2,
      show: (t, st) => slosh(t, st) === k,
    });
  }
  bubbles(x + 20, top0 + 20, w - 40, h * 0.6, 4, {
    layer: o.layer,
    r: 6,
    speed: 55,
    fill: "#e8f6ff",
  });
  P({
    layer: o.layer,
    pts: rect(x + 20, y + 20, 22, h - 60, 5, 1),
    fill: "#ffffff",
    alpha: 0.55,
    lift: 1,
  });
}

// onomatopée en lettres découpées sur un éclat (« HIC ! », « BOUM ! »), posée par-dessus l'image à taille fixe
function onomato(text, t0, x, y, o = {}) {
  const size = o.size ?? 150,
    dur = o.dur ?? 1.0,
    k = o.k ?? 0;
  burst(x + lettersW(text, size) / 2, y + size * 0.6, size * (o.halo ?? 1.9), {
    layer: "fixed",
    res: 1,
    tin: t0 + 0.02,
    tout: t0 + dur,
    fill: o.fill || (k % 2 ? "#f2b134" : "#ffd84a"),
    n: o.n ?? 14,
    inner: o.inner,
  });
  return letters(text, x, y, {
    layer: "fixed",
    size,
    tin: t0 + 0.05,
    tout: t0 + dur,
    to: o.to || [0, -90, 14],
    dt: 0.034,
    shift: k * 2,
    seed: k * 40,
    jmp: 0,
    snd: false,
    from: o.from || [0, -120, 30],
  });
}
const hicWord = (t0, x, y, k = 0, size = 150) => onomato("HIC !", t0, x, y, { size, k });

// compteur à chiffres découpés : value(t) → entier. Chaque chiffre est une forme de rechange sur sa petite carte.
// o : w, h (taille d'une carte), gap, sep (espace en plus tous les 3 chiffres), pad (faux : pas de zéros devant),
//     fill, ink, layer, g (tin, from… communs), lift
function compteur(x, y, n, value, o = {}) {
  const w = o.w ?? 72,
    h = o.h ?? 110,
    gap = o.gap ?? 8;
  let cx = x;
  for (let i = 0; i < n; i++) {
    const pos = n - 1 - i; // rang du chiffre (0 = unités)
    if (o.sep && i > 0 && pos % 3 === 2) cx += o.sep;
    const x0 = cx;
    for (let d = 0; d < 10; d++)
      P({
        ...(o.g || {}),
        snd: false,
        layer: o.layer,
        pts: rect(x0, y, w, h, i * 3 + 1, 2),
        fill: o.fill || "#fbf8f0",
        lift: o.lift ?? 3,
        jmp: o.jmp ?? 0.5,
        flow: true,
        show: (t) => {
          const v = Math.max(0, Math.round(value(t)));
          if (o.pad === false && pos > 0 && v < 10 ** pos) return false;
          return Math.floor(v / 10 ** pos) % 10 === d;
        },
        over: (W, H) =>
          `<text x="${W / 2}" y="${H / 2 + h * 0.28}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${h * 0.8}" fill="${o.ink || INK}">${d}</text>`,
      });
    cx += w + gap;
  }
  return cx - gap - x; // largeur totale
}

// Le générique court (2 à 3 s) : rayons qui tournent, logo « Kidi-science » en lettres découpées.
// generique("G", début, fin) crée le décor ; le jingle est posé par l'épisode (src/sfx.json).
function generique(id, t0, t1) {
  const S = set(id, [
    ["board", 1],
    ["world", 1],
  ]);
  S.cam = camKeys([
    [t0, { x: 960, y: 540, z: 1 }],
    [t1, { x: 960, y: 540, z: 1.07 }, "lin"],
  ]);
  P({
    layer: "board",
    pts: rect(-200, -200, 2320, 1480),
    fill: "#2f5bd3",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  for (let i = 0; i < 18; i++) {
    const a0 = (i / 18) * TAU,
      a1 = ((i + 0.5) / 18) * TAU;
    P({
      pts: [
        [960, 540],
        [960 + Math.cos(a0) * 1400, 540 + Math.sin(a0) * 1400],
        [960 + Math.cos(a1) * 1400, 540 + Math.sin(a1) * 1400],
      ],
      fill: i % 2 ? "#f2b134" : "#e4572e",
      lift: 4,
      pivot: [960, 540],
      pad: 10,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ r: (t - t0) * 14 }),
    });
  }
  P({
    pts: blob(960, 540, 470, 250, 40, 3, 0.04),
    torn: 1,
    fill: "#f7f0dc",
    lift: 9,
    tin: t0 + 0.05,
    from: [0, 0, -20],
    snd: false,
    jmp: 0,
    extra: dots("p-grid", 0.5),
    anim: (t) => ({ s: 1 + 0.03 * wob(t, t0 + 0.3, 3, 5) }),
  });
  letters("Kidi-science", 960 - lettersW("Kidi-science", 94) / 2, 480, {
    size: 94,
    tin: t0 + 0.16,
    dt: 0.05,
    from: [0, -140, 30],
    shift: 1,
    snd: "pop",
    jmp: 0,
    anim: (t, st, i) => ({ y: -10 * Math.max(0, wob(t, t0 + 1.1 + i * 0.06, 2.5, 6)) }),
  });
  return S;
}
// la pastille « Kidi-science » en bas à droite, pendant tout l'épisode (à partir de t0)
const pastille = (t0) =>
  label(1560, 975, "Kidi-science", {
    tin: t0,
    snd: false,
    fs: 34,
    rot: -2,
    fill: "#2f5bd3",
    ink: "#fff6e0",
    solo: false,
    to: null,
  });

// --- Dehors ---
// maison vue de face ; (x, y) = milieu du bas du mur, o.s = échelle, o.night = couleurs de nuit (fenêtre allumée)
function maison(x, y, o = {}) {
  const s = o.s ?? 1,
    L = o.layer,
    n = o.night,
    j = o.jmp ?? 0.5;
  const q = (pts) => pts.map(([px, py]) => [x + px * s, y + py * s]);
  const base = { layer: L, jmp: j };
  P({
    ...base,
    pts: q(rect(70, -356, 46, 110, 3, 2)),
    fill: n ? "#5d3440" : "#b3572c",
    stock: "kraft",
    lift: 4,
  });
  P({
    ...base,
    pts: q(rect(-150, -222, 300, 222, 5, 3)),
    fill: n ? "#8a8ca6" : "#f7efd8",
    stock: "sugar",
    lift: 6,
  });
  P({
    ...base,
    pts: q([
      [-190, -212],
      [0, -384],
      [190, -212],
    ]),
    fill: n ? "#7a3b3b" : "#e4572e",
    stock: "sugar",
    lift: 8,
    extra: (w, h) =>
      Array.from(
        { length: 6 },
        (_, i) =>
          `<rect x="0" y="${i * 34 * s + 20}" width="${w}" height="${5 * s}" fill="#000" opacity=".12"/>`,
      ).join(""),
  });
  P({ ...base, pts: q(rect(-112, -124, 74, 124, 2, 2)), fill: n ? "#3a2d33" : "#2f6f8f", lift: 3 });
  P({ ...base, pts: q(oval(-52, -62, 7, 7, 8)), smooth: true, fill: "#d4a640", lift: 1 });
  // la fenêtre : un halo la nuit, puis la vitre et ses croisillons
  if (n)
    P({
      ...base,
      pts: q(oval(66, -128, 92, 86, 20)),
      smooth: true,
      fill: "#ffe9a0",
      alpha: 0.18,
      lift: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 2.3) }),
    });
  P({ ...base, pts: q(rect(14, -180, 104, 104, 4, 2)), fill: "#fbf8f0", lift: 3 });
  P({
    ...base,
    pts: q(rect(24, -170, 84, 84, 5, 1)),
    fill: n ? "#ffd84a" : "#a8d5ee",
    stock: "sugar",
    lift: 1,
  });
  P({ ...base, pts: q(rect(62, -170, 8, 84)), fill: "#fbf8f0", lift: 1 });
  P({ ...base, pts: q(rect(24, -132, 84, 8)), fill: "#fbf8f0", lift: 1 });
  return {
    win: [x + 66 * s, y - 128 * s],
    top: [x, y - 384 * s],
    chimney: [x + 93 * s, y - 356 * s],
  };
}
// arbre rond ; (x, y) = pied du tronc ; il se balance un peu dans le vent (o.wind)
function arbre(x, y, o = {}) {
  const s = o.s ?? 1,
    n = o.night;
  let g;
  group(
    {
      pivot: [x, y],
      flow: true,
      anim: o.anim || ((t) => ({ r: (o.wind ?? 1) * 1.6 * Math.sin(t * 1.7 + x * 0.01) })),
    },
    (gg) => {
      g = gg;
      P({
        layer: o.layer,
        pts: rect(x - 20 * s, y - 170 * s, 40 * s, 170 * s, x, 3),
        fill: n ? "#3a2d33" : "#8a5a3a",
        stock: "kraft",
        lift: 4,
        jmp: o.jmp ?? 0.5,
      });
      P({
        layer: o.layer,
        pts: blob(x, y - 270 * s, 130 * s, 150 * s, 14, x, 0.08),
        smooth: true,
        fill: n ? "#1f4a45" : "#3a9d6e",
        stock: "sugar",
        torn: 2,
        deckle: false,
        lift: 7,
        jmp: o.jmp ?? 0.5,
      });
      P({
        layer: o.layer,
        pts: blob(x - 30 * s, y - 300 * s, 70 * s, 80 * s, 10, x + 3, 0.1),
        smooth: true,
        fill: n ? "#2a5c55" : "#5db57f",
        stock: "sugar",
        lift: 3,
        jmp: o.jmp ?? 0.5,
      });
    },
  );
  return g;
}
// éclair en zigzag de (x0, y0) à (x1, y1) : renvoie le contour d'un papier pointu vers le bas
function eclairPts(x0, y0, x1, y1, o = {}) {
  const n = o.n ?? 7,
    w = o.w ?? 46,
    seed = o.seed ?? 1,
    zig = o.zig ?? 0.16;
  const len = Math.hypot(x1 - x0, y1 - y0),
    nx = -(y1 - y0) / len,
    ny = (x1 - x0) / len;
  const cl = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      off =
        i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * len * zig * (0.5 + rnd(seed + i) * 0.6) * 0.5;
    cl.push([lerp(x0, x1, u) + nx * off, lerp(y0, y1, u) + ny * off]);
  }
  const L = [],
    R = [];
  for (let i = 0; i <= n; i++) {
    const ww = (w * (1 - (i / n) * 0.8)) / 2;
    L.push([cl[i][0] - ww, cl[i][1] - (i % 2 ? ww * 0.5 : -ww * 0.5)]);
    R.unshift([cl[i][0] + ww, cl[i][1] + (i % 2 ? ww * 0.5 : -ww * 0.5)]);
  }
  return { pts: L.concat(R), cl };
}
// éclat de lumière sur toute l'image (deux battements) à chaque instant de la liste
const flash = (times, o = {}) =>
  P({
    layer: "fixed",
    pts: rect(-20, -20, 1960, 1120),
    fill: o.fill || "#fffbe0",
    alpha: o.alpha ?? 0.7,
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.25,
    flow: true,
    show: (t) =>
      times.some((a) => (t >= a - 0.001 && t < a + 0.066) || (t >= a + 0.133 && t < a + 0.2)),
  });
// pastille de charge électrique : « + » (jaune) ou « − » (bleue) ; o : r, layer, tin, tout, anim, show…
function charge(x, y, sign, o = {}) {
  const r = o.r ?? 26,
    plus = sign === "+";
  return P({
    from: [0, 0, plus ? 40 : -40],
    snd: false,
    ...o,
    pts: oval(x, y, r, r, 18),
    smooth: true,
    fill: plus ? "#ffe14d" : "#2f5bd3",
    stock: "sugar",
    lift: o.lift ?? 5,
    over: (w, h) =>
      `<rect x="${w / 2 - r * 0.55}" y="${h / 2 - r * 0.12}" width="${r * 1.1}" height="${r * 0.24}" rx="3" fill="${plus ? INK : "#fff6e0"}"/>` +
      (plus
        ? `<rect x="${w / 2 - r * 0.12}" y="${h / 2 - r * 0.55}" width="${r * 0.24}" height="${r * 1.1}" rx="3" fill="${INK}"/>`
        : ""),
  });
}
