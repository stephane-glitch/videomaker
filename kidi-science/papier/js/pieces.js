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
