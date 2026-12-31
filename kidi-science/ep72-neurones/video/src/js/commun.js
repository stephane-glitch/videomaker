/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
// Épisode 72 : comment marchent nos neurones ?
// Les instants de coupe (communs à tous les décors) et les pièces propres à l'épisode.
const lineStart = (id) => SCHED.lines[id].start;
const COUPE = {
  BRIQUE: cue("a-1", "marché") - 0.35, // gros plan sur la brique
  QUESTION: cue("a-1", "Max") - 0.25, // retour au nounours : la question
  PLANCHE: T("b"), // la planche du corps : le neurone, de l'orteil au dos
  CABLE: cue("b-2", "Comme") - 0.25, // l'idée de Zoé : un câble électrique
  COURANT: cue("b-3", "message") - 0.45, // le neurone de près : un petit courant électrique
  PASCABLE: cue("b-3", "Mais") - 0.3, // … mais pas comme dans un câble
  DOMINOS: cue("b-3", "avance") - 0.45, // la rangée de dominos
  RELEVE: cue("b-5", "neurone") - 0.55, // dans le fil : les dominos se relèvent seuls
  VITE: T("c"), // « ça va vite ? »
  COURSE: cue("c-2", "dépend") - 0.45, // la course : le promeneur et la formule 1
  LENT: lineStart("c-3") - 0.1, // le lent, de près
  MYELINE: cue("c-4", "rapides") - 0.45, // la gaine de myéline
  CHOC: cue("c-6", "ailleurs") - 0.35, // la planche : le choc d'abord, la douleur après
  RALENTI: lineStart("c-7") - 0.12, // la chambre, au ralenti
  BOUT: T("d"), // le bout du fil : deux neurones
  VIDE: cue("d-2", "Entre") - 0.3, // le vide entre les deux
  CLES: cue("d-4", "traversent") - 0.3, // les messagers : des clés dans des serrures
  REPART: cue("d-4", "courant") - 0.5, // et le courant repart
  VOYAGE: lineStart("d-5") - 0.12, // un train, un bateau, un train
  RACCOURCI: T("e"), // la chambre : le pied levé
  MOELLE: cue("e-3", "message") - 0.45, // la planche : le réflexe
  DOS: lineStart("e-4") - 0.1, // le cerveau vexé
  AUTRE: cue("e-5", "pense") - 0.5, // l'autre jambe
  CERVEAU: T("r"), // le cerveau : « et quand c'est moi qui décide ? »
  REGLE: cue("r-2", "teste") - 0.55, // le bureau : la règle
  DOIGTS: cue("r-3", "glissé") - 0.5, // les doigts sur la règle, de près
  TRAJET: cue("r-4", "temps") - 0.3, // la planche : des yeux au cerveau, du cerveau aux doigts
  DORT: lineStart("r-5") - 0.1, // « il dort, mon cerveau ! »
  FORET: cue("f-1", "haut") - 0.4, // la forêt de neurones
  COMPTE: cue("f-3", "comptais") - 0.6, // compter un neurone par seconde
  RELIE: cue("f-3", "chacun") - 0.45, // chacun est relié à des milliers d'autres
  PRE: cue("h-2", "comme") - 0.45, // le sentier dans l'herbe
  POESIE: lineStart("h-3") - 0.1,
  REPOUSSE: cue("h-4", "passes") - 0.5,
  TABLES: lineStart("h-5") - 0.1,
  FIN: T("z"), // retour dans la chambre
};
// ===== la palette de l'épisode =====
const NUIT = "#33254a", // l'intérieur du corps : un violet sombre
  NUIT2 = "#48335f",
  NUIT3 = "#5f4478",
  NEUR = "#f3c3a2", // le neurone : pêche
  NEUR2 = "#e79d86",
  NEUR3 = "#c96f6a",
  RECV = "#a9d8c9", // le neurone d'en face : vert d'eau
  RECV2 = "#7fbfae",
  JAUNE = "#ffe14d", // le signal : jaune (l'électricité, dans toute la série)
  JAUNE2 = "#fff6b8",
  MYEL = "#fbefc9", // la gaine de myéline : couleur beurre
  ROUGE = "#e0473a";

// ===== pièces de l'épisode =====
// l'étincelle : le signal qui court. pos(t) → [x, y, échelle] ou null (cachée). o : r, layer, yeux, col, into
function etincelle(pos, o = {}) {
  const r = o.r ?? 34,
    b = { layer: o.layer, jmp: 0, snd: false, into: o.into };
  return group(
    {
      pivot: [0, 0],
      flow: true,
      anim: (t) => {
        const p = pos(t);
        return p ? { x: p[0], y: p[1], s: p[2] ?? 1 } : { o: 0 };
      },
    },
    () => {
      lueur(0, 0, r * 3.4, r * 3.4, o.halo || "#fff09a", { ...b, a: 0.85 });
      P({
        ...b,
        pts: starPts(0, 0, r * 1.5, r * 0.62, 8),
        fill: o.col || JAUNE,
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        pivot: [0, 0],
        flow: true,
        anim: (t) => ({ r: t * 140, s: 1 + 0.12 * Math.sin(t * 23) }),
      });
      P({
        ...b,
        pts: oval(0, 0, r * 0.72, r * 0.72, 16),
        smooth: true,
        fill: o.coeur || "#fffbe0",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        over: o.yeux
          ? (w, h) =>
              `<circle cx="${w / 2 - r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><circle cx="${w / 2 + r * 0.24}" cy="${h / 2 - r * 0.06}" r="${r * 0.11}" fill="${INK}"/><path d="M${w / 2 - r * 0.2} ${h / 2 + r * 0.2}q${r * 0.2} ${r * 0.18} ${r * 0.4} 0" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`
          : undefined,
      });
    },
  );
}
// un fil (nerf, axone) : bande de largeur w le long de quelques points de passage
const fil = (pts, w, fill, o = {}) =>
  P({
    jmp: 0,
    stock: "none",
    lift: 2,
    shade: 0,
    ...o,
    pts: strip(o.brut ? pts : curve(pts, 8), w, o.w1 ?? w),
    fill,
  });
// position à la fraction u (0 → 1) d'un trajet lissé
const chemin = (pts, n = 10) => {
  const cl = curve(pts, n);
  return (u) => along(cl, u);
};
// un point d'interrogation (ou autre signe) en papier, qui sursaute en arrivant
function signe(x, y, ch, o = {}) {
  const r = o.r ?? 52;
  return P({
    layer: o.layer,
    pts: oval(x, y, r, r, 18),
    smooth: true,
    fill: o.fill || "#fffdf6",
    stock: "sugar",
    lift: 8,
    jmp: 0,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, 40, -14],
    to: o.to || [0, -50, 10],
    snd: o.snd ?? "pop",
    show: o.show,
    flow: true,
    anim:
      o.anim || ((t) => ({ r: 7 * Math.sin(t * 3 + x), y: -6 * Math.abs(Math.sin(t * 2.2 + x)) })),
    over: (w, h) =>
      `<text x="${w / 2}" y="${h / 2 + r * 0.42}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${r * 1.25}" fill="${o.ink || ROUGE}">${ch}</text>`,
  });
}
// une carte de texte (papier quadrillé), en coordonnées du décor ; pas une étiquette : elle fait partie de l'image
function carte(x, y, text, o = {}) {
  const fs = o.fs ?? 52,
    w = o.w ?? text.length * fs * 0.56 + 70,
    h = o.h ?? fs * 1.7;
  return P({
    layer: o.layer,
    into: o.into,
    pts: rect(x - w / 2, y - h / 2, w, h, x + y, 3),
    fill: o.fill || "#fbf6e6",
    stock: "sugar",
    lift: o.lift ?? 7,
    jmp: 0,
    rot: o.rot ?? -2,
    tin: o.tin,
    tout: o.tout,
    from: o.from || [0, -50, 8],
    to: o.to,
    snd: o.snd ?? "pop",
    show: o.show,
    flow: o.anim ? true : undefined,
    anim: o.anim,
    res: o.res,
    extra: o.plain ? undefined : dots("p-grid", 0.45),
    over: (W, H) =>
      `<text x="${W / 2}" y="${H / 2 + fs * 0.35}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${fs}" fill="${o.ink || INK}">${text}</text>`,
  });
}
// une brique de jeu de construction vue de côté ; (x, y) = milieu de sa base, w = largeur, n = nombre de plots
function brique(x, y, w, col, o = {}) {
  const h = o.h ?? w * 0.42,
    n = o.n ?? 3,
    b = { layer: o.layer, jmp: o.jmp ?? 0, rot: o.rot, pivot: [x, y], show: o.show, anim: o.anim };
  const pw = (w / n) * 0.52,
    ph = h * 0.26;
  for (let k = 0; k < n; k++)
    P({
      ...b,
      pts: rrect(x - w / 2 + (w / n) * (k + 0.5) - pw / 2, y - h - ph + 2, pw, ph + 4, 4, 2),
      fill: col,
      stock: "sugar",
      lift: o.lift ?? 3,
      flow: !!o.anim,
    });
  return P({
    ...b,
    pts: rrect(x - w / 2, y - h, w, h, 6, 3),
    fill: col,
    stock: "sugar",
    lift: o.lift ?? 3,
    flow: !!o.anim,
    extra: (W, H) =>
      `<rect y="${H * 0.72}" width="${W}" height="${H * 0.28}" fill="#000" opacity=".12"/><rect x="${W * 0.06}" y="${H * 0.12}" width="${W * 0.5}" height="${H * 0.12}" rx="4" fill="#fff" opacity=".28"/>` +
      (o.over ? o.over(W, H) : ""),
  });
}
// de petites étoiles de douleur qui jaillissent d'un point à l'instant t0
function aie(x, y, t0, o = {}) {
  const n = o.n ?? 6,
    R = o.R ?? 150;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI / 2 + (k - (n - 1) / 2) * (o.ecart ?? 0.5),
      d = R * (0.7 + 0.5 * rnd(k + x));
    P({
      layer: o.layer,
      pts: starPts(x, y, o.r ?? 26, (o.r ?? 26) * 0.42, 4, k),
      fill: k % 2 ? "#ffd84a" : ROUGE,
      stock: "sugar",
      lift: 7,
      jmp: 0,
      flow: true,
      show: (t) => t > t0 && t < t0 + (o.dur ?? 0.9),
      anim: (t) => {
        const u = lin(t, t0, t0 + (o.dur ?? 0.9)),
          e = EASES.out(u);
        return {
          x: Math.cos(a) * d * e,
          y: Math.sin(a) * d * e + 70 * u * u,
          r: 200 * u,
          s: 1 - 0.5 * u * u,
        };
      },
    });
  }
}
// le cadre de nuages (une idée de Zoé, une comparaison) : il borde l'image, fixe à l'écran
function cadreNuages(layer = "hud", fill = "#fffdf6") {
  for (let i = 0; i < 26; i++) {
    const per = (i / 26) * 4,
      x = per < 1 ? per * 1920 : per < 2 ? 1920 : per < 3 ? (3 - per) * 1920 : 0,
      y = per < 1 ? 0 : per < 2 ? (per - 1) * 1080 : per < 3 ? 1080 : (4 - per) * 1080;
    P({
      layer,
      pts: blob(x, y, 150 + 40 * rnd(i), 120 + 30 * rnd(i * 3), 12, i + 1, 0.12),
      smooth: true,
      fill,
      stock: "coton",
      lift: 5,
      jmp: 0,
      res: 1,
      flow: true,
      anim: (t) => ({ s: 1 + 0.05 * Math.sin(t * 2 + i) }),
    });
  }
}
// l'intérieur du corps : un fond violet sombre, des cellules floues au loin, des poussières qui dérivent.
// Calques attendus : "sky" (parallaxe faible), "far" (flou), "front" (flou, devant). x0 → x1 : l'étendue du décor.
function fondCorps(x0, x1, o = {}) {
  const y0 = o.y0 ?? -700,
    y1 = o.y1 ?? 1800,
    W = x1 - x0;
  P({
    layer: "sky",
    pts: rect(-1400, -900, 4800, 2900),
    fill: o.fill || NUIT,
    stock: "coton",
    lift: 0,
    pad: 0,
    jmp: 0,
    res: 0.4,
  });
  for (let k = 0; k < 5; k++)
    lueur(
      -600 + k * 780 + 200 * rnd(k),
      200 + 700 * rnd(k * 3 + 1),
      760,
      620,
      k % 2 ? "#8a5fb0" : "#5f6fc0",
      {
        layer: "sky",
        a: 0.34,
      },
    );
  // au loin : des neurones flous, en étoile
  const n = o.n ?? Math.round(W / 380),
    centres = [];
  for (let k = 0; k < n; k++) {
    const cx = x0 + (k + 0.5) * (W / n) + 160 * (rnd(k * 7 + 1) - 0.5),
      cy = y0 + (y1 - y0) * (0.12 + 0.76 * rnd(k * 5 + 2)),
      r = 54 + 50 * rnd(k * 3),
      col = k % 3 ? NUIT2 : NUIT3,
      pts = [];
    const nb = 7;
    centres.push([cx, cy]);
    for (let i = 0; i < nb * 2; i++) {
      const a = (i / (nb * 2)) * TAU + rnd(k + i) * 0.3,
        rr = i % 2 ? r * 0.8 : r * (2.6 + 2.2 * rnd(k * 11 + i));
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    P({
      layer: "far",
      pts,
      smooth: true,
      fill: col,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      res: 0.5,
      flow: true,
      anim: (t) => ({ r: 3 * Math.sin(t * 0.5 + k), s: 1 + 0.03 * Math.sin(t * 0.8 + k * 2) }),
    });
  }
  // les fibres qui relient ces neurones lointains
  for (let k = 0; k + 1 < centres.length; k++) {
    const [ax, ay] = centres[k],
      [bx, by] = centres[k + 1];
    P({
      layer: "far",
      pts: strip(
        curve(
          [
            [ax, ay],
            [(ax + bx) / 2 + 60 * (rnd(k) - 0.5), (ay + by) / 2 + 220 * (rnd(k * 3) - 0.5)],
            [bx, by],
          ],
          8,
        ),
        16,
        10,
      ),
      fill: k % 3 ? NUIT2 : NUIT3,
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      res: 0.5,
    });
  }
  // de petites lueurs qui s'allument et s'éteignent au loin : d'autres messages qui passent
  for (let k = 0; k < centres.length; k++)
    lueur(centres[k][0], centres[k][1], 150, 150, k % 2 ? "#ffe9a0" : "#ffd0f0", {
      layer: "far",
      a: 0.55,
      flow: true,
      anim: (t) => ({ a: Math.max(0, Math.sin(t * (0.7 + 0.5 * rnd(k)) + k * 2.1)) ** 3 }),
    });
  // des poussières claires qui dérivent lentement
  const m = o.m ?? Math.round(W / 150);
  for (let k = 0; k < m; k++) {
    const px = x0 + W * rnd(k * 13 + 3),
      py = y0 + (y1 - y0) * rnd(k * 17 + 5),
      r = 5 + 9 * rnd(k);
    P({
      layer: k % 3 ? "far" : "world",
      pts: oval(px, py, r, r, 10),
      smooth: true,
      fill: k % 2 ? "#9a7fc0" : "#c7a8e0",
      stock: "none",
      lift: 0,
      jmp: 0,
      rim: false,
      shade: 0,
      alpha: 0.5,
      flow: true,
      anim: (t) => ({ x: 26 * Math.sin(t * 0.4 + k), y: -((t * (8 + 10 * rnd(k))) % 120) + 60 }),
    });
  }
  // devant : deux grosses fibres floues qui traversent les coins
  if (o.front !== false)
    for (let k = 0; k < Math.max(2, Math.round(W / 1500)); k++) {
      const fx = x0 + (k + 0.3) * 1500;
      P({
        layer: "front",
        pts: strip(
          curve(
            [
              [fx - 500, y1 - 100],
              [fx, y1 - 520 - 100 * rnd(k)],
              [fx + 600, y1 - 380],
              [fx + 1100, y1 - 640],
            ],
            8,
          ),
          120,
          60,
        ),
        fill: "#241736",
        stock: "none",
        lift: 0,
        jmp: 0,
        rim: false,
        shade: 0,
        res: 0.5,
      });
    }
}
// un neurone : le corps rond (avec son visage), le noyau, les branches (dendrites). L'axone est posé par le décor.
// o : r (rayon), fill, fill2, noyau, branches: [[angle en degrés, longueur], …], visage(t) → 0 sourire | 1 surpris | 2 il dort | 3 ravi,
//     regard(t) → [dx, dy], anim, show, layer, seed, yeux (faux : sans visage), fourches (faux : branches simples)
function neurone(x, y, o = {}) {
  const r = o.r ?? 150,
    c1 = o.fill || NEUR,
    c2 = o.fill2 || NEUR2,
    b = { layer: o.layer, jmp: 0 },
    seed = o.seed ?? x * 0.01 + y * 0.02;
  return group({ pivot: [x, y], anim: o.anim, show: o.show, flow: true }, () => {
    // les branches : des bandes qui s'affinent, avec une ou deux fourches
    (o.branches || []).forEach(([deg, len], i) => {
      const a = (deg * Math.PI) / 180,
        q = (d, off) => [
          x + Math.cos(a) * d - Math.sin(a) * off,
          y + Math.sin(a) * d + Math.cos(a) * off,
        ],
        w = r * 0.34,
        bend = (rnd(seed + i) - 0.5) * len * 0.3;
      const tige = [
        q(r * 0.6, 0),
        q(len * 0.4, bend * 0.6),
        q(len * 0.75, bend),
        q(len, bend * 0.7),
      ];
      group(
        {
          pivot: q(r * 0.7, 0),
          anim: (t) => ({ r: 2.5 * Math.sin(t * 1.3 + i * 1.7 + seed) }),
        },
        () => {
          P({
            ...b,
            pts: strip(curve(tige, 6), w, w * 0.22),
            smooth: true,
            fill: c1,
            stock: "sugar",
            lift: 3,
          });
          // les fourches
          for (const d of o.fourches === false ? [] : [-1, 1]) {
            const u = 0.45 + 0.2 * rnd(seed + i * 3 + d),
              p0 = q(len * u, bend * (u > 0.6 ? 0.9 : 0.6)),
              fl = len * (0.3 + 0.2 * rnd(seed + i + d * 5)),
              fa = a + d * (0.6 + 0.3 * rnd(seed + i * 7 + d));
            P({
              ...b,
              pts: strip(
                curve(
                  [
                    p0,
                    [p0[0] + Math.cos(fa) * fl * 0.5, p0[1] + Math.sin(fa) * fl * 0.5],
                    [p0[0] + Math.cos(fa + d * 0.25) * fl, p0[1] + Math.sin(fa + d * 0.25) * fl],
                  ],
                  5,
                ),
                w * 0.45,
                w * 0.14,
              ),
              smooth: true,
              fill: c1,
              stock: "sugar",
              lift: 2,
            });
          }
        },
      );
    });
    // le corps
    P({
      ...b,
      pts: blob(x, y, r, r * 0.94, 16, seed * 3 + 1, 0.07),
      smooth: true,
      fill: c1,
      stock: "sugar",
      lift: 5,
      extra: (w, h) =>
        `<ellipse cx="${w * 0.36}" cy="${h * 0.3}" rx="${w * 0.2}" ry="${h * 0.12}" fill="#fff" opacity=".22" transform="rotate(-24 ${w * 0.36} ${h * 0.3})"/>`,
    });
    // le noyau
    P({
      ...b,
      pts: oval(x - r * 0.3, y + r * 0.34, r * 0.3, r * 0.26, 14),
      smooth: true,
      fill: o.noyau || c2,
      stock: "sugar",
      lift: 2,
    });
    if (o.yeux === false) return;
    // le visage : des yeux qui regardent, une bouche de rechange
    const e = r * 0.2,
      ex = r * 0.3,
      ey = -r * 0.18,
      look = o.regard || (() => [0, 0]);
    for (const d of [-1, 1]) {
      P({
        ...b,
        pts: oval(x + d * ex, y + ey, e, e * 1.08, 14),
        smooth: true,
        fill: "#fff",
        stock: "none",
        lift: 1,
        show: (t) => !o.visage || o.visage(t) !== 2,
      });
      P({
        ...b,
        pts: oval(x + d * ex, y + ey, e * 0.5, e * 0.5, 12),
        smooth: true,
        fill: INK,
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        flow: true,
        show: (t) => !o.visage || o.visage(t) !== 2,
        anim: (t) => {
          const l = look(t);
          return { x: l[0] * e * 0.42, y: l[1] * e * 0.42 };
        },
      });
    }
    const BOUCHES = [
      `<path d="M${x - r * 0.2} ${y + r * 0.2}q${r * 0.2} ${r * 0.18} ${r * 0.4} 0" stroke="${INK}" stroke-width="${r * 0.045}" fill="none" stroke-linecap="round"/>`,
      `<ellipse cx="${x}" cy="${y + r * 0.28}" rx="${r * 0.1}" ry="${r * 0.13}" fill="#7a1f2a"/>`,
      `<path d="M${x - ex - e} ${y + ey}q${e} ${e * 0.7} ${e * 2} 0M${x + ex - e} ${y + ey}q${e} ${e * 0.7} ${e * 2} 0" stroke="${INK}" stroke-width="${r * 0.04}" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${y + r * 0.26}" rx="${r * 0.06}" ry="${r * 0.05}" fill="#7a1f2a"/>`,
      `<path d="M${x - r * 0.24} ${y + r * 0.16}q${r * 0.24} ${r * 0.32} ${r * 0.48} 0Z" fill="#7a1f2a" stroke="${INK}" stroke-width="${r * 0.035}" stroke-linejoin="round"/>`,
    ];
    BOUCHES.forEach((f, k) =>
      P({
        ...b,
        pts: rect(x - r * 0.6, y - r * 0.4, r * 1.2, r * 0.9),
        fill: "none",
        stock: "none",
        lift: 0,
        rim: false,
        shade: 0,
        show: (t) => (o.visage ? o.visage(t) : 0) === k,
        free: f,
      }),
    );
  });
}
