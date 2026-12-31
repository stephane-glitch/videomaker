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
// pastille « oui » (verte, coche) ou « non » (rouge, croix) ; o : r, tin, tout, layer…
function verdict(x, y, ok, o = {}) {
  const r = o.r ?? 70;
  return P({
    from: [0, -80, ok ? -30 : 30],
    snd: "pop",
    jmp: 0.4,
    ...o,
    pts: oval(x, y, r, r, 24),
    smooth: true,
    fill: ok ? "#3a9d6e" : "#d9482f",
    stock: "sugar",
    lift: o.lift ?? 12,
    over: (w, h) =>
      ok
        ? `<path d="M${w / 2 - r * 0.45} ${h / 2 + r * 0.02}l${r * 0.3} ${r * 0.32} ${r * 0.58} -${r * 0.62}" fill="none" stroke="#fff6e0" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="M${w / 2 - r * 0.38} ${h / 2 - r * 0.38}l${r * 0.76} ${r * 0.76}M${w / 2 + r * 0.38} ${h / 2 - r * 0.38}l-${r * 0.76} ${r * 0.76}" fill="none" stroke="#fff6e0" stroke-width="${r * 0.22}" stroke-linecap="round"/>`,
  });
}
// petite voiture vue de côté ; (x, y) = milieu du bas des roues ; o : s, fill, night (phares allumés), layer
function voiture(x, y, o = {}) {
  const s = o.s ?? 1,
    L = o.layer,
    j = o.jmp ?? 0.5;
  const q = (pts) => pts.map(([px, py]) => [x + px * s, y + py * s]);
  const base = { layer: L, jmp: j };
  if (o.night)
    P({
      ...base,
      pts: q([
        [200, -96],
        [520, -150],
        [520, -10],
        [200, -66],
      ]),
      fill: "#ffe9a0",
      alpha: 0.4,
      lift: 0,
    });
  P({
    ...base,
    pts: q([
      [-130, -110],
      [-90, -196],
      [70, -196],
      [130, -110],
    ]),
    smooth: false,
    fill: o.fill || "#e4572e",
    stock: "sugar",
    lift: 5,
  });
  P({
    ...base,
    pts: q(rrect(-210, -122, 420, 96, 30)),
    fill: o.fill || "#e4572e",
    stock: "sugar",
    lift: 7,
  });
  for (const wx of [-78, 12])
    P({
      ...base,
      pts: q(rect(wx, -182, 78, 62, 2, 2)),
      fill: o.night ? "#ffe9a0" : "#a8d5ee",
      lift: 1,
    });
  P({ ...base, pts: q(oval(196, -84, 14, 18, 10)), smooth: true, fill: "#ffd84a", lift: 1 });
  P({ ...base, pts: q(rect(-214, -52, 428, 14, 1, 1)), fill: "#2b2b2b", lift: 1 });
  for (const wx of [-120, 120]) {
    P({ ...base, pts: q(oval(wx, -30, 46, 46, 20)), smooth: true, fill: "#2b2b2b", lift: 4 });
    P({ ...base, pts: q(oval(wx, -30, 18, 18, 12)), smooth: true, fill: "#c9cfe0", lift: 1 });
  }
}

// --- Cuisine ---
// contour d'un grain de maïs à pop-corn (pointe en bas), centré sur (x, y), à l'échelle s
const maisPts = (x, y, s = 1) =>
  [
    [-40, -46],
    [0, -58],
    [40, -46],
    [56, -10],
    [42, 34],
    [16, 60],
    [0, 64],
    [-16, 60],
    [-42, 34],
    [-56, -10],
  ].map(([px, py]) => [x + px * s, y + py * s]);
// un grain de maïs à pop-corn ; o : s, fill, layer, anim, show… (pivot au centre)
function mais(x, y, o = {}) {
  const s = o.s ?? 1;
  return P({
    pivot: [x, y],
    ...o,
    pts: maisPts(x, y, s),
    smooth: true,
    fill: o.fill || "#f2b134",
    stock: "sugar",
    lift: o.lift ?? 5,
    over: (w, h) =>
      `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.14}" ry="${h * 0.1}" fill="#ffe9a0" opacity=".9" transform="rotate(-24 ${w * 0.36} ${h * 0.3})"/><path d="M${w * 0.36} ${h * 0.84}Q${w / 2} ${h * 1.02} ${w * 0.64} ${h * 0.84}Q${w / 2} ${h * 0.74} ${w * 0.36} ${h * 0.84}Z" fill="#fdf3d0"/>`,
  });
}
// un pop-corn éclaté : une mousse blanche à plusieurs bosses, avec un reste de coque ; o : s, seed, layer, anim…
function popcorn(x, y, o = {}) {
  const s = o.s ?? 1,
    seed = o.seed ?? 1;
  const base = { pivot: [x, y], lift: o.lift ?? 5, ...o };
  const out = [];
  [
    [0, 0, 44, 40, "#fdf8e8"],
    [-34, -18, 30, 28, "#fffdf4"],
    [30, -24, 32, 28, "#f6eccb"],
    [26, 24, 30, 26, "#fffdf4"],
    [-28, 26, 28, 24, "#f6eccb"],
  ].forEach(([dx, dy, rx, ry, fill], i) =>
    out.push(
      P({
        ...base,
        snd: i ? false : base.snd,
        pts: blob(x + dx * s, y + dy * s, rx * s, ry * s, 9, seed * 7 + i, 0.16),
        smooth: true,
        fill,
        stock: "sugar",
        lift: (base.lift ?? 5) - (i ? 2 : 0),
      }),
    ),
  );
  out.push(
    P({
      ...base,
      snd: false,
      pts: [
        [x - 12 * s, y + 4 * s],
        [x + 14 * s, y - 2 * s],
        [x + 6 * s, y + 16 * s],
      ],
      fill: "#c98a1c",
      lift: 1,
    }),
  );
  return out;
}
// flammes : trois formes de rechange qui dansent ; (x, y) = milieu du pied, w = largeur, h = hauteur
function flammes(x, y, w, h, o = {}) {
  const n = o.n ?? 3;
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < n; i++) {
      const fx = x - w / 2 + ((i + 0.5) * w) / n,
        fw = (w / n) * 0.62,
        fh = h * (0.7 + 0.3 * rnd(i * 3 + k * 7)),
        lean = (rnd(i + k * 5) - 0.5) * fw * 0.9;
      for (const [c, sc] of [
        [o.outer || "#ff8a1f", 1],
        [o.inner || "#ffd23f", 0.55],
      ])
        P({
          layer: o.layer,
          into: o.into,
          pts: [
            [fx - fw * sc, y],
            [fx - fw * 0.7 * sc, y - fh * 0.5 * sc],
            [fx + lean * sc, y - fh * sc],
            [fx + fw * 0.6 * sc, y - fh * 0.45 * sc],
            [fx + fw * sc, y],
          ],
          smooth: true,
          fill: c,
          stock: "sugar",
          lift: o.lift ?? 2,
          jmp: o.jmp ?? 0.4,
          show: (t, st) => (o.show ? o.show(t) : true) && Math.floor(st / 2 + i) % 3 === k,
        });
    }
}

// --- Pièces de l'épisode 34 (les astronautes) ---
// personnage en papier, vu de face, articulé : astronaute(x, y, { s, suit, pants, skin, hair, plain (sans écusson),
//   coiffe: "queue" | "court" | "boucles" | "couettes" | "long",
//   anim (tout le corps), pose: (t) => ({ aL, aR (bras : 0 = le long du corps, 90 = à l'horizontale), lL, lR (jambes), head (tête penchée),
//   kL, kR (jambe raccourcie : genou levé), mouth: 0 sourire | 1 « o » | 2 grand ouvert, eyes: 0 ouverts | 1 fermés | 2 écarquillés, look: [dx, dy] }), res, layer, into })
function astronaute(x, y, o = {}) {
  const s = o.s ?? 1,
    pose = o.pose || (() => null),
    memo = { t: null, p: {} };
  const ps = (t) => {
    if (memo.t !== t) {
      memo.t = t;
      memo.p = pose(t) || {};
    }
    return memo.p;
  };
  const base = { layer: o.layer, into: o.into, res: o.res, jmp: o.jmp ?? 0 };
  const skin = o.skin || "#f2c9a0",
    skin2 = o.skin2 || "#e0a878",
    suit = o.suit || "#e4572e",
    pants = o.pants || "#2f4a7a",
    hair = o.hair || "#5a3a26";
  const q = (dx, dy) => [x + dx * s, y + dy * s];
  const R = (dx, dy, w, h, r) => rrect(x + dx * s, y + dy * s, w * s, h * s, r * s);
  const O = (dx, dy, rx, ry, n = 14) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: o.flow ?? true }, () => {
    for (const d of [-1, 1])
      group(
        {
          pivot: q(d * 30, 78),
          anim: (t) => ({
            r: (d < 0 ? ps(t).lL : ps(t).lR) ?? -d * 5,
            sy: (d < 0 ? ps(t).kL : ps(t).kR) ?? 1, // genou levé vers nous : la jambe raccourcit
          }),
        },
        () => {
          P({
            ...base,
            pts: R(d * 30 - 25, 66, 50, 150, 22),
            fill: pants,
            stock: "sugar",
            lift: 3,
          });
          P({
            ...base,
            pts: R(d * 30 - 27 + (d > 0 ? 0 : -14), 200, 68, 36, 17),
            fill: "#fbf8f0",
            stock: "sugar",
            lift: 2,
          });
        },
      );
    for (const d of [-1, 1])
      group(
        { pivot: q(d * 60, -60), anim: (t) => ({ r: -d * ((d < 0 ? ps(t).aL : ps(t).aR) ?? 14) }) },
        () => {
          P({
            ...base,
            pts: R(d * 60 - 17, -60, 34, 138, 17),
            fill: skin,
            stock: "sugar",
            lift: 3,
          });
          P({
            ...base,
            pts: O(d * 60, 82, 23, 23, 12),
            smooth: true,
            fill: skin,
            stock: "sugar",
            lift: 3,
          });
          P({ ...base, pts: R(d * 60 - 23, -78, 46, 76, 22), fill: suit, stock: "sugar", lift: 4 });
        },
      );
    P({
      ...base,
      pts: R(-66, -92, 132, 184, 44),
      fill: suit,
      stock: "sugar",
      lift: 5,
      extra: (w, h) =>
        (o.plain
          ? ""
          : `<rect x="${w * 0.6}" y="${h * 0.2}" width="${w * 0.22}" height="${h * 0.14}" rx="4" fill="#fbf8f0"/><rect x="${w * 0.6}" y="${h * 0.2}" width="${w * 0.073}" height="${h * 0.14}" fill="#2f5bd3"/><rect x="${w * 0.747}" y="${h * 0.2}" width="${w * 0.073}" height="${h * 0.14}" fill="#d9486e"/>`) +
        `<path d="M${w * 0.34} 0L${w * 0.5} ${h * 0.14}L${w * 0.66} 0" stroke="#fbf8f0" stroke-width="${7 * s}" fill="none"/>`,
    });
    group({ pivot: q(0, -100), anim: (t) => ({ r: ps(t).head ?? 0 }) }, () => {
      P({ ...base, pts: R(-17, -116, 34, 40, 10), fill: skin2, lift: 0 });
      if (o.coiffe === "long")
        P({ ...base, pts: R(-72, -216, 144, 122, 52), fill: hair, stock: "sugar", lift: 2 }); // un carré, jusqu'au menton
      if (o.coiffe === "couettes")
        for (const d of [-1, 1])
          P({
            ...base,
            pts: O(d * 76, -176, 26, 34, 12),
            smooth: true,
            fill: hair,
            stock: "sugar",
            lift: 2,
            pivot: q(d * 56, -196),
            flow: true,
            anim: (t) => ({ r: d * (6 * Math.sin(t * 1.9 + x) + (ps(t).hairR || 0)) }),
          });
      if (o.coiffe === "queue")
        P({
          ...base,
          pts: [q(-20, -200), q(-34, -262), q(-6, -318), q(30, -300), q(22, -250), q(26, -200)],
          smooth: true,
          fill: hair,
          stock: "sugar",
          lift: 2,
          pivot: q(0, -200),
          flow: true,
          anim: (t) => ({
            r: 9 * Math.sin(t * 1.7 + x) + (ps(t).hairR || 0),
            sy: 1 + 0.05 * Math.sin(t * 2.3),
          }),
        });
      for (const d of [-1, 1])
        P({ ...base, pts: O(d * 58, -152, 13, 17, 10), smooth: true, fill: skin2, lift: 1 });
      P({
        ...base,
        pts: O(0, -156, 60, 64, 20),
        smooth: true,
        fill: skin,
        stock: "sugar",
        lift: 5,
      });
      P({
        ...base,
        pts:
          o.coiffe === "boucles"
            ? blob(x, y - 206 * s, 70 * s, 40 * s, 12, 5, 0.22)
            : [
                q(-62, -164),
                q(-56, -212),
                q(-16, -232),
                q(30, -228),
                q(60, -200),
                q(62, -164),
                q(40, -190),
                q(0, -196),
                q(-40, -188),
              ],
        smooth: true,
        fill: hair,
        stock: "sugar",
        lift: 3,
      });
      // les yeux : ouverts (ils clignent), écarquillés, ou fermés
      for (const d of [-1, 1]) {
        P({
          ...base,
          pts: O(d * 23, -160, 8, 10, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          pivot: q(d * 23, -160),
          show: (t) => (ps(t).eyes || 0) !== 1,
          anim: (t) => {
            const p = ps(t),
              big = p.eyes === 2 ? 1.45 : 1,
              lk = p.look || [0, 0];
            return {
              x: lk[0] * s * (p.cross ? -d : 1),
              y: lk[1] * s,
              sx: big,
              sy: (t * 0.37 + x * 0.01) % 1 < 0.035 && !p.eyes ? 0.15 : big,
            };
          },
        });
        P({
          ...base,
          pts: curveStrip([q(d * 23 - 11, -160), q(d * 23, -155), q(d * 23 + 11, -160)], 5 * s),
          fill: INK,
          lift: 0,
          show: (t) => ps(t).eyes === 1,
        });
      }
      P({ ...base, pts: O(0, -140, 9, 7, 10), smooth: true, fill: skin2, lift: 0 });
      for (const d of [-1, 1])
        P({
          ...base,
          pts: O(d * 38, -134, 12, 8, 10),
          smooth: true,
          fill: "#f08a7a",
          alpha: 0.5,
          lift: 0,
        });
      P({
        ...base,
        pts: curveStrip([q(-17, -122), q(0, -114), q(17, -122)], 5.5 * s),
        fill: INK,
        lift: 0,
        show: (t) => !ps(t).mouth,
      });
      P({
        ...base,
        pts: O(0, -117, 10, 12, 12),
        smooth: true,
        fill: "#7a2a2a",
        lift: 0,
        show: (t) => ps(t).mouth === 1,
      });
      P({
        ...base,
        pts: O(0, -112, 21, 27, 14),
        smooth: true,
        fill: "#7a2a2a",
        lift: 0,
        show: (t) => ps(t).mouth === 2,
        extra: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.86}" rx="${w * 0.3}" ry="${h * 0.24}" fill="#e8748a"/>`,
      });
    });
  });
}
// trait épais le long d'une courbe douce (sourire, paupière, câble)
function curveStrip(pts, w, n = 6) {
  return strip(curve(pts, n), w);
}
// boule d'eau en apesanteur : elle tremblote comme de la gelée. o : anim (trajet), fill, layer, res
function bouleEau(x, y, r, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      into: o.into,
      res: o.res,
      pts: oval(x, y, r, r, 18),
      smooth: true,
      fill: o.fill || "#7cc8f5",
      alpha: o.alpha ?? 0.88,
      lift: o.lift ?? 5,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const w = (o.wob ?? 0.07) * Math.sin(t * 5.2 + x);
        return { sx: 1 + w, sy: 1 - w, r: 20 * Math.sin(t * 0.9) };
      },
      extra: (w, h) =>
        `<ellipse cx="${w * 0.5}" cy="${h * 0.56}" rx="${w * 0.4}" ry="${h * 0.36}" fill="${o.deep || "#4aa8e8"}" opacity=".45"/><ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="${w * 0.13}" ry="${h * 0.09}" fill="#fff" opacity=".9" transform="rotate(-30 ${w * 0.34} ${h * 0.3})"/><circle cx="${w * 0.68}" cy="${h * 0.7}" r="${w * 0.05}" fill="#fff" opacity=".7"/>`,
    });
  });
}
// la station spatiale vue de dehors : poutre, huit panneaux solaires, modules. o : s, anim, layer, jmp
function station(x, y, o = {}) {
  const s = o.s ?? 1,
    base = { layer: o.layer, into: o.into, res: o.res, jmp: o.jmp ?? 0 };
  const R = (dx, dy, w, h, r = 0) =>
    r
      ? rrect(x + dx * s, y + dy * s, w * s, h * s, r * s)
      : rect(x + dx * s, y + dy * s, w * s, h * s);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1])
      for (const k of [0, 1])
        for (const u of [-1, 1])
          P({
            ...base,
            pts: R(d * (150 + k * 96) - 40, u > 0 ? 16 : -176, 80, 160),
            fill: "#2f5bd3",
            stock: "sugar",
            lift: 4,
            extra: (w, h) =>
              `<path d="M${w / 2} 0V${h}M0 ${h / 4}H${w}M0 ${h / 2}H${w}M0 ${(3 * h) / 4}H${w}" stroke="#8fb8ff" stroke-width="${3 * s}"/>`,
          });
    P({ ...base, pts: R(-300, -9, 600, 18), fill: "#a7afba", stock: "sugar", lift: 3 });
    for (const d of [-1, 1])
      P({
        ...base,
        pts: R(d * 62 - 24, 20, 48, 110),
        fill: "#e9edf3",
        lift: 3,
        extra: (w, h) =>
          `<path d="M0 ${h / 3}H${w}M0 ${(2 * h) / 3}H${w}" stroke="#b9c2cf" stroke-width="${3 * s}"/>`,
      });
    P({ ...base, pts: R(-34, -150, 68, 300, 26), fill: "#f4f6fa", stock: "sugar", lift: 6 });
    P({
      ...base,
      pts: R(-120, -36, 240, 72, 30),
      fill: "#fbfcfe",
      stock: "sugar",
      lift: 7,
      extra: (w, h) =>
        `<path d="M${w * 0.3} 0V${h}M${w * 0.7} 0V${h}" stroke="#c5ccd8" stroke-width="${4 * s}"/>`,
    });
    P({
      ...base,
      pts: oval(x, y, 20 * s, 20 * s, 14),
      smooth: true,
      fill: "#8fd3ff",
      lift: 1,
      extra: (w, h) =>
        `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2 - 2 * s}" fill="none" stroke="#5d6b80" stroke-width="${4 * s}"/>`,
    });
    P({ ...base, pts: R(-22, 150, 44, 50, 12), fill: "#d3dae6", stock: "sugar", lift: 4 });
    P({ ...base, pts: R(-16, -196, 32, 50, 10), fill: "#f2b134", stock: "sugar", lift: 4 });
  });
}
// la Terre en papier : mer bleue, continents verts déchirés, nuages. terre(x, y, r, { anim, spin (tours par seconde), layer })
function terre(x, y, r, o = {}) {
  const base = { layer: o.layer, into: o.into, res: o.res, jmp: o.jmp ?? 0 };
  P({
    ...base,
    pts: oval(x, y, r * 1.06, r * 1.06, 40),
    smooth: true,
    fill: "#8fd3ff",
    alpha: 0.28,
    lift: 0,
  });
  const land = [];
  const sd = o.seed ?? 0;
  [
    [-0.4, -0.18, 0.27, 0.36, "#5fb36a"],
    [0.36, -0.3, 0.34, 0.24, "#5fb36a"],
    [0.3, 0.34, 0.17, 0.24, "#8cc56a"],
    [-0.2, 0.62, 0.22, 0.1, "#8cc56a"],
    [0, -0.98, 0.42, 0.13, "#f4f6fa"],
    [0.05, 1.0, 0.36, 0.11, "#f4f6fa"],
  ].forEach(([dx, dy, rx, ry, c], i) =>
    land.push(
      `<path d="${smoothD(blob(x + dx * r, y + dy * r, rx * r, ry * r, 11, i + 2 + sd, 0.34))}" fill="${c}"/>`,
    ),
  );
  [
    [-0.1, -0.5, 0.3],
    [0.45, 0.05, 0.24],
    [-0.5, 0.3, 0.26],
  ].forEach(([dx, dy, w], i) =>
    land.push(
      `<path d="${smoothD(blob(x + dx * r, y + dy * r, w * r, 0.05 * r, 8, i + 20 + sd, 0.3))}" fill="#fff" opacity=".85"/>`,
    ),
  );
  return P({
    ...base,
    pts: oval(x, y, r, r, 48),
    smooth: true,
    fill: "#2f7fc4",
    stock: "sugar",
    lift: o.lift ?? 8,
    art: land.join(""),
    flow: true,
    anim: o.anim || (o.spin ? (t) => ({ r: t * o.spin * 360 }) : undefined),
  });
}
// ciel étoilé fixe (à poser dans un calque de parallaxe 0) : fond bleu nuit et étoiles qui scintillent
function cielEtoile(layer, o = {}) {
  P({
    layer,
    pts: rect(-60, -60, 2040, 1200),
    fill: o.fill || "#10142e",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      `<defs><radialGradient id="spg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="${o.glow || "#27316a"}"/><stop offset="1" stop-color="${o.fill || "#10142e"}"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#spg)"/>`,
  });
  for (let i = 0; i < (o.n ?? 70); i++) {
    const r = 4 + rnd(i * 2 + 1) * 9;
    P({
      layer,
      pts: starPts(rnd(i * 3 + 1) * 1920, rnd(i * 5 + 2) * 1080, r, r * 0.42, 4, i),
      fill: i % 5 ? "#ffffff" : "#ffe9a0",
      lift: 0,
      res: 1,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * (1 + (i % 5) * 0.3) + i) }),
    });
  }
}
// l'intérieur d'un module de la station (calques « board » et « world ») : parois à panneaux, rampes lumineuses,
// mains courantes bleues, casiers, câbles. o : accent (couleur des casiers), hublot: [x, y, r] → renvoie la boîte ronde du hublot
function moduleISS(o = {}) {
  const acc = o.accent || "#2f6f8f",
    sd = o.seed ?? 0;
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: o.wall || "#e6eaf0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) => {
      let d = "";
      for (let i = 0; i < 12; i++) d += `M${i * 262 + 90} 0V${h}`;
      for (let j = 0; j < 9; j++) d += `M0 ${j * 236 + 60}H${w}`;
      let c = "";
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 9; j++)
          c += `<circle cx="${i * 262 + 108}" cy="${j * 236 + 78}" r="5" fill="#b4bcc9"/>`;
      return `<path d="${d}" stroke="#cbd2dd" stroke-width="5" fill="none"/>${c}`;
    },
  });
  // plafond et plancher, plus sombres, avec les rampes lumineuses
  for (const top of [true, false])
    P({
      layer: "board",
      pts: rect(-500, top ? -400 : 985, 2920, top ? 496 : 500, top ? 3 : 4, 2),
      fill: "#c3cbd8",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      res: 1,
    });
  for (let i = 0; i < 4; i++) {
    const lx = -180 + i * 620;
    P({
      layer: "board",
      pts: rrect(lx - 24, 20, 368, 62, 30),
      fill: "#fffbe0",
      alpha: 0.4,
      lift: 0,
      jmp: 0,
    });
    P({ layer: "board", pts: rrect(lx, 34, 320, 34, 17), fill: "#fffdf0", lift: 2, jmp: 0 });
  }
  // casiers et carrés de velcro
  for (let i = 0; i < 6; i++) {
    const cx = -240 + i * 450 + rnd(i + sd) * 60,
      cy = i % 2 ? 150 : 740,
      cw = 190 + rnd(i * 3 + sd) * 70,
      ch = 170;
    if (o.keep && !o.keep(cx, cy, cw, ch)) continue;
    P({
      layer: "board",
      pts: rect(cx, cy, cw, ch, i + sd, 2),
      fill: i % 3 ? "#f4f6fa" : acc,
      stock: "sugar",
      lift: 4,
      jmp: 0,
      extra: (w, h) =>
        `<rect x="${w * 0.36}" y="${h * 0.42}" width="${w * 0.28}" height="14" rx="7" fill="#8b95a6"/><rect x="14" y="14" width="46" height="24" fill="${i % 3 ? acc : "#f2b134"}"/>`,
    });
  }
  // un câble jaune qui court sous le plafond
  P({
    layer: "board",
    pts: curveStrip(
      [
        [-400, 120],
        [100, 150],
        [520, 112],
        [980, 148],
        [1460, 116],
        [1900, 150],
        [2380, 120],
      ],
      9,
    ),
    fill: "#f2b134",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  // les mains courantes bleues
  for (const [hx, hy] of o.rails || [
    [330, 940],
    [1240, 940],
  ]) {
    for (const dx of [14, 196])
      P({ pts: rect(hx + dx, hy, 14, 40), fill: "#8b95a6", lift: 2, jmp: 0 });
    P({ pts: rrect(hx, hy - 12, 224, 24, 12), fill: "#2f5bd3", stock: "sugar", lift: 6, jmp: 0 });
  }
  if (!o.hublot) return null;
  const [wx, wy, wr] = o.hublot;
  P({
    layer: "board",
    pts: oval(wx, wy, wr + 34, wr + 34, 28),
    smooth: true,
    fill: "#8b95a6",
    stock: "sugar",
    lift: 5,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(wx, wy, wr + 8, wr + 8, 28),
    smooth: true,
    fill: "#5d6b80",
    lift: 0,
    jmp: 0,
  });
  const box = clipbox(wx - wr, wy - wr, 2 * wr, 2 * wr, "board", true);
  P({
    layer: "board",
    into: box,
    pts: rect(wx - wr, wy - wr, 2 * wr, 2 * wr),
    fill: "#10142e",
    lift: 0,
    pad: 0,
    jmp: 0,
  });
  for (let i = 0; i < 9; i++)
    P({
      layer: "board",
      into: box,
      pts: starPts(
        wx - wr + rnd(i + 40) * 2 * wr,
        wy - wr + rnd(i * 3 + 41) * wr * 1.1,
        7,
        3,
        4,
        i,
      ),
      fill: "#fff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => ({ s: 1 + 0.3 * Math.sin(t * 2 + i) }),
    });
  terre(wx - wr * 0.2, wy + wr * 1.75, wr * 1.5, {
    layer: "board",
    into: box,
    lift: 0,
    seed: sd,
    anim: (t) => ({ r: -t * 4 }),
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    P({
      layer: "board",
      pts: oval(wx + Math.cos(a) * (wr + 21), wy + Math.sin(a) * (wr + 21), 7, 7, 8),
      smooth: true,
      fill: "#5d6b80",
      lift: 0,
      jmp: 0,
    });
  }
  return box;
}
// contour d'un croissant (les deux pointes vers le bas)
function croissantPts(x, y, r) {
  const p = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI + (i / 10) * Math.PI;
    p.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9 + r * 0.45]);
  }
  for (let i = 10; i >= 0; i--) {
    const a = Math.PI + (i / 10) * Math.PI;
    p.push([x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.28 + r * 0.6]);
  }
  return p;
}
// le même personnage sert pour tout le monde (élèves, maîtresse, volontaires…) : sans écusson par défaut
const personnage = (x, y, o = {}) => astronaute(x, y, { plain: true, ...o });

// --- Pièces de l'épisode 36 (le bateau) ---
// paquebot vu de côté ; (x, y) = milieu de la ligne de flottaison ; o : s, anim, layer, fumee (faux : sans fumée)
function paquebot(x, y, o = {}) {
  const s = o.s ?? 1,
    base = { layer: o.layer, into: o.into, res: o.res, jmp: o.jmp ?? 0 };
  const q = (dx, dy) => [x + dx * s, y + dy * s];
  const R = (dx, dy, w, h, r = 0) =>
    r
      ? rrect(x + dx * s, y + dy * s, w * s, h * s, r * s)
      : rect(x + dx * s, y + dy * s, w * s, h * s);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la fumée des cheminées
    if (o.fumee !== false)
      for (let i = 0; i < 4; i++)
        P({
          ...base,
          pts: blob(x + 60 * s, y - 330 * s, 46 * s, 34 * s, 8, i + 2, 0.2),
          smooth: true,
          fill: "#f4f1ea",
          alpha: 0.9,
          lift: 2,
          flow: true,
          anim: (t) => {
            const u = (((t * 0.35 + i / 4) % 1) + 1) % 1;
            return { x: (120 * u + (i % 2) * 150 - 40) * s, y: -150 * u * s, s: 0.5 + u, a: 1 - u };
          },
        });
    for (const dx of [-40, 110])
      P({
        ...base,
        pts: [q(dx, -230), q(dx + 14, -320), q(dx + 84, -320), q(dx + 98, -230)],
        fill: "#d9482f",
        stock: "sugar",
        lift: 3,
        extra: (w, h) => `<rect width="${w}" height="${h * 0.3}" fill="#2a2320"/>`,
      });
    // les ponts
    P({
      ...base,
      pts: R(-250, -240, 520, 70, 16),
      fill: "#fbfcfe",
      stock: "sugar",
      lift: 4,
      extra: (w, h) => {
        let c = "";
        for (let i = 0; i < 9; i++)
          c += `<rect x="${(26 + i * 54) * s}" y="${h * 0.28}" width="${30 * s}" height="${h * 0.4}" rx="${5 * s}" fill="#8fd3ff"/>`;
        return c;
      },
    });
    P({
      ...base,
      pts: R(-360, -180, 760, 80, 16),
      fill: "#f4f6fa",
      stock: "sugar",
      lift: 5,
      extra: (w, h) => {
        let c = "";
        for (let i = 0; i < 13; i++)
          c += `<rect x="${(30 + i * 55) * s}" y="${h * 0.26}" width="${30 * s}" height="${h * 0.42}" rx="${5 * s}" fill="#8fd3ff"/>`;
        return c;
      },
    });
    // la coque : blanche, bande rouge, fond bleu marine ; elle descend sous la ligne de flottaison
    P({
      ...base,
      pts: [q(-560, -110), q(600, -110), q(520, 110), q(-480, 110)],
      smooth: false,
      fill: "#fbfcfe",
      stock: "sugar",
      lift: 7,
      extra: (w, h) => {
        let c = `<rect x="0" y="${h * 0.5}" width="${w}" height="${h}" fill="#24345a"/><rect x="0" y="${h * 0.42}" width="${w}" height="${h * 0.09}" fill="#d9482f"/>`;
        for (let i = 0; i < 16; i++)
          c += `<circle cx="${(90 + i * 62) * s}" cy="${h * 0.22}" r="${11 * s}" fill="#8fd3ff" stroke="#8b95a6" stroke-width="${3 * s}"/>`;
        return c;
      },
    });
    P({
      ...base,
      pts: [q(430, -110), q(600, -110), q(566, -160)],
      fill: "#f4f6fa",
      stock: "sugar",
      lift: 3,
    });
    P({ ...base, pts: R(300, -260, 8, 90), fill: "#8b95a6", lift: 2 });
    P({
      ...base,
      pts: [q(308, -260), q(370, -244), q(308, -228)],
      fill: "#f2b134",
      lift: 2,
      flow: true,
      pivot: q(308, -244),
      anim: (t) => ({ sx: 1 + 0.12 * Math.sin(t * 7) }),
    });
  });
}
// une bande de mer dont le bord ondule (deux poses qui glissent) : mer(layer, y, { fill, alpha, amp, speed, x0, x1, bas })
function mer(y, o = {}) {
  const x0 = o.x0 ?? -700,
    x1 = o.x1 ?? 2620,
    bas = o.bas ?? 1700;
  const pts = [];
  for (let x = x0 - 240; x <= x1 + 240; x += 60)
    pts.push([x, y + (o.amp ?? 10) * Math.sin((x / 120) * Math.PI)]);
  pts.push([x1 + 240, bas], [x0 - 240, bas]);
  return P({
    layer: o.layer,
    pts,
    smooth: false,
    fill: o.fill || "#2f7fc4",
    stock: "sugar",
    alpha: o.alpha,
    lift: o.lift ?? 3,
    jmp: 0,
    res: o.res ?? 1,
    flow: true,
    anim: (t) => ({
      x: ((((t * (o.speed ?? 40)) % 240) + 240) % 240) - 120,
      y: (o.houle ?? 4) * Math.sin(t * 1.3 + y),
    }),
  });
}
// flèche de force avec un rebond vivant : force(x, y, longueur, angle, couleur, { w, tin, tout, show, anim })
function force(x, y, len, deg, fill, o = {}) {
  return P({
    layer: o.layer,
    into: o.into,
    pts: arrowPts(x, y, len, deg, o.w ?? 40),
    fill,
    stock: "sugar",
    lift: o.lift ?? 8,
    jmp: o.jmp ?? 0,
    tin: o.tin,
    tout: o.tout,
    to: o.to || [0, 0, 0],
    from: o.from || [0, deg > 0 ? -60 : 60, 0],
    snd: o.snd ?? "pop",
    show: o.show,
    flow: true,
    pivot: [x, y],
    anim: o.anim || ((t) => ({ s: 1 + 0.04 * Math.sin(t * 5 + x) })),
  });
}

// éclaboussures : n gouttes qui giclent de (x, y) à l'instant t0, puis retombent
// o : seed, spread (ouverture de la gerbe, en radians), v (vitesse), r (taille), fill, layer, into
function eclabousse(t0, x, y, n, o = {}) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (rnd(i * 3 + (o.seed ?? 0)) - 0.5) * (o.spread ?? 1.8),
      v = (o.v ?? 520) * (0.6 + 0.5 * rnd(i * 7 + 1 + (o.seed ?? 0))),
      r = (o.r ?? 9) * (0.6 + 0.7 * rnd(i * 5 + 2));
    P({
      layer: o.layer,
      into: o.into,
      pts: oval(0, 0, r, r * 1.25, 10),
      smooth: true,
      fill: o.fill || "#8fd0f5",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t >= t0 && t < t0 + 0.75,
      anim: (t) => {
        const u = t - t0;
        return {
          x: x + Math.cos(a) * v * u,
          y: y + Math.sin(a) * v * u + 900 * u * u,
          s: 1 - 0.5 * lin(u, 0.4, 0.75),
        };
      },
    });
  }
}

// molécule d'eau « en tête de souris » : un gros atome d'oxygène (rouge) et deux petits hydrogènes (blancs),
// en un seul papier posé en (0, 0) : c'est `anim` qui la place. o : R (rayon), half (demi-angle entre les deux
// hydrogènes), fill, ear, plus les options de P (anim, show, layer, into, res…)
function moleculeEau(o = {}) {
  const R = o.R ?? 30,
    r = R * 0.5,
    d = R * 1.15,
    ha = ((o.half ?? 60) * Math.PI) / 180;
  const ears = [-1, 1].map((k) => [k * d * Math.sin(ha), -d * Math.cos(ha)]);
  const pts = [];
  let x0 = 1e9,
    y0 = 1e9;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU,
      dx = Math.cos(a),
      dy = Math.sin(a);
    let rho = R;
    for (const [ex, ey] of ears) {
      const b = ex * dx + ey * dy,
        disc = r * r - (ex * ex + ey * ey) + b * b;
      if (disc > 0 && b > 0) rho = Math.max(rho, b + Math.sqrt(disc));
    }
    pts.push([dx * rho, dy * rho]);
    x0 = Math.min(x0, dx * rho);
    y0 = Math.min(y0, dy * rho);
  }
  return P({
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    pivot: [0, 0],
    ...o,
    pts,
    fill: o.fill || "#e4572e",
    extra: () =>
      ears
        .map(
          ([ex, ey]) =>
            `<circle cx="${f1(ex - x0)}" cy="${f1(ey - y0)}" r="${f1(r + 1)}" fill="${o.ear || "#fbf8f0"}"/>`,
        )
        .join(""),
  });
}

// poisson vu de profil, tourné vers la droite ; (x, y) = milieu du corps.
// o : s, fill, belly, anim (tout le poisson : renvoyer sx: -1 pour qu'il fasse demi-tour), wag(t) → angle de la queue
// (une valeur qui ne change plus = poisson figé), big(t) → yeux écarquillés, more(base, s) → accessoires (écharpe…)
function poisson(x, y, o = {}) {
  const s = o.s ?? 1,
    fill = o.fill || "#f2812e",
    fin = o.fin || "#d9622a";
  const base = { layer: o.layer, into: o.into, jmp: o.jmp ?? 0, res: o.res };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...base,
      pts: [
        [x - 48 * s, y],
        [x - 100 * s, y - 36 * s],
        [x - 86 * s, y],
        [x - 100 * s, y + 36 * s],
      ],
      fill: fin,
      stock: "sugar",
      lift: 2,
      pivot: [x - 48 * s, y],
      anim: (t) => ({ r: 22 * Math.sin(o.wag ? o.wag(t) : t * 7) }),
    });
    P({
      ...base,
      pts: [
        [x - 24 * s, y - 24 * s],
        [x + 2 * s, y - 60 * s],
        [x + 26 * s, y - 24 * s],
      ],
      fill: fin,
      stock: "sugar",
      lift: 1,
    });
    P({
      ...base,
      pts: oval(x, y, 62 * s, 36 * s, 20),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 3,
      over: (w, h) =>
        `<ellipse cx="${w * 0.48}" cy="${h * 0.8}" rx="${w * 0.36}" ry="${h * 0.2}" fill="${o.belly || "#fbe3c0"}"/><path d="M${w * 0.62} ${h * 0.3}q${-w * 0.08} ${h * 0.22} 0 ${h * 0.44}" stroke="${fin}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    });
    P({
      ...base,
      pts: oval(x + 36 * s, y - 8 * s, 11 * s, 11 * s, 12),
      smooth: true,
      fill: "#fbf8f0",
      lift: 1,
      show: (t) => !(o.big && o.big(t)),
      over: (w, h) => `<circle cx="${w / 2 + 3 * s}" cy="${h / 2}" r="${5.5 * s}" fill="${INK}"/>`,
    });
    P({
      ...base,
      pts: oval(x + 36 * s, y - 10 * s, 17 * s, 17 * s, 14),
      smooth: true,
      fill: "#fbf8f0",
      lift: 1,
      show: (t) => !!(o.big && o.big(t)),
      over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${4.5 * s}" fill="${INK}"/>`,
    });
    if (o.more) o.more(base, s);
  });
}

// sapin enneigé ; (x, y) = pied du tronc ; o : s, layer, fill
function sapin(x, y, o = {}) {
  const s = o.s ?? 1,
    L = o.layer,
    j = o.jmp ?? 0.4;
  P({
    layer: L,
    into: o.into,
    pts: rect(x - 12 * s, y - 50 * s, 24 * s, 54 * s),
    fill: "#6b4a34",
    stock: "kraft",
    lift: 2,
    jmp: j,
  });
  [
    [0, 120, 110],
    [70, 96, 100],
    [140, 70, 90],
  ].forEach(([dy, w, h], i) => {
    const y0 = y - 40 * s - dy * s;
    P({
      layer: L,
      into: o.into,
      pts: [
        [x - w * s, y0],
        [x, y0 - h * s],
        [x + w * s, y0],
      ],
      fill: o.fill || (i % 2 ? "#2f7a55" : "#256a48"),
      stock: "sugar",
      lift: 3 + i,
      jmp: j,
      over: (W, H) =>
        `<path d="M${W / 2} 0L${W * 0.3} ${H * 0.42}q${W * 0.1} ${H * 0.12} ${W * 0.2} 0q${W * 0.1} ${H * 0.14} ${W * 0.2} 0z" fill="#fbfdff"/>`,
    });
  });
}

// main ouverte, doigts vers le haut, paume vers nous ; (x, y) = milieu du bas de la paume.
// o : s, skin, sleeve (couleur de la manche, ou false : bras nu), arm (longueur du bras), anim (toute la main),
//     fripe(t) → 0 lisse … 1 tout fripé (formes de rechange : lisse, un peu, beaucoup), lisse: [doigts qui restent lisses, 0 = index… 3 = petit doigt],
//     wig(t) → amplitude du remuement des doigts (0…1), more(base, s, tips) → accessoires (tips = bouts des doigts), show, layer, into, res
function mainOuverte(x, y, o = {}) {
  const s = o.s ?? 1,
    skin = o.skin || "#f2c9a0",
    line = o.line || "#c98f6a";
  const base = { layer: o.layer, into: o.into, jmp: o.jmp ?? 0, res: o.res };
  const lvl = (t, f) => {
    if (o.lisse && o.lisse.includes(f)) return 0;
    const v = o.fripe ? o.fripe(t) : 0;
    return v < 0.25 ? 0 : v < 0.7 ? 1 : 2;
  };
  const LEN = [200, 235, 220, 170];
  const tips = LEN.map((len, f) => [x + (-114 + f * 59 + 26) * s, y - (270 + len - 30) * s]);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const arm = o.arm ?? 900;
    if (o.sleeve !== false)
      P({
        ...base,
        pts: rrect(x - 100 * s, y - 20 * s, 200 * s, arm * s, 70 * s),
        fill: o.sleeve || "#d9482f",
        stock: "sugar",
        lift: 8,
        res: o.res ?? 1,
      });
    else
      P({
        ...base,
        pts: rrect(x - 78 * s, y - 30 * s, 156 * s, arm * s, 60 * s),
        fill: skin,
        stock: "sugar",
        lift: 5,
        res: o.res ?? 1,
      });
    P({
      ...base,
      pts: rrect(x - 120 * s, y - 270 * s, 240 * s, 270 * s, 70 * s),
      fill: skin,
      stock: "sugar",
      lift: 6,
    });
    // le pouce
    for (let k = 0; k < 3; k++)
      P({
        ...base,
        pts: rrect(x - 200 * s, y - 230 * s, 110 * s, (k === 2 ? 50 : 56) * s, 26 * s),
        fill: skin,
        stock: "sugar",
        lift: 6,
        pivot: [x - 110 * s, y - 190 * s],
        rot: 28,
        show: (t) => lvl(t, -1) === k,
        anim: (t) => ({ r: 6 * Math.sin(t * 3 + 1) * (o.wig ? o.wig(t) : 0) }),
        over:
          k === 0
            ? undefined
            : (w, h) =>
                [0, 1, 2]
                  .slice(0, k + 1)
                  .map(
                    (j) =>
                      `<path d="M${14 * s} ${(12 + j * 13) * s}q${12 * s} ${-6 * s} ${24 * s} 0t${24 * s} 0" stroke="${line}" stroke-width="${4.5 * s}" fill="none" stroke-linecap="round" opacity="${k === 1 ? 0.6 : 1}"/>`,
                  )
                  .join(""),
      });
    LEN.forEach((len, f) => {
      const fx = x + (-114 + f * 59) * s;
      for (let k = 0; k < 3; k++) {
        const wd = (k === 2 ? 47 : 52) * s; // fripé : le doigt est un peu plus fin
        P({
          ...base,
          pts: rrect(fx + (52 * s - wd) / 2, y - (270 + len - 30) * s, wd, len * s, 25 * s),
          fill: skin,
          stock: "sugar",
          lift: 7,
          pivot: [fx + 26 * s, y - 250 * s],
          show: (t) => lvl(t, f) === k,
          anim: (t) => ({
            r: (f - 1.5) * 5 + 7 * Math.sin(t * 6 + f * 1.3) * (o.wig ? o.wig(t) : 0),
          }),
          over:
            k === 0
              ? (w, h) =>
                  `<path d="M${10 * s} ${h * 0.44}q${w / 2 - 10 * s} ${8 * s} ${w - 20 * s} 0" stroke="${line}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round" opacity=".7"/>`
              : (w, h) =>
                  [0, 1, 2]
                    .slice(0, k + 1)
                    .map(
                      (j) =>
                        `<path d="M${(k === 1 ? 16 : 11) * s + j * 13 * s} ${16 * s}q${-7 * s} ${12 * s} 0 ${24 * s}t0 ${24 * s}t0 ${22 * s}" stroke="${line}" stroke-width="${5 * s}" fill="none" stroke-linecap="round" opacity="${k === 1 ? 0.6 : 1}"/>`,
                    )
                    .join(""),
        });
      }
    });
    if (o.more) o.more(base, s, tips);
  });
}

// molécule de savon « en têtard » : une tête ronde (qui aime l'eau) et une queue ondulée (qui aime le gras).
// Un seul papier posé en (0, 0), la queue part vers la droite : c'est `anim` qui la place et la tourne.
// o : R (rayon de la tête), L (longueur de la queue), fill, tail, plus les options de P (anim, show, layer, into, res…)
function savonMol(o = {}) {
  const R = o.R ?? 14,
    L = o.L ?? R * 3.6;
  return P({
    stock: "sugar",
    lift: 3,
    jmp: 0,
    flow: true,
    pivot: [0, 0],
    res: 2.5,
    ...o,
    pad: L + R,
    pts: oval(0, 0, R, R, 16),
    smooth: true,
    fill: o.fill || "#d9486e",
    free: `<path d="M${f1(R - 2)} 0q${f1(L / 4)} ${f1(-R * 0.7)} ${f1(L / 2)} 0t${f1(L / 2)} 0" stroke="${o.tail || "#fbf3dc"}" stroke-width="${f1(R * 0.5)}" fill="none" stroke-linecap="round"/><circle cx="${f1(-R * 0.3)}" cy="${f1(-R * 0.3)}" r="${f1(R * 0.22)}" fill="#fff" opacity=".7"/>`,
  });
}

// --- Pièces de l'épisode 45 (les chats) ---
// tête de félin vue de face ; (x, y) = milieu de la tête.
// o : s, fill, muzzle (couleur du museau), iris, mane (couleur de la crinière), roundEars (oreilles rondes : lion, tigre, guépard),
//     stripes (rayures du tigre), spots (taches et « larmes » du guépard), eyes(t) → 0 ouverts | 1 fermés (content) | 2 écarquillés,
//     look: [dx, dy] (regard), mouth(t) → 0..1 : la gueule s'ouvre (rugissement), earsBack(t) → 0..1 (oreilles couchées : peur),
//     anim, show, layer, into
function teteFelin(x, y, o = {}) {
  const s = o.s ?? 1,
    fill = o.fill || "#5d6b80",
    base = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    eyes = (t) => (o.eyes ? o.eyes(t) : 0),
    roar = (t) => (o.mouth ? o.mouth(t) : 0),
    look = o.look || [0, 0];
  return group({ pivot: q(0, 100), anim: o.anim, show: o.show, flow: true }, () => {
    if (o.mane)
      P({
        ...base,
        pts: blob(x, y + 14 * s, 218 * s, 204 * s, 20, 3, 0.14),
        smooth: true,
        fill: o.mane,
        stock: "sugar",
        lift: 3,
        pivot: q(0, 0),
        flow: true,
        anim: (t) => ({
          s: 1 + 0.07 * roar(t) + 0.012 * Math.sin(t * 3),
          r: 2 * Math.sin(t * 1.3),
        }),
      });
    [-1, 1].forEach((d) =>
      o.roundEars
        ? P({
            ...base,
            pts: oval(x + d * 100 * s, y - 86 * s, 46 * s, 46 * s, 14),
            smooth: true,
            fill,
            stock: "sugar",
            lift: 4,
            over: (w, h) =>
              `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.24}" fill="${INK}" opacity=".35"/>`,
          })
        : P({
            ...base,
            pts: [q(d * 74, -50), q(d * 112, -150), q(d * 20, -92)],
            fill,
            stock: "sugar",
            lift: 4,
            pivot: q(d * 66, -66),
            flow: true,
            anim: (t) => ({ r: d * 34 * (o.earsBack ? o.earsBack(t) : 0) }),
          }),
    );
    P({
      ...base,
      pts: oval(x, y, 128 * s, 104 * s, 22),
      smooth: true,
      fill,
      stock: "sugar",
      lift: 6,
      res: 1.5,
      over: (w, h) =>
        (o.stripes
          ? [-1, 0, 1]
              .map(
                (k) =>
                  `<path d="M${w * (0.5 + k * 0.1)} ${h * 0.04}l${-k * w * 0.02} ${h * 0.2}" stroke="${INK}" stroke-width="${10 * s}" stroke-linecap="round"/>`,
              )
              .join("") +
            [-1, 1]
              .map((d) =>
                [0, 1]
                  .map(
                    (k) =>
                      `<path d="M${w * (0.5 + d * 0.48)} ${h * (0.46 + k * 0.16)}l${-d * w * 0.14} ${h * 0.03}" stroke="${INK}" stroke-width="${10 * s}" stroke-linecap="round"/>`,
                  )
                  .join(""),
              )
              .join("")
          : "") +
        (o.spots
          ? [
              [0.3, 0.12],
              [0.5, 0.08],
              [0.7, 0.12],
              [0.4, 0.2],
              [0.6, 0.2],
              [0.12, 0.42],
              [0.88, 0.42],
              [0.1, 0.6],
              [0.9, 0.6],
            ]
              .map(([a, b]) => `<circle cx="${w * a}" cy="${h * b}" r="${6 * s}" fill="${INK}"/>`)
              .join("") +
            [-1, 1]
              .map(
                (d) =>
                  `<path d="M${w * (0.5 + d * 0.12)} ${h * 0.5}q${d * w * 0.02} ${h * 0.2} ${d * w * 0.1} ${h * 0.3}" stroke="${INK}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"/>`,
              )
              .join("")
          : "") +
        `<ellipse cx="${w / 2}" cy="${h * 0.72}" rx="${w * 0.2}" ry="${h * 0.17}" fill="${o.muzzle || "#ffffff"}" opacity="${o.muzzle ? 1 : 0.16}"/>` +
        `<path d="M${w / 2 - 9 * s} ${h * 0.63}h${18 * s}l${-9 * s} ${11 * s}z" fill="${o.nose || "#f6a5c0"}"/>` +
        `<path d="M${w / 2} ${h * 0.63 + 11 * s}v${8 * s}m${-14 * s} ${4 * s}q${7 * s} ${7 * s} ${14 * s} ${-4 * s}q${7 * s} ${11 * s} ${14 * s} ${4 * s}" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round"/>` +
        [-1, 1]
          .map((d) =>
            [0, 1]
              .map(
                (k) =>
                  `<path d="M${w * (0.5 + d * 0.24)} ${h * (0.7 + k * 0.06)}l${d * w * 0.3} ${(k ? 8 : -10) * s}" stroke="#fbf8f0" stroke-width="${3.5 * s}" stroke-linecap="round"/>`,
              )
              .join(""),
          )
          .join(""),
    });
    [-1, 1].forEach((d) => {
      P({
        ...base,
        pts: oval(x + d * 46 * s, y - 8 * s, 23 * s, 25 * s, 14),
        smooth: true,
        fill: o.iris || "#ffd84a",
        lift: 0,
        pivot: q(d * 46, -8),
        flow: true,
        show: (t) => eyes(t) !== 1,
        anim: (t) => ({ s: eyes(t) === 2 ? 1.3 : 1 }),
        over: (w, h) =>
          `<ellipse cx="${w / 2 + look[0] * s}" cy="${h / 2 + look[1] * s}" rx="${7 * s}" ry="${18 * s}" fill="${INK}"/>`,
      });
      P({
        ...base,
        pts: rect(x + (d * 46 - 30) * s, y - 20 * s, 60 * s, 30 * s),
        fill,
        lift: 0,
        pad: 0,
        show: (t) => eyes(t) === 1,
        over: (w, h) =>
          `<path d="M${w * 0.12} ${h * 0.3}q${w * 0.38} ${h * 0.8} ${w * 0.76} 0" stroke="${INK}" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`,
      });
    });
    // la gueule grande ouverte
    P({
      ...base,
      pts: oval(x, y + 64 * s, 58 * s, 50 * s, 16),
      smooth: true,
      fill: "#7a1f1a",
      lift: 1,
      pivot: q(0, 40),
      flow: true,
      show: (t) => roar(t) > 0.05,
      anim: (t) => ({ s: roar(t) }),
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.8}" rx="${w * 0.26}" ry="${h * 0.16}" fill="#f08a9a"/>` +
        [-1, 1]
          .map(
            (d) =>
              `<path d="M${w * (0.5 + d * 0.3)} ${h * 0.12}l${d * w * 0.06} ${h * 0.3}l${-d * w * 0.14} ${-h * 0.26}z" fill="#fbf8f0"/>`,
          )
          .join("") +
        [-1, 1]
          .map(
            (d) =>
              `<path d="M${w * (0.5 + d * 0.26)} ${h * 0.9}l${d * w * 0.04} ${-h * 0.2}l${-d * w * 0.1} ${h * 0.16}z" fill="#fbf8f0"/>`,
          )
          .join(""),
    });
  });
}
// chat vu de face ; (x, y) = milieu du bas. o : s, fill, body (couleur du corps), dark (queue), pose: "assis" | "couche", tail(t) → angle de la queue,
//   bodySpots (taches sur le corps), plus les options de teteFelin (eyes, look, earsBack, spots, muzzle…), anim, show, layer, into
function chat(x, y, o = {}) {
  const s = o.s ?? 1,
    fill = o.fill || "#5d6b80",
    dark = o.dark || "#3a4252",
    base = { layer: o.layer, into: o.into, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    couche = o.pose === "couche";
  const taches = (w, h) =>
    o.bodySpots
      ? Array.from(
          { length: 16 },
          (_, i) =>
            `<circle cx="${w * (0.12 + 0.76 * rnd(i * 3 + 1))}" cy="${h * (0.15 + 0.6 * rnd(i * 5 + 2))}" r="${7 * s}" fill="${INK}"/>`,
        ).join("")
      : "";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const tx = couche ? 250 : 96;
    P({
      ...base,
      pts: couche
        ? curveStrip([q(tx, -40), q(tx + 110, -30), q(tx + 150, -120)], 34 * s)
        : curveStrip([q(tx, -40), q(tx + 110, -100), q(tx + 100, -230)], 34 * s),
      fill: dark,
      stock: "sugar",
      lift: 4,
      pivot: q(tx, -40),
      flow: true,
      anim: (t) => ({ r: o.tail ? o.tail(t) : 10 * Math.sin(t * 2.2 + x) }),
    });
    if (couche) {
      P({
        ...base,
        pts: oval(x + 60 * s, y - 104 * s, 236 * s, 108 * s, 22),
        smooth: true,
        fill: o.body || fill,
        stock: "sugar",
        lift: 6,
        over: taches,
      });
      [-190, -90].forEach((dx) =>
        P({
          ...base,
          pts: rrect(x + (dx - 40) * s, y - 44 * s, 96 * s, 50 * s, 24 * s),
          fill: o.paw || fill,
          stock: "sugar",
          lift: 8,
        }),
      );
    } else {
      P({
        ...base,
        pts: [q(-124, 0), q(-106, -200), q(0, -256), q(106, -200), q(124, 0)],
        smooth: true,
        fill: o.body || fill,
        stock: "sugar",
        lift: 6,
        over: taches,
      });
      [-62, 62].forEach((dx) =>
        P({
          ...base,
          pts: rrect(x + (dx - 34) * s, y - 62 * s, 68 * s, 70 * s, 30 * s),
          fill: o.paw || fill,
          stock: "sugar",
          lift: 8,
        }),
      );
    }
    teteFelin(couche ? x - 130 * s : x, couche ? y - 190 * s : y - 316 * s, {
      ...o,
      s,
      fill,
      anim: o.head,
      show: undefined,
    });
  });
}
// ondes de vibration (ronron, téléphone, son) : n arcs qui partent de (x, y), grandissent et s'effacent, en boucle.
// o : dir (direction en degrés, 0 = vers la droite), half (demi-ouverture en radians), r0, r1 (rayons de départ et d'arrivée),
//     period, w (épaisseur), fill, amp(t) → 0..1 (force), at(t) → { x, y } (pour suivre une source qui bouge), show, layer, into
function ondes(x, y, o = {}) {
  const n = o.n ?? 3,
    per = o.period ?? 0.9,
    r0 = o.r0 ?? 40,
    r1 = o.r1 ?? 160,
    half = o.half ?? 0.6,
    dir = ((o.dir ?? 0) * Math.PI) / 180;
  const cl = [];
  for (let k = 0; k <= 8; k++) {
    const a = dir - half + (2 * half * k) / 8;
    cl.push([x + 100 * Math.cos(a), y + 100 * Math.sin(a)]);
  }
  for (let i = 0; i < n; i++)
    P({
      layer: o.layer,
      into: o.into,
      pts: strip(cl, o.w ?? 10),
      fill: o.fill || "#fbf8f0",
      lift: 0,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: o.show,
      anim: (t) => {
        const u = (((t / per + i / n) % 1) + 1) % 1;
        return {
          s: lerp(r0, r1, u) / 100,
          a: Math.sin(u * Math.PI) * (o.amp ? o.amp(t) : 1),
          ...(o.at ? o.at(t) : {}),
        };
      },
    });
}
// fourmi vue de dessus, tournée vers la droite : un seul papier posé en (0, 0), c'est `anim` qui la place et la tourne.
// o : k (taille), fill, echasses (vrai, ou une couleur : de petites échasses prolongent ses pattes), plus les options de P (anim, show, layer, into…)
function fourmi(o = {}) {
  const k = o.k ?? 1,
    c = o.fill || INK,
    L = (x, dx, dy, m0 = 0, m1 = 1) =>
      `M${f1((x + dx * m0) * k)} ${f1(dy * m0 * k)}L${f1((x + dx * m1) * k)} ${f1(dy * m1 * k)}M${f1((x + dx * m0) * k)} ${f1(-dy * m0 * k)}L${f1((x + dx * m1) * k)} ${f1(-dy * m1 * k)}`;
  return P({
    lift: 1,
    jmp: 0,
    flow: true,
    pivot: [0, 0],
    res: 2.5,
    ...o,
    pad: (o.echasses ? 60 : 36) * k,
    pts: oval(0, 0, 9 * k, 7 * k, 10),
    smooth: true,
    fill: c,
    free:
      (o.echasses
        ? `<path d="${L(-5, -9, 17, 1, 1.9)}${L(0, 0, 19, 1, 1.9)}${L(5, 10, 17, 1, 1.9)}" stroke="${o.echasses === true ? "#f3e2b0" : o.echasses}" stroke-width="${f1(3 * k)}" fill="none" stroke-linecap="round"/>`
        : "") +
      `<path d="${L(-5, -9, 17)}${L(0, 0, 19)}${L(5, 10, 17)}M${f1(19 * k)} ${f1(-3 * k)}l${f1(11 * k)} ${f1(-9 * k)}M${f1(19 * k)} ${f1(3 * k)}l${f1(11 * k)} ${f1(9 * k)}" stroke="${c}" stroke-width="${f1(2.6 * k)}" fill="none" stroke-linecap="round"/>` +
      `<circle cx="${f1(15 * k)}" cy="0" r="${f1(7.5 * k)}" fill="${c}"/><ellipse cx="${f1(-20 * k)}" cy="0" rx="${f1(13 * k)}" ry="${f1(9 * k)}" fill="${c}"/>`,
  });
}

// --- Pièces de l'épisode 47 (le trou noir) ---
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
      fill: "#f2812e",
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
      fill: "#ffd84a",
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
      ["#f2812e", 1],
      ["#ffd84a", 0.55],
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

// --- Pièces de l'épisode 48 (l'écran tactile) ---
// un doigt qui pointe vers le haut ; (x, y) = le bout du doigt. o : anim, show, ongle (faux : vu de profil), layer
function doigt(x, y, o = {}) {
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      layer: o.layer,
      pts: rrect(x - 70, y - 16, 140, 1000, 70),
      fill: o.fill || "#f2c9a0",
      stock: "sugar",
      lift: o.lift ?? 12,
      jmp: 0,
      res: 1,
    });
    if (o.ongle !== false)
      P({
        layer: o.layer,
        pts: rrect(x - 44, y - 2, 88, 96, 40),
        fill: "#fbe3d0",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
    P({ layer: o.layer, pts: rect(x - 50, y + 230, 100, 8), fill: "#e0a878", lift: 0, jmp: 0 });
  });
}
// des ronds qui partent d'un point : l'écran a « senti » le toucher
function ronds(x, y, t0, o = {}) {
  [0, 1, 2].forEach((k) =>
    P({
      layer: o.layer,
      into: o.into,
      pts: oval(x, y, 60, 60, 24),
      smooth: true,
      fill: "none",
      lift: 0,
      jmp: 0,
      pad: 12,
      free: `<circle cx="${x}" cy="${y}" r="56" fill="none" stroke="${o.fill || "#2f6fd0"}" stroke-width="9"/>`,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 + k * 0.16 && t < t0 + 1.0 + k * 0.16,
      anim: (t) => {
        const u = lin(t, t0 + k * 0.16, t0 + 1.0 + k * 0.16);
        return { s: 0.3 + (o.grand ?? 2) * u, a: 1 - u };
      },
    }),
  );
}
// la tablette posée sur le bureau : renvoie la boîte de son écran
function tablette(cx, cy, w, h, o = {}) {
  P({
    pts: rrect(cx - w / 2 - 50, cy - h / 2 - 50, w + 100, h + 100, 50),
    fill: "#2a2f3a",
    stock: "sugar",
    lift: 10,
    jmp: 0,
    res: 1,
  });
  const cb = clipbox(cx - w / 2, cy - h / 2, w, h, "world", false);
  P({
    into: cb,
    pts: rect(cx - w / 2, cy - h / 2, w, h),
    fill: o.fill || "#fdf6e3",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  return cb;
}
// --- Pièces de l'épisode 50 (la neige) ---
// tourner des points autour de (cx, cy) ; hexagone régulier
const tourne = (pts, cx, cy, deg) => {
  const a = (deg * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a);
  return pts.map(([px, py]) => [
    cx + (px - cx) * c - (py - cy) * s,
    cy + (px - cx) * s + (py - cy) * c,
  ]);
};
const hexa = (x, y, r, rot = 0) =>
  Array.from({ length: 6 }, (_, k) => [
    x + r * Math.cos(((k * 60 + rot) * Math.PI) / 180),
    y + r * Math.sin(((k * 60 + rot) * Math.PI) / 180),
  ]);
// un grand flocon à six branches, en papier ; (x, y) = son centre.
// o : s, style (0 étoile, 1 plaquettes au bout, 2 fougère, 3 petite plaque), brins: [[place sur la branche 0..1, longueur], …],
//     n (nombre de branches : 6, bien sûr… sauf pour montrer un faux flocon), pousse(t) → 0..1 (les branches grandissent),
//     anim, show, fill, coeur, layer, into, more(base, s)
function flocon(x, y, o = {}) {
  const s = o.s ?? 1,
    st = o.style ?? 0,
    g = (t) => (o.pousse ? o.pousse(t) : 1),
    base = { layer: o.layer, into: o.into, jmp: 0, lift: 0, fill: o.fill || "#fbfdff" },
    R = (st === 3 ? 70 : 110) * s,
    N = o.n ?? 6,
    brins =
      o.brins ||
      [
        [
          [0.45, 40],
          [0.72, 28],
        ],
        [[0.55, 30]],
        [
          [0.3, 30],
          [0.52, 36],
          [0.74, 26],
        ],
        [[0.6, 20]],
      ][st];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (let k = 0; k < N; k++) {
      const deg = (k * 360) / N;
      // la branche
      P({
        ...base,
        pts: tourne(
          [
            [x - 8 * s, y],
            [x + 8 * s, y],
            [x + 4 * s, y - R],
            [x - 4 * s, y - R],
          ],
          x,
          y,
          deg,
        ),
        pivot: [x, y],
        flow: true,
        anim: (t) => ({ s: 0.22 + 0.78 * g(t) }),
      });
      // ses petits brins, deux par deux
      brins.forEach(([u, len], j) =>
        [-1, 1].forEach((d) => {
          const b = tourne([[x, y - R * u]], x, y, deg)[0],
            t0 = 0.3 + (j / brins.length) * 0.5;
          P({
            ...base,
            pts: tourne(
              tourne(
                [
                  [x - 5 * s, y - R * u],
                  [x + 5 * s, y - R * u],
                  [x + 2 * s, y - R * u - len * s],
                  [x - 2 * s, y - R * u - len * s],
                ],
                x,
                y - R * u,
                d * 58,
              ),
              x,
              y,
              deg,
            ),
            pivot: b,
            flow: true,
            anim: (t) => {
              const gg = g(t),
                c = [x, y];
              // le brin suit sa branche qui grandit, et pousse à son tour
              return {
                x: (b[0] - c[0]) * (0.22 + 0.78 * gg - 1),
                y: (b[1] - c[1]) * (0.22 + 0.78 * gg - 1),
                s: clamp((gg - t0) * 5, 0, 1),
              };
            },
          });
        }),
      );
      // le bout : une petite plaquette (style 1)
      if (st === 1) {
        const b = tourne([[x, y - R]], x, y, deg)[0];
        P({
          ...base,
          pts: hexa(b[0], b[1], 18 * s, deg),
          pivot: b,
          flow: true,
          anim: (t) => ({
            x: (b[0] - x) * (0.22 + 0.78 * g(t) - 1),
            y: (b[1] - y) * (0.22 + 0.78 * g(t) - 1),
            s: clamp((g(t) - 0.8) * 5, 0, 1),
          }),
        });
      }
    }
    P({ ...base, pts: hexa(x, y, (st === 3 ? 44 : 24) * s, 30), fill: o.fill || "#fbfdff" });
    P({ ...base, pts: hexa(x, y, (st === 3 ? 24 : 11) * s, 30), fill: o.coeur || "#cfe6fb" });
    if (o.more) o.more(base, s);
  });
}
// la neige qui tombe : n petits flocons (un seul papier chacun) dans la zone x0..x1, en boucle
function neigeTombe(n, o = {}) {
  const x0 = o.x0 ?? -200,
    x1 = o.x1 ?? 2100,
    y0 = o.y0 ?? -100,
    y1 = o.y1 ?? 1150;
  for (let i = 0; i < n; i++) {
    const r = (o.r ?? 10) * (0.6 + rnd(i * 3 + (o.seed ?? 0)) * 0.9),
      x = x0 + rnd(i * 7 + 1 + (o.seed ?? 0)) * (x1 - x0),
      v = (o.v ?? 0.09) * (0.7 + rnd(i * 5 + 2) * 0.6);
    P({
      layer: o.layer,
      into: o.into,
      pts: starPts(0, 0, r, r * 0.26, 6, i),
      fill: o.fill || "#fbfdff",
      alpha: o.alpha,
      lift: 0,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: o.show,
      anim: (t) => {
        const u = (((t * v + rnd(i * 11 + 3)) % 1) + 1) % 1;
        return {
          x: x + 40 * Math.sin(t * 0.9 + i),
          y: lerp(y0, y1, u),
          r: t * (20 + (i % 5) * 12),
        };
      },
    });
  }
}
// un petit visage (deux yeux, une bouche) à dessiner sur un papier
const frimousse = (w, h, k = 1, o = {}) =>
  `<circle cx="${w * 0.36}" cy="${h * 0.42}" r="${6 * k}" fill="${INK}"/><circle cx="${w * 0.64}" cy="${h * 0.42}" r="${6 * k}" fill="${INK}"/>` +
  (o.bouche === "o"
    ? `<circle cx="${w * 0.5}" cy="${h * 0.66}" r="${5 * k}" fill="${INK}"/>`
    : `<path d="M${w * 0.4} ${h * 0.62}q${w * 0.1} ${h * 0.1} ${w * 0.2} 0" stroke="${INK}" stroke-width="${4 * k}" fill="none" stroke-linecap="round"/>`);
// un thermomètre ; (x, y) = le milieu du tube. niveau(t) → 0 (tout en bas) .. 1 (tout en haut) ; zero = place du zéro (0..1)
function thermometre(x, y, o = {}) {
  const h = o.h ?? 400,
    zero = o.zero ?? 0.62,
    L = o.layer,
    g = o.g || {},
    y0 = y + h / 2 - 20; // le bas de la colonne
  P({
    layer: L,
    pts: rrect(x - 30, y - h / 2, 60, h, 28),
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    ...g,
    over: (w, hh) =>
      Array.from(
        { length: 9 },
        (_, k) =>
          `<path d="M${w - 22} ${30 + (k * (hh - 70)) / 8}h14" stroke="${INK}" stroke-width="3" opacity=".5"/>`,
      ).join(""),
  });
  P({
    layer: L,
    pts: rect(x - 11, y0 - (h - 50), 22, h - 50),
    fill: o.fill || "#2463b4",
    lift: 1,
    jmp: 0,
    ...g,
    pivot: [x, y0],
    flow: true,
    anim: (t) => ({ sy: 0.06 + 0.94 * o.niveau(t) }),
  });
  P({
    layer: L,
    pts: oval(x, y + h / 2 + 14, 46, 46, 20),
    smooth: true,
    fill: o.fill || "#2463b4",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    ...g,
  });
  const yz = y0 - (h - 50) * zero;
  P({
    layer: L,
    pts: rect(x + 24, yz - 24, 96, 48, 3, 3),
    fill: "#ffd84a",
    stock: "sugar",
    lift: 7,
    jmp: 0,
    rot: 3,
    ...g,
    over: (w, hh) =>
      `<text x="${w / 2}" y="${hh * 0.74}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="${INK}">0°</text>`,
  });
  P({ layer: L, pts: rect(x - 44, yz - 3, 80, 6), fill: "#d9482f", lift: 7, jmp: 0, ...g });
  return yz;
}
// contour d'une goutte (pointe en haut), centrée sur (x, y)
const gouttePts = (x, y, r) => [
  [x, y - r * 1.7],
  ...Array.from({ length: 11 }, (_, i) => [
    x + r * Math.cos(((-40 + i * 26) * Math.PI) / 180),
    y + r * Math.sin(((-40 + i * 26) * Math.PI) / 180),
  ]),
];
// un anneau (cercle épais) autour de (x, y)
const anneau = (x, y, r, w) =>
  strip(
    Array.from({ length: 33 }, (_, i) => [
      x + r * Math.cos((i / 32) * TAU),
      y + r * Math.sin((i / 32) * TAU),
    ]),
    w,
  );
// --- Pièces de l'épisode 51 (la fusée) ---
// un grand lanceur à étages (genre Ariane 5) ; (x, y) = le bas de la tuyère, posé sur le sol.
// o : s, anim, show, layer, feu(t) → 0..1 (moteur du bas et propulseurs), feu2(t) → 0..1 (moteur du haut),
//     coupe(t) → 0..1 (vue en coupe : les réservoirs apparaissent), boosters(t) → 0..1 (les deux propulseurs se détachent),
//     etage(t) → 0..1 (le premier étage se détache), coiffe(t) → 0..1 (la coiffe s'ouvre et s'en va)
function lanceur(x, y, o = {}) {
  const s = o.s ?? 1,
    L = o.layer,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = (dx, dy, w, h, r) =>
      r
        ? rrect(x + dx * s, y + dy * s, w * s, h * s, r * s)
        : rect(x + dx * s, y + dy * s, w * s, h * s),
    base = { layer: L, into: o.into, jmp: 0 },
    f = (fn) => (t) => (fn ? fn(t) : 0),
    feu = f(o.feu),
    feu2 = f(o.feu2),
    coupe = f(o.coupe),
    bo = f(o.boosters),
    et = f(o.etage),
    co = f(o.coiffe);
  // une flamme qui pointe vers le bas ; (dx, dy) = le haut de la flamme
  const flamme = (dx, dy, w, h, force) =>
    [
      ["#f2812e", 1],
      ["#ffd84a", 0.6],
      ["#fffbe0", 0.3],
    ].forEach(([c, k], j) =>
      P({
        ...base,
        pts: [
          q(dx - (w / 2) * k, dy),
          q(dx - (w / 3) * k, dy + h * 0.5 * k),
          q(dx, dy + h * k),
          q(dx + (w / 3) * k, dy + h * 0.5 * k),
          q(dx + (w / 2) * k, dy),
        ],
        smooth: true,
        fill: c,
        lift: 0,
        pivot: q(dx, dy),
        flow: true,
        show: (t) => force(t) > 0.02,
        anim: (t) => ({
          sy: force(t) * (0.82 + 0.26 * Math.sin(t * 31 + j * 2 + dx)),
          sx: 0.9 + 0.16 * Math.sin(t * 27 + j + dx),
        }),
      }),
    );
  const reservoir = (dx, dy, w, h, fill, extraShow) =>
    P({
      ...base,
      pts: R(dx, dy, w, h, Math.min(w, h) * 0.3),
      fill,
      stock: "sugar",
      lift: 1,
      flow: true,
      show: (t) => coupe(t) > 0.02 && (!extraShow || extraShow(t)),
      anim: (t) => ({ a: coupe(t) }),
    });
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les deux propulseurs
    [-1, 1].forEach((d) =>
      group(
        {
          pivot: q(d * 90, -220),
          flow: true,
          show: (t) => bo(t) < 1,
          anim: (t) => ({ x: d * 420 * s * bo(t), y: 500 * s * bo(t) * bo(t), r: d * 70 * bo(t) }),
        },
        () => {
          flamme(d * 90, 0, 44, 250, (t) => feu(t) * (bo(t) > 0 ? 0 : 1));
          P({
            ...base,
            pts: [q(d * 90 - 16, -22), q(d * 90 + 16, -22), q(d * 90 + 24, 2), q(d * 90 - 24, 2)],
            fill: "#3a3a3a",
            lift: 1,
          });
          P({
            ...base,
            pts: [q(d * 90 - 25, -420), q(d * 90, -480), q(d * 90 + 25, -420)],
            smooth: true,
            fill: "#d9d4c8",
            stock: "sugar",
            lift: 2,
          });
          P({
            ...base,
            pts: R(d * 90 - 25, -424, 50, 404),
            fill: "#f1ece0",
            stock: "sugar",
            lift: 3,
            extra: (w, h) =>
              `<rect x="0" y="${h * 0.3}" width="${w}" height="${6 * s}" fill="#b9b3a4"/><rect x="0" y="${h * 0.62}" width="${w}" height="${6 * s}" fill="#b9b3a4"/>`,
          });
        },
      ),
    );
    // le premier étage : le gros réservoir et son moteur
    group(
      {
        pivot: q(0, -220),
        flow: true,
        show: (t) => et(t) < 1,
        anim: (t) => ({ y: 620 * s * et(t) * et(t), r: -40 * et(t), x: -120 * s * et(t) }),
      },
      () => {
        flamme(0, 0, 70, 330, (t) => feu(t) * (et(t) > 0 ? 0 : 1));
        P({
          ...base,
          pts: [q(-24, -44), q(24, -44), q(40, 2), q(-40, 2)],
          fill: "#3a3a3a",
          stock: "sugar",
          lift: 2,
        });
        P({
          ...base,
          pts: R(-60, -420, 120, 380),
          fill: "#fbf8f0",
          stock: "sugar",
          lift: 4,
          extra: (w, h) =>
            `<rect x="0" y="${h * 0.04}" width="${w}" height="${12 * s}" fill="#e4572e"/><rect x="${w * 0.36}" y="${h * 0.16}" width="${w * 0.28}" height="${h * 0.1}" fill="#2f6f8f"/>`,
        });
        reservoir(-46, -408, 92, 120, "#7fb6ee"); // l'oxygène
        reservoir(-46, -276, 92, 216, "#f2a05a"); // le carburant
      },
    );
    // le deuxième étage, la coiffe et le satellite
    flamme(0, -420, 36, 150, (t) => feu2(t));
    P({
      ...base,
      pts: [q(-14, -440), q(14, -440), q(22, -416), q(-22, -416)],
      fill: "#3a3a3a",
      lift: 1,
      show: (t) => et(t) > 0,
    });
    P({
      ...base,
      pts: R(-60, -560, 120, 140),
      fill: "#f1ece0",
      stock: "sugar",
      lift: 4,
      extra: (w, h) =>
        `<rect x="0" y="${h - 14 * s}" width="${w}" height="${14 * s}" fill="#3a3a3a"/>`,
    });
    reservoir(-44, -550, 88, 46, "#7fb6ee");
    reservoir(-44, -498, 88, 58, "#f2a05a");
    // le satellite, bien à l'abri sous la coiffe
    P({
      ...base,
      pts: R(-22, -640, 44, 60, 8),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 1,
      show: (t) => coupe(t) > 0.02 || co(t) > 0,
      flow: true,
      anim: (t) => ({ a: Math.max(coupe(t), co(t) > 0 ? 1 : 0) }),
    });
    [-1, 1].forEach((d) =>
      P({
        ...base,
        pts: R(d > 0 ? 24 : -52, -626, 28, 30),
        fill: "#2f6f8f",
        lift: 1,
        show: (t) => coupe(t) > 0.02 || co(t) > 0,
        flow: true,
        anim: (t) => ({ a: Math.max(coupe(t), co(t) > 0 ? 1 : 0) }),
      }),
    );
    [-1, 1].forEach((d) =>
      P({
        ...base,
        pts:
          d < 0
            ? [q(0, -730), q(-34, -690), q(-60, -620), q(-60, -560), q(0, -560)]
            : [q(0, -730), q(34, -690), q(60, -620), q(60, -560), q(0, -560)],
        smooth: false,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 5,
        pivot: q(d * 60, -560),
        flow: true,
        show: (t) => co(t) < 1,
        anim: (t) => ({
          r: d * 70 * co(t),
          x: d * 300 * s * co(t),
          y: 300 * s * co(t) * co(t),
          a: 1 - 0.75 * coupe(t),
        }),
      }),
    );
  });
}
// un éléphant vu de profil, tourné vers la droite ; (x, y) = milieu du bas des pattes. o : s, fill, anim, show, layer, into
function elephant(x, y, o = {}) {
  const s = o.s ?? 1,
    fill = o.fill || "#9aa3b5",
    dark = o.dark || "#7d8699",
    q = (dx, dy) => [x + dx * s, y + dy * s],
    base = { layer: o.layer, into: o.into, jmp: 0, stock: "sugar" };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    [-58, -22, 22, 58].forEach((dx, i) =>
      P({
        ...base,
        pts: rrect(x + (dx - 15) * s, y - 70 * s, 30 * s, 70 * s, 8 * s),
        fill: i % 2 ? fill : dark,
        lift: 2,
      }),
    );
    P({
      ...base,
      pts: curveStrip([q(-84, -120), q(-104, -90), q(-98, -60)], 8 * s),
      fill: dark,
      lift: 1,
    });
    P({ ...base, pts: oval(x, y - 110 * s, 90 * s, 60 * s, 22), smooth: true, fill, lift: 4 });
    P({
      ...base,
      pts: curveStrip([q(112, -120), q(134, -80), q(124, -30), q(142, -14)], 24 * s, 3),
      fill,
      lift: 3,
      pivot: q(112, -120),
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 2.2 + x) }),
    });
    P({
      ...base,
      pts: oval(x + 86 * s, y - 138 * s, 50 * s, 46 * s, 20),
      smooth: true,
      fill,
      lift: 5,
      over: (w, h) => `<circle cx="${w * 0.66}" cy="${h * 0.42}" r="${5 * s}" fill="${INK}"/>`,
    });
    P({
      ...base,
      pts: oval(x + 58 * s, y - 140 * s, 30 * s, 42 * s, 18),
      smooth: true,
      fill: dark,
      lift: 6,
      pivot: q(66, -170),
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 3 + x) }),
    });
    P({ ...base, pts: [q(108, -112), q(132, -100), q(112, -100)], fill: "#fbf8f0", lift: 2 });
  });
}
// --- Pièces de l'épisode 52 (le caméléon) ---
// un caméléon vu de profil, tourné vers la droite, agrippé à sa branche ; (x, y) = sous son ventre, au niveau de la branche.
// o : s, teintes: [{ fill, dark, a(t) → 0..1 }, …] (la première est la couleur de base, les suivantes se posent par-dessus :
//     c'est comme ça qu'il change de couleur), look(t) → [dx, dy] (son œil tourne), dort(t) → vrai : œil fermé,
//     langue(t) → longueur de la langue en pixels (0 = rentrée), anim (renvoyer sx: -1 pour le retourner), show, layer, into
function cameleon(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    base = { layer: o.layer, into: o.into, jmp: 0, stock: "sugar" },
    teintes = o.teintes || [{ fill: "#5fb84a", dark: "#3a8d3e" }];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la langue (derrière la tête)
    if (o.langue) {
      P({
        ...base,
        pts: [q(270, -128), q(1270, -128), q(1270, -112), q(270, -112)],
        fill: "#f08aa8",
        lift: 1,
        pivot: q(270, -120),
        flow: true,
        show: (t) => o.langue(t) > 4,
        anim: (t) => ({ sx: o.langue(t) / (1000 * s) }),
      });
      P({
        ...base,
        pts: oval(x + 270 * s, y - 120 * s, 22 * s, 18 * s, 12),
        smooth: true,
        fill: "#e4577e",
        lift: 2,
        pivot: q(270, -120),
        flow: true,
        show: (t) => o.langue(t) > 4,
        anim: (t) => ({ x: o.langue(t) }),
      });
    }
    teintes.forEach((c, k) => {
      const al =
          k && c.a ? { flow: true, show: (t) => c.a(t) > 0.02, anim: (t) => ({ a: c.a(t) }) } : {},
        bandes = (w, h) =>
          [0.2, 0.36, 0.52, 0.68]
            .map(
              (u, i) =>
                `<path d="M${w * u} ${h * 0.1}q${w * 0.06} ${h * 0.4} ${-w * 0.02} ${h * 0.8}" stroke="${c.dark}" stroke-width="${14 * s}" fill="none" stroke-linecap="round" opacity=".55"/>`,
            )
            .join("") +
          [0.28, 0.44, 0.6, 0.78]
            .map(
              (u, i) =>
                `<circle cx="${w * u}" cy="${h * (0.3 + (i % 2) * 0.3)}" r="${7 * s}" fill="${c.clair || "#ffffff"}" opacity=".5"/>`,
            )
            .join("");
      // la queue en spirale
      P({
        ...base,
        ...al,
        pts: strip(
          curve(
            [
              q(-140, -90),
              q(-235, -105),
              q(-290, -50),
              q(-262, 14),
              q(-200, 12),
              q(-186, -34),
              q(-222, -46),
              q(-238, -22),
            ],
            8,
          ),
          40 * s,
          10 * s,
        ),
        fill: c.fill,
        lift: 3,
      });
      // les pattes
      [
        [-92, -50, -118, -2],
        [78, -50, 104, -2],
      ].forEach(([x0, y0, x1, y1]) => {
        P({
          ...base,
          ...al,
          pts: strip([q(x0, y0), q(x1, y1)], 30 * s, 22 * s),
          fill: c.dark,
          lift: 3,
        });
        P({
          ...base,
          ...al,
          pts: oval(x + x1 * s, y + (y1 + 6) * s, 26 * s, 14 * s, 12),
          smooth: true,
          fill: c.dark,
          lift: 3,
        });
      });
      // le corps, puis la tête avec son casque
      P({
        ...base,
        ...al,
        pts: [
          q(-176, -78),
          q(-128, -172),
          q(-24, -216),
          q(88, -194),
          q(150, -134),
          q(138, -62),
          q(58, -26),
          q(-84, -24),
        ],
        smooth: true,
        fill: c.fill,
        lift: 5,
        over: bandes,
      });
      P({
        ...base,
        ...al,
        pts: [
          q(104, -196),
          q(150, -262),
          q(196, -268),
          q(236, -196),
          q(296, -142),
          q(284, -106),
          q(196, -84),
          q(118, -100),
        ],
        smooth: true,
        fill: c.fill,
        lift: 6,
        over: (w, h) =>
          `<path d="M${w * 0.62} ${h * 0.74}q${w * 0.2} ${h * 0.04} ${w * 0.34} ${-h * 0.08}" stroke="${c.dark}" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`,
      });
      // la tourelle de l'œil
      P({
        ...base,
        ...al,
        pts: oval(x + 212 * s, y - 168 * s, 32 * s, 32 * s, 18),
        smooth: true,
        fill: c.dark,
        lift: 2,
      });
    });
    P({
      ...base,
      pts: oval(x + 212 * s, y - 168 * s, 12 * s, 12 * s, 12),
      smooth: true,
      fill: "#fbf8f0",
      lift: 0,
      pivot: q(212, -168),
      flow: true,
      show: (t) => !(o.dort && o.dort(t)),
      anim: (t) => ({ x: (o.look ? o.look(t)[0] : 0) * s, y: (o.look ? o.look(t)[1] : 0) * s }),
      over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${6 * s}" fill="${INK}"/>`,
    });
    P({
      ...base,
      pts: strip([q(194, -168), q(230, -168)], 6 * s),
      fill: INK,
      lift: 0,
      show: (t) => !!(o.dort && o.dort(t)),
    });
  });
}
// des feuilles de jungle : un bouquet de n feuilles qui part de (x, y). o : s, fill, seed, layer, vent (0..1)
function feuillage(x, y, n, o = {}) {
  const s = o.s ?? 1;
  for (let i = 0; i < n; i++) {
    const a = -90 + (i - (n - 1) / 2) * (o.ouvert ?? 34) + (rnd(i * 3 + (o.seed ?? 0)) - 0.5) * 16,
      L = (190 + rnd(i * 7 + (o.seed ?? 0)) * 90) * s,
      w = L * 0.24,
      r = (a * Math.PI) / 180,
      c = Math.cos(r),
      sn = Math.sin(r),
      pt = (u, v) => [x + u * c - v * sn, y + u * sn + v * c];
    P({
      layer: o.layer,
      into: o.into,
      pts: [
        pt(0, 0),
        pt(L * 0.3, -w),
        pt(L * 0.7, -w * 0.8),
        pt(L, 0),
        pt(L * 0.7, w * 0.8),
        pt(L * 0.3, w),
      ],
      smooth: true,
      fill: (o.fills || ["#3a9d6e", "#2e7d4f", "#4fb06a"])[i % 3],
      stock: "sugar",
      lift: 2 + (i % 3),
      jmp: 0,
      pivot: [x, y],
      flow: true,
      anim: (t) => ({ r: (o.vent ?? 1) * 3 * Math.sin(t * 1.3 + i * 1.7 + x) }),
      over: (ww, hh) => "",
    });
  }
}

// --- Pièces de l'épisode 53 (le micro-ondes) ---
// lueur : tache de lumière douce (dégradé rond), sans grain ni ombre, fondue « en écran » sur ce qu'il y a dessous.
// o : a (force au centre), mid (où la lumière tombe de moitié), blend ("screen" par défaut ; "multiply" avec une
//     couleur sombre pour une pénombre ; "normal"), plus les options de P (layer, anim, show, tin…)
function lueur(x, y, rx, ry, color, o = {}) {
  const a = o.a ?? 0.8,
    id = "lg" + hashStr(color + a + (o.mid ?? ""));
  return P({
    jmp: 0,
    snd: false,
    ...o,
    pts: oval(x, y, rx, ry, 20),
    smooth: true,
    fill: `url(#${id})`,
    defs: `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${a}"/><stop offset="${o.mid ?? 0.5}" stop-color="${color}" stop-opacity="${a * 0.45}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`,
    stock: "none",
    rim: false,
    shade: 0,
    lift: 0,
    pad: 4,
    blend: o.blend === "normal" ? undefined : o.blend || "screen",
  });
}
// contour d'une onde : ruban en sinusoïde de longueur len, partant de (x, y) vers la droite.
// env : vrai = l'amplitude s'éteint aux deux bouts (un « paquet » d'onde)
const ondePts = (x, y, len, amp, lambda, w, ph = 0, env = false, step = 5) => {
  const cl = [];
  for (let d = 0; d <= len + 0.01; d += step)
    cl.push([
      x + d,
      y + amp * (env ? Math.sin((Math.PI * d) / len) : 1) * Math.sin((d / lambda) * TAU + ph),
    ]);
  return strip(cl, w);
};
// un paquet d'onde posé en (0, 0), tourné vers la droite : c'est `anim` qui le place ({ x, y, r }).
// o : len, amp, lambda, w, fill, plus les options de P
const paquet = (o = {}) =>
  P({
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    pivot: [0, 0],
    smooth: false,
    ...o,
    pts: ondePts(
      -(o.len ?? 150) / 2,
      0,
      o.len ?? 150,
      o.amp ?? 22,
      o.lambda ?? 50,
      o.w ?? 11,
      o.ph ?? 0,
      true,
    ),
    fill: o.fill || "#d13ad6",
  });
// va-et-vient entre a et b (une balle qui rebondit entre deux murs) : renvoie [position, sens]
const pingpong = (v, a, b) => {
  const L = b - a,
    p = (((v - a) % (2 * L)) + 2 * L) % (2 * L);
  return p <= L ? [a + p, 1] : [a + 2 * L - p, -1];
};
// pizza vue de dessus ; (x, y) = centre, R = rayon. o : anim (tout tourne : { r }), layer, flow, cuite(t) → 0..1 (doré), part (une part manque)
function pizzaDessus(x, y, R, o = {}) {
  const L = o.layer,
    b = { layer: L, jmp: 0, into: o.into, res: o.res };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: o.flow ?? true }, () => {
    P({
      ...b,
      pts: blob(x, y, R, R, 36, 5, 0.025),
      smooth: true,
      fill: "#dba24a",
      stock: "sugar",
      lift: 5,
    });
    P({
      ...b,
      pts: blob(x, y, R * 0.86, R * 0.86, 30, 9, 0.03),
      smooth: true,
      fill: "#c9432b",
      lift: 1,
    });
    P({
      ...b,
      pts: blob(x, y, R * 0.8, R * 0.8, 26, 14, 0.07),
      smooth: true,
      fill: "#f6d466",
      stock: "sugar",
      lift: 1,
      over: (w, h) =>
        Array.from({ length: 9 }, (_, i) => {
          const a = rnd(i * 3 + 1) * TAU,
            r = rnd(i * 7 + 2) * R * 0.6;
          return `<ellipse cx="${f1(w / 2 + Math.cos(a) * r)}" cy="${f1(h / 2 + Math.sin(a) * r)}" rx="${f1(R * 0.09)}" ry="${f1(R * 0.06)}" fill="#fff3b8" opacity=".75" transform="rotate(${f1(rnd(i) * 180)} ${f1(w / 2 + Math.cos(a) * r)} ${f1(h / 2 + Math.sin(a) * r)})"/>`;
        }).join(""),
    });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU + 0.3,
        r = i === 6 ? 0 : R * 0.52,
        cx = x + Math.cos(a) * r,
        cy = y + Math.sin(a) * r;
      P({
        ...b,
        pts: oval(cx, cy, R * 0.15, R * 0.15, 14),
        smooth: true,
        fill: "#b3301f",
        stock: "sugar",
        lift: 2,
        over: (w, h) =>
          `<circle cx="${w * 0.36}" cy="${h * 0.38}" r="${R * 0.03}" fill="#7d1c12" opacity=".7"/><circle cx="${w * 0.62}" cy="${h * 0.6}" r="${R * 0.025}" fill="#7d1c12" opacity=".7"/><circle cx="${w * 0.6}" cy="${h * 0.3}" r="${R * 0.02}" fill="#e8705a" opacity=".8"/>`,
      });
    }
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + 1.1,
        r = R * (0.28 + 0.4 * (i % 2)),
        cx = x + Math.cos(a) * r,
        cy = y + Math.sin(a) * r;
      P({
        ...b,
        pts: [
          [cx - R * 0.1, cy],
          [cx, cy - R * 0.055],
          [cx + R * 0.1, cy],
          [cx, cy + R * 0.055],
        ],
        smooth: true,
        fill: "#3f9a4a",
        lift: 2,
        rot: i * 67,
      });
    }
    if (o.cuite)
      P({
        ...b,
        pts: blob(x, y, R * 0.82, R * 0.82, 26, 14, 0.06),
        smooth: true,
        fill: "#c9731a",
        alpha: 0.5,
        lift: 0,
        rim: false,
        flow: true,
        anim: (t) => ({ a: o.cuite(t) }),
        show: (t) => o.cuite(t) > 0.01,
      });
  });
}
// pizza sur son assiette, vue de face (un peu de haut) : ovales aplatis. (x, y) = centre de l'assiette, s = échelle.
// o : anim (tout l'ensemble), tourne(t) → angle en radians (les garnitures glissent : le plateau tourne), layer, into
function pizzaFace(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, into: o.into, res: o.res },
    tourne = o.tourne || (() => 0);
  const El = (dy, rx, ry, n = 22) => oval(x, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    if (o.assiette !== false) {
      P({ ...b, pts: El(6, 190, 34), smooth: true, fill: "#e9eef2", stock: "fine", lift: 4 });
      P({ ...b, pts: El(2, 150, 24), smooth: true, fill: "#d5dde4", lift: 0, rim: false });
    }
    P({ ...b, pts: El(-6, 142, 27), smooth: true, fill: "#c88f3c", stock: "sugar", lift: 3 });
    P({ ...b, pts: El(-13, 140, 25), smooth: true, fill: "#e2b057", stock: "sugar", lift: 0 });
    P({ ...b, pts: El(-14, 122, 20), smooth: true, fill: "#c9432b", lift: 0, rim: false });
    P({
      ...b,
      pts: El(-15, 114, 18),
      smooth: true,
      fill: "#f6d466",
      stock: "sugar",
      lift: 0,
      rim: false,
    });
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * TAU + 0.4,
        rr = i % 2 ? 78 : 50;
      P({
        ...b,
        pts: oval(x, y - 16 * s, 19 * s, 6.5 * s, 12),
        smooth: true,
        fill: i % 3 === 2 ? "#3f9a4a" : "#b3301f",
        lift: 1,
        rim: false,
        flow: true,
        anim: (t) => {
          const a = a0 + tourne(t);
          return { x: Math.cos(a) * rr * s, y: Math.sin(a) * rr * 0.15 * s };
        },
      });
    }
  });
}
// volutes de vapeur au-dessus de (x, y) : n rubans qui montent en boucle et s'effacent. o : on(t) → vrai/faux, h, fill, layer
function vapeur(x, y, n, o = {}) {
  const h = o.h ?? 190,
    per = o.per ?? 1.7;
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * (o.gap ?? 70),
      cl = [];
    for (let k = 0; k <= 14; k++)
      cl.push([x + dx + 15 * Math.sin((k / 14) * TAU * 1.2 + i), y - (k / 14) * h * 0.55]);
    P({
      layer: o.layer,
      pts: strip(cl, 5, 20),
      smooth: true,
      fill: o.fill || "#fffaf0",
      alpha: 0.75,
      lift: 0,
      rim: false,
      shade: 0,
      jmp: 0,
      flow: true,
      show: (t) => (o.on ? o.on(t) : true),
      anim: (t) => {
        const u = (((t / per + i * 0.37) % 1) + 1) % 1;
        return {
          y: -u * h * 0.6,
          x: 8 * Math.sin(u * 5 + i),
          sx: 0.8 + 0.5 * u,
          a: Math.sin(Math.PI * u) * (o.a ?? 0.9),
        };
      },
    });
  }
}
// panneau « interdit » : anneau rouge barré, à poser par-dessus un objet. o : tin, tout, layer, anim…
function interdit(x, y, r, o = {}) {
  const g = { from: [0, -90, -25], jmp: 0, ...o };
  const d = r * 0.7071;
  P({
    ...g,
    pts: anneau(x, y, r, r * 0.2),
    fill: "#d9342b",
    stock: "sugar",
    lift: 12,
    snd: o.snd ?? "pop",
  });
  P({
    ...g,
    snd: false,
    pts: strip(
      [
        [x - d, y - d],
        [x + d, y + d],
      ],
      r * 0.2,
    ),
    fill: "#d9342b",
    stock: "sugar",
    lift: 12,
  });
}
// une dent de lait avec sa frimousse ; (x, y) = le bas des racines, s = échelle.
// o : anim (toute la dent, pivot en bas), yeux(t) → 0 ouverts | 1 fermés | 2 écarquillés, racine: false (dent tombée, sans racine), layer, tin…
function dentLait(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    yeux = o.yeux || (() => 0);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const b = { layer: o.layer, jmp: 0, tin: o.tin, from: o.from || [0, 60, 0], snd: false };
    P({
      ...b,
      snd: o.snd ?? "pop",
      pts:
        o.racine === false
          ? [
              q(-52, -150),
              q(-30, -178),
              q(0, -166),
              q(30, -178),
              q(52, -150),
              q(58, -100),
              q(50, -44),
              q(28, -14),
              q(0, -26),
              q(-28, -14),
              q(-50, -44),
              q(-58, -100),
            ]
          : [
              q(-52, -150),
              q(-30, -178),
              q(0, -166),
              q(30, -178),
              q(52, -150),
              q(58, -100),
              q(46, -40),
              q(36, 0),
              q(22, -4),
              q(10, -52),
              q(-10, -52),
              q(-22, -4),
              q(-36, 0),
              q(-46, -40),
              q(-58, -100),
            ],
      smooth: true,
      fill: "#fdfbf3",
      stock: "fine",
      lift: 7,
      over: (w, h) =>
        `<ellipse cx="${w * 0.3}" cy="${36 * s}" rx="${w * 0.1}" ry="${12 * s}" fill="#fff" opacity=".9"/><ellipse cx="${w * 0.22}" cy="${89 * s}" rx="${w * 0.1}" ry="${8 * s}" fill="#f6a5a0" opacity=".7"/><ellipse cx="${w * 0.78}" cy="${89 * s}" rx="${w * 0.1}" ry="${8 * s}" fill="#f6a5a0" opacity=".7"/><path d="M${w * 0.4} ${93 * s}Q${w * 0.5} ${110 * s} ${w * 0.6} ${93 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>`,
    });
    for (const d of [-1, 1]) {
      P({
        ...b,
        pts: oval(x + d * 22 * s, y - 112 * s, 9 * s, 11 * s, 12),
        smooth: true,
        fill: INK,
        lift: 0,
        rim: false,
        show: (t) => yeux(t) === 0,
      });
      P({
        ...b,
        pts: rrect(x + d * 22 * s - 12 * s, y - 114 * s, 24 * s, 6 * s, 3 * s, 2),
        fill: INK,
        lift: 0,
        rim: false,
        show: (t) => yeux(t) === 1,
      });
      P({
        ...b,
        pts: oval(x + d * 22 * s, y - 114 * s, 15 * s, 17 * s, 14),
        smooth: true,
        fill: "#fff",
        lift: 0,
        rim: false,
        show: (t) => yeux(t) === 2,
        over: (w, h) =>
          `<circle cx="${w / 2}" cy="${h / 2}" r="${15 * s}" fill="none" stroke="${INK}" stroke-width="${3 * s}"/><circle cx="${w / 2}" cy="${h / 2 + 2 * s}" r="${6 * s}" fill="${INK}"/>`,
      });
    }
  });
}

// un savant en blouse blanche, vu de face, articulé ; (x, y) = entre ses pieds, s = échelle (≈ 650 px de haut pour s = 1).
// o : hair, tie, skin, pants, lunettes (vrai/faux), moustache (vrai/faux), anim (tout le corps, pivot aux pieds), show, layer,
//     pose(t) → { aL, aR (bras : 0 = le long du corps, 90 = à l'horizontale), head (tête penchée, en degrés), brows (0..1 : sourcils levés),
//     eyes: 0 ouverts | 1 fermés | 2 écarquillés, mouth: 0 sourire | 1 « o » | 2 grimace, look: [dx, dy] },
//     more(q, base) → papiers en plus sur la blouse (poche, tache…) : q(dx, dy) donne un point du corps
//     blouse (couleur : une veste à la place de la blouse blanche)
function savant(x, y, o = {}) {
  const s = o.s ?? 1,
    pose = o.pose || (() => null),
    memo = { t: null, p: {} };
  const ps = (t) => {
    if (memo.t !== t) {
      memo.t = t;
      memo.p = pose(t) || {};
    }
    return memo.p;
  };
  const base = { layer: o.layer, jmp: o.jmp ?? 0, res: o.res },
    skin = o.skin || "#f2c9a0",
    hair = o.hair || "#5a3a26",
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = (dx, dy, w, h, r) => rrect(x + dx * s, y + dy * s, w * s, h * s, r * s),
    O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1]) {
      P({
        ...base,
        pts: R(d * 40 - 30, -236, 60, 226, 22),
        fill: o.pants || "#3d4a5c",
        stock: "sugar",
        lift: 3,
      });
      P({ ...base, pts: O(d * 46, -8, 46, 18), smooth: true, fill: "#2b2622", lift: 4 });
    }
    // la blouse
    P({
      ...base,
      pts: [q(-104, -486), q(104, -486), q(124, -420), q(132, -170), q(-132, -170), q(-124, -420)],
      smooth: false,
      fill: o.blouse || "#f7f3e8",
      stock: "fine",
      lift: 6,
      over: (w, h) =>
        `<path d="M${w / 2} ${h * 0.2}V${h}" stroke="${o.blouse ? "#00000044" : "#cfc8b4"}" stroke-width="${4 * s}"/><path d="M${w / 2 - 44 * s} 0L${w / 2} ${h * 0.24}L${w / 2 + 44 * s} 0" fill="${o.blouse ? "#00000022" : "#e9e3d2"}" stroke="${o.blouse ? "#00000044" : "#cfc8b4"}" stroke-width="${4 * s}"/>` +
        [0.42, 0.6, 0.78]
          .map((k) => `<circle cx="${w / 2 + 14 * s}" cy="${h * k}" r="${6 * s}" fill="#b9b19a"/>`)
          .join(""),
    });
    P({
      ...base,
      pts: [q(-15, -486), q(15, -486), q(20, -430), q(0, -402), q(-20, -430)],
      fill: o.tie || "#d9342b",
      stock: "sugar",
      lift: 2,
    });
    if (o.more) o.more(q, base);
    // les bras
    for (const d of [-1, 1])
      group(
        {
          pivot: q(d * 106, -462),
          anim: (t) => ({ r: -d * ((d < 0 ? ps(t).aL : ps(t).aR) ?? 6) }),
        },
        () => {
          P({
            ...base,
            pts: O(d * 110, -224, 28, 30),
            smooth: true,
            fill: skin,
            stock: "sugar",
            lift: 5,
          });
          P({
            ...base,
            pts: R(d * 110 - 30, -486, 60, 250, 28),
            fill: o.blouse || "#f7f3e8",
            stock: "fine",
            lift: 8,
          });
        },
      );
    // la tête
    P({ ...base, pts: R(-22, -520, 44, 50, 12), fill: o.skin2 || "#e0a878", lift: 1 });
    group({ pivot: q(0, -500), anim: (t) => ({ r: ps(t).head || 0 }) }, () => {
      for (const d of [-1, 1])
        P({
          ...base,
          pts: O(d * 84, -580, 16, 22, 10),
          smooth: true,
          fill: o.skin2 || "#e0a878",
          lift: 2,
        });
      P({
        ...base,
        pts: O(0, -584, 86, 92, 26),
        smooth: true,
        fill: skin,
        stock: "sugar",
        lift: 6,
        over: (w, h) =>
          `<ellipse cx="${w * 0.24}" cy="${h * 0.62}" rx="${13 * s}" ry="${9 * s}" fill="#f29a8a" opacity=".55"/><ellipse cx="${w * 0.76}" cy="${h * 0.62}" rx="${13 * s}" ry="${9 * s}" fill="#f29a8a" opacity=".55"/><ellipse cx="${w / 2}" cy="${h * 0.56}" rx="${9 * s}" ry="${7 * s}" fill="#e0a878"/>`,
      });
      // les cheveux, avec la raie sur le côté
      P({
        ...base,
        pts: [
          q(-90, -592),
          q(-86, -650),
          q(-44, -688),
          q(20, -692),
          q(72, -664),
          q(92, -600),
          q(72, -628),
          q(-10, -650),
          q(-56, -632),
          q(-76, -590),
        ],
        smooth: true,
        fill: hair,
        stock: "sugar",
        lift: 4,
      });
      const look = (t) => ({ x: (ps(t).look?.[0] ?? 0) * s, y: (ps(t).look?.[1] ?? 0) * s });
      for (const d of [-1, 1]) {
        P({
          ...base,
          pts: O(d * 32, -590, 9, 11, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          rim: false,
          show: (t) => (ps(t).eyes ?? 0) === 0,
          anim: look,
        });
        P({
          ...base,
          pts: R(d * 32 - 13, -592, 26, 7, 3),
          fill: INK,
          lift: 0,
          rim: false,
          show: (t) => ps(t).eyes === 1,
        });
        P({
          ...base,
          pts: O(d * 32, -590, 17, 19, 14),
          smooth: true,
          fill: "#fff",
          lift: 0,
          rim: false,
          show: (t) => ps(t).eyes === 2,
        });
        P({
          ...base,
          pts: O(d * 32, -590, 7, 8, 10),
          smooth: true,
          fill: INK,
          lift: 0,
          rim: false,
          show: (t) => ps(t).eyes === 2,
          anim: look,
        });
        P({
          ...base,
          pts: R(d * 32 - 18, -624, 36, 8, 4),
          fill: hair,
          lift: 0,
          rim: false,
          anim: (t) => ({ y: -13 * s * (ps(t).brows ?? 0), r: d * -8 * (ps(t).brows ?? 0) }),
        });
        if (o.lunettes !== false)
          P({
            ...base,
            pts: anneau(x + d * 32 * s, y - 590 * s, 26 * s, 5 * s),
            fill: "#3d3a36",
            lift: 2,
          });
      }
      if (o.lunettes !== false)
        P({ ...base, pts: R(-8, -594, 16, 5, 2), fill: "#3d3a36", lift: 1 });
      if (o.moustache)
        P({
          ...base,
          pts: [
            q(-34, -548),
            q(-12, -560),
            q(0, -554),
            q(12, -560),
            q(34, -548),
            q(14, -540),
            q(0, -546),
            q(-14, -540),
          ],
          smooth: true,
          fill: hair,
          lift: 2,
        });
      const my = o.moustache ? -524 : -536;
      P({
        ...base,
        pts: R(-20, my - 4, 40, 9, 4),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        show: (t) => (ps(t).mouth ?? 0) === 0,
        over: (w, h) =>
          `<path d="M${w / 2 - 20 * s} ${h / 2 - 4 * s}Q${w / 2} ${h / 2 + 16 * s} ${w / 2 + 20 * s} ${h / 2 - 4 * s}" fill="none" stroke="${INK}" stroke-width="${5 * s}" stroke-linecap="round"/>`,
      });
      P({
        ...base,
        pts: O(0, my + 2, 12, 15, 12),
        smooth: true,
        fill: "#5a1f1a",
        lift: 0,
        rim: false,
        show: (t) => ps(t).mouth === 1,
      });
      P({
        ...base,
        pts: R(-22, my - 6, 44, 16, 6),
        fill: "#fff",
        lift: 0,
        rim: false,
        show: (t) => ps(t).mouth === 2,
        over: (w, h) =>
          `<rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="${4 * s}" rx="${6 * s}"/><path d="M${w / 3} 0V${h}M${(2 * w) / 3} 0V${h}" stroke="${INK}" stroke-width="${3 * s}"/>`,
      });
      if (o.tete) o.tete(q, base);
    });
  });
}

// --- Pièces de l'épisode 54 (les dents de lait) ---
// un requin vu de profil, tourné vers la gauche, gueule ouverte ; (x, y) = le coin de la gueule, s = échelle.
// o : anim (tout le requin), queue(t) → angle de la queue, layer. Les dents sont posées à part (elles tombent et repoussent).
function requin(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    gris = o.fill || "#6f8fa8";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue
    P({
      ...b,
      pts: [q(900, -20), q(1090, -210), q(1040, -10), q(1100, 150), q(900, 30)],
      smooth: true,
      fill: gris,
      stock: "sugar",
      lift: 4,
      pivot: q(900, 0),
      flow: true,
      anim: (t) => ({ r: o.queue ? o.queue(t) : 9 * Math.sin(t * 3.2) }),
    });
    // l'aileron et la nageoire
    P({
      ...b,
      pts: [q(380, -150), q(520, -360), q(600, -150)],
      smooth: true,
      fill: "#5b7890",
      stock: "sugar",
      lift: 4,
    });
    P({
      ...b,
      pts: [q(360, 90), q(470, 260), q(560, 80)],
      smooth: true,
      fill: "#5b7890",
      stock: "sugar",
      lift: 4,
      pivot: q(450, 90),
      flow: true,
      anim: (t) => ({ r: 6 * Math.sin(t * 2.4) }),
    });
    // le corps (mâchoire du bas à part : elle s'ouvre)
    P({
      ...b,
      pts: [q(-150, -20), q(60, 4), q(310, 50), q(140, 150), q(-70, 120)],
      smooth: true,
      fill: "#7a1f2a",
      lift: 0,
      rim: false,
    });
    P({
      ...b,
      pts: [q(-40, 30), q(120, 60), q(330, 70), q(300, 150), q(60, 150), q(-80, 96)],
      smooth: true,
      fill: "#e9eef2",
      stock: "fine",
      lift: 5,
      pivot: q(300, 70),
      flow: true,
      anim: (t) => ({ r: o.machoire ? o.machoire(t) : 3 * Math.sin(t * 2) }),
    });
    P({
      ...b,
      pts: [
        q(-190, -40),
        q(-60, -150),
        q(250, -200),
        q(640, -150),
        q(930, -10),
        q(640, 120),
        q(330, 150),
        q(300, 40),
        q(40, -4),
      ],
      smooth: true,
      fill: gris,
      stock: "sugar",
      lift: 7,
      over: (w, h) =>
        `<path d="M${w * 0.56} ${h * 0.46}v${h * 0.22}M${w * 0.6} ${h * 0.45}v${h * 0.22}M${w * 0.64} ${h * 0.44}v${h * 0.22}" stroke="#4a657a" stroke-width="${6 * s}" stroke-linecap="round"/>`,
    });
    P({
      ...b,
      pts: [q(330, 150), q(640, 120), q(880, 20), q(620, 60), q(320, 70)],
      smooth: true,
      fill: "#e9eef2",
      stock: "fine",
      lift: 0,
      rim: false,
    });
    // l'œil
    P({
      ...b,
      pts: oval(x + 60 * s, y - 96 * s, 22 * s, 22 * s, 14),
      smooth: true,
      fill: "#fbf8f0",
      lift: 1,
      rim: false,
    });
    P({
      ...b,
      pts: oval(x + 54 * s, y - 94 * s, 11 * s, 11 * s, 12),
      smooth: true,
      fill: INK,
      lift: 0,
      rim: false,
    });
  });
}

// --- Pièces de l'épisode 55 (les bleus) ---
// un vélo d'enfant vu de profil, tourné vers la gauche ; (x, y) = le sol, entre les deux roues ; s = échelle.
// o : anim (tout le vélo, pivot au sol), tourne(t) → angle des roues en degrés, fill (cadre), layer, show
function velo(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = 112 * s,
    rouge = o.fill || "#e4572e",
    tourne = o.tourne || (() => 0);
  const barre = (a, c, w, fill) =>
    P({
      ...b,
      pts: strip([q(...a), q(...c)], w * s),
      fill: fill || rouge,
      stock: "sugar",
      lift: 6,
    });
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1]) {
      const [cx, cy] = q(d * 180, -112);
      group({ pivot: [cx, cy], flow: true, anim: (t) => ({ r: tourne(t) }) }, () => {
        P({ ...b, pts: anneau(cx, cy, R, 22 * s), fill: "#2b2622", stock: "sugar", lift: 5 });
        P({ ...b, pts: anneau(cx, cy, R - 20 * s, 8 * s), fill: "#c3cdd2", lift: 0, rim: false });
        for (let i = 0; i < 4; i++)
          P({
            ...b,
            pts: strip(
              [
                [
                  cx - (R - 22 * s) * Math.cos((i * Math.PI) / 4),
                  cy - (R - 22 * s) * Math.sin((i * Math.PI) / 4),
                ],
                [
                  cx + (R - 22 * s) * Math.cos((i * Math.PI) / 4),
                  cy + (R - 22 * s) * Math.sin((i * Math.PI) / 4),
                ],
              ],
              5 * s,
            ),
            fill: "#aebac0",
            lift: 0,
            rim: false,
          });
        P({ ...b, pts: oval(cx, cy, 16 * s, 16 * s, 12), smooth: true, fill: "#6c7a80", lift: 2 });
      });
    }
    // le cadre, la fourche, la selle, le guidon
    barre([180, -112], [40, -112], 16);
    barre([40, -112], [-80, -300], 18);
    barre([180, -112], [80, -310], 16);
    barre([80, -310], [-80, -300], 18);
    barre([40, -112], [80, -310], 16);
    barre([-180, -112], [-96, -330], 16, "#c3cdd2");
    barre([-96, -330], [-110, -372], 14, "#c3cdd2");
    P({
      ...b,
      pts: rrect(x - 170 * s, y - 392 * s, 110 * s, 22 * s, 11 * s, 3),
      fill: "#2b2622",
      stock: "sugar",
      lift: 7,
    });
    P({
      ...b,
      pts: rrect(x + 40 * s, y - 344 * s, 110 * s, 30 * s, 15 * s, 3),
      fill: "#2b2622",
      stock: "sugar",
      lift: 7,
    });
    // le pédalier
    group({ pivot: q(40, -112), flow: true, anim: (t) => ({ r: tourne(t) * 0.6 }) }, () => {
      P({
        ...b,
        pts: oval(x + 40 * s, y - 112 * s, 30 * s, 30 * s, 16),
        smooth: true,
        fill: "#f2b134",
        stock: "sugar",
        lift: 7,
      });
      P({ ...b, pts: strip([q(40, -112), q(40, -40)], 12 * s), fill: "#6c7a80", lift: 6 });
      P({
        ...b,
        pts: rrect(x + 14 * s, y - 46 * s, 56 * s, 16 * s, 6 * s, 2),
        fill: "#2b2622",
        lift: 7,
      });
    });
  });
}

// --- Pièces de l'épisode 56 (le vélo) ---
// un nounours assis, vu de face ; (x, y) = là où il est assis, s = échelle.
// o : anim (tout le nounours), bras(t, côté) → angle des bras (0 = le long du corps, 150 = en l'air), peur(t) → vrai : yeux écarquillés,
//     dos (vrai : vu de dos, sans visage), layer, show,
//     pied(t, côté) → { x, y, r } (un pied qui se lève), piedsDevant (vrai : les pieds passent devant le ventre), chaussons (couleur : il porte des chaussons),
//     visage(t) → 0 sourire | 1 peur | 2 il a mal | 3 il dort | 4 il réfléchit (remplace `peur`)
function nounours(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    brun = o.fill || "#b9814a",
    q = (dx, dy) => [x + dx * s, y + dy * s],
    O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const pieds = () => {
      for (const d of [-1, 1])
        P({
          ...b,
          pts: O(d * 46, -14, 34, 26),
          smooth: true,
          fill: o.chaussons || "#a8743f",
          stock: o.chaussons ? "coton" : "kraft",
          lift: 3,
          pivot: q(d * 46, -14),
          flow: true,
          anim: o.pied ? (t) => o.pied(t, d) : undefined,
          over: o.chaussons
            ? (w, h) =>
                `<ellipse cx="${w / 2}" cy="${h * 0.84}" rx="${w * 0.4}" ry="${h * 0.12}" fill="#000" opacity=".16"/><circle cx="${w / 2}" cy="${h * 0.26}" r="${12 * s}" fill="#fff"/><circle cx="${w / 2 - 3 * s}" cy="${h * 0.22}" r="${4 * s}" fill="#fff" stroke="#e6dce6" stroke-width="${1.5 * s}"/>`
            : undefined,
        });
    };
    if (!o.piedsDevant) pieds();
    P({
      ...b,
      pts: O(0, -76, 70, 78, 20),
      smooth: true,
      fill: brun,
      stock: "kraft",
      lift: 5,
      over: (w, h) =>
        o.dos
          ? `<ellipse cx="${w / 2}" cy="${h * 0.86}" rx="${17 * s}" ry="${15 * s}" fill="#d9a86c"/>`
          : `<ellipse cx="${w / 2}" cy="${h * 0.56}" rx="${36 * s}" ry="${40 * s}" fill="#e9c99a"/>`,
    });
    if (o.piedsDevant) pieds();
    for (const d of [-1, 1])
      group(
        { pivot: q(d * 56, -118), anim: (t) => ({ r: -d * (o.bras ? o.bras(t, d) : 10) }) },
        () => {
          P({
            ...b,
            pts: O(d * 62, -78, 22, 50),
            smooth: true,
            fill: "#a8743f",
            stock: "kraft",
            lift: 6,
          });
        },
      );
    for (const d of [-1, 1])
      P({
        ...b,
        pts: O(d * 52, -216, 26, 26, 14),
        smooth: true,
        fill: "#a8743f",
        stock: "kraft",
        lift: 4,
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${12 * s}" fill="#d9a86c"/>`,
      });
    if (o.dos)
      P({ ...b, pts: O(0, -170, 66, 60, 20), smooth: true, fill: brun, stock: "kraft", lift: 7 });
    for (let k = 0; k < (o.dos ? 0 : o.visage ? 5 : 2); k++)
      P({
        ...b,
        pts: O(0, -170, 66, 60, 20),
        smooth: true,
        fill: brun,
        stock: "kraft",
        lift: 7,
        show: (t) => (o.visage ? o.visage(t) : o.peur && o.peur(t) ? 1 : 0) === k,
        over: (w, h) =>
          `<ellipse cx="${w / 2}" cy="${h * 0.66}" rx="${25 * s}" ry="${19 * s}" fill="#e9c99a"/><ellipse cx="${w / 2}" cy="${h * 0.58}" rx="${8 * s}" ry="${6 * s}" fill="${INK}"/>` +
          (k === 2
            ? // 2 : il a mal (yeux plissés, bouche en zigzag)
              `<path d="M${w / 2 - 32 * s} ${h * 0.33}l${16 * s} ${8 * s}l${-16 * s} ${8 * s}M${w / 2 + 32 * s} ${h * 0.33}l${-16 * s} ${8 * s}l${16 * s} ${8 * s}" stroke="${INK}" stroke-width="${4.5 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${w / 2 - 15 * s} ${h * 0.76}l${6 * s} ${-6 * s}l${6 * s} ${6 * s}l${6 * s} ${-6 * s}l${6 * s} ${6 * s}" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
            : k === 3
              ? // 3 : il dort (yeux fermés)
                `<path d="M${w / 2 - 30 * s} ${h * 0.4}q${8 * s} ${7 * s} ${16 * s} 0M${w / 2 + 14 * s} ${h * 0.4}q${8 * s} ${7 * s} ${16 * s} 0" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round"/><ellipse cx="${w / 2}" cy="${h * 0.76}" rx="${5 * s}" ry="${4 * s}" fill="#7a1f2a"/>`
              : k === 4
                ? // 4 : il réfléchit (yeux levés, bouche de côté)
                  `<circle cx="${w / 2 - 22 * s}" cy="${h * 0.4}" r="${10 * s}" fill="#fff"/><circle cx="${w / 2 + 22 * s}" cy="${h * 0.4}" r="${10 * s}" fill="#fff"/><circle cx="${w / 2 - 19 * s}" cy="${h * 0.36}" r="${5 * s}" fill="${INK}"/><circle cx="${w / 2 + 25 * s}" cy="${h * 0.36}" r="${5 * s}" fill="${INK}"/><path d="M${w / 2 - 4 * s} ${h * 0.75}q${10 * s} ${-3 * s} ${16 * s} ${-9 * s}" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round"/>`
                : k
                  ? `<circle cx="${w / 2 - 22 * s}" cy="${h * 0.4}" r="${11 * s}" fill="#fff"/><circle cx="${w / 2 + 22 * s}" cy="${h * 0.4}" r="${11 * s}" fill="#fff"/><circle cx="${w / 2 - 22 * s}" cy="${h * 0.42}" r="${5 * s}" fill="${INK}"/><circle cx="${w / 2 + 22 * s}" cy="${h * 0.42}" r="${5 * s}" fill="${INK}"/><ellipse cx="${w / 2}" cy="${h * 0.78}" rx="${7 * s}" ry="${8 * s}" fill="#7a1f2a"/>`
                  : `<circle cx="${w / 2 - 22 * s}" cy="${h * 0.4}" r="${6 * s}" fill="${INK}"/><circle cx="${w / 2 + 22 * s}" cy="${h * 0.4}" r="${6 * s}" fill="${INK}"/><path d="M${w / 2 - 12 * s} ${h * 0.72}q${12 * s} ${10 * s} ${24 * s} 0" stroke="${INK}" stroke-width="${3.5 * s}" fill="none" stroke-linecap="round"/>`),
      });
  });
}
// le vélo vu de dos ; (x, y) = le point où la roue touche le sol, s = échelle.
// o : anim (tout le vélo, pivot au sol : { r } pour le faire pencher), guidon(t) → angle du guidon (la roue avant dépasse du côté où il tourne),
//     more() → ce qui est posé sur la selle (dessiné devant le guidon), layer, show
function veloDos(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = (dx, dy, w, h, r) => rrect(x + dx * s, y + dy * s, w * s, h * s, r * s),
    gd = o.guidon || (() => 0);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la roue avant, plus loin : elle dépasse quand le guidon tourne
    P({
      ...b,
      pts: R(-17, -236, 34, 236, 16),
      fill: "#55504a",
      stock: "sugar",
      lift: 2,
      pivot: q(0, -118),
      flow: true,
      anim: (t) => ({ x: gd(t) * 1.6 * s, r: gd(t) * 0.5 }),
    });
    // la potence et le guidon
    P({
      ...b,
      pts: strip([q(0, -330), q(0, -520)], 16 * s),
      fill: "#c3cdd2",
      stock: "fine",
      lift: 3,
    });
    group(
      {
        pivot: q(0, -520),
        flow: true,
        anim: (t) => ({ sx: Math.cos((gd(t) * Math.PI) / 180), x: gd(t) * 0.5 * s }),
      },
      () => {
        P({ ...b, pts: R(-180, -534, 360, 24, 12), fill: "#c3cdd2", stock: "fine", lift: 4 });
        for (const d of [-1, 1])
          P({
            ...b,
            pts: R(d * 150 - 34, -540, 68, 36, 16),
            fill: "#2b2622",
            stock: "sugar",
            lift: 5,
          });
      },
    );
    // la roue arrière, le garde-boue, le cadre, la selle
    P({
      ...b,
      pts: R(-25, -250, 50, 250, 22),
      fill: "#2b2622",
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        Array.from(
          { length: 9 },
          (_, i) =>
            `<path d="M${w * 0.2} ${14 + (i * (h - 20)) / 9}l${w * 0.3} ${8 * s}l${w * 0.3} ${-8 * s}" stroke="#55504a" stroke-width="${4 * s}" fill="none"/>`,
        ).join(""),
    });
    P({
      ...b,
      pts: strip([q(0, -246), q(0, -410)], 22 * s),
      fill: o.fill || "#e4572e",
      stock: "sugar",
      lift: 7,
    });
    P({
      ...b,
      pts: oval(x, y - 300 * s, 15 * s, 15 * s, 12),
      smooth: true,
      fill: "#d9342b",
      lift: 8,
      over: (w, h) => `<circle cx="${w * 0.4}" cy="${h * 0.4}" r="${4 * s}" fill="#ffb4a8"/>`,
    });
    P({ ...b, pts: R(-74, -448, 148, 46, 22), fill: "#2b2622", stock: "sugar", lift: 8 });
    if (o.more) o.more(q, b);
  });
}
// le vélo vu de dessus, posé en (0, 0) et tourné vers la droite : c'est `anim` qui le place ({ x, y, r }).
// o : guidon(t) → angle de la roue avant (négatif = vers le haut de l'image), more(base, s) → ce qui est posé sur la selle, s, fill, layer, show
function veloHaut(o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    gd = o.guidon || (() => 0);
  return group({ pivot: [0, 0], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: rrect(-176 * s, -13 * s, 130 * s, 26 * s, 12 * s),
      fill: "#2b2622",
      stock: "sugar",
      lift: 4,
    });
    P({
      ...b,
      pts: strip(
        [
          [-110 * s, 0],
          [112 * s, 0],
        ],
        16 * s,
      ),
      fill: o.fill || "#e4572e",
      stock: "sugar",
      lift: 6,
    });
    group({ pivot: [112 * s, 0], flow: true, anim: (t) => ({ r: gd(t) }) }, () => {
      P({
        ...b,
        pts: rrect(48 * s, -13 * s, 130 * s, 26 * s, 12 * s),
        fill: "#2b2622",
        stock: "sugar",
        lift: 4,
      });
      P({
        ...b,
        pts: rrect(102 * s, -78 * s, 20 * s, 156 * s, 9 * s),
        fill: "#c3cdd2",
        stock: "fine",
        lift: 7,
      });
      for (const d of [-1, 1])
        P({
          ...b,
          pts: rrect(100 * s, (d * 62 - 18) * s, 24 * s, 36 * s, 10 * s),
          fill: "#2b2622",
          lift: 8,
        });
    });
    P({
      ...b,
      pts: oval(-58 * s, 0, 36 * s, 24 * s, 14),
      smooth: true,
      fill: "#3d3a36",
      stock: "sugar",
      lift: 8,
    });
    if (o.more) o.more(b, s);
  });
}
// un escargot vu de profil, qui avance vers la gauche ; (x, y) = le sol sous son milieu. o : s, anim, show, layer
function escargot(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [0, 1])
      P({
        ...b,
        pts: strip([q(-70 - d * 16, -34), q(-84 - d * 22, -84)], 7 * s),
        fill: "#d8b06a",
        lift: 2,
        pivot: q(-70 - d * 16, -34),
        flow: true,
        anim: (t) => ({ r: 7 * Math.sin(t * 5 + d * 2) }),
        free: `<circle cx="${x + (-84 - d * 22) * s}" cy="${y - 86 * s}" r="${7 * s}" fill="${INK}"/>`,
      });
    P({
      ...b,
      pts: [
        q(-104, -4),
        q(-98, -38),
        q(-70, -48),
        q(-20, -30),
        q(70, -22),
        q(112, -4),
        q(96, 2),
        q(-96, 2),
      ],
      smooth: true,
      fill: "#e3bd77",
      stock: "sugar",
      lift: 3,
      flow: true,
      pivot: q(0, 0),
      anim: (t) => ({ sx: 1 + 0.05 * Math.sin(t * 6) }),
      over: (w, h) =>
        `<circle cx="${w * 0.1}" cy="${h * 0.42}" r="${3 * s}" fill="${INK}"/><path d="M${w * 0.06} ${h * 0.66}q${8 * s} ${6 * s} ${16 * s} 0" stroke="${INK}" stroke-width="${2.5 * s}" fill="none" stroke-linecap="round"/>`,
    });
    P({
      ...b,
      pts: oval(x + 22 * s, y - 62 * s, 58 * s, 54 * s, 18),
      smooth: true,
      fill: "#c9703a",
      stock: "kraft",
      lift: 6,
      over: (w, h) =>
        `<path d="M${w * 0.5} ${h * 0.52}m${-30 * s} 0a${30 * s} ${30 * s} 0 1 1 ${30 * s} ${30 * s}a${20 * s} ${20 * s} 0 1 1 ${-18 * s} ${-22 * s}a${10 * s} ${10 * s} 0 1 1 ${10 * s} ${8 * s}" stroke="#8a4520" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`,
    });
  });
}

// --- Pièces de l'épisode 58 (la toile d'araignée) ---
// une araignée de jardin vue de dessus, la tête vers le haut ; (x, y) = le milieu du corps, s = échelle (≈ 300 px d'envergure pour s = 1).
// o : anim (toute l'araignée : { x, y, r }), marche(t) → 0…1 (les pattes s'agitent), yeux(t) → 0 normaux | 1 fermés | 2 écarquillés,
//     more(q, base) → accessoires posés sur le dos, fill, layer, show, res
function araignee(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n),
    marche = o.marche || (() => 0),
    brun = o.fill || "#b9763a";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les huit pattes : deux segments, pliées au genou
    for (const d of [-1, 1])
      [-62, -24, 18, 54].forEach((a, i) => {
        const r = (a * Math.PI) / 180,
          hip = q(d * 26, -30 + i * 14),
          knee = [hip[0] + d * Math.cos(r) * 78 * s, hip[1] + Math.sin(r) * 78 * s - 26 * s],
          foot = [knee[0] + d * Math.cos(r) * 64 * s, knee[1] + Math.sin(r) * 64 * s + 44 * s];
        P({
          ...b,
          pts: strip([hip, knee, foot], 13 * s, 5 * s),
          fill: i % 2 ? "#5a3d28" : "#6e4a30",
          stock: "sugar",
          lift: 3,
          pivot: hip,
          flow: true,
          anim: (t) => ({ r: d * (i % 2 ? 1 : -1) * 13 * marche(t) * Math.sin(t * 17 + i * 1.6) }),
        });
      });
    // les filières, au bout du ventre
    for (const d of [-1, 1])
      P({ ...b, pts: O(d * 9, 112, 8, 12, 8), smooth: true, fill: "#6e4a30", lift: 2 });
    // le ventre, avec sa croix claire
    P({
      ...b,
      pts: O(0, 42, 62, 72, 22),
      smooth: true,
      fill: brun,
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        `<path d="M${w / 2} ${h * 0.16}V${h * 0.7}M${w * 0.26} ${h * 0.4}H${w * 0.74}" stroke="#f6e3c8" stroke-width="${11 * s}" stroke-linecap="round" stroke-dasharray="${2 * s} ${18 * s}"/>` +
        `<path d="M${w * 0.2} ${h * 0.7}q${w * 0.3} ${h * 0.16} ${w * 0.6} 0" stroke="#8a5a32" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`,
    });
    // la tête
    for (let k = 0; k < 3; k++)
      P({
        ...b,
        pts: O(0, -44, 38, 34, 16),
        smooth: true,
        fill: "#8a5a32",
        stock: "sugar",
        lift: 7,
        show: (t) => (o.yeux ? o.yeux(t) : 0) === k,
        over: (w, h) =>
          k === 1
            ? `<path d="M${w / 2 - 22 * s} ${h * 0.4}q${9 * s} ${8 * s} ${18 * s} 0M${w / 2 + 4 * s} ${h * 0.4}q${9 * s} ${8 * s} ${18 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`
            : `<circle cx="${w / 2 - 13 * s}" cy="${h * 0.38}" r="${(k ? 13 : 10) * s}" fill="#fff"/><circle cx="${w / 2 + 13 * s}" cy="${h * 0.38}" r="${(k ? 13 : 10) * s}" fill="#fff"/><circle cx="${w / 2 - 13 * s}" cy="${h * 0.34}" r="${5 * s}" fill="${INK}"/><circle cx="${w / 2 + 13 * s}" cy="${h * 0.34}" r="${5 * s}" fill="${INK}"/><circle cx="${w / 2 - 30 * s}" cy="${h * 0.56}" r="${3.5 * s}" fill="${INK}"/><circle cx="${w / 2 + 30 * s}" cy="${h * 0.56}" r="${3.5 * s}" fill="${INK}"/>`,
      });
    if (o.more) o.more(q, b);
  });
}
// une mouche vue de dessus ; (x, y) = son milieu. o : s, anim, vol(t) → 0…1 (les ailes battent), layer, show
function mouche(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1])
      P({
        ...b,
        pts: oval(x + d * 26 * s, y - 4 * s, 26 * s, 13 * s, 12),
        smooth: true,
        fill: "#dff1fa",
        stock: "none",
        alpha: 0.85,
        lift: 5,
        pivot: [x + d * 6 * s, y - 4 * s],
        flow: true,
        anim: (t) => ({ r: d * (-20 + 34 * (o.vol ? o.vol(t) : 1) * Math.abs(Math.sin(t * 44))) }),
      });
    P({
      ...b,
      pts: oval(x, y + 6 * s, 15 * s, 22 * s, 12),
      smooth: true,
      fill: "#3d3a36",
      stock: "sugar",
      lift: 4,
    });
    P({
      ...b,
      pts: oval(x, y - 18 * s, 13 * s, 11 * s, 12),
      smooth: true,
      fill: "#55504a",
      stock: "sugar",
      lift: 5,
      over: (w, h) =>
        `<circle cx="${w * 0.26}" cy="${h * 0.4}" r="${5.5 * s}" fill="#d9342b"/><circle cx="${w * 0.74}" cy="${h * 0.4}" r="${5.5 * s}" fill="#d9342b"/>`,
    });
  });
}

// --- Pièces de l'épisode 60 (la vie sur Mars) ---
// reste d'une division, toujours positif (pour les mouvements en boucle)
const modulo = (v, w) => ((v % w) + w) % w;
// ombre de contact : une tache sombre et douce posée au sol sous un objet (le « pied » de l'ombre)
const ombreSol = (x, y, rx, ry, o = {}) =>
  lueur(x, y, rx, ry, o.color || "#3a1c0c", { a: o.a ?? 0.5, mid: 0.55, blend: "multiply", ...o });
// papier troué d'un rond (oculaire, hublot, loupe) : grand rectangle dont on a découpé un disque de rayon r en (cx, cy)
const trouRond = (x, y, w, h, cx, cy, r, n = 120) => {
  const pts = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
    [x, cy],
  ];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * TAU;
    pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]);
  }
  pts.push([x, cy]);
  return pts;
};
// la planète Mars en papier ; (x, y) = centre, R = rayon.
// o : layer, t0 (instant de départ de la rotation), spin (px/s : les taches défilent), eau(t) → 0..1 (les mers d'autrefois),
//     glace(t) → taille des calottes (1 = aujourd'hui), halo(t) → 0..1 (l'air : un halo bleu autour), anim (toute la planète), show
function planeteMars(x, y, R, o = {}) {
  const b = { layer: o.layer, jmp: 0, res: o.res },
    spin = o.spin ?? 22,
    t0 = o.t0 ?? 0,
    eau = o.eau,
    glace = o.glace || (() => 1);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    if (o.halo)
      for (const [k, a] of [
        [1.55, 0.45],
        [1.24, 0.8],
      ])
        lueur(x, y, R * k, R * k, "#8fd3ff", {
          ...b,
          a,
          mid: 0.8,
          flow: true,
          anim: (t) => ({ a: o.halo(t), s: 0.92 + 0.08 * o.halo(t) }),
        });
    else lueur(x, y, R * 1.45, R * 1.45, "#ff8a5c", { ...b, a: 0.4, mid: 0.68 });
    P({
      ...b,
      pts: oval(x, y, R, R, 44),
      smooth: true,
      fill: "#cf6a30",
      stock: "roche",
      lift: 8,
      defs: `<radialGradient id="gMars" cx=".34" cy=".3" r=".85"><stop offset="0" stop-color="#eb9a5c"/><stop offset=".62" stop-color="#cf6a30"/><stop offset="1" stop-color="#7d3618"/></radialGradient>`,
      over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${w / 2}" fill="url(#gMars)"/>`,
    });
    const globe = clipbox(x - R, y - R, 2 * R, 2 * R, o.layer || "world", true);
    const c = { ...b, into: globe, lift: 0, rim: false };
    for (const j of [0, 1])
      group(
        {
          pivot: [0, 0],
          flow: true,
          anim: (t) => ({ x: modulo((t - t0) * spin + j * 4 * R, 8 * R) - 4 * R }),
        },
        () => {
          const u0 = x - R;
          // les grandes taches sombres
          for (const [u, v, a, bb, sd] of [
            [0.35, -0.28, 0.52, 0.2, 1],
            [1.25, 0.24, 0.66, 0.22, 2],
            [2.15, -0.12, 0.42, 0.28, 3],
            [3.0, 0.42, 0.6, 0.2, 4],
            [3.62, -0.42, 0.34, 0.16, 5],
            [0.9, 0.58, 0.3, 0.12, 6],
          ])
            P({
              ...c,
              pts: blob(u0 + u * R, y + v * R, a * R, bb * R, 11, sd * 7, 0.22),
              smooth: true,
              fill: "#8f421c",
              stock: "roche",
              alpha: 0.62,
            });
          // les mers d'autrefois (au nord, dans les creux)
          if (eau)
            for (const [u, v, a, bb, sd] of [
              [0.5, -0.52, 0.7, 0.26, 11],
              [1.7, -0.46, 0.8, 0.3, 12],
              [2.9, -0.5, 0.66, 0.24, 13],
              [3.7, -0.3, 0.3, 0.16, 14],
              [1.2, 0.3, 0.26, 0.14, 15],
              [2.5, 0.36, 0.22, 0.12, 16],
              [0.3, 0.2, 0.18, 0.1, 17],
            ])
              P({
                ...c,
                pts: blob(u0 + u * R, y + v * R, a * R, bb * R, 12, sd * 5, 0.18),
                smooth: true,
                fill: "#3f8fc4",
                stock: "sugar",
                flow: true,
                show: (t) => eau(t) > 0.02,
                anim: (t) => ({ s: 0.3 + 0.7 * eau(t), a: Math.min(1, eau(t) * 1.6) }),
                over: (w, h) =>
                  `<path d="M${w * 0.2} ${h * 0.4}q${w * 0.12} ${-h * 0.14} ${w * 0.24} 0M${w * 0.5} ${h * 0.62}q${w * 0.1} ${-h * 0.12} ${w * 0.2} 0" stroke="#bfe3ff" stroke-width="${R * 0.016}" fill="none" stroke-linecap="round" opacity=".8"/>`,
              });
          // le grand canyon et les volcans
          P({
            ...c,
            pts: strip(
              [
                [u0 + 0.62 * R, y + 0.07 * R],
                [u0 + 1.1 * R, y + 0.0 * R],
                [u0 + 1.6 * R, y + 0.05 * R],
                [u0 + 2.15 * R, y + 0.12 * R],
              ],
              R * 0.07,
              R * 0.02,
            ),
            fill: "#5e2810",
            stock: "none",
          });
          for (const [u, v, r] of [
            [2.7, -0.2, 0.11],
            [3.05, 0.02, 0.07],
            [3.16, 0.16, 0.07],
            [3.27, 0.3, 0.07],
          ])
            P({
              ...c,
              pts: oval(u0 + u * R, y + v * R, r * R, r * R, 14),
              smooth: true,
              fill: "#e3915a",
              stock: "none",
              over: (w, h) =>
                `<circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.2}" fill="#8f421c"/><circle cx="${w / 2}" cy="${h / 2}" r="${w * 0.46}" fill="none" stroke="#a9552a" stroke-width="${w * 0.07}"/>`,
            });
        },
      );
    // les calottes de glace
    for (const [dy, kx, ky] of [
      [-1, 0.52, 0.17],
      [1, 0.36, 0.11],
    ])
      P({
        ...c,
        pts: blob(x, y + dy * R, R * kx, R * ky, 16, dy + 3, 0.1),
        smooth: true,
        fill: "#fdfcf6",
        stock: "fine",
        flow: true,
        anim: (t) => ({ s: glace(t) }),
      });
    if (o.halo)
      P({
        ...b,
        pts: anneau(x, y, R * 1.035, R * 0.07),
        fill: "#9fdcff",
        stock: "none",
        alpha: 0.75,
        lift: 0,
        rim: false,
        flow: true,
        anim: (t) => ({ a: o.halo(t) }),
      });
    // la nuit sur le bord droit, le reflet en haut à gauche
    P({
      ...c,
      pts: oval(x, y, R, R, 40),
      smooth: true,
      fill: "url(#gNuitM)",
      stock: "none",
      shade: 0,
      defs: `<radialGradient id="gNuitM" cx=".3" cy=".28" r=".9"><stop offset=".55" stop-color="#2a0f1c" stop-opacity="0"/><stop offset=".82" stop-color="#2a0f1c" stop-opacity=".34"/><stop offset="1" stop-color="#1a0a18" stop-opacity=".72"/></radialGradient>`,
    });
    lueur(x - R * 0.38, y - R * 0.4, R * 0.55, R * 0.42, "#fff3e0", { ...b, a: 0.32 });
  });
}
// Un robot à six roues, façon Perseverance, vu de profil (il regarde à droite) ; (x, y) = le sol sous la roue du milieu.
// o : s (échelle : ≈ 520 px de long pour s = 1), layer, anim (tout le robot), show, roule(t) → distance parcourue en px (les roues tournent),
//     tete(t) → angle de la tête, regard(t) → [dx, dy] des pupilles, cligne(t) → vrai : yeux fermés,
//     bras(t) → [épaule, coude] en degrés (0, 0 = bras replié devant), foret(t) → tours du foret, ombre (faux : pas d'ombre au sol)
function rover(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = (dx, dy, w, h, r) => rrect(x + dx * s, y + dy * s, w * s, h * s, r * s),
    O = (dx, dy, rx, ry = rx, n = 18) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n),
    roule = o.roule || (() => 0),
    WR = 50,
    blanc = "#f4f0e4",
    acier = "#4d5157";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    if (o.ombre !== false) ombreSol(x - 10 * s, y + 6 * s, 330 * s, 34 * s, { ...b, a: 0.55 });
    // la pile atomique, à l'arrière
    P({
      ...b,
      pts: [q(-268, -250), q(-196, -282), q(-170, -206), q(-246, -176)],
      fill: "#5b5f66",
      stock: "sugar",
      lift: 4,
      over: (w, h) =>
        Array.from(
          { length: 5 },
          (_, i) =>
            `<path d="M${w * (0.1 + i * 0.17)} ${h * 0.62 - i * h * 0.07}l${w * 0.3} ${-h * 0.42}" stroke="#2f3237" stroke-width="${5 * s}"/>`,
        ).join(""),
    });
    // les jambes (balancier et bogie) du côté éloigné, puis les roues éloignées
    for (const [dx] of [[-176], [4], [186]])
      P({ ...b, pts: O(dx + 14, -WR + 2, WR - 4), smooth: true, fill: "#2a2b2e", lift: 2 });
    // le châssis
    P({
      ...b,
      pts: R(-190, -262, 350, 96, 16),
      fill: blanc,
      stock: "fine",
      lift: 7,
      over: (w, h) =>
        `<rect x="0" y="${h - 22 * s}" width="${w}" height="${22 * s}" fill="#b9b3a2"/><rect x="${24 * s}" y="${18 * s}" width="${92 * s}" height="${34 * s}" rx="${6 * s}" fill="#2f6f8f"/><rect x="${32 * s}" y="${26 * s}" width="${30 * s}" height="${18 * s}" rx="${3 * s}" fill="#bfe3ff"/><path d="M${140 * s} ${16 * s}v${44 * s}M${228 * s} ${16 * s}v${44 * s}" stroke="#cfc8b4" stroke-width="${4 * s}"/>` +
        [152, 176, 200]
          .map((k) => `<circle cx="${k * s}" cy="${52 * s}" r="${5 * s}" fill="#e2a93b"/>`)
          .join("") +
        `<rect x="${246 * s}" y="${20 * s}" width="${78 * s}" height="${12 * s}" rx="${4 * s}" fill="#e4572e"/>`,
    });
    // l'antenne à six côtés et son pied
    P({ ...b, pts: R(-96, -300, 10, 44, 3), fill: acier, lift: 3 });
    P({
      ...b,
      pts: Array.from({ length: 6 }, (_, i) => [
        x + (-91 + 44 * Math.cos((i / 6) * TAU)) * s,
        y + (-318 + 22 * Math.sin((i / 6) * TAU)) * s,
      ]),
      fill: "#e2a93b",
      stock: "sugar",
      lift: 5,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.3}" ry="${h * 0.3}" fill="none" stroke="#a9781c" stroke-width="${3 * s}"/>`,
    });
    // le mât et la tête
    P({ ...b, pts: R(84, -420, 18, 166, 6), fill: "#c9c3b2", stock: "fine", lift: 5 });
    P({ ...b, pts: R(70, -280, 46, 26, 6), fill: acier, lift: 6 });
    group({ pivot: q(93, -420), flow: true, anim: (t) => ({ r: o.tete ? o.tete(t) : 0 }) }, () => {
      P({
        ...b,
        pts: R(28, -490, 150, 84, 18),
        fill: blanc,
        stock: "fine",
        lift: 9,
        over: (w, h) =>
          `<rect x="${12 * s}" y="${12 * s}" width="${w - 24 * s}" height="${h - 24 * s}" rx="${12 * s}" fill="#2a2c33"/><circle cx="${w * 0.33}" cy="${h / 2}" r="${21 * s}" fill="#fdfcf6"/><circle cx="${w * 0.7}" cy="${h / 2}" r="${21 * s}" fill="#fdfcf6"/>`,
      });
      for (const k of [0.33, 0.7]) {
        P({
          ...b,
          pts: O(28 + 150 * k + 3, -448, 11),
          smooth: true,
          fill: "#1c1d22",
          lift: 0,
          rim: false,
          flow: true,
          show: (t) => !(o.cligne && o.cligne(t)),
          anim: (t) => {
            const g = o.regard ? o.regard(t) : [0, 0];
            return { x: g[0] * s, y: g[1] * s };
          },
          over: (w, h) => `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="${3.6 * s}" fill="#fff"/>`,
        });
        P({
          ...b,
          pts: R(28 + 150 * k - 22, -452, 44, 9, 4),
          fill: "#2a2c33",
          lift: 0,
          rim: false,
          show: (t) => !!(o.cligne && o.cligne(t)),
        });
      }
      // la visière
      P({ ...b, pts: R(22, -500, 162, 16, 7), fill: "#d8d2c2", stock: "fine", lift: 11 });
    });
    // le bras : l'épaule à l'avant du châssis, le coude, la tourelle et son foret
    const br = (t) => (o.bras ? o.bras(t) : [0, 0]);
    P({ ...b, pts: R(150, -232, 34, 44, 8), fill: acier, lift: 8 });
    group({ pivot: q(168, -210), flow: true, anim: (t) => ({ r: br(t)[0] }) }, () => {
      group({ pivot: q(250, -150), flow: true, anim: (t) => ({ r: br(t)[1] }) }, () => {
        P({
          ...b,
          pts: strip([q(250, -150), q(206, -236)], 20 * s),
          fill: "#d8d2c2",
          stock: "fine",
          lift: 10,
        });
        // la tourelle
        P({
          ...b,
          pts: R(170, -286, 74, 60, 14),
          fill: blanc,
          stock: "fine",
          lift: 12,
          over: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.5}" r="${12 * s}" fill="#2a2c33"/><circle cx="${w * 0.36}" cy="${h * 0.5}" r="${5 * s}" fill="#8fd3ff"/><rect x="${w * 0.62}" y="${h * 0.24}" width="${w * 0.24}" height="${h * 0.5}" rx="${4 * s}" fill="#e2a93b"/>`,
        });
        P({
          ...b,
          pts: [q(196, -290), q(218, -290), q(212, -326), q(202, -326)],
          fill: "#8b9097",
          stock: "fine",
          lift: 11,
        });
      });
      P({
        ...b,
        pts: strip([q(168, -210), q(250, -150)], 24 * s),
        fill: blanc,
        stock: "fine",
        lift: 11,
      });
      P({ ...b, pts: O(250, -150, 16), smooth: true, fill: acier, lift: 12 });
    });
    P({ ...b, pts: O(168, -210, 19), smooth: true, fill: acier, lift: 12 });
    // le balancier, le bogie, les roues proches
    P({
      ...b,
      pts: strip(curve([q(190, -WR), q(120, -150), q(10, -176), q(-84, -124)], 6), 17 * s),
      fill: acier,
      stock: "sugar",
      lift: 9,
    });
    P({
      ...b,
      pts: strip(
        curve([q(-176, -WR), q(-130, -112), q(-84, -124), q(-40, -112), q(4, -WR)], 6),
        15 * s,
      ),
      fill: acier,
      stock: "sugar",
      lift: 10,
    });
    P({ ...b, pts: O(-84, -124, 13), smooth: true, fill: "#e2a93b", lift: 11 });
    P({ ...b, pts: O(10, -176, 15), smooth: true, fill: "#e2a93b", lift: 11 });
    for (const dx of [-176, 4, 190])
      group(
        {
          pivot: q(dx, -WR),
          flow: true,
          anim: (t) => ({ r: (roule(t) / (WR * s)) * 57.2958 }),
        },
        () => {
          P({
            ...b,
            pts: O(dx, -WR, WR, WR, 24),
            smooth: true,
            fill: "#3a3b3f",
            stock: "sugar",
            lift: 12,
            over: (w, h) => {
              const c = w / 2,
                r = WR * s;
              let d = "";
              for (let i = 0; i < 6; i++) {
                const a = (i / 6) * TAU,
                  a2 = a + 0.7;
                d += `<path d="M${c + r * 0.22 * Math.cos(a)} ${c + r * 0.22 * Math.sin(a)}Q${c + r * 0.5 * Math.cos(a2)} ${c + r * 0.5 * Math.sin(a2)} ${c + r * 0.72 * Math.cos(a + 0.5)} ${c + r * 0.72 * Math.sin(a + 0.5)}" stroke="#c3c8cd" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>`;
              }
              for (let i = 0; i < 16; i++) {
                const a = (i / 16) * TAU;
                d += `<path d="M${c + r * 0.8 * Math.cos(a)} ${c + r * 0.8 * Math.sin(a)}L${c + r * 0.99 * Math.cos(a + 0.1)} ${c + r * 0.99 * Math.sin(a + 0.1)}" stroke="#1f2023" stroke-width="${4 * s}"/>`;
              }
              return (
                `<circle cx="${c}" cy="${c}" r="${r * 0.74}" fill="#5d6067"/>` +
                d +
                `<circle cx="${c}" cy="${c}" r="${r * 0.24}" fill="#c3c8cd"/><circle cx="${c}" cy="${c}" r="${r * 0.1}" fill="#3a3b3f"/>`
              );
            },
          });
        },
      );
    if (o.more) o.more(q, b);
  });
}
// Le petit hélicoptère de Mars (façon Ingenuity) ; (x, y) = le milieu de son corps. o : s, layer, anim, show, pales(t) → 0..1 (vitesse des pales)
function helico(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    R = (dx, dy, w, h, r) => rrect(x + dx * s, y + dy * s, w * s, h * s, r * s);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1]) {
      P({
        ...b,
        pts: strip([q(d * 14, 20), q(d * 62, 96)], 5 * s),
        fill: "#3a3b3f",
        lift: 2,
      });
      P({ ...b, pts: R(d * 62 - 12, 94, 24, 7, 3), fill: "#3a3b3f", lift: 2 });
    }
    P({ ...b, pts: R(-5, -92, 10, 76, 3), fill: "#8b9097", lift: 3 });
    P({
      ...b,
      pts: R(-34, -22, 68, 52, 9),
      fill: "#e2a93b",
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        `<path d="M0 ${h * 0.36}H${w}M${w * 0.34} 0V${h}M${w * 0.7} ${h * 0.36}V${h}" stroke="#a9781c" stroke-width="${2.4 * s}"/><circle cx="${w * 0.52}" cy="${h * 0.68}" r="${7 * s}" fill="#2a2c33"/><circle cx="${w * 0.5}" cy="${h * 0.65}" r="${2.4 * s}" fill="#fff"/>`,
    });
    P({ ...b, pts: R(-38, -106, 76, 12, 3), fill: "#2f6f8f", stock: "sugar", lift: 6 });
    // deux rotors qui tournent en sens inverse : vus de profil, les pales s'allongent et raccourcissent
    for (const [dy, ph] of [
      [-72, 0],
      [-52, 1.3],
    ])
      P({
        ...b,
        pts: [
          q(-150, dy - 3),
          q(0, dy - 7),
          q(150, dy - 3),
          q(150, dy + 3),
          q(0, dy + 7),
          q(-150, dy + 3),
        ],
        fill: "#2a2c33",
        stock: "none",
        lift: 8,
        pivot: q(0, dy),
        flow: true,
        anim: (t) => {
          const v = o.pales ? o.pales(t) : 1;
          return { sx: v > 0.02 ? Math.cos(t * 47 * v + ph) : ph ? 0.5 : 1, a: v > 0.5 ? 0.75 : 1 };
        },
      });
  });
}
// Un petit bonhomme vert (celui que Zoé imagine) ; (x, y) = entre ses pieds, s = échelle (≈ 300 px de haut pour s = 1).
// o : layer, anim, show, bras(t, côté) → angle des bras (0 = le long du corps, 150 = en l'air), yeux(t) → 0 normal | 1 surpris | 2 fermés, fill
function alienVert(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, into: o.into, jmp: 0, res: o.res },
    vert = o.fill || "#6cc24a",
    fonce = "#3f9a3a",
    q = (dx, dy) => [x + dx * s, y + dy * s],
    O = (dx, dy, rx, ry = rx, n = 18) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1])
      P({ ...b, pts: O(d * 30, -8, 26, 13), smooth: true, fill: fonce, stock: "sugar", lift: 3 });
    for (const d of [-1, 1])
      group(
        {
          pivot: q(d * 44, -120),
          flow: true,
          anim: (t) => ({ r: -d * (o.bras ? o.bras(t, d) : 12) }),
        },
        () => {
          P({
            ...b,
            pts: strip([q(d * 44, -120), q(d * 56, -40)], 22 * s, 18 * s),
            fill: fonce,
            stock: "sugar",
            lift: 4,
          });
          P({ ...b, pts: O(d * 57, -34, 16), smooth: true, fill: vert, stock: "sugar", lift: 5 });
        },
      );
    P({
      ...b,
      pts: O(0, -78, 54, 70, 22),
      smooth: true,
      fill: vert,
      stock: "sugar",
      lift: 6,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${30 * s}" ry="${32 * s}" fill="#b6e58a" opacity=".8"/>`,
    });
    // les antennes
    for (const d of [-1, 1])
      group(
        {
          pivot: q(d * 34, -250),
          flow: true,
          anim: (t) => ({ r: d * 6 * Math.sin(t * 5 + d) }),
        },
        () => {
          P({
            ...b,
            pts: strip(curve([q(d * 34, -250), q(d * 52, -292), q(d * 78, -318)], 5), 7 * s),
            fill: fonce,
            lift: 3,
          });
          P({
            ...b,
            pts: O(d * 80, -322, 15),
            smooth: true,
            fill: "#f2b134",
            stock: "sugar",
            lift: 5,
          });
        },
      );
    // la tête : de grands yeux noirs
    for (let k = 0; k < 3; k++)
      P({
        ...b,
        pts: O(0, -196, 92, 74, 26),
        smooth: true,
        fill: vert,
        stock: "sugar",
        lift: 8,
        show: (t) => (o.yeux ? o.yeux(t) : 0) === k,
        over: (w, h) => {
          const eye = (cx, d) =>
            k === 2
              ? `<path d="M${cx - 24 * s} ${h * 0.5}q${24 * s} ${16 * s} ${48 * s} 0" stroke="#1c2a1a" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>`
              : `<ellipse cx="${cx}" cy="${h * 0.48}" rx="${(k ? 30 : 26) * s}" ry="${(k ? 38 : 34) * s}" fill="#1c2a1a" transform="rotate(${d * (k ? 0 : 14)} ${cx} ${h * 0.48})"/><circle cx="${cx - 8 * s}" cy="${h * 0.38}" r="${9 * s}" fill="#fff"/><circle cx="${cx + 8 * s}" cy="${h * 0.56}" r="${4 * s}" fill="#fff" opacity=".8"/>`;
          const mouth =
            k === 1
              ? `<ellipse cx="${w / 2}" cy="${h * 0.84}" rx="${9 * s}" ry="${11 * s}" fill="#1c2a1a"/>`
              : `<path d="M${w / 2 - 20 * s} ${h * 0.8}q${20 * s} ${18 * s} ${40 * s} 0" stroke="#1c2a1a" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>`;
          return eye(w * 0.3, -1) + eye(w * 0.7, 1) + mouth;
        },
      });
  });
}
// contour d'une bande entre deux lignes : haut(x) et bas(x), de x0 à x1 (un ruban d'eau, une couche de terrain)
const crLigne = (x0, x1, step, haut, bas) => {
  const a = [],
    b = [];
  for (let x = x0; x <= x1; x += step) {
    a.push([x, haut(x)]);
    b.unshift([x, bas(x)]);
  }
  return a.concat(b);
};
// un anneau bien rond (120 points), pour les grands cercles : oculaire, hublot, microscope
const bague = (x, y, r, w, n = 120) =>
  strip(
    Array.from({ length: n + 1 }, (_, i) => [
      x + r * Math.cos((i / n) * TAU),
      y + r * Math.sin((i / n) * TAU),
    ]),
    w,
  );

// --- Pièces de l'épisode 61 (les oiseaux migrateurs) ---
// Un oiseau en vol, vu de profil (il vole vers la droite) ; (x, y) = le milieu de son corps, s = échelle (≈ 200 px de long).
// o : layer, anim, show, dos, ventre, aile (couleurs), bec, gorge (couleur de la gorge), calotte (couleur du dessus de la tête),
//     queue: "fourche" (hirondelle, sterne) | "courte", cou (longueur du cou : 0 = sans, 1 = oie), becLong (longueur du bec, 1 = normal),
//     bat(t) → nombre de battements d'ailes depuis le début (4 formes de rechange par battement), plane(t) → vrai : ailes à plat, more(q, b)
function oiseauVol(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, into: o.into, jmp: 0, res: o.res },
    dos = o.dos || "#27345e",
    ventre = o.ventre || "#f6ecd8",
    aile = o.aile || dos,
    cou = o.cou ?? 0,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    bat = o.bat || ((t) => t * 5),
    phase = (t) => (o.plane && o.plane(t) ? 1 : [0, 1, 2, 1][Math.floor(modulo(bat(t), 1) * 4)]);
  // les trois formes d'une aile : levée, à plat, baissée
  const ailes = (k, loin) => {
    const dx = loin ? 14 : 0,
      tip = [
        [-46 + dx, -150],
        [-96 + dx, -44],
        [-30 + dx, 120],
      ][k],
      mid = [
        [-40 + dx, -70],
        [-60 + dx, -30],
        [-34 + dx, 54],
      ][k];
    return [
      q(44 + dx, -14),
      q(mid[0] + 50, mid[1] - (k === 2 ? -8 : 8)),
      q(tip[0], tip[1]),
      q(mid[0] - 6, mid[1] + (k === 2 ? -4 : 12)),
      q(-34 + dx, -6),
    ];
  };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // l'aile du fond
    for (let k = 0; k < 3; k++)
      P({
        ...b,
        pts: ailes(k, true),
        smooth: true,
        fill: o.aileLoin || aile,
        stock: "sugar",
        lift: 2,
        show: (t) => phase(t) === k,
      });
    // la queue
    if (o.queue === "courte")
      P({
        ...b,
        pts: [q(-66, -12), q(-118, -16), q(-124, 8), q(-66, 12)],
        smooth: true,
        fill: dos,
        stock: "sugar",
        lift: 3,
      });
    else
      for (const d of [-1, 1])
        P({
          ...b,
          pts: [q(-60, d * 4 - 6), q(-176, d * 26), q(-150, d * 12), q(-66, d * 4 + 8)],
          fill: dos,
          stock: "sugar",
          lift: 3,
        });
    // le corps (et le cou, pour une oie)
    const nx = 60 + cou * 96,
      ny = -10 - cou * 22;
    P({
      ...b,
      pts: cou
        ? [
            q(-84, 0),
            q(-40, -24),
            q(20, -26),
            q(60, -22),
            q(nx - 10, ny - 16),
            q(nx + 26, ny - 14),
            q(nx + 34, ny + 2),
            q(nx + 16, ny + 14),
            q(70, 6),
            q(40, 22),
            q(-10, 26),
            q(-56, 14),
          ]
        : [
            q(-84, 0),
            q(-40, -24),
            q(20, -28),
            q(64, -22),
            q(88, -6),
            q(84, 10),
            q(52, 20),
            q(0, 26),
            q(-56, 14),
          ],
      smooth: true,
      fill: dos,
      stock: "sugar",
      lift: 5,
      extra: (w, h) =>
        `<path d="M${w * 0.06} ${h * 0.62}Q${w * 0.4} ${h * 1.2} ${w * (cou ? 0.6 : 0.82)} ${h * (cou ? 0.74 : 0.62)}L${w * (cou ? 0.6 : 0.9)} ${h * 1.2}H0Z" fill="${ventre}"/>` +
        (o.gorge
          ? `<ellipse cx="${w * 0.86}" cy="${h * 0.56}" rx="${w * 0.09}" ry="${h * 0.2}" fill="${o.gorge}"/>`
          : "") +
        (o.calotte
          ? `<path d="M${w * (cou ? 0.84 : 0.66)} 0H${w}V${h * (cou ? 0.2 : 0.36)}Q${w * 0.8} ${h * 0.3} ${w * (cou ? 0.84 : 0.66)} ${h * 0.14}Z" fill="${o.calotte}"/>`
          : ""),
    });
    // l'œil et le bec
    const hx = cou ? nx + 14 : 70,
      hy = cou ? ny - 2 : -8,
      bl = 30 * (o.becLong ?? 1);
    P({
      ...b,
      pts: [q(hx + 16, hy - 5), q(hx + 16 + bl, hy + 2), q(hx + 16, hy + 8)],
      fill: o.bec || "#2a2320",
      stock: "none",
      lift: 4,
    });
    P({
      ...b,
      pts: oval(x + hx * s, y + hy * s, 6 * s, 6 * s, 10),
      smooth: true,
      fill: "#fff",
      stock: "none",
      lift: 0,
      rim: false,
    });
    P({
      ...b,
      pts: oval(x + (hx + 1.5) * s, y + hy * s, 3.4 * s, 3.4 * s, 8),
      smooth: true,
      fill: INK,
      stock: "none",
      lift: 0,
      rim: false,
    });
    if (o.more) o.more(q, b);
    // l'aile de devant
    for (let k = 0; k < 3; k++)
      P({
        ...b,
        pts: ailes(k, false),
        smooth: true,
        fill: aile,
        stock: "sugar",
        lift: 7,
        show: (t) => phase(t) === k,
      });
  });
}
// Une hirondelle posée (sur un fil, un toit), vue de profil ; (x, y) = ses pattes, s = échelle (≈ 150 px de haut).
// o : layer, anim, show, vers (1 : regarde à droite, −1 : à gauche), tete(t) → angle de la tête, gonfle(t) → 0..1 (plumes gonflées), aile(t) → 0..1 (elle ouvre l'aile)
function hirondelle(x, y, o = {}) {
  const s = o.s ?? 1,
    v = o.vers ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    q = (dx, dy) => [x + v * dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue en fourche, qui pend sous le fil
    for (const d of [-1, 1])
      P({
        ...b,
        pts: [q(-30, -30), q(-64 + d * 10, 70), q(-52 + d * 8, 40), q(-18, -22)],
        fill: "#1f2a4e",
        stock: "sugar",
        lift: 2,
      });
    group(
      {
        pivot: q(0, -60),
        flow: true,
        anim: (t) => ({ s: 1 + 0.22 * (o.gonfle ? o.gonfle(t) : 0) }),
      },
      () => {
        P({
          ...b,
          pts: [
            q(-34, -24),
            q(-30, -84),
            q(-4, -118),
            q(28, -112),
            q(40, -70),
            q(26, -26),
            q(0, -8),
          ],
          smooth: true,
          fill: "#27345e",
          stock: "sugar",
          lift: 5,
          extra: (w, h) =>
            v > 0
              ? `<path d="M${w * 0.5} ${h * 0.3}Q${w * 1.1} ${h * 0.5} ${w * 0.62} ${h * 1.1}H${w * 1.2}V${h * 0.2}Z" fill="#f6ecd8"/>`
              : `<path d="M${w * 0.5} ${h * 0.3}Q${-w * 0.1} ${h * 0.5} ${w * 0.38} ${h * 1.1}H${-w * 0.2}V${h * 0.2}Z" fill="#f6ecd8"/>`,
        });
        // l'aile repliée (elle peut s'ouvrir)
        P({
          ...b,
          pts: [q(-20, -96), q(4, -84), q(-8, -30), q(-46, 22), q(-38, -40)],
          smooth: true,
          fill: "#1f2a4e",
          stock: "sugar",
          lift: 7,
          pivot: q(-14, -90),
          flow: true,
          anim: (t) => ({ r: -v * 70 * (o.aile ? o.aile(t) : 0) }),
        });
      },
    );
    // la tête : front et gorge roux, petit bec
    group(
      { pivot: q(10, -112), flow: true, anim: (t) => ({ r: v * (o.tete ? o.tete(t) : 0) }) },
      () => {
        P({
          ...b,
          pts: [q(40, -132), q(64, -126), q(40, -120)],
          fill: INK,
          stock: "none",
          lift: 4,
        });
        P({
          ...b,
          pts: oval(x + v * 14 * s, y - 130 * s, 32 * s, 29 * s, 20),
          smooth: true,
          fill: "#27345e",
          stock: "sugar",
          lift: 8,
          extra: (w, h) =>
            v > 0
              ? `<path d="M${w * 0.56} ${h * 0.52}Q${w * 0.8} ${h * 0.5} ${w * 1.1} ${h * 0.46}V${h * 1.1}H${w * 0.36}Z" fill="#b5502c"/><ellipse cx="${w * 0.9}" cy="${h * 0.3}" rx="${w * 0.16}" ry="${h * 0.14}" fill="#b5502c"/>`
              : `<path d="M${w * 0.44} ${h * 0.52}Q${w * 0.2} ${h * 0.5} ${-w * 0.1} ${h * 0.46}V${h * 1.1}H${w * 0.64}Z" fill="#b5502c"/><ellipse cx="${w * 0.1}" cy="${h * 0.3}" rx="${w * 0.16}" ry="${h * 0.14}" fill="#b5502c"/>`,
        });
        P({
          ...b,
          pts: oval(x + v * 26 * s, y - 136 * s, 7 * s, 7 * s, 10),
          smooth: true,
          fill: "#fff",
          stock: "none",
          lift: 0,
          rim: false,
        });
        P({
          ...b,
          pts: oval(x + v * 28 * s, y - 136 * s, 4 * s, 4 * s, 8),
          smooth: true,
          fill: INK,
          stock: "none",
          lift: 0,
          rim: false,
          show: (t) => !(o.cligne && o.cligne(t)),
        });
      },
    );
    // les pattes
    for (const d of [-8, 10])
      P({
        ...b,
        pts: rect(x + v * d * s - 2.5 * s, y - 12 * s, 5 * s, 14 * s),
        fill: "#3a2a20",
        stock: "none",
        lift: 3,
      });
  });
}
// une bulle de savon : un rond presque transparent, avec ses reflets ; (x, y) = centre, r = rayon
function bulleSavon(x, y, r, o = {}) {
  return P({
    jmp: 0,
    ...o,
    pts: oval(x, y, r, r, 36),
    smooth: true,
    fill: "url(#gBulle)",
    defs: `<radialGradient id="gBulle" cx=".4" cy=".36" r=".66"><stop offset="0" stop-color="#ffffff" stop-opacity=".1"/><stop offset=".7" stop-color="#bfe3ff" stop-opacity=".28"/><stop offset=".9" stop-color="#f6b0e0" stop-opacity=".5"/><stop offset="1" stop-color="#9fe0c0" stop-opacity=".85"/></radialGradient>`,
    stock: "none",
    shade: 0,
    rim: false,
    lift: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.24} ${h * 0.42}Q${w * 0.26} ${h * 0.22} ${w * 0.46} ${h * 0.18}" stroke="#fff" stroke-width="${r * 0.09}" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${w * 0.7}" cy="${h * 0.72}" r="${r * 0.07}" fill="#fff" opacity=".8"/>`,
  });
}

// --- Pièces de l'épisode 62 (les bulles de savon) ---
// une bulle de forme quelconque (même papier que bulleSavon) et un contour « presque carré » (n grand) ou rond (n = 2)
const BULLE_DEFS = `<radialGradient id="gBulle" cx=".4" cy=".36" r=".66"><stop offset="0" stop-color="#ffffff" stop-opacity=".1"/><stop offset=".7" stop-color="#bfe3ff" stop-opacity=".28"/><stop offset=".9" stop-color="#f6b0e0" stop-opacity=".5"/><stop offset="1" stop-color="#9fe0c0" stop-opacity=".85"/></radialGradient>`;
const superPts = (cx, cy, r, n, k = 40) =>
  Array.from({ length: k }, (_, i) => {
    const a = (i / k) * TAU,
      c = Math.cos(a),
      s = Math.sin(a);
    return [
      cx + r * Math.sign(c) * Math.abs(c) ** (2 / n),
      cy + r * Math.sign(s) * Math.abs(s) ** (2 / n),
    ];
  });
const bulleP = (pts, o = {}) =>
  P({
    jmp: 0,
    ...o,
    pts,
    smooth: o.smooth ?? true,
    fill: "url(#gBulle)",
    defs: BULLE_DEFS,
    stock: "none",
    shade: 0,
    rim: false,
    lift: 0,
    extra: (w, h) =>
      `<path d="M${w * 0.22} ${h * 0.42}Q${w * 0.24} ${h * 0.22} ${w * 0.44} ${h * 0.17}" stroke="#fff" stroke-width="${Math.max(4, w * 0.045)}" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="${w * 0.72}" cy="${h * 0.74}" r="${w * 0.035}" fill="#fff" opacity=".8"/>`,
  });
// des gouttelettes qui giclent quand une bulle éclate
const eclat = (x, y, t0, o = {}) => {
  const n = o.n ?? 10,
    r = o.r ?? 150;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.3;
    P({
      layer: o.layer,
      pts: gouttePts(x, y, 9 + (i % 3) * 3),
      smooth: true,
      fill: "#bfe3ff",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      snd: false,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 && t < t0 + 0.55,
      anim: (t) => {
        const k = lin(t, t0, t0 + 0.55);
        return {
          x: r * Math.cos(a) * (1 - (1 - k) ** 2),
          y: r * Math.sin(a) * (1 - (1 - k) ** 2) + 120 * k * k,
          s: 1.2 - 0.7 * k,
          r: (a * 180) / Math.PI + 90,
        };
      },
    });
  }
  sfx(t0, "pop", o.vol ?? 0.5);
};

// --- Pièces de l'épisode 63 (les moustiques) ---
// Un moustique vu de profil ; (x, y) = le sol sous ses pattes, s = échelle (≈ 170 px de long), il regarde vers la gauche.
// o : vers (−1 : il regarde à droite), male (antennes en plumeau, pas de piqûre), vol(t) → vrai : il vole (ailes de rechange,
//     pattes pendantes), ventre(t) → 0..1 (le ventre se remplit de sang), trompe(t) → angle de la trompe (0 = vers le bas),
//     peur(t) → vrai : œil écarquillé, anim (tout le moustique, pivot au sol), show, layer, more(q, b)
function moustique(x, y, o = {}) {
  const s = o.s ?? 1,
    v = o.vers ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res },
    gris = o.fill || "#4a4a58",
    q = (dx, dy) => [x + v * dx * s, y + dy * s],
    vol = o.vol || (() => false),
    O = (dx, dy, rx, ry, n = 14) => oval(x + v * dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les pattes : au sol (genou haut, pied posé) ou en vol (pendantes vers l'arrière) ; trois au fond, trois devant
    for (const loin of [1, 0])
      for (const k of [0, 1])
        [
          [-14, -64, -44, -118, -66, 0],
          [4, -62, 6, -122, 18, 0],
          [22, -60, 62, -116, 96, 0],
        ].forEach(([hx, hy, kx, ky, fx, fy], i) => {
          const dx = loin ? 12 : 0,
            pts = k
              ? [
                  q(hx + dx, hy),
                  q(hx + 26 + dx + i * 10, hy + 34),
                  q(hx + 70 + dx + i * 16, hy + 46 - i * 6),
                ]
              : [q(hx + dx, hy), q(kx + dx, ky + (loin ? 10 : 0)), q(fx + dx * 1.6, fy)];
          P({
            ...b,
            pts: strip(pts, (loin ? 4 : 5) * s, (loin ? 2.5 : 3) * s),
            fill: loin ? "#6a6a78" : "#33333e",
            stock: "none",
            lift: loin ? 0 : 1,
            rim: false,
            flow: true,
            show: (t) => (vol(t) ? 1 : 0) === k,
          });
        });
    // les ailes : repliées sur le dos, ou deux formes en vol
    P({
      ...b,
      pts: [q(-4, -84), q(40, -104), q(118, -92), q(124, -78), q(40, -74)],
      smooth: true,
      fill: "#dfeeff",
      stock: "none",
      alpha: 0.8,
      lift: 1,
      flow: true,
      show: (t) => !vol(t),
      extra: (w, h) =>
        `<path d="M${w * 0.1} ${h * 0.6}L${w * 0.9} ${h * 0.5}M${w * 0.2} ${h * 0.4}L${w * 0.8} ${h * 0.24}" stroke="#9fb6d0" stroke-width="${2 * s}" fill="none"/>`,
    });
    for (const k of [0, 1])
      for (const d of [0, 1])
        P({
          ...b,
          pts: k
            ? [
                q(-4 + d * 10, -84),
                q(-30 + d * 40, -170),
                q(14 + d * 40, -196),
                q(34 + d * 30, -150),
                q(12 + d * 10, -82),
              ]
            : [
                q(-4 + d * 10, -84),
                q(40 + d * 30, -132),
                q(112 + d * 20, -128),
                q(110 + d * 10, -100),
                q(14 + d * 10, -76),
              ],
          smooth: true,
          fill: "#dfeeff",
          stock: "none",
          alpha: d ? 0.55 : 0.85,
          lift: 1,
          flow: true,
          show: (t) => vol(t) && Math.floor(t * (o.bat ?? 24)) % 2 === k,
        });
    // l'abdomen rayé, puis le ventre rouge qui gonfle
    P({
      ...b,
      pts: [q(8, -74), q(60, -78), q(118, -64), q(124, -54), q(60, -46), q(8, -52)],
      smooth: true,
      fill: gris,
      stock: "sugar",
      lift: 3,
      extra: (w, h) =>
        [0.3, 0.46, 0.62, 0.78]
          .map((u) => `<rect x="${w * u}" width="${w * 0.07}" height="${h}" fill="#c9cfdb"/>`)
          .join(""),
    });
    if (o.ventre)
      P({
        ...b,
        pts: [q(10, -62), q(60, -70), q(116, -60), q(120, -48), q(64, -30), q(12, -44)],
        smooth: true,
        fill: "#d9342b",
        stock: "sugar",
        lift: 4,
        pivot: q(20, -62),
        flow: true,
        show: (t) => o.ventre(t) > 0.03,
        anim: (t) => ({
          sy: 0.5 + 1.3 * o.ventre(t),
          sx: 0.3 + 0.76 * Math.min(1, o.ventre(t) * 1.6),
        }),
        extra: (w, h) =>
          `<ellipse cx="${w * 0.4}" cy="${h * 0.34}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#fff" opacity=".35"/>`,
      });
    // le thorax
    P({
      ...b,
      pts: O(-4, -72, 27, 23, 16),
      smooth: true,
      fill: "#33333e",
      stock: "sugar",
      lift: 5,
    });
    // la tête et ce qu'elle porte : trompe, palpes, antennes
    group(
      {
        pivot: q(-36, -76),
        flow: true,
        anim: (t) => ({ r: v * (o.tete ? o.tete(t) : 0) }),
      },
      () => {
        // la trompe (elle pivote autour de la bouche)
        P({
          ...b,
          pts: strip([q(-46, -70), q(-60, -2)], 6 * s, 3 * s),
          fill: "#33333e",
          stock: "none",
          lift: 2,
          pivot: q(-46, -70),
          flow: true,
          anim: (t) => ({ r: -v * (o.trompe ? o.trompe(t) : vol(t) ? 42 : 0) }),
        });
        P({
          ...b,
          pts: strip([q(-48, -74), q(-66, -52)], 5 * s, 3 * s),
          fill: "#33333e",
          stock: "none",
          lift: 1,
        });
        // les antennes : fines (femelle) ou en plumeau (mâle)
        for (const d of [0, 1])
          if (o.male)
            P({
              ...b,
              pts: [
                q(-46, -84),
                q(-70, -112 - d * 16),
                q(-92, -128 - d * 10),
                q(-88, -100 - d * 4),
                q(-104, -104),
                q(-80, -86),
                q(-58, -78),
              ],
              smooth: true,
              fill: "#8a6a4a",
              stock: "sugar",
              lift: 2,
              pivot: q(-46, -84),
              flow: true,
              anim: (t) => ({ r: v * 5 * Math.sin(t * 5 + d) }),
              extra: (w, h) =>
                Array.from(
                  { length: 7 },
                  (_, i) =>
                    `<rect x="${(w * i) / 7}" width="${w * 0.035}" height="${h}" fill="#5f4630"/>`,
                ).join(""),
            });
          else
            P({
              ...b,
              pts: strip(
                curve([q(-46, -84), q(-66, -106 - d * 14), q(-92, -112 - d * 20)], 4),
                4 * s,
                2 * s,
              ),
              fill: "#33333e",
              stock: "none",
              lift: 1,
              pivot: q(-46, -84),
              flow: true,
              anim: (t) => ({ r: v * 6 * Math.sin(t * 5 + d) }),
            });
        P({
          ...b,
          pts: O(-36, -76, 17, 16, 14),
          smooth: true,
          fill: gris,
          stock: "sugar",
          lift: 6,
        });
        // l'œil : gros et rouge sombre, ou écarquillé
        P({
          ...b,
          pts: O(-40, -78, 10, 10, 12),
          smooth: true,
          fill: "#8a1f2a",
          stock: "none",
          lift: 0,
          rim: false,
          show: (t) => !(o.peur && o.peur(t)),
          extra: (w, h) =>
            `<circle cx="${w * 0.36}" cy="${h * 0.34}" r="${w * 0.16}" fill="#fff" opacity=".8"/>`,
        });
        if (o.peur) {
          P({
            ...b,
            pts: O(-40, -78, 12, 12, 12),
            smooth: true,
            fill: "#fff",
            stock: "none",
            lift: 0,
            rim: false,
            show: o.peur,
          });
          P({
            ...b,
            pts: O(-42, -78, 5, 5, 8),
            smooth: true,
            fill: INK,
            stock: "none",
            lift: 0,
            rim: false,
            show: o.peur,
          });
        }
      },
    );
    if (o.more) o.more(q, b);
  });
}

// --- Pièces de l'épisode 64 (le pain) ---
// toque de cuisinier ; (x, y) = le milieu du bas de la toque. o : s, anim, show, layer
function toque(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res, into: o.into },
    q = (dx, dy) => [x + dx * s, y + dy * s];
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: [
        q(-40, -24),
        q(-62, -52),
        q(-60, -84),
        q(-38, -104),
        q(-14, -100),
        q(4, -116),
        q(30, -112),
        q(46, -96),
        q(64, -80),
        q(62, -50),
        q(40, -24),
      ],
      smooth: true,
      fill: "#fbf8f0",
      stock: "sugar",
      lift: 4,
      over: (w, h) =>
        `<path d="M${w * 0.36} ${h * 0.3}q${-4 * s} ${30 * s} ${4 * s} ${52 * s}M${w * 0.62} ${h * 0.26}q${6 * s} ${30 * s} 0 ${56 * s}" stroke="#d9cfb8" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`,
    });
    P({
      ...b,
      pts: rrect(x - 44 * s, y - 32 * s, 88 * s, 34 * s, 8 * s, 3),
      fill: "#efe6d2",
      stock: "sugar",
      lift: 5,
    });
  });
}
// une levure : cellule ovale avec son bourgeon et un visage de rechange. (x, y) = le centre, s = échelle.
// o : etat(t) → "eveil" | "dort" | "faim" | "miam" | "mache" | "plein" | "rot" | "chaud" (les états utilisés sont à
//     donner dans `etats`), toque (vrai, ou fonction du temps), couverts(t) (fourchette et couteau), fill, anim, show,
//     layer, more(q, b) → ce qui est ajouté dans le groupe
function levure(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res, into: o.into },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    etats = o.etats || ["eveil"],
    etat = o.etat || (() => etats[0]),
    fill = o.fill || "#f2d98c",
    oeil = (w, h, k) =>
      `<circle cx="${w * 0.33}" cy="${h * 0.4}" r="${k * s}" fill="${INK}"/><circle cx="${w * 0.67}" cy="${h * 0.4}" r="${k * s}" fill="${INK}"/>`,
    clos = (w, h, d) =>
      [0.33, 0.67]
        .map(
          (u) =>
            `<path d="M${w * u - 10 * s} ${h * 0.4}q${10 * s} ${d * 10 * s} ${20 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
        )
        .join(""),
    joues = (w, h) =>
      `<ellipse cx="${w * 0.2}" cy="${h * 0.54}" rx="${10 * s}" ry="${7 * s}" fill="#f0a38a" opacity=".8"/><ellipse cx="${w * 0.8}" cy="${h * 0.54}" rx="${10 * s}" ry="${7 * s}" fill="#f0a38a" opacity=".8"/>`,
    sourire = (w, h, k = 1) =>
      `<path d="M${w * 0.5 - 14 * k * s} ${h * 0.58}q${14 * k * s} ${14 * k * s} ${28 * k * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    gueule = (w, h, rx, ry) =>
      `<ellipse cx="${w * 0.5}" cy="${h * 0.64}" rx="${rx * s}" ry="${ry * s}" fill="#7a1f2a"/><ellipse cx="${w * 0.5}" cy="${h * 0.64 + ry * 0.5 * s}" rx="${rx * 0.6 * s}" ry="${ry * 0.4 * s}" fill="#e2687a"/>`,
    faces = {
      eveil: (w, h) => oeil(w, h, 6.5) + sourire(w, h),
      dort: (w, h) =>
        clos(w, h, 1) +
        `<ellipse cx="${w * 0.5}" cy="${h * 0.62}" rx="${5 * s}" ry="${6 * s}" fill="${INK}" opacity=".75"/>`,
      faim: (w, h) =>
        [0.33, 0.67]
          .map(
            (u) =>
              `<circle cx="${w * u}" cy="${h * 0.38}" r="${13 * s}" fill="#fff"/><circle cx="${w * u}" cy="${h * 0.4}" r="${6 * s}" fill="${INK}"/>`,
          )
          .join("") + gueule(w, h, 17, 13),
      miam: (w, h) => clos(w, h, -1) + gueule(w, h, 22, 19) + joues(w, h),
      mache: (w, h) =>
        clos(w, h, -1) +
        joues(w, h) +
        `<path d="M${w * 0.5 - 16 * s} ${h * 0.62}q${8 * s} ${8 * s} ${16 * s} 0q${8 * s} ${-8 * s} ${16 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
      plein: (w, h) => clos(w, h, -1) + sourire(w, h, 1.3) + joues(w, h),
      rot: (w, h) =>
        [0.33, 0.67]
          .map(
            (u, i) =>
              `<path d="M${w * u - (i ? -9 : 9) * s} ${h * 0.34}l${(i ? -18 : 18) * s} ${9 * s}l${(i ? 18 : -18) * s} ${9 * s}" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
          )
          .join("") + gueule(w, h, 15, 17),
      chaud: (w, h) =>
        oeil(w, h, 5.5) +
        `<path d="M${w * 0.33 - 13 * s} ${h * 0.31}l${22 * s} ${-7 * s}M${w * 0.67 + 13 * s} ${h * 0.31}l${-22 * s} ${-7 * s}" stroke="${INK}" stroke-width="${3.5 * s}" stroke-linecap="round"/>` +
        `<path d="M${w * 0.5 - 15 * s} ${h * 0.64}q${7 * s} ${-9 * s} ${15 * s} 0q${8 * s} ${9 * s} ${15 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>` +
        `<path d="M${w * 0.1} ${h * 0.2}q${-9 * s} ${14 * s} 0 ${20 * s}q${9 * s} ${-6 * s} 0 ${-20 * s}ZM${w * 0.9} ${h * 0.3}q${-9 * s} ${14 * s} 0 ${20 * s}q${9 * s} ${-6 * s} 0 ${-20 * s}Z" fill="#8fd0f0"/>`,
    };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    if (o.couverts)
      for (const d of [-1, 1])
        P({
          ...b,
          pts: (d < 0
            ? [
                [-5, 50],
                [-5, -38],
                [-13, -46],
                [-13, -80],
                [-8, -80],
                [-8, -52],
                [-2.5, -52],
                [-2.5, -80],
                [2.5, -80],
                [2.5, -52],
                [8, -52],
                [8, -80],
                [13, -80],
                [13, -46],
                [5, -38],
                [5, 50],
              ]
            : [
                [-5, 50],
                [-5, -40],
                [-7, -44],
                [-5, -78],
                [6, -84],
                [11, -60],
                [9, -40],
                [5, -38],
                [5, 50],
              ]
          ).map(([u, v]) => q(d * 82 + u, v)),
          fill: "#c9ccd2",
          stock: "sugar",
          lift: 3,
          pivot: q(d * 82, 44),
          show: (t) => !!o.couverts(t),
          anim: (t) => ({ r: d * (8 + 6 * Math.sin(t * 9 + d)) }),
        });
    if (o.bourgeon !== false)
      P({
        ...b,
        pts: oval(x + 46 * s, y - 54 * s, 24 * s, 27 * s, 14),
        smooth: true,
        fill,
        stock: "coton",
        lift: 3,
        over: (w, h) =>
          `<ellipse cx="${w * 0.5}" cy="${h * 0.5}" rx="${w * 0.36}" ry="${h * 0.36}" fill="#fff" opacity=".22"/>`,
      });
    for (const e of etats)
      P({
        ...b,
        pts: oval(x, y, 58 * s, 70 * s, 22),
        smooth: true,
        fill: e === "chaud" ? "#f2bd8c" : fill,
        stock: "coton",
        lift: 5,
        show: etats.length > 1 ? (t) => etat(t) === e : undefined,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.5}" cy="${h * 0.5}" rx="${w * 0.43}" ry="${h * 0.44}" fill="#fff" opacity=".2"/><ellipse cx="${w * 0.3}" cy="${h * 0.8}" rx="${13 * s}" ry="${10 * s}" fill="#d9b45e" opacity=".55"/>`,
        over: faces[e],
      });
    if (o.toque)
      toque(x, y - 60 * s, {
        s: 0.62 * s,
        layer: o.layer,
        res: o.res,
        into: o.into,
        show: typeof o.toque === "function" ? o.toque : undefined,
        anim: o.toqueAnim,
      });
    if (o.more) o.more(q, b);
  });
}
// bulle de gaz carbonique : rond bleu pâle translucide avec un reflet. o : r, anim, show, layer, yeux, tin, tout
const bulleGaz = (x, y, r, o = {}) =>
  P({
    jmp: 0,
    snd: false,
    ...o,
    pts: oval(x, y, r, r, 18),
    smooth: true,
    fill: o.fill || "#cfeaf6",
    alpha: o.alpha ?? 0.8,
    stock: "none",
    lift: o.lift ?? 2,
    rim: false,
    shade: 0,
    over: (w, h) =>
      `<circle cx="${w / 2}" cy="${h / 2}" r="${r - 3}" fill="none" stroke="#8cc4dc" stroke-width="${Math.max(2.5, r * 0.09)}"/><ellipse cx="${w * 0.34}" cy="${h * 0.3}" rx="${r * 0.2}" ry="${r * 0.12}" fill="#fff" transform="rotate(-35 ${w * 0.34} ${h * 0.3})"/>` +
      (o.yeux
        ? `<circle cx="${w * 0.4}" cy="${h * 0.52}" r="${r * 0.07}" fill="${INK}"/><circle cx="${w * 0.62}" cy="${h * 0.52}" r="${r * 0.07}" fill="${INK}"/>`
        : ""),
  });

// --- Pièces de l'épisode 65 (le fromage) ---
// une bactérie : bâtonnet arrondi avec un visage de rechange et deux cils. (x, y) = le centre, s = échelle.
// o : etat(t) → "eveil" | "miam" | "plein" | "rot" (les états utilisés sont à donner dans `etats`), fill, anim, show,
//     layer, into
function bacterie(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res, into: o.into },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    etats = o.etats || ["eveil"],
    etat = o.etat || (() => etats[0]),
    fill = o.fill || "#b79ae0",
    oeil = (w, h, k) =>
      `<circle cx="${w * 0.4}" cy="${h * 0.4}" r="${k * s}" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.4}" r="${k * s}" fill="${INK}"/>`,
    clos = (w, h) =>
      [0.4, 0.6]
        .map(
          (u) =>
            `<path d="M${w * u - 9 * s} ${h * 0.42}q${9 * s} ${-10 * s} ${18 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
        )
        .join(""),
    joues = (w, h) =>
      `<ellipse cx="${w * 0.29}" cy="${h * 0.6}" rx="${9 * s}" ry="${6 * s}" fill="#f0a38a" opacity=".8"/><ellipse cx="${w * 0.71}" cy="${h * 0.6}" rx="${9 * s}" ry="${6 * s}" fill="#f0a38a" opacity=".8"/>`,
    faces = {
      eveil: (w, h) =>
        oeil(w, h, 6) +
        `<path d="M${w * 0.5 - 12 * s} ${h * 0.6}q${12 * s} ${12 * s} ${24 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
      miam: (w, h) =>
        clos(w, h) +
        joues(w, h) +
        `<ellipse cx="${w * 0.5}" cy="${h * 0.66}" rx="${16 * s}" ry="${13 * s}" fill="#7a1f2a"/><ellipse cx="${w * 0.5}" cy="${h * 0.72}" rx="${9 * s}" ry="${5 * s}" fill="#e2687a"/>`,
      plein: (w, h) =>
        clos(w, h) +
        joues(w, h) +
        `<path d="M${w * 0.5 - 15 * s} ${h * 0.6}q${15 * s} ${15 * s} ${30 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
      rot: (w, h) =>
        [0.4, 0.6]
          .map(
            (u, i) =>
              `<path d="M${w * u - (i ? -8 : 8) * s} ${h * 0.32}l${(i ? -16 : 16) * s} ${8 * s}l${(i ? 16 : -16) * s} ${8 * s}" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
          )
          .join("") +
        `<ellipse cx="${w * 0.5}" cy="${h * 0.68}" rx="${11 * s}" ry="${13 * s}" fill="#7a1f2a"/>`,
    };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    for (const d of [-1, 1])
      P({
        ...b,
        pts: strip(
          Array.from({ length: 8 }, (_, k) => q(-96 - k * 9, d * 14 + d * 8 * Math.sin(k * 1.1))),
          7 * s,
          2 * s,
        ),
        smooth: true,
        fill: "#8f6fc4",
        stock: "none",
        lift: 1,
        pivot: q(-96, d * 14),
        flow: true,
        anim: (t) => ({ r: 14 * Math.sin(t * 9 + d + x) }),
      });
    for (const e of etats)
      P({
        ...b,
        pts: rrect(x - 104 * s, y - 50 * s, 208 * s, 100 * s, 50 * s, 6),
        smooth: true,
        fill,
        stock: "coton",
        lift: 5,
        show: etats.length > 1 ? (t) => etat(t) === e : undefined,
        extra: (w, h) =>
          `<ellipse cx="${w * 0.5}" cy="${h * 0.34}" rx="${w * 0.4}" ry="${h * 0.2}" fill="#fff" opacity=".25"/><ellipse cx="${w * 0.2}" cy="${h * 0.66}" rx="${12 * s}" ry="${9 * s}" fill="#8f6fc4" opacity=".5"/><ellipse cx="${w * 0.84}" cy="${h * 0.4}" rx="${8 * s}" ry="${7 * s}" fill="#8f6fc4" opacity=".5"/>`,
        over: faces[e],
      });
    if (o.more) o.more(q, b);
  });
}
// une souris debout, vue de face ; (x, y) = entre ses pattes, s = échelle (≈ 230 px de haut).
// o : bras(t, d) → angle des pattes (0 = le long du corps, 150 = levées), peur(t), anim, show, layer, into, more(q, b)
function souris(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, res: o.res, into: o.into },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    O = (dx, dy, rx, ry, n = 16) => oval(x + dx * s, y + dy * s, rx * s, ry * s, n);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue
    P({
      ...b,
      pts: strip(
        Array.from({ length: 10 }, (_, k) => q(40 + k * 12, -20 - 26 * Math.sin(k * 0.5))),
        9 * s,
        3 * s,
      ),
      smooth: true,
      fill: "#f0b4c0",
      stock: "none",
      lift: 2,
      pivot: q(40, -20),
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 3 + x) }),
    });
    for (const d of [-1, 1])
      P({ ...b, pts: O(d * 26, -8, 20, 12), smooth: true, fill: "#f0b4c0", lift: 3 });
    P({
      ...b,
      pts: O(0, -74, 54, 70, 18),
      smooth: true,
      fill: "#b4b4c0",
      stock: "coton",
      lift: 4,
      over: (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h * 0.62}" rx="${30 * s}" ry="${36 * s}" fill="#e6e6ee"/>`,
    });
    for (const d of [-1, 1])
      P({
        ...b,
        pts: O(d * 50, -84, 13, 34, 12),
        smooth: true,
        fill: "#9a9aa6",
        stock: "coton",
        lift: 5,
        pivot: q(d * 46, -112),
        flow: true,
        anim: (t) => ({ r: -d * (o.bras ? o.bras(t, d) : 14) }),
      });
    for (const d of [-1, 1])
      P({
        ...b,
        pts: O(d * 46, -206, 32, 34, 14),
        smooth: true,
        fill: "#9a9aa6",
        stock: "coton",
        lift: 3,
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="${18 * s}" fill="#f0b4c0"/>`,
      });
    for (const k of [0, 1])
      P({
        ...b,
        pts: O(0, -160, 58, 52, 18),
        smooth: true,
        fill: "#b4b4c0",
        stock: "coton",
        lift: 6,
        show: (t) => (o.peur && o.peur(t) ? 1 : 0) === k,
        over: (w, h) =>
          (k
            ? `<circle cx="${w * 0.34}" cy="${h * 0.4}" r="${11 * s}" fill="#fff"/><circle cx="${w * 0.66}" cy="${h * 0.4}" r="${11 * s}" fill="#fff"/><circle cx="${w * 0.34}" cy="${h * 0.42}" r="${5 * s}" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.42}" r="${5 * s}" fill="${INK}"/><ellipse cx="${w * 0.5}" cy="${h * 0.84}" rx="${6 * s}" ry="${7 * s}" fill="#7a1f2a"/>`
            : `<circle cx="${w * 0.34}" cy="${h * 0.42}" r="${6.5 * s}" fill="${INK}"/><circle cx="${w * 0.66}" cy="${h * 0.42}" r="${6.5 * s}" fill="${INK}"/><path d="M${w * 0.5 - 9 * s} ${h * 0.8}q${9 * s} ${8 * s} ${18 * s} 0" stroke="${INK}" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`) +
          `<ellipse cx="${w * 0.5}" cy="${h * 0.66}" rx="${9 * s}" ry="${7 * s}" fill="#e2687a"/><path d="M${w * 0.3} ${h * 0.7}h${-28 * s}M${w * 0.3} ${h * 0.76}l${-26 * s} ${9 * s}M${w * 0.7} ${h * 0.7}h${28 * s}M${w * 0.7} ${h * 0.76}l${26 * s} ${9 * s}" stroke="${INK}" stroke-width="${2.5 * s}" stroke-linecap="round"/>`,
      });
    if (o.more) o.more(q, b);
  });
}

// --- Pièces de l'épisode 72 (les neurones) ---
// l'instant où commence une réplique
const lineStart = (id) => SCHED.lines[id].start;
// l'étincelle : le signal qui court. pos(t) → [x, y, échelle] ou null (cachée). o : r, layer, yeux, col, into
function etincelle(pos, o = {}) {
  const r = o.r ?? 34,
    b = { layer: o.layer, jmp: 0, snd: false, into: o.into };
  return group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const p = pos(t);
        return p ? { x: p[0], y: p[1], s: p[2] ?? 1 } : { o: 0 };
      },
    },
    () => {
      lueur(0, 0, r * 3.4, r * 3.4, o.halo || "#fff09a", { ...b, a: 0.85 });
      P({
        ...b,
        pts: starPts(0, 0, r * 1.5, r * 0.62, 8),
        fill: o.col || "#ffe14d",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ r: t * 140, s: 1 + 0.12 * Math.sin(t * 23) }),
      });
      P({
        ...b,
        pts: oval(0, 0, r * 0.72, r * 0.72, 16),
        smooth: true,
        fill: o.coeur || "#fffbe0",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        over: o.yeux
          ? (w, h) =>
              `<circle cx="${w / 2 - r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><circle cx="${w / 2 + r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><path d="M${w / 2 - r * 0.2} ${h / 2 + r * 0.2}q${r * 0.2} ${r * 0.18} ${r * 0.4} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`
          : undefined,
      });
    },
  );
}
// un fil (nerf, axone) : bande de largeur w le long de quelques points de passage
const fil = (pts, w, fill, o = {}) =>
  P({
    jmp: 0,
    stock: "none",
    lift: 2,
    shade: 0,
    ...o,
    pts: strip(o.brut ? pts : curve(pts, 8), w, o.w1 ?? w),
    fill,
  });
// position à la fraction u (0 → 1) d'un trajet lissé
const chemin = (pts, n = 10) => {
  const cl = curve(pts, n);
  return (u) => along(cl, u);
};
// un point d'interrogation (ou autre signe) en papier, qui sursaute en arrivant
function signe(x, y, ch, o = {}) {
  const r = o.r ?? 52;
  return P({
    layer: o.layer,
    pts: oval(x, y, r, r, 18),
    smooth: true,
    fill: o.fill || "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, 40, -14],
    to: o.to || [0, -50, 10],
    snd: o.snd ?? "pop",
    show: o.show,
    flow: true,
    anim:
      o.anim || ((t) => ({ r: 7 * Math.sin(t * 3 + x), y: -6 * Math.abs(Math.sin(t * 2.2 + x)) })),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + r * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${r * 1.25}" fill="${o.ink || "#e0473a"}">${ch}</text>`,
  });
}
// une carte de texte (papier quadrillé), en coordonnées du décor ; pas une étiquette : elle fait partie de l'image
function carte(x, y, text, o = {}) {
  const fs = o.fs ?? 52,
    w = o.w ?? text.length * fs * 0.56 + 70,
    h = o.h ?? fs * 1.7;
  return P({
    layer: o.layer,
    into: o.into,
    pts: rect(x - w / 2, y - h / 2, w, h, x + y, 3),
    fill: o.fill || "#fbf6e6",
    stock: "sugar",
    lift: o.lift ?? 7,
    jmp: 0,
    rot: o.rot ?? -2,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, -50, 8],
    to: o.to,
    snd: o.snd ?? "pop",
    show: o.show,
    flow: o.anim ? true : undefined,
    anim: o.anim,
    res: o.res,
    extra: o.plain ? undefined : dots("p-grid", 0.45),
    over: (W, H) =>
      `<text x="${W / 2}" y="${H / 2 + fs * 0.35}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${o.ink || INK}">${text}</text>`,
  });
}
// une brique de jeu de construction vue de côté ; (x, y) = milieu de sa base, w = largeur, n = nombre de plots.
// o : h, n, rot, lift, layer, into, show, anim, over(W, H) → dessin en plus (un visage…)
function brique(x, y, w, col, o = {}) {
  const h = o.h ?? w * 0.42,
    n = o.n ?? 3,
    b = {
      layer: o.layer,
      into: o.into,
      jmp: o.jmp ?? 0,
      rot: o.rot,
      pivot: [x, y],
      show: o.show,
      anim: o.anim,
    };
  const pw = (w / n) * 0.52,
    ph = h * 0.26;
  for (let k = 0; k < n; k++)
    P({
      ...b,
      pts: rrect(x - w / 2 + (w / n) * (k + 0.5) - pw / 2, y - h - ph + 2, pw, ph + 4, 4, 2),
      fill: col,
      stock: "sugar",
      lift: o.lift ?? 3,
      flow: !!o.anim,
    });
  return P({
    ...b,
    pts: rrect(x - w / 2, y - h, w, h, 6, 3),
    fill: col,
    stock: "sugar",
    lift: o.lift ?? 3,
    flow: !!o.anim,
    extra: (W, H) =>
      `<rect y="${H * 0.72}" width="${W}" height="${H * 0.28}" fill="#000" opacity=".12"/><rect x="${W * 0.06}" y="${H * 0.12}" width="${W * 0.5}" height="${H * 0.12}" rx="4" fill="#fff" opacity=".28"/>` +
      (o.over ? o.over(W, H) : ""),
  });
}
// de petites étoiles de douleur qui jaillissent d'un point à l'instant t0
function aie(x, y, t0, o = {}) {
  const n = o.n ?? 6,
    R = o.R ?? 150;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k - (n - 1) / 2) * (o.ecart ?? 0.5),
      d = R * (0.7 + 0.5 * rnd(k + x));
    P({
      layer: o.layer,
      pts: starPts(x, y, o.r ?? 26, (o.r ?? 26) * 0.42, 4, k),
      fill: k % 2 ? "#ffd84a" : "#e0473a",
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + (o.dur ?? 0.9),
      anim: (t) => {
        const u = lin(t, t0, t0 + (o.dur ?? 0.9)),
          e = EASES.out(u);
        return {
          x: Math.cos(a) * d * e,
          y: Math.sin(a) * d * e + 70 * u * u,
          r: 200 * u,
          s: 1 - 0.5 * u * u,
        };
      },
    });
  }
}
// le cadre de nuages (une idée de Zoé, une comparaison) : il borde l'image, fixe à l'écran
function cadreNuages(layer = "hud", fill = "#fffdf6") {
  for (let i = 0; i < 26; i++) {
    const per = (i / 26) * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer,
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill,
      stock: "coton",
      lift: 5,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
}
// Une coupe franche (dans un même décor ou entre deux plans) doit tomber juste avant une image PAIRE : les papiers sans
// `flow` ne sont replacés qu'une image sur deux, et sinon ceux du plan d'avant restent visibles une image après la coupe.
const coupeNette = (t) => (2 * Math.round(t * 15) - 0.5) / 30;
// un croissant de lune : le disque (cx, cy, r) moins un disque décalé de (dx, dy), de rayon r2
function lunePts(cx, cy, r, dx, dy, r2) {
  const out = [],
    inn = [],
    N = 72;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU,
      x = cx + r * Math.cos(a),
      y = cy + r * Math.sin(a);
    if (Math.hypot(x - cx - dx, y - cy - dy) > r2) out.push([a, x, y]);
  }
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU,
      x = cx + dx + r2 * Math.cos(a),
      y = cy + dy + r2 * Math.sin(a);
    if (Math.hypot(x - cx, y - cy) < r) inn.push([a, x, y]);
  }
  // l'arc extérieur, dans l'ordre, en partant de la fin du trou
  const cut = out.findIndex((p, i) => i > 0 && p[0] - out[i - 1][0] > (TAU / N) * 1.5),
    arc = cut > 0 ? [...out.slice(cut), ...out.slice(0, cut)] : out,
    cutI = inn.findIndex((p, i) => i > 0 && p[0] - inn[i - 1][0] > (TAU / N) * 1.5),
    arcI = cutI > 0 ? [...inn.slice(cutI), ...inn.slice(0, cutI)] : inn;
  return [...arc.map((p) => [p[1], p[2]]), ...arcI.reverse().map((p) => [p[1], p[2]])];
}
// une petite bille à visage (une molécule). col = sa couleur ; o : visage(t) → 0 sourire | 1 bouche ronde | 2 mécontente | 3 endormie,
//     masque (vrai : un loup de voleur sur les yeux), anim, show, layer, into, lift
function bille(x, y, r, col, o = {}) {
  const b = { layer: o.layer, into: o.into, jmp: 0 },
    yeux = (w, h) =>
      (o.masque
        ? `<rect x="${w / 2 - r * 0.62}" y="${h / 2 - r * 0.34}" width="${r * 1.24}" height="${r * 0.44}" rx="${r * 0.2}" fill="#3a3044"/>`
        : "") +
      `<circle cx="${w / 2 - r * 0.3}" cy="${h / 2 - r * 0.12}" r="${r * 0.17}" fill="#fff"/><circle cx="${w / 2 + r * 0.3}" cy="${h / 2 - r * 0.12}" r="${r * 0.17}" fill="#fff"/><circle cx="${w / 2 - r * 0.27}" cy="${h / 2 - r * 0.1}" r="${r * 0.085}" fill="${INK}"/><circle cx="${w / 2 + r * 0.33}" cy="${h / 2 - r * 0.1}" r="${r * 0.085}" fill="${INK}"/>`,
    BOUCHES = [
      (w, h) =>
        `<path d="M${w / 2 - r * 0.22} ${h / 2 + r * 0.3}q${r * 0.22} ${r * 0.18} ${r * 0.44} 0" stroke="${INK}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`,
      (w, h) =>
        `<ellipse cx="${w / 2}" cy="${h / 2 + r * 0.36}" rx="${r * 0.13}" ry="${r * 0.16}" fill="#7a1f2a"/>`,
      (w, h) =>
        `<path d="M${w / 2 - r * 0.22} ${h / 2 + r * 0.42}q${r * 0.22} ${-r * 0.18} ${r * 0.44} 0" stroke="${INK}" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`,
      (w, h) =>
        `<path d="M${w / 2 - r * 0.16} ${h / 2 + r * 0.36}h${r * 0.32}" stroke="${INK}" stroke-width="${r * 0.08}" stroke-linecap="round"/>`,
    ],
    dort = (w, h) =>
      `<path d="M${w / 2 - r * 0.44} ${h / 2 - r * 0.1}q${r * 0.14} ${r * 0.1} ${r * 0.28} 0M${w / 2 + r * 0.16} ${h / 2 - r * 0.1}q${r * 0.14} ${r * 0.1} ${r * 0.28} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    const faces = o.visage ? [0, 1, 2, 3] : [0];
    for (const k of faces)
      P({
        ...b,
        pts: oval(x, y, r, r, 16),
        smooth: true,
        fill: col,
        stock: "sugar",
        lift: o.lift ?? 3,
        show: o.visage ? (t) => o.visage(t) === k : undefined,
        over: (w, h) => (k === 3 ? dort(w, h) : yeux(w, h)) + BOUCHES[k](w, h),
      });
  });
}
// ===== pièces venues de l'épisode 75 (l'éternuement) =====
// le souffle d'un éternuement : des bouffées blanches et des gouttelettes qui partent de (x, y) à l'instant t0.
// dir = angle du jet en degrés (0 = vers la droite, 180 = vers la gauche). o : n, portee, dur, layer, gouttes, s
function souffle(t0, x, y, dir, o = {}) {
  const n = o.n ?? 6,
    D = o.portee ?? 520,
    dur = o.dur ?? 0.8,
    k0 = o.s ?? 1,
    a0 = (dir * Math.PI) / 180;
  for (let k = 0; k < n; k++) {
    const a = a0 + (rnd(k * 3 + 1) - 0.5) * 0.7,
      d = D * (0.5 + 0.6 * rnd(k * 5 + 2)),
      r = (34 + 30 * rnd(k * 7)) * k0;
    P({
      layer: o.layer,
      pts: blob(x, y, r, r * 0.8, 10, k + 2, 0.14),
      smooth: true,
      fill: k % 2 ? "#ffffff" : "#e4f1fb",
      stock: "coton",
      lift: 2,
      jmp: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 + k * 0.015 && t < t0 + dur,
      anim: (t) => {
        const u = EASES.out(lin(t, t0, t0 + dur));
        return {
          x: d * Math.cos(a) * u,
          y: d * Math.sin(a) * u - 30 * u,
          s: 0.3 + 1.3 * u,
          a: 1 - u * u,
        };
      },
    });
  }
  for (let k = 0; k < (o.gouttes ?? 10); k++) {
    const a = a0 + (rnd(k * 11 + 4) - 0.5) * 0.9,
      d = D * (0.9 + 0.8 * rnd(k * 13 + 5));
    P({
      layer: o.layer,
      pts: oval(x, y, 7 * k0, 5 * k0, 8),
      smooth: true,
      fill: "#d7ecfa",
      stock: "none",
      lift: 1,
      jmp: 0,
      rim: false,
      shade: 0,
      pivot: [x, y],
      flow: true,
      show: (t) => t > t0 && t < t0 + dur * 0.9,
      anim: (t) => {
        const u = EASES.out(lin(t, t0, t0 + dur * 0.9));
        return { x: d * Math.cos(a) * u, y: d * Math.sin(a) * u + 90 * u * u, a: 1 - u * u * u };
      },
    });
  }
}
// un grand chiffre du compte à rebours, fixe à l'écran. o : tin, tout, fill
function chiffre(n, o = {}) {
  return P({
    layer: "hud",
    pts: oval(1700, 190, 130, 130, 26),
    smooth: true,
    fill: o.fill || "#e0473a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: o.tin,
    tout: o.tout,
    from: [0, -140, 20],
    snd: "pop-gros",
    over: (w, h) =>
      `<text x="${w / 2}" y="${h * 0.7}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="170" fill="#fff6e0">${n}</text>`,
  });
}
// les bâtons d'un vote, fixes à l'écran : un bâton par instant de `temps`. o : x, y, tout
function batons(temps, o = {}) {
  const x = o.x ?? 150,
    y = o.y ?? 110;
  P({
    layer: "hud",
    pts: rrect(x - 40, y - 30, 120 + temps.length * 46, 170, 22, 3),
    fill: "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
    tin: temps[0] - 0.3,
    tout: o.tout,
    from: [-90, 0, -5],
    extra: dots("p-grid", 0.4),
  });
  temps.forEach((t0, k) =>
    P({
      layer: "hud",
      pts: rrect(x + 20 + k * 46, y, 20, 110, 9, 2),
      fill: k % 2 ? "#2f6f8f" : "#d9486e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      res: 1,
      rot: (k % 2 ? 4 : -5) + (k === 4 ? 60 : 0),
      // o.compte : à cet instant, on recompte les bâtons (ils sautent l'un après l'autre)
      flow: o.compte !== undefined,
      anim:
        o.compte !== undefined
          ? (t) => ({ y: -34 * Math.max(0, wob(t, o.compte + k * 0.2, 4, 8)) })
          : undefined,
      tin: t0,
      tout: o.tout,
      from: [0, -60, 20],
      snd: "pop",
    }),
  );
}
// le message qui court le long d'un trajet (une ligne brisée), de t0 à t1 : l'étincelle de l'épisode 72. o : r
function signal(trajet, t0, t1, o = {}) {
  return etincelle((t) => {
    if (t < t0 || t > t1) return null;
    const p = along(trajet, lin(t, t0, t1));
    return [p[0], p[1], 1];
  }, o);
}
