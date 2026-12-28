/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "J", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "J", at: T("b"), tr: "whip" },
  { set: "M", at: COUPE.MOL1, tr: "cut" },
  { set: "R", at: COUPE.MARE1, tr: "whip" },
  { set: "J", at: COUPE.JAR2, tr: "whip" },
  { set: "S", at: COUPE.SAND1, tr: "cut" },
  { set: "F", at: COUPE.FORM1, tr: "whip" },
  { set: "D", at: COUPE.DEUX1, tr: "whip" },
  { set: "C", at: COUPE.COUL1, tr: "whip" },
  { set: "W", at: COUPE.GEL1, tr: "whip" },
  { set: "X", at: COUPE.REC1, tr: "whip" },
  { set: "J", at: COUPE.JAR3, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
