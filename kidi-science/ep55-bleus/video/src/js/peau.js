/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor B : sous la peau, en coupe. Les petits vaisseaux, le choc qui les fait craquer, la flaque de sang coincée
//           sous la peau, le sang qui fonce… et, plus tard, le froid qui resserre les tuyaux.
{
  const S = set(
    "B",
    [
      ["board", 0.93],
      ["world", 1],
    ],
    { res: 1.7 },
  );
  const B0 = T("b"),
    tPeau = cue("b-1", "peau"),
    tMilliers = cue("b-1", "milliers"),
    tVaisseaux = cue("b-1", "vaisseaux"),
    tCircule = cue("b-1", "circule"),
    B2 = cue("b-2"),
    tCognes = cue("b-2", "cognes"),
    tCraquent = cue("b-2", "craquent"),
    tEchappe = cue("b-2", "s'échappe"),
    B3 = cue("b-3"),
    tSaigne = cue("b-3", "saigné"),
    B4 = cue("b-4"),
    tOuverte = cue("b-4", "ouverte"),
    tCoince = cue("b-4", "coincé"),
    tFlaque = cue("b-4", "flaque"),
    C0 = T("c"),
    tPourquoi = cue("c-1", "Pourquoi"),
    C2 = cue("c-2"),
    tPerd = cue("c-2", "perd"),
    tSombre = cue("c-2", "sombre"),
    tVu = cue("c-2", "vu"),
    tTravers = cue("c-2", "travers"),
    tViolet = cue("c-2", "violet"),
    D0 = T("d"),
    E0 = T("e"),
    tFroid = cue("e-1", "froid"),
    E2 = cue("e-2"),
    tResserre = cue("e-2", "resserre"),
    tMoins = cue("e-2", "moins"),
    tPetit = cue("e-2", "petit", 1),
    tMais = cue("e-2", "Mais"),
    tVite = cue("e-2", "vite"),
    tGlacon = cue("e-2", "glaçon"),
    tLinge = cue("e-2", "linge"),
    H0 = cue("e-3") - 0.25;
  const SK = 300, // la surface de la peau
    YT = [520, 690, 860],
    tChoc = tCognes + 0.12,
    froid = (t) => t >= E0 - 0.2,
    PX = 980,
    PY = 606;
  const tube = (k) => {
    const cl = [];
    for (let x = -360; x <= 2280; x += 60) cl.push([x, YT[k] + 34 * Math.sin(x / 260 + k * 1.7)]);
    return cl;
  };
  const CL = [0, 1, 2].map(tube);
  const CRACK = [
    [0, 900],
    [1, 1070],
  ].map(([k, x]) => ({ k, x, y: YT[k] + 34 * Math.sin(x / 260 + k * 1.7) }));
  const flaque = (t) =>
      froid(t) ? 0.36 + 0.1 * E(t, E2, tPetit) : E(t, tChoc + 0.2, tFlaque + 0.6),
    sombre = (t) => (froid(t) ? 0 : E(t, tPerd, tSombre + 0.5)),
    serre = (t) => (froid(t) ? 1 - 0.42 * E(t, tResserre - 0.2, tResserre + 0.7) : 1);
  S.ones = (t) => (t > tChoc - 0.4 && t < tChoc + 0.7) || (t > E0 + 0.3 && t < E0 + 1.1);
  S.jump = jumpAt([
    [tChoc, 1],
    [E0 + 0.82, 0.4],
  ]);
  sfx(B0 + 0.3, "bulles", 0.25);
  sfx(tVaisseaux, "pop", 0.35);
  sfx(tChoc - 0.25, "whoosh", 0.35);
  sfx(tChoc, "pop-gros", 0.5);
  sfx(tCraquent, "craque", 0.45);
  sfx(tEchappe, "goutte", 0.4);
  sfx(tSaigne, "pop", 0.35);
  sfx(tFlaque, "goutte", 0.4);
  sfx(tPerd, "bulles", 0.3);
  sfx(tVu, "whoosh", 0.25);
  sfx(tViolet, "chime", 0.3);
  sfx(E0 + 0.5, "glacons", 0.4);
  sfx(tResserre, "gonfle", 0.25);
  sfx(tGlacon, "glacons", 0.35);
  S.cam = camKeys([
    [B0, { x: 960, y: 420, z: 1.0 }],
    [tPeau, { x: 960, y: 440, z: 1.04 }, "lin"],
    [tMilliers + 0.4, { x: 960, y: 640, z: 1.45 }],
    [tCircule, { x: 1010, y: 650, z: 1.55 }, "lin"],
    [B2 - 0.1, { x: 1060, y: 656, z: 1.65 }, "lin"],
    [tCognes - 0.25, { x: 960, y: 420, z: 1.0 }],
    [tCraquent - 0.2, { x: 960, y: 440, z: 1.04 }, "lin"],
    [tCraquent + 0.4, { x: 980, y: 600, z: 1.9 }],
    [B3 - 0.1, { x: 984, y: 604, z: 2.0 }, "lin"],
    [B3 + 0.45, { x: 960, y: 330, z: 1.7 }],
    [tOuverte, { x: 964, y: 334, z: 1.78 }, "lin"],
    [tCoince, { x: 980, y: 560, z: 1.4 }],
    [C0, { x: 984, y: 566, z: 1.5 }, "lin"],
    [tPourquoi, { x: 1060, y: 540, z: 1.3 }],
    [C2, { x: 1066, y: 544, z: 1.36 }, "lin"],
    [tPerd - 0.1, { x: 980, y: 596, z: 1.8 }],
    [tVu - 0.1, { x: 990, y: 560, z: 1.6 }, "lin"],
    [tVu + 0.6, { x: 1080, y: 500, z: 1.2 }],
    [D0, { x: 1090, y: 496, z: 1.26 }, "lin"],
    [E0, { x: 960, y: 400, z: 1.0 }, "hold"],
    [E2, { x: 960, y: 410, z: 1.05 }, "lin"],
    [tResserre + 0.3, { x: 960, y: 640, z: 1.6 }],
    [tMais - 0.1, { x: 970, y: 630, z: 1.72 }, "lin"],
    [tVite, { x: 960, y: 250, z: 1.5 }],
    [H0, { x: 964, y: 246, z: 1.6 }, "lin"],
  ]);
  // --- au-dessus de la peau : la chambre, floue ---
  P({
    layer: "board",
    pts: rect(-700, -900, 3320, 1400),
    fill: "#f6dcc0",
    stock: "sugar",
    lift: 0,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.8),
  });
  // --- le derme : rose, avec de la graisse plus bas ---
  P({
    pts: rect(-700, SK + 30, 3320, 1500),
    fill: "#f9d5c8",
    stock: "sugar",
    lift: 0,
    rim: false,
    pad: 0,
    jmp: 0,
    extra: dots("p-pois", 0.5),
  });
  lueur(960, 620, 1200, 520, "#fff2ea", { a: 0.5 });
  for (let i = 0; i < 9; i++)
    P({
      pts: blob(-200 + i * 300, 1020 + 30 * rnd(i), 170, 110, 12, i, 0.12),
      smooth: true,
      fill: "#f6d98a",
      stock: "sugar",
      lift: 2,
      jmp: 0,
    });
  // les fibres du derme
  for (let i = 0; i < 12; i++)
    P({
      pts: strip(
        curve(
          [
            [-100 + i * 190, 400 + ((i * 97) % 380)],
            [-20 + i * 190, 430 + ((i * 97) % 380)],
            [60 + i * 190, 400 + ((i * 97) % 380)],
          ],
          5,
        ),
        7,
      ),
      smooth: true,
      fill: "#f0bfb0",
      lift: 0,
      rim: false,
      jmp: 0,
    });
  // --- la flaque de sang, entre les vaisseaux ---
  group(
    {
      pivot: [PX, PY],
      flow: true,
      show: (t) => flaque(t) > 0.01,
      anim: (t) => ({ s: flaque(t) * (1 + 0.02 * Math.sin(t * 3)) }),
    },
    () => {
      P({
        pts: blob(PX, PY, 300, 78, 18, 5, 0.14),
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 0,
        rim: false,
        jmp: 0,
      });
      P({
        pts: blob(PX, PY, 300, 78, 18, 5, 0.14),
        smooth: true,
        fill: "#4a1626",
        stock: "sugar",
        lift: 0,
        rim: false,
        jmp: 0,
        flow: true,
        show: (t) => sombre(t) > 0.01,
        anim: (t) => ({ a: sombre(t) }),
      });
    },
  );
  // --- les trois vaisseaux (ils se resserrent au froid) et le sang qui circule ---
  CL.forEach((cl, k) => {
    P({
      pts: strip(cl, 62),
      smooth: true,
      fill: "#e8707e",
      stock: "sugar",
      lift: 4,
      jmp: 0,
      pivot: [960, YT[k]],
      flow: true,
      res: 1.2,
      anim: (t) => ({ sy: serre(t) }),
    });
    P({
      pts: strip(cl, 38),
      smooth: true,
      fill: "#a8201a",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [960, YT[k]],
      flow: true,
      res: 1.2,
      anim: (t) => ({ sy: serre(t) }),
    });
    for (let i = 0; i < 9; i++)
      P({
        pts: oval(0, 0, 15, 12, 12),
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="6" ry="4" fill="#a8201a"/>`,
        anim: (t) => {
          const [x, y, a] = along(cl, (((t * (0.045 + k * 0.008) + i / 9) % 1) + 1) % 1);
          return { x, y: YT[k] + (y - YT[k]) * serre(t), r: a, s: 0.7 + 0.3 * serre(t) };
        },
      });
  });
  // les deux fissures : un bout de tuyau qui manque, et le sang qui fuit vers la flaque
  CRACK.forEach((c, n) => {
    P({
      pts: [
        [c.x - 26, c.y - 40],
        [c.x - 6, c.y - 12],
        [c.x - 22, c.y + 6],
        [c.x - 4, c.y + 40],
        [c.x + 26, c.y + 40],
        [c.x + 8, c.y + 10],
        [c.x + 24, c.y - 10],
        [c.x + 6, c.y - 40],
      ],
      fill: "#f9d5c8",
      lift: 0,
      rim: false,
      jmp: 0,
      show: (t) => (t >= tChoc && t < D0 + 1) || froid(t),
    });
    P({
      pts: starPts(c.x, c.y, 80, 34, 8, 0.2),
      fill: "#ffd84a",
      stock: "sugar",
      lift: 6,
      jmp: 0,
      flow: true,
      show: (t) => t >= tChoc && t < tChoc + 0.25,
      anim: (t) => ({ s: 0.5 + 3 * (t - tChoc), r: 70 * (t - tChoc) }),
    });
    for (let i = 0; i < 9; i++) {
      const t0 = tChoc + 0.15 + i * 0.5 + n * 0.25,
        tx = PX + (rnd(i * 7 + n) - 0.5) * 420,
        ty = PY + (rnd(i * 3 + n + 4) - 0.5) * 90;
      P({
        pts: oval(0, 0, 15, 12, 12),
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => t > t0 && t < D0 + 1,
        over: (w, h) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="6" ry="4" fill="#a8201a"/>`,
        anim: (t) => {
          const u = EASES.out(lin(t, t0, t0 + 0.9));
          return {
            x: lerp(c.x, tx, u),
            y: lerp(c.y, ty, u) + 3 * Math.sin(t * 4 + i),
            r: 200 * u,
            a: 1 - 0.5 * sombre(t),
          };
        },
      });
    }
    // au froid : une seule petite fuite, lente
    for (let i = 0; i < 3; i++)
      P({
        pts: oval(0, 0, 13, 10, 12),
        smooth: true,
        fill: SANG,
        stock: "sugar",
        lift: 2,
        jmp: 0,
        pivot: [0, 0],
        flow: true,
        show: (t) => froid(t),
        anim: (t) => {
          const u = (((t * 0.35 + i / 3 + n * 0.5) % 1) + 1) % 1;
          return {
            x: lerp(c.x, PX + (n ? 60 : -60), u),
            y: lerp(c.y, PY, u),
            a: Math.sin(Math.PI * u),
          };
        },
      });
  });
  // --- la peau : l'épiderme, ses petits poils ---
  P({
    pts: band(-700, 2620, SK - 4, SK + 70, 3, 5, 230),
    smooth: true,
    fill: "#f2c9a0",
    stock: "sugar",
    lift: 7,
    jmp: 0.3,
    res: 1.2,
  });
  P({
    pts: band(-700, 2620, SK - 6, SK + 10, 3, 4, 230),
    smooth: true,
    fill: "#e3b088",
    lift: 0,
    rim: false,
    jmp: 0.3,
    res: 1.2,
  });
  for (let i = 0; i < 16; i++) {
    const x = -200 + i * 150 + 40 * rnd(i);
    P({
      pts: strip(
        curve(
          [
            [x, SK + 4],
            [x + 8, SK - 40],
            [x + 26, SK - 70],
          ],
          4,
        ),
        6,
        2,
      ),
      smooth: true,
      fill: "#b98a5a",
      lift: 2,
      jmp: 0.6,
      pivot: [x, SK],
      flow: true,
      anim: (t) => ({ r: 4 * Math.sin(t * 1.6 + i) + 30 * Math.max(0, wob(t, tChoc, 3, 4)) }),
    });
  }
  // --- le choc : le coin du lit ---
  group(
    {
      pivot: [960, SK],
      flow: true,
      show: (t) => t > tChoc - 0.5 && t < tChoc + 1.2,
      anim: (t) => {
        const down = EASES.in(lin(t, tChoc - 0.4, tChoc)),
          up = EASES.out(lin(t, tChoc + 0.15, tChoc + 1.0));
        return { y: -900 * (1 - down) - 900 * up, r: -4 * (1 - down) };
      },
    },
    () => {
      P({
        pts: rrect(700, SK - 620, 520, 620, 40),
        fill: "#8a5a32",
        stock: "kraft",
        lift: 14,
        jmp: 0,
        extra: dots("p-planches", 1),
      });
      P({
        pts: rrect(700, SK - 70, 520, 70, 30),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 15,
        jmp: 0,
      });
    },
  );
  onomato("BOUM !", tChoc + 0.03, 1100, 130, { size: 120, dur: 0.9, k: 0, halo: 1.5 });
  // « je n'ai pas saigné » : la peau est intacte
  verdict(960, SK - 100, true, { r: 62, tin: tOuverte - 0.2, tout: tCoince - 0.1, jmp: 0 });
  // --- l'oxygène qui s'en va ---
  for (let i = 0; i < 7; i++) {
    const t0 = tPerd - 0.1 + i * 0.22,
      x0 = PX - 200 + i * 66;
    P({
      pts: oval(0, 0, 26, 26, 14),
      smooth: true,
      fill: "#bfe6ff",
      stock: "fine",
      lift: 4,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > t0 && t < t0 + 2.2,
      over: (w, h) =>
        `<text x="${w / 2}" y="${h / 2 + 8}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#2f6f8f">O₂</text>`,
      anim: (t) => ({
        x: x0 + 30 * Math.sin((t - t0) * 3 + i),
        y: PY - 150 * (t - t0),
        a: 1 - lin(t, t0 + 1.6, t0 + 2.2),
        s: EASES.back(lin(t, t0, t0 + 0.2)),
      }),
    });
  }
  // --- vu du dessus, à travers la peau : le sang sombre paraît bleu-violet ---
  {
    const vx = 1560,
      vy = 330,
      g = {
        layer: "fixed",
        res: 1,
        tin: tPourquoi - 0.25,
        tout: D0 - 0.2,
        from: [200, -60, 14],
        to: [240, -80, 16],
        jmp: 0,
        snd: false,
      };
    P({
      ...g,
      snd: "pop",
      pts: oval(vx, vy, 230, 230, 30),
      smooth: true,
      fill: "#f7f0dc",
      stock: "fine",
      lift: 12,
    });
    P({
      ...g,
      pts: oval(vx, vy, 190, 190, 28),
      smooth: true,
      fill: "#f6d2ae",
      stock: "sugar",
      lift: 3,
    });
    P({
      ...g,
      pts: blob(vx, vy, 110, 92, 12, 4, 0.16),
      smooth: true,
      fill: "#4a1626",
      lift: 0,
      rim: false,
    });
    P({
      ...g,
      pts: blob(vx, vy, 110, 92, 12, 4, 0.16),
      smooth: true,
      fill: BLEU,
      lift: 0,
      rim: false,
      flow: true,
      anim: (t) => ({ a: 1, s: 1 + 0.06 * Math.sin(t * 4) }),
    });
    P({
      ...g,
      pts: oval(vx, vy, 190, 190, 28),
      smooth: true,
      fill: "#f6d2ae",
      alpha: 0.2,
      lift: 5,
      flow: true,
      anim: (t) => ({ x: 420 * (1 - EASES.out(lin(t, tTravers - 0.2, tTravers + 0.5))) }),
    });
    P({ ...g, pts: anneau(vx, vy, 212, 26), fill: "#e9b44c", stock: "sugar", lift: 13 });
  }
  letters("?", 1740, 90, {
    layer: "fixed",
    res: 1,
    size: 100,
    tin: tPourquoi + 0.1,
    tout: tPerd - 0.1,
    to: [0, -60, 20],
    jmp: 0,
    shift: 2,
    anim: (t) => ({ r: 6 * Math.sin(t * 5) }),
  });
  // --- le froid : la poche de glace dans son linge ---
  group(
    {
      pivot: [960, SK],
      flow: true,
      show: froid,
      anim: (t) => {
        const u = EASES.in(lin(t, E0 + 0.35, E0 + 0.82));
        return {
          y: -700 * (1 - u),
          sy: 1 - 0.08 * wob(t, E0 + 0.82, 4, 7),
          r: 2 * Math.sin(t * 1.4),
        };
      },
    },
    () => {
      lueur(960, SK + 120, 760, 420, "#9fd8ff", {
        a: 0.7,
        flow: true,
        anim: (t) => ({ a: 0.4 + 0.2 * Math.sin(t * 3) }),
      });
      P({
        pts: rrect(590, SK - 250, 740, 240, 70),
        fill: "#5fb4ea",
        stock: "sugar",
        lift: 12,
        jmp: 0,
        extra: dots("p-pois", 1),
        over: (w, h) =>
          [0.2, 0.45, 0.72]
            .map(
              (k, i) =>
                `<rect x="${f1(w * k)}" y="${h * 0.24}" width="78" height="78" rx="14" fill="#dff3ff" opacity=".85" transform="rotate(${[12, -9, 16][i]} ${f1(w * k + 39)} ${h * 0.24 + 39})"/>`,
            )
            .join(""),
      });
      P({
        pts: [
          [540, SK - 90],
          [1380, SK - 90],
          [1400, SK - 4],
          [520, SK - 4],
        ],
        smooth: true,
        fill: "#fbf3e2",
        stock: "sugar",
        lift: 14,
        jmp: 0,
        extra: dots("p-ging", 0.8),
      });
    },
  );
  label(110, 70, "les vaisseaux", { tin: tVaisseaux - 0.2, tout: tCircule + 0.6 });
  label(110, 70, "des petits tuyaux craquent", { tin: tCraquent, tout: B3 - 0.15 });
  label(110, 70, "la peau ne s'est pas ouverte", { tin: tOuverte - 0.5, tout: tCoince - 0.25 });
  label(110, 70, "un bleu : du sang sous la peau", { tin: tFlaque - 0.6, tout: C0 - 0.2, fs: 52 });
  label(110, 70, "le sang perd son oxygène", { tin: tPerd, tout: tVu - 0.35 });
  label(110, 70, "à travers la peau : bleu-violet", {
    tin: tTravers + 0.3,
    tout: D0 - 0.25,
    fs: 52,
  });
  label(110, 70, "le froid resserre les tuyaux", { tin: tResserre - 0.2, tout: tMais - 0.15 });
  label(110, 70, "un glaçon, dans un linge", { tin: tGlacon - 0.4, tout: H0 - 0.2 });
}
