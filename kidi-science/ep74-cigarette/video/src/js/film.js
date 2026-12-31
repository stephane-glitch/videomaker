/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "A", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "A", at: COUPE.BANC2, tr: "whip" },
  { set: "B", at: COUPE.POUMONS, tr: "down" },
  { set: "I", at: COUPE.ROUTE, tr: "up" },
  { set: "B", at: COUPE.DEPOSE, tr: "down" },
  { set: "C", at: COUPE.MENAGE, tr: "whip" },
  { set: "A", at: COUPE.MATIN, tr: "cut" },
  { set: "C", at: COUPE.REVEIL, tr: "cut" },
  { set: "D", at: COUPE.GAZ, tr: "whip" },
  { set: "E", at: COUPE.ESCALIER, tr: "whip" },
  { set: "A", at: COUPE.CONTINUE, tr: "whip" },
  { set: "N", at: COUPE.NICOTINE, tr: "whip" },
  { set: "A", at: COUPE.DONC, tr: "whipL" },
  { set: "D", at: COUPE.JOURS, tr: "whip" },
  { set: "C", at: COUPE.MOIS, tr: "cut" },
  { set: "B", at: COUPE.ROSES, tr: "whip" },
  { set: "E", at: COUPE.SOUFFLE, tr: "whip" },
  { set: "A", at: COUPE.FIN, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
