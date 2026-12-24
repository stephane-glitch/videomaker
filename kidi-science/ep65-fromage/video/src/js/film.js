/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "K", at: T("b"), tr: "whip" },
  { set: "F", at: COUPE.FROM1, tr: "whip" },
  { set: "M", at: COUPE.PLEINE1, tr: "whip" },
  { set: "C", at: COUPE.CAVE1, tr: "whip" },
  { set: "M", at: COUPE.REGAL1, tr: "whip" },
  { set: "L", at: COUPE.LABO1, tr: "whip" },
  { set: "M", at: COUPE.GRAIN1, tr: "whip" },
  { set: "E", at: COUPE.ETABLE1, tr: "whip" },
  { set: "K", at: COUPE.FOIN1, tr: "whip" },
  { set: "D", at: COUPE.DEUX1, tr: "whip" },
  { set: "C", at: COUPE.TAPE1, tr: "whip" },
  { set: "K", at: COUPE.SODA1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
