/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor S, suite : le temps recule de trois milliards d'années (le compteur, le Soleil qui tourne à l'envers),
//                 la rivière coule, le lac se remplit ; puis retour à aujourd'hui : le lit de la rivière, à sec.
{
  const { GY, BX, BY, LIT } = SOLK;
  const tOui = cue("c-1", "Oui"),
    tLits = cue("c-1", "lits"),
    tSec = cue("c-1", "sec"),
    tCarte = tRecul - 0.55,
    tFinCarte = tLits - 0.35;
  // --- les vaguelettes qui descendent la rivière ---
  for (let i = 0; i < 9; i++)
    P({
      pts: rrect(-13, -3, 26, 6, 3),
      fill: "#e8f4fa",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      pivot: [0, 0],
      flow: true,
      show: (t) => eauSol(t) > 0.45,
      anim: (t) => {
        const u = modulo(t * 0.3 + i / 9, 1),
          [x, y, a] = along(LIT, u);
        return {
          x,
          y: y + ((i % 3) - 1) * 5 * (0.4 + u),
          r: a,
          s: 0.5 + u * 1.1,
          a: Math.min(1, u * 6, (1 - u) * 6),
        };
      },
    });
  // de petites vagues sur la rive du lac
  for (let i = 0; i < 7; i++) {
    const a = 0.3 + i * 0.42,
      x = BX + 10 + 450 * Math.cos(a),
      y = BY + 12 + 76 * Math.sin(a);
    P({
      pts: strip(
        curve(
          [
            [x - 34, y],
            [x - 12, y - 7],
            [x + 12, y],
            [x + 34, y - 7],
          ],
          4,
        ),
        5,
      ),
      fill: "#f2fafd",
      stock: "none",
      lift: 0,
      rim: false,
      jmp: 0,
      flow: true,
      show: (t) => eauSol(t) > 0.93,
      anim: (t) => ({
        x: 10 * Math.sin(t * 2.2 + i * 1.3),
        a: 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.3),
      }),
    });
  }
  // --- le compteur du temps, en haut à droite ---
  const CX = 1000,
    CYc = 54,
    CW = 870,
    CH = 138,
    ans = (t) => 3e9 * autrefois(t),
    visible = (t) =>
      (t >= tCarte && t < tFinCarte + 0.25) || (t >= COUPE.SOL2 - 0.3 && t < COUPE.EAU1 + 0.4);
  group(
    {
      pivot: [CX + CW / 2, CYc + CH / 2],
      flow: true,
      show: visible,
      anim: (t) => ({
        y:
          t < COUPE.GAL1
            ? -260 * (1 - EASES.back(lin(t, tCarte, tCarte + 0.3))) -
              260 * E(t, tFinCarte, tFinCarte + 0.25)
            : 0,
        r: -1.5 + 2 * wob(t, tCarte + 0.25, 3, 5),
      }),
    },
    () => {
      const g = { layer: "hud", jmp: 0 };
      P({
        ...g,
        pts: rect(CX, CYc, CW, CH, 7, 4),
        fill: "#f7f0dc",
        stock: "coton",
        lift: 10,
        extra: dots("p-grid", 0.4),
      });
      tape(CX + CW / 2 - 65, CYc - 22, 2, "hud");
      // « aujourd'hui »
      P({
        ...g,
        pts: rect(CX + 190, CYc + 22, 490, 94),
        fill: "#2f6f8f",
        stock: "sugar",
        lift: 4,
        rot: 1,
        show: (t) => ans(t) < 0.5,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="66" fill="#fff6e0">aujourd'hui</text>`,
      });
      // « il y a … ans »
      group({ show: (t) => ans(t) >= 0.5 }, () => {
        P({
          ...g,
          pts: rect(CX + 16, CYc + 30, 130, 80),
          fill: "none",
          stock: "none",
          lift: 0,
          rim: false,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">il y a</text>`,
        });
        compteur(CX + 158, CYc + 30, 10, ans, {
          layer: "hud",
          w: 47,
          h: 78,
          gap: 5,
          sep: 14,
          pad: false,
          jmp: 0,
          fill: "#fffdf6",
        });
        P({
          ...g,
          pts: rect(CX + 754, CYc + 30, 104, 80),
          fill: "none",
          stock: "none",
          lift: 0,
          rim: false,
          over: (w, h) =>
            `<text x="${w / 2}" y="${h * 0.72}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${INK}">ans</text>`,
        });
      });
    },
  );
  sfx(tCarte, "pop", 0.4);
  sfx(tRecul, "compteur", 0.4);
  sfx(tRecul + 0.9, "compteur", 0.35);
  sfx(tRecul + 0.1, "whoosh", 0.25);
  sfx(tAvait - 1.2, "bulles", 0.4);
  sfx(tAvait - 0.3, "plouf", 0.3);
  sfx(tTraces + 0.3, "compteur", 0.35);
  sfx(tTraces + 0.3, "vent", 0.3);
  label(110, 70, "un lit de rivière, à sec", { tin: tLits - 0.15, tout: COUPE.GAL1 - 0.2 });
  // la caméra : on recule pour tout voir, puis on plonge sur le lit de la rivière
  const cam0 = SOLK.S.cam,
    camC = camKeys([
      [T("c"), { x: 1100, y: 776, z: 1.56 }],
      [tOui + 1.3, { x: 1250, y: 530, z: 1.0 }, "io"],
      [tTraces + 0.2, { x: 1290, y: 560, z: 1.08 }, "lin"],
      [tLits - 0.5, { x: 1250, y: 570, z: 1.04 }, "io"],
      [tLits + 0.35, { x: 1000, y: 742, z: 2.1 }, "io"],
      [COUPE.GAL1 + 0.2, { x: 1030, y: 748, z: 2.25 }, "lin"],
    ]),
    // le lac d'autrefois : on s'approche de l'eau, puis on plonge
    camM = camKeys([
      [COUPE.SOL2 - 0.3, { x: 1220, y: 540, z: 1.0 }],
      [COUPE.EAU1 - 1.0, { x: 1300, y: 640, z: 1.3 }, "io"],
      [COUPE.EAU1 + 0.2, { x: 1330, y: 850, z: 2.8 }, "in"],
    ]);
  SOLK.S.cam = (t) => (t < T("c") ? cam0(t) : t < COUPE.GAL1 + 0.3 ? camC(t) : camM(t));
  const ones0 = SOLK.S.ones;
  SOLK.S.ones = (t) =>
    ones0(t) || (t > tRecul && t < tAvait + 0.9) || (t > tTraces && t < tTraces + 1.4);
}
