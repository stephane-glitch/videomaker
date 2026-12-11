/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : le chat de profil, « en coupe » : on voit le chemin de l'air, du nez aux poumons, et le larynx au milieu.
// Décor P : le larynx vu de tout près, comme si on regardait dans la gorge : la petite porte (les deux cordes vocales)
//           que des muscles ouvrent et ferment très vite. Et le concours de clignements d'yeux.
const CHAIR = "#f2a79b",
  AIRC = "#cfeeff";
{
  const S = set("B", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.14, 3],
  ]);
  const B1 = cue("b-1", "ronron") - 0.3,
    tGorge = cue("b-1", "gorge"),
    tLarynx = cue("b-1", "larynx"),
    tPorte = cue("b-1", "porte"),
    tAir = cue("b-1", "l'air"),
    B2 = cue("b-2") - 0.25,
    B4 = cue("b-4") - 0.25,
    tInspire = cue("b-4", "inspire"),
    tSouffle = cue("b-4", "souffle"),
    tChat = cue("b-4", "chat"),
    tRonronner = cue("b-4", "ronronner"),
    tArret = cue("b-4", "s'arrêter"),
    C0 = T("c");
  // la respiration : il inspire de tIn à tOut, il souffle ensuite, et ainsi de suite (calé sur ce que dit Max)
  const tIn = tInspire - 0.4,
    H = tSouffle - tInspire,
    tri = (t) => {
      const u = ((((t - tIn) / (2 * H)) % 1) + 1) % 1;
      return u < 0.5 ? u * 2 : 2 - u * 2;
    },
    inspire = (t) => ((((t - tIn) / (2 * H)) % 1) + 1) % 1 < 0.5;
  const TH = [880, 556]; // le larynx
  const voie = curve(
    [
      [556, 430],
      [640, 440],
      [770, 462],
      [880, 556],
      [960, 660],
      [1060, 740],
    ],
    8,
  );
  const base = camKeys([
    [B1, { x: 960, y: 560, z: 1.0 }, "hold"],
    [tGorge - 0.4, { x: 950, y: 556, z: 1.06 }, "lin"],
    [tGorge + 0.3, { x: 840, y: 520, z: 1.6 }],
    [tLarynx - 0.2, { x: 846, y: 524, z: 1.66 }, "lin"],
    [tLarynx + 0.4, { x: TH[0], y: TH[1], z: 2.5 }],
    [tPorte, { x: TH[0] + 4, y: TH[1], z: 2.6 }, "lin"],
    [tAir, { x: 820, y: 540, z: 1.5 }],
    [B2, { x: 830, y: 544, z: 1.58 }, "lin"],
    // b-4 : en inspirant, et en soufflant
    [B4, { x: 800, y: 520, z: 1.45 }, "hold"],
    [tSouffle - 0.3, { x: 790, y: 516, z: 1.55 }, "lin"],
    [tChat - 0.3, { x: 780, y: 512, z: 1.6 }, "lin"],
    [tChat + 0.4, { x: 1000, y: 540, z: 0.96 }],
    [C0, { x: 1010, y: 536, z: 1.02 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t);
    return { x: c.x + 1.2 * Math.sin(t * 47), y: c.y + 0.9 * Math.sin(t * 41 + 1), z: c.z };
  };
  sfx(B1 + 0.2, "ronron", 0.3);
  sfx(tLarynx + 0.2, "pop", 0.45);
  sfx(tAir, "souffle", 0.3);
  sfx(B4 + 0.1, "ronron", 0.3);
  sfx(tInspire - 0.2, "souffle", 0.35);
  sfx(tSouffle - 0.1, "souffle", 0.35);
  sfx(tRonronner + 0.2, "tic", 0.4);
  // --- le fond : une grande feuille vert d'eau ---
  P({
    layer: "board",
    pts: rect(-600, -500, 3200, 2100),
    fill: "#cfe6dc",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.25),
  });
  P({
    pts: oval(1020, 990, 640, 60, 30),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    res: 1,
  });
  // --- le chat de profil (il regarde à gauche) ---
  group(
    {
      pivot: [1000, 960],
      flow: true,
      anim: (t) => ({ x: 2.2 * Math.sin(t * 52), sy: 1 + 0.012 * tri(t) }),
    },
    () => {
      // la queue
      P({
        pts: curveStrip(
          [
            [1330, 900],
            [1520, 880],
            [1560, 700],
          ],
          44,
        ),
        fill: "#3a4252",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [1330, 900],
        flow: true,
        anim: (t) => ({ r: 5 * Math.sin(t * 1.3) }),
      });
      // l'oreille de derrière
      P({
        pts: [
          [800, 250],
          [876, 120],
          [900, 290],
        ],
        fill: "#465268",
        stock: "sugar",
        lift: 2,
        jmp: 0,
      });
      // le corps
      P({
        pts: [
          [930, 420],
          [1080, 500],
          [1330, 640],
          [1420, 820],
          [1380, 960],
          [760, 960],
          [730, 800],
          [800, 580],
        ],
        smooth: true,
        fill: POIL2,
        stock: "sugar",
        lift: 5,
        jmp: 0,
        res: 1,
      });
      // la tête, le museau
      P({
        pts: oval(770, 380, 176, 168, 26),
        smooth: true,
        fill: POIL,
        stock: "sugar",
        lift: 6,
        jmp: 0,
        res: 1.5,
      });
      P({
        pts: oval(630, 436, 92, 66, 18),
        smooth: true,
        fill: POIL,
        stock: "sugar",
        lift: 1,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.06} ${h * 0.34}l22 2l-10 16z" fill="#f6a5c0"/><path d="M${w * 0.14} ${h * 0.62}q${w * 0.2} ${h * 0.2} ${w * 0.42} ${h * 0.02}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
          [0, 1, 2]
            .map(
              (k) =>
                `<path d="M${w * 0.3} ${h * (0.42 + k * 0.08)}l${-w * 0.5} ${(k - 1) * 22}" stroke="#fbf8f0" stroke-width="4" stroke-linecap="round"/>`,
            )
            .join(""),
      });
      // l'oreille de devant, l'œil fermé
      P({
        pts: [
          [700, 270],
          [770, 110],
          [850, 262],
        ],
        fill: POIL,
        stock: "sugar",
        lift: 4,
        jmp: 0,
      });
      P({
        pts: rect(660, 330, 90, 44),
        fill: POIL,
        lift: 0,
        pad: 0,
        jmp: 0,
        over: (w, h) =>
          `<path d="M${w * 0.1} ${h * 0.3}q${w * 0.4} ${h * 0.8} ${w * 0.8} 0" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      });
      // les pattes de devant
      [770, 880].forEach((x) =>
        P({ pts: rrect(x, 880, 130, 86, 40), fill: POIL, stock: "sugar", lift: 7, jmp: 0 }),
      );
    },
  );
  // --- le chemin de l'air (on le voit comme si le chat était transparent) ---
  const tVoie = tGorge - 0.25;
  P({
    pts: oval(1090, 770, 170, 120, 20),
    smooth: true,
    fill: "#f6a5a0",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    pivot: [1060, 740],
    tin: tVoie + 0.1,
    from: [0, 0, 0],
    snd: false,
    flow: true,
    anim: (t) => ({ s: 0.95 + 0.1 * tri(t) }),
    over: (w, h) =>
      `<path d="M${w * 0.5} ${h * 0.12}v${h * 0.76}" stroke="#e07f78" stroke-width="8" stroke-linecap="round"/>`,
  });
  P({
    pts: strip(voie, 50),
    fill: "#fbe3dc",
    stock: "sugar",
    lift: 1,
    jmp: 0,
    tin: tVoie,
    from: [-30, 0, 0],
    snd: false,
  });
  // l'air : il entre quand le chat inspire, il ressort quand il souffle
  for (let i = 0; i < 9; i++)
    P({
      pts: [
        [-13, -8],
        [6, -8],
        [15, 0],
        [6, 8],
        [-13, 8],
      ],
      smooth: true,
      fill: "#8fc8ee",
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tVoie + 0.2,
      anim: (t) => {
        const u = (((i / 9 + 0.42 * tri(t)) % 1) + 1) % 1,
          p = along(voie, u),
          p2 = along(voie, Math.min(1, u + 0.01));
        return {
          x: p[0],
          y: p[1],
          r: (Math.atan2(p2[1] - p[1], p2[0] - p[0]) * 180) / Math.PI + (inspire(t) ? 0 : 180),
          a: Math.min(1, u * 8, (1 - u) * 8),
        };
      },
    });
  // le larynx : la petite porte (deux volets qui battent)
  [-1, 1].forEach((d) =>
    P({
      pts: rrect(TH[0] - 9, TH[1] + (d < 0 ? -30 : 2), 18, 28, 8),
      fill: "#c2362b",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      rot: -40,
      pivot: [TH[0] + d * 20, TH[1] - d * 24],
      tin: tVoie + 0.2,
      from: [0, 0, 0],
      snd: false,
      flow: true,
      anim: (t) => ({ r: d * (Math.floor(t * 15) % 2 ? 16 : 0) }),
    }),
  );
  // un rond qui le montre
  P({
    pts: oval(TH[0], TH[1], 70, 70, 24),
    smooth: true,
    fill: "none",
    lift: 0,
    jmp: 0,
    pad: 14,
    free: `<circle cx="${TH[0]}" cy="${TH[1]}" r="66" fill="none" stroke="#fbf8f0" stroke-width="9" stroke-dasharray="26 16" stroke-linecap="round"/>`,
    pivot: TH,
    tin: tLarynx - 0.1,
    tout: B2,
    from: [0, 0, 0],
    snd: false,
    flow: true,
    anim: (t) => ({ r: t * 40, s: 1 + 0.06 * Math.sin(t * 6) }),
  });
  // les ondes du ronron : elles partent de la gorge
  ondes(TH[0] - 130, TH[1] + 90, {
    dir: 150,
    r0: 30,
    r1: 150,
    show: (t) => t < tLarynx || t > tAir,
  });
  ondes(TH[0] + 110, TH[1] - 150, {
    dir: -50,
    r0: 30,
    r1: 150,
    show: (t) => t < tLarynx || t > tAir,
  });
  // b-4 : les deux flèches (ça entre, ça sort)
  force(300, 430, 190, 0, "#fbf8f0", {
    w: 46,
    tin: tInspire - 0.35,
    tout: tSouffle - 0.4,
    anim: (t) => ({ x: 16 * Math.sin(t * 7) }),
  });
  force(490, 430, 190, 180, "#fbf8f0", {
    w: 46,
    tin: tSouffle - 0.25,
    tout: tChat + 0.2,
    anim: (t) => ({ x: 16 * Math.sin(t * 7) }),
  });
  // « sans jamais s'arrêter » : les aiguilles tournent, le chat ronronne toujours
  group(
    {
      pivot: [1560, 300],
      flow: true,
      show: (t) => t > tRonronner - 0.1,
      anim: (t) => ({ s: EASES.back(lin(t, tRonronner - 0.1, tRonronner + 0.25)) }),
    },
    () => {
      P({
        pts: oval(1560, 300, 150, 150, 30),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 6,
        jmp: 0,
        over: (w, h) =>
          Array.from(
            { length: 12 },
            (_, k) =>
              `<circle cx="${w / 2 + 122 * Math.sin((k / 12) * TAU)}" cy="${h / 2 - 122 * Math.cos((k / 12) * TAU)}" r="${k % 3 ? 5 : 9}" fill="${INK}"/>`,
          ).join(""),
      });
      P({
        pts: rrect(1552, 190, 16, 120, 8),
        fill: INK,
        lift: 1,
        jmp: 0,
        pivot: [1560, 300],
        flow: true,
        anim: (t) => ({ r: (t - tRonronner) * 420 }),
      });
      P({
        pts: rrect(1551, 226, 18, 84, 9),
        fill: "#d9482f",
        lift: 1,
        jmp: 0,
        pivot: [1560, 300],
        flow: true,
        anim: (t) => ({ r: (t - tRonronner) * 35 + 60 }),
      });
      P({ pts: oval(1560, 300, 13, 13, 12), smooth: true, fill: INK, lift: 1, jmp: 0 });
    },
  );
  label(110, 930, "le larynx : la porte de l'air", { tin: tLarynx + 0.2, tout: B2 - 0.1, fs: 56 });
  label(110, 930, "il inspire : ça vibre", { tin: tInspire - 0.2, tout: tSouffle - 0.45, fs: 56 });
  label(110, 930, "il souffle : ça vibre aussi !", {
    tin: tSouffle - 0.2,
    tout: tChat + 0.3,
    fs: 56,
  });
}
{
  const S = set("P", [
    ["board", 0.94],
    ["world", 1],
    ["front", 1.12, 2],
  ]);
  const B2 = cue("b-2") - 0.25,
    tMuscles = cue("b-2", "muscles"),
    tOuvrent = cue("b-2", "ouvrent"),
    tFerment = cue("b-2", "ferment"),
    tTres = cue("b-2", "très"),
    tVite = cue("b-2", "vite"),
    tVingt = cue("b-2", "vingt-cinq"),
    tSeconde = cue("b-2", "seconde"),
    tChaque = cue("b-2", "chaque"),
    tAir = cue("b-2", "l'air"),
    tSecoue = cue("b-2", "secoué"),
    tVibre = cue("b-2", "vibre"),
    B3 = cue("b-3") - 0.25,
    tMoi = cue("b-3", "Moi"),
    tCligne = cue("b-3", "cligne"),
    tYeux = cue("b-3", "yeux"),
    B4 = cue("b-4") - 0.25;
  const OX = 960,
    OY = 540;
  // la porte : 1 = grande ouverte, 0 = fermée
  const porte = (t) =>
    t < tOuvrent - 0.15
      ? 0.45 + 0.1 * Math.sin(t * 3)
      : t < tFerment - 0.15
        ? lerp(0.5, 1, EASES.back(lin(t, tOuvrent - 0.15, tOuvrent + 0.15)))
        : t < tTres - 0.1
          ? 1 - EASES.out(lin(t, tFerment - 0.15, tFerment + 0.1))
          : t < tVite
            ? Math.floor((t - tTres) * 8) % 2
              ? 0
              : 1
            : Math.floor(t * 15) % 2
              ? 0
              : 1;
  const CYC = 1.4, // le compteur repart toutes les 1,4 s
    nPorte = (t) => Math.min(25, Math.floor(((((t - tVingt) % CYC) + CYC) % CYC) * 25)),
    tBlink = tMoi - 0.1,
    nYeux = (t) => Math.min(3, Math.floor(((((t - tVingt) % CYC) + CYC) % CYC) * 3.4)),
    cligne = (t) => t > tBlink && Math.floor((t - tVingt) * 6.8) % 2 === 1;
  S.ones = (t) => t > tTres - 0.1;
  sfx(tMuscles, "pop", 0.4);
  sfx(tOuvrent - 0.1, "porte", 0.3);
  sfx(tFerment - 0.1, "tic", 0.5);
  sfx(tVite - 0.3, "gresille", 0.25);
  sfx(tVingt, "compteur", 0.35);
  sfx(tSecoue, "ronron", 0.4);
  sfx(tCligne, "tic", 0.4);
  sfx(tCligne + 0.3, "tic", 0.4);
  sfx(tCligne + 0.6, "tic", 0.4);
  const base = camKeys([
    [B2, { x: OX, y: OY, z: 1.0 }, "hold"],
    [tMuscles, { x: OX, y: OY, z: 1.05 }, "lin"],
    [tOuvrent - 0.2, { x: OX - 150, y: OY, z: 1.5 }],
    [tFerment + 0.4, { x: OX - 140, y: OY, z: 1.58 }, "lin"],
    [tTres + 0.4, { x: OX, y: OY, z: 1.25 }],
    [tVingt - 0.3, { x: OX, y: OY, z: 1.3 }, "lin"],
    [tVingt + 0.3, { x: OX + 190, y: OY - 60, z: 1.1 }],
    [tChaque, { x: OX + 200, y: OY - 60, z: 1.14 }, "lin"],
    [tAir, { x: OX, y: OY + 10, z: 1.45 }],
    [tVibre - 0.3, { x: OX, y: OY + 10, z: 1.55 }, "lin"],
    [tVibre + 0.3, { x: OX, y: OY, z: 0.95 }],
    [B3, { x: OX, y: OY, z: 0.98 }, "lin"],
    // b-3 : le concours de clignements
    [B3 + 0.6, { x: 1560, y: 520, z: 0.78 }],
    [tCligne, { x: 1570, y: 520, z: 0.8 }, "lin"],
    [tYeux, { x: 2060, y: 420, z: 1.35 }],
    [B4, { x: 2070, y: 416, z: 1.42 }, "lin"],
  ]);
  S.cam = (t) => {
    const c = base(t),
      k = t > tSecoue && t < B3 ? 1 : 0;
    return k ? { x: c.x + 2.2 * Math.sin(t * 47), y: c.y + 1.6 * Math.sin(t * 41 + 1), z: c.z } : c;
  };
  P({
    layer: "board",
    pts: rect(-800, -700, 4400, 2500),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: dots("p-dots", 0.22),
  });
  // --- la gorge vue de face : le tuyau, le trou sombre (la trachée), les deux cordes vocales ---
  P({
    pts: oval(OX, OY, 430, 430, 40),
    smooth: true,
    fill: "#e58f86",
    stock: "sugar",
    lift: 6,
    jmp: 0,
    res: 1,
  });
  P({
    pts: oval(OX, OY, 356, 356, 36),
    smooth: true,
    fill: "#cf6e68",
    stock: "sugar",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  P({
    pts: [
      [OX, OY - 300],
      [OX + 150, OY - 150],
      [OX + 180, OY],
      [OX + 150, OY + 160],
      [OX, OY + 310],
      [OX - 150, OY + 160],
      [OX - 180, OY],
      [OX - 150, OY - 150],
    ],
    smooth: true,
    fill: "#4a1420",
    lift: 0,
    jmp: 0,
    res: 1,
  });
  // l'air qui passe : des bouffées qui sortent du trou, seulement quand la porte est ouverte
  for (let i = 0; i < 9; i++)
    P({
      pts: oval(0, 0, 26, 26, 14),
      smooth: true,
      fill: AIRC,
      lift: 0,
      jmp: 0,
      flow: true,
      show: (t) => t > tChaque - 0.2 && t < B3 + 0.8,
      anim: (t) => {
        const u = (((t * 1.5 + i / 9) % 1) + 1) % 1,
          a = rnd(i * 7 + 3) * TAU;
        return {
          x: OX + Math.cos(a) * 90 * u + (t > tSecoue ? 7 * Math.sin(t * 60 + i) : 0),
          y: OY + 40 + Math.sin(a) * 200 * u,
          s: 0.4 + 1.5 * u,
          a: Math.sin(u * Math.PI) * 0.9,
        };
      },
    });
  // les muscles (rouges) : ils tirent et poussent les cordes vocales
  [-1, 1].forEach((d) =>
    [-120, 110].forEach((dy, k) =>
      P({
        pts: rrect(OX + (d < 0 ? -350 : 170), OY + dy - 44, 180, 88, 30),
        fill: "#d9482f",
        stock: "sugar",
        lift: 3,
        jmp: 0,
        pivot: [OX + d * 350, OY + dy],
        flow: true,
        anim: (t) => ({
          sx: 1.22 - 0.5 * porte(t),
          sy: 0.9 + 0.3 * porte(t),
          s: 1 + 0.12 * Math.max(0, wob(t, tMuscles + k * 0.08, 3, 5)),
        }),
        extra: (w, h) =>
          [0.25, 0.42, 0.59, 0.76]
            .map(
              (a) =>
                `<path d="M${w * a} ${h * 0.24}v${h * 0.52}" stroke="#a52a1e" stroke-width="7" stroke-linecap="round"/>`,
            )
            .join(""),
      }),
    ),
  );
  // les deux cordes vocales : attachées en haut, elles s'écartent (ouvert) ou se touchent (fermé)
  [-1, 1].forEach((d) =>
    P({
      pts: [
        [OX, OY - 310],
        [OX + d * 4, OY - 150],
        [OX + d * 2, OY],
        [OX + d * 4, OY + 170],
        [OX + d * 10, OY + 318],
        [OX + d * 150, OY + 180],
        [OX + d * 196, OY],
        [OX + d * 160, OY - 160],
      ],
      smooth: true,
      fill: "#fbe3d0",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      res: 1,
      pivot: [OX, OY - 320],
      flow: true,
      anim: (t) => ({ r: -d * 19 * porte(t) }),
    }),
  );
  // les ondes : ça vibre !
  [0, 90, 180, 270].forEach((dir) =>
    ondes(OX + 470 * Math.cos((dir * Math.PI) / 180), OY + 470 * Math.sin((dir * Math.PI) / 180), {
      dir,
      r0: 40,
      r1: 230,
      w: 14,
      show: (t) => t > tVibre - 0.4 && t < B3 + 0.8,
      fill: "#d9486e",
    }),
  );
  // --- le compteur de la porte ---
  P({
    pts: rect(1400, 120, 240, 190, 3, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    tin: tVingt - 0.25,
    from: [60, -40, 8],
    snd: false,
  });
  compteur(1440, 158, 2, nPorte, {
    pad: false,
    g: { tin: tVingt - 0.2, from: [60, -40, 8] },
    jmp: 0,
  });
  // --- b-3 : l'enfant qui cligne des yeux le plus vite possible (3 fois par seconde, pas plus !) ---
  personnage(2100, 640, {
    s: 2.3,
    suit: "#3a9d6e",
    pants: "#2f4a7a",
    coiffe: "boucles",
    hair: "#3a2a20",
    show: (t) => t > B3 - 0.2,
    anim: (t) => ({ y: 8 * Math.sin(t * 9) * (t > tBlink ? 1 : 0) }),
    pose: (t) => ({
      aL: 20,
      aR: 20,
      eyes: cligne(t) ? 1 : 0,
      mouth: t > tBlink ? 1 : 0,
      head: 3 * Math.sin(t * 8) * (t > tBlink ? 1 : 0),
    }),
  });
  P({
    pts: rect(2360, 120, 150, 190, 5, 3),
    fill: "#2f4a7a",
    stock: "sugar",
    lift: 5,
    jmp: 0,
    tin: tMoi,
    from: [60, -40, 8],
    snd: false,
  });
  compteur(2399, 158, 1, nYeux, { g: { tin: tMoi + 0.05, from: [60, -40, 8] }, jmp: 0 });
  label(110, 930, "des muscles ouvrent et ferment la porte", {
    tin: tMuscles + 0.2,
    tout: tVite,
    fs: 54,
  });
  label(110, 930, "au moins 25 fois par seconde (ici, au ralenti)", {
    tin: tVingt - 0.15,
    tout: tChaque + 0.2,
    fs: 52,
  });
  label(110, 930, "l'air est secoué : ça vibre !", { tin: tSecoue, tout: B3 + 0.3, fs: 56 });
}
