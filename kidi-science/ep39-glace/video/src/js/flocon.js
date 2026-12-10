/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor F : la nuit, il neige. Un anneau de six molécules descend du ciel, six branches poussent à partir de ses six
// coins : c'est un flocon. Six côtés, six branches : la signature des molécules d'eau.
{
  const S = set("F", [
    ["sky", 0],
    ["board", 0.85],
    ["world", 1],
    ["front", 1.16, 3],
  ]);
  const F0 = T("f"),
    tCotes = cue("f-1", "côtés"),
    tVoir = cue("f-1", "voir"),
    tRegarde = cue("f-1", "Regarde"),
    tFlocon = cue("f-1", "flocon"),
    tToujours = cue("f-1", "toujours"),
    tSix = cue("f-1", "six", 1),
    F2 = cue("f-2"),
    tSixZ = cue("f-2", "Six"),
    tAnneaux = cue("f-2", "anneaux"),
    tMol = cue("f-2", "molécules"),
    tSign = cue("f-2", "signature"),
    H0 = T("h");
  const CX = 960,
    CY = 490,
    HR = 84, // rayon de l'anneau de molécules
    BL = 262; // longueur d'une branche
  const tGrow = tRegarde + 0.15;
  const grow = (k) => (t) => EASES.back(lin(t, tGrow + k * 0.13, tGrow + k * 0.13 + 0.45));
  S.ones = (t) => t > tGrow - 0.1 && t < tGrow + 1.4;
  sfx(F0 + 0.3, "vent", 0.2);
  sfx(F0 + 1.0, "chime", 0.4);
  for (let k = 0; k < 6; k++) sfx(tGrow + k * 0.13, "tic", 0.5);
  sfx(tSign, "chime", 0.5);
  S.cam = camKeys([
    [F0, { x: 960, y: 470, z: 1.9 }, "hold"],
    [F0 + 1.2, { x: 960, y: 488, z: 2.2 }],
    [tRegarde, { x: 960, y: 490, z: 2.3 }, "lin"],
    [tRegarde + 1.0, { x: 960, y: 505, z: 1.12 }],
    [F2, { x: 960, y: 503, z: 1.17 }, "lin"],
    [tAnneaux, { x: 960, y: 490, z: 2.2 }],
    [tMol, { x: 960, y: 490, z: 2.26 }, "lin"],
    [tSign, { x: 960, y: 530, z: 1.02 }],
    [H0, { x: 960, y: 526, z: 1.07 }, "lin"],
  ]);
  cielEtoile("sky", { n: 46, fill: "#141b4a", glow: "#2a3a86" });
  // les collines enneigées et les sapins, au loin
  [
    [300, 1060, 700, 200],
    [1150, 1090, 800, 210],
    [1850, 1050, 600, 220],
  ].forEach(([x, y, w, h], i) =>
    P({
      layer: "board",
      pts: blob(x, y, w, h, 12, i + 3, 0.07),
      smooth: true,
      fill: i === 1 ? "#c9d6f2" : "#dfe8fa",
      stock: "sugar",
      lift: 2,
      jmp: 0,
      res: 1,
    }),
  );
  sapin(170, 930, { layer: "board", s: 0.9, fill: "#1f5a48" });
  sapin(1730, 920, { layer: "board", s: 1.0, fill: "#1f5a48" });
  sapin(1560, 950, { layer: "board", s: 0.6, fill: "#1f5a48" });
  // la neige qui tombe
  for (let i = 0; i < 30; i++) {
    const front = i % 6 === 0;
    P({
      layer: front ? "front" : "board",
      pts: oval(0, 0, front ? 16 : 6, front ? 16 : 6, 10),
      smooth: true,
      fill: "#ffffff",
      lift: 0,
      jmp: 0,
      flow: true,
      anim: (t) => {
        const sp = 50 + rnd(i * 3 + 1) * 60,
          h = 1300;
        const u = (((t * sp + rnd(i * 7 + 2) * h) % h) + h) % h;
        return {
          x: -100 + rnd(i * 5 + 3) * 2100 + 36 * Math.sin(t * 0.7 + i),
          y: -80 + u,
          a: front ? 0.6 : 0.85,
        };
      },
    });
  }
  // d'autres flocons, plus petits : tous à six branches, tous différents
  const petit = (r, kind) => {
    const arm =
      kind === 0
        ? `<path d="M0 0V${-r}M0 ${-r * 0.55}l${r * 0.22} ${-r * 0.2}M0 ${-r * 0.55}l${-r * 0.22} ${-r * 0.2}"/>`
        : kind === 1
          ? `<path d="M0 0V${-r}M0 ${-r * 0.4}l${r * 0.3} ${-r * 0.26}M0 ${-r * 0.4}l${-r * 0.3} ${-r * 0.26}M0 ${-r * 0.72}l${r * 0.18} ${-r * 0.16}M0 ${-r * 0.72}l${-r * 0.18} ${-r * 0.16}"/>`
          : `<path d="M0 0V${-r * 0.8}l${r * 0.16} ${-r * 0.2}l${-r * 0.16} ${-r * 0.1}l${-r * 0.16} ${r * 0.1}l${r * 0.16} ${r * 0.2}"/>`;
    return `<g fill="none" stroke="#f4fbff" stroke-width="${Math.max(5, r * 0.09)}" stroke-linecap="round" stroke-linejoin="round">${[0, 1, 2, 3, 4, 5].map((k) => `<g transform="rotate(${k * 60})">${arm}</g>`).join("")}</g>`;
  };
  [
    [330, 300, 100, 0, 0.0],
    [1560, 250, 120, 1, 0.3],
    [520, 760, 80, 2, 0.5],
    [1420, 740, 96, 0, 0.2],
    [1700, 520, 70, 1, 0.6],
    [200, 560, 64, 2, 0.4],
  ].forEach(([x, y, r, kind, d], i) =>
    P({
      pts: rect(-r, -r, 2 * r, 2 * r),
      fill: "none",
      lift: 3,
      jmp: 0,
      pad: 10,
      pivot: [0, 0],
      flow: true,
      show: (t) => t > tSixZ + d - 0.1,
      anim: (t) => {
        const k = EASES.out(lin(t, tSixZ + d, tSixZ + d + 1.2));
        return {
          x: x + 24 * Math.sin(t * 0.8 + i),
          y: lerp(-200, y, k) + 16 * (t - tSixZ - d - 1.2) * (t > tSixZ + d + 1.2 ? 1 : 0),
          r: 30 * t + i * 20,
        };
      },
      free: petit(r, kind),
    }),
  );
  // --- le grand flocon : l'anneau de six molécules, puis les six branches ---
  const drop = (t) => EASES.out(lin(t, F0 + 0.1, F0 + 1.2));
  group(
    {
      pivot: [CX, CY],
      flow: true,
      anim: (t) => ({
        y: -620 * (1 - drop(t)) + 6 * Math.sin(t * 1.4),
        x: 40 * Math.sin(t * 2) * (1 - drop(t)),
        r: 20 * (1 - drop(t)) + 3 * Math.sin(t * 0.9) + 60 * EASES.io(lin(t, tSign - 0.2, H0)),
        s: 1 + 0.08 * Math.max(0, wob(t, tSixZ, 2, 3)),
      }),
    },
    () => {
      for (let k = 0; k < 6; k++) {
        const a = ((30 + 60 * k) * Math.PI) / 180,
          ux = Math.cos(a),
          uy = Math.sin(a),
          vx = CX + HR * ux,
          vy = CY + HR * uy;
        const at = (d, side = 0, len = 0) => {
          // un point à la distance d le long de la branche, puis `len` sur une barbe (à 60°)
          const b = a + (side * Math.PI) / 3;
          return [vx + d * ux + len * Math.cos(b), vy + d * uy + len * Math.sin(b)];
        };
        group(
          {
            pivot: [vx, vy],
            anim: (t) => ({ s: Math.max(0.001, grow(k)(t)) }),
            show: (t) => t > tGrow + k * 0.13,
          },
          () => {
            P({
              pts: strip([at(10), at(BL)], 24, 12),
              fill: "#f4fbff",
              stock: "sugar",
              lift: 3,
              jmp: 0,
              pad: 10,
            });
            [
              [0.34, 96],
              [0.62, 70],
              [0.84, 40],
            ].forEach(([f, len]) =>
              [-1, 1].forEach((side) =>
                P({
                  pts: strip([at(BL * f), at(BL * f, side, len)], 16, 9),
                  fill: "#e3f1fd",
                  stock: "sugar",
                  lift: 2,
                  jmp: 0,
                  pad: 8,
                }),
              ),
            );
            // le numéro de la branche, au bout
            const [nx, ny] = at(BL + 52);
            P({
              pts: oval(nx, ny, 36, 36, 18),
              smooth: true,
              fill: "#ffd84a",
              stock: "sugar",
              lift: 5,
              jmp: 0,
              tin: tSix - 0.3 + ((k + 2) % 6) * 0.1,
              tout: tAnneaux - 0.2,
              from: [0, 0, -30],
              to: [0, 0, 30],
              snd: "pop",
              over: (w, h) =>
                `<text x="${w / 2}" y="${h / 2 + 15}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="44" fill="${INK}">${((k + 2) % 6) + 1}</text>`,
            });
          },
        );
      }
      // l'anneau à six côtés (jaune) et ses six molécules
      for (let k = 0; k < 6; k++) {
        const a1 = ((30 + 60 * k) * Math.PI) / 180,
          a2 = ((90 + 60 * k) * Math.PI) / 180;
        P({
          pts: strip(
            [
              [CX + HR * Math.cos(a1), CY + HR * Math.sin(a1)],
              [CX + HR * Math.cos(a2), CY + HR * Math.sin(a2)],
            ],
            13,
          ),
          fill: "#ffd84a",
          stock: "sugar",
          lift: 2,
          jmp: 0,
          pad: 8,
          flow: true,
          anim: (t) => ({ s: 1 + 0.25 * Math.max(0, wob(t, tAnneaux + k * 0.04, 2.5, 4)) }),
        });
      }
      for (let k = 0; k < 6; k++) {
        const a = ((30 + 60 * k) * Math.PI) / 180;
        moleculeEau({
          R: 24,
          res: 3,
          lift: 4,
          anim: (t) => ({
            x: CX + HR * Math.cos(a),
            y: CY + HR * Math.sin(a),
            r: 30 + 60 * k + 90 + (k % 2 ? 60 : -60),
            s: 1 + 0.2 * Math.max(0, wob(t, tAnneaux + k * 0.05, 2.5, 4)),
          }),
        });
      }
    },
  );
  label(110, 930, "un flocon de neige a toujours six branches", {
    tin: tToujours,
    tout: F2 + 0.5,
    fs: 52,
  });
  label(110, 930, "six côtés, six branches : la signature de l'eau", {
    tin: tMol + 0.2,
    tout: H0 - 0.3,
    fs: 50,
  });
}
