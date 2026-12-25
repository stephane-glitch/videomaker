/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "J", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "J", at: T("b"), tr: "whip" },
  { set: "F", at: COUPE.USINE1, tr: "cut" },
  { set: "R", at: COUPE.ROUGE1, tr: "whip" },
  { set: "J", at: COUPE.TOMBE1, tr: "whip" },
  { set: "H", at: COUPE.HIVER1, tr: "whip" },
  { set: "B", at: COUPE.BOUCHON1, tr: "whip" },
  { set: "J", at: COUPE.SAPIN1, tr: "whip" },
  { set: "H", at: COUPE.AIG1, tr: "cut" },
  { set: "J", at: COUPE.RATEAU1, tr: "whip" },
  { set: "S", at: COUPE.SOL1, tr: "cut" },
  { set: "J", at: COUPE.FIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
