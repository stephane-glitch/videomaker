/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 71 (refonte du 27/12/2026) : comment l'escargot avance sans pattes ?
// Les instants de coupe (communs à tous les décors)
const COUPE = {
  PLANCHE: T("b"), // la planche sur le bureau : le pied
  DESSOUS: cue("b-3", "Regarde") - 0.25, // le pied vu par-dessous, à travers la vitre
  SERPENT: cue("b-5", "Alors") - 0.2, // la fausse piste : le serpent, vu de dessus
  TAPIS: T("t"), // la chambre : le pli du tapis
  PLI: cue("b-10", "Chaque") - 0.35, // le pied en coupe : chaque vague est un pli
  MUR: cue("c-7", "Grâce") - 0.3, // le mur, le plafond
  PLAFOND: cue("c-7", "marche") - 0.25, // le coin du mur et du plafond
  LAME: cue("c-7", "passe") - 0.35, // la lame de rasoir
  SEC: T("s"), // la pluie, puis le jardin trop sec : la porte en bave
  COURSE: T("v"), // le championnat du monde
  TABLE: cue("v-1", "départ") - 0.75, // la table de course vue de dessus
  CHAMBRE: cue("v-5", "Pour") - 0.3, // la chambre à traverser
  TETE: T("d"), // la tête : les quatre antennes
  FLOU: cue("d-6", "Pas") - 0.25, // ce que voit l'escargot : tout est flou
  ODEURS: cue("d-6", "Pour") - 0.3, // il suit les odeurs
  LANGUE: T("e"), // la langue : une râpe couverte de dents
  DENTS: cue("d-4", "couverte") - 0.3, // les dents de très près
  RAPE: cue("d-4", "comme") - 0.25, // la râpe à fromage, dans la cuisine
  FEUILLE: cue("d-4", "râpe", 1) - 0.5, // il râpe les feuilles
  USENT: cue("e-2", "s'usent") - 0.3, // les dents s'usent, d'autres poussent
  FIN: T("z"), // retour à la fenêtre
};
// ===== pièces communes à l'épisode =====
const CORPS = "#ecd3a0",
  CORPS2 = "#d8b983",
  SOLE = "#f7e8c4",
  COQ = "#c8763a",
  COQ2 = "#a85a2a",
  COQ3 = "#e2a05c",
  BAVE = "#dff3fb";
// une coquille en spirale faite de papiers empilés ; (cx, cy) = son centre, r = son rayon, d = 1 si l'ouverture est à droite
function coquille(cx, cy, r, o = {}) {
  const d = o.d ?? 1,
    b = { layer: o.layer, jmp: 0, into: o.into },
    c1 = o.fill || COQ,
    c2 = o.fill2 || COQ3,
    c3 = o.fill3 || COQ2;
  P({
    ...b,
    pts: oval(cx, cy, r, r * 0.95, 30),
    smooth: true,
    fill: c1,
    stock: "kraft",
    lift: o.lift ?? 5,
    extra: (w, h) =>
      // les stries de croissance : des arcs qui partent du cœur de la spirale
      Array.from({ length: 9 }, (_, k) => {
        const a = (-150 + k * 34) * (Math.PI / 180),
          x1 = w * 0.5 - d * w * 0.1 + Math.cos(a) * w * 0.2 * d,
          y1 = h * 0.47 + Math.sin(a) * h * 0.2,
          x2 = w * 0.5 + Math.cos(a) * w * 0.62 * d,
          y2 = h * 0.5 + Math.sin(a) * h * 0.62;
        return `<path d="M${f1(x1)} ${f1(y1)}Q${f1((x1 + x2) / 2 + 14 * d)} ${f1((y1 + y2) / 2 - 14)} ${f1(x2)} ${f1(y2)}" stroke="${c3}" stroke-width="${f1(r * 0.05)}" fill="none" opacity=".55" stroke-linecap="round"/>`;
      }).join("") +
      `<ellipse cx="${w * (0.5 - d * 0.2)}" cy="${h * 0.24}" rx="${w * 0.2}" ry="${h * 0.09}" fill="#fff" opacity=".2" transform="rotate(${-28 * d} ${w * 0.3} ${h * 0.24})"/>`,
  });
  // les tours de la spirale : des disques de plus en plus petits, décalés vers l'arrière
  P({
    ...b,
    pts: oval(cx - d * r * 0.13, cy - r * 0.04, r * 0.66, r * 0.63, 24),
    smooth: true,
    fill: c2,
    stock: "kraft",
    lift: 3,
    extra: (w, h) =>
      `<ellipse cx="${w * (0.5 - d * 0.18)}" cy="${h * 0.26}" rx="${w * 0.2}" ry="${h * 0.08}" fill="#fff" opacity=".22"/>`,
  });
  P({
    ...b,
    pts: oval(cx - d * r * 0.2, cy - r * 0.05, r * 0.38, r * 0.36, 18),
    smooth: true,
    fill: c1,
    stock: "kraft",
    lift: 3,
  });
  P({
    ...b,
    pts: oval(cx - d * r * 0.23, cy - r * 0.05, r * 0.16, r * 0.15, 12),
    smooth: true,
    fill: c3,
    stock: "kraft",
    lift: 2,
  });
  if (o.more) o.more(b);
}
// un escargot vu de profil ; (x, y) = le sol sous le milieu du pied.
// o : s, d (1 = regarde à droite), coquille/fill2/fill3 (couleurs), anim, show, layer,
//     rentre(t, i) → 0..1 : l'antenne i est rentrée (0 et 1 = les grandes, 2 et 3 = les petites),
//     flaire(t) → 0..1 : les petites antennes s'agitent, cache(t) → 0..1 : tout le corps rentre dans la coquille,
//     vagues(t) → 0..1 : on voit les vagues courir sous le pied, penche(t) → angle de la coquille,
//     more(q, b) : accessoires, dossard, coqAnim(t) → { x, y, r, fixe } (la coquille bouge à part), coqMore(b, q) (papiers collés sur la coquille)
function escargot(x, y, o = {}) {
  const s = o.s ?? 1,
    d = o.d ?? 1,
    q = (dx, dy) => [x + dx * s * d, y + dy * s],
    b = { layer: o.layer, jmp: 0, into: o.into },
    cache = o.cache || (() => 0);
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // --- le corps (il peut rentrer tout entier sous la coquille) ---
    group(
      {
        pivot: q(-20, -70),
        flow: true,
        anim: (t) => {
          const k = cache(t);
          return k > 0.985 ? { o: 0 } : { s: 1 - 0.94 * k, y: -30 * s * k };
        },
      },
      () => {
        // les quatre antennes
        [
          [190, -160, 196, -292, 1],
          [216, -154, 262, -276, 1],
          [236, -110, 284, -98, 0],
          [230, -88, 272, -62, 0],
        ].forEach(([x0, y0, x1, y1, grande], i) =>
          group(
            {
              pivot: q(x0, y0),
              flow: true,
              anim: (t) => ({
                s: 1 - 0.85 * (o.rentre ? o.rentre(t, i) : 0),
                r:
                  d *
                  (3.5 * Math.sin(t * 1.7 + i * 1.3 + x * 0.01) +
                    (grande ? 0 : 13 * Math.sin(t * 9 + i) * (o.flaire ? o.flaire(t) : 0))),
              }),
            },
            () => {
              P({
                ...b,
                pts: strip([q(x0, y0), q(x1, y1)], (grande ? 20 : 13) * s, (grande ? 13 : 10) * s),
                fill: CORPS,
                stock: "coton",
                lift: 2,
              });
              P({
                ...b,
                pts: oval(...q(x1, y1), (grande ? 17 : 10) * s, (grande ? 17 : 10) * s, 12),
                smooth: true,
                fill: CORPS,
                stock: "coton",
                lift: 2,
                over: grande
                  ? (w, h) =>
                      `<circle cx="${w / 2 + 2 * s * d}" cy="${h / 2}" r="${10 * s}" fill="${INK}"/><circle cx="${w / 2 + 5 * s * d}" cy="${h / 2 - 4 * s}" r="${3.4 * s}" fill="#fff"/>`
                  : undefined,
              });
            },
          ),
        );
        // le corps : la queue en pointe, le pied tout plat, le cou qui se redresse
        P({
          ...b,
          pts: [
            q(-222, -2),
            q(-178, -32),
            q(-70, -56),
            q(60, -62),
            q(136, -104),
            q(174, -166),
            q(214, -178),
            q(246, -144),
            q(244, -84),
            q(218, -30),
            q(184, 0),
            q(90, 2),
            q(-30, 2),
            q(-150, 2),
          ],
          smooth: true,
          fill: CORPS,
          stock: "coton",
          lift: 4,
          extra: (w, h) =>
            // le bord du pied, un peu plus foncé, et la peau grenue
            `<rect x="0" y="${h - 15 * s}" width="${w}" height="${15 * s}" fill="${CORPS2}" opacity=".7"/>` +
            Array.from({ length: 16 }, (_, k) => {
              const u = 0.1 + 0.78 * rnd(k * 3.1 + 2),
                v = 0.48 + 0.34 * rnd(k * 5.7 + 1);
              return `<ellipse cx="${f1(w * u)}" cy="${f1(h * v)}" rx="${f1((5 + 4 * rnd(k)) * s)}" ry="${f1(3.4 * s)}" fill="${CORPS2}" opacity=".5"/>`;
            }).join(""),
          over: (w, h) => {
            const mx = d > 0 ? w - 36 * s : 36 * s;
            return (
              `<path d="M${mx - 12 * s} ${h * 0.56}q${12 * s} ${11 * s} ${24 * s} 0" stroke="${INK}" stroke-width="${4.4 * s}" fill="none" stroke-linecap="round"/>` +
              `<ellipse cx="${mx - d * 30 * s}" cy="${h * 0.52}" rx="${13 * s}" ry="${8 * s}" fill="#f0a090" opacity=".55"/>`
            );
          },
        });
        // les vagues qui courent sous le pied, de la queue vers la tête
        if (o.vagues)
          for (let i = 0; i < 5; i++)
            P({
              ...b,
              pts: oval(...q(0, -8), 22 * s, 9 * s, 10),
              smooth: true,
              fill: "#b8935a",
              stock: "none",
              lift: 0,
              flow: true,
              anim: (t) => {
                const u = modulo(t * 0.55 + i / 5, 1);
                return {
                  x: lerp(-170, 170, u) * s * d,
                  a: 0.75 * Math.sin(Math.PI * u) * o.vagues(t),
                };
              },
            });
      },
    );
    // --- la coquille, posée sur le dos ---
    if (!o.sansCoquille)
      group(
        {
          pivot: q(-30, -70),
          flow: true,
          anim: (t) => {
            const a = o.coqAnim ? o.coqAnim(t) : null;
            return {
              x: a ? (a.x || 0) * s * d : 0,
              y: a ? (a.y || 0) * s : 0,
              r:
                d *
                (2.2 * Math.sin(t * 1.6 + x * 0.013) * (a && a.fixe ? 0 : 1) +
                  (o.penche ? o.penche(t) : 0) +
                  (a ? a.r || 0 : 0)),
            };
          },
        },
        () =>
          coquille(...q(-46, -176), 140 * s, {
            d,
            layer: o.layer,
            into: o.into,
            fill: o.coquille,
            fill2: o.fill2,
            fill3: o.fill3,
            more: o.coqMore
              ? (bb) => o.coqMore(bb, q)
              : o.dossard
                ? (bb) =>
                    P({
                      ...bb,
                      pts: oval(...q(-30, -190), 50 * s, 50 * s, 18),
                      smooth: true,
                      fill: "#fbf8f0",
                      stock: "sugar",
                      lift: 3,
                      rot: -8 * d,
                      over: (w, h) =>
                        `<text x="${w / 2}" y="${h / 2 + 22 * s}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${64 * s}" fill="${o.dossardInk || "#d9482f"}">${o.dossard}</text>`,
                    })
                : undefined,
          }),
      );
    if (o.more) o.more(q, b);
  });
}
// le dessous de l'escargot collé à une vitre ; (cx, cy) = le milieu du pied, la tête en haut (ou à droite si o.horiz) ; k = échelle.
// o : anim, vitesse (des vagues), t0, layer, into, horiz, rouge (vrai : une des vagues est rouge, pour la suivre),
//     phase(t) → remplace l'horloge des vagues (pour les faire avancer par à-coups), muscles(t) → 0..1 : on voit les fibres
function dessous(cx, cy, k, o = {}) {
  const b = { layer: o.layer, jmp: 0, into: o.into },
    H = !!o.horiz,
    Q = (dx, dy) => (H ? [cx - dy * k, cy + dx * k] : [cx + dx * k, cy + dy * k]),
    forme = (e) =>
      [
        [0, -222],
        [46, -212],
        [80, -168],
        [90, -70],
        [84, 50],
        [62, 150],
        [30, 222],
        [0, 250],
        [-30, 222],
        [-62, 150],
        [-84, 50],
        [-90, -70],
        [-80, -168],
        [-46, -212],
      ].map(([dx, dy]) => Q(dx * e, dy * e + (1 - e) * 10));
  return group({ pivot: [cx, cy], anim: o.anim, show: o.show, flow: true }, () => {
    // la coquille, derrière le corps
    if (!o.sansCoquille)
      coquille(...Q(84, 44), 196 * k, {
        d: -1,
        layer: o.layer,
        into: o.into,
        fill: COQ,
        fill3: "#8a4520",
      });
    // les antennes : deux grandes (les yeux), deux petites
    [
      [-22, -196, -78, -318, 1],
      [22, -196, 78, -318, 1],
      [-46, -184, -112, -232, 0],
      [46, -184, 112, -232, 0],
    ].forEach(([x0, y0, x1, y1, grande], i) =>
      group(
        {
          pivot: Q(x0, y0),
          flow: true,
          anim: (t) => ({ r: 5 * Math.sin(t * 1.9 + i * 1.7) }),
        },
        () => {
          P({
            ...b,
            pts: strip([Q(x0, y0), Q(x1, y1)], (grande ? 22 : 15) * k, (grande ? 14 : 11) * k),
            fill: CORPS,
            stock: "coton",
            lift: 2,
          });
          P({
            ...b,
            pts: oval(...Q(x1, y1), (grande ? 16 : 10) * k, (grande ? 16 : 10) * k, 12),
            smooth: true,
            fill: grande ? "#4a3a30" : CORPS,
            stock: "coton",
            lift: 2,
          });
        },
      ),
    );
    // le bord du corps, puis la semelle : le pied
    P({ ...b, pts: forme(1), smooth: true, fill: CORPS2, stock: "coton", lift: 3 });
    P({
      ...b,
      pts: forme(0.86),
      smooth: true,
      fill: SOLE,
      stock: "coton",
      lift: 1,
      extra: (w, h) =>
        H
          ? `<path d="M${w * 0.06} ${h / 2}H${w * 0.94}" stroke="${CORPS2}" stroke-width="${3 * k}" opacity=".5"/>`
          : `<path d="M${w / 2} ${h * 0.06}V${h * 0.94}" stroke="${CORPS2}" stroke-width="${3 * k}" opacity=".5"/>`,
    });
    // les fibres des muscles, quand on en parle
    if (o.muscles)
      P({
        ...b,
        pts: forme(0.84),
        smooth: true,
        fill: "#e89a7a",
        stock: "coton",
        lift: 0,
        flow: true,
        anim: (t) => ({ a: 0.85 * o.muscles(t) }),
        extra: (w, h) => `<rect width="${w}" height="${h}" fill="url(#p-muscle)" opacity=".8"/>`,
      });
    // la bouche, tout devant
    P({
      ...b,
      pts: oval(...Q(0, -176), (H ? 12 : 20) * k, (H ? 20 : 12) * k, 10),
      smooth: true,
      fill: "#b9814a",
      stock: "none",
      lift: 0,
    });
    // les vagues : des bandes sombres qui vont de la queue vers la tête
    const N = o.n ?? 6;
    for (let i = 0; i < N; i++)
      P({
        ...b,
        pts: H
          ? rrect(cx - 11 * k, cy - 74 * k, 22 * k, 148 * k, 10 * k, 3)
          : rrect(cx - 74 * k, cy - 11 * k, 148 * k, 22 * k, 10 * k, 3),
        fill: o.rouge && i === 0 ? "#e0473a" : "#b8935a",
        stock: "none",
        lift: 0,
        pivot: [cx, cy],
        flow: true,
        anim: (t) => {
          const ph = o.phase ? o.phase(t) : (t - (o.t0 || 0)) * (o.vitesse ?? 0.42),
            u = modulo(ph + i / N, 1),
            yy = lerp(196, -168, u),
            e = yy > 0 ? yy / 215 : yy / 190,
            l = Math.sqrt(Math.max(0.04, 1 - e * e)) * (yy > 0 ? 0.96 : 1.04),
            a = (o.rouge && i === 0 ? 0.95 : 0.8) * Math.sin(Math.PI * u);
          return H ? { x: -yy * k, sy: l, a } : { y: yy * k, sx: l, a };
        },
      });
  });
}
// une carte fixe à l'écran avec un grand texte ou un dessin
const carteTxt = (x, y, w, h, txt, o = {}) =>
  P({
    layer: "hud",
    jmp: 0,
    lift: 8,
    stock: "sugar",
    fill: "#fbf8f0",
    rot: -3,
    from: [-80, -60, -10],
    ...o,
    pts: rect(x, y, w, h, 3, 3),
    over: (W, H) =>
      (o.dessin ? o.dessin(W, H) : "") +
      `<text x="${W / 2}" y="${H * (o.ty ?? 0.68)}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${o.fs ?? 96}" fill="${o.ink || INK}">${txt}</text>`,
  });
// un point d'interrogation sur sa pastille jaune
const pointInt = (x, y, o = {}) =>
  P({
    pts: oval(x, y, 64, 64, 16),
    smooth: true,
    fill: "#ffd84a",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    from: [0, 60, -20],
    anim: (t) => ({ r: 8 * Math.sin(t * 5) }),
    ...o,
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + 31}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="90" fill="${INK}">?</text>`,
  });
// une trace de bave brillante entre x0 et x1, à la hauteur y ; grandit(t) → 0..1 (elle s'allonge depuis x0)
const traceBave = (x0, x1, y, o = {}) =>
  P({
    pts: rrect(
      Math.min(x0, x1),
      y - (o.h ?? 16) / 2,
      Math.abs(x1 - x0),
      o.h ?? 16,
      (o.h ?? 16) / 2,
      3,
    ),
    fill: BAVE,
    alpha: o.alpha ?? 0.85,
    stock: "none",
    lift: 0,
    jmp: 0,
    layer: o.layer,
    pivot: [x0, y],
    flow: true,
    show: o.show,
    anim: o.grandit ? (t) => ({ sx: Math.max(0.001, o.grandit(t)) }) : undefined,
    extra: (w, h) =>
      Array.from(
        { length: Math.ceil(w / 70) },
        (_, k) =>
          `<ellipse cx="${k * 70 + 30}" cy="${h * 0.36}" rx="20" ry="${h * 0.16}" fill="#fff" opacity=".9"/>`,
      ).join(""),
  });
// des gouttes de pluie qui tombent en boucle dans la zone (x, y, w, h)
const pluie = (x, y, w, h, n, o = {}) => {
  for (let i = 0; i < n; i++)
    P({
      pts: rrect(0, 0, 5, 34 + (i % 3) * 10, 2.5, 2),
      fill: "#ffffff",
      alpha: o.alpha ?? 0.7,
      stock: "none",
      lift: 0,
      jmp: 0,
      rot: 8,
      layer: o.layer,
      into: o.into,
      flow: true,
      show: o.show,
      anim: (t) => {
        const u = modulo(t * (0.9 + 0.3 * rnd(i * 5 + 3)) + rnd(i * 3 + 1), 1);
        return {
          x: x + 20 + rnd(i * 7 + 2) * (w - 40) - 40 * u,
          y: y - 60 + u * (h + 60),
        };
      },
    });
};
// une salade (une laitue ronde et frisée) ; (x, y) = son pied
function salade(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0, into: o.into };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: blob(x, y - 52 * s, 104 * s, 62 * s, 14, (o.seed ?? 1) + 2, 0.16),
      smooth: true,
      fill: "#5fa04a",
      stock: "coton",
      lift: 2,
    });
    P({
      ...b,
      pts: blob(x - 6 * s, y - 58 * s, 78 * s, 50 * s, 12, (o.seed ?? 1) + 7, 0.18),
      smooth: true,
      fill: "#86c462",
      stock: "coton",
      lift: 2,
    });
    P({
      ...b,
      pts: blob(x + 2 * s, y - 62 * s, 46 * s, 34 * s, 10, (o.seed ?? 1) + 11, 0.16),
      smooth: true,
      fill: "#b4dd82",
      stock: "coton",
      lift: 2,
      over: o.visage ? (w, h) => frimousse(w, h, 1.5 * s, { bouche: o.visage }) : undefined,
    });
  });
}

// un escargot vu de dessus, qui va vers la droite ; (x, y) = son milieu. o : s, anim, show, layer, into, coquille, dossard
function escargotDessus(x, y, o = {}) {
  const s = o.s ?? 1,
    q = (dx, dy) => [x + dx * s, y + dy * s],
    b = { layer: o.layer, jmp: 0, into: o.into };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les antennes : deux grandes avec les yeux, deux petites
    [
      [150, -22, 232, -62, 1],
      [150, 22, 232, 62, 1],
      [160, -34, 200, -80, 0],
      [160, 34, 200, 80, 0],
    ].forEach(([x0, y0, x1, y1, grande], i) =>
      group(
        {
          pivot: q(x0, y0),
          flow: true,
          anim: (t) => ({ r: 6 * Math.sin(t * 2.1 + i * 1.9 + x * 0.01) }),
        },
        () => {
          P({
            ...b,
            pts: strip([q(x0, y0), q(x1, y1)], (grande ? 15 : 11) * s, (grande ? 10 : 8) * s),
            fill: CORPS,
            stock: "coton",
            lift: 2,
          });
          P({
            ...b,
            pts: oval(...q(x1, y1), (grande ? 11 : 7) * s, (grande ? 11 : 7) * s, 10),
            smooth: true,
            fill: grande ? "#4a3a30" : CORPS,
            stock: "coton",
            lift: 2,
          });
        },
      ),
    );
    // le corps : la queue en pointe, la tête ronde
    P({
      ...b,
      pts: [
        q(-210, 0),
        q(-150, -34),
        q(-40, -52),
        q(90, -50),
        q(160, -40),
        q(186, 0),
        q(160, 40),
        q(90, 50),
        q(-40, 52),
        q(-150, 34),
      ],
      smooth: true,
      fill: CORPS,
      stock: "coton",
      lift: 3,
      extra: (w, h) =>
        Array.from({ length: 10 }, (_, k) => {
          const u = 0.12 + 0.76 * rnd(k * 3.3 + 1),
            v = 0.3 + 0.4 * rnd(k * 6.1 + 2);
          return `<ellipse cx="${f1(w * u)}" cy="${f1(h * v)}" rx="${f1(6 * s)}" ry="${f1(3.5 * s)}" fill="${CORPS2}" opacity=".5"/>`;
        }).join(""),
    });
    // la coquille, vue du dessus
    coquille(...q(-30, 0), 92 * s, {
      d: 1,
      layer: o.layer,
      into: o.into,
      fill: o.coquille,
      lift: 5,
    });
    if (o.dossard)
      P({
        ...b,
        pts: oval(...q(-10, 0), 36 * s, 36 * s, 16),
        smooth: true,
        fill: "#fbf8f0",
        stock: "sugar",
        lift: 3,
        over: (w, h) =>
          `<text x="${w / 2}" y="${h / 2 + 16 * s}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${46 * s}" fill="${o.dossardInk || "#d9482f"}">${o.dossard}</text>`,
      });
    if (o.more) o.more(q, b);
  });
}
// un serpent vu de dessus, qui suit une piste en zigzag : y = y0 + amp × sin(x / pas). tete(t) → l'abscisse de la tête.
// o : n (nombre d'anneaux), fill, fill2, s, show, layer, coquille (vrai : il porte une coquille… drôle de serpent), antennes
function serpent(y0, amp, pas, tete, o = {}) {
  const s = o.s ?? 1,
    n = o.n ?? 30,
    d = 21 * s,
    b = { layer: o.layer, jmp: 0 },
    c1 = o.fill || "#5fa04a",
    c2 = o.fill2 || "#3f7f3a",
    Y = (x) => y0 + amp * Math.sin(x / pas),
    pente = (x) => (Math.atan((amp / pas) * Math.cos(x / pas)) * 180) / Math.PI,
    // l'abscisse d'un anneau : on recule le long de la piste (la piste est plus longue que la ligne droite)
    recul = (x, k) => {
      let xx = x;
      for (let i = 0; i < k; i++) xx -= d / Math.sqrt(1 + ((amp / pas) * Math.cos(xx / pas)) ** 2);
      return xx;
    },
    pose = (k) => (t) => {
      const xx = recul(tete(t), k);
      return { x: xx, y: Y(xx), r: pente(xx) };
    };
  // de la queue vers la tête, pour que la tête passe au-dessus
  for (let k = n - 1; k >= 1; k--) {
    const r = (k > n - 8 ? lerp(8, 24, (n - k) / 8) : 24) * s;
    P({
      ...b,
      pts: oval(0, 0, r * 1.05, r, 12),
      smooth: true,
      fill: k % 3 === 0 ? c2 : c1,
      stock: "roche",
      lift: 3,
      pivot: [0, 0],
      flow: true,
      show: o.show,
      anim: pose(k),
      over:
        k % 3 === 0
          ? (w, h) =>
              `<path d="M${w / 2} ${h * 0.2}L${w * 0.72} ${h / 2}L${w / 2} ${h * 0.8}L${w * 0.28} ${h / 2}Z" fill="#f2d24a" opacity=".8"/>`
          : undefined,
    });
    if (o.coquille && k === 9)
      group({ pivot: [0, 0], flow: true, show: o.show, anim: pose(k) }, () =>
        coquille(0, 0, 74 * s, { d: 1, layer: o.layer, lift: 6 }),
      );
  }
  group({ pivot: [0, 0], flow: true, show: o.show, anim: pose(0) }, () => {
    // la langue fourchue, qui sort et rentre
    if (!o.antennes)
      P({
        ...b,
        pts: [
          [26 * s, -4 * s],
          [62 * s, -3 * s],
          [80 * s, -14 * s],
          [68 * s, 0],
          [80 * s, 14 * s],
          [62 * s, 3 * s],
          [26 * s, 4 * s],
        ],
        fill: "#e0473a",
        stock: "none",
        lift: 0,
        pivot: [26 * s, 0],
        flow: true,
        anim: (t) => ({ sx: Math.max(0.05, Math.sin(t * 9)) }),
      });
    else
      for (const e of [-1, 1]) {
        P({
          ...b,
          pts: strip(
            [
              [20 * s, e * 12 * s],
              [84 * s, e * 40 * s],
            ],
            13 * s,
            9 * s,
          ),
          fill: c1,
          stock: "coton",
          lift: 2,
        });
        P({
          ...b,
          pts: oval(84 * s, e * 40 * s, 10 * s, 10 * s, 10),
          smooth: true,
          fill: "#4a3a30",
          stock: "coton",
          lift: 2,
        });
      }
    P({
      ...b,
      pts: [
        [-26 * s, -24 * s],
        [10 * s, -27 * s],
        [36 * s, -14 * s],
        [42 * s, 0],
        [36 * s, 14 * s],
        [10 * s, 27 * s],
        [-26 * s, 24 * s],
      ],
      smooth: true,
      fill: c1,
      stock: "roche",
      lift: 4,
      over: (w, h) =>
        o.antennes
          ? ""
          : `<circle cx="${w * 0.6}" cy="${h * 0.26}" r="${5.5 * s}" fill="${INK}"/><circle cx="${w * 0.6}" cy="${h * 0.74}" r="${5.5 * s}" fill="${INK}"/>`,
    });
  });
}
// une fleur vue de dessus (pâquerette) ; (x, y) = son cœur
const paquerette = (x, y, r, o = {}) => {
  P({
    pts: starPts(x, y, r, r * 0.46, 9, o.rot ?? x),
    smooth: true,
    fill: o.fill || "#fffdf6",
    stock: "sugar",
    lift: 3,
    jmp: 0,
    layer: o.layer,
    flow: true,
    pivot: [x, y],
    anim: (t) => ({ r: 4 * Math.sin(t * 1.4 + x) }),
  });
  P({
    pts: oval(x, y, r * 0.3, r * 0.3, 10),
    smooth: true,
    fill: "#f2b134",
    stock: "sugar",
    lift: 2,
    jmp: 0,
    layer: o.layer,
  });
};

// un escargot souple qui suit un chemin (une liste de points serrés) : son corps épouse les coins et les arêtes.
// pos(t) → la distance parcourue par sa tête le long du chemin, en pixels. o : s, show, layer, coquille
function escargotChemin(chemin, pos, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0 },
    L = [0];
  for (let i = 1; i < chemin.length; i++)
    L.push(L[i - 1] + Math.hypot(chemin[i][0] - chemin[i - 1][0], chemin[i][1] - chemin[i - 1][1]));
  const tot = L[L.length - 1],
    at = (d) => {
      d = clamp(d, 0, tot);
      let i = 1;
      while (i < L.length - 1 && L[i] < d) i++;
      const u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1);
      return [lerp(chemin[i - 1][0], chemin[i][0], u), lerp(chemin[i - 1][1], chemin[i][1], u)];
    },
    // la pose d'un point du corps : `recul` px derrière la tête, `haut` px au-dessus de la surface
    suit =
      (recul, haut = 0, lisse = 10) =>
      (t) => {
        const d = pos(t) - recul * s,
          [x, y] = at(d),
          a = at(d - lisse * s),
          c = at(d + lisse * s),
          rad = Math.atan2(c[1] - a[1], c[0] - a[0]);
        return {
          x: x + haut * s * Math.sin(rad),
          y: y - haut * s * Math.cos(rad),
          r: (rad * 180) / Math.PI,
        };
      };
  // le corps : des rondelles qui se recouvrent, de la queue vers le cou
  const N = 15;
  for (let k = N; k >= 1; k--) {
    const recul = k * 27,
      h = k > 11 ? lerp(50, 16, (k - 11) / 4) : k < 4 ? lerp(92, 56, (k - 1) / 3) : 56;
    P({
      ...b,
      pts: rrect(-30 * s, -h * s, 60 * s, h * s + 1, Math.min(24, h * 0.45) * s, 4),
      fill: CORPS,
      stock: "coton",
      lift: 0,
      rim: false,
      shade: 0,
      pivot: [0, 0],
      flow: true,
      show: o.show,
      anim: suit(recul),
      extra: (w, hh) =>
        `<rect y="${hh - 7 * s}" width="${w}" height="${7 * s}" fill="${CORPS2}" opacity=".8"/>`,
    });
  }
  // la coquille, sur le dos
  group({ pivot: [0, 0], flow: true, show: o.show, anim: suit(230, 0, 60) }, () =>
    coquille(0, -150 * s, 128 * s, { d: 1, layer: o.layer, fill: o.coquille }),
  );
  // la tête et ses quatre antennes
  group({ pivot: [0, 0], flow: true, show: o.show, anim: suit(0, 0, 16) }, () => {
    [
      [-14, -108, -26, -232, 1],
      [12, -104, 44, -218, 1],
      [30, -62, 78, -54, 0],
      [26, -42, 68, -20, 0],
    ].forEach(([x0, y0, x1, y1, grande], i) =>
      group(
        {
          pivot: [x0 * s, y0 * s],
          flow: true,
          anim: (t) => ({ r: 4 * Math.sin(t * 1.8 + i * 1.4) }),
        },
        () => {
          P({
            ...b,
            pts: strip(
              [
                [x0 * s, y0 * s],
                [x1 * s, y1 * s],
              ],
              (grande ? 19 : 13) * s,
              (grande ? 12 : 10) * s,
            ),
            fill: CORPS,
            stock: "coton",
            lift: 2,
          });
          P({
            ...b,
            pts: oval(x1 * s, y1 * s, (grande ? 16 : 10) * s, (grande ? 16 : 10) * s, 12),
            smooth: true,
            fill: CORPS,
            stock: "coton",
            lift: 2,
            over: grande
              ? (w, h) =>
                  `<circle cx="${w / 2 + 2 * s}" cy="${h / 2}" r="${9.5 * s}" fill="${INK}"/><circle cx="${w / 2 + 5 * s}" cy="${h / 2 - 4 * s}" r="${3.2 * s}" fill="#fff"/>`
              : undefined,
          });
        },
      ),
    );
    P({
      ...b,
      pts: [
        [-46 * s, 0],
        [-44 * s, -70 * s],
        [-22 * s, -116 * s],
        [18 * s, -120 * s],
        [44 * s, -90 * s],
        [44 * s, -36 * s],
        [22 * s, 0],
      ],
      smooth: true,
      fill: CORPS,
      stock: "coton",
      lift: 0,
      rim: false,
      shade: 0,
      over: (w, h) =>
        `<path d="M${w - 34 * s} ${h * 0.6}q${10 * s} ${10 * s} ${20 * s} 0" stroke="${INK}" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/><ellipse cx="${w - 52 * s}" cy="${h * 0.56}" rx="${11 * s}" ry="${7 * s}" fill="#f0a090" opacity=".55"/>`,
    });
  });
}
// un chemin arrondi : des points de passage, avec un arc de rayon r à chaque coin ; renvoie une liste de points serrés
function cheminRond(pts, r = 50, pas = 6) {
  const out = [];
  const pousse = (a, b) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(l / pas));
    for (let i = out.length ? 1 : 0; i <= n; i++)
      out.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
  };
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i],
      a = pts[i - 1],
      c = pts[i + 1],
      la = Math.hypot(p[0] - a[0], p[1] - a[1]),
      lc = Math.hypot(c[0] - p[0], c[1] - p[1]),
      rr = Math.min(r, la / 2, lc / 2),
      e = [p[0] + ((a[0] - p[0]) / la) * rr, p[1] + ((a[1] - p[1]) / la) * rr],
      f = [p[0] + ((c[0] - p[0]) / lc) * rr, p[1] + ((c[1] - p[1]) / lc) * rr];
    pousse(cur, e);
    // un arc (courbe de Bézier) de e à f, en passant près du coin
    for (let k = 1; k <= 10; k++) {
      const u = k / 10;
      out.push([
        (1 - u) ** 2 * e[0] + 2 * u * (1 - u) * p[0] + u * u * f[0],
        (1 - u) ** 2 * e[1] + 2 * u * (1 - u) * p[1] + u * u * f[1],
      ]);
    }
    cur = f;
  }
  pousse(cur, pts[pts.length - 1]);
  return out;
}

// une fraise ; (x, y) = son milieu. o : s, anim, show, layer
function fraise(x, y, o = {}) {
  const s = o.s ?? 1,
    b = { layer: o.layer, jmp: 0 };
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    P({
      ...b,
      pts: [
        [x - 80 * s, y - 70 * s],
        [x, y - 96 * s],
        [x + 80 * s, y - 70 * s],
        [x + 70 * s, y + 20 * s],
        [x, y + 110 * s],
        [x - 70 * s, y + 20 * s],
      ],
      smooth: true,
      fill: "#e0473a",
      stock: "coton",
      lift: 5,
      over: (w, h) =>
        Array.from({ length: 11 }, (_, k) => {
          const u = 0.24 + 0.52 * rnd(k * 3.1 + 1),
            v = 0.2 + 0.5 * rnd(k * 5.3 + 2);
          return `<ellipse cx="${f1(w * u)}" cy="${f1(h * v)}" rx="${3.4 * s}" ry="${5.4 * s}" fill="#ffd84a"/>`;
        }).join(""),
    });
    P({
      ...b,
      pts: starPts(x, y - 84 * s, 64 * s, 24 * s, 6, 0.4),
      fill: "#5f9a4c",
      stock: "roche",
      lift: 3,
    });
  });
}
