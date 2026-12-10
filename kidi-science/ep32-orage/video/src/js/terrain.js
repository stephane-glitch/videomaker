/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Le paysage de l'épisode, commun au décor de jour et au décor de nuit : collines, champ, étang, maison, arbre.
// Le sol est à y = 640 ; 1 km de hauteur = 150 px (le nuage d'orage monte jusqu'à y = −900).
const SOL = 640,
  KM = 150;
const PAL = {
  jour: {
    sky: "#bfe3f5",
    far: "#9fd0ae",
    mid: "#7dbd86",
    field: "#e2d577",
    stripe: "#cdbd55",
    lake: "#5fb0e0",
    path: "#e9d9a8",
  },
  nuit: {
    sky: "#1b2340",
    far: "#27405a",
    mid: "#1f3a4a",
    field: "#2c4a4f",
    stripe: "#24403f",
    lake: "#2a4a7a",
    path: "#4a5a66",
  },
};
function terrain(night, o = {}) {
  const c = night ? PAL.nuit : PAL.jour;
  // les collines du fond
  P({
    layer: "far",
    pts: [
      [-900, 700],
      [-900, 560],
      [-500, 470],
      [-100, 540],
      [300, 450],
      [700, 530],
      [1150, 440],
      [1600, 520],
      [2100, 450],
      [2500, 530],
      [2820, 480],
      [2820, 700],
    ],
    smooth: true,
    fill: c.far,
    stock: "sugar",
    torn: 2,
    deckle: false,
    lift: 5,
    jmp: 0.15,
  });
  P({
    layer: "far",
    pts: [
      [-900, 760],
      [-900, 640],
      [-400, 560],
      [100, 620],
      [600, 550],
      [1000, 610],
      [1500, 560],
      [2000, 620],
      [2820, 570],
      [2820, 760],
    ],
    smooth: true,
    fill: c.mid,
    stock: "sugar",
    torn: 1,
    deckle: false,
    lift: 6,
    jmp: 0.2,
  });
  // le champ
  P({
    pts: band(-900, 2820, SOL, 1500, 11, 8, 110),
    fill: c.field,
    stock: "sugar",
    torn: 1,
    dw: 8,
    deckle: !night,
    lift: 8,
    jmp: 0.2,
    extra: (w, h) =>
      Array.from(
        { length: 14 },
        (_, i) =>
          `<path d="M0 ${40 + i * 34 + i * i * 1.6}q${w / 4} ${-10 - i} ${w / 2} 0t${w / 2} 0" stroke="${c.stripe}" stroke-width="${5 + i * 0.6}" fill="none"/>`,
      ).join(""),
  });
  // l'étang
  P({
    pts: blob(520, 800, 330, 74, 22, 5, 0.06),
    smooth: true,
    fill: c.lake,
    stock: "sugar",
    lift: 2,
    jmp: 0.3,
    over: (w, h) =>
      `<path d="M${w * 0.2} ${h * 0.4}h${w * 0.22}M${w * 0.5} ${h * 0.62}h${w * 0.3}" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`,
  });
  // les roseaux
  [250, 290, 800, 836].forEach((x, i) =>
    P({
      pts: rect(x, 716 + (i % 2) * 10, 9, 84, i, 1),
      fill: night ? "#1f4a45" : "#5a8f4e",
      lift: 3,
      pivot: [x + 4, 800],
      flow: true,
      jmp: 0.6,
      anim: (t) => ({ r: (night ? 7 : 3) * Math.sin(t * (night ? 3.1 : 1.6) + i) }),
    }),
  );
  // le chemin, la maison, l'arbre
  P({
    pts: [
      [1420, 760],
      [1500, 760],
      [1700, 1120],
      [1380, 1120],
    ],
    smooth: false,
    fill: c.path,
    stock: "kraft",
    lift: 2,
    jmp: 0.2,
  });
  const house = maison(1500, 762, { s: 1.05, night });
  const tree = arbre(1120, 770, { s: 1.15, night, wind: night ? 2.6 : 1, anim: o.treeAnim });
  // la barrière
  for (let i = 0; i < 6; i++)
    P({
      pts: rect(1690 + i * 62, 700, 16, 84, i, 2),
      fill: night ? "#6b6d85" : "#fbf8f0",
      lift: 4,
      jmp: 0.6,
    });
  P({
    pts: rect(1680, 724, 360, 14, 3, 2),
    fill: night ? "#6b6d85" : "#fbf8f0",
    lift: 5,
    jmp: 0.6,
  });
  return { house, tree };
}
