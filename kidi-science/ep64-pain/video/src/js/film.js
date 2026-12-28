/* eslint-disable no-unused-vars -- fragment assemblé par papier/scripts/build.mjs */
generique("G", T("g"), T("b"));
pastille(T("b") + 0.5);
const SHOTS = [
  { set: "K", at: 0 },
  { set: "G", at: T("g"), tr: "whip" },
  { set: "Q", at: T("b"), tr: "whip" },
  { set: "K", at: COUPE.B1, tr: "whip" },
  { set: "L", at: COUPE.LEV1, tr: "cut" },
  { set: "K", at: COUPE.LOUPE1, tr: "whip" },
  { set: "C", at: COUPE.CHAMP1, tr: "whip" },
  { set: "F", at: COUPE.FRIGO1, tr: "whip" },
  { set: "K", at: COUPE.MEL1, tr: "whip" },
  { set: "L", at: COUPE.REV1, tr: "cut" },
  { set: "N", at: COUPE.CUBE1, tr: "whip" },
  { set: "L", at: COUPE.MANGE1, tr: "whip" },
  { set: "K", at: COUPE.SOUF1, tr: "whip" },
  { set: "L", at: COUPE.ROT1, tr: "cut" },
  { set: "P", at: COUPE.PATE1, tr: "whip" },
  { set: "K", at: COUPE.PETR1, tr: "whip" },
  { set: "P", at: COUPE.FILET1, tr: "cut" },
  { set: "K", at: COUPE.HEURE1, tr: "whip" },
  { set: "W", at: COUPE.CHAUD1, tr: "whip" },
  { set: "E", at: COUPE.EGYPTE1, tr: "whip" },
  { set: "R", at: COUPE.PASTEUR1, tr: "whip" },
  { set: "O", at: COUPE.FOUR1, tr: "whip" },
  { set: "K", at: COUPE.MIE1, tr: "whip" },
  { set: "M", at: COUPE.TROUS1, tr: "cut" },
  { set: "K", at: COUPE.OUBLI1, tr: "whip" },
  { set: "X", at: COUPE.EXP1, tr: "whip" },
  { set: "Y", at: COUPE.SANS1, tr: "whip" },
  { set: "X", at: COUPE.TROP1, tr: "cut" },
  { set: "K", at: COUPE.FROM1, tr: "whip" },
];
// un souffle à chaque passage filé
for (const s of SHOTS)
  if (s.tr && s.tr !== "cut" && s.set !== "G") sfx(s.at - 0.22, "whoosh", 0.26);
