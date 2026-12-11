/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : la Terre. Elle aussi attire : quand on saute, on retombe. Pour lui échapper, une fusée doit foncer
//           à 40 000 kilomètres à l'heure.
{
  const S = set("E", [
    ["sky", 0],
    ["world", 1],
  ]);
  const E0 = cue("b-2") - 0.25,
    tTerre = cue("b-2", "Terre"),
    tAttire = cue("b-2", "t'attire"),
    tSautes = cue("b-2", "sautes"),
    tRetombes = cue("b-2", "retombes"),
    tEchapper = cue("b-2", "échapper"),
    tFusee = cue("b-2", "fusée"),
    tFoncer = cue("b-2", "foncer"),
    tVite = cue("b-2", "vite"),
    E1 = cue("b-3") - 0.25;
  const CX = 960,
    CY = 1560,
    R = 800,
    SOL = CY - R, // le haut de la Terre
    FX = 1330,
    FSOL = CY - Math.sqrt(R * R - (FX - CX) ** 2);
  // le saut : il monte, il retombe (deux fois)
  const saut = (t) => {
    const u1 = lin(t, tSautes - 0.25, tRetombes + 0.1),
      u2 = lin(t, tRetombes + 0.35, tRetombes + 1.0);
    return 250 * Math.sin(u1 * Math.PI) + 110 * Math.sin(u2 * Math.PI);
  };
  const tDecolle = tFusee - 0.2,
    monte = (t) => 1500 * EASES.in(lin(t, tDecolle, E1 + 0.2));
  sfx(tSautes - 0.25, "whoosh", 0.25);
  sfx(tRetombes + 0.1, "pop-gros", 0.35);
  sfx(tDecolle, "feu", 0.45);
  sfx(tFoncer, "compteur", 0.3);
  sfx(tVite, "whoosh", 0.35);
  S.cam = camKeys([
    [E0, { x: 960, y: 520, z: 1.05 }, "hold"],
    [tAttire, { x: 960, y: 530, z: 1.12 }, "lin"],
    [tSautes - 0.4, { x: 900, y: 470, z: 1.22 }],
    [tRetombes + 0.9, { x: 896, y: 474, z: 1.28 }, "lin"],
    [tFusee - 0.2, { x: 1260, y: 600, z: 1.35 }],
    [tFoncer, { x: 1270, y: 560, z: 1.3 }, "lin"],
    [E1, { x: 1300, y: 300, z: 1.05 }, "in"],
  ]);
  cielEtoile("sky", { n: 60 });
  terre(CX, CY, R, { seed: 3 });
  // --- l'enfant qui saute ---
  P({
    pts: oval(880, SOL + 14, 70, 16, 12),
    smooth: true,
    fill: "#0a0d1e",
    alpha: 0.35,
    lift: 0,
    jmp: 0,
    pivot: [880, SOL + 14],
    flow: true,
    anim: (t) => ({ s: 1 - 0.5 * (saut(t) / 250) }),
  });
  personnage(880, SOL - 216, {
    s: 0.8,
    suit: "#d9486e",
    pants: "#2f4a7a",
    coiffe: "couettes",
    hair: "#5a3a26",
    anim: (t) => ({ y: -saut(t), sy: 1 - 0.1 * Math.max(0, wob(t, tRetombes + 0.1, 3, 6)) }),
    pose: (t) => {
      const h = saut(t) / 250;
      return {
        aL: 16 + 110 * h,
        aR: 16 + 110 * h,
        lL: 10 * h,
        lR: -10 * h,
        mouth: h > 0.2 ? 1 : 0,
        eyes: h > 0.5 ? 2 : 0,
      };
    },
  });
  // la flèche : la Terre la tire vers le bas
  force(1040, SOL - 330, 180, 90, "#fbf8f0", {
    w: 44,
    tin: tAttire - 0.2,
    tout: tEchapper - 0.3,
    anim: (t) => ({ y: 14 * Math.sin(t * 7) }),
  });
  // --- la fusée ---
  P({
    pts: rect(FX - 70, FSOL - 14, 140, 26),
    fill: "#8a8f98",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    rot: 25,
  });
  fusee(FX, FSOL - 104, {
    s: 1,
    feu: (t) => (t < tDecolle ? 0 : 0.6 + 0.8 * E(t, tDecolle, tDecolle + 0.5)),
    anim: (t) => ({
      y: -monte(t),
      x: t > tDecolle ? 3 * Math.sin(t * 50) : 0,
      r: 4 * lin(t, tDecolle, E1),
    }),
  });
  // la fumée du décollage
  for (let i = 0; i < 8; i++)
    P({
      pts: blob(0, 0, 60, 46, 9, i, 0.2),
      smooth: true,
      fill: "#e8edf4",
      lift: 1,
      jmp: 0,
      flow: true,
      show: (t) => t > tDecolle,
      anim: (t) => {
        const u = lin(t, tDecolle + i * 0.06, tDecolle + 1.5 + i * 0.06);
        return {
          x: FX + (i - 3.5) * 60 * u,
          y: FSOL - 10 - 30 * u * (i % 3),
          s: 0.3 + 1.3 * u,
          a: 0.9 * (1 - u),
        };
      },
    });
  // le compteur de vitesse (posé sur l'écran)
  const g = { tin: tFoncer - 0.2, tout: E1 - 0.05, from: [-60, -60, -6] };
  P({
    layer: "fixed",
    res: 1,
    pts: rect(110, 60, 640, 190, 3, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    snd: false,
    ...g,
    over: (w, h) =>
      `<text x="${w - 28}" y="${h * 0.62}" text-anchor="end" font-family="Fredoka" font-weight="700" font-size="50" fill="#fbf8f0">km/h</text>`,
  });
  compteur(
    140,
    100,
    5,
    (t) => Math.round((40000 * EASES.out(lin(t, tFoncer - 0.2, tVite))) / 500) * 500,
    { layer: "fixed", h: 110, w: 72, sep: 14, pad: false, g, jmp: 0 },
  );
  label(110, 930, "la Terre t'attire : tu retombes", {
    tin: tRetombes - 0.2,
    tout: tEchapper - 0.1,
    fs: 56,
  });
  label(110, 930, "pour quitter la Terre : 40 000 kilomètres à l'heure", {
    tin: tFoncer + 0.3,
    tout: E1 - 0.2,
    fs: 50,
  });
}
