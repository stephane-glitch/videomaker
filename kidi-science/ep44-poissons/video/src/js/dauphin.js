/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor E : la mer, vue en coupe. Le dauphin n'est pas un poisson : il a des poumons. Il remonte à la surface et respire
//           par un trou sur la tête, l'évent.

// un dauphin de profil, tourné vers la DROITE ; (x, y) = milieu du corps
// o : s, anim, lungs(t) → 0..1 : on voit ses poumons, hole(t) → 0..1 : l'évent s'ouvre, layer
function dauphin(x, y, o = {}) {
  const s = o.s ?? 1,
    base = { layer: o.layer, jmp: 0 },
    q = (dx, dy) => [x + dx * s, y + dy * s],
    GRIS = "#6f8fb0",
    FONCE = "#57779a";
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // la queue (elle bat de haut en bas, pas de gauche à droite comme celle des poissons)
    P({
      ...base,
      pts: [q(-262, 18), q(-372, -66), q(-338, 16), q(-372, 96)],
      smooth: true,
      fill: FONCE,
      stock: "sugar",
      lift: 2,
      pivot: q(-262, 18),
      flow: true,
      anim: (t) => ({ r: 16 * Math.sin(t * 5.2) }),
    });
    // l'aileron du dos
    P({
      ...base,
      pts: [q(-40, -84), q(-104, -190), q(-76, -120), q(36, -86)],
      smooth: true,
      fill: FONCE,
      stock: "sugar",
      lift: 1,
    });
    // le corps
    P({
      ...base,
      pts: [
        q(-272, 8),
        q(-150, -52),
        q(0, -92),
        q(150, -84),
        q(236, -56),
        q(276, -22),
        q(356, 2),
        q(280, 26),
        q(200, 54),
        q(50, 82),
        q(-120, 52),
        q(-272, 30),
      ],
      smooth: true,
      fill: GRIS,
      stock: "sugar",
      lift: 4,
      res: 1.5,
      over: (w, h) =>
        `<ellipse cx="${w * 0.58}" cy="${h * 0.86}" rx="${w * 0.3}" ry="${h * 0.2}" fill="#e6eef5"/>` +
        // l'œil et le sourire
        `<circle cx="${w * 0.8}" cy="${h * 0.42}" r="${9 * s}" fill="${INK}"/><circle cx="${w * 0.803}" cy="${h * 0.4}" r="${3 * s}" fill="#fff"/>` +
        `<path d="M${w * 0.84} ${h * 0.6}q${w * 0.07} ${h * 0.05} ${w * 0.13} ${-h * 0.03}" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`,
    });
    // ses poumons (on les voit par transparence)
    // le tuyau qui va de l'évent aux poumons
    P({
      ...base,
      pts: curveStrip([q(188, -60), q(170, -34), q(120, -14), q(80, -8)], 16 * s),
      fill: "#e07f78",
      stock: "sugar",
      lift: 0,
      show: (t) => o.lungs && o.lungs(t) > 0.5,
    });
    [0, 1].forEach((k) =>
      P({
        ...base,
        pts: [
          q(100, -30 + k * 26),
          q(30, -40 + k * 30),
          q(-50, -22 + k * 26),
          q(-74, 6 + k * 18),
          q(-20, 22 + k * 16),
          q(60, 16 + k * 16),
          q(104, -4 + k * 22),
        ],
        smooth: true,
        fill: k ? "#f6a5a0" : "#ee918b",
        stock: "sugar",
        lift: 1,
        pivot: q(100, -10),
        flow: true,
        show: (t) => o.lungs && o.lungs(t) > 0.01,
        anim: (t) => ({
          s: EASES.back(o.lungs ? o.lungs(t) : 0) * (1 + 0.1 * (o.breath ? o.breath(t) : 0)),
        }),
      }),
    );
    // la nageoire du côté
    P({
      ...base,
      pts: [q(100, 50), q(40, 150), q(86, 120), q(160, 62)],
      smooth: true,
      fill: FONCE,
      stock: "sugar",
      lift: 5,
      pivot: q(120, 54),
      flow: true,
      anim: (t) => ({ r: 8 * Math.sin(t * 3) }),
    });
    // l'évent, sur le dessus de la tête
    P({
      ...base,
      pts: oval(x + 196 * s, y - 63 * s, 17 * s, 7 * s, 12),
      smooth: true,
      fill: "#2a3a4c",
      lift: 0,
      pivot: q(196, -63),
      rot: 16,
      flow: true,
      anim: (t) => ({
        sx: 0.55 + 0.5 * (o.hole ? o.hole(t) : 0),
        sy: 0.6 + 0.6 * (o.hole ? o.hole(t) : 0),
      }),
    });
  });
}
{
  const S = set("E", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 3],
  ]);
  const E0 = T("e"),
    tDauphins = cue("e-1", "dauphins"),
    E2 = cue("e-2") - 0.25,
    tPoissons = cue("e-2", "poissons"),
    tPoumons = cue("e-2", "poumons"),
    tRemontent = cue("e-2", "remontent"),
    tSurface = cue("e-2", "surface"),
    tTrou = cue("e-2", "trou"),
    tEvent = cue("e-2", "évent"),
    Z0 = T("z");
  const SEA = 400; // la surface
  const DS = 1.15;
  // le trajet du dauphin : il arrive par la gauche, nage, remonte, respire à la surface
  const dx = (t) =>
      lerp(-500, 760, EASES.out(lin(t, E0 - 0.2, E0 + 1.6))) +
      200 * E(t, tRemontent - 0.3, tSurface + 0.2) +
      16 * Math.sin(t * 0.9),
    dy = (t) =>
      lerp(720, SEA + 62, E(t, tRemontent - 0.3, tSurface + 0.1)) +
      10 * Math.sin(t * 1.7) * (1 - 0.6 * E(t, tRemontent, tSurface)),
    dr = (t) =>
      -26 * Math.sin(lin(t, tRemontent - 0.3, tSurface + 0.3) * Math.PI) + 3 * Math.sin(t * 1.3);
  const tPschitt = tTrou + 0.15,
    breath = (t) => (t > tPschitt + 0.5 ? Math.sin((t - tPschitt - 0.5) * 3) ** 2 : 0);
  const HX = 760 + 200 + 196 * DS,
    HY = SEA + 62 - 66 * DS; // l'évent quand le dauphin est à la surface
  S.ones = (t) => t > tPschitt - 0.1 && t < tPschitt + 0.9;
  sfx(E0 + 0.1, "bulles", 0.4);
  sfx(tPoissons + 0.2, "pop", 0.4);
  sfx(tPoumons, "gonfle", 0.3);
  sfx(tSurface, "plouf", 0.35);
  sfx(tPschitt, "souffle", 0.6);
  S.cam = camKeys([
    [E0, { x: 900, y: 600, z: 1.0 }, "hold"],
    [E2, { x: 880, y: 640, z: 1.2 }, "lin"],
    [tPoumons - 0.3, { x: 860, y: 680, z: 1.3 }, "lin"],
    [tPoumons + 0.3, { x: 840, y: 710, z: 1.9 }],
    [tRemontent - 0.4, { x: 846, y: 706, z: 2.0 }, "lin"],
    [tSurface, { x: 1000, y: 470, z: 1.2 }],
    [tTrou - 0.3, { x: 1010, y: 460, z: 1.26 }, "lin"],
    [tTrou + 0.25, { x: HX - 30, y: HY - 60, z: 2.2 }],
    [tEvent + 0.6, { x: HX - 36, y: HY - 70, z: 2.35 }, "lin"],
    [Z0, { x: 1040, y: 440, z: 1.5 }],
  ]);
  // --- le ciel, la mer ---
  P({
    layer: "board",
    pts: rect(-600, -700, 3400, 1300),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  P({
    layer: "board",
    pts: oval(1540, 90, 110, 110, 24),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    flow: true,
    anim: (t) => ({ s: 1 + 0.04 * Math.sin(t * 2), r: t * 6 }),
  });
  cloud(300, 120, 380, { layer: "board" });
  cloud(1050, 40, 300, { layer: "board" });
  P({
    pts: rect(-600, SEA + 10, 3400, 1500),
    fill: EAUC,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
  });
  mer(SEA + 14, { fill: "#5aa5de", lift: 0, speed: -30, amp: 12 });
  for (let i = 0; i < 6; i++)
    P({
      pts: blob(100 + i * 330, 620 + ((i * 431) % 380), 260 + (i % 3) * 50, 110, 10, i + 5, 0.2),
      smooth: true,
      fill: i % 2 ? "#5aa5de" : "#2f7fc4",
      alpha: 0.5,
      lift: 0,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ x: 30 * Math.sin(t * 0.5 + i), y: 16 * Math.cos(t * 0.4 + i * 2) }),
    });
  // un petit banc de poissons, au fond
  [0, 1, 2].forEach((k) =>
    poisson(1560 + k * 170, 850 + (k % 2) * 80, {
      s: 0.8,
      fill: ["#f2b134", "#f2812e", "#d9486e"][k],
      anim: (t) => ({
        x: -((t - E0) * 46) + 12 * Math.sin(t * 2 + k),
        y: 8 * Math.sin(t * 2.4 + k),
        sx: -1,
      }),
    }),
  );
  // « ce ne sont pas des poissons ! »
  verdict(1640, 720, false, {
    r: 60,
    tin: tPoissons + 0.2,
    tout: tPoumons - 0.1,
    jmp: 0,
    anim: (t) => ({ x: -((t - E0) * 46) + 100 }),
  });
  // --- le dauphin ---
  dauphin(0, 0, {
    s: DS,
    anim: (t) => ({ x: dx(t), y: dy(t), r: dr(t) }),
    lungs: (t) => lin(t, tPoumons - 0.3, tPoumons + 0.05),
    breath,
    hole: (t) => E(t, tPschitt - 0.15, tPschitt + 0.1),
  });
  // le souffle : il vide ses poumons d'un coup (pschitt !), puis il reprend de l'air
  eclabousse(tPschitt, HX, HY - 6, 12, { seed: 2, spread: 0.9, v: 560, r: 8, fill: "#e8f6ff" });
  eclabousse(tPschitt + 0.12, HX, HY - 6, 8, {
    seed: 9,
    spread: 0.7,
    v: 420,
    r: 6,
    fill: "#fbfdff",
  });
  for (let i = 0; i < 6; i++)
    P({
      pts: o2pts(15),
      smooth: true,
      fill: O2,
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t > tPschitt + 0.7,
      anim: (t) => {
        const u = ((((t - tPschitt) * 0.8 + i / 6) % 1) + 1) % 1,
          a = -Math.PI / 2 + (i - 2.5) * 0.36;
        return {
          x: HX + Math.cos(a) * 230 * (1 - u) ** 1.4 + dx(t) - 960,
          y: HY - 10 + Math.sin(a) * 230 * (1 - u) ** 1.4,
          s: 0.5 + 0.6 * (1 - u),
          a: Math.min(1, u * 6),
        };
      },
      over: o2over,
    });
  // la mer, devant : la surface qui clapote
  mer(SEA + 40, {
    layer: "front",
    fill: "#3f8fcf",
    alpha: 0.55,
    lift: 0,
    speed: 50,
    amp: 10,
    bas: SEA + 130,
  });
  eclabousse(tSurface - 0.05, 1000, SEA + 10, 10, { seed: 5, v: 420 });
  bubbles(200, 520, 260, 420, 5, { r: 10, speed: 70, fill: "#e8f6ff", jmp: 0 });
  P({
    pts: band(-600, 3000, 1010, 1700, 6, 12, 70),
    fill: "#e8c880",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  label(110, 930, "pas un poisson : il a des poumons, comme toi", {
    tin: tPoumons + 0.1,
    tout: tRemontent + 0.2,
    fs: 52,
  });
  label(110, 930, "l'évent : son nez, sur le dessus de la tête", {
    tin: tEvent - 0.1,
    tout: Z0 - 0.2,
    fs: 52,
  });
}
