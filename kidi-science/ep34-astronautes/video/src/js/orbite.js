/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor O : la station au-dessus de la Terre, vue de près. 400 km d'altitude, la gravité presque aussi forte qu'au sol,
// l'astronaute qui flotte quand même (dans une loupe)… puis la station « tombe » et la Terre défile dessous.
{
  const S = set("O", [
    ["sky", 0],
    ["world", 1],
  ]);
  const B0 = T("b"),
    tMaison = cue("b-1", "maison"),
    tQuatre = cue("b-1", "quatre"),
    tTetes = cue("b-1", "têtes"),
    tSurprise = cue("b-1", "surprise"),
    tGrav = cue("b-1", "gravité"),
    tPresque = cue("b-1", "presque"),
    tQuoi = cue("b-2"),
    tFlotte = cue("b-2", "flotte"),
    tParce = cue("b-3"),
    tTombe = cue("b-3", "tombe"),
    tTemps = cue("b-3", "temps"),
    tMais = cue("b-3", "mais");
  const EC = [960, 3500],
    R = 2700;
  const ST = [1080, 330];
  const GRAV = "#d9486e";
  const fall = (t) => E(t, tTombe - 0.05, tTombe + 0.45);
  const spin = (t) => -((t - B0) * 0.45 + 34 * EASES.in(lin(t, tTombe - 0.2, tMais + 0.6)));
  S.ones = (t) => t > tTombe - 0.3 && t < tTombe + 0.6;
  S.jump = jumpAt([[tSurprise, 0.4]]);
  sfx(tTombe, "souffle", 0.5);
  sfx(tQuoi + 0.1, "pop", 0.4);
  S.cam = camKeys([
    [B0, { x: ST[0] - 60, y: ST[1] + 210, z: 1.4 }],
    [tQuatre - 0.2, { x: ST[0] - 30, y: ST[1] + 190, z: 1.32 }, "lin"],
    [tQuatre + 0.7, { x: 960, y: 540, z: 1.0 }],
    [tSurprise, { x: 965, y: 540, z: 1.03 }, "lin"],
    [tGrav + 0.5, { x: 900, y: 560, z: 1.12 }],
    [tQuoi, { x: 900, y: 556, z: 1.16 }, "lin"],
    [tQuoi + 0.6, { x: 760, y: 420, z: 1.42 }],
    [tParce, { x: 770, y: 415, z: 1.5 }, "lin"],
    [tTombe + 0.4, { x: 1000, y: 590, z: 1.06 }],
    [tMais + 0.3, { x: 1010, y: 600, z: 1.0 }, "lin"],
  ]);
  cielEtoile("sky", { n: 80 });
  // --- la Terre, vue de si près qu'on n'en voit que le dos rond ; elle tourne doucement sous la station ---
  const arc = (r, a0, a1, st = 2) => {
    const p = [];
    for (let a = a0; a <= a1 + 0.01; a += st)
      p.push([
        EC[0] + Math.cos((a * Math.PI) / 180) * r,
        EC[1] + Math.sin((a * Math.PI) / 180) * r,
      ]);
    return p;
  };
  const cap = (r) => arc(r, -150, -30).concat(arc(r - 760, -150, -30).reverse());
  const pol = (a, d) => [
    EC[0] + Math.cos((a * Math.PI) / 180) * (R - d),
    EC[1] + Math.sin((a * Math.PI) / 180) * (R - d),
  ];
  let land = "";
  for (let i = 0; i < 16; i++) {
    const c = pol(-148 + i * 7.6 + rnd(i) * 3, 110 + rnd(i * 3 + 1) * 380);
    land += `<path d="${smoothD(blob(c[0], c[1], 130 + rnd(i + 5) * 170, 60 + rnd(i + 9) * 90, 10, i + 2, 0.3))}" fill="${i % 3 ? "#5fb36a" : "#8cc56a"}"/>`;
  }
  for (let i = 0; i < 12; i++) {
    const c = pol(-146 + i * 10 + rnd(i + 30) * 4, 60 + rnd(i * 7 + 3) * 420);
    land += `<path d="${smoothD(blob(c[0], c[1], 170, 34, 9, i + 20, 0.3))}" fill="#fff" opacity=".85"/>`;
  }
  group({ pivot: EC, flow: true, anim: (t) => ({ r: spin(t) }) }, () => {
    P({ pts: cap(R + 34), fill: "#8fd3ff", alpha: 0.3, lift: 0, jmp: 0, res: 0.6 });
    P({ pts: cap(R), fill: "#2f7fc4", stock: "sugar", lift: 0, jmp: 0, res: 1, art: land });
    // une maison et son arbre, tout petits : « nos têtes » sont là
    const h = pol(-88.3, 0);
    group({ pivot: h, anim: () => ({ r: 1.7 }) }, () => {
      maison(h[0], h[1] + 6, { s: 0.3, jmp: 0 });
      arbre(h[0] + 120, h[1] + 8, { s: 0.3, jmp: 0 });
    });
  });
  // --- la station ---
  station(ST[0], ST[1], {
    s: 0.55,
    anim: (t) => {
      const f = fall(t);
      return {
        x: 14 * Math.sin(t * 0.5) + 60 * f,
        y:
          8 * Math.sin(t * 0.8) -
          26 * E(t, tTombe - 0.3, tTombe - 0.05) * (1 - f) +
          150 * f +
          10 * Math.sin(t * 9) * f * (1 - lin(t, tTombe + 0.4, tTombe + 1.2)),
        r: -4 + 2 * Math.sin(t * 0.4) + 16 * f,
      };
    },
  });
  // traits de vitesse au-dessus de la station quand elle tombe
  for (let i = 0; i < 5; i++)
    P({
      pts: rrect(ST[0] - 170 + i * 80, ST[1] - 140 - (i % 2) * 40, 12, 120 + (i % 3) * 40, 6),
      fill: "#ffffff",
      alpha: 0.7,
      lift: 0,
      jmp: 0,
      rot: 18,
      flow: true,
      anim: (t) => {
        const u = ((t - tTombe) * 2.2 + i * 0.23) % 1;
        if (t < tTombe || t > tMais + 0.6) return { o: 0 };
        return { x: 60 - u * 70, y: 150 - u * 200, a: Math.sin(u * Math.PI) };
      },
    });
  // --- 400 km : la double flèche entre le sol et la station ---
  const AXX = ST[0] - 150;
  for (const d of [-1, 1])
    P({
      pts: arrowPts(AXX, 560, 190, d * 90, 20),
      fill: "#fbf8f0",
      stock: "fine",
      lift: 5,
      jmp: 0,
      tin: tQuatre + 0.15 + (d + 1) * 0.04,
      tout: tSurprise + 0.1,
      to: [0, d * 60, 0],
      from: [0, -d * 80, 0],
      snd: d < 0 ? "whoosh" : false,
    });
  // --- la gravité : presque aussi forte là-haut qu'au sol ---
  const poids = (x, y, len, txt, tin, tout = tParce - 0.1) => {
    P({
      pts: arrowPts(x, y, len, 90, 46),
      fill: GRAV,
      stock: "sugar",
      lift: 7,
      jmp: 0.4,
      tin,
      tout,
      to: [0, 70, 6],
      from: [0, -90, -8],
      snd: "pop",
      flow: true,
      anim: (t) => ({ y: 7 * Math.sin(t * 4 + x) }),
    });
    P({
      pts: oval(x, y - 62, 84, 62, 20),
      smooth: true,
      fill: "#fbf8f0",
      stock: "fine",
      lift: 9,
      jmp: 0.4,
      tin: tin + 0.1,
      tout: tout + 0.05,
      to: [0, 70, -6],
      from: [0, -90, 8],
      snd: false,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 17}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${GRAV}">${txt}</text>`,
    });
  };
  poids(640, 600, 170, "100 %", tGrav + 0.1, tQuoi + 0.05);
  poids(ST[0] + 300, 300, 153, "90 %", tPresque + 0.15);
  // --- la loupe : dans la station, pourtant, tout flotte ---
  const LX = 500,
    LY = 380,
    LR = 236;
  const lo = { tin: tQuoi + 0.1, tout: tParce + 0.15, jmp: 0 };
  P({
    ...lo,
    pts: curveStrip(
      [
        [LX + LR - 20, LY - 40],
        [ST[0] - 200, ST[1] - 30],
        [ST[0] - 60, ST[1]],
      ],
      7,
    ),
    fill: "#fbf8f0",
    lift: 2,
    snd: false,
  });
  P({
    ...lo,
    pts: oval(LX, LY, LR + 22, LR + 22, 30),
    smooth: true,
    fill: "#fbf8f0",
    stock: "sugar",
    lift: 10,
    snd: "pop",
  });
  const lb = clipbox(LX - LR, LY - LR, 2 * LR, 2 * LR, "world", true);
  P({
    ...lo,
    into: lb,
    pts: rect(LX - LR, LY - LR, 2 * LR, 2 * LR),
    fill: "#e6eaf0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    snd: false,
    extra: (w, h) =>
      `<path d="M0 ${h * 0.3}H${w}M0 ${h * 0.72}H${w}M${w * 0.3} 0V${h}M${w * 0.74} 0V${h}" stroke="#cbd2dd" stroke-width="5"/><rect x="${w * 0.08}" y="${h * 0.78}" width="${w * 0.3}" height="16" rx="8" fill="#2f5bd3"/>`,
  });
  astronaute(LX - 10, LY + 20, {
    into: lb,
    s: 0.72,
    coiffe: "queue",
    show: (t) => t > tQuoi + 0.16 && t < tParce + 0.15,
    anim: (t) => ({
      r: 150 + (t - tQuoi) * 26,
      x: 16 * Math.sin(t * 0.9),
      y: 12 * Math.sin(t * 1.3),
    }),
    pose: (t) => ({
      aL: 60 + 20 * Math.sin(t * 1.4),
      aR: 70 + 20 * Math.sin(t * 1.1 + 1),
      lL: -16 + 8 * Math.sin(t * 1.2),
      lR: 14 + 8 * Math.sin(t * 1.5),
      mouth: 0,
    }),
  });
  P({
    ...lo,
    into: lb,
    snd: false,
    pts: curveStrip(
      [
        [LX + 100, LY - 130],
        [LX + 126, LY - 104],
        [LX + 164, LY - 100],
        [LX + 194, LY - 124],
      ],
      22,
      5,
    ),
    smooth: true,
    fill: "#f6d04a",
    stock: "sugar",
    lift: 5,
    flow: true,
    anim: (t) => ({ r: -(t - tQuoi) * 50, y: 14 * Math.sin(t * 1.1) }),
  });
  letters("???", 1250, 700, {
    layer: "fixed",
    size: 130,
    tin: tFlotte - 0.1,
    tout: tParce,
    to: [0, -80, 12],
    dt: 0.09,
    jmp: 0,
  });
  label(1130, 520, "400 km", { tin: tQuatre + 0.35, tout: tSurprise, fs: 64, rot: -3 });
  label(560, 930, "Elle tombe… sans jamais toucher le sol", {
    tin: tTemps - 0.6,
    tout: tMais + 0.25,
    fs: 52,
  });
}
