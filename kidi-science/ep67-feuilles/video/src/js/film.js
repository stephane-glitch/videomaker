/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "J", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "J", at: T("b"), tr: "whip" },
  { set: "F", at: COUPE.USINE1, tr: "cut" },
  { set: "Q", at: COUPE.LOUPE1, tr: "whip" },
  { set: "F", at: COUPE.CHLORO1, tr: "cut" },
  { set: "Q", at: COUPE.LOUPE2, tr: "cut" },
  { set: "D", at: COUPE.JOURS1, tr: "whip" },
  { set: "F", at: COUPE.FANE1, tr: "whip" },
  { set: "X", at: COUPE.EXPE1, tr: "whip" },
  { set: "R", at: COUPE.ROUGE1, tr: "whip" },
  { set: "K", at: COUPE.SUCRE1, tr: "cut" },
  { set: "J", at: COUPE.TOMBE1, tr: "whip" },
  { set: "V", at: COUPE.ETE1, tr: "whip" },
  { set: "W", at: COUPE.EAU1, tr: "whip" },
  { set: "H", at: COUPE.HIVER1, tr: "whip" },
  { set: "J", at: COUPE.GACHIS1, tr: "whip" },
  { set: "N", at: COUPE.VIDE1, tr: "whip" },
  { set: "B", at: COUPE.BOUCHON1, tr: "cut" },
  { set: "J", at: COUPE.GESTE1, tr: "whip" },
  { set: "M", at: COUPE.CHENE1, tr: "whip" },
  { set: "J", at: COUPE.SAPIN1, tr: "whip" },
  { set: "H", at: COUPE.AIG1, tr: "cut" },
  { set: "L", at: COUPE.MELEZE1, tr: "whip" },
  { set: "J", at: COUPE.RATEAU1, tr: "whip" },
  { set: "S", at: COUPE.SOL1, tr: "cut" },
  { set: "J", at: COUPE.FIN1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
