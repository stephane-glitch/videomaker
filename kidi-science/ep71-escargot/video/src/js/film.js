/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "F", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "B", at: COUPE.PLANCHE, tr: "whip" },
  { set: "P", at: COUPE.DESSOUS, tr: "cut" },
  { set: "S", at: COUPE.SERPENT, tr: "whip" },
  { set: "T", at: COUPE.TAPIS, tr: "whip" },
  { set: "C", at: COUPE.PLI, tr: "whip" },
  { set: "M", at: COUPE.MUR, tr: "up" },
  { set: "D", at: COUPE.SEC, tr: "whip" },
  { set: "V", at: COUPE.COURSE, tr: "whip" },
  { set: "W", at: COUPE.TABLE, tr: "cut" },
  { set: "T", at: COUPE.CHAMBRE, tr: "whip" },
  { set: "Y", at: COUPE.TETE, tr: "whip" },
  { set: "O", at: COUPE.FLOU, tr: "cut" },
  { set: "Y", at: COUPE.ODEURS, tr: "whip" },
  { set: "R", at: COUPE.LANGUE, tr: "whip" },
  { set: "F", at: COUPE.FIN, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
