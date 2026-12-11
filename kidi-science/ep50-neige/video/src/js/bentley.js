/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Décor W : la grange de Wilson Bentley, le fermier qui a photographié plus de cinq mille flocons au microscope (dès 1885).
// un flocon dessiné au trait (pour une photo) : chaque numéro donne un dessin différent
const svgFlocon = (cx, cy, r, seed) => {
  const nb = 1 + (seed % 3);
  let d = "";
  for (let k = 0; k < 6; k++) {
    let arm = `M0 0V${f1(-r)}`;
    for (let j = 0; j < nb; j++) {
      const u = (0.3 + (j * 0.55) / nb + rnd(seed * 7 + j) * 0.1) * r,
        l = (0.14 + rnd(seed * 3 + j * 5) * 0.2) * r,
        e = 0.5 + rnd(seed + j * 11) * 0.6;
      arm += `M0 ${f1(-u)}l${f1(l * e)} ${f1(-l)}M0 ${f1(-u)}l${f1(-l * e)} ${f1(-l)}`;
    }
    d += `<path d="${arm}" transform="translate(${f1(cx)} ${f1(cy)}) rotate(${k * 60})"/>`;
  }
  return (
    `<g stroke="#fff" stroke-width="${f1(r * 0.085)}" stroke-linecap="round" fill="none">${d}</g>` +
    (seed % 2
      ? `<path d="${poly(hexa(cx, cy, r * 0.2, 30))}" fill="#fff"/>`
      : `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r * 0.1)}" fill="#fff"/>`)
  );
};
{
  const S = set("W", [
    ["board", 0.92],
    ["world", 1],
    ["front", 1.1, 2],
  ]);
  const D4 = cue("d-4") - 0.25,
    tCent = cue("d-4", "cent"),
    tFermier = cue("d-4", "fermier"),
    tPassion = cue("d-4", "passionné"),
    tBentley = cue("d-4", "Bentley"),
    tPhoto = cue("d-4", "photographié"),
    tMille = cue("d-4", "mille"),
    tMicro = cue("d-4", "microscope"),
    tJamais = cue("d-4", "Jamais"),
    tPareils = cue("d-4", "pareils"),
    E0 = T("e");
  const MX = 1010, // le microscope
    TY = 830, // le dessus de la table
    BX = 520; // Bentley
  const FLASHS = [tPhoto - 0.05, tPhoto + 0.55, tPhoto + 1.1, tPhoto + 1.65];
  sfx(D4 + 0.2, "vent", 0.1);
  sfx(tFermier - 0.4, "porte", 0.3);
  FLASHS.forEach((t0, k) => sfx(t0, "zap", 0.3 - k * 0.04));
  sfx(tPhoto + 0.3, "compteur", 0.35);
  sfx(tJamais, "chime", 0.35);
  S.cam = camKeys([
    [D4, { x: 960, y: 540, z: 1.0 }, "hold"],
    [tFermier - 0.2, { x: 930, y: 540, z: 1.06 }, "lin"],
    [tPassion + 0.2, { x: 640, y: 500, z: 1.5 }],
    [tPhoto - 0.5, { x: 660, y: 496, z: 1.56 }, "lin"],
    [tPhoto, { x: 900, y: 500, z: 1.2 }],
    [tMille - 0.2, { x: 1180, y: 510, z: 1.12 }],
    [tMicro - 0.25, { x: 1200, y: 512, z: 1.15 }, "lin"],
    [tMicro + 0.3, { x: MX, y: 690, z: 2.5 }],
    [tJamais - 0.2, { x: MX, y: 694, z: 2.65 }, "lin"],
    [tJamais + 0.35, { x: 1420, y: 400, z: 1.75 }],
    [E0, { x: 1640, y: 430, z: 1.8 }, "lin"],
  ]);
  // --- le mur de planches, la fenêtre sur la neige, le plancher ---
  P({
    layer: "board",
    pts: rect(-700, -500, 3320, 2080),
    fill: "#a87a4e",
    stock: "kraft",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 1,
    extra: (w, h) =>
      Array.from(
        { length: 22 },
        (_, k) =>
          `<path d="M${k * 154 + 20} 0V${h}" stroke="#7a5230" stroke-width="5" opacity=".55"/>`,
      ).join(""),
  });
  {
    const box = clipbox(150, 170, 300, 280, "board");
    P({ into: box, pts: rect(120, 140, 360, 340), fill: SOIR, lift: 0, pad: 0, jmp: 0 });
    neigeTombe(10, { into: box, r: 9, v: 0.16, x0: 150, x1: 450, y0: 150, y1: 470, seed: 61 });
    [
      [138, 158, 324, 22],
      [138, 440, 324, 22],
      [138, 158, 22, 304],
      [440, 158, 22, 304],
    ].forEach(([x, y, w, h]) =>
      P({
        layer: "board",
        pts: rect(x, y, w, h),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 4,
        jmp: 0,
      }),
    );
    P({
      layer: "board",
      pts: rect(292, 170, 16, 280),
      fill: "#6d4a2a",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
    P({
      layer: "board",
      pts: rect(150, 302, 300, 16),
      fill: "#6d4a2a",
      stock: "kraft",
      lift: 2,
      jmp: 0,
    });
  }
  P({ pts: rect(-700, 930, 3320, 700), fill: "#6d4a2a", stock: "kraft", lift: 2, jmp: 0, res: 1 });
  // --- la table, le microscope, et l'appareil photo à soufflet posé dessus ---
  [MX - 250, MX + 250].forEach((x) =>
    P({ pts: rect(x - 16, TY + 20, 32, 130), fill: "#7a5230", stock: "kraft", lift: 2, jmp: 0 }),
  );
  P({ pts: rect(MX - 320, TY, 640, 34, 2, 2), fill: "#b8823a", stock: "kraft", lift: 4, jmp: 0 });
  P({
    pts: rrect(MX - 130, TY - 26, 260, 28, 10),
    fill: "#2b2b2b",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  }); // le pied
  P({
    pts: curveStrip(
      [
        [MX + 100, TY - 20],
        [MX + 120, TY - 180],
        [MX + 40, TY - 290],
      ],
      28,
    ),
    fill: "#2b2b2b",
    stock: "sugar",
    lift: 3,
    jmp: 0,
  }); // la potence
  P({ pts: rect(MX - 90, TY - 70, 180, 16), fill: "#2b2b2b", lift: 3, jmp: 0 }); // la platine
  P({ pts: rect(MX - 64, TY - 84, 128, 14, 1, 1), fill: "#1c2233", lift: 2, jmp: 0 }); // le carton noir
  // le flocon posé sur le carton noir
  P({
    pts: starPts(MX, TY - 96, 22, 7, 6, 0),
    fill: GLACE,
    lift: 1,
    jmp: 0,
    pivot: [MX, TY - 96],
    flow: true,
    anim: (t) => ({ s: 1 + 0.2 * Math.sin(t * 5), r: 8 * Math.sin(t * 2) }),
  });
  P({ pts: rect(MX - 14, TY - 150, 28, 34), fill: "#2b2b2b", lift: 2, jmp: 0 }); // l'objectif
  P({
    pts: rect(MX - 32, TY - 330, 64, 184, 2, 1),
    fill: "#c9a23a",
    stock: "sugar",
    lift: 4,
    jmp: 0,
    extra: (w, h) =>
      `<rect x="0" y="${h * 0.3}" width="${w}" height="10" fill="#8a6a1a"/><rect x="0" y="${h * 0.7}" width="${w}" height="10" fill="#8a6a1a"/>`,
  }); // le tube
  // le soufflet en accordéon, puis la boîte en bois
  group(
    {
      pivot: [MX, TY - 330],
      flow: true,
      anim: (t) => ({ sy: 1 + 0.05 * FLASHS.reduce((m, t0) => Math.max(m, wob(t, t0, 5, 8)), 0) }),
    },
    () => {
      P({
        pts: [
          ...Array.from({ length: 9 }, (_, i) => [
            MX - 40 - i * 7 - (i % 2 ? 16 : 0),
            TY - 330 - i * 20,
          ]),
          ...Array.from({ length: 9 }, (_, i) => [
            MX + 40 + (8 - i) * 7 + ((8 - i) % 2 ? 16 : 0),
            TY - 330 - (8 - i) * 20,
          ]),
        ],
        fill: "#7a1f1a",
        stock: "sugar",
        lift: 3,
        jmp: 0,
      });
      P({
        pts: rect(MX - 130, TY - 660, 260, 180, 3, 2),
        fill: "#8a5a3a",
        stock: "kraft",
        lift: 6,
        jmp: 0,
        extra: (w, h) =>
          `<rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="#6d4a2a" stroke-width="6"/>`,
      });
      P({
        pts: rect(MX - 150, TY - 690, 300, 34, 4, 2),
        fill: "#6d4a2a",
        stock: "kraft",
        lift: 7,
        jmp: 0,
      });
      [-96, 96].forEach((d) =>
        P({
          pts: oval(MX + d, TY - 570, 14, 14, 10),
          smooth: true,
          fill: "#c9a23a",
          lift: 2,
          jmp: 0,
        }),
      );
    },
  );
  // les éclairs du flash
  FLASHS.forEach((t0, k) =>
    burst(MX + 150, TY - 640, 170 - k * 15, {
      tin: t0,
      tout: t0 + 0.17,
      fill: k % 2 ? "#ffffff" : "#fff3b0",
    }),
  );
  // --- Wilson Bentley ---
  group(
    {
      pivot: [BX, 900],
      flow: true,
      show: (t) => t > tFermier - 0.6,
      anim: (t) => ({
        x: -900 * (1 - EASES.out(lin(t, tFermier - 0.6, tFermier + 0.1))),
        y:
          -26 * Math.abs(Math.sin(Math.PI * 3 * lin(t, tFermier - 0.6, tFermier + 0.1))) -
          40 * Math.abs(Math.sin(Math.PI * 2 * lin(t, tPassion - 0.1, tPassion + 0.7))),
        r: 2 * Math.sin(t * 1.7),
      }),
    },
    () => {
      personnage(BX, 590, {
        s: 1.12,
        suit: "#7a5a3a",
        pants: "#3f3a4e",
        skin: "#f0c8a0",
        hair: "#5a3a22",
        coiffe: "court",
        pose: (t) => {
          const fou = E(t, tPassion - 0.2, tPassion) * (1 - E(t, tBentley, tBentley + 0.4)),
            clic = E(t, tPhoto - 0.4, tPhoto - 0.1);
          return {
            aL: 14 + 120 * fou + 6 * Math.sin(t * 9) * fou,
            aR: 14 + 120 * fou + 70 * clic + 5 * Math.sin(t * 8 + 1) * (fou + clic),
            lL: 0,
            lR: 0,
            head: 4 * Math.sin(t * 1.3),
            mouth: fou > 0.5 ? 2 : 0,
            eyes: fou > 0.5 ? 2 : 0,
            look: [clic * 4, 0],
          };
        },
      });
      // sa moustache, son chapeau
      P({
        pts: [
          [BX - 44, 444],
          [BX - 20, 428],
          [BX, 436],
          [BX + 20, 428],
          [BX + 44, 444],
          [BX + 22, 452],
          [BX, 446],
          [BX - 22, 452],
        ],
        smooth: true,
        fill: "#5a3a22",
        stock: "kraft",
        lift: 2,
        jmp: 0,
        pivot: [BX, 440],
        flow: true,
        anim: (t) => ({
          r: 4 * Math.sin(t * 1.3),
          sy: 1 + 0.2 * Math.sin(t * 7) * (t > tPassion - 0.2 && t < tBentley ? 1 : 0),
        }),
      });
      P({
        pts: rrect(BX - 100, 590 - 156 * 1.12 - 78, 200, 26, 10),
        fill: "#4a3a2e",
        stock: "kraft",
        lift: 8,
        jmp: 0,
      });
      P({
        pts: rrect(BX - 62, 590 - 156 * 1.12 - 150, 124, 80, 22),
        fill: "#4a3a2e",
        stock: "kraft",
        lift: 8,
        jmp: 0,
        over: (w, h) => `<rect x="0" y="${h - 22}" width="${w}" height="12" fill="#d9482f"/>`,
      });
    },
  );
  // --- le mur de photos : jamais deux pareilles ---
  [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => {
    const x = 1300 + (i % 3) * 196,
      y = 130 + Math.floor(i / 3) * 196,
      t0 = tPhoto + 0.2 + i * 0.17,
      tw = tJamais + 0.3 + i * 0.12;
    P({
      pts: rect(x, y, 172, 172, i, 3),
      fill: "#1c2233",
      stock: "sugar",
      lift: 5,
      jmp: 0,
      rot: (rnd(i * 5) - 0.5) * 8,
      pivot: [x + 86, y + 86],
      tin: t0,
      from: [-(x - MX) * 0.8, -200 - (y - 300) * 0.5, -60],
      snd: i % 2 ? false : "tic",
      flow: true,
      anim: (t) => ({ r: 10 * wob(t, tw, 4, 6), s: 1 + 0.12 * Math.max(0, wob(t, tw, 3, 5)) }),
      extra: (w, h) =>
        `<rect x="7" y="7" width="${w - 14}" height="${h - 14}" fill="none" stroke="#fbf8f0" stroke-width="7"/>`,
      over: (w, h) => svgFlocon(w / 2, h / 2, w * 0.33, i + 2),
    });
  });
  // la pile de photos qui monte, et le compteur
  for (let i = 0; i < 9; i++)
    P({
      pts: rect(1350 + (rnd(i * 3) - 0.5) * 24, TY - 4 - i * 13, 190, 14, i, 2),
      fill: i % 2 ? "#1c2233" : "#2e3650",
      lift: 2,
      jmp: 0,
      tin: tPhoto + 0.5 + i * 0.16,
      from: [0, -160, 10],
      snd: false,
    });
  compteur(1560, 720, 4, (t) => 5000 * EASES.out(lin(t, tPhoto + 0.3, tMille + 0.25)), {
    w: 62,
    h: 92,
    pad: false,
    g: { tin: tPhoto + 0.3, tout: tJamais + 0.1, from: [0, 80, 6] },
  });
  letters("1885", 110, 90, {
    size: 110,
    tin: tCent - 0.25,
    tout: tPassion - 0.1,
    layer: "fixed",
    snd: false,
    jmp: 0,
    shift: 3,
  });
  label(110, 930, "Wilson Bentley, fermier… et photographe", {
    tin: tBentley - 0.25,
    tout: tPhoto + 0.4,
    fs: 50,
  });
  label(110, 930, "plus de 5 000 photos de flocons", { tin: tMille - 0.3, tout: E0 - 0.15 });
}
