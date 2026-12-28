/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "K", at: T("b"), tr: "whip" },
  { set: "F", at: COUPE.FROM1, tr: "whip" },
  { set: "M", at: COUPE.PLEINE1, tr: "whip" },
  { set: "T", at: COUPE.MILLE, tr: "whip" },
  { set: "M", at: COUPE.TOUJOURS, tr: "whipL" },
  { set: "U", at: COUPE.CUILLERE, tr: "up" },
  { set: "M", at: COUPE.VIENNENT, tr: "down" },
  { set: "C", at: COUPE.CAVE1, tr: "whip" },
  { set: "M", at: COUPE.REGAL1, tr: "whip" },
  { set: "P", at: COUPE.PAIN, tr: "whip" },
  { set: "M", at: COUPE.COINCE1, tr: "whipL" },
  { set: "W", at: COUPE.CAVES, tr: "whip" },
  { set: "M", at: COUPE.ICI, tr: "whip" },
  { set: "L", at: COUPE.LABO1, tr: "whip" },
  { set: "M", at: COUPE.GRAIN1, tr: "whip" },
  { set: "E", at: COUPE.ETABLE1, tr: "whip" },
  { set: "K", at: COUPE.FOIN1, tr: "whip" },
  { set: "D", at: COUPE.DEUX1, tr: "whip" },
  { set: "Y", at: COUPE.RARES, tr: "whip" },
  { set: "C", at: COUPE.TAPE1, tr: "whip" },
  { set: "K", at: COUPE.SODA1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
