/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "S", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "S", at: T("b"), tr: "whip" },
  { set: "V", at: COUPE.LION1, tr: "cut" },
  { set: "S", at: COUPE.RAYE, tr: "cut" },
  { set: "L", at: COUPE.LOIN, tr: "whip" },
  { set: "H", at: COUPE.FEUILLE, tr: "whip" },
  { set: "X", at: COUPE.IDEES1, tr: "up" },
  { set: "F", at: COUPE.FRAIS, tr: "whip" },
  { set: "B", at: COUPE.TONNEAUX, tr: "whip" },
  { set: "X", at: COUPE.IDEES2, tr: "up" },
  { set: "M", at: COUPE.TAON1, tr: "whip" },
  { set: "E", at: COUPE.FERME1, tr: "whip" },
  { set: "R", at: COUPE.RALENTI1, tr: "cut" },
  { set: "J", at: COUPE.JAPON, tr: "whip" },
  { set: "D", at: COUPE.DESSIN1, tr: "whip" },
  { set: "O", at: COUPE.ORDI, tr: "whip" },
  { set: "N", at: COUPE.NUIT1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
