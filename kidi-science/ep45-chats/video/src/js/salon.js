/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor A : le salon, le soir. Le chat dort sur son coussin et ronronne : on dirait qu'il a avalé un petit moteur !
//           On y revient quand Zoé demande s'il est content, et à la fin : il surveille une file de fourmis.
const POIL = "#5d6b80",
  POIL2 = "#526078",
  MUR = "#eccfa6";
// une roue dentée (pour le petit moteur)
function rouePts(cx, cy, r1, r2, n) {
  const pts = [];
  for (let i = 0; i < n * 4; i++) {
    const a = (i / (n * 4)) * TAU,
      r = i % 4 < 2 ? r1 : r2;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}
// un cœur
const coeurPts = (x, y, r) => {
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    pts.push([
      x + r * 0.0625 * 16 * Math.sin(a) ** 3,
      y -
        r *
          0.0625 *
          (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)),
    ]);
  }
  return pts;
};
{
  const S = set("A", [
    ["board", 0.9],
    ["world", 1],
    ["front", 1.14, 2.6],
  ]);
  const tEcoute = cue("a-1", "écoute"),
    tDirait = cue("a-1", "dirait"),
    tAvale = cue("a-1", "avalé"),
    tMoteur = cue("a-1", "moteur"),
    tDis = cue("a-1", "Dis"),
    G0 = T("g"),
    B0 = T("b"),
    tPas = cue("b-1", "moteur"),
    tGorge = cue("b-1", "ronron") - 0.3,
    C0 = T("c"),
    tContent = cue("c-1", "content"),
    tSouvent = cue("c-2", "Souvent"),
    tSeulement = cue("c-2", "seulement"),
    tVeto = cue("c-2", "Un") - 0.3,
    ZA = cue("z-1", "regarde") - 0.35,
    tChatZ = cue("z-1", "chat"),
    tFourmis = cue("z-1", "fourmis"),
    tDisZ = cue("z-1", "Dis"),
    Z2 = cue("z-2"),
    tProch = cue("z-2", "prochaine"),
    END = SCHED.total;
  const CX = 1000,
    CY = 668,
    CS = 1.2,
    MX = CX + 60 * CS, // le ventre du chat
    MY = CY - 104 * CS;
  const ronronne = (t) => t < tVeto + 0.5; // à la fin, il est réveillé : il guette les fourmis
  const base = camKeys([
    [0, { x: 900, y: 500, z: 1.5 }],
    [tEcoute, { x: 890, y: 500, z: 1.62 }, "lin"],
    [tDirait, { x: 880, y: 500, z: 1.7 }, "lin"],
    [tAvale + 0.2, { x: MX, y: MY, z: 2.3 }],
    [tDis, { x: MX - 6, y: MY, z: 2.45 }, "lin"],
    [tDis + 0.7, { x: 960, y: 540, z: 1.0 }],
    [G0, { x: 950, y: 540, z: 1.05 }, "lin"],
    // b-1 : « pas de moteur là-dedans ! »
    [B0, { x: MX - 40, y: MY - 10, z: 1.9 }, "hold"],
    [tGorge, { x: MX - 60, y: MY - 20, z: 2.0 }, "lin"],
    // c-1 : « il ronronne parce qu'il est content ? »
    [C0, { x: 960, y: 520, z: 1.25 }, "hold"],
    [tContent, { x: 940, y: 500, z: 1.4 }, "lin"],
    [tSouvent, { x: 900, y: 480, z: 1.6 }],
    [tVeto, { x: 896, y: 478, z: 1.68 }, "lin"],
    // z : les fourmis
    [ZA, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tChatZ, { x: 960, y: 580, z: 1.1 }, "lin"],
    [tFourmis - 0.2, { x: 900, y: 730, z: 1.4 }],
    [tDisZ, { x: 960, y: 736, z: 1.46 }, "lin"],
    [Z2 + 0.2, { x: 960, y: 600, z: 1.1 }],
    [END, { x: 950, y: 596, z: 1.15 }, "lin"],
  ]);
  // le ronron fait trembler toute l'image, tout doucement
  S.cam = (t) => {
    const c = base(t),
      k = t < G0 ? 1 : t > C0 && t < tVeto ? 0.6 : 0;
    return k
      ? { x: c.x + 1.6 * k * Math.sin(t * 47), y: c.y + 1.2 * k * Math.sin(t * 41 + 1), z: c.z }
      : c;
  };
  sfx(0.2, "ronron", 0.5);
  sfx(tMoteur, "pop", 0.5);
  sfx(B0 + 0.1, "ronron", 0.3);
  sfx(tPas + 0.25, "pop-gros", 0.4);
  sfx(C0 + 0.1, "ronron", 0.35);
  sfx(tContent + 0.3, "chime", 0.4);
  sfx(tFourmis - 0.3, "tic", 0.4);
  // --- le salon ---
  P({
    layer: "board",
    pts: rect(-500, -400, 2920, 1880),
    fill: MUR,
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  // un cadre (le poisson rouge de la dernière fois) et une lampe
  P({
    layer: "board",
    pts: rect(170, 90, 300, 230, 3, 3),
    fill: "#8a5a3a",
    stock: "kraft",
    lift: 5,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: rect(192, 112, 256, 186, 4, 2),
    fill: "#bfe6ff",
    stock: "sugar",
    lift: 1,
    jmp: 0,
  });
  poisson(320, 206, { layer: "board", s: 0.55, anim: (t) => ({ y: 4 * Math.sin(t * 1.4) }) });
  P({
    layer: "board",
    pts: rect(1722, 330, 20, 620),
    fill: "#6d5a48",
    stock: "kraft",
    lift: 4,
    jmp: 0,
  });
  P({
    layer: "board",
    pts: oval(1732, 330, 330, 330, 30),
    smooth: true,
    fill: "#ffe9a8",
    alpha: 0.35,
    lift: 0,
    jmp: 0,
    res: 1,
    flow: true,
    anim: (t) => ({ s: 1 + 0.03 * Math.sin(t * 2.1) }),
  });
  P({
    layer: "board",
    pts: [
      [1630, 350],
      [1670, 190],
      [1794, 190],
      [1834, 350],
    ],
    fill: "#f2b134",
    stock: "sugar",
    lift: 6,
    jmp: 0,
  });
  // le plancher, le tapis
  P({
    pts: band(-500, 2420, 880, 1500, 4, 5, 200),
    fill: "#b3572c",
    stock: "kraft",
    lift: 3,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(960, 990, 760, 70, 30),
    smooth: true,
    fill: "#d9486e",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    res: 1,
    alpha: 0.9,
  });
  // le canapé
  P({
    pts: rrect(330, 300, 1260, 460, 90),
    fill: "#3f6fb8",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    res: 1,
  });
  P({
    pts: rrect(250, 660, 1420, 230, 60),
    fill: "#4a7fd0",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  [220, 1520].forEach((x) =>
    P({ pts: rrect(x, 500, 190, 400, 80), fill: "#3f6fb8", stock: "sugar", lift: 7, jmp: 0 }),
  );
  P({
    pts: oval(CX + 40, CY + 6, 400, 52, 24),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 4,
    jmp: 0,
  });
  // les ondes du ronron
  ondes(CX - 330, CY - 220, { dir: 180, show: ronronne, r0: 30, r1: 170, fill: "#fbf8f0" });
  ondes(CX + 380, CY - 120, { dir: 0, show: ronronne, r0: 30, r1: 170, fill: "#fbf8f0" });
  // --- le chat ---
  chat(CX, CY, {
    s: CS,
    pose: "couche",
    fill: POIL,
    body: POIL2,
    eyes: (t) => (t < ZA ? 1 : t > tFourmis - 0.6 ? 2 : 0),
    look: [-3, 9],
    anim: (t) => ({
      x: ronronne(t) ? 2.4 * Math.sin(t * 52) : 0,
      sy: 1 + 0.018 * Math.sin(t * 1.9),
    }),
    head: (t) =>
      t < ZA ? { r: 3 * Math.sin(t * 0.9) } : { r: -10 + 7 * Math.sin((t - ZA) * 1.4), y: 8 },
    tail: (t) => (t < ZA ? 4 * Math.sin(t * 1.1) : 14 * Math.sin(t * 5)),
  });
  // « RON RON » : les lettres vibrent
  letters("RON RON", 1140, 130, {
    size: 100,
    tin: tEcoute - 0.2,
    tout: tDirait + 0.3,
    layer: "fixed",
    jmp: 0,
    snd: false,
    anim: (t, s, i) => ({ y: 6 * Math.sin(t * 34 + i), r: 3 * Math.sin(t * 30 + i * 2) }),
  });
  // --- le petit moteur (dans l'idée de Zoé) ---
  group(
    {
      pivot: [MX, MY],
      flow: true,
      show: (t) => t > tAvale - 0.1 && t < tGorge + 0.3,
      anim: (t) => ({
        s: EASES.back(lin(t, tAvale - 0.1, tAvale + 0.25)) * (1 - E(t, tPas + 0.75, tPas + 1.05)),
        x: 2.4 * Math.sin(t * 52),
      }),
    },
    () => {
      P({
        pts: oval(MX, MY, 128, 104, 24),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      P({
        pts: rrect(MX - 104, MY + 6, 50, 18, 9),
        fill: "#6d727a",
        stock: "sugar",
        lift: 1,
        jmp: 0,
      });
      P({
        pts: rrect(MX - 46, MY - 62, 92, 40, 8),
        fill: "#6d727a",
        stock: "sugar",
        lift: 1,
        jmp: 0,
        pivot: [MX, MY - 20],
        flow: true,
        anim: (t) => ({ y: 5 * Math.sin(t * 26) }),
      });
      P({
        pts: rrect(MX - 64, MY - 30, 128, 74, 12),
        fill: "#8a8f98",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        over: (w, h) =>
          [0.14, 0.86]
            .map((a) =>
              [0.2, 0.8]
                .map((b) => `<circle cx="${w * a}" cy="${h * b}" r="5" fill="#4a4f58"/>`)
                .join(""),
            )
            .join(""),
      });
      P({
        pts: rouePts(MX + 66, MY + 10, 36, 26, 8),
        fill: "#f2b134",
        stock: "sugar",
        lift: 4,
        jmp: 0,
        pivot: [MX + 66, MY + 10],
        flow: true,
        anim: (t) => ({ r: t * 400 }),
        over: (w, h) => `<circle cx="${w / 2}" cy="${h / 2}" r="9" fill="#8a5a3a"/>`,
      });
      for (let i = 0; i < 3; i++)
        P({
          pts: oval(0, 0, 13, 11, 10),
          smooth: true,
          fill: "#c9ccd2",
          lift: 0,
          jmp: 0,
          flow: true,
          anim: (t) => {
            const u = (((t * 1.6 + i / 3) % 1) + 1) % 1;
            return { x: MX - 108 - 14 * u, y: MY + 12 - 60 * u, s: 0.5 + 0.8 * u, a: 1 - u };
          },
        });
    },
  );
  letters("?", 1420, 150, {
    size: 150,
    tin: tMoteur + 0.3,
    tout: tDis + 0.9,
    shift: 2,
    jmp: 0,
    snd: false,
    layer: "fixed",
  });
  verdict(MX + 150, MY - 110, false, { r: 60, tin: tPas + 0.2, tout: tGorge + 0.2, jmp: 0 });
  // --- « il est content ? » : des cœurs montent ---
  for (let i = 0; i < 5; i++)
    P({
      pts: coeurPts(0, 0, 34),
      smooth: true,
      fill: "#d9486e",
      stock: "sugar",
      lift: 3,
      jmp: 0,
      flow: true,
      show: (t) => t > tContent - 0.2 && t < tVeto + 0.5,
      anim: (t) => {
        const u = ((((t - tContent) * 0.55 + i / 5) % 1) + 1) % 1;
        return {
          x: CX - 300 + i * 130 + 26 * Math.sin(t * 2 + i),
          y: CY - 300 - 330 * u,
          s: (0.5 + 0.6 * Math.sin(u * Math.PI)) * Math.min(1, (t - tContent + 0.2) * 4),
          a: Math.sin(u * Math.PI),
        };
      },
    });
  verdict(CX - 420, CY - 330, true, { r: 64, tin: tSouvent + 0.1, tout: tVeto + 0.3, jmp: 0 });
  // --- la file de fourmis ---
  const piste = curve(
    [
      [-160, 1000],
      [300, 950],
      [700, 1010],
      [1100, 960],
      [1500, 1010],
      [2100, 950],
    ],
    10,
  );
  for (let i = 0; i < 16; i++)
    fourmi({
      k: 0.95,
      lift: 2,
      show: (t) => t > ZA - 0.5,
      anim: (t) => {
        const u = ((((t - ZA) * 0.05 + i / 16) % 1) + 1) % 1,
          p = along(piste, u),
          p2 = along(piste, Math.min(1, u + 0.004));
        return {
          x: p[0],
          y: p[1] + 3 * Math.sin(t * 22 + i),
          r:
            (Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180) / Math.PI + 7 * Math.sin(t * 24 + i * 2),
        };
      },
    });
  P({
    layer: "front",
    pts: oval(-60, 1100, 300, 220, 20),
    smooth: true,
    fill: "#3a9d6e",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    res: 1,
  });
  label(150, 60, "La prochaine fois : comment les fourmis trouvent leur chemin ?", {
    tin: tProch + 0.2,
    fs: 48,
    rot: -1.5,
    from: [0, -90, -4],
  });
}
